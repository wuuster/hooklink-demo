const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pages-Bw4gxuSB.js","assets/pages-hjRGv1XS.css"])))=>i.map(i=>d[i]);
var e=Object.defineProperty,t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var r=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,re());else{var t=n(l);t!==null&&oe(ee,t.startTime-e)}}}var x=!1,S=-1,te=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<te)}function w(){if(g=!1,x){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():x=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=w,re=function(){ae.postMessage(null)}}else re=function(){_(w,0)};function oe(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,oe(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,re()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=t(((e,t)=>{t.exports=r()})),a=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function me(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),o=t(((e,t)=>{t.exports=a()})),s=t((e=>{var t=o();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=i.p;try{if(u.T=null,i.p=2,e)return e()}finally{u.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),c=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=t((e=>{var t=i(),n=o(),r=c();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(a(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return f(i),e;if(o===r)return f(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=o;break}if(c===r){s=!0,r=i,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=i;break}if(c===r){s=!0,r=o,n=i;break}c=c.sibling}if(!s)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var ee=null,x=null;function S(e,t,n){return e===n||e===t&&(ee=e,!0)}function te(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(ee=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),T=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case me:return t=e.displayName||null,t===null?Ce(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],De=-1;function Oe(e){return{current:e}}function O(e){0>De||(e.current=Ee[De],Ee[De]=null,De--)}function k(e,t){De++,Ee[De]=e.current,e.current=t}var ke=Oe(null),Ae=Oe(null),je=Oe(null),Me=Oe(null);function Ne(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}O(ke),k(ke,e)}function Pe(){O(ke),O(Ae),O(je)}function Fe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Ie(e){Ae.current===e&&(O(ke),O(Ae)),Me.current===e&&(O(Me),sh._currentValue=Te)}var Le,Re;function ze(e){if(Le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||``,Re=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Le+e+Re}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ze(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze(`Lazy`);case 13:return e.child!==t&&t!==null?ze(`Suspense Fallback`):ze(`Suspense`);case 19:return ze(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return ze(`Activity`);case 30:return ze(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=D.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return We.call($t,e)?!0:We.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(we(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(xn(e,i,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&xn(e,o,t[o])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Mt]||null;if(!i)throw Error(a(90));pn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break;case`textarea`:_n(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jn=Kn(qn),Yn=w({},qn,{view:0,detail:0}),Xn=Kn(Yn),Zn,Qn,$n,er=w({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ur,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==$n&&($n&&e.type===`mousemove`?(Zn=e.screenX-$n.screenX,Qn=e.screenY-$n.screenY):Qn=Zn=0,$n=e),Zn)},movementY:function(e){return`movementY`in e?e.movementY:Qn}}),tr=Kn(er),nr=Kn(w({},er,{dataTransfer:0})),rr=Kn(w({},Yn,{relatedTarget:0})),j=Kn(w({},qn,{animationName:0,elapsedTime:0,pseudoElement:0})),ir=Kn(w({},qn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ar=Kn(w({},qn,{data:0})),or={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},sr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},cr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cr[e])?!!t[e]:!1}function ur(){return lr}var dr=Kn(w({},Yn,{key:function(e){if(e.key){var t=or[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?sr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ur,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),fr=Kn(w({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=Kn(w({},qn,{submitter:0})),mr=Kn(w({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ur})),hr=Kn(w({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0})),M=Kn(w({},er,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),gr=Kn(w({},qn,{newState:0,oldState:0,source:0})),_r=[9,13,27,32],vr=In&&`CompositionEvent`in window,yr=null;In&&`documentMode`in document&&(yr=document.documentMode);var br=In&&`TextEvent`in window&&!yr,xr=In&&(!vr||yr&&8<yr&&11>=yr),Sr=` `,Cr=!1;function wr(e,t){switch(e){case`keyup`:return _r.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Tr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Er=!1;function Dr(e,t){switch(e){case`compositionend`:return Tr(t);case`keypress`:return t.which===32?(Cr=!0,Sr):null;case`textInput`:return e=t.data,e===Sr&&Cr?null:e;default:return null}}function Or(e,t){if(Er)return e===`compositionend`||!vr&&wr(e,t)?(e=Hn(),Vn=Bn=zn=null,Er=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return xr&&t.locale!==`ko`?null:t.data;default:return null}}var kr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ar(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!kr[e.type]:t===`textarea`}function jr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new Jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Mr=null,Nr=null;function Pr(e){Vf(e,0)}function Fr(e){if(un(Ut(e)))return e}function Ir(e,t){if(e===`change`)return t}var Lr=!1;if(In){var Rr;if(In){var zr=`oninput`in document;if(!zr){var Br=document.createElement(`div`);Br.setAttribute(`oninput`,`return;`),zr=typeof Br.oninput==`function`}Rr=zr}else Rr=!1;Lr=Rr&&(!document.documentMode||9<document.documentMode)}function Vr(){Mr&&(Mr.detachEvent(`onpropertychange`,Hr),Nr=Mr=null)}function Hr(e){if(e.propertyName===`value`&&Fr(Nr)){var t=[];jr(t,Nr,e,kn(e)),Pn(Pr,t)}}function Ur(e,t,n){e===`focusin`?(Vr(),Mr=t,Nr=n,Mr.attachEvent(`onpropertychange`,Hr)):e===`focusout`&&Vr()}function Wr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Fr(Nr)}function Gr(e,t){if(e===`click`)return Fr(t)}function Kr(e,t){if(e===`input`||e===`change`)return Fr(t)}function qr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Jr=typeof Object.is==`function`?Object.is:qr;function Yr(e,t){if(Jr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!Jr(e[i],t[i]))return!1}return!0}function Xr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Zr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qr(e,t){var n=Zr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zr(n)}}function $r(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$r(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ei(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xr(e.document)}return t}function ti(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ni=In&&`documentMode`in document&&11>=document.documentMode,ri=null,ii=null,ai=null,oi=!1;function si(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;oi||ri==null||ri!==Xr(r)||(r=ri,`selectionStart`in r&&ti(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ai&&Yr(ai,r)||(ai=r,r=Jf(ii,`onSelect`),0<r.length&&(t=new Jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ri)))}function ci(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var li={animationend:ci(`Animation`,`AnimationEnd`),animationiteration:ci(`Animation`,`AnimationIteration`),animationstart:ci(`Animation`,`AnimationStart`),transitionrun:ci(`Transition`,`TransitionRun`),transitionstart:ci(`Transition`,`TransitionStart`),transitioncancel:ci(`Transition`,`TransitionCancel`),transitionend:ci(`Transition`,`TransitionEnd`)},ui={},di={};In&&(di=document.createElement(`div`).style,`AnimationEvent`in window||(delete li.animationend.animation,delete li.animationiteration.animation,delete li.animationstart.animation),`TransitionEvent`in window||delete li.transitionend.transition);function fi(e){if(ui[e])return ui[e];if(!li[e])return e;var t=li[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in di)return ui[e]=t[n];return e}var pi=fi(`animationend`),mi=fi(`animationiteration`),hi=fi(`animationstart`),gi=fi(`transitionrun`),_i=fi(`transitionstart`),vi=fi(`transitioncancel`),yi=fi(`transitionend`),bi=new Map,xi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);xi.push(`scrollEnd`);function Si(e,t){bi.set(e,t),Yt(t,[e])}var Ci=0;function wi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ci++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ti(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ei(e,t){return e=Ti(e),t=Ti(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Di=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Oi=[],ki=0,Ai=0;function ji(){for(var e=ki,t=Ai=ki=0;t<e;){var n=Oi[t];Oi[t++]=null;var r=Oi[t];Oi[t++]=null;var i=Oi[t];Oi[t++]=null;var a=Oi[t];if(Oi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Fi(n,i,a)}}function Mi(e,t,n,r){Oi[ki++]=e,Oi[ki++]=t,Oi[ki++]=n,Oi[ki++]=r,Ai|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ni(e,t,n,r){return Mi(e,t,n,r),Ii(e)}function Pi(e,t){return Mi(e,null,null,t),Ii(e)}function Fi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ii(e){if(50<kd)throw kd=0,Ad=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Li={};function Ri(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(e,t,n,r){return new Ri(e,t,n,r)}function Bi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Vi(e,t){var n=e.alternate;return n===null?(n=zi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Hi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ui(e,t,n,r,i,o){var s=0;if(r=e,typeof r==`function`)Bi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=zi(31,n,t,i),e.elementType=ge,e.lanes=o,e;case oe:return Wi(n.children,i,o,t);case se:s=8,i|=24;break;case ce:return e=zi(12,n,t,i|2),e.elementType=ce,e.lanes=o,e;case fe:return e=zi(13,n,t,i),e.elementType=fe,e.lanes=o,e;case pe:return e=zi(19,n,t,i),e.elementType=pe,e.lanes=o,e;case _e:case ve:return e=i|32,e=zi(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=zi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Wi(e,t,n,r){return e=zi(7,e,r,t),e.lanes=n,e}function Gi(e,t,n){return e=zi(6,e,null,t),e.lanes=n,e}function Ki(e){var t=zi(18,null,null,0);return t.stateNode=e,t}function qi(e,t,n){return t=zi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ji=new WeakMap;function Yi(e,t){if(typeof e==`object`&&e){var n=Ji.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},Ji.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Xi=[],Zi=0,Qi=null,N=0,$i=[],P=0,ea=null,ta=1,na=``;function ra(e,t){Xi[Zi++]=N,Xi[Zi++]=Qi,Qi=e,N=t}function ia(e,t,n){$i[P++]=ta,$i[P++]=na,$i[P++]=ea,ea=e;var r=ta;e=na;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ta=1<<32-st(t)+i|n<<i|r,na=a+e}else ta=1<<a|n<<i|r,na=e}function aa(e){e.return!==null&&(ra(e,1),ia(e,1,0))}function oa(e){for(;e===Qi;)Qi=Xi[--Zi],Xi[Zi]=null,N=Xi[--Zi],Xi[Zi]=null;for(;e===ea;)ea=$i[--P],$i[P]=null,na=$i[--P],$i[P]=null,ta=$i[--P],$i[P]=null}function sa(e,t){$i[P++]=ta,$i[P++]=na,$i[P++]=ea,ta=t.id,na=t.overflow,ea=e}var F=null,I=null,L=!1,ca=null,la=!1,R=Error(a(519));function ua(e){throw ga(Yi(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),R}function da(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||ua(e,!0)}function fa(e){for(F=e.return;F;)switch(F.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:F=F.return}}function pa(e){if(e!==F)return!1;if(!L)return fa(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&I&&ua(e),fa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));I=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));I=dm(e)}else t===27?(t=I,Sp(e.type)?(e=um,um=null,I=e):I=t):I=F?lm(e.stateNode.nextSibling):null;return!0}function ma(){I=F=null,L=!1}function ha(){var e=ca;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ca=null),e}function ga(e){ca===null?ca=[e]:ca.push(e)}var _a=Oe(null),va=null,ya=null;function ba(e,t,n){k(_a,t._currentValue),t._currentValue=n}function xa(e){e._currentValue=_a.current,O(_a)}function Sa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ca(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Sa(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(a(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Sa(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Sa(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function wa(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if(s=s.memoizedProps,s!==null){var c=i.type;Jr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===Me.current){if(s=i.alternate,s===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Ca(t,e,n,r),t.flags|=262144,e!==null}function Ta(e){for(e=e.firstContext;e!==null;){if(!Jr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ea(e){va=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Da(e){return ka(va,e)}function Oa(e,t){return va===null&&Ea(e),ka(e,t)}function ka(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ya===null){if(e===null)throw Error(a(308));ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ya=ya.next=t;return n}var Aa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ja=t.unstable_scheduleCallback,Ma=t.unstable_NormalPriority,Na={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pa(){return{controller:new Aa,data:new Map,refCount:0}}function Fa(e){e.refCount--,e.refCount===0&&ja(Ma,function(){e.controller.abort()})}function Ia(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var La=null;function Ra(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var za=null,Ba=0,Va=0,Ha=null;function Ua(e,t){if(za===null){var n=za=[];Ba=0,Va=Pf(),Ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ba++,t.then(Wa,Wa),t}function Wa(){if(--Ba===0&&(La=null,za!==null)){Ha!==null&&(Ha.status=`fulfilled`);var e=za;za=null,Va=0,Ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ka=E.S;E.S=function(e,t){if(gd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&Ua(e,t),La!==null)for(var n=bf;n!==null;)Ia(n,La),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ia(r,n),r=r.next;if(Va!==0){r=La,r===null&&(r=La=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ka!==null&&Ka(e,t)};var qa=Oe(null);function Ja(){var e=qa.current;return e===null?K.pooledCache:e}function Ya(e,t){t===null?k(qa,qa.current):k(qa,t.pool)}function Xa(){var e=Ja();return e===null?null:{parent:Na._currentValue,pool:e}}var Za=Error(a(460)),Qa=Error(a(474)),$a=Error(a(542)),eo={then:function(){}};function to(e){return e=e.status,e===`fulfilled`||e===`rejected`}function no(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e}throw io=t,Za}}function ro(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(io=e,Za):e}}var io=null;function ao(){if(io===null)throw Error(a(459));var e=io;return io=null,e}function oo(e){if(e===Za||e===$a)throw Error(a(483))}var so=null,co=0;function lo(e){var t=co;return co+=1,so===null&&(so=[]),no(so,e,t)}function uo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function fo(e,t){throw t.$$typeof===re?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function po(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Vi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Gi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),uo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===he&&ro(a)===t.type)?(t=i(t,n.props),uo(t,n),t.return=e,t):(t=Ui(n.type,n.key,n.props,null,e.mode,r),uo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=qi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Wi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Gi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=Ui(t.type,t.key,t.props,null,e.mode,n),uo(n,t),n.return=e,n;case ae:return t=qi(t,e.mode,n),t.return=e,t;case he:return t=ro(t),f(e,t,n)}if(we(t)||xe(t))return t=Wi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,lo(t),n);if(t.$$typeof===ue)return f(e,Oa(e,t),n);fo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=ro(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,lo(n),r);if(n.$$typeof===ue)return p(e,t,Oa(e,n),r);fo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=ro(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,lo(r),i);if(r.$$typeof===ue)return m(e,t,n,Oa(t,r),i);fo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&ra(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&ra(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&ra(i,h),l}function g(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),L&&ra(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&ra(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),L&&ra(i,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),uo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&ro(l)===r.type){n(e,r.sibling),c=i(r,o.props),uo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=Wi(o.props.children,e.mode,c,o.key),uo(c,o),c.return=e,e=c):(c=Ui(o.type,o.key,o.props,null,e.mode,c),uo(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=qi(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=ro(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(l=xe(o),typeof l!=`function`)throw Error(a(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,lo(o),c);if(o.$$typeof===ue)return _(e,r,Oa(e,o),c);fo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=Gi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{co=0;var i=_(e,t,n,r);return so=null,i}catch(t){if(t===Za||t===$a)throw t;var a=zi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var mo=po(!0),ho=po(!1),go=!1;function _o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ii(e),Fi(e,null,n),t}return Mi(e,r,t,n),Ii(e)}function xo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function So(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Co=!1;function wo(){if(Co){var e=Ha;if(e!==null)throw e}}function To(e,t,n,r){Co=!1;var i=e.updateQueue;go=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Va&&(Co=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=w({},d,f);break e;case 2:go=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Eo(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function Do(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Eo(n[e],t)}var Oo=Oe(null),ko=Oe(0);function Ao(e,t){e=ad,k(ko,e),k(Oo,t),ad=e|t.baseLanes}function jo(){k(ko,ad),k(Oo,Oo.current)}function Mo(){ad=ko.current,O(Oo),O(ko)}var No=Oe(null),z=null;function Po(e){var t=e.alternate;k(zo,zo.current&1),k(No,e),z===null&&(t===null||Oo.current!==null||t.memoizedState!==null)&&(z=e)}function Fo(e){k(zo,zo.current),k(No,e),z===null&&(z=e)}function Io(e){e.tag===22?(k(zo,zo.current),k(No,e),z===null&&(z=e)):Lo()}function Lo(){k(zo,zo.current),k(No,No.current)}function Ro(e){O(No),z===e&&(z=null),O(zo)}var zo=Oe(0);function Bo(e,t){k(No,No.current),k(zo,t)}function Vo(e){O(zo),O(No),z===e&&(z=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(a(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Jr(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){E.H=gc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(a(300));e===null||Fc||(e=e.dependencies,e!==null&&Ta(e)&&(Fc=!0))}function ns(e,t,n,r){B=e;var i=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=i)throw Error(a(301));if(i+=1,Wo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=yc,o=t(n,r)}while(Ko);return o}function rs(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(a(467)):Error(a(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=no(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===ye)return;if(e.$$typeof===ue)return Da(e)}throw Error(a(438,String(e)))}function fs(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=T;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),V,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Va&&(d=!0);else if((Uo&p)===p){u=u.next,p===Va&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,sd|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Jr(o,e.memoizedState)&&(Fc=!0,d&&(n=Ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);Jr(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=B,i=cs(),o=L;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!Jr((V||i).memoizedState,n);if(s&&(i.memoizedState=n,Fc=!0),i=i.queue,Hs(bs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,i,n,t),null),e){if(r.flags|=2048,K===null)throw Error(a(349));o||Uo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=ls(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Jr(e,n)}catch{return!0}}function Ss(e){var t=Pi(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,V,typeof r==`function`?r:ps)}function Ts(e,t,n,r,i){if(pc(e))throw Error(a(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};o.types=a===null?null:a.types,E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(L){var n=K.formState;if(n!==null){e:{var r=B;if(L){if(I){t:{for(var i=I,a=la;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=lm(i.nextSibling),r=i.data===`F!`;break e}}ua(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,B,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,B,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),V,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Za?$a:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=V;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=ls(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();B.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&$o(r,V.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(B.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=ls(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Uo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Jr(n,t)?n:Oo.current===null?!(Uo&106)||Uo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Jr(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};s.types=o===null?null:o.types,E.T=s,fc(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Ga(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(a(476));ec(e,rc(e).queue,t,Te,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Da(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=yo(n);var r=bo(t,e,n);r!==null&&(Pd(r,t,n),xo(r,t,n)),t={cache:Pa()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Ni(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Jr(s,o))return Mi(e,t,i,0),K===null&&ji(),!1}catch{}if(n=Ni(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(a(479))}else t=Ni(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===B||t!==null&&t===B}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var gc={readContext:Da,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Da,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Da,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,B,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,i=ss();if(L){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),K===null)throw Error(a(349));J&127||vs(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(L){var n=na,r=ta;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,B)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Da,use:ds,useCallback:Xs,useContext:Da,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),V.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Da,use:ds,useCallback:Xs,useContext:Da,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return V===null?Qs(n,e,t):$s(n,V.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return V===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=yo(n);r.tag=2,t!=null&&(r.callback=t),t=bo(e,r,n),t!==null&&(Pd(t,e,n),xo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Yr(n,r)||!Yr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Di(e)}function Ec(e){console.error(e)}function Dc(e){Di(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=yo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=yo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&wa(t,n,i,!0),n=No.current,n!==null){switch(n.tag){case 31:case 13:case 19:return z===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(a(435,n.tag))}return mf(e,r,i),Kd(),!1}if(L)return t=No.current,t===null?(r!==R&&(t=Error(a(423),{cause:r}),ga(Yi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Yi(r,n),i=Ac(e.stateNode,r,i),So(e,i),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==R&&(e=Error(a(422),{cause:r}),ga(Yi(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=Yi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Yi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ac(n.stateNode,r,e),So(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jc(i),Mc(i,e,n,r),So(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(a(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?ho(t,null,n,r):mo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ea(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(L&&s&&aa(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Bi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Yr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Vi(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Yr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ya(t,a===null?null:a.cachePool),a===null?jo():Ao(t,a),Io(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ya(t,null),jo(),Lo()):(Ya(t,a.cachePool),Ao(t,a),Lo(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Ja();return a=a===null?null:{parent:Na._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ya(t,null),jo(),Io(t),e!==null&&wa(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return mo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Fo(t),(e=I)?(e=am(e,la),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ea===null?null:{id:ta,overflow:na},retryLane:536870912,hydrationErrors:null},n=Ki(e),n.return=t,t.child=n,F=t,I=null)):e=null,e===null)throw ua(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Fo(t),i){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(Fc||wa(e,t,n,!1),i=(n&e.childLanes)!==0,Fc||i){if(Oo.current===null){if(r=K,r!==null&&(s=Tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Pi(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,I=lm(s.nextSibling),F=t,L=!0,ca=null,la=!1,e!==null&&sa(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Vi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ea(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(L&&r&&aa(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ea(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(L&&r&&aa(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ea(t),t.stateNode===null){var a=Li,o=n.contextType;typeof o==`object`&&o&&(a=Da(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},_o(t),o=n.contextType,a.context=typeof o==`object`&&o?Da(o):Li,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),To(t,r,a,i),wo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Li,typeof u==`object`&&u&&(o=Da(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),go=!1;var f=t.memoizedState;a.state=f,To(t,r,a,i),wo(),l=t.memoizedState,s||f!==l||go?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=go||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,vo(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Li,typeof l==`object`&&l&&(c=Da(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),go=!1,f=t.memoizedState,a.state=f,To(t,r,a,i),wo();var p=t.memoizedState;o!==d||f!==p||go||e!==null&&e.dependencies!==null&&Ta(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=go||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ta(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=mo(t,e.child,null,i),t.child=mo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return ma(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Xa()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?Po(t):Lo(),(e=I)?(e=am(e,la),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ea===null?null:{id:ta,overflow:na},retryLane:536870912,hydrationErrors:null},n=Ki(e),n.return=t,t.child=n,F=t,I=null)):e=null,e===null)throw ua(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Wi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Po(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Vi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Wi(i,a,n,null),i.flags|=2):i=Vi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Xa():(s=Na._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Vi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=zi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return mo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Lo(),o=i.fallback,s=t.mode,i=nl({mode:`visible`,children:i.children},s),o=Wi(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,mo(t,e.child,null,c),i=t.child,i.memoizedState=Qc(c),i.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,i)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,ga({value:i,source:null,stack:null})),rl(e,t,c)}if(Fc||wa(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Oo.current!==null)return rl(e,t,c);if(r=K,r!==null&&(i=Tt(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,Pi(e,i),Pd(r,e,i),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,I=lm(o.nextSibling),F=t,L=!0,ca=null,la=!1,e!==null&&sa(t,e),t=tl(t,i.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Sa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=L?N:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ba(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(wa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=Vi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Vi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ta(e)))}function pl(e,t,n){switch(t.tag){case 3:Ne(t,t.stateNode.containerInfo),ba(t,Na,e.memoizedState.cache),ma();break;case 27:case 5:Fe(t);break;case 4:Ne(t,t.stateNode.containerInfo);break;case 10:ba(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=wa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Po(t),e=dl(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(wa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ba(t,Na,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,L&&t.flags&1048576&&ia(t,N,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ro(t.elementType),t.type=e,typeof e==`function`)Bi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===de){t.tag=11,t=Lc(null,t,e,r,n);break e}if(i===me){t.tag=14,t=Rc(null,t,e,r,n);break e}if(i===ue){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=Ce(e)||e,Error(a(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=wc(r,t.pendingProps),Yc(e,t,r,i,n);case 3:e:{if(Ne(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,vo(e,t),To(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ba(t,Na,r),r!==o.cache&&Ca(t,[Na],n,!0),wo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==i){i=Yi(Error(a(424)),t),ga(i),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,I=lm(e.firstChild),F=t,L=!0,ca=null,la=!0,n=ho(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ma(),r===i){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&L&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),F=t,la=!0,i=I,Sp(t.type)?(um=i,I=lm(r.firstChild)):I=i),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((i=r=I)&&(r=rm(r,t.type,t.pendingProps,la),r===null?i=!1:(t.stateNode=r,F=t,I=lm(r.firstChild),la=!1,i=!0)),i||ua(t)),Fe(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(i,o)?r=null:s!==null&&pp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=es(e,t,rs,null,null,n),sh._currentValue=i),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=im(n,t.pendingProps,la),n===null?e=!1:(t.stateNode=n,F=t,I=null,e=!0)),e||ua(t)),null;case 13:return el(e,t,n);case 4:return Ne(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=mo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ea(t),i=Da(i),r=r(i),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ea(t),r=Da(Na),e===null?(i=Ja(),i===null&&(i=K,o=Pa(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},_o(t),ba(t,Na,i)):((e.lanes&n)!==0&&(vo(e,t),To(t,null,null,n),wo()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,ba(t,Na,r),r!==i.cache&&Ca(t,[Na],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ba(t,Na,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&aa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw io=eo,Qa}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw io=eo,Qa}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(oa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),xa(Na),Pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(pa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ha())),H(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,i,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,i,e,r,n)),null;case 27:if(Ie(t),n=je.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return H(t),t.subtreeFlags&=-33554433,null}e=ke.current,pa(t)?da(t,e):(e=hm(i,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Ie(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=ke.current,pa(t))da(t,o);else{var s=lp(je.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[jt]=t,o[Mt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=je.current,pa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=F,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ua(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=pa(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(557));e[jt]=t}else ma(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ha(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(a(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=pa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(a(317));i[jt]=t}else ma(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),i=!1}else i=ha(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Pe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return xa(t.type),H(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return H(t),null;if(i=!!(t.flags&128),o=r.rendering,o===null){if(i)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Hi(n,e),n=n.sibling;return Bo(t,zo.current&1|2),L&&ra(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>_d&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Ho(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!L)return H(t),null}else 2*Ye()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,o=zo.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?Bo(t,o):(n=o,k(No,t),k(zo,n),z===null&&(z=t)),L&&ra(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Ro(t),Mo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&O(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),xa(Na),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(a(156,t.tag))}function xl(e,t){switch(oa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xa(Na),Pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ie(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(a(340));ma()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));ma()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pe(),null;case 10:return xa(t.type),null;case 22:case 23:return Ro(t),Mo(),e!==null&&O(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return xa(Na),null;default:return null}}function Sl(e,t){switch(oa(t),t.tag){case 3:xa(Na),Pe();break;case 26:case 27:case 5:Ie(t);break;case 4:Pe();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:xa(t.type);break;case 22:case 23:Ro(t),Mo(),e!==null&&O(qa);break;case 24:xa(Na)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Do(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=wi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),kl(e,r),A=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),A=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;t=Ei(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=wi(r,n),a=Ei(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ei(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=wi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=Ei(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=wi(t,e.stateNode);t=Ei(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=wi(n,r),a=Ei(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=ei(e),ti(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=wi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Ei(i.default,i.update),i!==`none`&&ql(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Do(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(a(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(a(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),i&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[jt]=e,Gt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[jt]=e,Gt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):i.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),r!==null&&i&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),i&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),A=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),i&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),A=!1;break;case 4:i=su,su=ou,r=tn(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,A&&fu&&(pu=!0),A=r,su=i;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ye()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:i&512&&(U||r===null||Ol(r,r.return)),i=tn(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&Ei(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&A&&(e.flags|=4),fu=o,A=i;break;case 21:break;case 7:i&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Nl(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(Ml(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=wi(a,o),o=wi(n.memoizedProps,o);var s=Ei(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Eo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Fa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Fa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Fa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Da(Na),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Da(Na).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:E.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(J&536870912)||L){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=No.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(wi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),xt(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),i=r?Yd(e,t):qd(e,t,!0),o=r;do{if(i===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))i=qd(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,i=4;break e}o=pd,pd=i,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=hd+300-Ye(),10<i)){if(Rd(r,t,ud,!nd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ye():(a&4194048)===a?gd-Ye():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Jr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,ya=va=null,os(e),so=null,co=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Vi(e.current,null),J=t,Y=0,td=null,nd=!1,rd=gt(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=_t(e,t),ji(),n}function Hd(e,t){B=null,E.H=gc,t===Za||t===$a?(t=ao(),Y=3):t===Qa?(t=ao(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Yi(t,e.current)))}function Ud(){var e=No.current;return e===null?!0:(J&4194048)===J?z===null:(J&62914560)===J||J&536870912?e===z:!1}function Wd(){var e=E.H;return E.H=gc,e===null?gc:e}function Gd(){var e=E.A;return E.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&No.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:No.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ya=va=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,ji()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),i=Gd();K!==e||J!==t?(vd=null,_d=Ye()+500,Vd(e,t)):rd=gt(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(to(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:to(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(a(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ya=va=null,E.H=r,E.A=i,G=n,q===null?(K=null,J=0,ji(),od):0}function Xd(){for(;q!==null&&!qe();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===F&&(L?(fa(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(fa(r),L=!0));default:Sl(n,t),t=q=Hi(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){ya=va=null,os(t),so=null,co=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Yi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Yi(n,e.current)),q=null;return}t.flags&32768?(L||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=No.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ai,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ra(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf($e,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=E.T,E.T=null,i=D.p,D.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,D.p=i,E.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=E.T,E.T=null;var i=D.p;D.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=ei(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&$r(s.ownerDocument.documentElement,s)){if(c!==null&&ti(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Qr(s,h),v=Qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,D.p=i,E.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Je();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=E.T,a=D.p,D.p=2,E.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{E.T=n,D.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Fa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=E.T,i=D.p;try{D.p=32>n?32:n,E.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(a(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,o)}catch{}return!0}finally{D.p=i,E.T=r,uf(e,t)}}function pf(e,t,n){t=Yi(n,t),t=Ac(e.stateNode,t,2),e=bo(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Yi(n,e),n=jc(2),r=bo(t,n,2),r!==null&&(Mc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Ye()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Pi(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ge(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=ht(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ye(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),Dt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=jf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=ht(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?Ge(Ze,Of):kf()})}function Pf(){if(Tf===0){var e=Va;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<xi.length;Lf++){var Rf=xi[Lf];Si(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Si(pi,`onAnimationEnd`),Si(mi,`onAnimationIteration`),Si(hi,`onAnimationStart`),Si(`dblclick`,`onDoubleClick`),Si(`focusin`,`onFocus`),Si(`focusout`,`onBlur`),Si(gi,`onTransitionRun`),Si(_i,`onTransitionStart`),Si(vi,`onTransitionCancel`),Si(yi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Di(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Di(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Vt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),o=[];e:{var s=bi.get(e);if(s!==void 0){var c=Jn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:c=dr;break;case`focusin`:u=`focus`,c=rr;break;case`focusout`:u=`blur`,c=rr;break;case`beforeblur`:case`afterblur`:c=rr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=tr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=nr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=mr;break;case pi:case mi:case hi:c=j;break;case yi:c=hr;break;case`scroll`:case`scrollend`:c=Xn;break;case`wheel`:c=M;break;case`copy`:case`cut`:case`paste`:c=ir;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=fr;break;case`submit`:c=pr;break;case`toggle`:case`beforetoggle`:c=gr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Vt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=tr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=fr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ut(s),h=c==null?u:Ut(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ne(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ut(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Ir;else if(Ar(s)){if(Lr)_=Kr;else{_=Wr;var v=Ur}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&Cn(r.elementType)&&(_=Ir):_=Gr;if(_&&=_(e,r)){jr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ut(r):window,e){case`focusin`:(Ar(v)||v.contentEditable===`true`)&&(ri=v,ii=r,ai=null);break;case`focusout`:ai=ii=ri=null;break;case`mousedown`:oi=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:oi=!1,si(o,n,i);break;case`selectionchange`:if(ni)break;case`keydown`:case`keyup`:si(o,n,i)}var y;if(vr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Er?wr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(xr&&n.locale!==`ko`&&(Er||b!==`onCompositionStart`?b===`onCompositionEnd`&&Er&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Er=!0)),v=Jf(r,b),0<v.length&&(b=new ar(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Tr(n),y!==null&&(b.data=y)))),(y=br?Dr(e,n):Or(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ar(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:Sn(e,r,o);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:an(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:an(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:an(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:an(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,i,o){switch(n){case`style`:Sn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}vn(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),i=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(A=!0),p=i;break;case`defaultValue`:i!==o&&(A=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}_n(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ne(n,a,C),t===null?t=!1:(h(t,!0,S,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ne(r,a,C),t===null?t=!1:(h(t,!0,te,a,r),a=ee,x=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(a(452));return e;case`head`:if(e=t.head,!e)throw Error(a(453));return e;case`body`:if(e=t.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=D.d;D.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=je.current)?bm(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Wt(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var o=e.querySelector(Fm(i));if(o)return t.state.loading|=4,t.instance=o,Gt(o),o;r=Im(n),(i=vm.get(i))&&Hm(r,i),o=(e.ownerDocument||e).createElement(`link`),Gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(i=e.querySelector(zm(o)))?(t.instance=i,Gt(i),i):(r=n,(i=vm.get(o))&&(r=w({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Gt(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=zi(3,null,null,t),e.current=a,a.stateNode=e,t=Pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},_o(a),e}function uh(e){return e?e=Li:Li}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=yo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=bo(e,r,t),n!==null&&(Pd(n,e,t),xo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Pi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Pi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function vh(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Ye()+500,Df(0,!1))}}break;case 31:case 13:s=Pi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(a(527,Kh,`19.3.1`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!s(e))throw Error(a(299));var n=!1,r=``,i=Tc,o=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,o,c,Uh),e[Nt]=t.current,Wf(e),new Wh(t)},e.hydrateRoot=function(e,t,n){if(!s(e))throw Error(a(299));var r=!1,i=``,o=Tc,c=Ec,l=Dc,u=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=lh(e,1,!0,t,n??null,r,i,u,o,c,l,Uh),t.context=uh(null),n=t.current,r=jd(),r=Et(r),i=yo(r),i.callback=null,bo(n,i,r),n=r,t.current.lanes=n,xt(t,n),Ef(t),e[Nt]=t.current,Wf(e),new Gh(t)}})),u=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=l()}))(),d=n({FormPathError:()=>E,createReducerHook:()=>te,createSelectableContext:()=>se,createStrictContext:()=>w,inspector:()=>x,useAnnouncer:()=>ve,useArray:()=>ye,useAsync:()=>xe,useAsyncReducer:()=>we,useAutoSave:()=>Pe,useBoolean:()=>Fe,useClickOutside:()=>Re,useClipboard:()=>ze,useCookie:()=>Ke,useDebounce:()=>qe,useDerivedState:()=>tt,useDirtyState:()=>nt,useElement:()=>Ie,useElementSize:()=>rt,useEventCallback:()=>T,useEventListener:()=>Le,useField:()=>_t,useFieldArray:()=>vt,useFocusTrap:()=>jt,useFocusVisible:()=>Mt,useForm:()=>gt,useFormState:()=>pn,useGlobalState:()=>Nt,useIdle:()=>Ft,useInert:()=>Vt,useIntersectionObserver:()=>Ht,useInterval:()=>Ut,useKeyStroke:()=>qt,useLocalStorage:()=>dn,useMediaQuery:()=>fn,useMultiStepForm:()=>mn,useObjectState:()=>hn,useOnlineStatus:()=>_n,usePageVisibility:()=>yn,usePersistedState:()=>bn,usePrevious:()=>xn,useReducedMotion:()=>Sn,useResettableState:()=>Cn,useRestoreFocus:()=>kt,useRovingTabIndex:()=>kn,useScroll:()=>Mn,useScrollLock:()=>Ln,useSessionStorage:()=>Rn,useStateMachine:()=>Bn,useStateRef:()=>Ce,useThrottle:()=>Vn,useTimeout:()=>Hn,useURLState:()=>Jn,useValidation:()=>Xn,useWatch:()=>Zn,useWindowSize:()=>tr}),f=o();function p(){let e=new Set;return{subscribe(t){return e.add(t),()=>{e.delete(t)}},emit(){e.forEach(e=>e())}}}var m=new Map,h=p(),g=!1,_=0,v=()=>++_;function y(e,t,n){let r=Object.getOwnPropertyDescriptor(e,t);if(r)return`value`in r?b(r.value,n):`[accessor]`;let i=Object.getPrototypeOf(e);return i&&y(i,t,n)}function b(e,t){if(typeof e==`function`)return`[function]`;if(typeof e!=`object`||!e)return e;if(typeof window<`u`&&e===window)return`[window]`;if(typeof Node<`u`&&e instanceof Node)return`[${e.nodeName}]`;if(`$$typeof`in e)return`[React element]`;if(e instanceof Date)return new Date(e);let n=t.get(e);if(n!==void 0)return n;if(e instanceof Error){let n={};return t.set(e,n),n.name=y(e,`name`,t),n.message=y(e,`message`,t),n}if(e instanceof Map){let n=new Map;return t.set(e,n),Map.prototype.forEach.call(e,(e,r)=>{n.set(b(r,t),b(e,t))}),n}if(e instanceof Set){let n=new Set;return t.set(e,n),Set.prototype.forEach.call(e,e=>{n.add(b(e,t))}),n}let r=Array.isArray(e)?Array(e.length):{};t.set(e,r);for(let n of Object.keys(e)){let i=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(r,n,{value:i&&`value`in i?b(i.value,t):`[accessor]`,enumerable:!0,writable:!0,configurable:!0})}return r}function ee(e){try{return b(e,new Map)}catch{return`[unreadable]`}}var x={enable(){g=!0},disable(){g=!1,m.clear(),h.emit()},entries:()=>[...m.values()].map(e=>({...e,value:ee(e.value)})),subscribe:e=>h.subscribe(e)};function S(e,t,n){let[r]=(0,f.useState)(v);(0,f.useEffect)(()=>{if(!g)return;let i=m.get(r);i&&Object.is(i.value,t)&&i.label===n||(m.set(r,{id:r,hook:e,label:n,value:t}),h.emit())}),(0,f.useEffect)(()=>()=>{m.delete(r)&&h.emit()},[r])}function te(e,t){return function(n=e,r){let[i,a]=(0,f.useState)(n),[o]=(0,f.useState)(()=>Object.fromEntries(Object.entries(t).map(([e,t])=>[e,(...e)=>a(n=>t(n,...e))])));return S(`createReducerHook`,i,r?.label),[i,o]}}var C=e=>Error(`No provider found for the "${e}" context. Wrap this component in its provider.`),ne=Symbol(`missing provider`);function w(e){let t=(0,f.createContext)(ne);t.displayName=e;function n({value:n,children:r}){return S(`createStrictContext`,n,e),(0,f.createElement)(t.Provider,{value:n},r)}function r(){let n=(0,f.useContext)(t);if(n===ne)throw C(e);return n}return[n,r]}var re=typeof window>`u`?f.useEffect:f.useLayoutEffect;function ie(e,t,n){let r;return()=>{let i=e();if(r&&Object.is(r.value,i))return r.result;let a=t(i),o=r&&n(r.result,a)?r.result:a;return r={value:i,result:o},o}}function ae(e,t,n,r=Object.is,i=t){let a=(0,f.useMemo)(()=>ie(t,n,r),[t,n,r]),o=(0,f.useMemo)(()=>ie(i,n,r),[i,n,r]);return(0,f.useSyncExternalStore)(e,a,o)}function oe(e){let t={committed:e,latest:e,rendering:!1,read:()=>t.rendering?t.latest:t.committed,...p()};return t}function se(e){let t=(0,f.createContext)(null);t.displayName=e;function n({value:n,children:r}){let[i]=(0,f.useState)(()=>oe(n));return i.latest=n,i.rendering=!0,queueMicrotask(()=>{i.rendering=!1}),(0,f.useSyncExternalStore)(i.subscribe,i.read,i.read),(0,f.useInsertionEffect)(()=>{i.committed=n},[i,n]),re(()=>i.emit(),[i,n]),S(`createSelectableContext`,n,e),(0,f.createElement)(t.Provider,{value:i},r)}function r(n,r){let i=(0,f.useContext)(t);if(!i)throw C(e);return ae(i.subscribe,i.read,n,r)}return[n,r]}var ce=`[data-hooklink-keep]`,le=`data-hooklink-live`,ue=`[${le}]`,de=5e3,fe=8,pe=new Map;function me(e){let t=document.createElement(`div`);t.setAttribute(le,``),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`});let n=e=>{let n=t.appendChild(document.createElement(`div`));return n.setAttribute(`role`,e),n.setAttribute(`aria-atomic`,`false`),n};return e.append(t),{element:t,regions:{polite:n(`status`),assertive:n(`alert`)},users:0}}function he(e){let t=pe.get(e);if(t&&!t.element.isConnected){let{users:n}=t;t={...me(e),users:n},pe.set(e,t)}return t||(t=me(e),pe.set(e,t)),t}function ge(e){return he(e).users++,()=>{let t=pe.get(e);t&&--t.users<=0&&(t.element.remove(),pe.delete(e))}}function _e(e,t,n){let r=he(e).regions[n],i=r.appendChild(document.createElement(`div`));for(i.textContent=t,setTimeout(()=>i.remove(),de);r.childElementCount>fe;)r.firstElementChild?.remove()}function T(e){let t=(0,f.useRef)(e);return(0,f.useInsertionEffect)(()=>{t.current=e},[e]),(0,f.useCallback)((...e)=>t.current(...e),[])}function ve({container:e}={}){let t=(0,f.useRef)(`live`),n=(0,f.useRef)([]);return re(()=>{t.current=`live`;let r=e??document.body,i=ge(r),a=n.current;for(let[e,t]of a.splice(0))_e(r,e,t);return()=>{t.current=`closing`,i(),queueMicrotask(()=>{t.current===`closing`&&(t.current=`gone`,a.length=0)})}},[e]),T((r,i=`polite`)=>{typeof document<`u`&&t.current!==`gone`&&(t.current===`closing`?n.current.push([r,i]):_e(e??document.body,r,i))})}function ye(e=[],t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n),a=(0,f.useCallback)((...e)=>{i(t=>[...t,...e])},[]),o=(0,f.useCallback)((e,t)=>{i(n=>n.map((n,r)=>r===e?t:n))},[]),s=(0,f.useCallback)(e=>{i(t=>t.filter((t,n)=>n!==e))},[]),c=(0,f.useCallback)(()=>i([]),[]),l=(0,f.useCallback)(()=>i(n),[n]);return S(`useArray`,r,t?.label),{items:r,setItems:i,push:a,updateAt:o,removeAt:s,clear:c,reset:l}}var be=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]));function xe(e,t=[],n){let[r,i]=(0,f.useState)({deps:t,generation:0,attempt:0});be(r.deps,t)||i({deps:t,generation:r.generation+1,attempt:0});let[a,o]=(0,f.useState)(),s=T(e);(0,f.useEffect)(()=>{let e=new AbortController,t=t=>{e.signal.aborted||o({run:r,...t})};return new Promise(t=>t(s(e.signal))).then(e=>t({data:e}),e=>t({error:e})),()=>e.abort()},[r,s]);let c=(0,f.useCallback)(()=>i(e=>({...e,attempt:e.attempt+1})),[]),l=a?.run===r,u=a?.run.generation===r.generation?a.data:void 0,d=l?a.error:void 0,p=(0,f.useMemo)(()=>({data:u,error:d,loading:!l}),[u,d,l]);return S(`useAsync`,p,n?.label),{...p,reload:c}}function Se(e){let[t,n]=(0,f.useState)(e),r=(0,f.useRef)(t);return[t,(0,f.useCallback)(e=>{let t=typeof e==`function`?e(r.current):e;r.current=t,n(()=>t)},[]),r]}function Ce(e,t){let n=Se(e);return S(`useStateRef`,n[0],t?.label),n}function we(e,t,n){let[r,i,a]=Se(t),[o,s]=(0,f.useState)(0),c=T(e),l=(0,f.useCallback)(()=>a.current,[a]),u=(0,f.useCallback)(function e(t){if(typeof t!=`function`){i(e=>c(e,t));return}let n=t;return s(e=>e+1),new Promise(t=>t(n(e,l))).finally(()=>s(e=>e-1))},[i,c,l]);return S(`useAsyncReducer`,r,n?.label),[r,u,o>0]}var E=class extends Error{constructor(e){super(`Hooklink form: ${e}`),this.name=`FormPathError`}},D=new Set([`__proto__`,`constructor`,`prototype`]),Te=/^(?:0|[1-9][0-9]{0,8})$/,Ee=512,De=32,Oe=e=>Te.test(e);function O(e){if(typeof e!=`string`||e===``||e.length>Ee)return;let t=e.split(`.`);if(!(t.length>De)){for(let e of t)if(e===``||D.has(e))return;return t}}function k(e){let t=O(e);if(!t)throw new E(`${typeof e==`string`&&e.length<=60?`"${e}"`:`this path`} is not a usable field path. Use names joined by dots, such as "address.city" or "items.0.name"; empty parts and the names __proto__, constructor and prototype are refused, and paths are limited to ${De} parts.`);return t}var ke=e=>{let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function Ae(e,t){let n=e;for(let e of t){if(typeof n!=`object`||!n)return;if(Array.isArray(n)){if(!Oe(e))return;n=n[Number(e)]}else{if(!Object.hasOwn(n,e))return;n=n[e]}}return n}function je(e,t,n,r){if(n===t.length)return r;let i=t[n],a=e??(Oe(i)?[]:{});if(typeof a!=`object`)throw new E(`"${t.slice(0,n).join(`.`)}" holds a ${typeof a}, so "${i}" cannot be set inside it.`);if(Array.isArray(a)){if(!Oe(i))throw new E(`"${t.slice(0,n).join(`.`)}" is a list, so "${i}" is not a usable position in it.`);let e=Number(i);if(e>a.length)throw new E(`There is no item ${e-1} yet, so item ${e} cannot be set. Append items in order.`);let o=a.slice();return o[e]=je(o[e],t,n+1,r),o}if(!ke(a))throw new E(`"${t.slice(0,n).join(`.`)}" is not a plain object, so "${i}" cannot be set inside it.`);let o=a,s={...o};return s[i]=je(Object.hasOwn(o,i)?o[i]:void 0,t,n+1,r),s}function Me(e,t,n){return je(e,t,0,n)}function Ne(e,t){if(Object.is(e,t))return!0;if(typeof e!=`object`||typeof t!=`object`||e===null||t===null)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&e.getTime()===t.getTime();if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((e,n)=>Ne(e,t[n]));if(!ke(e)||!ke(t))return!1;let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>Object.hasOwn(t,n)&&Ne(e[n],t[n]))}function Pe(e,t,n={}){let{delay:r=1e3,enabled:i=!0,saveOnUnmount:a}=n,o=T(n.isEqual??Ne),s=T(t),[c,l]=(0,f.useState)(()=>({saved:`initialValue`in n?n.initialValue:e,saving:!1})),u=(0,f.useRef)(null);u.current??={saved:c.saved};let d=(0,f.useRef)({value:e,enabled:i,saveOnUnmount:a});re(()=>{d.current={value:e,enabled:i,saveOnUnmount:a}});let p=T(async e=>{let t=u.current,n=d.current.value;if(o(n,t.saved)||!e&&t.failed&&o(n,t.failed.value))return;if(t.inFlight)return t.again=!0,t.inFlight;let r=new AbortController;t.controller=r,t.again=!1,l(e=>({...e,saving:!0}));let i=(async()=>{try{if(await null,r.signal.aborted||(await s(n,r.signal),r.signal.aborted))return;t.saved=n,t.failed=void 0,l({saved:n,saving:!1,savedAt:Date.now()})}catch(e){r.signal.aborted||(t.failed={value:n,error:e},l(e=>({...e,saving:!1,failed:t.failed})))}finally{t.inFlight=void 0,!r.signal.aborted&&t.again&&d.current.enabled&&await p()}})();return t.inFlight=i,i});(0,f.useEffect)(()=>{let t=u.current;if(t.failed&&!o(e,t.failed.value)&&(t.failed=void 0),i&&!o(e,t.saved))return t.timer=setTimeout(()=>void p(),r),()=>clearTimeout(t.timer)},[e,i,r,o,p,c.saved]),(0,f.useEffect)(()=>{let e=u.current;return e.gone=!1,()=>{e.gone=!0,e.controller?.abort(),d.current.saveOnUnmount&&d.current.enabled&&!(e.failed&&o(d.current.value,e.failed.value))&&!o(d.current.value,e.saved)&&(async()=>s(d.current.value,new AbortController().signal))().catch(()=>{})}},[o,s]);let m=T(async()=>{let e=u.current;clearTimeout(e.timer),e.inFlight&&(await e.inFlight,e.gone)||await p(!0)}),h=!o(e,c.saved);return{status:c.saving?`saving`:c.failed?`error`:h?`waiting`:c.savedAt===void 0?`idle`:`saved`,error:c.failed?.error,savedAt:c.savedAt,flush:m}}function Fe(e=!1,t){let[n,r]=(0,f.useState)(e),i=(0,f.useCallback)(()=>r(!0),[]),a=(0,f.useCallback)(()=>r(!1),[]),o=(0,f.useCallback)(()=>r(e=>!e),[]);return S(`useBoolean`,n,t?.label),{value:n,setValue:r,setTrue:i,setFalse:a,toggle:o}}function Ie(){let[e,t]=(0,f.useState)(null);return[e,t]}function Le(e,t,n,r={}){let i=T(t),{capture:a,passive:o,once:s,signal:c}=r;(0,f.useEffect)(()=>{let t=n===void 0?window:n;if(!t)return;let r={capture:a,passive:o,once:s,signal:c};return t.addEventListener(e,i,r),()=>t.removeEventListener(e,i,r)},[e,n,i,a,o,s,c])}function Re(e){let[t,n]=Ie();return Le(`pointerdown`,n=>{t&&!n.composedPath().includes(t)&&e(n)},t?document:null,{capture:!0}),n}function ze(e=2e3){let[t,n]=(0,f.useState)(),r=(0,f.useRef)(0),i=(0,f.useCallback)(async e=>{let t=++r.current,i=e=>{t===r.current&&n(e)};try{return await navigator.clipboard.writeText(e),i({copied:!0}),!0}catch(e){return i({copied:!1,error:e}),!1}},[]);return(0,f.useEffect)(()=>{if(!t?.copied)return;let r=setTimeout(()=>n(void 0),e);return()=>clearTimeout(r)},[t,e]),{copy:i,copied:t?.copied??!1,error:t?.error}}var Be=p();function Ve(e){let t;try{t=document.cookie}catch{return}let n=`${e}=`,r=t.split(`; `).find(e=>e.startsWith(n));if(r===void 0)return;let i=r.slice(n.length);try{return decodeURIComponent(i)}catch{return i}}function He(e,t){throw Error(`useCookie: the ${e} ${JSON.stringify(t)} is not allowed`)}function Ue(e,t,n=``){[...t].some(e=>e===`;`||e===n||e<` `||e===``)&&He(e,t)}function We(e){let t=Number.isFinite(e)?Math.floor(e):NaN;return Number.isSafeInteger(t)||He(`maxAge`,String(e)),t}function Ge(e,t,n){let{maxAge:r,path:i=`/`,domain:a,sameSite:o=`Lax`,secure:s}=n;Ue(`name`,e,`=`),Ue(`path`,i),Ue(`domain`,a??``),Ue(`sameSite`,o);let c=[`${e}=${encodeURIComponent(t)}`,`Path=${i}`,`SameSite=${o}`];r!==void 0&&c.push(`Max-Age=${We(r)}`),a&&c.push(`Domain=${a}`),(s||o===`None`)&&c.push(`Secure`);try{document.cookie=c.join(`; `)}catch{}Be.emit()}function Ke(e,t){let n=(0,f.useSyncExternalStore)(Be.subscribe,()=>Ve(e),()=>t),r=(0,f.useCallback)((t,n={})=>Ge(e,t,n),[e]),i=(0,f.useCallback)((t={})=>Ge(e,``,{...t,maxAge:0}),[e]);return S(`useCookie`,n,e),[n,r,i]}function qe(e,t){let[n,r]=(0,f.useState)(()=>e);return(0,f.useEffect)(()=>{let n=setTimeout(()=>r(()=>e),t);return()=>clearTimeout(n)},[e,t]),n}var Je=e=>typeof e==`function`?e():e;function Ye(e,t){let[n,r]=(0,f.useState)(()=>({key:t,value:Je(e)}));if(n.key===t)return n.value;let i={key:t,value:Je(e)};return r(i),i.value}var Xe=new Map,Ze=p();function Qe(e,t){return Xe.has(e)?Xe.get(e):t}function $e(e,t,n){let r=Qe(e,t),i=typeof n==`function`?n(r):n;Xe.set(e,i),Ze.emit()}function et(e,t){let n=Ye(t,e);return re(()=>{Xe.has(e)||(Xe.set(e,n),Ze.emit())},[e,n]),n}function tt(e,t,n,r){let i=et(e,t),a=(0,f.useCallback)(()=>Qe(e,i),[e,i]),o=(0,f.useCallback)(()=>i,[i]),s=ae(Ze.subscribe,a,n,r,o),c=(0,f.useCallback)(t=>$e(e,i,t),[e,i]);return S(`useDerivedState`,s,e),[s,c]}function nt(e,t={}){let[n,r]=(0,f.useState)(()=>`initialValue`in t?t.initialValue:e),i=!(t.isEqual??Ne)(e,n),a=t.warnOnLeave===!0&&i;return(0,f.useEffect)(()=>{if(!a)return;let e=e=>{e.preventDefault(),e.returnValue=``};return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[a]),{dirty:i,baseline:n,markClean:T((...t)=>r(()=>t.length>0?t[0]:e))}}function rt(){let[e,t]=Ie(),[n,r]=(0,f.useState)();(0,f.useEffect)(()=>{if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(t=>{let n=t[t.length-1];if(!n)return;let i=n.borderBoxSize?.[0],a=/^(vertical|sideways)/.test(getComputedStyle(e).writingMode),o=a?`blockSize`:`inlineSize`,s=a?`inlineSize`:`blockSize`,c=i?i[o]:n.contentRect.width,l=i?i[s]:n.contentRect.height;r(t=>t?.element===e&&t.width===c&&t.height===l?t:{element:e,width:c,height:l})});return t.observe(e,{box:`border-box`}),()=>t.disconnect()},[e]);let i=n&&n.element===e?n:void 0;return{ref:t,width:i?.width??0,height:i?.height??0}}var it=e=>e.replace(/[%.[\]]/g,e=>`%${e.charCodeAt(0).toString(16)}`),at=e=>e.replace(/%([0-9a-f]{2})/g,(e,t)=>String.fromCharCode(parseInt(t,16))),ot=e=>typeof e==`string`&&e!==``?e:void 0,st=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function ct(e){let t=e,n=e,r=new Map,i=0,a=new Map,o=new Set,s=new Map,c=0,l=new Map,u=new Map,d=new Map,f=new Map,m=new Map,h=p(),g=0,_=0,v=0,y=0,b=0,ee={submitting:!1,submitCount:0,submitted:!1,formError:void 0,droppedErrors:0,submitError:void 0},x={validateOn:`blur`,messages:void 0},S,te,C=()=>`k${++c}`;function ne(e,t,n=s,r=!0){let i=n.get(e);if(i||(i=[],r&&n.set(e,i)),r){for(;i.length<t;)i.push(C());i.length>t&&(i.length=t)}return i}function w(e,n=t,r=s,i=!0){let a=``,o=n;for(let t of e)if(Array.isArray(o)){let e=Oe(t)?Number(t):-1,n=ne(a,o.length,r,i)[e];a+=`[${n??`#${t}`}]`,o=o[e]}else a+=`${a===``?``:`.`}${it(t)}`,o=st(o)&&Object.hasOwn(o,t)?o[t]:void 0;return a}function re(e){let t=[],n=0;for(;n<e.length;)if(e[n]===`[`){let r=e.indexOf(`]`,n),i=s.get(e.slice(0,n))?.indexOf(e.slice(n+1,r))??-1;if(i<0)return;t.push(String(i)),n=r+1}else{e[n]===`.`&&n++;let r=n;for(;r<e.length&&e[r]!==`.`&&e[r]!==`[`;)r++;t.push(at(e.slice(n,r))),n=r}return t.join(`.`)}function ie(e){let t=[];for(let n=0;n<e.length;n++)(e[n]===`.`||e[n]===`[`)&&t.push(e.slice(0,n));return t}let ae=(e,t,n)=>n&&e===t||e.startsWith(`${t}.`)||e.startsWith(`${t}[`);function oe(e,t){for(let n of[...r.keys()])ae(n,e,t)&&r.delete(n);for(let n of[...a.keys()])ae(n,e,t)&&a.delete(n);for(let n of[...o])ae(n,e,t)&&o.delete(n);for(let n of[...s.keys()])ae(n,e,t)&&s.delete(n);for(let n of[...l.keys()])ae(n.slice(2),e,t)&&l.delete(n);v++}function se(e,t){for(let n of[t,...ie(t)])l.set(`${e}:${n}`,(l.get(`${e}:${n}`)??0)+1)}let ce=(e,t)=>(l.get(`${e}:${t}`)??0)+g;function le(){h.emit()}function ue(e){ee={...ee,...e},y++,le()}let de={at:``,value:{}};function fe(){let e=`${v}:${g}`;if(de.at!==e){let t=Object.create(null);for(let[e,n]of r){let i=re(e);i===void 0?r.delete(e):t[i]=n}de={at:e,value:t}}return de.value}function pe(e){return Ae(t,k(e))}function me(e,t){a.set(e,++i),r.get(e)===t||t===void 0&&!r.has(e)||(t===void 0?r.delete(e):r.set(e,t),v++,se(`e`,e),le())}function he(e,n,r=!0){let i=k(e),a=w(i),o=Ae(t,i);Object.is(o,n)||(t=Me(t,i,n),_++,(Array.isArray(o)||Array.isArray(n)||st(o)||st(n))&&((Array.isArray(o)||Array.isArray(n))&&oe(a,!1),g++),se(`v`,a),le(),r&&ge(e,a))}function ge(e,t){let{validateOn:n}=x;n===`change`||n===`blur`&&r.has(t)?De(e):n===`submit`&&r.has(t)&&me(t,void 0)}function _e(e){let t=w(k(e));o.has(t)||(o.add(t),se(`t`,t),le())}function T(e){_e(e),x.validateOn!==`submit`&&De(e)}function ve(e){e&&(n=e),t=n,r=new Map,a.clear(),o=new Set,s=new Map,l.clear(),u.clear(),d.forEach(e=>e.abort()),d.clear(),b++,g++,_++,v++,te?.abort(),S=void 0,ee={submitting:!1,submitCount:0,submitted:!1,formError:void 0,droppedErrors:0,submitError:void 0},y++,le()}function ye(e){let i=k(e),a=w(i),s=Ae(n,i);t=Me(t,i,s),oe(a,!1),r.delete(a),o.delete(a),g++,_++,le()}function be(e){let r=(e,t,n)=>{if(Ne(e,t))return n;if(st(e)&&st(t)&&st(n)){let i={};for(let a of new Set([...Object.keys(n),...Object.keys(e)]))i[a]=Object.hasOwn(e,a)?r(e[a],t[a],n[a]):n[a];return i}return e};t=r(t,n,e),n=e,g++,_++,le()}function xe(e,n){let r=k(e),i=Ae(t,r);if(i!==void 0&&!Array.isArray(i))throw new E(`"${e}" is not a list.`);let a=(i??[]).slice(),o=w(r);n(a,ne(o,a.length),o),t=Me(t,r,a),g++,_++,v++,le()}let Se={append:(e,t)=>xe(e,(e,n)=>(e.push(t),n.push(C()))),prepend:(e,t)=>xe(e,(e,n)=>(e.unshift(t),n.unshift(C()))),insert:(e,t,n)=>xe(e,(e,r)=>{let i=Math.max(0,Math.min(t,e.length));e.splice(i,0,n),r.splice(i,0,C())}),remove:(e,t)=>xe(e,(e,n,r)=>{if(!(t>=0&&t<e.length))return;e.splice(t,1);let[i]=n.splice(t,1);oe(`${r}[${i}]`,!0)}),move:(e,t,n)=>xe(e,(e,r)=>{t>=0&&t<e.length&&n>=0&&n<e.length&&(e.splice(n,0,...e.splice(t,1)),r.splice(n,0,...r.splice(t,1)))}),swap:(e,t,n)=>xe(e,(e,r)=>{t>=0&&t<e.length&&n>=0&&n<e.length&&([e[t],e[n]]=[e[n],e[t]],[r[t],r[n]]=[r[n],r[t]])}),replace:(e,t)=>xe(e,(e,n,r)=>{oe(r,!1),e.length=0,e.push(...t),n.length=0})},Ce=e=>{let t=x.fields;if(t)return t[e.join(`.`)]??t[e.map(e=>Oe(e)?`*`:e).join(`.`)]},we=()=>x.messages?.validationFailed??`This could not be checked. Please try again.`,D=e=>(e.path??[]).map(e=>String(typeof e==`object`?e.key:e)),Te=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function Ee(e,t){let n=[{segments:[],node:t}];for(let t of e.split(`.`))n=n.flatMap(({segments:e,node:n})=>t===`*`?Array.isArray(n)?n.map((t,n)=>({segments:[...e,String(n)],node:t})):[]:[{segments:[...e,t],node:st(n)&&Object.hasOwn(n,t)?n[t]:Array.isArray(n)&&Oe(t)?n[Number(t)]:void 0}]);return n.map(({segments:e})=>e)}async function De(e){let n=k(e),r=w(n),o=(u.get(r)??0)+1;u.set(r,o),d.get(r)?.abort();let s=new AbortController;d.set(r,s);let c=b,l=i,f=t,p=Ae(f,n),m;try{let e=Ce(n);m=ot(e?.validate?.(p,f)),m===void 0&&x.schema&&(m=(await x.schema[`~standard`].validate(f)).issues?.find(e=>Te(D(e),n))?.message),m===void 0&&e?.validateAsync&&(m=ot(await e.validateAsync(p,f,s.signal)))}catch{m=we()}let h=re(r);u.get(r)===o&&b===c&&h!==void 0&&(d.delete(r),Object.is(p,Ae(t,O(h)??n))&&((a.get(r)??0)>l||me(r,m)))}async function ke(e){let n=++b,o=i;d.forEach(e=>e.abort()),d.clear();let c=t,l=new Map,u=(e,t)=>{if(l.set(t,e),Array.isArray(e)){let n=ne(t,e.length);e.forEach((e,r)=>u(e,`${t}[${n[r]}]`))}else if(st(e))for(let n of Object.keys(e))u(e[n],`${t===``?``:`${t}.`}${it(n)}`)};u(c,``);let f=new Map([...s].map(([e,t])=>[e,t.slice()])),p=e=>w(e,c,f,!1),m=e?.map(e=>k(e)),h=m&&new Set(m.map(e=>p(e))),_=new Map,y,ee=c,S=m??Object.keys(x.fields??{}).flatMap(e=>Ee(e,c));try{for(let e of S){let t=ot(Ce(e)?.validate?.(Ae(c,e),c));t&&_.set(p(e),t)}if(x.schema){let e=await x.schema[`~standard`].validate(c);if(e.issues)for(let t of e.issues){let e=D(t);if(e.length===0||O(e.join(`.`))?.length!==e.length){m||(y??=t.message);continue}let n=p(e);h&&!h.has(n)||_.has(n)||_.set(n,t.message)}else ee=e.value}await Promise.all(S.map(async e=>{let t=p(e),n=Ce(e);if(!_.has(t)&&n?.validateAsync)try{let r=ot(await n.validateAsync(Ae(c,e),c,new AbortController().signal));r&&_.set(t,r)}catch{_.set(t,we())}}))}catch{y=we()}if(b!==n)return{ok:!1,output:ee,snapshot:c,keysSnapshot:f};let te=e=>{let n=re(e);return n!==void 0&&Object.is(l.get(e),Ae(t,O(n)??[]))},C=e=>te(e)&&(a.get(e)??0)<=o;if(h)for(let e of h)C(e)&&me(e,_.get(e));else{let e=new Map;for(let[t,n]of _)C(t)&&e.set(t,n);for(let[t,n]of r)C(t)||e.set(t,n);r=e,v++,g++}y===void 0?le():ue({formError:y});let ie=h?[...h].some(e=>r.has(e)):r.size>0;return{ok:_.size===0&&y===void 0&&!ie,output:ee,snapshot:c,keysSnapshot:f}}function je(e){let t=m.get(e);if(!t){let n;t=t=>{if(t){let r=O(e);if(!r)return;n={id:w(r),element:t},f.set(n.id,t)}else n&&=(f.get(n.id)===n.element&&f.delete(n.id),void 0)},m.set(e,t),m.size>5e3&&m.delete(m.keys().next().value)}return t}function Pe(){let e=[...r.keys()].map(e=>f.get(e)).filter(e=>!!e&&e.isConnected);return e.sort((e,t)=>e.compareDocumentPosition(t)&4?-1:1),e[0]?.focus(),e.length>0}function Fe(e){let t=f.get(w(k(e)));return t?.focus(),!!t}function Ie(e,n,i){let a=0;for(let[o,s]of Object.entries(e)){let e=O(o);if(!e||ot(s)===void 0){a++;continue}let c=w(e,n,i,!1),l=re(c);l!==void 0&&Object.is(Ae(n,e),Ae(t,l.split(`.`)))?(r.set(c,s),se(`e`,c)):a++}return v++,a}async function Le(){let e=new AbortController;te=e,ue({submitting:!0,submitCount:ee.submitCount+1,submitted:!0,formError:void 0,droppedErrors:0,submitError:void 0});try{let{ok:t,output:n,snapshot:i,keysSnapshot:a}=await ke();if(e.signal.aborted)return!1;if(!t)return Pe(),!1;let o=await x.onSubmit?.(n,{signal:e.signal});if(e.signal.aborted)return!1;let s=o&&typeof o==`object`?o:void 0,c=0;s?.errors&&(c=Ie(s.errors,i,a));let l=ot(s?.formError)??(c>0?x.messages?.staleErrors?.(c)??`${c} message${c===1?``:`s`} from the server no longer apply because those fields changed.`:void 0);return ue({droppedErrors:c,formError:l}),s?.errors&&r.size>0?(Pe(),!1):l===void 0}catch(t){return e.signal.aborted||ue({submitError:t,formError:x.messages?.validationFailed??`The form could not be submitted. Please try again.`}),!1}finally{te===e&&(te=void 0),e.signal.aborted||ue({submitting:!1})}}function Re(){if(!S){let e=Le().finally(()=>{S===e&&(S=void 0)});S=e}return S}return{subscribe:h.subscribe,configure(e){x=e},getValues:()=>t,getInitialValues:()=>n,getValue:pe,getErrors:fe,getMeta:()=>ee,getError:e=>r.get(w(k(e))),isTouched:e=>o.has(w(k(e))),isDirty:e=>e===void 0?!Ne(t,n):!Ne(pe(e),Ae(n,k(e))),keysOf(e){let n=k(e),r=Ae(t,n);return Array.isArray(r)?ne(w(n),r.length).slice():[]},idOf:e=>w(k(e)),elementOf:e=>f.get(w(k(e))),versionOf:ce,fieldVersion:e=>{let t=w(k(e));return ce(`v`,t)+ce(`e`,t)+ce(`t`,t)},valueVersion:e=>ce(`v`,w(k(e))),allValuesVersion:()=>_+g,errorsVersion:()=>v+g,metaVersion:()=>y,setValue:he,setError:(e,t)=>me(w(k(e)),ot(t)),touch:_e,blur:T,reset:ve,resetField:ye,reinitialize:be,...Se,validateField:De,validate:ke,submit:Re,register:je,focusFirstInvalid:Pe,focusField:Fe,isSubmitting:()=>S!==void 0,abortSubmit(){te?.abort(),d.forEach(e=>e.abort())}}}var lt=(e,t)=>`${e}-${t}`,ut=(e,t)=>`${e}-${t}-error`;function dt(e){return typeof e==`object`&&!!e&&`target`in e&&typeof e.target==`object`&&e.target!==null}function ft(e,t){if(!dt(e))return e;let n=e.target;return t?.type===`checkbox`||n.type===`checkbox`?n.checked:n.type===`file`?Array.from(n.files??[]):n instanceof HTMLSelectElement&&n.multiple?Array.from(n.selectedOptions,e=>e.value):t?.valueAsNumber?n.value===``?void 0:Number(n.value):n.value}function pt(e){return e==null?``:Array.isArray(e)&&e.every(e=>typeof e==`string`)?e:typeof e==`object`?``:String(e)}function mt(e,t,n){let{store:r,idBase:i}=e,a=r.getValue(t),o=r.getError(t)!==void 0,s={id:lt(i,t),name:t,onChange:e=>r.setValue(t,ft(e,n)),onBlur:()=>r.blur(t),ref:r.register(t)};return n?.type===`checkbox`?s.checked=a===!0:n?.type===`radio`?(s.checked=a===n.value,s.value=n.value??``):s.value=pt(a),o&&(s[`aria-invalid`]=!0,s[`aria-describedby`]=ut(i,t)),s}function ht(){let e=new Map,t=new Map;return{begin(){t=new Map},note(e,n){t.set(e,n)},commit(){e=t},sum(t){let n=0;for(let r of e.keys())n+=t(r);return n},changed(t){for(let[n,r]of e)if(t(n)!==r)return!0;return!1}}}function gt(e){let[t]=(0,f.useState)(()=>ct(e.initialValues)),[n]=(0,f.useState)(ht),r=(0,f.useId)(),[,i]=(0,f.useReducer)(e=>e+1,0);(0,f.useInsertionEffect)(()=>{t.configure({schema:e.schema,fields:e.fields,validateOn:e.validateOn??`blur`,messages:e.messages,onSubmit:e.onSubmit})});let a=e=>t.fieldVersion(e),o=()=>t.metaVersion()+t.errorsVersion()+n.sum(a);(0,f.useSyncExternalStore)(t.subscribe,o,o),n.begin(),re(()=>{n.commit(),n.changed(a)&&i()});let s=(0,f.useRef)(e.initialValues);(0,f.useEffect)(()=>{e.reinitialize&&!Object.is(s.current,e.initialValues)&&t.reinitialize(e.initialValues),s.current=e.initialValues},[t,e.initialValues,e.reinitialize]),(0,f.useEffect)(()=>()=>t.abortSubmit(),[t]);let[c]=(0,f.useState)(()=>{let e=()=>t.submit();return{formProps:{onSubmit:t=>{t?.preventDefault(),e()},noValidate:!0},errorProps:e=>({id:ut(r,e),"aria-live":`polite`}),getValues:()=>t.getValues(),getValue:e=>t.getValue(e),setValue:(e,n)=>t.setValue(e,n),setError:(e,n)=>t.setError(e,n),validate:async e=>{let{ok:n}=await t.validate(e);return n||t.focusFirstInvalid(),n},submit:e,reset:e=>{t.reset(e)},resetField:e=>t.resetField(e),focus:e=>t.focusField(e),fieldId:e=>lt(r,e),isDirty:e=>t.isDirty(e)}}),l=t.getMeta(),u=t.getErrors();return S(`useForm`,{submitting:l.submitting,submitCount:l.submitCount,errorCount:Object.keys(u).length},e.label),{...c,store:t,idBase:r,errors:u,submitting:l.submitting,submitCount:l.submitCount,formError:l.formError,submitError:l.submitError,droppedErrors:l.droppedErrors,field:(e,i)=>(n.note(e,t.fieldVersion(e)),mt({store:t,idBase:r},e,i))}}function _t(e,t,n){let{store:r,idBase:i}=e,a=()=>r.fieldVersion(t);return(0,f.useSyncExternalStore)(r.subscribe,a,a),{value:r.getValue(t),error:r.getError(t),touched:r.isTouched(t),dirty:r.isDirty(t),setValue:e=>r.setValue(t,e),blur:()=>r.blur(t),props:mt({store:r,idBase:i},t,n),errorProps:{id:ut(i,t),"aria-live":`polite`}}}function vt(e,t){let{store:n}=e,r=()=>n.valueVersion(t);(0,f.useSyncExternalStore)(n.subscribe,r,r);let i=n.keysOf(t);return{items:i.map((e,t)=>({key:e,index:t})),length:i.length,append:e=>n.append(t,e),prepend:e=>n.prepend(t,e),insert:(e,r)=>n.insert(t,e,r),remove:e=>n.remove(t,e),move:(e,r)=>n.move(t,e,r),swap:(e,r)=>n.swap(t,e,r),replace:e=>n.replace(t,e)}}var yt=`a[href],button,input,select,textarea,summary,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"]),[tabindex]`;function bt(e,t){if([`hidden`,`collapse`].includes(getComputedStyle(e).visibility))return!0;for(let n=e;n;n=n.parentElement){if(n.hasAttribute(`hidden`)||n.hasAttribute(`inert`)||getComputedStyle(n).display===`none`)return!0;if(n===t)break}return!1}function xt(e,t){if(!e.name)return!0;let n=t.filter(t=>t instanceof HTMLInputElement&&t.type===`radio`&&t.name===e.name&&t.form===e.form);return e===(n.find(e=>e.checked)??n[0])}function St(e){let t=[...e.querySelectorAll(yt)].filter(t=>!t.matches(`:disabled`)&&!(t instanceof HTMLInputElement&&t.type===`hidden`)&&!(Number.parseInt(t.getAttribute(`tabindex`)??``,10)<0)&&!bt(t,e));return t.filter(e=>!(e instanceof HTMLInputElement&&e.type===`radio`)||xt(e,t))}var Ct,wt=0,Tt=[`pointerdown`,`click`,`keydown`];function Et(e){let t=e.target instanceof Element?e.target.closest(yt):null;Ct=t??void 0,setTimeout(()=>{Ct===t&&(Ct=void 0)})}function Dt(){if(wt++===0)for(let e of Tt)document.addEventListener(e,Et,!0);return()=>{if(--wt===0)for(let e of Tt)document.removeEventListener(e,Et,!0)}}function Ot(){let{activeElement:e}=document,t=e instanceof HTMLElement&&e!==document.body?e:null;return Ct?.isConnected?Ct:t}function kt(e=!0,t={}){let n=(0,f.useRef)(null),r=(0,f.useRef)(0),i=T(()=>t);(0,f.useEffect)(Dt,[]),(0,f.useInsertionEffect)(()=>{e&&(n.current=Ot())},[e]),(0,f.useEffect)(()=>{if(!e)return;let t=++r.current;return()=>{queueMicrotask(()=>{if(r.current!==t)return;let{returnTo:e,preventScroll:a,keepMovedFocus:o}=i(),s=e??n.current;if(n.current=null,!s?.isConnected)return;let{activeElement:c}=document,l=c instanceof HTMLElement&&c!==document.body&&c.getClientRects().length>0;o&&l||s.focus({preventScroll:a})})}},[e,i])}var At=[];function jt(e=!0,{initialFocus:t=`first`,restoreFocus:n=!0,returnTo:r,keep:i}={}){let[a,o]=Ie(),s=T(()=>({initialFocus:t,keep:i}));return kt(e&&n,{returnTo:r}),(0,f.useEffect)(()=>{if(!e||!a)return;At.push(a);let t=()=>At[At.length-1]===a,n=e=>{if(!(e instanceof Node))return!1;if(a.contains(e))return!0;let{keep:t}=s(),n=t?`${ce},${t}`:ce;return(e instanceof Element?e:e.parentElement)?.closest(n)!=null},r=!a.hasAttribute(`tabindex`);r&&a.setAttribute(`tabindex`,`-1`);let i=0,o=!1,c=()=>{let e=St(a);o=!1,(e[Math.min(i,e.length-1)]??a).focus()},l=e=>{if(t()){if(!n(e.target))return c();o=!0,i=Math.max(0,St(a).indexOf(e.target))}},u=e=>{if(e.key!==`Tab`||!t())return;let r=St(a),i=r[0],o=r[r.length-1],s=document.activeElement;if(!i||!o)e.preventDefault(),a.focus();else if(!a.contains(s)){if(n(s)&&s!==document.body)return;e.preventDefault(),(e.shiftKey?o:i).focus()}else if(e.shiftKey&&(s===i||s===a))e.preventDefault(),o.focus();else if(!e.shiftKey&&s===o)e.preventDefault(),i.focus();else if(s instanceof HTMLInputElement&&s.type===`radio`&&!s.name){let t=r.indexOf(s),n=t<0?void 0:r[t+(e.shiftKey?-1:1)];n&&(e.preventDefault(),n.focus())}},d=!1,f=new MutationObserver(()=>{d||(d=!0,queueMicrotask(()=>{d=!1;let e=document.activeElement,n=!e||e===document.body||a.contains(e)&&(e.matches(`:disabled`)||e.closest(`[hidden],[inert]`)!==null);t()&&o&&n&&c()}))});if(f.observe(a,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`disabled`,`hidden`,`inert`]}),document.addEventListener(`keydown`,u,!0),document.addEventListener(`focusin`,l),a.contains(document.activeElement))o=!0,i=Math.max(0,St(a).indexOf(document.activeElement));else{let{initialFocus:e}=s();e===`first`?(St(a)[0]??a).focus():e===`container`&&a.focus()}return()=>{document.removeEventListener(`keydown`,u,!0),document.removeEventListener(`focusin`,l),f.disconnect(),At.splice(At.lastIndexOf(a),1),r&&a.removeAttribute(`tabindex`)}},[e,a,s]),o}function Mt(){let[e,t]=Ie(),[n,r]=(0,f.useState)(!1),i=T(()=>{try{r(e?.matches(`:focus-visible`)??!1)}catch{r(!0)}});return Le(`focus`,i,e),Le(`keydown`,i,e),Le(`blur`,()=>r(!1),e),(0,f.useEffect)(()=>(e&&e.ownerDocument.activeElement===e&&i(),()=>r(!1)),[e,i]),{ref:t,focusVisible:n}}function Nt(e,t){let n=et(e,t),r=(0,f.useSyncExternalStore)(Ze.subscribe,()=>Qe(e,n),()=>n),i=(0,f.useCallback)(t=>$e(e,n,t),[e,n]);return S(`useGlobalState`,r,e),[r,i]}var Pt=[`pointerdown`,`pointermove`,`keydown`,`wheel`,`touchstart`];function Ft(e=6e4){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let t=setTimeout(()=>n(!0),e),r=()=>{n(!1),clearTimeout(t),t=setTimeout(()=>n(!0),e)};for(let e of Pt)window.addEventListener(e,r,{passive:!0});return()=>{clearTimeout(t);for(let e of Pt)window.removeEventListener(e,r)}},[e]),t}var It=[],Lt=new Set,Rt,zt=[`SCRIPT`,`STYLE`,`LINK`,`TEMPLATE`,`NOSCRIPT`];function Bt(){let e=It[It.length-1],t=new Set,n=[],r=[ce,ue,e?.keep].filter(Boolean).join(`,`);for(let i=e?.container??null;i&&i!==document.body;){let e=i.parentElement;if(!e)break;n.push(e);for(let n of e.children)n!==i&&!zt.includes(n.tagName)&&!n.matches(r)&&t.add(n);i=e}for(let e of Lt)t.has(e)||(e.removeAttribute(`inert`),Lt.delete(e));for(let e of t)Lt.has(e)||e.hasAttribute(`inert`)||(e.setAttribute(`inert`,``),Lt.add(e));if(Rt?.disconnect(),e?.observe){Rt??=new MutationObserver(Bt);for(let e of n)Rt.observe(e,{childList:!0})}}function Vt(e=!0,{keep:t=``,observe:n=!0}={}){let[r,i]=Ie(),a=(0,f.useRef)(null),o=T(()=>({keep:t,observe:n}));return re(()=>{if(!e||!r)return;let t={container:r,keep:o().keep??``,observe:o().observe??!0};return a.current=t,It.push(t),Bt(),()=>{a.current=null,It.splice(It.indexOf(t),1),Bt()}},[e,r,o]),re(()=>{let e=a.current;!e||e.keep===t&&e.observe===n||(e.keep=t,e.observe=n,Bt())},[t,n]),i}function Ht(e={}){let[t,n]=Ie(),[r,i]=(0,f.useState)(),{root:a,rootMargin:o,threshold:s=0}=e,c=[s].flat().join();(0,f.useEffect)(()=>{if(!t||typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>i(e[e.length-1]),{root:a,rootMargin:o,threshold:c.split(`,`).map(Number)});return e.observe(t),()=>e.disconnect()},[t,a,o,c]);let l=r&&r.target===t?r:void 0;return{ref:n,isIntersecting:l?.isIntersecting??!1,entry:l}}function Ut(e,t){let n=T(e);(0,f.useEffect)(()=>{if(t===null)return;let e=setInterval(n,t);return()=>clearInterval(e)},[t,n])}var Wt={esc:`escape`,space:` `};function Gt(e,t){let n=t.toLowerCase().split(`+`),r=n.pop()??``;r===``&&(r=`+`,n.pop()),r=Wt[r]??r;let i=n.includes(`mod`),a=n.includes(`ctrl`),o=n.includes(`meta`)||n.includes(`cmd`),s=n.includes(`alt`),c=n.includes(`shift`);if(i){if(!e.ctrlKey&&!e.metaKey)return!1}else if(e.ctrlKey!==a||e.metaKey!==o)return!1;if(e.altKey!==s)return!1;let l=r.length===1&&!/[a-z ]/.test(r);if(e.shiftKey!==c&&(!l||c))return!1;if(e.key.toLowerCase()===r)return!0;let u=e.code.toLowerCase();return s&&(u===`key${r}`||u===`digit${r}`)}function Kt(e){return e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName))}function qt(e,t,{target:n,preventDefault:r=!1,ignoreInputs:i=!1}={}){Le(`keydown`,n=>{let a=n;a.isComposing||i&&Kt(a.composedPath()[0]??null)||(typeof e==`string`?[e]:e).some(e=>Gt(a,e))&&(r&&a.preventDefault(),t(a))},n)}var Jt=()=>window.localStorage,Yt=()=>window.sessionStorage,Xt=p(),Zt=new WeakMap,Qt=e=>typeof e==`function`?e():e,$t=new WeakMap;function en(e){return typeof e==`function`?e:$t.get(e)??A(e)??e}function A(e){for(let t of[Jt,Yt]){try{if(t()!==e)continue}catch{continue}$t.set(e,t);let n=Zt.get(e);return n&&(Zt.delete(e),Zt.set(t,new Map([...n,...Zt.get(t)??[]]))),t}}function tn(e){let t=Xt.subscribe(e);return window.addEventListener(`storage`,e),()=>{t(),window.removeEventListener(`storage`,e)}}function nn(e,t){try{return Qt(e).getItem(t)}catch{return}}function rn(e,t){let n=nn(e,t),r=Zt.get(en(e)),i=r?.get(t);return i?n===void 0||(i.stored===void 0&&(i.stored=n),i.stored===n)?i.raw:(r?.delete(t),n):n??null}function an(e,t,n){let r=en(e);Zt.get(r)?.delete(t);try{n===void 0?Qt(e).removeItem(t):Qt(e).setItem(t,n)}catch{let i=Zt.get(r)??new Map;Zt.set(r,i.set(t,{raw:n??null,stored:nn(e,t)}))}Xt.emit()}function on(e,t){if(e===null)return t;try{return JSON.parse(e)}catch{return t}}var sn=()=>null;function cn(e,t,n){return(0,f.useMemo)(()=>Je(n),[e,t])}var ln={};function un(e,t,n){let r=cn(e,t,n),i=(0,f.useSyncExternalStore)(tn,()=>rn(e,t),sn),a=(0,f.useMemo)(()=>on(i,ln),[i]);return[a===ln?r:a,(0,f.useCallback)(n=>{let i=typeof n==`function`?n(on(rn(e,t),r)):n;an(e,t,JSON.stringify(i))},[e,t,r]),(0,f.useCallback)(()=>an(e,t,void 0),[e,t])]}function dn(e,t){let n=un(Jt,e,t);return S(`useLocalStorage`,n[0],e),n}function fn(e,t=!1){let n=(0,f.useCallback)(t=>{let n=window.matchMedia(e);return n.addEventListener(`change`,t),()=>n.removeEventListener(`change`,t)},[e]);return(0,f.useSyncExternalStore)(n,()=>window.matchMedia(e).matches,()=>t)}function pn(e){let{store:t}=e,n=()=>t.metaVersion()+t.errorsVersion();(0,f.useSyncExternalStore)(t.subscribe,n,n);let r=t.getMeta();return{errors:t.getErrors(),submitting:r.submitting,submitCount:r.submitCount,formError:r.formError,droppedErrors:r.droppedErrors,submitError:r.submitError}}function mn(e,t={}){let[n,r]=(0,f.useState)(()=>Math.max(0,t.initialStep?e.indexOf(t.initialStep):0)),[i,a]=(0,f.useState)([]),[o,s]=(0,f.useState)(!1),c=(0,f.useRef)(!1),l=(0,f.useRef)(0),u=(0,f.useRef)(!0);(0,f.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]);let d=Math.min(n,e.length-1),p=e[d],m=T(t.validateStep??(()=>!0)),h=T(async t=>{if(c.current)return!1;c.current=!0,s(!0);let n=++l.current,i=[],o=d;try{for(;o<Math.min(t,e.length);){let t=await m(e[o],o);if(l.current!==n||t!==!0)break;i.push(e[o]),o++}}catch{}if(l.current!==n||!u.current)return!1;c.current=!1,s(!1),i.length>0&&a(e=>[...e,...i.filter(t=>!e.includes(t))]);let f=Math.min(o,e.length-1);return f!==d&&r(f),o>=t&&t<e.length}),g=T(()=>h(d+1)),_=e=>{l.current++,c.current=!1,s(!1),r(e)},v=T(async t=>{let n=e.indexOf(t);if(n<0)return!1;if(n<d)_(n);else if(n>d)return h(n);return!0});return{step:p,index:d,count:e.length,isFirst:d===0,isLast:d===e.length-1,completed:i,checking:o,next:g,back:()=>d>0?_(d-1):void 0,goTo:v}}function hn(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n),a=(0,f.useCallback)(e=>{i(t=>({...t,...typeof e==`function`?e(t):e}))},[]),o=(0,f.useCallback)(()=>i(()=>n),[n]);return S(`useObjectState`,r,t?.label),[r,a,o]}function gn(e){return window.addEventListener(`online`,e),window.addEventListener(`offline`,e),()=>{window.removeEventListener(`online`,e),window.removeEventListener(`offline`,e)}}function _n(e=!0){return(0,f.useSyncExternalStore)(gn,()=>navigator.onLine,()=>e)}function vn(e){return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)}function yn(e=!0){return(0,f.useSyncExternalStore)(vn,()=>document.visibilityState===`visible`,()=>e)}function bn(e,t,n={}){let r=un(n.storage??Jt,e,t);return S(`usePersistedState`,r[0],e),r}function xn(e){let[t,n]=(0,f.useState)(()=>({value:e}));return Object.is(t.value,e)?t.previous:(n({value:e,previous:t.value}),t.value)}function Sn(e=!0){return fn(`(prefers-reduced-motion: reduce)`,e)}function Cn(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(()=>n),a=(0,f.useCallback)(()=>i(()=>n),[n]);return S(`useResettableState`,r,t?.label),[r,i,a]}var wn=`[data-roving-container]`,Tn=`[data-roving-item]`,En=`textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type=button],[type=submit],[type=reset],[type=image],[type=checkbox],[type=file],[type=color])`,Dn=e=>[...e.querySelectorAll(Tn)].filter(t=>t.closest(wn)===e),On=e=>Number(e.getAttribute(`data-roving-item`));function kn({orientation:e=`horizontal`,loop:t=!0,initialIndex:n=0,skipDisabled:r=!1}={}){let[i,a]=(0,f.useState)(n),[o,s]=Ie(),c=e=>!e.matches(`:disabled`)&&!bt(e)&&!(r&&e.getAttribute(`aria-disabled`)===`true`),l=T(()=>{if(!o)return;let e=Dn(o),t=e.find(e=>On(e)===i);if(t&&c(t))return;let n=e.filter(c),r=n.find(e=>On(e)>i)??n[n.length-1];r&&a(On(r))});(0,f.useEffect)(()=>{if(!o)return;let e=new MutationObserver(l);e.observe(o,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`disabled`,`aria-disabled`,`hidden`,`inert`,`style`,`class`,`data-roving-item`]});for(let t=o.parentElement;t;t=t.parentElement)e.observe(t,{attributes:!0,attributeFilter:[`hidden`,`inert`,`disabled`,`style`,`class`]});return window.addEventListener(`resize`,l),()=>{e.disconnect(),window.removeEventListener(`resize`,l)}},[o,l]),(0,f.useEffect)(l,[l,o,i,r]);let u=T(n=>{let r=n.target,i=r.closest(Tn);if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!i||i.closest(wn)!==n.currentTarget||r.closest(En))return;let{key:a}=n,o=e!==`vertical`,s=e!==`horizontal`,l=o&&getComputedStyle(n.currentTarget).direction===`rtl`,u=a===`ArrowRight`&&o&&(l?-1:1)||a===`ArrowLeft`&&o&&(l?1:-1)||a===`ArrowDown`&&s&&1||a===`ArrowUp`&&s&&-1||0;if(!u&&a!==`Home`&&a!==`End`)return;n.preventDefault();let d=Dn(n.currentTarget),f=d.indexOf(i),p=[...d].reverse();(a===`Home`?d:a===`End`?p:u>0?[...d.slice(f+1),...t?d:[]]:[...d.slice(0,f).reverse(),...t?p:[]]).find(c)?.focus()});return{activeIndex:i,setActiveIndex:a,getContainerProps:()=>({ref:s,onKeyDown:u,"data-roving-container":``}),getItemProps:e=>({tabIndex:e===i?0:-1,"data-roving-item":e,onFocus:()=>a(e)})}}function An(e){return e===void 0?`${window.scrollX},${window.scrollY}`:e?`${e.scrollLeft},${e.scrollTop}`:`0,0`}var jn=()=>`0,0`;function Mn(e,t=100){let n=(0,f.useCallback)(n=>{let r=e===void 0?window:e;if(!r)return()=>{};let i,a=()=>{i??=setTimeout(()=>{i=void 0,n()},t)};return r.addEventListener(`scroll`,a,{passive:!0}),()=>{r.removeEventListener(`scroll`,a),clearTimeout(i)}},[e,t]),r=(0,f.useSyncExternalStore)(n,()=>An(e),jn);return(0,f.useMemo)(()=>{let[e=0,t=0]=r.split(`,`).map(Number);return{x:e,y:t}},[r])}var Nn=0,Pn;function Fn(){if(Nn++>0)return;let e=document.documentElement,{body:t}=document,n=window.innerWidth-e.clientWidth,r=e.clientLeft>0?`Left`:`Right`,i=getComputedStyle(e).getPropertyValue(`scrollbar-gutter`),a=n>0&&!i.startsWith(`stable`),o=`padding${r}`;Pn={root:e.style.overflow,body:t.style.overflow,padding:t.style[o],side:r},a&&(t.style[o]=`${(parseFloat(getComputedStyle(t)[o])||0)+n}px`),e.style.overflow=`hidden`,t.style.overflow=`hidden`}function In(){--Nn>0||!Pn||(document.documentElement.style.overflow=Pn.root,document.body.style.overflow=Pn.body,document.body.style[`padding${Pn.side}`]=Pn.padding,Pn=void 0)}function Ln(e=!0){re(()=>{if(e)return Fn(),In},[e])}function Rn(e,t){let n=un(Yt,e,t);return S(`useSessionStorage`,n[0],e),n}var zn=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Bn(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n.initial),a=(0,f.useCallback)(e=>{i(t=>{let r=n.states[t];return zn(r,e)?r[e]??t:t})},[n]),o=(0,f.useCallback)(e=>zn(n.states[r],e),[n,r]),s=(0,f.useCallback)(()=>i(()=>n.initial),[n]);return S(`useStateMachine`,r,t?.label),{state:r,send:a,can:o,reset:s}}function Vn(e,t){let[n,r]=(0,f.useState)(()=>e),i=(0,f.useRef)({value:e,at:-1/0});return(0,f.useEffect)(()=>{if(Object.is(i.current.value,e))return;let n=Math.max(0,i.current.at+t-Date.now()),a=setTimeout(()=>{i.current={value:e,at:Date.now()},r(()=>e)},n);return()=>clearTimeout(a)},[e,t]),n}function Hn(e,t){let n=T(e);(0,f.useEffect)(()=>{if(t===null)return;let e=setTimeout(n,t);return()=>clearTimeout(e)},[t,n])}var Un=p();function Wn(e){let t=Un.subscribe(e);return window.addEventListener(`popstate`,e),()=>{t(),window.removeEventListener(`popstate`,e)}}var Gn=e=>new URLSearchParams(window.location.search).get(e);function Kn(e,t,n){let r=new URL(window.location.href);t===null?r.searchParams.delete(e):r.searchParams.set(e,t),window.history[n?`pushState`:`replaceState`](window.history.state,``,r),Un.emit()}var qn=()=>null;function Jn(e,t=``,n={}){let r=(0,f.useSyncExternalStore)(Wn,()=>Gn(e),qn)??t,{push:i=!1}=n,a=(0,f.useCallback)(n=>{Kn(e,typeof n==`function`?n(Gn(e)??t):n,i)},[e,t,i]),o=(0,f.useCallback)(()=>Kn(e,null,i),[e,i]);return S(`useURLState`,r,e),[r,a,o]}var Yn=e=>typeof e==`string`&&e!==``?e:void 0;function Xn(e,t={}){let{enabled:n=!0,debounce:r=300,failureMessage:i=`This could not be checked. Please try again.`}=t,a=t.validateAsync!==void 0,o=T((e,n)=>t.validateAsync?.(e,n)),s,c=!1;if(n&&t.validate)try{s=Yn(t.validate(e))}catch{s=i,c=!0}let[l,u]=(0,f.useState)();(0,f.useEffect)(()=>{if(!n||!a||s!==void 0)return;let t=new AbortController,c=setTimeout(()=>{Promise.resolve().then(()=>o(e,t.signal)).then(n=>{t.signal.aborted||u({value:e,error:Yn(n),failed:!1})},()=>{t.signal.aborted||u({value:e,error:i,failed:!0})})},r);return()=>{clearTimeout(c),t.abort()}},[e,n,a,s,r,i,o]);let d=l!==void 0&&Object.is(l.value,e),p=n&&a&&s===void 0&&!d,m=s??(d?l.error:void 0);return{error:m,validating:p,valid:n&&!p&&m===void 0,failed:c||d&&l.failed}}function Zn(e,t){let{store:n}=e,r=()=>t===void 0?n.allValuesVersion():n.valueVersion(t);return(0,f.useSyncExternalStore)(n.subscribe,r,r),t===void 0?n.getValues():n.getValue(t)}function Qn(e){return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)}var $n=()=>`${window.innerWidth},${window.innerHeight}`,er=()=>`0,0`;function tr(){let e=(0,f.useSyncExternalStore)(Qn,$n,er);return(0,f.useMemo)(()=>{let[t=0,n=0]=e.split(`,`).map(Number);return{width:t,height:n}},[e])}var nr=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),rr=t(((e,t)=>{t.exports=nr()})),j=rr(),ir=/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|'[^'\n]*'|\b(?:import|from|const|return|function|export|default|declare|true|false|interface|type|readonly|extends|async|await)\b|\b(?:use|create)[A-Z]\w*)/g;function ar(e){return e.startsWith(`'`)?`str`:e.startsWith(`/`)?`comment`:/^(use|create)[A-Z]/.test(e)?`fn`:`keyword`}function or({code:e}){return(0,j.jsx)(`pre`,{tabIndex:0,children:(0,j.jsx)(`code`,{children:e.split(ir).map((e,t)=>t%2?(0,j.jsx)(`span`,{className:ar(e),children:e},t):e)})})}var sr={menu:`M4 6h16M4 12h16M4 18h16`,link:`M9 15l6-6 M10 6l2-2a5.66 5.66 0 0 1 8 8l-3 3 M14 18l-2 2a5.66 5.66 0 0 1-8-8l3-3`,arrow:`M4 12h16m-7-7 7 7-7 7`,code:`m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16`,reset:`M4 5v6h6M4 11a8 8 0 1 1 2 7`,copy:`M9 9h11v12H9zM15 6V3H4v12h2`,check:`m4 12 5 5L20 6`};function cr({id:e}){return(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:sr[e]})})}function lr({value:e,label:t}){let{copy:n,copied:r}=ze(1800),i=ve();return(0,j.jsxs)(`button`,{className:`copy`,title:`Copy to clipboard`,onClick:async()=>{await n(e)?i(`Copied to the clipboard`):window.prompt(`Copy this text`,e)},children:[r?`Copied`:t,(0,j.jsx)(cr,{id:r?`check`:`copy`})]})}var[ur,dr]=w(`Restart`),fr=[`Component`,`memo`,`useCallback`,`useEffect`,`useId`,`useRef`,`useState`,`ReactNode`],pr=[`StorageProvider`,`Form`];function mr(e,t){let n={};for(let t of e)for(let[,e,r]of t.matchAll(/\/\/ #region (.+)\n([\s\S]*?)\n\/\/ #endregion/g))for(let t of e.split(` `))(n[t]??=[]).push(r.trim());let r={};for(let[e,i]of Object.entries(n)){let n=i.join(`

`).replace(/<Card [^\n]*>/g,`<>`).replace(/<\/Card>/g,`</>`).replace(/^function (\w+Demo)\(/m,`export default function $1(`),a=e=>e.filter(e=>RegExp(`\\b${e}\\b`).test(n)),o=a(fr).map(e=>e===`ReactNode`?`type ReactNode`:e);r[e]=`${[...o.length?[`import { ${o.join(`, `)} } from 'react';`]:[],`import { ${[...a(t),...a(pr).map(e=>`type ${e}`)].join(`, `)} } from '@koiwu/react-hooklink';`].join(`
`)}\n\n${n}\n`}return r}var hr=mr([`import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  useArray,
  useBoolean,
  useCookie,
  useDerivedState,
  useGlobalState,
  useLocalStorage,
  useObjectState,
  usePrevious,
  useResettableState,
  useStateMachine,
  useStateRef,
} from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useBoolean
function BooleanDemo() {
  const active = useBoolean(true);

  return (
    <Card name="useBoolean" hint="Toggle a value between true and false.">
      <button className="switch" role="switch" aria-label="Toggle value"
        aria-checked={active.value} onClick={active.toggle}>
        <span>{active.value ? 'ON' : 'OFF'}</span>
      </button>
      <output>value <span>=</span> <b>{String(active.value)}</b></output>
    </Card>
  );
}
// #endregion

// #region useObjectState
function ObjectStateDemo() {
  const [user, updateUser, resetUser] = useObjectState({ name: 'Koi', age: 30 });

  return (
    <Card name="useObjectState" hint="Change one field without spreading the rest.">
      <input
        aria-label="name"
        placeholder="Name"
        value={user.name}
        onChange={(e) => updateUser({ name: e.target.value })}
      />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Birthday</button>
      <button onClick={resetUser}>Reset</button>
      <p>{JSON.stringify(user)}</p>
    </Card>
  );
}
// #endregion

// #region useArray
function ArrayDemo() {
  const list = useArray(['apples', 'bread']);
  const [text, setText] = useState('');

  return (
    <Card name="useArray" hint="Add, change and remove list items.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text) return;
          list.push(text);
          setText('');
        }}
      >
        <input
          aria-label="new item"
          placeholder="New item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button>Add</button>
      </form>
      <ul>
        {list.items.map((item, i) => (
          <li key={i}>
            {item}{' '}
            <button onClick={() => list.updateAt(i, item.toUpperCase())}>Shout</button>
            <button onClick={() => list.removeAt(i)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={list.clear}>Clear</button>
      <button onClick={list.reset}>Reset</button>
    </Card>
  );
}
// #endregion

// #region useStateRef
function StateRefDemo() {
  const [count, setCount, countRef] = useStateRef(0);
  const [log, setLog] = useState('Not clicked yet.');

  return (
    <Card name="useStateRef" hint="The ref has the new value before the next render.">
      <button
        onClick={() => {
          setCount(countRef.current + 1);
          // The ref is already new. \`count\` still holds the value from this render.
          setLog(\`Ref is \${countRef.current}, this render still says \${count}.\`);
        }}
      >
        Count: {count}
      </button>
      <p>{log}</p>
    </Card>
  );
}
// #endregion

// #region useGlobalState
function CartButton() {
  const [, setCart] = useGlobalState('cart', 0);
  return <button onClick={() => setCart((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [cart] = useGlobalState('cart', 0);
  return <p>Items in cart: {cart}</p>;
}

function GlobalStateDemo() {
  return (
    <Card name="useGlobalState" hint="Two separate components share one value, with no provider.">
      <CartButton />
      <CartBadge />
    </Card>
  );
}
// #endregion

// #region useLocalStorage
function LocalStorageDemo() {
  const [visits, setVisits, forgetVisits] = useLocalStorage('hooklink-tour-visits', 0);

  return (
    <Card name="useLocalStorage" hint="Survives a reload. Open a second tab to see it stay in step.">
      <button onClick={() => setVisits((n) => n + 1)}>Saved count: {visits}</button>
      <button onClick={forgetVisits}>Forget</button>
    </Card>
  );
}
// #endregion

// Check once outside React. Some browsers silently discard cookie writes.
function acceptsCookies() {
  const probe = 'hooklink-tour-probe';
  try {
    document.cookie = probe + '=1; Path=/; Max-Age=10; SameSite=Lax';
    const accepted = document.cookie.split('; ').includes(probe + '=1');
    document.cookie = probe + '=; Path=/; Max-Age=0; SameSite=Lax';
    return accepted;
  } catch {
    return false;
  }
}

let cookieCheck: boolean | undefined;
const cookiesAvailable = () => (cookieCheck ??= acceptsCookies());
const noSubscription = () => () => {};

function LocalCookiePreview() {
  const [saved, save, clear] = useLocalStorage('hooklink-tour-preview', {
    language: '', expires: 0,
  });
  return (
    <Card name="useCookie" hint="Set a language preference, switch it, or clear it.">
      <LanguageControls
        language={saved.expires > Date.now() ? saved.language : undefined}
        choose={language => save({ language, expires: Date.now() + 86400000 })}
        clear={clear}
      />
      <small>Local preview · Browser cookies unavailable</small>
    </Card>
  );
}

// #region useCookie
function LanguageControls({ language, choose, clear }: {
  language?: string;
  choose: (language: string) => void;
  clear: () => void;
}) {
  return (
    <>
      <button onClick={() => choose('en')}>English</button>
      <button onClick={() => choose('fr')}>French</button>
      <button onClick={clear}>Clear</button>
      <p aria-live="polite">Language: {language ?? 'not set'}</p>
    </>
  );
}

function CookieDemo() {
  const [language, setLanguage, removeLanguage] = useCookie('hooklink-tour-language');

  return (
    <Card name="useCookie" hint="Set a language preference, switch it, or clear it.">
      <LanguageControls
        language={language}
        choose={value => setLanguage(value, { maxAge: 86400 })}
        clear={() => removeLanguage()}
      />
    </Card>
  );
}
// #endregion

function CookieSlide() {
  // Most browsers accept cookies, so that is what a server shows and the first
  // draw in a browser matches it. A browser that refuses them switches right after.
  const accepted = useSyncExternalStore(noSubscription, cookiesAvailable, () => true);
  return accepted ? <CookieDemo /> : <LocalCookiePreview />;
}

export { BooleanDemo, ObjectStateDemo, ArrayDemo, StateRefDemo, GlobalStateDemo, LocalStorageDemo, CookieSlide as CookieDemo };

// #region useResettableState
function ResettableStateDemo() {
  const [size, setSize, resetSize] = useResettableState(18);

  return (
    <Card name="useResettableState" hint="Change the value, then go back to where it started.">
      <button onClick={() => setSize((s) => s + 2)}>Bigger</button>
      <button onClick={() => setSize((s) => s - 2)}>Smaller</button>
      <button onClick={resetSize}>Reset</button>
      <p style={{ fontSize: size }}>Size: {size}px</p>
    </Card>
  );
}
// #endregion

// #region usePrevious
function PreviousDemo() {
  const [count, setCount] = useState(0);
  const before = usePrevious(count);

  return (
    <Card name="usePrevious" hint="Remembers what the value was before it changed.">
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount(count + 10)}>Add ten</button>
      <p>Now: {count}. Before: {before ?? 'nothing yet'}.</p>
    </Card>
  );
}
// #endregion

// #region useDerivedState
function useRenderStamp() {
  const ref = useRef<HTMLElement>(null);
  const renders = useRef(0);
  useEffect(() => {
    renders.current++;
    if (ref.current) ref.current.textContent = \`Renders: \${renders.current}\`;
  });
  return ref;
}

function AddFruit() {
  // Selects nothing, so changing the basket never renders this button again.
  const [, setBasket] = useDerivedState('basket', [], (_items: string[]) => null);
  const stamp = useRenderStamp();

  return (
    <div className="row">
      <button onClick={() => setBasket((items) => [...items, 'fig'])}>Add a fig</button>
      <button onClick={() => setBasket([])}>Empty</button> <small ref={stamp} />
    </div>
  );
}

function BasketLight() {
  // Renders only when the basket turns empty or stops being empty.
  const [hasItems] = useDerivedState('basket', [], (items: string[]) => items.length > 0);
  const stamp = useRenderStamp();

  return (
    <p>
      Basket: {hasItems ? 'has items' : 'empty'} <small ref={stamp} />
    </p>
  );
}

function BasketCount() {
  const [items] = useGlobalState<string[]>('basket', []);
  const stamp = useRenderStamp();

  return (
    <p>
      Items: {items.length} <small ref={stamp} />
    </p>
  );
}

function DerivedStateDemo() {
  return (
    <Card name="useDerivedState" hint="Re-render only when the answer you care about changes.">
      <AddFruit />
      <BasketLight />
      <BasketCount />
    </Card>
  );
}
// #endregion

// #region useStateMachine
const player = {
  initial: 'stopped',
  states: {
    stopped: { play: 'playing' },
    playing: { pause: 'paused', stop: 'stopped' },
    paused: { play: 'playing', stop: 'stopped' },
  },
} as const;

function StateMachineDemo() {
  const { state, send, can } = useStateMachine(player);

  return (
    <Card name="useStateMachine" hint="Only the listed moves are possible.">
      <button onClick={() => send('play')} disabled={!can('play')}>Play</button>
      <button onClick={() => send('pause')} disabled={!can('pause')}>Pause</button>
      <button onClick={() => send('stop')} disabled={!can('stop')}>Stop</button>
      <p>State: {state}</p>
    </Card>
  );
}
// #endregion

export { ResettableStateDemo, PreviousDemo, DerivedStateDemo, StateMachineDemo };
`,`import { useState } from 'react';
import { type StorageProvider, usePersistedState, useSessionStorage, useURLState } from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useSessionStorage
function SessionStorageDemo() {
  const [step, setStep, forgetStep] = useSessionStorage('hooklink-docs-step', 1);

  return (
    <Card name="useSessionStorage" hint="Survives a reload, but not closing the tab.">
      <button onClick={() => setStep((s) => s + 1)}>Next step</button>
      <button onClick={forgetStep}>Start over</button>
      <p>Step {step}</p>
    </Card>
  );
}
// #endregion

// #region usePersistedState
/** Any object with these three methods works. This one lives in memory. */
const memory = new Map<string, string>();
const memoryStorage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

function PersistedStateDemo() {
  const [draft, setDraft, discard] = usePersistedState('draft', '', { storage: memoryStorage });

  return (
    <Card name="usePersistedState" hint="Your own storage. Restart the demo: the draft is still here.">
      <input
        aria-label="draft"
        placeholder="Write a draft"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button onClick={discard}>Discard</button>
      <p>Saved: {draft || '(nothing)'}</p>
    </Card>
  );
}
// #endregion

// #region useURLState
function URLStateDemo() {
  const [plan, setPlan, removePlan] = useURLState('plan', 'free');
  const [address, setAddress] = useState('');

  return (
    <Card name="useURLState" hint="The choice lives in the address bar, so it can be shared.">
      <button onClick={() => setPlan('free')} aria-pressed={plan === 'free'}>Free</button>
      <button onClick={() => setPlan('pro')} aria-pressed={plan === 'pro'}>Pro</button>
      <button onClick={removePlan}>Remove</button>
      <p>Plan: {plan}</p>
      <button onClick={() => setAddress(window.location.search || '(no query)')}>Read the address</button>
      <p>{address}</p>
    </Card>
  );
}
// #endregion

export { SessionStorageDemo, PersistedStateDemo, URLStateDemo };
`,`import { memo, useEffect, useRef, useState } from 'react';
import { useBoolean, useDebounce, useEventCallback, useInterval, useThrottle, useTimeout } from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useDebounce
function DebounceDemo() {
  const [text, setText] = useState('');
  const settled = useDebounce(text, 300);

  return (
    <Card name="useDebounce" hint="Updates 300 ms after you stop typing.">
      <input
        aria-label="debounce"
        placeholder="Type here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Settled value: {settled || '(empty)'}</p>
    </Card>
  );
}
// #endregion

// #region useTimeout
function TimeoutDemo() {
  const toast = useBoolean();
  useTimeout(toast.setFalse, toast.value ? 2000 : null);

  return (
    <Card name="useTimeout" hint="The message hides itself after two seconds.">
      <button onClick={toast.setTrue}>Save</button>
      <p>{toast.value ? 'Saved!' : 'Nothing to show.'}</p>
    </Card>
  );
}
// #endregion

// #region useInterval
function IntervalDemo() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return (
    <Card name="useInterval" hint="A stopwatch you can pause.">
      <button onClick={running.toggle}>{running.value ? 'Pause' : 'Resume'}</button>
      <button onClick={() => setSeconds(0)}>Reset</button>
      <p>{seconds} seconds</p>
    </Card>
  );
}
// #endregion

// #region useEventCallback
const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  // Counts the different \`onSend\` functions received. It should stay at 1.
  const seen = useRef(new Set<() => void>());
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    seen.current.add(onSend);
    if (label.current) label.current.textContent = String(seen.current.size);
  }, [onSend]);

  return (
    <>
      <button onClick={onSend}>Send</button>
      <p>
        Different functions this button has received: <span ref={label} />
      </p>
    </>
  );
});

function EventCallbackDemo() {
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  const send = useEventCallback(() => setSent(text));

  return (
    <Card name="useEventCallback" hint="The function never changes, yet reads the latest text.">
      <input
        aria-label="message"
        placeholder="Message"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <SendButton onSend={send} />
      <p>Last sent: {sent || '(nothing)'}</p>
    </Card>
  );
}
// #endregion

// #region useThrottle
function ThrottleDemo() {
  const [value, setValue] = useState(20);
  const slow = useThrottle(value, 500);

  return (
    <Card name="useThrottle" hint="Drag the slider: the second number follows twice a second.">
      <input
        type="range"
        aria-label="value"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <p>Now: {value}</p>
      <p>Throttled: {slow}</p>
    </Card>
  );
}
// #endregion

export { DebounceDemo, TimeoutDemo, IntervalDemo, EventCallbackDemo, ThrottleDemo };
`,`import { useEffect, useState } from 'react';
import {
  useBoolean,
  useClickOutside,
  useElement,
  useEventListener,
  useKeyStroke,
  useMediaQuery,
  useScroll,
} from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useElement
function ElementDemo() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  useEffect(() => input?.focus(), [input]);

  return (
    <Card name="useElement" hint="The input is focused as soon as it appears.">
      {editing.value ? (
        <>
          <input aria-label="rename" ref={inputRef} />
          <button onClick={editing.setFalse}>Done</button>
        </>
      ) : (
        <button onClick={editing.setTrue}>Rename</button>
      )}
    </Card>
  );
}
// #endregion

// #region useEventListener
function EventListenerDemo() {
  const [width, setWidth] = useState<number>();
  useEffect(() => setWidth(window.innerWidth), []);
  useEventListener('resize', () => setWidth(window.innerWidth));

  const [pad, padRef] = useElement<HTMLDivElement>();
  const [point, setPoint] = useState('Move over the box.');
  useEventListener(
    'pointermove',
    (e) => setPoint(\`\${Math.round(e.offsetX)}, \${Math.round(e.offsetY)}\`),
    pad,
  );

  return (
    <Card name="useEventListener" hint="Listens to the window and to one element.">
      <p>Window width: {width ?? '…'}px</p>
      <div ref={padRef} className="pad">
        {point}
      </div>
    </Card>
  );
}
// #endregion

// #region useClickOutside
function ClickOutsideDemo() {
  const menu = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(menu.setFalse);

  return (
    <Card name="useClickOutside" hint="Open the menu, then click anywhere else.">
      <div ref={ref} className="menu">
        <button onClick={menu.toggle}>Menu</button>
        {menu.value && (
          <ul>
            <li>Profile</li>
            <li>Settings</li>
          </ul>
        )}
      </div>
    </Card>
  );
}
// #endregion

// #region useKeyStroke
function KeyStrokeDemo() {
  const [last, setLast] = useState('none yet');
  useKeyStroke('mod+k', () => setLast('Ctrl/Cmd + K'), { preventDefault: true });
  useKeyStroke('?', () => setLast('?'), { ignoreInputs: true });
  useKeyStroke('esc', () => setLast('Escape'));

  return (
    <Card name="useKeyStroke" hint="Press Ctrl/Cmd + K, ? or Escape. ? is ignored while you type.">
      <p>Last shortcut: {last}</p>
      <input aria-label="shortcut test" placeholder="Type ? here" />
    </Card>
  );
}
// #endregion

// #region useScroll
function ScrollDemo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <Card name="useScroll" hint="Scroll inside the box to track its position.">
      <p>
        Page: {Math.round(page.y)}px. Box: {Math.round(inside.y)}px.
      </p>
      <div ref={panelRef} className="pad scroller" role="region" aria-label="Scrolling box" tabIndex={0}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </Card>
  );
}
// #endregion

// #region useMediaQuery
function MediaQueryDemo() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <Card name="useMediaQuery" hint="Resize the window or switch your system theme.">
      <p>Screen: {wide ? 'wide' : 'narrow'}</p>
      <p>Theme: {dark ? 'dark' : 'light'}</p>
    </Card>
  );
}
// #endregion

export { ElementDemo, EventListenerDemo, ClickOutsideDemo, KeyStrokeDemo, ScrollDemo, MediaQueryDemo };
`,`import { useState } from 'react';
import {
  useClipboard,
  useElement,
  useElementSize,
  useIdle,
  useIntersectionObserver,
  useInterval,
  useOnlineStatus,
  usePageVisibility,
  useWindowSize,
} from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useElementSize
function ElementSizeDemo() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <Card name="useElementSize" hint="Drag the bottom right corner of the box.">
      <div ref={ref} className="pad resizable">
        {Math.round(width)} × {Math.round(height)}
      </div>
    </Card>
  );
}
// #endregion

// #region useWindowSize
function WindowSizeDemo() {
  const { width, height } = useWindowSize();

  return (
    <Card name="useWindowSize" hint="Resize the window.">
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </Card>
  );
}
// #endregion

// #region useIntersectionObserver
function IntersectionObserverDemo() {
  const [box, boxRef] = useElement<HTMLDivElement>();
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ root: box, threshold: 0.6 });

  return (
    <Card name="useIntersectionObserver" hint="Scroll until the marked row is in view.">
      <p>Marked row: {isIntersecting ? 'in view' : 'out of view'}</p>
      <div ref={boxRef} className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 16 }, (_, i) =>
          i === 11 ? (
            <div key={i} ref={ref} className="marked">The marked row</div>
          ) : (
            <div key={i}>Row {i + 1}</div>
          ),
        )}
      </div>
    </Card>
  );
}
// #endregion

// #region useClipboard
function ClipboardDemo() {
  const { copy, copied, error } = useClipboard();
  const [text, setText] = useState('Hello from Hooklink');

  return (
    <Card name="useClipboard" hint="Copy the text, then paste it somewhere.">
      <input aria-label="text to copy" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => copy(text)}>{copied ? 'Copied' : 'Copy'}</button>
      {Boolean(error) && <p className="error">This browser did not allow copying.</p>}
    </Card>
  );
}
// #endregion

// #region useIdle
function IdleDemo() {
  const idle = useIdle(3000);

  return (
    <Card name="useIdle" hint="Keep still for three seconds.">
      <p>{idle ? 'You are idle.' : 'You are active.'}</p>
    </Card>
  );
}
// #endregion

// #region useOnlineStatus
function OnlineStatusDemo() {
  const online = useOnlineStatus();

  return (
    <Card name="useOnlineStatus" hint="Turn your network off and on again.">
      <p>{online ? 'You are online.' : 'You are offline.'}</p>
    </Card>
  );
}
// #endregion

// #region usePageVisibility
function PageVisibilityDemo() {
  const visible = usePageVisibility();
  const [seconds, setSeconds] = useState(0);
  useInterval(() => setSeconds((s) => s + 1), visible ? 1000 : null);

  return (
    <Card name="usePageVisibility" hint="Switch to another tab: the count waits for you.">
      <p>Seconds watched: {seconds}</p>
    </Card>
  );
}
// #endregion

export {
  ElementSizeDemo,
  WindowSizeDemo,
  IntersectionObserverDemo,
  ClipboardDemo,
  IdleDemo,
  OnlineStatusDemo,
  PageVisibilityDemo,
};
`,`import { useCallback, useId, useState } from 'react';
import {
  useAnnouncer,
  useBoolean,
  useElement,
  useEventListener,
  useFocusTrap,
  useFocusVisible,
  useInert,
  useKeyStroke,
  useReducedMotion,
  useRestoreFocus,
  useRovingTabIndex,
  useScrollLock,
} from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useReducedMotion
function ReducedMotionDemo() {
  const reduced = useReducedMotion();
  const [box, boxRef] = useElement<HTMLDivElement>();

  const scrollTo = (top: number) => box?.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });

  return (
    <Card name="useReducedMotion" hint="Switch “Reduce motion” on in your system settings: this page follows at once.">
      <p>
        Reduced motion: <b>{reduced ? 'on, so it jumps' : 'off, so it glides'}</b>
      </p>
      <button onClick={() => scrollTo(box?.scrollHeight ?? 0)}>Go to the end</button>
      <button onClick={() => scrollTo(0)}>Back to the start</button>
      <div ref={boxRef} className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </Card>
  );
}
// #endregion

// #region useScrollLock
function ScrollLockDemo() {
  const locked = useBoolean();
  useScrollLock(locked.value);

  return (
    <Card name="useScrollLock" hint="Lock the page, then try to scroll it. The box still scrolls.">
      <button aria-pressed={locked.value} onClick={locked.toggle}>
        Lock page scrolling
      </button>
      <p>Page scrolling is {locked.value ? 'locked' : 'free'}.</p>
      <div className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </Card>
  );
}
// #endregion

// #region useRestoreFocus
function RestoreFocusDemo() {
  const open = useBoolean();
  const [focused, setFocused] = useState('nothing yet');
  useRestoreFocus(open.value);
  useKeyStroke('esc', open.setFalse);
  useEventListener('focusin', (event) => {
    const element = event.target as HTMLElement;
    setFocused(element.getAttribute('aria-label') ?? element.textContent ?? element.tagName);
  });

  return (
    <Card name="useRestoreFocus" hint="Open the box, then close it with Done or Escape. Focus goes back to Rename.">
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename" className="popover">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
      <p>Focus is on: {focused}</p>
    </Card>
  );
}
// #endregion

// #region useFocusTrap
function FocusTrapDemo() {
  const open = useBoolean();
  const title = useId();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <Card name="useFocusTrap" hint="Open the dialog and press Tab: focus stays inside. Escape closes it.">
      <button onClick={open.setTrue}>Delete file</button>
      {open.value && (
        <div ref={ref} className="backdrop">
          <div role="dialog" aria-modal="true" aria-labelledby={title} className="modal">
            <h2 id={title}>Delete this file?</h2>
            <p>This cannot be undone.</p>
            <div className="row">
              <button onClick={open.setFalse}>Cancel</button>
              <button className="danger" onClick={open.setFalse}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
// #endregion

// #region useInert
function InertDemo() {
  const open = useBoolean();
  const title = useId();
  const ref = useInert<HTMLDivElement>(open.value);
  useRestoreFocus(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <Card name="useInert" hint="Open the panel. Nothing behind it can be reached with Tab, a click or a screen reader.">
      <button onClick={open.setTrue}>Open the panel</button>
      {open.value && (
        <div ref={ref} className="backdrop">
          <div role="dialog" aria-modal="true" aria-labelledby={title} className="modal">
            <h2 id={title}>Notifications</h2>
            <p>You have no new notifications.</p>
            <div className="row">
              <button autoFocus onClick={open.setFalse}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
// #endregion

// #region useAnnouncer
function AnnouncerDemo() {
  const announce = useAnnouncer();
  const [message, setMessage] = useState('3 results');
  const [sent, setSent] = useState('nothing yet');

  const send = (priority?: 'assertive') => {
    announce(message, priority);
    setSent(\`\${message} (\${priority ?? 'polite'})\`);
  };

  return (
    <Card name="useAnnouncer" hint="Turn on a screen reader (VoiceOver: Cmd + F5), type a message and send it.">
      <input aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={() => send()}>Announce</button>
      <button onClick={() => send('assertive')}>Announce as alert</button>
      <p>Sent: {sent}</p>
    </Card>
  );
}
// #endregion

// #region useRovingTabIndex
function RovingTabIndexDemo() {
  const [skip, setSkip] = useState(false);
  const { getContainerProps, getItemProps, activeIndex } = useRovingTabIndex<HTMLDivElement>({ skipDisabled: skip });
  const [pressed, setPressed] = useState('nothing yet');

  return (
    <Card name="useRovingTabIndex" hint="Tab into the toolbar once, then use the arrow keys, Home and End.">
      <div role="toolbar" aria-label="Text formatting" className="row" {...getContainerProps()}>
        <button {...getItemProps(0)} onClick={() => setPressed('Bold')}>
          Bold
        </button>
        <button {...getItemProps(1)} onClick={() => setPressed('Italic')}>
          Italic
        </button>
        <button {...getItemProps(2)} aria-disabled="true">
          Underline
        </button>
        <button {...getItemProps(3)} disabled>
          Strike
        </button>
        <button {...getItemProps(4)} onClick={() => setPressed('Link')}>
          Link
        </button>
      </div>
      <label>
        <input type="checkbox" checked={skip} onChange={(e) => setSkip(e.target.checked)} /> Skip Underline
        (aria-disabled)
      </label>
      <p>
        Tab stop: item {activeIndex}. Pressed: {pressed}.
      </p>
    </Card>
  );
}
// #endregion

// #region useFocusVisible
function FocusVisibleDemo() {
  const { ref: buttonRef, focusVisible: buttonRing } = useFocusVisible<HTMLButtonElement>();
  const { ref: fieldRef, focusVisible: fieldRing } = useFocusVisible<HTMLInputElement>();

  return (
    <Card name="useFocusVisible" hint="Click the button, then focus it with Tab. A text field always shows its focus.">
      <button ref={buttonRef}>{buttonRing ? 'Save (press Enter)' : 'Save'}</button>
      <input ref={fieldRef} aria-label="Name" placeholder="Name" />
      <p>
        Button ring: {buttonRing ? 'shown' : 'hidden'}. Field ring: {fieldRing ? 'shown' : 'hidden'}.
      </p>
    </Card>
  );
}
// #endregion

export {
  ReducedMotionDemo,
  ScrollLockDemo,
  RestoreFocusDemo,
  FocusTrapDemo,
  InertDemo,
  AnnouncerDemo,
  RovingTabIndexDemo,
  FocusVisibleDemo,
};
`,`import { useState } from 'react';
import { createReducerHook, useAsync, useAsyncReducer } from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region useAsync useAsyncReducer
/** Stands in for a server, so the demo needs no network. */
function fakeRequest<T>(value: T, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(value), 700);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}
// #endregion

// #region useAsync
const users: Record<string, string> = { '1': 'Ada', '2': 'Grace' };

function AsyncDemo() {
  const [id, setId] = useState('1');
  const { data, error, loading, reload } = useAsync(
    async (signal) => {
      const name = await fakeRequest(users[id], signal);
      if (!name) throw new Error(\`No user \${id}\`);
      return name;
    },
    [id],
  );

  return (
    <Card name="useAsync" hint="Loads again when the choice changes. User 3 does not exist.">
      <select
        aria-label="user"
        value={id}
        onChange={(e) => setId(e.target.value)}
      >
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>
      <button onClick={reload}>Reload</button>
      {loading ? (
        <p>Loading…</p>
      ) : error ? (
        <p className="error">Error: {(error as Error).message}</p>
      ) : (
        <p>Name: {data}</p>
      )}
    </Card>
  );
}
// #endregion

// #region useAsyncReducer
interface Inbox {
  messages: string[];
}

type InboxAction = { type: 'received'; text: string };

const inboxReducer = (state: Inbox, action: InboxAction): Inbox => ({
  messages: [...state.messages, action.text],
});

function AsyncReducerDemo() {
  const [inbox, dispatch, pending] = useAsyncReducer(inboxReducer, { messages: [] });

  const receive = () =>
    dispatch(async (dispatch, getState) => {
      const text = await fakeRequest(\`Message \${getState().messages.length + 1}\`);
      dispatch({ type: 'received', text });
    });

  return (
    <Card name="useAsyncReducer" hint="Dispatch an async action and track its pending state.">
      <button onClick={receive} disabled={pending}>
        {pending ? 'Fetching…' : 'Fetch message'}
      </button>
      <p>{inbox.messages.join(', ') || 'No messages.'}</p>
    </Card>
  );
}
// #endregion

// #region createReducerHook
const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

function ReducerHookDemo() {
  const [count, actions] = useCounter();

  return (
    <Card name="createReducerHook" hint="Typed actions with no switch statement.">
      <button onClick={() => actions.add(1)}>+1</button>
      <button onClick={() => actions.add(10)}>+10</button>
      <button onClick={actions.reset}>Reset</button>
      <p>Total: {count}</p>
    </Card>
  );
}
// #endregion

export { AsyncDemo, AsyncReducerDemo, ReducerHookDemo };
`,`import { Component, memo, useEffect, useRef, type ReactNode } from 'react';
import { createSelectableContext, createStrictContext, useBoolean, useObjectState } from '@koiwu/react-hooklink';
import { Card } from '../Card';

// #region createStrictContext
const [NameProvider, useName] = createStrictContext<string>('Name');

function Greeting() {
  return <p>Hello, {useName()}.</p>;
}

class ShowError extends Component<{ children: ReactNode }, { message: string }> {
  state = { message: '' };

  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }

  render() {
    const { message } = this.state;
    return message ? <p className="error">{message}</p> : this.props.children;
  }
}

function StrictContextDemo() {
  const broken = useBoolean();

  return (
    <Card name="createStrictContext" hint="A missing provider gives a clear error.">
      <NameProvider value="Koi">
        <Greeting />
      </NameProvider>
      <button onClick={broken.toggle}>{broken.value ? 'Hide' : 'Try it without a provider'}</button>
      {broken.value && (
        <ShowError>
          <Greeting />
        </ShowError>
      )}
    </Card>
  );
}
// #endregion

// #region createSelectableContext
interface Store {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<Store>('Store');

function useRenderStamp() {
  const ref = useRef<HTMLElement>(null);
  const renders = useRef(0);
  useEffect(() => {
    renders.current++;
    if (ref.current) ref.current.textContent = \`Renders: \${renders.current}\`;
  });
  return ref;
}

const UserName = memo(function UserName() {
  const user = useStore((store) => store.user);
  const stamp = useRenderStamp();

  return (
    <p>
      User: {user} <small ref={stamp} />
    </p>
  );
});

const Count = memo(function Count() {
  const count = useStore((store) => store.count);
  const stamp = useRenderStamp();

  return (
    <p>
      Count: {count} <small ref={stamp} />
    </p>
  );
});

function SelectableContextDemo() {
  const [store, update] = useObjectState<Store>({ user: 'Koi', count: 0 });

  return (
    <Card name="createSelectableContext" hint="Only the line whose value changed renders again.">
      <StoreProvider value={store}>
        <button onClick={() => update((s) => ({ count: s.count + 1 }))}>
          Count up
        </button>
        <button onClick={() => update((s) => ({ user: s.user === 'Koi' ? 'Lofa' : 'Koi' }))}>
          Switch user
        </button>
        <UserName />
        <Count />
      </StoreProvider>
    </Card>
  );
}
// #endregion

export { StrictContextDemo, SelectableContextDemo };
`],Object.keys(d));function M({name:e,hint:t,children:n}){let[r,i]=(0,f.useState)(!1),a=dr();return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{className:`hint`,children:t}),(0,j.jsxs)(`article`,{"data-demo":e,children:[(0,j.jsxs)(`div`,{className:`toolbar`,children:[(0,j.jsxs)(`button`,{"aria-pressed":!r,onClick:()=>i(!1),children:[(0,j.jsx)(`i`,{}),`Live demo`]}),(0,j.jsxs)(`button`,{"aria-pressed":r,onClick:()=>i(!0),children:[(0,j.jsx)(cr,{id:`code`}),`Code`]}),r?(0,j.jsx)(lr,{label:`Copy`,value:hr[e]}):(0,j.jsx)(`button`,{className:`reset`,title:`Remount demo`,"aria-label":`Restart demo`,onClick:a,children:(0,j.jsx)(cr,{id:`reset`})})]}),(0,j.jsx)(`div`,{className:`stage`,hidden:r,children:(0,j.jsx)(`div`,{className:`demo`,children:n})}),r&&(0,j.jsx)(or,{code:hr[e]})]})]})}function gr(){let e=Sn(),[t,n]=Ie(),r=n=>t?.scrollTo({top:n,behavior:e?`auto`:`smooth`});return(0,j.jsxs)(M,{name:`useReducedMotion`,hint:`Switch “Reduce motion” on in your system settings: this page follows at once.`,children:[(0,j.jsxs)(`p`,{children:[`Reduced motion: `,(0,j.jsx)(`b`,{children:e?`on, so it jumps`:`off, so it glides`})]}),(0,j.jsx)(`button`,{onClick:()=>r(t?.scrollHeight??0),children:`Go to the end`}),(0,j.jsx)(`button`,{onClick:()=>r(0),children:`Back to the start`}),(0,j.jsx)(`div`,{ref:n,className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:30},(e,t)=>(0,j.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function _r(){let e=Fe();return Ln(e.value),(0,j.jsxs)(M,{name:`useScrollLock`,hint:`Lock the page, then try to scroll it. The box still scrolls.`,children:[(0,j.jsx)(`button`,{"aria-pressed":e.value,onClick:e.toggle,children:`Lock page scrolling`}),(0,j.jsxs)(`p`,{children:[`Page scrolling is `,e.value?`locked`:`free`,`.`]}),(0,j.jsx)(`div`,{className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:20},(e,t)=>(0,j.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function vr(){let e=Fe(),[t,n]=(0,f.useState)(`nothing yet`);return kt(e.value),qt(`esc`,e.setFalse),Le(`focusin`,e=>{let t=e.target;n(t.getAttribute(`aria-label`)??t.textContent??t.tagName)}),(0,j.jsxs)(M,{name:`useRestoreFocus`,hint:`Open the box, then close it with Done or Escape. Focus goes back to Rename.`,children:[(0,j.jsx)(`button`,{onClick:e.setTrue,children:`Rename`}),e.value&&(0,j.jsxs)(`div`,{role:`dialog`,"aria-label":`Rename`,className:`popover`,children:[(0,j.jsx)(`input`,{"aria-label":`New name`,autoFocus:!0}),(0,j.jsx)(`button`,{onClick:e.setFalse,children:`Done`})]}),(0,j.jsxs)(`p`,{children:[`Focus is on: `,t]})]})}function yr(){let e=Fe(),t=(0,f.useId)();Ln(e.value),qt(`esc`,e.setFalse);let n=jt(e.value),r=Vt(e.value),i=(0,f.useCallback)(e=>{n(e),r(e)},[n,r]);return(0,j.jsxs)(M,{name:`useFocusTrap`,hint:`Open the dialog and press Tab: focus stays inside. Escape closes it.`,children:[(0,j.jsx)(`button`,{onClick:e.setTrue,children:`Delete file`}),e.value&&(0,j.jsx)(`div`,{ref:i,className:`backdrop`,children:(0,j.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":t,className:`modal`,children:[(0,j.jsx)(`h2`,{id:t,children:`Delete this file?`}),(0,j.jsx)(`p`,{children:`This cannot be undone.`}),(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsx)(`button`,{onClick:e.setFalse,children:`Cancel`}),(0,j.jsx)(`button`,{className:`danger`,onClick:e.setFalse,children:`Delete`})]})]})})]})}function br(){let e=Fe(),t=(0,f.useId)(),n=Vt(e.value);return kt(e.value),qt(`esc`,e.setFalse),(0,j.jsxs)(M,{name:`useInert`,hint:`Open the panel. Nothing behind it can be reached with Tab, a click or a screen reader.`,children:[(0,j.jsx)(`button`,{onClick:e.setTrue,children:`Open the panel`}),e.value&&(0,j.jsx)(`div`,{ref:n,className:`backdrop`,children:(0,j.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":t,className:`modal`,children:[(0,j.jsx)(`h2`,{id:t,children:`Notifications`}),(0,j.jsx)(`p`,{children:`You have no new notifications.`}),(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsx)(`button`,{autoFocus:!0,onClick:e.setFalse,children:`Close`})})]})})]})}function xr(){let e=ve(),[t,n]=(0,f.useState)(`3 results`),[r,i]=(0,f.useState)(`nothing yet`),a=n=>{e(t,n),i(`${t} (${n??`polite`})`)};return(0,j.jsxs)(M,{name:`useAnnouncer`,hint:`Turn on a screen reader (VoiceOver: Cmd + F5), type a message and send it.`,children:[(0,j.jsx)(`input`,{"aria-label":`Message`,value:t,onChange:e=>n(e.target.value)}),(0,j.jsx)(`button`,{onClick:()=>a(),children:`Announce`}),(0,j.jsx)(`button`,{onClick:()=>a(`assertive`),children:`Announce as alert`}),(0,j.jsxs)(`p`,{children:[`Sent: `,r]})]})}function Sr(){let[e,t]=(0,f.useState)(!1),{getContainerProps:n,getItemProps:r,activeIndex:i}=kn({skipDisabled:e}),[a,o]=(0,f.useState)(`nothing yet`);return(0,j.jsxs)(M,{name:`useRovingTabIndex`,hint:`Tab into the toolbar once, then use the arrow keys, Home and End.`,children:[(0,j.jsxs)(`div`,{role:`toolbar`,"aria-label":`Text formatting`,className:`row`,...n(),children:[(0,j.jsx)(`button`,{...r(0),onClick:()=>o(`Bold`),children:`Bold`}),(0,j.jsx)(`button`,{...r(1),onClick:()=>o(`Italic`),children:`Italic`}),(0,j.jsx)(`button`,{...r(2),"aria-disabled":`true`,children:`Underline`}),(0,j.jsx)(`button`,{...r(3),disabled:!0,children:`Strike`}),(0,j.jsx)(`button`,{...r(4),onClick:()=>o(`Link`),children:`Link`})]}),(0,j.jsxs)(`label`,{children:[(0,j.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` Skip Underline (aria-disabled)`]}),(0,j.jsxs)(`p`,{children:[`Tab stop: item `,i,`. Pressed: `,a,`.`]})]})}function Cr(){let{ref:e,focusVisible:t}=Mt(),{ref:n,focusVisible:r}=Mt();return(0,j.jsxs)(M,{name:`useFocusVisible`,hint:`Click the button, then focus it with Tab. A text field always shows its focus.`,children:[(0,j.jsx)(`button`,{ref:e,children:t?`Save (press Enter)`:`Save`}),(0,j.jsx)(`input`,{ref:n,"aria-label":`Name`,placeholder:`Name`}),(0,j.jsxs)(`p`,{children:[`Button ring: `,t?`shown`:`hidden`,`. Field ring: `,r?`shown`:`hidden`,`.`]})]})}function wr(){let[e,t]=(0,f.useState)(``),n=gt({initialValues:{email:``,agree:!1},fields:{email:{validate:e=>String(e).includes(`@`)?void 0:`Enter an email address`},agree:{validate:e=>e?void 0:`Tick the box to continue`}},onSubmit:async e=>{await new Promise(e=>setTimeout(e,600)),t(`Signed up ${e.email}`)}});return(0,j.jsx)(M,{name:`useForm`,hint:`Leave the email empty and press Sign up: the first invalid field gets focus.`,children:(0,j.jsxs)(`form`,{...n.formProps,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Email `,(0,j.jsx)(`input`,{type:`email`,...n.field(`email`)})]})}),(0,j.jsx)(`p`,{className:`error`,...n.errorProps(`email`),children:n.errors.email}),(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[(0,j.jsx)(`input`,{type:`checkbox`,...n.field(`agree`,{type:`checkbox`})}),`I agree`]})}),(0,j.jsx)(`p`,{className:`error`,...n.errorProps(`agree`),children:n.errors.agree}),(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsx)(`button`,{disabled:n.submitting,children:n.submitting?`Sending…`:`Sign up`})}),(0,j.jsx)(`p`,{role:`status`,children:e})]})})}function Tr({form:e,name:t,label:n}){let r=_t(e,t);return(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsxs)(`label`,{children:[n,` `,(0,j.jsx)(`input`,{...r.props})]}),(0,j.jsxs)(`small`,{children:[r.touched?`touched`:`untouched`,`, `,r.dirty?`changed`:`unchanged`]}),(0,j.jsx)(`span`,{className:`error`,...r.errorProps,children:r.error})]})}function Er(){let e=gt({initialValues:{name:``,city:``},fields:{name:{validate:e=>String(e).trim()?void 0:`Name is required`}}});return(0,j.jsx)(M,{name:`useField`,hint:`Each input is its own small component, so typing in one renders only that one.`,children:(0,j.jsxs)(`form`,{...e.formProps,children:[(0,j.jsx)(Tr,{form:e,name:`name`,label:`Name`}),(0,j.jsx)(Tr,{form:e,name:`city`,label:`City`})]})})}function Dr(){let e=gt({initialValues:{payments:[{amount:`20`}]}}),t=vt(e,`payments`);return(0,j.jsx)(M,{name:`useFieldArray`,hint:`Add a few payments, then remove the first: each row keeps its own text.`,children:(0,j.jsxs)(`form`,{...e.formProps,children:[t.items.map(n=>(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsx)(`input`,{"aria-label":`Payment ${n.index+1}`,...e.field(`payments.${n.index}.amount`)}),(0,j.jsxs)(`button`,{type:`button`,onClick:()=>t.remove(n.index),children:[`Remove payment `,n.index+1]})]},n.key)),(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsx)(`button`,{type:`button`,onClick:()=>t.append({amount:``}),children:`Add a payment`})})]})})}function Or(){let e=gt({initialValues:{name:``}}),t=Zn(e,`name`);return(0,j.jsxs)(M,{name:`useWatch`,hint:`Type a name: only the greeting follows it.`,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Name `,(0,j.jsx)(`input`,{...e.field(`name`)})]})}),(0,j.jsx)(`p`,{"aria-live":`polite`,children:t?`Hello, ${t}`:`Type your name`})]})}function kr({form:e}){let{submitting:t,errors:n}=pn(e),r=Object.keys(n).length;return(0,j.jsx)(`p`,{"aria-live":`polite`,children:t?`Sending…`:r>0?`${r} problem to fix`:`Nothing to fix yet`})}function Ar(){let e=gt({initialValues:{email:``},fields:{email:{validate:e=>String(e).includes(`@`)?void 0:`Enter an email address`}},onSubmit:async()=>{await new Promise(e=>setTimeout(e,800))}});return(0,j.jsx)(M,{name:`useFormState`,hint:`Press Send with the field empty: the status line is its own component and does not render as you type.`,children:(0,j.jsxs)(`form`,{...e.formProps,children:[(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsxs)(`label`,{children:[`Email `,(0,j.jsx)(`input`,{type:`email`,...e.field(`email`)})]}),(0,j.jsx)(`button`,{children:`Send`})]}),(0,j.jsx)(kr,{form:e})]})})}var jr=[`ada`,`grace`,`linus`];function Mr(){let[e,t]=(0,f.useState)(``),{error:n,validating:r,valid:i}=Xn(e,{validate:e=>e.length<3?`Use at least 3 characters`:void 0,validateAsync:async e=>(await new Promise(e=>setTimeout(e,500)),jr.includes(e.toLowerCase())?`That name is taken`:void 0)});return(0,j.jsxs)(M,{name:`useValidation`,hint:`Try “ada” (taken), then something new. The check waits until you stop typing.`,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Username `,(0,j.jsx)(`input`,{value:e,onChange:e=>t(e.target.value),"aria-invalid":n?!0:void 0})]})}),(0,j.jsx)(`p`,{"aria-live":`polite`,className:n?`error`:void 0,children:r?`Checking…`:n??(i?`Available`:``)})]})}function Nr(){let[e,t]=(0,f.useState)(``),{dirty:n,markClean:r}=nt(e);async function i(){let t=e;await new Promise(e=>setTimeout(e,500)),r(t)}return(0,j.jsxs)(M,{name:`useDirtyState`,hint:`Type, then Save. Anything typed while it saves stays unsaved.`,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Notes `,(0,j.jsx)(`textarea`,{value:e,onChange:e=>t(e.target.value)})]})}),(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsx)(`button`,{onClick:()=>void i(),disabled:!n,children:`Save`}),(0,j.jsx)(`small`,{children:n?`Unsaved changes`:`All changes saved`})]})]})}function Pr(){let[e,t]=(0,f.useState)(``),{status:n,flush:r}=Pe(e,async()=>{await new Promise(e=>setTimeout(e,700))},{delay:800});return(0,j.jsxs)(M,{name:`useAutoSave`,hint:`Type and stop: it saves a moment later. “Save now” does not wait.`,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Draft `,(0,j.jsx)(`textarea`,{value:e,onChange:e=>t(e.target.value)})]})}),(0,j.jsx)(`p`,{"aria-live":`polite`,children:n===`saving`?`Saving…`:n===`waiting`?`Changes waiting`:n===`saved`?`Saved`:n===`error`?`Not saved`:``}),(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsx)(`button`,{onClick:()=>void r(),children:`Save now`})})]})}var Fr=[`account`,`payment`,`review`],Ir={account:[`email`],payment:[`card`],review:[]};function Lr(){let e=gt({initialValues:{email:``,card:``},fields:{email:{validate:e=>String(e).includes(`@`)?void 0:`Enter an email address`},card:{validate:e=>String(e).length>=4?void 0:`Enter at least 4 digits`}},onSubmit:async()=>{await new Promise(e=>setTimeout(e,400))}}),t=mn(Fr,{validateStep:t=>e.validate([...Ir[t]])});return(0,j.jsx)(M,{name:`useMultiStepForm`,hint:`Press Next on an empty step: it stays put. Go back and what you typed is still there.`,children:(0,j.jsxs)(`form`,{...e.formProps,children:[(0,j.jsxs)(`p`,{"aria-live":`polite`,children:[`Step `,t.index+1,` of `,t.count,`: `,t.step]}),t.step===`account`&&(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsxs)(`label`,{children:[`Email `,(0,j.jsx)(`input`,{type:`email`,...e.field(`email`)})]}),(0,j.jsx)(`span`,{className:`error`,...e.errorProps(`email`),children:e.errors.email})]}),t.step===`payment`&&(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsxs)(`label`,{children:[`Card `,(0,j.jsx)(`input`,{inputMode:`numeric`,...e.field(`card`)})]}),(0,j.jsx)(`span`,{className:`error`,...e.errorProps(`card`),children:e.errors.card})]}),t.step===`review`&&(0,j.jsx)(`p`,{children:`Ready to place the order.`}),(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsx)(`button`,{type:`button`,onClick:t.back,disabled:t.isFirst,children:`Back`}),t.isLast?(0,j.jsx)(`button`,{children:`Place order`}):(0,j.jsx)(`button`,{type:`button`,onClick:()=>void t.next(),disabled:t.checking,children:`Next`})]})]})})}function Rr(){let e=gt({initialValues:{name:`Ada`}}),[t,n]=(0,f.useState)(`name`),r;try{r=`Read "${String(e.getValue(t))}"`}catch(e){r=e instanceof E?`Refused: ${e.message}`:`Something else went wrong`}return(0,j.jsxs)(M,{name:`FormPathError`,hint:`Try “__proto__” or an empty path: a form refuses them instead of writing anywhere.`,children:[(0,j.jsx)(`div`,{className:`row`,children:(0,j.jsxs)(`label`,{children:[`Path `,(0,j.jsx)(`input`,{value:t,onChange:e=>n(e.target.value)})]})}),(0,j.jsx)(`p`,{"aria-live":`polite`,children:r})]})}function zr(e,t){return new Promise((n,r)=>{let i=setTimeout(()=>n(e),700);t?.addEventListener(`abort`,()=>{clearTimeout(i),r(new DOMException(`Aborted`,`AbortError`))})})}var Br={1:`Ada`,2:`Grace`};function Vr(){let[e,t]=(0,f.useState)(`1`),{data:n,error:r,loading:i,reload:a}=xe(async t=>{let n=await zr(Br[e],t);if(!n)throw Error(`No user ${e}`);return n},[e]);return(0,j.jsxs)(M,{name:`useAsync`,hint:`Loads again when the choice changes. User 3 does not exist.`,children:[(0,j.jsxs)(`select`,{"aria-label":`user`,value:e,onChange:e=>t(e.target.value),children:[(0,j.jsx)(`option`,{value:`1`,children:`User 1`}),(0,j.jsx)(`option`,{value:`2`,children:`User 2`}),(0,j.jsx)(`option`,{value:`3`,children:`User 3`})]}),(0,j.jsx)(`button`,{onClick:a,children:`Reload`}),i?(0,j.jsx)(`p`,{children:`Loading…`}):r?(0,j.jsxs)(`p`,{className:`error`,children:[`Error: `,r.message]}):(0,j.jsxs)(`p`,{children:[`Name: `,n]})]})}var Hr=(e,t)=>({messages:[...e.messages,t.text]});function Ur(){let[e,t,n]=we(Hr,{messages:[]});return(0,j.jsxs)(M,{name:`useAsyncReducer`,hint:`Dispatch an async action and track its pending state.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(async(e,t)=>{e({type:`received`,text:await zr(`Message ${t().messages.length+1}`)})}),disabled:n,children:n?`Fetching…`:`Fetch message`}),(0,j.jsx)(`p`,{children:e.messages.join(`, `)||`No messages.`})]})}var Wr=te(0,{add:(e,t)=>e+t,reset:()=>0});function Gr(){let[e,t]=Wr();return(0,j.jsxs)(M,{name:`createReducerHook`,hint:`Typed actions with no switch statement.`,children:[(0,j.jsx)(`button`,{onClick:()=>t.add(1),children:`+1`}),(0,j.jsx)(`button`,{onClick:()=>t.add(10),children:`+10`}),(0,j.jsx)(`button`,{onClick:t.reset,children:`Reset`}),(0,j.jsxs)(`p`,{children:[`Total: `,e]})]})}function Kr(){let e=Fe(),[t,n]=Ie();return(0,f.useEffect)(()=>t?.focus(),[t]),(0,j.jsx)(M,{name:`useElement`,hint:`The input is focused as soon as it appears.`,children:e.value?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`input`,{"aria-label":`rename`,ref:n}),(0,j.jsx)(`button`,{onClick:e.setFalse,children:`Done`})]}):(0,j.jsx)(`button`,{onClick:e.setTrue,children:`Rename`})})}function qr(){let[e,t]=(0,f.useState)();(0,f.useEffect)(()=>t(window.innerWidth),[]),Le(`resize`,()=>t(window.innerWidth));let[n,r]=Ie(),[i,a]=(0,f.useState)(`Move over the box.`);return Le(`pointermove`,e=>a(`${Math.round(e.offsetX)}, ${Math.round(e.offsetY)}`),n),(0,j.jsxs)(M,{name:`useEventListener`,hint:`Listens to the window and to one element.`,children:[(0,j.jsxs)(`p`,{children:[`Window width: `,e??`…`,`px`]}),(0,j.jsx)(`div`,{ref:r,className:`pad`,children:i})]})}function Jr(){let e=Fe(),t=Re(e.setFalse);return(0,j.jsx)(M,{name:`useClickOutside`,hint:`Open the menu, then click anywhere else.`,children:(0,j.jsxs)(`div`,{ref:t,className:`menu`,children:[(0,j.jsx)(`button`,{onClick:e.toggle,children:`Menu`}),e.value&&(0,j.jsxs)(`ul`,{children:[(0,j.jsx)(`li`,{children:`Profile`}),(0,j.jsx)(`li`,{children:`Settings`})]})]})})}function Yr(){let[e,t]=(0,f.useState)(`none yet`);return qt(`mod+k`,()=>t(`Ctrl/Cmd + K`),{preventDefault:!0}),qt(`?`,()=>t(`?`),{ignoreInputs:!0}),qt(`esc`,()=>t(`Escape`)),(0,j.jsxs)(M,{name:`useKeyStroke`,hint:`Press Ctrl/Cmd + K, ? or Escape. ? is ignored while you type.`,children:[(0,j.jsxs)(`p`,{children:[`Last shortcut: `,e]}),(0,j.jsx)(`input`,{"aria-label":`shortcut test`,placeholder:`Type ? here`})]})}function Xr(){let e=Mn(),[t,n]=Ie(),r=Mn(t);return(0,j.jsxs)(M,{name:`useScroll`,hint:`Scroll inside the box to track its position.`,children:[(0,j.jsxs)(`p`,{children:[`Page: `,Math.round(e.y),`px. Box: `,Math.round(r.y),`px.`]}),(0,j.jsx)(`div`,{ref:n,className:`pad scroller`,role:`region`,"aria-label":`Scrolling box`,tabIndex:0,children:Array.from({length:20},(e,t)=>(0,j.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function Zr(){let e=fn(`(min-width: 768px)`),t=fn(`(prefers-color-scheme: dark)`);return(0,j.jsxs)(M,{name:`useMediaQuery`,hint:`Resize the window or switch your system theme.`,children:[(0,j.jsxs)(`p`,{children:[`Screen: `,e?`wide`:`narrow`]}),(0,j.jsxs)(`p`,{children:[`Theme: `,t?`dark`:`light`]})]})}var[Qr,$r]=w(`Name`);function ei(){return(0,j.jsxs)(`p`,{children:[`Hello, `,$r(),`.`]})}var ti=class extends f.Component{state={message:``};static getDerivedStateFromError(e){return{message:e.message}}render(){let{message:e}=this.state;return e?(0,j.jsx)(`p`,{className:`error`,children:e}):this.props.children}};function ni(){let e=Fe();return(0,j.jsxs)(M,{name:`createStrictContext`,hint:`A missing provider gives a clear error.`,children:[(0,j.jsx)(Qr,{value:`Koi`,children:(0,j.jsx)(ei,{})}),(0,j.jsx)(`button`,{onClick:e.toggle,children:e.value?`Hide`:`Try it without a provider`}),e.value&&(0,j.jsx)(ti,{children:(0,j.jsx)(ei,{})})]})}var[ri,ii]=se(`Store`);function ai(){let e=(0,f.useRef)(null),t=(0,f.useRef)(0);return(0,f.useEffect)(()=>{t.current++,e.current&&(e.current.textContent=`Renders: ${t.current}`)}),e}var oi=(0,f.memo)(function(){let e=ii(e=>e.user),t=ai();return(0,j.jsxs)(`p`,{children:[`User: `,e,` `,(0,j.jsx)(`small`,{ref:t})]})}),si=(0,f.memo)(function(){let e=ii(e=>e.count),t=ai();return(0,j.jsxs)(`p`,{children:[`Count: `,e,` `,(0,j.jsx)(`small`,{ref:t})]})});function ci(){let[e,t]=hn({user:`Koi`,count:0});return(0,j.jsx)(M,{name:`createSelectableContext`,hint:`Only the line whose value changed renders again.`,children:(0,j.jsxs)(ri,{value:e,children:[(0,j.jsx)(`button`,{onClick:()=>t(e=>({count:e.count+1})),children:`Count up`}),(0,j.jsx)(`button`,{onClick:()=>t(e=>({user:e.user===`Koi`?`Lofa`:`Koi`})),children:`Switch user`}),(0,j.jsx)(oi,{}),(0,j.jsx)(si,{})]})})}function li(){let[e,t,n]=Rn(`hooklink-docs-step`,1);return(0,j.jsxs)(M,{name:`useSessionStorage`,hint:`Survives a reload, but not closing the tab.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(e=>e+1),children:`Next step`}),(0,j.jsx)(`button`,{onClick:n,children:`Start over`}),(0,j.jsxs)(`p`,{children:[`Step `,e]})]})}var ui=new Map,di={getItem:e=>ui.get(e)??null,setItem:(e,t)=>void ui.set(e,t),removeItem:e=>void ui.delete(e)};function fi(){let[e,t,n]=bn(`draft`,``,{storage:di});return(0,j.jsxs)(M,{name:`usePersistedState`,hint:`Your own storage. Restart the demo: the draft is still here.`,children:[(0,j.jsx)(`input`,{"aria-label":`draft`,placeholder:`Write a draft`,value:e,onChange:e=>t(e.target.value)}),(0,j.jsx)(`button`,{onClick:n,children:`Discard`}),(0,j.jsxs)(`p`,{children:[`Saved: `,e||`(nothing)`]})]})}function pi(){let[e,t,n]=Jn(`plan`,`free`),[r,i]=(0,f.useState)(``);return(0,j.jsxs)(M,{name:`useURLState`,hint:`The choice lives in the address bar, so it can be shared.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(`free`),"aria-pressed":e===`free`,children:`Free`}),(0,j.jsx)(`button`,{onClick:()=>t(`pro`),"aria-pressed":e===`pro`,children:`Pro`}),(0,j.jsx)(`button`,{onClick:n,children:`Remove`}),(0,j.jsxs)(`p`,{children:[`Plan: `,e]}),(0,j.jsx)(`button`,{onClick:()=>i(window.location.search||`(no query)`),children:`Read the address`}),(0,j.jsx)(`p`,{children:r})]})}function mi(){let{ref:e,width:t,height:n}=rt();return(0,j.jsx)(M,{name:`useElementSize`,hint:`Drag the bottom right corner of the box.`,children:(0,j.jsxs)(`div`,{ref:e,className:`pad resizable`,children:[Math.round(t),` × `,Math.round(n)]})})}function hi(){let{width:e,height:t}=tr();return(0,j.jsxs)(M,{name:`useWindowSize`,hint:`Resize the window.`,children:[(0,j.jsxs)(`p`,{children:[`Width: `,e,`px`]}),(0,j.jsxs)(`p`,{children:[`Height: `,t,`px`]})]})}function gi(){let[e,t]=Ie(),{ref:n,isIntersecting:r}=Ht({root:e,threshold:.6});return(0,j.jsxs)(M,{name:`useIntersectionObserver`,hint:`Scroll until the marked row is in view.`,children:[(0,j.jsxs)(`p`,{children:[`Marked row: `,r?`in view`:`out of view`]}),(0,j.jsx)(`div`,{ref:t,className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:16},(e,t)=>t===11?(0,j.jsx)(`div`,{ref:n,className:`marked`,children:`The marked row`},t):(0,j.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function _i(){let{copy:e,copied:t,error:n}=ze(),[r,i]=(0,f.useState)(`Hello from Hooklink`);return(0,j.jsxs)(M,{name:`useClipboard`,hint:`Copy the text, then paste it somewhere.`,children:[(0,j.jsx)(`input`,{"aria-label":`text to copy`,value:r,onChange:e=>i(e.target.value)}),(0,j.jsx)(`button`,{onClick:()=>e(r),children:t?`Copied`:`Copy`}),!!n&&(0,j.jsx)(`p`,{className:`error`,children:`This browser did not allow copying.`})]})}function vi(){let e=Ft(3e3);return(0,j.jsx)(M,{name:`useIdle`,hint:`Keep still for three seconds.`,children:(0,j.jsx)(`p`,{children:e?`You are idle.`:`You are active.`})})}function yi(){let e=_n();return(0,j.jsx)(M,{name:`useOnlineStatus`,hint:`Turn your network off and on again.`,children:(0,j.jsx)(`p`,{children:e?`You are online.`:`You are offline.`})})}function bi(){let e=yn(),[t,n]=(0,f.useState)(0);return Ut(()=>n(e=>e+1),e?1e3:null),(0,j.jsx)(M,{name:`usePageVisibility`,hint:`Switch to another tab: the count waits for you.`,children:(0,j.jsxs)(`p`,{children:[`Seconds watched: `,t]})})}function xi(){let e=Fe(!0);return(0,j.jsxs)(M,{name:`useBoolean`,hint:`Toggle a value between true and false.`,children:[(0,j.jsx)(`button`,{className:`switch`,role:`switch`,"aria-label":`Toggle value`,"aria-checked":e.value,onClick:e.toggle,children:(0,j.jsx)(`span`,{children:e.value?`ON`:`OFF`})}),(0,j.jsxs)(`output`,{children:[`value `,(0,j.jsx)(`span`,{children:`=`}),` `,(0,j.jsx)(`b`,{children:String(e.value)})]})]})}function Si(){let[e,t,n]=hn({name:`Koi`,age:30});return(0,j.jsxs)(M,{name:`useObjectState`,hint:`Change one field without spreading the rest.`,children:[(0,j.jsx)(`input`,{"aria-label":`name`,placeholder:`Name`,value:e.name,onChange:e=>t({name:e.target.value})}),(0,j.jsx)(`button`,{onClick:()=>t(e=>({age:e.age+1})),children:`Birthday`}),(0,j.jsx)(`button`,{onClick:n,children:`Reset`}),(0,j.jsx)(`p`,{children:JSON.stringify(e)})]})}function Ci(){let e=ye([`apples`,`bread`]),[t,n]=(0,f.useState)(``);return(0,j.jsxs)(M,{name:`useArray`,hint:`Add, change and remove list items.`,children:[(0,j.jsxs)(`form`,{onSubmit:r=>{r.preventDefault(),t&&(e.push(t),n(``))},children:[(0,j.jsx)(`input`,{"aria-label":`new item`,placeholder:`New item`,value:t,onChange:e=>n(e.target.value)}),(0,j.jsx)(`button`,{children:`Add`})]}),(0,j.jsx)(`ul`,{children:e.items.map((t,n)=>(0,j.jsxs)(`li`,{children:[t,` `,(0,j.jsx)(`button`,{onClick:()=>e.updateAt(n,t.toUpperCase()),children:`Shout`}),(0,j.jsx)(`button`,{onClick:()=>e.removeAt(n),children:`Remove`})]},n))}),(0,j.jsx)(`button`,{onClick:e.clear,children:`Clear`}),(0,j.jsx)(`button`,{onClick:e.reset,children:`Reset`})]})}function wi(){let[e,t,n]=Ce(0),[r,i]=(0,f.useState)(`Not clicked yet.`);return(0,j.jsxs)(M,{name:`useStateRef`,hint:`The ref has the new value before the next render.`,children:[(0,j.jsxs)(`button`,{onClick:()=>{t(n.current+1),i(`Ref is ${n.current}, this render still says ${e}.`)},children:[`Count: `,e]}),(0,j.jsx)(`p`,{children:r})]})}function Ti(){let[,e]=Nt(`cart`,0);return(0,j.jsx)(`button`,{onClick:()=>e(e=>e+1),children:`Add to cart`})}function Ei(){let[e]=Nt(`cart`,0);return(0,j.jsxs)(`p`,{children:[`Items in cart: `,e]})}function Di(){return(0,j.jsxs)(M,{name:`useGlobalState`,hint:`Two separate components share one value, with no provider.`,children:[(0,j.jsx)(Ti,{}),(0,j.jsx)(Ei,{})]})}function Oi(){let[e,t,n]=dn(`hooklink-tour-visits`,0);return(0,j.jsxs)(M,{name:`useLocalStorage`,hint:`Survives a reload. Open a second tab to see it stay in step.`,children:[(0,j.jsxs)(`button`,{onClick:()=>t(e=>e+1),children:[`Saved count: `,e]}),(0,j.jsx)(`button`,{onClick:n,children:`Forget`})]})}function ki(){let e=`hooklink-tour-probe`;try{document.cookie=e+`=1; Path=/; Max-Age=10; SameSite=Lax`;let t=document.cookie.split(`; `).includes(e+`=1`);return document.cookie=e+`=; Path=/; Max-Age=0; SameSite=Lax`,t}catch{return!1}}var Ai,ji=()=>Ai??=ki(),Mi=()=>()=>{};function Ni(){let[e,t,n]=dn(`hooklink-tour-preview`,{language:``,expires:0});return(0,j.jsxs)(M,{name:`useCookie`,hint:`Set a language preference, switch it, or clear it.`,children:[(0,j.jsx)(Pi,{language:e.expires>Date.now()?e.language:void 0,choose:e=>t({language:e,expires:Date.now()+864e5}),clear:n}),(0,j.jsx)(`small`,{children:`Local preview · Browser cookies unavailable`})]})}function Pi({language:e,choose:t,clear:n}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`button`,{onClick:()=>t(`en`),children:`English`}),(0,j.jsx)(`button`,{onClick:()=>t(`fr`),children:`French`}),(0,j.jsx)(`button`,{onClick:n,children:`Clear`}),(0,j.jsxs)(`p`,{"aria-live":`polite`,children:[`Language: `,e??`not set`]})]})}function Fi(){let[e,t,n]=Ke(`hooklink-tour-language`);return(0,j.jsx)(M,{name:`useCookie`,hint:`Set a language preference, switch it, or clear it.`,children:(0,j.jsx)(Pi,{language:e,choose:e=>t(e,{maxAge:86400}),clear:()=>n()})})}function Ii(){return(0,f.useSyncExternalStore)(Mi,ji,()=>!0)?(0,j.jsx)(Fi,{}):(0,j.jsx)(Ni,{})}function Li(){let[e,t,n]=Cn(18);return(0,j.jsxs)(M,{name:`useResettableState`,hint:`Change the value, then go back to where it started.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(e=>e+2),children:`Bigger`}),(0,j.jsx)(`button`,{onClick:()=>t(e=>e-2),children:`Smaller`}),(0,j.jsx)(`button`,{onClick:n,children:`Reset`}),(0,j.jsxs)(`p`,{style:{fontSize:e},children:[`Size: `,e,`px`]})]})}function Ri(){let[e,t]=(0,f.useState)(0),n=xn(e);return(0,j.jsxs)(M,{name:`usePrevious`,hint:`Remembers what the value was before it changed.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(e+1),children:`Add one`}),(0,j.jsx)(`button`,{onClick:()=>t(e+10),children:`Add ten`}),(0,j.jsxs)(`p`,{children:[`Now: `,e,`. Before: `,n??`nothing yet`,`.`]})]})}function zi(){let e=(0,f.useRef)(null),t=(0,f.useRef)(0);return(0,f.useEffect)(()=>{t.current++,e.current&&(e.current.textContent=`Renders: ${t.current}`)}),e}function Bi(){let[,e]=tt(`basket`,[],e=>null),t=zi();return(0,j.jsxs)(`div`,{className:`row`,children:[(0,j.jsx)(`button`,{onClick:()=>e(e=>[...e,`fig`]),children:`Add a fig`}),(0,j.jsx)(`button`,{onClick:()=>e([]),children:`Empty`}),` `,(0,j.jsx)(`small`,{ref:t})]})}function Vi(){let[e]=tt(`basket`,[],e=>e.length>0),t=zi();return(0,j.jsxs)(`p`,{children:[`Basket: `,e?`has items`:`empty`,` `,(0,j.jsx)(`small`,{ref:t})]})}function Hi(){let[e]=Nt(`basket`,[]),t=zi();return(0,j.jsxs)(`p`,{children:[`Items: `,e.length,` `,(0,j.jsx)(`small`,{ref:t})]})}function Ui(){return(0,j.jsxs)(M,{name:`useDerivedState`,hint:`Re-render only when the answer you care about changes.`,children:[(0,j.jsx)(Bi,{}),(0,j.jsx)(Vi,{}),(0,j.jsx)(Hi,{})]})}var Wi={initial:`stopped`,states:{stopped:{play:`playing`},playing:{pause:`paused`,stop:`stopped`},paused:{play:`playing`,stop:`stopped`}}};function Gi(){let{state:e,send:t,can:n}=Bn(Wi);return(0,j.jsxs)(M,{name:`useStateMachine`,hint:`Only the listed moves are possible.`,children:[(0,j.jsx)(`button`,{onClick:()=>t(`play`),disabled:!n(`play`),children:`Play`}),(0,j.jsx)(`button`,{onClick:()=>t(`pause`),disabled:!n(`pause`),children:`Pause`}),(0,j.jsx)(`button`,{onClick:()=>t(`stop`),disabled:!n(`stop`),children:`Stop`}),(0,j.jsxs)(`p`,{children:[`State: `,e]})]})}function Ki(){let[e,t]=(0,f.useState)(``),n=qe(e,300);return(0,j.jsxs)(M,{name:`useDebounce`,hint:`Updates 300 ms after you stop typing.`,children:[(0,j.jsx)(`input`,{"aria-label":`debounce`,placeholder:`Type here`,value:e,onChange:e=>t(e.target.value)}),(0,j.jsxs)(`p`,{children:[`Settled value: `,n||`(empty)`]})]})}function qi(){let e=Fe();return Hn(e.setFalse,e.value?2e3:null),(0,j.jsxs)(M,{name:`useTimeout`,hint:`The message hides itself after two seconds.`,children:[(0,j.jsx)(`button`,{onClick:e.setTrue,children:`Save`}),(0,j.jsx)(`p`,{children:e.value?`Saved!`:`Nothing to show.`})]})}function Ji(){let[e,t]=(0,f.useState)(0),n=Fe(!0);return Ut(()=>t(e=>e+1),n.value?1e3:null),(0,j.jsxs)(M,{name:`useInterval`,hint:`A stopwatch you can pause.`,children:[(0,j.jsx)(`button`,{onClick:n.toggle,children:n.value?`Pause`:`Resume`}),(0,j.jsx)(`button`,{onClick:()=>t(0),children:`Reset`}),(0,j.jsxs)(`p`,{children:[e,` seconds`]})]})}var Yi=(0,f.memo)(function({onSend:e}){let t=(0,f.useRef)(new Set),n=(0,f.useRef)(null);return(0,f.useEffect)(()=>{t.current.add(e),n.current&&(n.current.textContent=String(t.current.size))},[e]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`button`,{onClick:e,children:`Send`}),(0,j.jsxs)(`p`,{children:[`Different functions this button has received: `,(0,j.jsx)(`span`,{ref:n})]})]})});function Xi(){let[e,t]=(0,f.useState)(``),[n,r]=(0,f.useState)(``),i=T(()=>r(e));return(0,j.jsxs)(M,{name:`useEventCallback`,hint:`The function never changes, yet reads the latest text.`,children:[(0,j.jsx)(`input`,{"aria-label":`message`,placeholder:`Message`,value:e,onChange:e=>t(e.target.value)}),(0,j.jsx)(Yi,{onSend:i}),(0,j.jsxs)(`p`,{children:[`Last sent: `,n||`(nothing)`]})]})}function Zi(){let[e,t]=(0,f.useState)(20),n=Vn(e,500);return(0,j.jsxs)(M,{name:`useThrottle`,hint:`Drag the slider: the second number follows twice a second.`,children:[(0,j.jsx)(`input`,{type:`range`,"aria-label":`value`,value:e,onChange:e=>t(Number(e.target.value))}),(0,j.jsxs)(`p`,{children:[`Now: `,e]}),(0,j.jsxs)(`p`,{children:[`Throttled: `,n]})]})}var Qi=[`State`,`Saved state`,`Timing and callbacks`,`Browser and DOM`,`Accessibility`,`Forms`,`Async and reducers`,`Context`],N=(e,t)=>({group:e,Demo:t}),$i={useBoolean:N(`State`,xi),useObjectState:N(`State`,Si),useArray:N(`State`,Ci),useStateRef:N(`State`,wi),useResettableState:N(`State`,Li),usePrevious:N(`State`,Ri),useGlobalState:N(`State`,Di),useDerivedState:N(`State`,Ui),useStateMachine:N(`State`,Gi),useLocalStorage:N(`Saved state`,Oi),useSessionStorage:N(`Saved state`,li),usePersistedState:N(`Saved state`,fi),useURLState:N(`Saved state`,pi),useCookie:N(`Saved state`,Ii),useDebounce:N(`Timing and callbacks`,Ki),useThrottle:N(`Timing and callbacks`,Zi),useTimeout:N(`Timing and callbacks`,qi),useInterval:N(`Timing and callbacks`,Ji),useEventCallback:N(`Timing and callbacks`,Xi),useElement:N(`Browser and DOM`,Kr),useElementSize:N(`Browser and DOM`,mi),useWindowSize:N(`Browser and DOM`,hi),useEventListener:N(`Browser and DOM`,qr),useClickOutside:N(`Browser and DOM`,Jr),useKeyStroke:N(`Browser and DOM`,Yr),useScroll:N(`Browser and DOM`,Xr),useIntersectionObserver:N(`Browser and DOM`,gi),useMediaQuery:N(`Browser and DOM`,Zr),useClipboard:N(`Browser and DOM`,_i),useIdle:N(`Browser and DOM`,vi),useOnlineStatus:N(`Browser and DOM`,yi),usePageVisibility:N(`Browser and DOM`,bi),useReducedMotion:N(`Accessibility`,gr),useScrollLock:N(`Accessibility`,_r),useRestoreFocus:N(`Accessibility`,vr),useFocusTrap:N(`Accessibility`,yr),useInert:N(`Accessibility`,br),useAnnouncer:N(`Accessibility`,xr),useRovingTabIndex:N(`Accessibility`,Sr),useFocusVisible:N(`Accessibility`,Cr),useForm:N(`Forms`,wr),useField:N(`Forms`,Er),useFieldArray:N(`Forms`,Dr),useWatch:N(`Forms`,Or),useFormState:N(`Forms`,Ar),useValidation:N(`Forms`,Mr),useDirtyState:N(`Forms`,Nr),useAutoSave:N(`Forms`,Pr),useMultiStepForm:N(`Forms`,Lr),FormPathError:N(`Forms`,Rr),useAsync:N(`Async and reducers`,Vr),useAsyncReducer:N(`Async and reducers`,Ur),createReducerHook:N(`Async and reducers`,Gr),createStrictContext:N(`Context`,ni),createSelectableContext:N(`Context`,ci)},P=Object.keys($i),ea=P.filter(e=>e!==`FormPathError`).length,ta=e=>Object.hasOwn($i,e),na={forms:{from:`@koiwu/react-hooklink-ui/forms`,css:`@koiwu/react-hooklink-ui/forms.css`},table:{from:`@koiwu/react-hooklink-ui/table`,css:`@koiwu/react-hooklink-ui/table.css`},charts:{from:`@koiwu/react-hooklink-ui/charts`,css:`@koiwu/react-hooklink-ui/charts.css`},data:{from:`@koiwu/react-hooklink-data/react`}},ra=[`form, name`,`Form<T>, Path<T>`,"Bind the field to a `useForm` form. Leave both out to use it on its own, with `value` and `onChange`."],ia=[`label`,`ReactNode`,`The visible label. Required: every field has one, and it is tied to the control.`],aa=[`hint`,`ReactNode`,"Help text below the control, linked with `aria-describedby`."],oa=[`error`,`ReactNode`,`A message to show. When the field is bound to a form, its error shows here by itself.`],sa=[`classNames`,`Partial<Record<Part, string>>`,`A class for each named part, for Tailwind or your own CSS.`],F=[ra,ia,aa,oa],I={TextField:{group:`Form fields`,entry:`forms`,does:`a text input with label and error`,description:`TextField is an accessible React text, email, tel or url input with a label, hint and error tied to it, bound to useForm or used on its own.`,lead:`The everyday input. It draws a label, the input, a hint and an error message, and connects them so a screen reader reads all four.`,props:[...F,[`type`,`'text' | 'email' | 'tel' | 'url' | 'search' | 'password'`,"The input type. Default `text`. Use `PasswordField` for passwords and `NumberField` for numbers."],[`required`,`boolean`,"Marks the label with an asterisk and sets `aria-required`."],sa],notes:["Every other `<input>` attribute works: `autoComplete`, `inputMode`, `maxLength`, `placeholder`.","Bound to a form, it renders only itself when you type, so a big form stays fast. Your own `onChange` and `onBlur` still run, after the form's.","Set `autoComplete` for names, emails and addresses. It helps password managers and is required to meet WCAG 1.3.5 on such fields.",`The error appears under the field and is announced when it changes. Focus moves to the first invalid field after a failed submit.`],related:[`PasswordField`,`TextArea`,`Field`,`ErrorSummary`]},PasswordField:{group:`Form fields`,entry:`forms`,does:`a password input with a show button`,description:`PasswordField is an accessible React password input with a show or hide button, label, hint and error, bound to useForm or used on its own.`,lead:`A password input with a button that shows the characters, so people can check what they typed instead of typing twice.`,props:[...F,[`showLabel`,`string`,`The accessible name of the button. Default “Show password”; it switches to hide while the text is visible.`],[`autoComplete`,`string`,"`current-password` to sign in, `new-password` to choose one. Password managers rely on it."],sa],notes:['The show button is a real `<button type="button">`, so it is in the tab order and works with Enter and Space.',`Do not block paste. Password managers paste, and blocking it makes passwords weaker.`,"Put the rules in `hint` (“8 characters or more”) rather than only in the error, so nobody has to fail to learn them."],related:[`TextField`,`ErrorSummary`,`SubmitButton`]},TextArea:{group:`Form fields`,entry:`forms`,does:`a multi-line text input`,description:`TextArea is an accessible React multi-line text field with a label, hint and error, bound to useForm or used on its own. Every textarea attribute works.`,lead:`A multi-line text field with the same label, hint and error as the rest.`,props:[...F,[`rows`,`number`,`The visible height in lines.`],[`maxLength`,`number`,"A hard limit. Show the remaining count in `hint` if it matters."],sa],notes:[`The browser's drag handle in the corner still resizes it, if the stylesheet you use leaves it.`,'A live character counter is best as a polite `role="status"` line, not as part of the label, so it does not get re-read on every key.'],related:[`TextField`,`Field`]},SearchField:{group:`Form fields`,entry:`forms`,does:`a search input with a clear button`,description:`SearchField is an accessible React search input with a clear button that shows only when there is text. Escape clears it and Enter calls onSearch.`,lead:`A search box. The clear button appears only when there is something to clear, and Escape does the same.`,props:[...F,[`onSearch`,`(value: string) => void`,`Called when Enter is pressed. Not called on every keystroke.`],[`clearLabel`,`string`,`The accessible name of the clear button.`],sa],notes:['It is an `<input type="search">`, so mobile keyboards offer a Search key.',`The clear button puts focus back in the field, so a keyboard user can keep typing.`,"For filtering a table as the person types, bind `value` to state and pass it to the data table's search. The table already has its own search box."],related:[`TextField`,`Combobox`,`DataTable`]},DateField:{group:`Form fields`,entry:`forms`,does:`the browser's date and time pickers`,description:`DateField wraps the browser date, time, month and week pickers in an accessible React field. Its value is text such as 2026-12-17, never a Date.`,lead:`The browser's own picker, with the same label, hint and error as every other field.`,props:[...F,[`type`,`'date' | 'datetime-local' | 'time' | 'month' | 'week'`,"Which picker. Default `date`."],[`min, max`,`string`,"Limits, written as the value is: `2026-12-31`."],sa],notes:['The value is the text the browser gives (`"2026-12-17"`), not a `Date`. A calendar day has no time zone, and a `Date` does.',`Phones show their date wheel and desktop browsers their calendar, with the keyboard support each has. The stylesheet cannot restyle the part that opens the calendar.`,`Keep the date as text until you need to calculate with it, and convert in one place.`],related:[`TextField`,`ColumnFilter`]},NumberField:{group:`Form fields`,entry:`forms`,does:`a number input with stepping`,description:`NumberField is an accessible React number input with arrow-key stepping, min and max, and no mouse-wheel surprises. It keeps what is typed until you leave.`,lead:'A number typed as text, with steppers on the arrow keys. It does not use `type="number"`, and that is deliberate.',props:[ra,ia,aa,oa,[`value`,`number | null`,"The value when not bound. `null` is empty."],[`onValueChange`,`(value: number | undefined) => void`,"Called with the number, or `undefined` when the field is empty."],[`min, max, step`,`number`,`Limits and step. Arrow Up and Down step; Page Up and Down step ten at a time.`],[`decimalSeparator`,`'.' | ','`,`Which character the person types for decimals.`]],notes:['Browsers disagree about what `type="number"` accepts and reports while the text is half-typed, and the mouse wheel can change its value by accident. This field uses `role="spinbutton"` and an ordinary text input instead.',"Only characters that can make a number are accepted. The value is pulled into `min` and `max` when the field is left, not while typing.","For money use `CurrencyField`: floating-point numbers lose cents."],related:[`CurrencyField`,`Slider`,`TextField`]},CurrencyField:{group:`Form fields`,entry:`forms`,does:`a money input held as a decimal string`,description:`CurrencyField is an accessible React money input. It shows the currency symbol on the right side and holds the amount as a decimal string, never a float.`,lead:'An amount of money. It is held as text such as `"12.50"`, so no cent is lost to rounding.',props:[ra,ia,aa,oa,[`currency`,`string`,"An ISO code such as `EUR` or `JPY`. Sets the symbol and the decimal places."],[`locale`,`string`,"Where the symbol goes and how it looks, for example `fr-FR`."],[`digits`,`number`,`Override the decimal places.`],[`allowNegative`,`boolean`,`Accept a minus sign. Default off.`],[`decimalSeparator`,`'.' | ','`,`Which character the person types.`],[`value, onValueChange`,`string, (value: string) => void`,`The amount when not bound.`]],notes:[`Send the string to your server as it is, or read it with a decimal library. Do not turn it into a number first.`,"The decimal places are written in when the field is left: `12.5` becomes `12.50`. Yen has none.",`Only digits and the separator can be typed, so the value is always one that can be parsed.`],related:[`NumberField`,`TextField`]},Select:{group:`Form fields`,entry:`forms`,does:`a native select with label and error`,description:`Select is an accessible React native select with a label, hint, error and placeholder, bound to useForm or used on its own, from a list of options.`,lead:"The browser's own `<select>`, which is the best dropdown for short lists on every device.",props:[...F,[`options`,`{ value: string; label: ReactNode; disabled?: boolean }[]`,`The choices.`],[`placeholder`,`string`,`A first, empty option such as “Choose a plan”.`],sa],notes:[`A native select opens the platform's own list, with full keyboard and screen reader support and a good phone picker. Prefer it for up to about fifteen options.`,"For a long list the person searches, use `Combobox`.","With a `placeholder` and `required`, the empty option fails validation until something is chosen."],related:[`Combobox`,`RadioGroup`,`StateSwitch`]},Combobox:{group:`Form fields`,entry:`forms`,does:`a searchable list input`,description:`Combobox is an accessible React input with a list that narrows as you type, following the ARIA combobox pattern, with results announced to screen readers.`,lead:`A text input with a list of options that narrows as the person types. For long lists, where a select is tiresome.`,props:[...F,[`options`,`{ value: string; label: string; disabled?: boolean }[]`,"The choices. The form value is the chosen option's `value`."],[`allowCustom`,`boolean`,`Keep text that is not in the list, instead of going back to the chosen option.`],[`limit`,`number`,`Show at most this many matches.`],[`filter`,`false | (option, text) => boolean`,"Your own matching, or `false` when you filter on the server."],[`onInputChange`,`(text: string) => void`,`Called as the person types, to fetch options.`],[`emptyLabel, resultsLabel`,`string, (count: number) => string`,`The announced texts. Translate them.`]],notes:[`Down and Up open the list and move through it, skipping disabled options. Enter chooses without submitting the form. Escape closes.`,`The number of results is announced through a polite live region, and so is “No results”.`,"When the field is left, text equal to an option's label counts as choosing it. Other text goes back to the chosen option, unless `allowCustom` is set."],related:[`Select`,`SearchField`]},Slider:{group:`Form fields`,entry:`forms`,does:`a range slider with a visible value`,description:`Slider is an accessible React range input with a label, a formatted value readout, min, max and step, bound to useForm or used on its own.`,lead:`A range input with the current value shown beside it. Use it where a rough value is fine, not where an exact number must be typed.`,props:[...F,[`min, max, step`,`number`,`The range and step.`],[`value, onValueChange`,`number, (value: number) => void`,`The value when not bound.`],[`formatValue`,`(value: number) => string`,"How the readout looks, for example `${value}%`."],[`showValue`,`boolean`,`Hide the readout.`]],notes:['It is a native `<input type="range">`: arrow keys, Home, End and Page Up and Down work, and touch dragging is the browser\'s.',"`formatValue` sets `aria-valuetext` too, so a screen reader says “40 percent” rather than “40”.","If people need an exact number, pair it with a `NumberField`."],related:[`NumberField`,`ProgressBar`]},FileDrop:{group:`Form fields`,entry:`forms`,does:`a file picker with drag and drop`,description:`FileDrop is an accessible React file input with drag and drop, accept, size and count limits, a file list with remove buttons and clear messages.`,lead:`A file picker that also takes drops. It checks type, size and count, and tells the person what was refused and why.`,props:[...F,[`files, onFilesChange`,`File[], (files: File[]) => void`,`The chosen files when not bound.`],[`accept`,`string`,"Types, as for `<input accept>`: `image/*,.pdf`."],[`multiple`,`boolean`,`Allow more than one file.`],[`maxSize, maxFiles`,`number`,`Limits, in bytes and in files.`],[`onReject`,`(rejections: FileRejection[]) => void`,"Called with the files that were refused and the reason: `type`, `size` or `count`."],[`formatReject`,`(rejections, limits) => string`,`The message shown. Replace it to translate.`]],notes:[`There is always a real button, so the picker works with a keyboard and a screen reader. Dropping is an extra, never the only way.`,"Nothing is uploaded. You get `File` objects: read them, or send them wherever you like.","`accept`, `maxSize` and `maxFiles` are checked for dropped files as well as chosen ones, and each refusal is reported through `onReject`.","The data engine takes `File[]` directly: pass the chosen files to `useDataSource`."],related:[`useDataSource`,`DataTable`,`ProgressBar`]},Checkbox:{group:`Choices`,entry:`forms`,does:`a checkbox for one yes or no`,description:`Checkbox is an accessible React checkbox with a label, hint and error, with an indeterminate state, bound to useForm or used on its own.`,lead:"One yes or no. For several choices from a list, use `CheckboxGroup`.",props:[...F,[`indeterminate`,`boolean`,`The “some selected” state, set on the element for you.`],[`checked, defaultChecked`,`boolean`,`The value when not bound.`],sa],notes:[`The label sits beside the box and both are clickable. The box is at least 24 pixels square.`,"A terms box is the classic case: set `required` in the form's rules, and the error reads “Accept the terms to continue”.","Use a `Switch` for something that takes effect at once."],related:[`CheckboxGroup`,`Switch`]},Switch:{group:`Choices`,entry:`forms`,does:`an on and off switch`,description:`Switch is an accessible React on and off switch built on a checkbox with role switch, with a label and hint, bound to useForm or used alone.`,lead:`An on and off setting that applies as soon as it is flipped. For a choice that is confirmed with a button, use a checkbox.`,props:[...F,[`checked, defaultChecked`,`boolean`,`The value when not bound.`],sa],notes:['It is `<input type="checkbox" role="switch">`, so it works with a keyboard (Space) and screen readers say “switch, on”.',`The label should name the setting, not the action: “Dark mode”, not “Turn on dark mode”.`,"For more than two states (Off, Auto, On) use `StateSwitch`."],related:[`StateSwitch`,`Checkbox`]},RadioGroup:{group:`Choices`,entry:`forms`,does:`a group of radio buttons`,description:`RadioGroup is an accessible React group of radio buttons in a fieldset with a legend, hint and error, bound to useForm or used on its own.`,lead:`One choice from a short list, with every option visible.`,props:[ra,ia,aa,oa,[`options`,`{ value: string; label: ReactNode; disabled?: boolean }[]`,`The choices.`],[`value, defaultValue, onValueChange`,`string`,`The value when not bound.`],sa],notes:["It is a `<fieldset>` with the label as its `<legend>`, so a screen reader announces the question with each option.",`Tab enters the group at the chosen option, and the arrow keys move between options. This is the browser's behaviour, not a script.`,"Up to about five options. For more, use a `Select`."],related:[`Select`,`StateSwitch`,`CheckboxGroup`]},StateSwitch:{group:`Choices`,entry:`forms`,does:`a switch with more than two states`,description:`StateSwitch is an accessible React switch for two to seven states, such as Off, Auto and On, built from radio buttons with a sliding thumb.`,lead:`A switch with more than two states, such as Off, Auto and On.`,props:[ra,ia,aa,oa,[`options`,`{ value: string; label: ReactNode }[]`,"Two to seven states. Fewer or more throws a `RangeError`."],[`value, onValueChange`,`string`,`The value when not bound.`]],notes:["The `switch` role has only on and off, so this is a labelled group of radio buttons drawn as a track. Arrow keys move between states and Tab leaves the group in one step.","The thumb is placed by CSS from `data-count` and `data-index`: no inline style and no measuring. With reduced motion it jumps instead of sliding."],related:[`Switch`,`RadioGroup`]},CheckboxGroup:{group:`Choices`,entry:`forms`,does:`several checkboxes with one value`,description:`CheckboxGroup is an accessible React group of checkboxes in a fieldset, with one array value, a legend, hint and error, bound to useForm or alone.`,lead:`Several choices from a list, held together as one array of values.`,props:[ra,ia,aa,oa,[`options`,`{ value: string; label: ReactNode; disabled?: boolean }[]`,`The choices.`],[`value, defaultValue, onValueChange`,`string[]`,`The chosen values when not bound.`],sa],notes:["A `<fieldset>` and `<legend>`, like `RadioGroup`, so the question is announced with each option.",`The form value is an array of the chosen option values. An empty array means none.`,`Validate “at least one” in the form's rules and the error is tied to the whole group.`],related:[`Checkbox`,`RadioGroup`]},Field:{group:`Form parts`,entry:`forms`,does:`label, hint and error around any control`,description:`Field is the accessible React wrapper under every Hooklink form component. It wires a label, hint and error to any control you draw, with correct ids.`,lead:`The part under every other component. Use it to give a control you drew yourself the same label, hint and error wiring.`,props:[ia,aa,oa,[`children`,`(control: Control) => ReactNode`,"A function that receives `id`, `aria-describedby`, `aria-invalid` and the flags, and returns your control."],[`kind`,`'control' | 'radiogroup' | 'group'`,"`control` for one input; the other two make a fieldset with a legend."],[`inline`,`boolean`,`Put the label beside the control, as for a checkbox.`],[`required, disabled, readOnly`,`boolean`,`Passed on to the control.`],sa],notes:["Spread what you receive onto your control: `<input {...control} />`. That one line connects the label, the hint and the error.","Everything is plain markup with `data-hl-part` attributes, so you can style any part from your own CSS."],related:[`TextField`,`ErrorSummary`]},SubmitButton:{group:`Form parts`,entry:`forms`,does:`a submit button that knows the form`,description:`SubmitButton is an accessible React submit button for a Hooklink form. It stays focusable while submitting, so a screen reader is not left with nothing.`,lead:`A submit button that reads the form: it marks itself busy while the form submits, and ignores presses until it is done.`,props:[[`form`,`Form<T>`,`The form to submit.`],[`children`,`ReactNode`,`The label. Change it while submitting: “Saving…”.`],[`onClick, disabled`,``,"As on a `<button>`."]],notes:["It sets `aria-busy` while the form is submitting and ignores presses, but stays focusable: a `disabled` button would drop the focus the person had.","Put it inside the `<form {...form.formProps}>` element so Enter in a field submits too."],related:[`ErrorSummary`,`TextField`]},ErrorSummary:{group:`Form parts`,entry:`forms`,does:`a list of everything wrong with a form`,description:`ErrorSummary is an accessible React list of a form's errors with links to each invalid field, announced and focused after a failed submit.`,lead:`A list of what is wrong, at the top of the form, with a link to each field.`,props:[[`form`,`Form<T>`,`The form to read.`],[`title`,`ReactNode`,`The heading, for example “Fix these to continue”.`],[`labels`,`Record<string, string>`,`Names to show instead of the field path.`],[`headingLevel`,`2 | 3 | 4 | 5 | 6`,`Match the page's outline.`],sa],notes:[`Each message is a link to its field, which helps long forms and people using magnification.`,`It lists nothing until there is something wrong. After a failed submit the form also moves focus to the first invalid field.`,`A form-level error (one that belongs to no field, such as “The server is not reachable”) is shown here too.`,`It does not replace the message under each field. Show both.`],related:[`SubmitButton`,`TextField`,`Field`]},ProgressBar:{group:`Feedback and navigation`,entry:`forms`,does:`a labelled progress bar`,description:`ProgressBar is an accessible React progress bar with a name, a value and a formatted readout, or an indeterminate state when the amount is unknown.`,lead:`Shows how far something has got, with a name so it is not just a moving bar.`,props:[[`label`,`ReactNode`,`What is progressing: “Uploading report.pdf”.`],[`value, max`,`number`,"Omit `value` for an indeterminate bar."],[`formatValue`,`(value: number, max: number) => string`,`The readout. Default a percentage.`],[`showValue`,`boolean`,`Hide the readout.`],sa],notes:["It is a native `<progress>` with a visible `<label>`, so its name and value are exposed by the browser. Leave out `value` and it is indeterminate.","Screen readers do not announce every change of a progress bar. For a long task, also announce milestones through `useAnnouncer`.",`With reduced motion, the indeterminate bar shows stripes instead of sliding.`],related:[`Skeleton`,`FileDrop`]},Skeleton:{group:`Feedback and navigation`,entry:`forms`,does:`a loading placeholder`,description:`Skeleton is an accessible React loading placeholder in text, rectangle and circle shapes that tells assistive technology what is loading.`,lead:`A grey shape that holds the place of content while it loads, so the page does not jump.`,props:[[`shape`,`'text' | 'rect' | 'circle'`,"The form. Default `text`."],[`lines`,`number`,`How many lines of text.`],[`label`,`string`,'What is loading: “Loading profile”. With a label the skeleton is a `role="status"` that says so; the blocks themselves are hidden from assistive technology.'],sa],notes:[`The blocks are hidden from assistive technology and the one label is read, so a screen reader does not read twelve empty boxes.`,`The pulse stops under reduced motion.`,`Make the skeleton the size of the content that replaces it, or it will cause the layout shift it is meant to prevent.`],related:[`ProgressBar`]},Pagination:{group:`Feedback and navigation`,entry:`forms`,does:`page links with a gap`,description:`Pagination is an accessible React page navigation with previous and next, page numbers that collapse with gaps, and the current page marked.`,lead:`Links to pages, which collapse with a gap when there are many.`,props:[[`page`,`number`,`The current page, from 1.`],[`pageCount`,`number`,`How many pages. One page or fewer draws nothing.`],[`onPageChange`,`(page: number) => void`,"For buttons. For real links, use `href`."],[`href`,`(page: number) => string`,`Make each page a link, for pages that have their own address.`],[`siblings, boundaries`,`number`,`How many pages show around the current one and at each end.`],[`label, pageLabel`,`string, (page: number) => string`,`The navigation's name and each link's name.`]],notes:['It is a `<nav>`. The current page has `aria-current="page"`. Previous on the first page and Next on the last use `aria-disabled` and stay focusable, so focus is not lost.',"Give it `href` when each page is a place a person might share or reload. Use `onPageChange` for in-page paging, as the table does."],related:[`DataTable`,`Steps`]},Steps:{group:`Feedback and navigation`,entry:`forms`,does:`a list of steps with the current one marked`,description:`Steps is an accessible React step indicator for multi-step forms: an ordered list with the current step marked, done steps checked and optional clicks.`,lead:`Shows where someone is in a process of several steps.`,props:[[`steps`,`{ label: ReactNode; description?: ReactNode }[]`,`The steps, in order.`],[`current`,`number`,`The index of the current step, from 0.`],[`onStepChange`,`(index: number) => void`,`Makes finished steps clickable, so people can go back.`],[`orientation`,`'horizontal' | 'vertical'`,`Default horizontal.`],[`label, completedLabel`,`string`,`The list's name, and the text read for a finished step.`]],notes:['A `<nav>` with an ordered list: `aria-current="step"` marks the current item, and a completed step says “completed” after its name, so state is never colour alone.',"With `onStepChange`, completed steps are buttons that go back. Going forward is for your `useMultiStepForm` to allow or refuse.","Pair it with the `useMultiStepForm` hook, which holds the step and checks each one before moving on."],related:[`useMultiStepForm`,`Pagination`,`ProgressBar`]},Tooltip:{group:`Feedback and navigation`,entry:`forms`,does:`a tooltip that opens on hover and focus`,description:`Tooltip is an accessible React tooltip that opens on hover and keyboard focus, closes with Escape, stays reachable and is linked to its trigger.`,lead:`A short hint on a control. It opens on hover and on focus, and Escape closes it.`,props:[[`content`,`ReactNode`,`The text. Keep it short and never put anything essential or interactive in it.`],[`children`,`(trigger) => ReactNode`,`A function that receives props to spread on your trigger element.`],[`placement`,`'top' | 'bottom' | 'start' | 'end'`,`Where it appears.`],[`delay`,`number`,`Milliseconds before it opens on hover.`],[`open, onOpenChange`,`boolean, (open: boolean) => void`,`Control it yourself.`]],notes:["Spread the trigger props on the element: `<button {...trigger}>`. They add `aria-describedby` and the hover and focus handlers.",`It stays open while the pointer is over it (WCAG 1.4.13), and Escape dismisses it without moving focus.`,`A tooltip is for supplementary text. A control's name must not live only in a tooltip, and touch users cannot hover.`],related:[`Field`,`ProgressBar`]},DataTable:{group:`Table`,entry:`table`,does:`a table for files of any size`,description:`DataTable shows CSV, JSON and NDJSON files of any size in React with sorting, filters, search, pinned columns, editing with undo, and export, in a worker.`,lead:"A plain `<table>` for a file of any size. Sorting, filtering, search and editing happen in a worker, so the page stays responsive on a 100 MB file.",props:[[`data`,`UseDataSource`,"From `useDataSource`. The table reads rows from it as they are needed."],[`label`,`string`,`The table's accessible name. Required.`],[`mode`,`'pages' | 'scroll'`,`Pages with a pager (default), or one long scroll that draws only the rows in view.`],[`columns`,`Record<string, ColumnConfig>`,"Per column: `header`, `width`, `align`, `render`, `editable`, `validate`, `sortable`, `filterable`, `hidden`, `pinned`."],[`state, initialState`,`UseDataViewState, options`,`Share the view with other parts, or set the first page size, sort, filters and search.`],[`editable, selectable`,`boolean`,`Edit cells, with undo and redo; pick rows.`],[`toolbar`,`boolean | { search, filters, columns, export }`,`Which tools to show.`],[`columnState, onColumnStateChange`,`ColumnState`,`Control which columns are hidden, pinned and how wide.`],[`pageSizes, rowHeight, exportName, labels`,``,`Page sizes, row height for scroll mode, the export file name, and every text to translate.`]],notes:[`Click a header to sort and shift-click to add a second sort. Each header has a sort state that is announced.`,"`render` receives the cell's text and the row. Nothing is reformatted for you: a number in the file is the same text on screen, so you decide how money or dates look.",`Edits are kept by the engine as patches, not written to the file. Undo and redo are in the toolbar and on Ctrl or Command with Z (add Shift for redo).`,`Scroll mode draws only the rows in view. Above about 250,000 rows the scroll bar is mapped to the rows in proportion, because browsers cap how tall a scroll area can be.`,"`editable` turns it into a grid with one tab stop: arrow keys move between cells, Enter or F2 edits, Escape cancels, Home and End jump along a row. A table that is not editable is read with the usual table commands.",`One polite message is announced half a second after changes stop: “Sorted by amount, ascending. 1,240,000 rows”.`],related:[`useDataSource`,`DataFilters`,`Pagination`,`useDataViewState`]},DataFilters:{group:`Table`,entry:`table`,does:`a filter panel for a table`,description:`DataFilters is a React panel of per-column filters that shares one view state with DataTable and the charts, so you can place it anywhere on the page.`,lead:`The table's filter controls as a separate part, so you can place them in a sidebar or above a chart.`,props:[[`data`,`UseDataSource`,`Where the columns come from.`],[`state`,`UseDataViewState`,"The shared view state, from `useDataViewState`."],[`columns`,`string[]`,`Which columns to offer. Default all.`],[`label`,`string`,`The group's legend.`],[`labels`,`Partial<TableLabels>`,`Texts to translate.`],sa],notes:["It reads and writes `state.filters`, so the table, the charts and anything else that takes the same `state` narrow together.","Operators follow the column's type: a number is “at least” or “between”, a boolean is “is true”, and so on. Set the types in `useDataSource` so they fit.","It is a `<fieldset>` with a `<legend>`, and every operator and value has its own label."],related:[`DataTable`,`ColumnFilter`,`useDataViewState`]},ColumnFilter:{group:`Table`,entry:`table`,does:`one column's filter control`,description:`ColumnFilter is the single-column filter control used inside DataTable headers and DataFilters: an operator and a value chosen by the column's type.`,lead:"The control for one column's filter. `DataTable` and `DataFilters` are built from it.",props:[[`column`,`Column`,"The column, from `data.snapshot.columns`. Its type decides the operators."],[`filter`,`Filter | undefined`,`The current filter on that column.`],[`onChange`,`(filter: Omit<Filter, 'column'> | null) => void`,"Called with the new filter, or `null` to clear."],[`header`,`string`,`The name shown in the labels.`],[`labels, classNames`,``,`Texts and classes.`]],notes:[`Use it to build your own filter UI: a row of selects, a drawer, a saved-filters menu.`,"Passing `null` to `onChange` clears the filter. With `state.setColumnFilter(column, filter)` it is one line to wire up."],related:[`DataFilters`,`DataTable`]},BarChart:{group:`Charts`,entry:`charts`,does:`bars grouped from a file`,description:`BarChart draws bars in SVG from a file of any size, grouped by a column and totalled in a worker, with a table view and keyboard access to every bar.`,lead:`Group a column and measure another: total, average, count, smallest or largest. The engine does the sums, so a million rows draw as fast as a hundred.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`label`,`string`,`The chart's name and heading. Required.`],[`groupBy`,`string`,`The column to group on.`],[`measures`,`{ column; fn; label? }[]`,"`fn` is `count`, `sum`, `mean`, `min` or `max`. Default is a count."],[`stacked`,`boolean`,`Stack several measures instead of placing them side by side.`],[`limit, sort`,`number, 'value' | 'key' | 'none'`,`How many bars, and the order.`],[`state`,`UseDataViewState`,`Share a view with other charts and the table.`],[`height`,`number`,`In pixels.`]],notes:["With a `state`, the chart shows rows that match that view, and choosing a bar (click, or Enter on the focused bar; Shift or Ctrl adds more) adds a filter to it, so everything else narrows.",`Every chart has a “View as table” button that swaps the drawing for a real table of the same numbers.`,`Bars can be reached with Tab and arrow keys, and each says its name and value. Colour is never the only way to tell series apart.`],related:[`DonutChart`,`Histogram`,`useDataGroups`]},DonutChart:{group:`Charts`,entry:`charts`,does:`a donut of shares`,description:`DonutChart draws a donut of how a column's values share a total, computed in a worker, with an Other slice, a table view and keyboard selection.`,lead:`How a whole divides: rows by status, revenue by channel.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`label`,`string`,`The chart's name. Required.`],[`groupBy`,`string`,`The column to divide by.`],[`measure`,`{ column; fn: 'count' | 'sum'; label? }`,`What to add up. Default a count of rows.`],[`slices`,`number`,`How many slices before the rest fold into “Other”.`],[`state`,`UseDataViewState`,`Share a view.`]],notes:[`A donut is best for up to five slices. Past the limit the rest fold into “Other”, which keeps small slices from becoming unreadable.`,"The centre shows the total. Choosing a slice (click, or Enter on the focused one; Shift or Ctrl adds more) filters a shared `state`."],related:[`BarChart`,`StatCard`]},LineChart:{group:`Charts`,entry:`charts`,does:`a line over time`,description:`LineChart draws a line of a column over a date or number axis from a file of any size, in time buckets computed by a worker, with range selection.`,lead:`A measure over time. Rows are grouped into buckets, so the chart never draws more points than it has pixels.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`label`,`string`,`The chart's name. Required.`],[`x`,`string`,`The date or number column for the axis.`],[`y`,`string | string[]`,`The column or columns to plot, up to eight series. They share one scale, so use columns that do.`],[`buckets`,`number`,`How many points. More is finer.`],[`area`,`boolean`,"Fill under the line. `AreaChart` is the same with this on."],[`state`,`UseDataViewState`,`Choosing a range filters the shared view.`]],notes:[`Choose a range by clicking its two ends, or by typing them in the From and To fields beneath the chart. The range becomes a filter on the shared view. There is no zoom by drag.`,`Two lines on one axis only work if they are the same kind of number. For different scales use two charts.`,"The x column must be typed `date` or a number type: say so in the options of `useDataSource`."],related:[`AreaChart`,`Sparkline`,`CandlestickChart`]},AreaChart:{group:`Charts`,entry:`charts`,does:`a filled line over time`,description:`AreaChart is LineChart with the area under the line filled: a measure over time from a file of any size, bucketed in a worker, with range selection.`,lead:"The same as `LineChart` with the area filled, which suits totals and volumes.",props:[[`data, label, x, y`,``,"As for `LineChart`."],[`buckets`,`number`,`How many points.`],[`state`,`UseDataViewState`,`Share a view.`]],notes:[`Use an area when the amount under the line means something (items sold, load), and a line when only the shape matters.`],related:[`LineChart`,`Sparkline`]},Histogram:{group:`Charts`,entry:`charts`,does:`a distribution of one column`,description:`Histogram draws how values of a number column are spread, counting a file of any size into bins in a worker, with a range selection and a table view.`,lead:`How values spread: many small orders and a few large ones, or an even spread.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`label`,`string`,`The chart's name. Required.`],[`column`,`string`,`A number column.`],[`bins`,`number`,`How many bars. Default is chosen for you.`],[`state`,`UseDataViewState`,`Drag a range to filter the shared view.`]],notes:[`Missing and invalid values are counted and reported beneath the chart, not silently dropped.`,`Choose a bin, or a range of values, to filter everything else to it.`],related:[`ScatterChart`,`BarChart`,`useChartData`]},ScatterChart:{group:`Charts`,entry:`charts`,does:`a scatter of two columns`,description:`ScatterChart plots two number columns against each other from a file of any size, sampling when there are many points and saying so, with keyboard access.`,lead:`Two columns plotted against each other, to see whether they move together.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`label`,`string`,`The chart's name. Required.`],[`x, y`,`string`,`Two number columns.`],[`limit`,`number`,`The most points to draw. Larger files are sampled, and the chart says so.`],[`state`,`UseDataViewState`,`Share a view.`]],notes:[`The sample is stated beneath the chart (“3,000 of 500,000 points”), so nobody reads a sample as the whole.`,`Points can be reached from the keyboard, and the table view lists them.`],related:[`Histogram`,`LineChart`]},CandlestickChart:{group:`Charts`,entry:`charts`,does:`candles for prices over time`,description:`CandlestickChart draws open, high, low, close and volume candles per day, week or month from a time-ordered file, in the time zone you name.`,lead:`Open, high, low, close and volume, one candle for each day, week or month.`,props:[[`data`,`UseDataSource`,`A source of rows in time order.`],[`label`,`string`,`The chart's name. Required.`],[`time, open, high, low, close`,`string`,"The columns. `time` must be typed `date`."],[`volume`,`string`,`An optional column drawn as bars beneath.`],[`bucket`,`'minute' | 'hour' | 'day' | 'week' | 'month' | 'year'`,`One candle per period. Weeks start on Monday.`],[`timeZone`,`string`,"Where a day begins, for example `America/New_York`."]],notes:[`A candle's open is the earliest row's open and its close the latest row's close in the period, so rows must be in time order.`,`A falling candle is hollow, so up and down differ by shape as well as colour.`],related:[`LineChart`,`useChartData`]},Sparkline:{group:`Charts`,entry:`charts`,does:`a tiny line for a card or a cell`,description:`Sparkline is a tiny React line chart that fits in a card or a table cell, drawn from a file of any size by a worker, with an accessible name and summary.`,lead:`A one-line chart with no axes, small enough for a card, a list item or a table cell.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`x, y`,`string`,`The columns.`],[`label`,`string`,`The accessible name. Required, since there is no heading.`],[`width, height`,`number`,`In pixels.`],[`state`,`UseDataViewState`,`Narrow it, for example to one category.`]],notes:["Give each sparkline its own `useDataViewState` with a filter to draw one line per category.",`It has no visible text, so its label says what it shows and its range: “Books revenue over time”.`],related:[`StatCard`,`LineChart`]},StatCard:{group:`Charts`,entry:`charts`,does:`a headline number from a file`,description:`StatCard shows one headline number from a file of any size, a sum, mean, count, minimum or maximum, with an optional trend line, computed in a worker.`,lead:`One number that matters, with an optional trend beneath it.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`column`,`string`,`The column to summarise.`],[`fn`,`'sum' | 'mean' | 'count' | 'min' | 'max'`,"How. Default `sum`."],[`title, unit`,`string`,`The heading and a unit shown after the number.`],[`trend`,`{ x: string }`,`A date column. Draws a sparkline of the column over it.`],[`state`,`UseDataViewState`,`Follow a shared view.`]],notes:["`mean` is shown exactly as the engine computes it, with as many decimals as the data gives. For a rounded average, read it with `useDataSummary` and format it yourself.","The number is computed from the matching rows, so with a shared `state` it changes as filters change.",`Missing values are not drawn as zeroes. A note says how many rows had no value.`],related:[`Sparkline`,`useDataSummary`]},useDataSource:{group:`Data hooks`,entry:`data`,does:`open files in a worker`,description:`useDataSource opens CSV, TSV, NDJSON and JSON files in a Web Worker and returns a source and a live snapshot with progress, columns, types and issues.`,lead:"The hook everything else starts from. Give it `File` objects and it reads them in a worker, so the page stays responsive on a file of 100 MB or more.",props:[[`files`,`File[] | null | undefined`,"The files. `null` means none yet."],[`options.columns`,`Record<string, ColumnType | ColumnSpec>`,"Types you know: `integer`, `number`, `decimal` (with `scale`), `boolean`, `date`, `text`."],[`options.idColumn`,`string`,`A column that identifies rows, so selections and edits survive sorting.`],[`options.header, delimiter, format`,``,`Override what is detected.`],[`options.memoryBudget`,`number`,`How much memory the engine may use. A promise about the engine, not the page.`],[`returns`,`UseDataSource`,"`{ source, snapshot, switching }`. `snapshot` has `status`, `progress`, `rowCount`, `columns`, `files`, `issues`, `memory`, `revision`."]],notes:["Every column starts as `text`. The engine looks at the first rows and puts a `suggestion` on a column, but never applies it: you decide, so a column of zip codes is not quietly turned into numbers.",`The snapshot changes while the file is read, so you can show progress and the first rows at once.`,"Pass `null` or an empty list and nothing starts. Pass new files and the old source is disposed, with the new one reported as `switching`.",`The file never leaves the browser: nothing is uploaded.`],related:[`DataTable`,`useDataView`,`FileDrop`]},useDataViewState:{group:`Data hooks`,entry:`data`,does:`sort, filters, search and page state`,description:`useDataViewState holds the sort, filters, search, page and selection for a data view, to share between a DataTable, charts and your own controls.`,lead:`The state of a view: what is sorted, filtered and searched, which page, and which rows are picked. Pass it to every part that should agree.`,props:[[`options`,`{ pageSize?, sort?, filters?, search? }`,`The starting state.`],[`query`,`Query`,`The current sort, filters and search, ready to pass to the engine.`],[`page, setPage, pageSize, setPageSize`,``,`Paging.`],[`sort, setSort, toggleSort`,``,"Sorting; `toggleSort(column, { additive })` for header clicks."],[`filters, setFilters, setColumnFilter`,``,`Filters.`],[`search, setSearch, reset`,``,`Search, and a reset of everything.`],[`selection, toggleSelected, selectAll, clearSelection`,``,`Picking rows, including “all matching”.`]],notes:["It is plain state with no data in it. Charts, the table and `DataFilters` read `state.query` and write filters, so one hook lets them all narrow together.","`selection.all` means every row that matches is selected, even those never loaded: the engine counts them."],related:[`DataTable`,`DataFilters`,`useSavedView`]},useDataView:{group:`Data hooks`,entry:`data`,does:`a window of rows from a query`,description:`useDataView reads a window of rows from a data source for a query, sorted, filtered and searched in a worker, for building your own list or table.`,lead:`Rows on demand. Ask for a window (offset and limit) and a query, and get those rows and the total.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`query`,`Query`,"`{ sort, filters, search }`. Keep it stable (memoise it) or the hook will ask again."],[`page`,`{ offset, limit, columns? }`,`Which rows, and optionally only some columns.`],[`returns`,`UseDataView`,"`rows`, `total`, `columns`, `loading`, `stale`, `partial`, `error`."]],notes:["Each row is `{ id, row, cells }`: `cells` is text, in the order of `columns`. Nothing is rounded or reformatted.","`loading` and `stale` tell you a new answer is on its way, so you can dim the old rows instead of flashing empty.","`partial` is true while the file is still being read: the rows come from its beginning only."],related:[`DataTable`,`useDataViewState`,`useDataSource`]},useDataSummary:{group:`Data hooks`,entry:`data`,does:`statistics for one column`,description:`useDataSummary returns count, missing, invalid, minimum, maximum, mean, sum and distinct values for one column of a data source, for any query, in a worker.`,lead:`The numbers for one column: how many values, how many are missing, the smallest, the largest, the mean and the sum.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`column`,`string | null`,"Which column. `null` waits."],[`query`,`Query`,`Only these rows. Default all.`],[`options.unique`,`boolean`,`Also count distinct values. It costs more.`],[`returns`,`UseDataSummary`,"`stats`, `loading`, `stale`, `error`."]],notes:[`Sums are exact for integers and decimals, and compensated for floating-point numbers.`,'Values come back as text (`"1090236.91"`), so large and precise numbers are not damaged on the way.',"For several columns at once use `useDataSummaries`: one pass over the file instead of many."],related:[`useDataSummaries`,`StatCard`]},useDataSummaries:{group:`Data hooks`,entry:`data`,does:`statistics for several columns`,description:`useDataSummaries returns statistics for up to 100 columns of a data source in one pass: count, missing, minimum, maximum, mean, sum and distinct values.`,lead:`Statistics for many columns at once, from a single pass over the file.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`columns`,`string[]`,`Up to 100 columns. Default the first 100.`],[`query`,`Query`,`Only these rows.`],[`options.unique`,`boolean`,`Count distinct values too.`],[`returns`,`{ stats, loading, stale, error }`,"`stats` is a record from column key to its numbers."]],notes:[`Use it for a profile of a file: show a row of numbers for each column the moment a file opens.`,"Narrowing the `query` recomputes the numbers for just those rows."],related:[`useDataSummary`,`useDataGroups`]},useDataGroups:{group:`Data hooks`,entry:`data`,does:`group by and measure`,description:`useDataGroups groups a data source by a column and measures others with count, sum, mean, minimum and maximum, in a worker, for any query.`,lead:`A group-by: one result per distinct value of a column, with totals of other columns.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`spec`,`{ groupBy, measures?, limit? }`,"`measures` are `{ column, fn }` with `fn` of `count`, `sum`, `mean`, `min` or `max`. Memoise the object."],[`query`,`Query`,`Only these rows.`],[`returns`,`{ groups, truncated, loading, stale, error }`,"Each group has `key`, `count` and `values`, in the order of `measures`."]],notes:["`BarChart` and `DonutChart` are built on this. Use it directly for a leaderboard, a pivot or a list of top customers.","`truncated` says there were more groups than `limit`."],related:[`BarChart`,`useDataSummaries`]},useChartData:{group:`Data hooks`,entry:`data`,does:`numbers for one chart`,description:`useChartData returns the data for a series, histogram, scatter or candlestick chart from a data source, computed in a worker, for drawing with your own library.`,lead:`The numbers behind a chart, without drawing one. Feed them to any chart library.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`spec`,`ChartSpec | null`,"One of `{ kind: 'series', x, y, buckets }`, `{ kind: 'histogram', column, bins }`, `{ kind: 'scatter', x, y, limit }` or `{ kind: 'ohlc', time, open, high, low, close, volume?, bucket, timeZone }`. Memoise it."],[`query`,`Query`,`Only these rows.`],[`returns`,`{ chart, loading, stale, error }`,"`chart` has a `kind` and the numbers for it."]],notes:[`The chart components of the UI package are built on this hook, so what they draw is exactly what you get.`,"A series has `points` (`x`, `y`, `bucket`) and the `buckets` with their ranges."],related:[`useChartDataSet`,`LineChart`,`Histogram`]},useChartDataSet:{group:`Data hooks`,entry:`data`,does:`numbers for several charts at once`,description:`useChartDataSet returns the data for several chart specs from one data source in a single pass, for dashboards with many charts on one file.`,lead:"Like `useChartData`, but for a list of charts, read together in one pass.",props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`specs`,`ChartSpec[]`,`The charts. Memoise the array.`],[`query`,`Query`,`Only these rows.`],[`returns`,`{ charts, loading, stale, error }`,"`charts` is in the order of `specs`."]],notes:[`A dashboard of eight charts over a large file reads it once, not eight times.`],related:[`useChartData`,`useDataGroups`]},useSavedView:{group:`Data hooks`,entry:`data`,does:`remember a table's view`,description:`useSavedView saves and restores a data view's sort, filters, search and page size under a key, in localStorage or your own storage, by hand or automatically.`,lead:`Remembers how someone had the table set up, so it is the same when they come back.`,props:[[`state`,`UseDataViewState`,`The view to save.`],[`options.key`,`string`,`Where to keep it.`],[`options.storage`,`ViewStorage | null`,"Default `localStorage`. Pass your own, or `null` to disable."],[`options.filterColumns`,`string[]`,`Only keep filters on these columns.`],[`options.search`,`boolean`,`Keep the search text.`],[`options.autoSave`,`number | false`,`Save this many milliseconds after each change.`],[`returns`,`{ saved, save, restore, clear }`,`Call them from buttons.`]],notes:[`Restore only after the file has been opened, so the filters refer to columns that exist.`,`Do not save a search or filter that holds private data unless the storage is private to the person.`],related:[`useDataViewState`,`DataTable`]},useDataHistory:{group:`Data hooks`,entry:`data`,does:`edits with undo and redo`,description:`useDataHistory applies edits to a data source as checked patches and gives undo and redo, kept by the engine and never written to the original file.`,lead:`Edit cells and undo them. The edits are kept by the engine as patches; the file on disk is never changed.`,props:[[`data`,`UseDataSource`,"From `useDataSource`."],[`returns`,`{ count, canUndo, canRedo, busy, apply, undo, redo }`,"`apply(patches)` takes `{ row, column, value, expected? }`."]],notes:["`expected` makes an edit safe: if the cell is no longer what you thought, the patch is refused instead of overwriting someone else's change.","Export the edited data with the table's Export button, or from `data.source.export`.","`DataTable` with `editable` uses this hook for its undo and redo."],related:[`DataTable`,`useDataSource`]}},L=Object.keys(I),ca=e=>e in I,la=[`Form fields`,`Choices`,`Form parts`,`Feedback and navigation`,`Table`,`Charts`,`Data hooks`];function R({text:e}){let t=!1;return e.replace(/\[([^\]]+)\]\([^)]+\)/g,`$1`).split(/(`[^`]+`|\*\*)/g).map((e,n)=>{if(e===`**`)return t=!t,null;let r=e.startsWith("`")?(0,j.jsx)(`code`,{children:e.slice(1,-1)},n):e;return t&&e?(0,j.jsx)(`strong`,{children:r},n):r})}var ua=[`whats-new`,`components`,`data-table`,`charts`,`dashboard`,`data-engine`,`changelog`],da=e=>ua.includes(e),fa={"whats-new":{title:`What's new in 1.2`,category:`Release`,does:`forms, a data table and charts`,description:`Hooklink 1.2 adds form hooks, accessible form components, a table for files of 100 MB or more, linked charts and a data engine. See what is in each package.`,lead:`One launch, three packages: form hooks in the core package, and two new packages for components and for very large files.`,blocks:[{type:`h`,text:`The three packages`},{type:`table`,head:[`Package`,`Version`,`What it is for`],rows:[["`@koiwu/react-hooklink`",`1.2.0`,"The hooks. New: headless form hooks (`useForm` and nine more exports). Nothing existing changes."],["`@koiwu/react-hooklink-ui`",`0.1.0`,`Accessible form components, a data table, and charts.`],["`@koiwu/react-hooklink-data`",`0.1.0`,`An engine that opens CSV, TSV, NDJSON and JSON files of 100 MB or more in a Web Worker.`]]},{type:`p`,text:`Both are on npm. The two new packages start at 0.1.0 so their APIs can still change while people use them. The core package keeps its stable API: a breaking change there needs a new major version.`},{type:`h`,text:`Form hooks`},{type:`p`,text:"You keep your own markup. `useForm` keeps state outside React, so typing in one field renders only the component that reads it, however large the form. Fields are addressed by typed paths such as `address.city` or `payments.0.amount`, and a schema can be anything that follows Standard Schema: Zod, Valibot and ArkType need no adapter."},{type:`list`,items:["`useForm`, `useField`, `useFieldArray`, `useWatch` and `useFormState`","`useValidation`, `useDirtyState`, `useAutoSave` and `useMultiStepForm`, which work without a form","`FormPathError`, for paths that would write somewhere unsafe"]},{type:`h`,text:`Built toward WCAG 2.2 AA`},{type:`p`,text:`The components are checked with axe (including colour contrast and target size) in Chromium, Firefox and WebKit, in light and dark, and with automated keyboard tests. That is not a claim of conformance: automated checks find only some problems, and the page they sit in decides the rest.`},{type:`h`,text:`Where to go next`},{type:`list`,items:[`Form components: all 24 inputs, live, bound to a form or used on their own.`,`Data table: six demos on a sample of up to 500,000 rows, or on your own file.`,`Charts: nine kinds, linked to the table and to each other.`,`Dashboard: stat cards, charts and a table that narrow together, on any file.`,`Data engine: each hook of the worker underneath, run live.`,`Changelog: every release since the first.`]}]},components:{title:`Form components`,category:`UI package`,package:`ui`,does:`24 accessible inputs for forms`,description:`Accessible React form components for the Hooklink form hooks: text, number, date, select, combobox, switch, slider, file drop and more, with one stylesheet.`,lead:`Plain HTML elements, one stylesheet you can override, and no dependencies besides React and the hooks package.`,blocks:[{type:`list`,items:['The right elements. Labels are `<label>`, groups are `<fieldset>`, a switch is an `<input role="switch">`, and a multi-state switch is a set of radio buttons. Names, descriptions and errors are tied to the control by `id`.',"Styled by a stylesheet you can change. Every part has a `data-hl-part` attribute, every state a `data-*` attribute, and every colour and size is a CSS variable. The stylesheet is in `@layer hooklink` with zero specificity, so your own CSS wins without `!important`.","Works with or without a form. Pass `form` and `name` and the component reads, writes and validates that field. Leave them out and it is an ordinary controlled or uncontrolled input.","Safe to render on the server. Nothing touches `window` during render, and no component sets an inline `style`, so a strict Content-Security-Policy is fine."]},{type:`h`,text:`A sign-up form`},{type:`code`,code:`import { useForm } from '@koiwu/react-hooklink';
import { SubmitButton, TextField } from '@koiwu/react-hooklink-ui/forms';
import '@koiwu/react-hooklink-ui/forms.css';

export function SignUp() {
  const form = useForm({
    initialValues: { email: '' },
    fields: { email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') } },
    onSubmit: (values) => console.log(values),
  });
  return (
    <form {...form.formProps}>
      <TextField form={form} name="email" label="Email" type="email" autoComplete="email" required />
      <SubmitButton form={form}>Sign up</SubmitButton>
    </form>
  );
}`},{type:`p`,text:'`name` is checked against your form\'s values by TypeScript: `name="emial"` is a compile error, and nested paths such as `"address.street"` and `"items.0.sku"` work.'},{type:`h`,text:`What is in the box`},{type:`table`,head:[`Kind`,`Components`],rows:[[`Text and numbers`,"`TextField`, `PasswordField`, `TextArea`, `SearchField`, `NumberField`, `CurrencyField`, `DateField`"],[`Choices`,"`Select`, `Combobox`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `StateSwitch` (2 to 7 states), `Slider`"],[`Files`,"`FileDrop`, with a button beside the drop area"],[`Form chrome`,"`SubmitButton`, `ErrorSummary`, `Field`"],[`Display and navigation`,"`Steps`, `ProgressBar`, `Pagination`, `Skeleton`, `Tooltip`"]]},{type:`p`,text:"`CurrencyField` holds the amount as a decimal string, never a floating-point number, and `DateField` holds the browser's own date text, not a `Date`, so a date is never shifted by a time zone."},{type:`h`,text:`Accessibility`},{type:`p`,text:"Built toward WCAG 2.2 AA and tested with axe in three browser engines, in light and dark. Right-to-left pages, forced colours and reduced motion are handled in the stylesheet. One known difference is left as the browser has it: in a right-to-left page, Chromium and Firefox turn the Left and Right arrow keys round on a `Slider` and WebKit does not."}]},"data-table":{title:`Data table`,category:`UI package`,package:`ui`,does:`a table for files of any size`,description:`DataTable shows CSV, JSON and NDJSON files of any size in React, with sorting, filtering, search, pinned columns, editing with undo and export, all in a worker.`,lead:"A plain `<table>` for a file of any size. Sorting, filtering, searching and editing happen in a worker, so the page stays responsive on a 100 MB file.",blocks:[{type:`code`,code:`import { useDataSource } from '@koiwu/react-hooklink-data/react';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/forms.css';
import '@koiwu/react-hooklink-ui/table.css';

export function Orders({ files }: { files: File[] }) {
  const data = useDataSource(files);
  return <DataTable data={data} label="Orders" />;
}`},{type:`p`,text:"It is a plain `<table>` with `aria-rowcount` and `aria-rowindex`, so the whole file is described to a screen reader even though only a page of it is drawn. Pass `editable` and it becomes a grid with one tab stop and the arrow keys."},{type:`h`,text:`What it does`},{type:`list`,items:[`Pages, or scrolling through every row. The scroll bar is scaled above about 250,000 rows so it stays inside what browsers allow.`,`Sorts by several columns, filters by column in the way its type allows, and searches.`,`Shows, hides, resizes and pins columns.`,`Chooses rows: a page, or everything a filter matches, kept as "all except these".`,`Edits cells with checks for the column's type and your own rules, with undo and redo. The file is never changed.`,`Copies and exports the rows a question matches.`,`Has states for no file, reading, no rows, no matches, records left out and errors. Changes are announced once, after they settle.`]},{type:`h`,text:`Filters outside the table`},{type:`p`,text:"`DataFilters` shows the same filters somewhere else on the page. Give it and the table the same `useDataViewState` and they share one question."},{type:`p`,text:"It needs `@koiwu/react-hooklink-data`, as a separate import, so a site that only uses forms does not carry the table."}]},charts:{title:`Charts`,category:`UI package`,package:`ui`,does:`accessible charts for big data`,description:`Bar, donut, line, area, histogram, scatter and candlestick charts for React, drawn in SVG from reduced data, linked to a table, each with a table view.`,lead:`Eight charts, a stat card, and a shared view that links them to the table. Drawn as SVG from numbers the worker has already reduced, so a chart of a 100 MB file is as light as a chart of a small one.`,blocks:[{type:`code`,code:`import { useDataSource, useDataViewState } from '@koiwu/react-hooklink-data/react';
import { BarChart, Histogram, LineChart, StatCard } from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/forms.css';
import '@koiwu/react-hooklink-ui/table.css';
import '@koiwu/react-hooklink-ui/charts.css';

export function Sales({ files }: { files: File[] }) {
  const data = useDataSource(files, { columns: { amount: 'number', day: 'date' } });
  const state = useDataViewState({ pageSize: 25 });
  return (
    <>
      <StatCard data={data} state={state} column="amount" title="Revenue" />
      <BarChart data={data} state={state} label="Revenue by city" groupBy="city" measures={[{ column: 'amount', fn: 'sum' }]} />
      <LineChart data={data} state={state} label="Revenue by day" x="day" y="amount" />
      <Histogram data={data} state={state} label="Order sizes" column="amount" />
      <DataTable data={data} state={state} label="Orders" />
    </>
  );
}`},{type:`table`,head:[`Chart`,`For`,`Choosing filters by`],rows:[["`BarChart`",`one bar per value of a column: a count, sum, mean, minimum or maximum; grouped or stacked`,`the value`],["`DonutChart`",`shares of a whole; the smallest are put together as "Other"`,`the value`],["`LineChart`, `AreaChart`",`one to eight series over a date, time or number`,`a range of x`],["`Histogram`",`how many rows fall in each bin`,`a bin, or a range of values`],["`ScatterChart`",`one dot per row, up to a limit`,`a range of x`],["`CandlestickChart`",`open, high, low, close and volume per minute, hour, day, week, month or year, in a time zone you name`,`a range of time`],["`Sparkline`, `StatCard`",`a small trend; one exact number`,`display only`]]},{type:`h`,text:`Linked views`},{type:`p`,text:"Give charts and the table the same `useDataViewState`. Choosing something in a chart adds a filter to that state, and every other chart and the table follow. A chart applies every filter except the ones on the column it lets you choose, so a bar chart filtered to one city still shows all the cities and you can change your mind."},{type:`h`,text:`Big data is reduced without losing the extremes`},{type:`p`,text:`A line over a million rows is cut into slices along x. Each keeps its first and last point and its lowest and highest value, so a spike is never averaged away, and a slice with no value is a gap, not a zero. A scatter past its limit shows an even sample that keeps the extremes of both axes, and says how many points it shows.`},{type:`h`,text:`Accessible by default`},{type:`list`,items:['Every chart has "View as table", a real `<table>` with the same numbers.',`Points can be reached with the arrow keys, Home, End and Page Up and Down, and are read aloud.`,`A range is chosen by clicking its two ends, or by typing them in the "From" and "To" fields under the chart.`,"The eight series colours, `--hl-chart-1` to `--hl-chart-8`, are checked for colour-blind readers on light and dark surfaces. Marks also differ in outline and a legend names every series, so colour is never the only cue."]},{type:`p`,text:`What the charts do not do: no second value axis (draw two charts), no zoom by drag (choose a range instead), no animation, no live data feed, and no more than eight series in one chart.`}]},dashboard:{title:`Dashboard`,category:`Live demo`,package:`ui`,does:`charts and a table, linked, on any file`,description:`A live dashboard from the Hooklink UI and data packages: stat cards, charts and a table linked together, on a built-in sample or on your own CSV file.`,lead:`Stat cards, charts and a table that narrow together, on a sample you can grow to 500,000 rows or on a file of your own.`,blocks:[{type:`h`,text:`How it is put together`},{type:`list`,items:["One `useDataSource` opens the file in a Web Worker. Nothing is uploaded, and the page stays responsive while it is read.","One `useDataViewState` holds the sort, filters, search and page. It is passed to every chart and to the table, so a click on a bar becomes a filter that every other part reads.",`The charts and the table never hold rows. They ask the worker for totals, bins and a window of rows, so the cost does not grow with the file.`,`The code above picks columns by name and then by type, so the same dashboard fits a file it has never seen. Open a CSV of your own at the top of the page to try it.`]},{type:`h`,text:`Using it in your own app`},{type:`code`,code:`import { useDataSource, useDataViewState } from '@koiwu/react-hooklink-data/react';
import { BarChart } from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/charts.css';
import '@koiwu/react-hooklink-ui/table.css';

export function Report({ files }: { files: File[] }) {
  const data = useDataSource(files, { columns: { amount: 'number', date: 'date' } });
  const state = useDataViewState();
  return (
    <>
      <BarChart data={data} state={state} label="Amount by city" groupBy="city" measures={[{ column: 'amount', fn: 'sum' }]} />
      <DataTable data={data} state={state} label="Orders" />
    </>
  );
}`}]},"data-engine":{title:`Data engine`,category:`Data package`,package:`data`,does:`open 100 MB files in the browser`,description:`Open CSV, TSV, NDJSON and JSON files of 100 MB or more in the browser, then sort, filter, sum, edit and export them in a Web Worker without freezing the page.`,lead:`It reads a file in pieces in a Web Worker, and React hooks give you one page of rows at a time. It sits under the table and charts, and is useful without them.`,blocks:[{type:`list`,items:[`Big files stay on disk. The worker keeps only where each record starts, decodes the rows you ask for, and builds a typed column only when a sort, filter or sum needs one.`,"Nothing is rounded. A `decimal` column sorts, filters and sums exactly, up to 38 digits, so `9007199254740993.0001` stays `9007199254740993.0001`.",`Your file is never changed. Edits are an overlay with undo and redo, and export writes a new file, streamed.`,`It refuses instead of crashing. Everything the engine builds counts against a memory budget, and a request that would pass it is refused before anything is allocated.`,`No dependencies. React is an optional peer (18 or 19); the engine does not use it.`]},{type:`h`,text:`A file in a table`},{type:`code`,code:`import { useState } from 'react';
import { useDataSource, useDataView, useDataViewState } from '@koiwu/react-hooklink-data/react';

export function FileTable() {
  const [files, setFiles] = useState<File[]>([]);
  const data = useDataSource(files);
  const state = useDataViewState({ pageSize: 50 });
  const view = useDataView(data, state.query, { offset: state.offset, limit: state.pageSize });
  const { status, progress } = data.snapshot;

  return (
    <>
      <input type="file" multiple aria-label="Choose files" onChange={(event) => setFiles(Array.from(event.target.files ?? []))} />
      {status === 'opening' && <p role="status">Reading {Math.round(progress * 100)}%</p>}
      <p>{view.columns.join(', ')}</p>
    </>
  );
}`},{type:`h`,text:`Files and column types`},{type:`p`,text:"CSV with quotes and embedded newlines, TSV, NDJSON and JSON arrays of objects. Several files can be separate sources or joined. Columns can be `text`, `number`, `integer`, `decimal`, `boolean` or `date`; a date alone is never shifted by a time zone. Records that cannot be read are left out and counted."},{type:`h`,text:`Measured speed`},{type:`p`,text:`On one laptop (Apple M4), in headless Chromium, Firefox and WebKit, for a 100 MB CSV of 872,000 rows with twelve columns. The slowest of the three is shown.`},{type:`table`,head:[`What`,`Time`],rows:[[`First rows on screen`,`24 ms`],[`Whole file indexed`,`0.3 s`],[`Change page`,`1 ms`],[`Sort 872,000 rows by a number`,`0.8 s`],[`Sort by a text column, locale order`,`2.2 s`],[`Filter by a range`,`13 ms`],[`Exact sum of a decimal column`,`1.0 s`],[`Cancel a running request`,`13 ms`],[`10,000 edits in one call`,`88 ms`]]},{type:`p`,text:`Not measured yet: real desktop Safari (WebKit here is Playwright's build), phones, and slower laptops. Do not read these numbers as a promise for those.`},{type:`h`,text:`Entry points`},{type:`table`,head:[`Import`,`What it holds`],rows:[["`@koiwu/react-hooklink-data`","`createDataSource`, which starts the worker, plus the types and errors. About 2.8 KB gzipped."],["`@koiwu/react-hooklink-data/react`","The hooks: `useDataSource`, `useDataView`, `useDataSummary`, `useDataHistory` and `useDataViewState`."],["`@koiwu/react-hooklink-data/engine`",`The same engine in the calling thread, for tests, Node scripts and small data.`]]}]},changelog:{title:`Changelog`,category:`Release`,does:`every release since the first`,description:`The release history of Hooklink, from the first 22 hooks to 1.2 with forms, a data table and charts: what each version added, changed and fixed.`,lead:`Every release of the core package since the first, newest first, with the packages that joined it in 1.2.`,blocks:[]}},pa={url:`https://wuuster.github.io/hooklink-demo/`}.url,ma=`Hooklink`,ha=`@koiwu/react-hooklink`,ga=`https://github.com/wuuster/koiwu/tree/master/react-hooklink`,_a=`https://www.npmjs.com/package/@koiwu/react-hooklink`,va={path:`og.png`,width:1200,height:630,alt:`Hooklink: small, typed React hooks for state, storage, timers, the browser and accessibility`},ya={useBoolean:{does:`toggle true/false state`,description:`useBoolean is a React hook for true/false state. It returns value, setValue, setTrue, setFalse and toggle. Typed and tiny, with a live demo and API reference.`},useObjectState:{does:`state for a plain object`,description:`useObjectState keeps a plain object in React state and merges partial updates one level deep. Returns [state, update, reset]. Typed, with a live demo.`},useArray:{does:`list state with helpers`,description:`useArray manages list state in React with push, updateAt, removeAt, clear and reset helpers. A typed hook with a live example and API reference.`},useStateRef:{does:`state with a fresh ref`,description:`useStateRef works like useState and adds a read-only ref that holds the new value as soon as you set it, so callbacks can read it without waiting for a render.`},useResettableState:{does:`useState with a reset`,description:`useResettableState is useState with a way back. It returns [value, setValue, reset] so you can restore the starting value in one call. A typed React hook.`},usePrevious:{does:`get the previous value`,description:`usePrevious returns the value from before the latest change, or undefined before any change. A tiny typed React hook for comparing current and previous values.`},useGlobalState:{does:`share state by key`,description:`useGlobalState is useState shared by every component that uses the same key, with no provider or store to set up. Typed; the value lasts until reload.`},useDerivedState:{does:`select from shared state`,description:`useDerivedState reads a computed value from useGlobalState and re-renders only when that result changes. Selective re-rendering for shared React state.`},useStateMachine:{does:`a small state machine`,description:`useStateMachine is a small state machine hook for React. State changes only along the transitions you list. Returns state, send, can and reset. Fully typed.`},useLocalStorage:{does:`state in localStorage`,description:`useLocalStorage is a React hook that saves state in localStorage as JSON and keeps components and tabs in step. Typed and safe to render on the server.`},useSessionStorage:{does:`state in sessionStorage`,description:`useSessionStorage works like useLocalStorage, but the value lasts only as long as the browser tab. A typed React hook that is safe to render on the server.`},usePersistedState:{does:`state in any storage`,description:`usePersistedState saves React state in a storage you provide: anything with getItem, setItem and removeItem that works without waiting. Typed, with a live demo.`},useURLState:{does:`state in a query parameter`,description:`useURLState keeps React state in a query parameter such as ?tab=billing, so it can be shared as a link. Returns [value, setValue, remove]. Typed, with a demo.`},useCookie:{does:`read, set and remove a cookie`,description:`useCookie reads, sets and removes a cookie in React, with maxAge, path, domain, sameSite and secure options. Updates every component that uses it. Typed hook.`},useDebounce:{does:`debounce a value`,description:`useDebounce returns a React value once it has stopped changing for a given delay, handy for search boxes and inputs. A typed hook with a live demo and API.`},useThrottle:{does:`throttle a value`,description:`useThrottle follows a React value but changes at most once per interval, and the latest value always arrives. A typed hook with a live demo and API reference.`},useTimeout:{does:`run a function after a delay`,description:`useTimeout runs a function once after a delay in React. Pass null to cancel it, and a new callback will not restart the timer. A typed hook with a live demo.`},useInterval:{does:`run a function repeatedly`,description:`useInterval runs a function repeatedly in React and pauses when you pass null. A typed setInterval hook with a live demo and an API reference.`},useEventCallback:{does:`stable event callback`,description:`useEventCallback gives a React function a stable identity that always sees the latest props and state, so handlers and effects avoid stale closures.`},useElement:{does:`keep a DOM node in state`,description:`useElement is a callback ref that keeps a DOM node in React state, so your component knows when the node appears. Works with the other Hooklink DOM hooks.`},useElementSize:{does:`measure an element`,description:`useElementSize measures an element in React and keeps its width and height up to date. Returns ref, width and height, border included. A typed hook with a demo.`},useWindowSize:{does:`track the window size`,description:`useWindowSize returns the browser window width and height in React and updates when the window is resized. A typed hook that is safe to render on the server.`},useEventListener:{does:`manage event listeners`,description:`useEventListener adds a DOM event listener in React and removes it for you. Listen on the window or any element, with the usual addEventListener options.`},useClickOutside:{does:`detect outside clicks`,description:`useClickOutside calls a function when the user presses outside an element in React, which is handy for closing menus, popovers and dropdowns. A typed hook.`},useKeyStroke:{does:`keyboard shortcuts`,description:`useKeyStroke runs a function when a key or combination is pressed in React, such as esc, ctrl+k or mod+s. Keyboard shortcuts as a small typed hook.`},useScroll:{does:`track scroll position`,description:`useScroll tracks the scroll position of the page or of an element in React, updating at most every 100 ms by default. A typed hook with a live demo.`},useIntersectionObserver:{does:`element in view`,description:`useIntersectionObserver tells you whether an element is in view in React. Returns ref, isIntersecting and the latest entry, with root, rootMargin and threshold.`},useMediaQuery:{does:`match a CSS media query`,description:`useMediaQuery reports whether a CSS media query matches in React, with an optional answer for server rendering. A typed hook for responsive logic.`},useClipboard:{does:`copy text to the clipboard`,description:`useClipboard copies text to the clipboard in React and tells you whether it worked. Returns copy, copied and error. A typed hook with a live demo.`},useIdle:{does:`detect user inactivity`,description:`useIdle returns true once the user has done nothing for a set time, one minute by default. A typed React hook for idle detection and inactivity timeouts.`},useOnlineStatus:{does:`detect online and offline`,description:`useOnlineStatus tells you whether the browser believes it is online in React. A small typed hook for offline banners and connection-aware interfaces.`},usePageVisibility:{does:`detect a hidden tab`,description:`usePageVisibility returns false while the browser tab is hidden, so you can pause work in React until the user comes back. A tiny typed hook with a live demo.`},useReducedMotion:{does:`respect reduced motion`,description:`useReducedMotion tells a React component when the user has asked for less motion, so you can skip animations. Typed and safe to render on the server.`},useScrollLock:{does:`lock page scrolling`,description:`useScrollLock stops the page scrolling behind a modal or drawer in React, without the layout jumping sideways when the scrollbar goes. Typed, with a live demo.`},useRestoreFocus:{does:`return focus when closing`,description:`useRestoreFocus gives focus back to the element that had it before a dialog or menu opened, once it closes. A typed React hook with a live demo.`},useFocusTrap:{does:`keep Tab inside a dialog`,description:`useFocusTrap keeps Tab and Shift+Tab inside a React element, such as a custom modal, and returns focus when it closes. Typed, with a live demo.`},useInert:{does:`make the background inert`,description:`useInert makes everything outside a React modal unreachable by pointer, keyboard and screen reader, using the inert attribute. A typed hook with a live demo.`},useAnnouncer:{does:`announce to screen readers`,description:`useAnnouncer tells screen readers about a change, such as "3 results" or "Saved", without moving focus. A typed React hook for live regions, with a live demo.`},useRovingTabIndex:{does:`one Tab stop per group`,description:`useRovingTabIndex gives a toolbar, tab list or menu one Tab stop, with the arrow keys moving between items. A typed React hook with a live demo.`},useFocusVisible:{does:`check if a focus ring shows`,description:`useFocusVisible tells you whether the browser would show a focus ring on an element, for hints and rings that CSS :focus-visible cannot draw. A typed hook.`},useForm:{does:`manage form state and validation`,description:`useForm is a React hook for forms with your own markup. Typed paths, schema or per-field checks, async submit, and renders only the field that changed.`},useField:{does:`bind one input to a form`,description:`useField reads and updates one field of a useForm form, so typing re-renders only that input. It returns props, error, touched, dirty and setValue.`},useFieldArray:{does:`edit a list of form items`,description:`useFieldArray manages a list inside a useForm form, with append, remove, move and swap. Each item keeps a stable key, and messages follow their items.`},useWatch:{does:`follow a form value`,description:`useWatch reads one value, or the whole form, from useForm and renders again only when that value changes. A typed hook with a live demo.`},useFormState:{does:`show form-wide state`,description:`useFormState gives a component the form-wide errors, submitting state and form error without rendering on every keystroke. A typed hook with a live demo.`},useValidation:{does:`check one value, sync or async`,description:`useValidation checks one value without a form. A sync check answers in the same render, and an async check waits, aborts on change and is never shown stale.`},useDirtyState:{does:`track unsaved changes`,description:`useDirtyState tells you if a value changed since it was saved, compares by content, can warn before leaving, and markClean keeps edits made mid-save.`},useAutoSave:{does:`save a value after typing stops`,description:`useAutoSave saves a value a moment after it stops changing. Saves never overlap, a failed save is not retried by itself, and flush saves at once. A typed hook.`},useMultiStepForm:{does:`step through a form`,description:`useMultiStepForm tracks the position in a form with steps and checks a step before leaving it. Back is instant, and going forward checks every step on the way.`},FormPathError:{does:`error for an unsafe path`,description:`FormPathError is thrown when a form path is empty, too long or too deep, or names __proto__, constructor or prototype, so no path can write somewhere unsafe.`},useAsync:{does:`async tasks with loading state`,description:`useAsync runs an async task on mount and when its dependencies change, aborts outdated runs, and returns data, error, loading and reload. A typed React hook.`},useAsyncReducer:{does:`async useReducer`,description:`useAsyncReducer is useReducer with an async dispatch: pass an async function that can dispatch more actions and read the latest state. A typed React hook.`},createReducerHook:{does:`build reducer hooks`,description:`createReducerHook builds a typed reducer hook for React from plain functions. Each function takes the state first, and the rest become typed action arguments.`},createStrictContext:{does:`a strict context`,description:`createStrictContext makes a React context whose hook throws a clear error when the provider is missing. Returns [Provider, useValue], fully typed.`},createSelectableContext:{does:`selector context`,description:`createSelectableContext makes a React context whose consumers re-render only when the part they select changes. Typed, with support for custom equality.`}},ba={title:`Hooklink: Typed React Hooks for State, the Browser and Accessibility`,description:`Hooklink is a TypeScript library of ${ea} React hooks for state, storage, timers, the browser, accessibility, forms, async work and context, with live demos.`},xa={title:`Page not found · Hooklink`,description:`This page does not exist. Browse the Hooklink React hooks from the home page.`},Sa=e=>e.startsWith(`use`)?`React hook`:`React helper`;function Ca(e){if(e===``)return ba;if(e===`404`)return xa;if(e in fa){let t=fa[e];return{title:`${t.title}: ${t.does} | ${ma}`,description:t.description}}if(ca(e)){let t=I[e];return{title:`${e}: ${t.does} | ${ma}`,description:t.description}}let{does:t,description:n}=ya[e];return{title:`${e} ${Sa(e)}: ${t} | ${ma}`,description:n}}var wa=e=>pa+(e&&e!==`404`?e+`/`:``);pa+va.path;function Ta(e){let{title:t,description:n}=Ca(e),r=(e,t,n)=>document.head.querySelector(e)?.setAttribute(t,n);document.title=t,r(`meta[name="description"]`,`content`,n),r(`link[rel="canonical"]`,`href`,wa(e)),r(`meta[property="og:title"]`,`content`,t),r(`meta[property="og:description"]`,`content`,n),r(`meta[property="og:url"]`,`content`,wa(e)),r(`meta[name="twitter:title"]`,`content`,t),r(`meta[name="twitter:description"]`,`content`,n)}var Ea=`/hooklink-demo/`,Da=()=>typeof location<`u`&&location.protocol===`file:`,Oa=(e=``)=>Da()?`#`+e:Ea+(e?e+`/`:``),ka=new Set,Aa=()=>ka.forEach(e=>e());function ja(e){return ka.add(e),window.addEventListener(`popstate`,e),window.addEventListener(`hashchange`,e),()=>{ka.delete(e),window.removeEventListener(`popstate`,e),window.removeEventListener(`hashchange`,e)}}function Ma(){if(Da()){let e=location.hash.slice(1);return ta(e)||da(e)||ca(e)?e:``}let e=location.pathname.slice(15).replace(/\/+$/,``);return ta(e)||da(e)||ca(e)?e:e===``||e===`index.html`?``:`404`}var Na=(e=``)=>(0,f.useSyncExternalStore)(ja,Ma,()=>typeof location>`u`?e:Ma());function Pa(e){Da()?location.hash=e:(document.title=Ca(e).title,history.pushState(null,``,Oa(e)),Aa()),window.scrollTo(0,0)}function Fa(){if(Da())return;let e=location.hash.slice(1);ta(e)&&(history.replaceState(null,``,Oa(e)),Aa(),window.scrollTo(0,0))}function Ia({to:e=``,onClick:t,children:n,...r}){return(0,j.jsx)(`a`,{...r,href:Oa(e),onClick:n=>{t?.(n);let r=!(n.metaKey||n.ctrlKey||n.shiftKey||n.altKey);n.defaultPrevented||n.button!==0||!r||Da()||(n.preventDefault(),Pa(e))},children:n})}var La={ui:!0,data:!0},Ra=[{version:`1.2.0`,date:`2026-12-19`,headline:`Forms, a data table, charts and a data engine`,summary:`Hooklink 1.2 is one launch of three packages. The core package gains headless form hooks; two new packages bring form components, a table that opens very large files, and charts.`,sections:[{heading:"Form hooks in `@koiwu/react-hooklink` 1.2.0",items:["`useForm`: form state outside React, so typing in one field renders only the component that reads it. Typed paths, a Standard Schema (Zod, Valibot, ArkType) or checks per field, `validateOn`, focus on the first invalid field, and resets.","`useField`, `useFieldArray`, `useWatch` and `useFormState`: one field, a list whose items keep their keys and messages when reordered, and a value or the form-wide state to read.","`useValidation`, `useDirtyState`, `useAutoSave` and `useMultiStepForm` work without a form.","`FormPathError`: paths that are empty, too long or too deep, or that name `__proto__`, `constructor` or `prototype`, are refused instead of written.",`Nothing about a value or a message is ever sent to the inspector; only counts are.`,`No existing hook changes. React 18 and 19.`]},{heading:"New: `@koiwu/react-hooklink-ui` 0.1.0",items:[`24 accessible form components, bound to a form or used on their own: text, password, number, currency and date fields, select, combobox, checkboxes, radios, switches, a slider, file drop, steps, progress, pagination, skeletons and tooltips.`,"`DataTable`: pages or scrolling through files of any size, sorting, filtering, search, hidden, resized and pinned columns, chosen rows, editing with undo and redo, copy and export.",`Charts: bar, donut, line, area, histogram, scatter, candlestick, sparkline and a stat card, linked to the table and to each other.`,"Styled by one stylesheet in `@layer hooklink` that your CSS overrides without `!important`."]},{heading:"New: `@koiwu/react-hooklink-data` 0.1.0",items:[`Opens CSV, TSV, NDJSON and JSON files of 100 MB or more in a Web Worker, for the table and charts and for use on its own.`,`Sorts, filters and sums exactly, including whole numbers and decimals up to 38 digits.`,`Edits as an overlay with undo and redo; the file is never changed. Streams CSV or JSON export.`,`One memory budget, with a clear error before anything is allocated when a request would pass it.`]}]},{version:`1.1.0`,date:`2026-12-15`,headline:`Eight accessibility hooks`,summary:`Hooks for the parts of an interface that keyboards and screen readers depend on. No existing hook changes.`,sections:[{heading:`Added`,items:["`useReducedMotion`: whether the user asked for less motion. It is `true` on the server, so a page starts calm.","`useScrollLock`: stop the page scrolling behind a modal, without a sideways jump. Locks can overlap.","`useRestoreFocus`: give focus back to where it was when something opened.","`useFocusTrap`: keep Tab inside an element, with nested traps, radio groups and recovery when the focused element is removed.","`useInert`: make everything outside an element unreachable, using the `inert` attribute, including what is added later.","`useAnnouncer`: tell screen readers about a change, politely or assertively, with a `container` option for use inside a modal.","`useRovingTabIndex`: one Tab stop for a group, with arrow keys, Home and End, and a choice about disabled items.","`useFocusVisible`: whether the browser would show a focus indicator on an element."]},{heading:`Good to know`,items:["`useFocusTrap` and `useRovingTabIndex` are larger than the 1,024 byte limit the other hooks keep to: each handles cases that a smaller version gets wrong.","They add no ARIA of their own, so a custom modal is still yours to label. Prefer a native `<dialog>` where you can."]}]},{version:`1.0.1`,date:`2026-12-15`,headline:`Easier to find`,summary:`No code changes. The package page and the repository are easier to find and say who made it.`,sections:[{heading:`Changed`,items:[`More keywords, and the live docs site as the package homepage.`,`The README links to the live examples and names its author.`]}]},{version:`1.0.0`,date:`2026-12-15`,headline:`A stable API, and 15 more hooks`,summary:`From 1.0.0 a breaking change comes only with a new major version.`,sections:[{heading:`Added`,items:["`useClipboard`, `useDerivedState`, `useElementSize`, `useIdle`, `useIntersectionObserver`, `useOnlineStatus`, `usePageVisibility`, `usePersistedState`, `usePrevious`, `useResettableState`, `useSessionStorage`, `useStateMachine`, `useThrottle`, `useURLState` and `useWindowSize`.",`A written rule for what hooks return, and the docs site with a live demo for every hook.`,"Experimental groundwork for developer tools: `inspector`, and a `label` option on hooks that hold a value."]},{heading:`Fixed`,items:["`createSelectableContext`: a component no longer shows a value from a transition that has not finished.","`useGlobalState` and `useLocalStorage`: a new key gets its own initial value, not the previous key's.","`useLocalStorage`: a save from another tab is picked up after the browser refused to save, and a refused removal no longer brings the old value back.","`useCookie`: no longer throws where cookies are blocked, and refuses a name, path, domain or `sameSite` that would add its own attributes.","`useEventListener`: the `signal` option is no longer ignored.","`useAsync`: going back to earlier dependencies no longer shows their old data while loading."]},{heading:`Upgrading from 0.x`,items:["No existing hook changes what it takes or returns. `useCookie` now throws for a name, path, domain or `sameSite` that contains `;` or a control character, or a `maxAge` that cannot be written as whole seconds.","Set the dependency to `^1.0.0`: a range such as `^0.2.0` never moves to 1.0.0 by itself. TypeScript users need TypeScript 5 or newer."]}]},{version:`0.2.0`,date:`2026-12-14`,headline:`Leaner bundles and checked releases`,summary:`No hook behaves differently.`,sections:[{heading:`Changed`,items:["Apps that do not use `useCookie`, `useGlobalState` or `useLocalStorage` no longer include leftover code from them.",`Every change is checked on React 18 and 19, with limits on test coverage and size.`,`Releases are built on GitHub and go live only after a maintainer approves them on npm.`]}]},{version:`0.1.0`,date:`2026-12-14`,headline:`The first release`,summary:`22 hooks and helpers for state, storage, timers, the browser, async work and context.`,sections:[{heading:`Included`,items:["State: `useBoolean`, `useObjectState`, `useArray`, `useStateRef`, `useGlobalState`.","Saved state: `useLocalStorage`, `useCookie`.","Timing and callbacks: `useDebounce`, `useTimeout`, `useInterval`, `useEventCallback`.","Browser and DOM: `useElement`, `useEventListener`, `useClickOutside`, `useKeyStroke`, `useScroll`, `useMediaQuery`.","Async and reducers: `useAsync`, `useAsyncReducer`, `createReducerHook`.","Context: `createStrictContext`, `createSelectableContext`."]}]}],za=`modulepreload`,Ba=function(e){return`/hooklink-demo/`+e},Va={},Ha={},Ua=function(e){return e.pathname.endsWith(`.css`)},Wa=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ga=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ba(t,n);let r=s(t),i=Ua(r);return Wa(Va,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ha[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:za,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ha[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ha[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ka=(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.ComponentDemo})),__vite__mapDeps([0,1]))),qa={forms:`npm install @koiwu/react-hooklink-ui ${ha}`,table:`npm install @koiwu/react-hooklink-ui ${ha} @koiwu/react-hooklink-data`,charts:`npm install @koiwu/react-hooklink-ui ${ha} @koiwu/react-hooklink-data`,data:`npm install @koiwu/react-hooklink-data ${ha}`};function Ja({name:e}){let t=I[e],n=t.group===`Data hooks`,{from:r,css:i}=na[t.entry],a=[`import { ${e} } from '${r}';`,...i?[`import '${i}';`]:[]].join(`
`);return(0,j.jsxs)(`div`,{className:`page guide-page wide`,children:[(0,j.jsx)(`div`,{className:`category`,children:t.group}),(0,j.jsx)(`h1`,{tabIndex:-1,children:n?(0,j.jsxs)(j.Fragment,{children:[e,(0,j.jsx)(`span`,{children:`()`})]}):(0,j.jsxs)(j.Fragment,{children:[`<`,e,(0,j.jsx)(`span`,{children:` />`})]})}),(0,j.jsx)(`p`,{className:`lead-text`,children:(0,j.jsx)(R,{text:t.lead})}),La[t.entry===`data`?`data`:`ui`]&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(or,{code:qa[t.entry]}),(0,j.jsx)(or,{code:a})]}),(0,j.jsxs)(`section`,{"aria-labelledby":`try-it`,children:[(0,j.jsx)(`h2`,{id:`try-it`,className:`labs-title`,children:`Try it`}),(0,j.jsx)(f.Suspense,{fallback:(0,j.jsx)(`p`,{className:`lab-loading`,role:`status`,children:`Loading the live demo…`}),children:(0,j.jsx)(Ka,{name:e})})]}),(0,j.jsxs)(`div`,{className:`prose`,children:[(0,j.jsx)(`h2`,{children:n?`Arguments and result`:`Props`}),(0,j.jsx)(`div`,{className:`table-wrap`,tabIndex:0,role:`region`,"aria-label":`Props, scrolls sideways`,children:(0,j.jsxs)(`table`,{children:[(0,j.jsx)(`thead`,{children:(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{scope:`col`,children:n?`Name`:`Prop`}),(0,j.jsx)(`th`,{scope:`col`,children:`Type`}),(0,j.jsx)(`th`,{scope:`col`,children:`What it does`})]})}),(0,j.jsx)(`tbody`,{children:t.props.map(([e,t,n])=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{scope:`row`,children:(0,j.jsx)(`code`,{children:e})}),(0,j.jsx)(`td`,{children:t?(0,j.jsx)(`code`,{children:t}):``}),(0,j.jsx)(`td`,{children:(0,j.jsx)(R,{text:n})})]},e))})]})}),(0,j.jsx)(`h2`,{children:`How to use it`}),(0,j.jsx)(`ul`,{children:t.notes.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsx)(R,{text:e})},e))}),t.related.length>0&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`h2`,{children:`See also`}),(0,j.jsx)(`p`,{className:`related`,children:t.related.filter(e=>ca(e)||ta(e)).map(e=>(0,j.jsx)(Ia,{to:e,children:e},e))})]})]})]})}var Ya={components:(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.Components})),__vite__mapDeps([0,1]))),"data-table":(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.DataTablePage})),__vite__mapDeps([0,1]))),charts:(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.ChartsPage})),__vite__mapDeps([0,1]))),dashboard:(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.DashboardPage})),__vite__mapDeps([0,1]))),"data-engine":(0,f.lazy)(()=>Ga(()=>import(`./pages-Bw4gxuSB.js`).then(e=>({default:e.EnginePage})),__vite__mapDeps([0,1])))},Xa={ui:`@koiwu/react-hooklink-ui`,data:`@koiwu/react-hooklink-data`};function Za({blocks:e}){return e.map((e,t)=>{switch(e.type){case`p`:return(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:e.text})},t);case`h`:return(0,j.jsx)(`h2`,{children:e.text},t);case`list`:return(0,j.jsx)(`ul`,{children:e.items.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsx)(R,{text:e})},e))},t);case`code`:return(0,j.jsx)(or,{code:e.code},t);case`table`:return(0,j.jsx)(`div`,{className:`table-wrap`,tabIndex:0,role:`region`,"aria-label":`Table, scrolls sideways`,children:(0,j.jsxs)(`table`,{children:[(0,j.jsx)(`thead`,{children:(0,j.jsx)(`tr`,{children:e.head.map(e=>(0,j.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,j.jsx)(`tbody`,{children:e.rows.map(e=>(0,j.jsx)(`tr`,{children:e.map((e,t)=>t===0?(0,j.jsx)(`th`,{scope:`row`,children:(0,j.jsx)(R,{text:e})},t):(0,j.jsx)(`td`,{children:(0,j.jsx)(R,{text:e})},t))},e[0]))})]})},t)}})}function Qa({of:e,withData:t=!1}){let n=Xa[e];if(La[e]){let r=e===`ui`?`npm install ${n} ${ha}${t?` `+Xa.data:``}`:`npm install ${n}`;return(0,j.jsx)(or,{code:r})}return(0,j.jsxs)(`p`,{className:`hint soon`,children:[(0,j.jsx)(`strong`,{children:n}),` is not on npm yet`,e===`ui`?`, and it needs @koiwu/react-hooklink-data for the table and charts`:``,`. This page describes the API of its first version, 0.1.0, which ships with the Hooklink 1.2 launch; the source is in the repository.`]})}function $a(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`nav`,{"aria-label":`Releases`,className:`timeline-nav`,children:(0,j.jsx)(`ol`,{className:`timeline`,children:Ra.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsxs)(`a`,{href:`#v${e.version.replaceAll(`.`,`-`)}`,children:[(0,j.jsx)(`b`,{children:e.version}),(0,j.jsx)(`time`,{dateTime:e.date,children:e.date}),(0,j.jsx)(`span`,{children:e.headline})]})},e.version))})}),Ra.map(e=>(0,j.jsxs)(`section`,{className:`release`,"aria-labelledby":`h-${e.version.replaceAll(`.`,`-`)}`,id:`v${e.version.replaceAll(`.`,`-`)}`,children:[(0,j.jsxs)(`h2`,{id:`h-${e.version.replaceAll(`.`,`-`)}`,children:[e.version,(0,j.jsx)(`time`,{dateTime:e.date,children:e.date})]}),(0,j.jsx)(`p`,{className:`release-headline`,children:e.headline}),(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:e.summary})}),e.sections.map(e=>(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h3`,{children:(0,j.jsx)(R,{text:e.heading})}),(0,j.jsx)(`ul`,{children:e.items.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsx)(R,{text:e})},e))})]},e.heading))]},e.version)),(0,j.jsxs)(`p`,{className:`hint`,children:[`The full list, including every fix, is in the `,(0,j.jsx)(`a`,{href:`https://github.com/wuuster/koiwu/blob/master/react-hooklink/CHANGELOG.md`,children:`CHANGELOG`}),` in the repository. Two packages joined in 1.2: see `,(0,j.jsx)(Ia,{to:`whats-new`,children:`what's new`}),`.`]})]})}var eo={components:`forms`,"data-table":`table`,charts:`charts`,"data-engine":`data`};function to({entry:e}){let t=L.filter(t=>I[t].entry===e);return(0,j.jsxs)(`section`,{"aria-labelledby":`every-part`,className:`index`,children:[(0,j.jsx)(`h2`,{id:`every-part`,className:`labs-title`,children:`Every part, with its own page`}),(0,j.jsx)(`ul`,{className:`index-list`,children:t.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsxs)(Ia,{to:e,children:[(0,j.jsx)(`b`,{children:e}),(0,j.jsx)(`span`,{children:I[e].does})]})},e))})]})}function no({name:e}){let t=fa[e],n=Ya[e];return(0,j.jsxs)(`div`,{className:`page guide-page`+(n?` wide`:``),children:[(0,j.jsx)(`div`,{className:`category`,children:t.category}),(0,j.jsx)(`h1`,{tabIndex:-1,children:t.title}),(0,j.jsx)(`p`,{className:`lead-text`,children:(0,j.jsx)(R,{text:t.lead})}),t.package&&(0,j.jsx)(Qa,{of:t.package,withData:e===`data-table`||e===`charts`||e===`dashboard`}),n&&(0,j.jsxs)(`section`,{"aria-labelledby":`live-demos`,children:[(0,j.jsx)(`h2`,{id:`live-demos`,className:`labs-title`,children:`Live demos`}),(0,j.jsx)(f.Suspense,{fallback:(0,j.jsx)(`p`,{className:`lab-loading`,role:`status`,children:`Loading the live demos…`}),children:(0,j.jsx)(n,{})})]}),eo[e]&&(0,j.jsx)(to,{entry:eo[e]}),(0,j.jsx)(`div`,{className:`prose`,children:e===`changelog`?(0,j.jsx)($a,{}):(0,j.jsx)(Za,{blocks:t.blocks})})]})}var ro=`# @koiwu/react-hooklink

Small, typed React hooks and helpers for state, timers, browser APIs, async work and context.

Live examples and API reference: https://wuuster.github.io/hooklink-demo/

- Works with React 18 and 19
- Needs TypeScript 5 or newer, if you use TypeScript
- Written in TypeScript, with types included
- No dependencies besides React
- Safe to render on the server
- Unused hooks are left out of your bundle

## Install

\`\`\`bash
npm install @koiwu/react-hooklink
\`\`\`

The package ships ES modules only. With React Server Components (such as the Next.js App Router), use these hooks in client components.

## What's inside

| Group | Hooks and helpers |
| --- | --- |
| State | [\`useBoolean\`](#useboolean), [\`useObjectState\`](#useobjectstate), [\`useArray\`](#usearray), [\`useStateRef\`](#usestateref), [\`useResettableState\`](#useresettablestate), [\`usePrevious\`](#useprevious), [\`useGlobalState\`](#useglobalstate), [\`useDerivedState\`](#usederivedstate), [\`useStateMachine\`](#usestatemachine) |
| Saved state | [\`useLocalStorage\`](#uselocalstorage), [\`useSessionStorage\`](#usesessionstorage), [\`usePersistedState\`](#usepersistedstate), [\`useCookie\`](#usecookie), [\`useURLState\`](#useurlstate) |
| Timing and callbacks | [\`useDebounce\`](#usedebounce), [\`useThrottle\`](#usethrottle), [\`useTimeout\`](#usetimeout), [\`useInterval\`](#useinterval), [\`useEventCallback\`](#useeventcallback) |
| Browser and DOM | [\`useElement\`](#useelement), [\`useElementSize\`](#useelementsize), [\`useWindowSize\`](#usewindowsize), [\`useEventListener\`](#useeventlistener), [\`useClickOutside\`](#useclickoutside), [\`useKeyStroke\`](#usekeystroke), [\`useScroll\`](#usescroll), [\`useIntersectionObserver\`](#useintersectionobserver), [\`useMediaQuery\`](#usemediaquery), [\`useClipboard\`](#useclipboard), [\`useIdle\`](#useidle), [\`useOnlineStatus\`](#useonlinestatus), [\`usePageVisibility\`](#usepagevisibility) |
| Accessibility | [\`useReducedMotion\`](#usereducedmotion), [\`useScrollLock\`](#usescrolllock), [\`useRestoreFocus\`](#userestorefocus), [\`useFocusTrap\`](#usefocustrap), [\`useInert\`](#useinert), [\`useAnnouncer\`](#useannouncer), [\`useRovingTabIndex\`](#userovingtabindex), [\`useFocusVisible\`](#usefocusvisible) |
| Forms | [\`useForm\`](#useform), [\`useField\`](#usefield), [\`useFieldArray\`](#usefieldarray), [\`useWatch\`](#usewatch), [\`useFormState\`](#useformstate), [\`useValidation\`](#usevalidation), [\`useDirtyState\`](#usedirtystate), [\`useAutoSave\`](#useautosave), [\`useMultiStepForm\`](#usemultistepform) |
| Async and reducers | [\`useAsync\`](#useasync), [\`useAsyncReducer\`](#useasyncreducer), [\`createReducerHook\`](#createreducerhook) |
| Context | [\`createStrictContext\`](#createstrictcontext), [\`createSelectableContext\`](#createselectablecontext) |

## What hooks return

- **A single value** when there is one thing to read: \`useDebounce\`, \`useMediaQuery\`, \`useIdle\`.
- **An array** when the hook works like \`useState\` or \`useReducer\`, value first: \`useGlobalState\`, \`useLocalStorage\`, \`useElement\`.
- **An object** when there are named parts, helpers or a status: \`useBoolean\`, \`useAsync\`, \`useClipboard\`.

Take \`ref\` out of an object as you call the hook (\`const { ref, width } = useElementSize()\`). Reading \`size.ref\` while rendering trips React's \`react-hooks/refs\` lint rule.

## State

### useBoolean

A true/false value. Returns \`value\`, \`setValue\`, \`setTrue\`, \`setFalse\` and \`toggle\`.

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Details() {
  const open = useBoolean();

  return (
    <>
      <button onClick={open.toggle}>Details</button>
      {open.value && <p>Here they are.</p>}
    </>
  );
}
\`\`\`

### useObjectState

State for a plain object. Updates are merged in, one level deep. Returns \`[state, update, reset]\`.

\`\`\`tsx
import { useObjectState } from '@koiwu/react-hooklink';

export function Profile() {
  const [user, updateUser, resetUser] = useObjectState({ name: '', age: 0 });

  return (
    <>
      <input value={user.name} onChange={(e) => updateUser({ name: e.target.value })} />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Age: {user.age}</button>
      <button onClick={resetUser}>Reset</button>
    </>
  );
}
\`\`\`

### useArray

State for a list. Returns \`items\`, \`setItems\`, \`push\`, \`updateAt\`, \`removeAt\`, \`clear\` and \`reset\`.

\`\`\`tsx
import { useArray } from '@koiwu/react-hooklink';

export function Todos() {
  const { items, push, removeAt } = useArray<string>();

  return (
    <>
      <button onClick={() => push('New task')}>Add</button>
      <ul>
        {items.map((item, i) => (
          <li key={i} onClick={() => removeAt(i)}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

### useStateRef

Like \`useState\`, plus a read-only ref that has the new value as soon as you set it. Returns \`[state, setState, ref]\`.

\`\`\`tsx
import { useStateRef } from '@koiwu/react-hooklink';

export function Counter() {
  const [count, setCount, countRef] = useStateRef(0);

  const add = () => {
    setCount(countRef.current + 1);
    console.log(countRef.current); // already the new number
  };

  return <button onClick={add}>{count}</button>;
}
\`\`\`

### useResettableState

Like \`useState\`, plus a way back. Returns \`[value, setValue, reset]\`.

\`\`\`tsx
import { useResettableState } from '@koiwu/react-hooklink';


export function Search() {
  const [query, setQuery, reset] = useResettableState('');

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <button onClick={reset}>Clear</button>
    </>
  );
}
\`\`\`

### usePrevious

The value from before the latest change, or \`undefined\` before any change. Pass a primitive or memoized value.

\`\`\`tsx
import { usePrevious } from '@koiwu/react-hooklink';


export function Price({ amount }: { amount: number }) {
  const before = usePrevious(amount);

  return (
    <p>
      {amount} {before !== undefined && <del>{before}</del>}
    </p>
  );
}
\`\`\`

### useGlobalState

Like \`useState\`, shared by every component that uses the same key. The first initial value to reach the screen wins, so give each key one initial value and one type. The value lasts until the page reloads.

\`\`\`tsx
import { useGlobalState } from '@koiwu/react-hooklink';

function AddButton() {
  const [, setCount] = useGlobalState('cart', 0);
  return <button onClick={() => setCount((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [count] = useGlobalState('cart', 0);
  return <span>{count}</span>;
}

export function Shop() {
  return (
    <>
      <AddButton />
      <CartBadge />
    </>
  );
}
\`\`\`

### useDerivedState

Reads something computed from a \`useGlobalState\` value and re-renders only when that result changes. Returns \`[result, setValue]\`, where \`setValue\` replaces the whole value. If the selector builds a new object or array, pass a fourth argument that says when two results are equal.

\`\`\`tsx
import { useDerivedState } from '@koiwu/react-hooklink';


// Re-renders when the cart becomes empty or stops being empty, not on every item.
export function CartBadge() {
  const [hasItems] = useDerivedState('cart', [], (items: string[]) => items.length > 0);

  return hasItems ? <span>●</span> : null;
}

// Changes the cart without ever re-rendering for it.
export function AddApple() {
  const [, setCart] = useDerivedState('cart', [] as string[], () => null);

  return <button onClick={() => setCart((items) => [...items, 'apple'])}>Add apple</button>;
}
\`\`\`

### useStateMachine

State that changes only along the transitions you list. Returns \`state\`, \`send\`, \`can\` and \`reset\`. An event the current state does not handle is ignored. The definition is read once; if you declare it outside the component, add \`as const\`.

\`\`\`tsx
import { useStateMachine } from '@koiwu/react-hooklink';


export function Upload() {
  const upload = useStateMachine({
    initial: 'idle',
    states: {
      idle: { start: 'sending' },
      sending: { finish: 'done', fail: 'idle' },
      done: {},
    },
  });

  return (
    <button disabled={!upload.can('start')} onClick={() => upload.send('start')}>
      {upload.state}
    </button>
  );
}
\`\`\`

### useLocalStorage

Like \`useState\`, saved in \`localStorage\` as JSON and kept in step across components and tabs. Returns \`[value, setValue, remove]\`. The initial value is used when nothing is saved or the saved text is not valid JSON. The shape of saved data is not checked. If the browser refuses a save or a removal, the change stays in memory until something newer is saved, and is lost when the page closes. A refused removal only hides the value on this page: it is still saved in the browser and comes back after a reload, so do not take a cleared screen as proof that something was deleted.

Values come back as JSON leaves them: a \`Date\` returns as a string, and a \`Map\` or \`Set\` as an empty object.

\`\`\`tsx
import { useLocalStorage } from '@koiwu/react-hooklink';

export function ThemeToggle() {
  const [theme, setTheme, forgetTheme] = useLocalStorage('theme', 'light');

  return (
    <>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>
      <button onClick={forgetTheme}>Forget</button>
    </>
  );
}
\`\`\`

### useSessionStorage

Like \`useLocalStorage\`, but the value lasts only as long as the browser tab.

\`\`\`tsx
import { useSessionStorage } from '@koiwu/react-hooklink';


export function Wizard() {
  const [step, setStep] = useSessionStorage('step', 1);

  return <button onClick={() => setStep((current) => current + 1)}>Step {step}</button>;
}
\`\`\`

### usePersistedState

Like \`useLocalStorage\`, with a storage of your choice: anything with \`getItem\`, \`setItem\` and \`removeItem\` that works without waiting. Declare it outside the component, or keep it in \`useMemo\` if it depends on props. A new key or a new storage starts from the initial value passed with it. \`window.localStorage\` and \`window.sessionStorage\` passed in are treated as the very ones \`useLocalStorage\` and \`useSessionStorage\` use. Keep the provider, and an initial value that is an object, outside the component: written inline, each render makes a new one, so until something is saved the value is a new object on every render.

\`\`\`tsx
import { usePersistedState, type StorageProvider } from '@koiwu/react-hooklink';


const memory = new Map<string, string>();
const storage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

export function Draft() {
  const [draft, setDraft] = usePersistedState('draft', '', { storage });

  return <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />;
}
\`\`\`

### useURLState

State kept in a query parameter such as \`?tab=billing\`, so it can be shared as a link. Returns \`[value, setValue, remove]\`. Values are strings. Pass \`{ push: true }\` to make each change a history entry. Changes a router makes itself show up on its next render.

\`\`\`tsx
import { useURLState } from '@koiwu/react-hooklink';


export function Tabs() {
  const [tab, setTab] = useURLState('tab', 'profile');

  return <button onClick={() => setTab('billing')}>{tab}</button>;
}
\`\`\`

### useCookie

Reads, sets and removes a cookie. Returns \`[value, set, remove]\`. Options for \`set\` are \`maxAge\` (seconds), \`path\`, \`domain\`, \`sameSite\` and \`secure\`. To remove a cookie, pass the same \`path\` and \`domain\` you set it with.

Changes made through the hook update every component using it. \`HttpOnly\` cookies are invisible to JavaScript, so this is not for auth tokens.

Where cookies are blocked, the value stays \`undefined\`. Setting or removing throws if the name, path, domain or \`sameSite\` contains \`;\` or a control character, or the name contains \`=\`. Setting also throws on a \`maxAge\` that cannot be written as whole seconds, such as \`NaN\` or \`Infinity\`; a fraction is rounded down.

\`\`\`tsx
import { useCookie } from '@koiwu/react-hooklink';

export function Language() {
  const [language, setLanguage, removeLanguage] = useCookie('language');

  return (
    <>
      <p>Language: {language ?? 'not set'}</p>
      <button onClick={() => setLanguage('en', { maxAge: 60 * 60 * 24 * 365 })}>English</button>
      <button onClick={() => removeLanguage()}>Clear</button>
    </>
  );
}
\`\`\`

## Timing and callbacks

### useDebounce

Returns a value once it has stopped changing for the given time. Pass a primitive or memoized value: a new object on every render never settles.

\`\`\`tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

export function Search() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Searching for: {query}</p>
    </>
  );
}
\`\`\`

### useThrottle

Follows a value, but changes at most once per interval. The latest value always arrives. Pass a primitive or memoized value.

\`\`\`tsx
import { useState } from 'react';
import { useThrottle } from '@koiwu/react-hooklink';


export function Slider() {
  const [value, setValue] = useState(0);
  const slow = useThrottle(value, 200);

  return (
    <>
      <input type="range" value={value} onChange={(event) => setValue(Number(event.target.value))} />
      <p>Sent: {slow}</p>
    </>
  );
}
\`\`\`

### useTimeout

Runs a function once after a delay. Pass \`null\` to cancel. A new function does not restart the timer.

\`\`\`tsx
import { useBoolean, useTimeout } from '@koiwu/react-hooklink';

export function Toast() {
  const open = useBoolean(true);
  useTimeout(open.setFalse, open.value ? 3000 : null);

  return open.value ? <p>Saved!</p> : null;
}
\`\`\`

### useInterval

Runs a function repeatedly. Pass \`null\` to pause.

\`\`\`tsx
import { useState } from 'react';
import { useBoolean, useInterval } from '@koiwu/react-hooklink';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return <button onClick={running.toggle}>{seconds}s</button>;
}
\`\`\`

### useEventCallback

A function that keeps the same identity but always sees the latest values. Call it from event handlers and effects, not during render.

\`\`\`tsx
import { memo, useState } from 'react';
import { useEventCallback } from '@koiwu/react-hooklink';

const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  return <button onClick={onSend}>Send</button>;
});

export function Chat() {
  const [text, setText] = useState('');
  // The same function on every render, so SendButton does not re-render as you type.
  const send = useEventCallback(() => alert(text));

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SendButton onSend={send} />
    </>
  );
}
\`\`\`

## Browser and DOM

### useElement

A callback ref that keeps the DOM node in state, so your component knows when the node appears. Use it wherever another hook asks for an element.

\`\`\`tsx
import { useEffect } from 'react';
import { useBoolean, useElement } from '@koiwu/react-hooklink';

export function Rename() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  // Runs when the input appears.
  useEffect(() => input?.focus(), [input]);

  return editing.value ? <input ref={inputRef} /> : <button onClick={editing.setTrue}>Rename</button>;
}
\`\`\`

### useEventListener

Adds an event listener and removes it for you. Leave the target out to listen on \`window\`, or pass an element from \`useElement\`. A \`null\` target means "not there yet". A fourth argument takes the usual \`addEventListener\` options, \`signal\` included.

\`\`\`tsx
import { useState } from 'react';
import { useElement, useEventListener } from '@koiwu/react-hooklink';

export function Status() {
  const [online, setOnline] = useState(true);
  useEventListener('online', () => setOnline(true));
  useEventListener('offline', () => setOnline(false));

  const [box, boxRef] = useElement<HTMLDivElement>();
  useEventListener('dblclick', () => alert('Double-clicked'), box);

  return <div ref={boxRef}>{online ? 'Online' : 'Offline'}</div>;
}
\`\`\`

### useClickOutside

Calls a function when the user presses outside an element. Put the returned ref on that element, and include the button that opens a menu inside it. Content rendered through a portal counts as outside.

\`\`\`tsx
import { useBoolean, useClickOutside } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(open.setFalse);

  return (
    <div ref={ref}>
      <button onClick={open.toggle}>Menu</button>
      {open.value && <p>Settings</p>}
    </div>
  );
}
\`\`\`

### useKeyStroke

Calls a function when a key or combination is pressed, such as \`'esc'\`, \`'ctrl+k'\` or \`['mod+s', '?']\`. \`mod\` means Ctrl or Cmd. Options are \`target\`, \`preventDefault\` and \`ignoreInputs\`.

\`\`\`tsx
import { useBoolean, useKeyStroke } from '@koiwu/react-hooklink';

export function Editor() {
  const help = useBoolean();
  useKeyStroke('mod+s', () => console.log('save'), { preventDefault: true });
  useKeyStroke('?', help.setTrue, { ignoreInputs: true });
  useKeyStroke('esc', help.setFalse);

  return help.value ? <p>Ctrl/Cmd+S saves.</p> : <textarea />;
}
\`\`\`

### useScroll

The scroll position of the page, or of an element. Updates at most every 100 ms; change that with the second argument.

\`\`\`tsx
import { useElement, useScroll } from '@koiwu/react-hooklink';

export function ScrollInfo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <>
      <p>
        Page: {page.y}px. Panel: {inside.y}px.
      </p>
      <div ref={panelRef} style={{ height: 100, overflow: 'auto' }}>
        <div style={{ height: 500 }} />
      </div>
    </>
  );
}
\`\`\`

### useMediaQuery

Whether a CSS media query matches. The optional second argument is the answer to use during server rendering.

\`\`\`tsx
import { useMediaQuery } from '@koiwu/react-hooklink';

export function Layout() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <p>
      {wide ? 'Wide' : 'Narrow'} screen, {dark ? 'dark' : 'light'} theme
    </p>
  );
}
\`\`\`

### useElementSize

The size of an element, border included. Returns \`ref\`, \`width\` and \`height\`.

\`\`\`tsx
import { useElementSize } from '@koiwu/react-hooklink';


export function Panel() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <div ref={ref}>
      {width} × {height}
    </div>
  );
}
\`\`\`

### useWindowSize

The size of the window. Returns \`width\` and \`height\`.

\`\`\`tsx
import { useWindowSize } from '@koiwu/react-hooklink';


export function Layout() {
  const { width } = useWindowSize();

  return <p>{width < 600 ? 'Narrow' : 'Wide'}</p>;
}
\`\`\`

### useIntersectionObserver

Whether an element is in view. Returns \`ref\`, \`isIntersecting\` and the latest \`entry\`. Options are \`root\`, \`rootMargin\` and \`threshold\`.

\`\`\`tsx
import { useIntersectionObserver } from '@koiwu/react-hooklink';


export function LazyChart() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });

  return <div ref={ref}>{isIntersecting ? 'Chart' : 'Waiting'}</div>;
}
\`\`\`

### useClipboard

Copies text. Returns \`copy\`, \`copied\` (true for two seconds by default) and \`error\`, which describe the latest copy. Browsers allow this only on secure pages, usually in response to a click.

\`\`\`tsx
import { useClipboard } from '@koiwu/react-hooklink';


export function CopyLink({ url }: { url: string }) {
  const { copy, copied } = useClipboard();

  return <button onClick={() => copy(url)}>{copied ? 'Copied' : 'Copy link'}</button>;
}
\`\`\`

### useIdle

\`true\` once the user has done nothing for the given time (one minute by default).

\`\`\`tsx
import { useIdle } from '@koiwu/react-hooklink';


export function Status() {
  const away = useIdle(5 * 60_000);

  return <p>{away ? 'Away' : 'Here'}</p>;
}
\`\`\`

### useOnlineStatus

Whether the browser believes it is online. \`true\` can still mean the network leads nowhere.

\`\`\`tsx
import { useOnlineStatus } from '@koiwu/react-hooklink';


export function Offline() {
  return useOnlineStatus() ? null : <p>You are offline.</p>;
}
\`\`\`

### usePageVisibility

\`false\` while the tab is hidden, for example to pause work.

\`\`\`tsx
import { usePageVisibility, useInterval } from '@koiwu/react-hooklink';


export function Refresh({ load }: { load: () => void }) {
  useInterval(load, usePageVisibility() ? 5000 : null);

  return null;
}
\`\`\`

## Accessibility

Hooks for focus, announcements, motion and keyboard navigation. They add no ARIA of their own: give a dialog its \`role\` and \`aria-modal\`, and a toolbar its \`role="toolbar"\`.

**For a modal, use a native \`<dialog>\` opened with \`showModal()\` first.** The browser traps focus, makes the rest of the page inert, closes on Escape and returns focus. These hooks are for what it does not cover: custom menus, popovers and drawers, code that cannot move to \`<dialog>\` yet, and the pieces around a dialog, such as announcements and arrow-key navigation.

For a custom modal, combine \`useFocusTrap\` (which also returns focus when the modal closes), \`useInert\` and \`useScrollLock\`. Both of the first two give back a ref, so put them on the same element with one small callback. In a browser without \`inert\`, the trap still keeps Tab inside.

\`\`\`tsx
import { useCallback } from 'react';
import {
  useBoolean,
  useFocusTrap,
  useInert,
  useKeyStroke,
  useScrollLock,
} from '@koiwu/react-hooklink';

export function Modal() {
  const open = useBoolean();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <>
      <button onClick={open.setTrue}>Delete</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Delete this file?">
          <button onClick={open.setFalse}>Cancel</button>
          <button onClick={open.setFalse}>Delete</button>
        </div>
      )}
    </>
  );
}
\`\`\`

If one modal can open another, turn the older one's Escape key off while the newer is open, so that Escape closes only the newest: \`useKeyStroke('esc', close, { target: covered ? null : undefined })\`, where \`covered\` is \`true\` while the newer modal is open.

### useReducedMotion

\`true\` when the user has asked their system for less motion (\`prefers-reduced-motion: reduce\`). On the server it returns its argument, which is \`true\` by default: the page starts calm, and a visitor with no preference sees motion begin once it loads.

\`\`\`tsx
import { useReducedMotion } from '@koiwu/react-hooklink';

export function Welcome() {
  const reduced = useReducedMotion();

  return <h1 className={reduced ? 'title' : 'title slide-in'}>Welcome back</h1>;
}
\`\`\`

### useScrollLock

Stops the page scrolling while \`locked\` is \`true\` (the default), and keeps it from jumping sideways when the scrollbar goes. Scrolling inside the modal still works. Locks can overlap, and the page unlocks when the last one lets go. It does not support vertical writing modes, and has not been checked on iOS Safari, which handles page scrolling differently.

\`\`\`tsx
import { useBoolean, useScrollLock } from '@koiwu/react-hooklink';

export function Drawer() {
  const open = useBoolean();
  useScrollLock(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Details</button>
      {open.value && (
        <aside aria-label="Details">
          <button onClick={open.setFalse}>Close</button>
        </aside>
      )}
    </>
  );
}
\`\`\`

### useRestoreFocus

Returns focus to where it was when \`active\` turned on, once it turns off or the component unmounts, if that element is still on the page. The element is the one the user pressed or that had focus as \`active\` turned on: a press counts first, because Safari does not focus a button when it is clicked, and that only works if the hook is already mounted when the press happens. Pass \`returnTo\` when neither is right, such as for a menu opened with a shortcut. \`preventScroll\` stops the browser scrolling to the element, and \`keepMovedFocus\` leaves focus alone when the user has already moved it somewhere visible.

\`\`\`tsx
import { useBoolean, useRestoreFocus } from '@koiwu/react-hooklink';

export function Rename() {
  const open = useBoolean();
  useRestoreFocus(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useFocusTrap

Keeps Tab and Shift+Tab inside an element while \`active\` is \`true\`. Put the returned ref on the container. Focus moves in when it turns on, unless it is already inside (an \`autoFocus\` field stays focused), and goes back when it turns off. Set \`initialFocus\` to \`'container'\` or \`false\` to start somewhere else, \`restoreFocus: false\` to leave focus where it ends up, and \`returnTo\` to name where it goes back to.

It copes with radio groups (only buttons with the same, non-empty \`name\` are a group), with the focused element being removed or disabled (focus moves to its neighbour), and with traps inside traps: only the newest one acts. Content that a modal opens into another part of the page, such as a select menu, counts as outside unless you mark it \`data-hooklink-keep\` or name it with \`keep\`. It does not enter shadow DOM or cross-origin frames, and it treats a positive \`tabindex\` as \`0\`. It does not close anything on Escape: use \`useKeyStroke\`.

\`\`\`tsx
import { useBoolean, useFocusTrap, useKeyStroke } from '@koiwu/react-hooklink';

export function Invite() {
  const open = useBoolean();
  const ref = useFocusTrap<HTMLDivElement>(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <>
      <button onClick={open.setTrue}>Invite</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Invite">
          <input aria-label="Email" />
          <button onClick={open.setFalse}>Send</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useInert

Makes everything outside an element unreachable by pointer, keyboard and screen reader while \`active\` is \`true\`, using the browser's \`inert\` attribute. Put the returned ref on the modal. Only the content beside it is touched, never what it sits inside.

Elements added behind the modal while it is open are made inert too. A pop-up that the modal opens into another part of the page, such as a menu, needs \`data-hooklink-keep\` or the \`keep\` option (a CSS selector) to stay usable; \`observe: false\` turns the watching off. Live regions made by \`useAnnouncer\` are always left alone. In a browser without \`inert\` this does nothing, so pair it with \`useFocusTrap\`.

\`\`\`tsx
import { useBoolean, useInert } from '@koiwu/react-hooklink';

export function Panel() {
  const open = useBoolean();
  const ref = useInert<HTMLDivElement>(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Settings</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Settings">
          <button onClick={open.setFalse}>Close</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useAnnouncer

Tells screen readers that something changed, such as "3 results" or "Saved", without moving focus. It returns a function that takes the message and, if it cannot wait, \`'assertive'\`. Messages that arrive close together are all added to the page, in order, and one sent twice is added twice, so a screen reader is offered each of them. What it speaks, and how, is up to the screen reader and its settings. Call it from an event handler or an ordinary effect. A message sent from a \`useLayoutEffect\` in a component below the hook is lost when React's \`<Activity>\` shows hidden content again, because that effect runs before the hook's own.

The hidden regions it speaks through are added to the page when the component mounts, so they exist before the first message. Inside a modal, the rest of the page is out of reach of a screen reader: pass the element as \`container\` (for a native \`<dialog>\`, the dialog itself), and give that element child elements, not only text. It does nothing on the server.

\`\`\`tsx
import { useAnnouncer } from '@koiwu/react-hooklink';

export function Save({ save }: { save: () => Promise<void> }) {
  const announce = useAnnouncer();

  return (
    <button
      onClick={() => {
        save().then(
          () => announce('Saved'),
          () => announce('Could not save', 'assertive'),
        );
      }}
    >
      Save
    </button>
  );
}
\`\`\`

### useRovingTabIndex

One Tab stop for a group, with the arrow keys moving between its items: a toolbar, a tab list or a menu. Spread \`getContainerProps()\` on the element around the items and \`getItemProps(index)\` on each item. It returns those two, and \`activeIndex\` and \`setActiveIndex\`.

Options are \`orientation\` (\`'horizontal'\` by default, \`'vertical'\` or \`'both'\`), \`loop\` (on), \`initialIndex\` and \`skipDisabled\`. Home and End jump to the ends, and in a right-to-left page the horizontal arrows swap. A native \`disabled\` item, and one that is hidden (with \`hidden\`, \`inert\` or CSS such as \`display: none\`), is always skipped. An item marked \`aria-disabled="true"\` stays reachable, as a menu needs, unless you set \`skipDisabled\`, as a toolbar usually wants. The arrow keys are left alone inside text fields, selects and editable elements. The active item is tracked by its index: if it is removed, disabled or hidden, the next usable one takes over, so one item always stays tabbable. Give items the indices you pass to \`getItemProps\`, and keep them in the order they appear.

\`\`\`tsx
import { useRovingTabIndex } from '@koiwu/react-hooklink';

export function Toolbar() {
  const { getContainerProps, getItemProps } = useRovingTabIndex<HTMLDivElement>();

  return (
    <div role="toolbar" aria-label="Formatting" {...getContainerProps()}>
      <button {...getItemProps(0)}>Bold</button>
      <button {...getItemProps(1)}>Italic</button>
      <button {...getItemProps(2)} disabled>
        Underline
      </button>
    </div>
  );
}
\`\`\`

### useFocusVisible

Whether the browser would show a focus indicator on an element right now, for what CSS \`:focus-visible\` cannot do, such as showing a hint or drawing your own ring. Put the returned \`ref\` on the element. It reads the browser's own answer when the element gains focus and when a key is pressed, so a click on a button gives \`false\`, a text field \`true\`, and a key press while the button has focus \`true\`. If the browser cannot evaluate \`:focus-visible\`, it returns \`true\`. Only the element itself counts, not what is inside it.

\`\`\`tsx
import { useFocusVisible } from '@koiwu/react-hooklink';

export function Save() {
  const { ref, focusVisible } = useFocusVisible<HTMLButtonElement>();

  return <button ref={ref}>{focusVisible ? 'Save (press Enter)' : 'Save'}</button>;
}
\`\`\`

These hooks are designed toward WCAG 2.2 AA, and are not certified against it. Their tests run in jsdom on React 18 and 19, and in Chromium, Firefox and WebKit, where each test page is also scanned with axe-core. Automated checks find only some problems, so test your own pages with a keyboard and a screen reader.

## Forms

Hooks for forms with no components attached: you keep your own markup. They keep their state outside React, so typing in one field renders only the component that reads that field, however large the form.

- Fields are addressed by path, such as \`'address.city'\` or \`'payments.0.amount'\`. Paths and values are typed from your initial values. A path that is empty, too long or too deep, or that names \`__proto__\`, \`constructor\` or \`prototype\`, throws a \`FormPathError\` instead of writing anywhere.
- Checks run when a field loses focus, then on every change while it shows a message (\`validateOn: 'blur'\`, the default). \`'change'\` checks as people type, and \`'submit'\` only on submit.
- A schema can be anything that follows [Standard Schema](https://standardschema.dev): Zod, Valibot and ArkType need no adapter. Fields hold the schema's input type, and \`onSubmit\` receives its output type. A check that throws or rejects counts as a failure, never as a pass.
- Messages are kept for you to show. Nothing is rendered for you, and nothing about a value or a message is sent to the inspector.

### useForm

Takes the initial values and, if you like, a schema, checks for single fields and an \`onSubmit\`. \`form.field(path)\` gives the props for an input: \`name\`, \`id\`, \`value\`, \`onChange\` (it takes an event or a value), \`onBlur\`, a \`ref\` (so a failed submit can focus the first invalid field in page order) and, while the field shows a message, \`aria-invalid\` and \`aria-describedby\`. Spread \`form.errorProps(path)\` on the element that shows the message, and \`form.formProps\` on the \`<form>\`.

\`\`\`tsx
import { useForm } from '@koiwu/react-hooklink';

type Signup = { email: string; password: string; agree: boolean };

export function SignupForm() {
  const form = useForm<Signup>({
    initialValues: { email: '', password: '', agree: false },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
    onSubmit: async (values, { signal }) => {
      const response = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values), signal });
      if (!response.ok) return { formError: 'We could not sign you up. Try again.' };
    },
  });

  return (
    <form {...form.formProps}>
      <label>
        Email
        <input type="email" {...form.field('email')} />
      </label>
      <p {...form.errorProps('email')}>{form.errors.email}</p>

      <label>
        Password
        <input type="password" {...form.field('password')} />
      </label>

      <label>
        <input type="checkbox" {...form.field('agree', { type: 'checkbox' })} />I agree
      </label>

      {form.formError && <p role="alert">{form.formError}</p>}
      <button disabled={form.submitting}>Sign up</button>
    </form>
  );
}
\`\`\`

Details worth knowing:

- **Checking order.** A field's own \`validate\` runs first, then the schema's issues for that field, then \`validateAsync\`, and only if the others found nothing. \`fields\` keys may use \`*\` for each item of a list: \`'payments.*.amount'\`.
- **Late answers.** Each field's checks are numbered, and a late answer for an older value is dropped. A message you set by hand with \`setError\` while a check was running is kept: the check never replaces something newer than itself, whether it checks one field or the whole form, and while it stands the check (and so a submit) does not pass. A required-field message is shown for a field the values do not have yet, too. Submitting checks everything again and ignores earlier checks that are still running.
- **Submitting.** One submit runs at a time. If a field is invalid, \`onSubmit\` is not called and the first invalid field gets focus. \`onSubmit\` may return \`{ errors, formError }\` to show what the server said. A server message appears only on a field that has not changed since the submit; messages for fields that changed are dropped and counted in \`form.droppedErrors\`, with a message for the form. If \`onSubmit\` throws, \`form.submitError\` holds what it threw. \`signal\` aborts when the form unmounts or is reset.
- **Resetting.** \`form.reset()\` and \`form.reset(values)\` clear everything, and \`form.resetField(path)\` one field. New \`initialValues\` are ignored unless you pass \`reinitialize: true\`, which takes them in without overwriting fields that were edited.

### useField

One field, reading and re-rendering on its own. Use it in a small component for each input of a large form, so that the form component does not render when a field changes. \`props\` goes on a native input, \`errorProps\` on the element that shows the message.

\`\`\`tsx
import { useField, type Form } from '@koiwu/react-hooklink';

type Profile = { name: string; city: string };

export function TextInput({ form, name, label }: { form: Form<Profile>; name: 'name' | 'city'; label: string }) {
  const field = useField(form, name);

  return (
    <label>
      {label}
      <input {...field.props} />
      <span {...field.errorProps}>{field.error}</span>
    </label>
  );
}
\`\`\`

It also returns \`value\`, \`touched\`, \`dirty\`, \`setValue\` and \`blur\`.

### useFieldArray

A list of items, such as payments. Each item has a \`key\` that stays with it when the list is reordered, so use that as the React \`key\`. Messages follow their items: remove the first payment and the message for the second stays with the second.

\`\`\`tsx
import { useFieldArray, useForm } from '@koiwu/react-hooklink';

type Invoice = { payments: { amount: string }[] };

export function Payments() {
  const form = useForm<Invoice>({ initialValues: { payments: [{ amount: '' }] } });
  const payments = useFieldArray(form, 'payments');

  return (
    <form {...form.formProps}>
      {payments.items.map((item) => (
        <div key={item.key}>
          <input aria-label={\`Payment \${item.index + 1}\`} {...form.field(\`payments.\${item.index}.amount\`)} />
          <button type="button" onClick={() => payments.remove(item.index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => payments.append({ amount: '' })}>
        Add a payment
      </button>
    </form>
  );
}
\`\`\`

It also has \`prepend\`, \`insert\`, \`move\`, \`swap\` and \`replace\`. Replacing a list gives its items new keys and new messages.

### useWatch

Reads values from a form and renders again when they change. Give it a path to watch one field, and it renders again for that field alone.

\`\`\`tsx
import { useForm, useWatch } from '@koiwu/react-hooklink';

export function Greeting() {
  const form = useForm({ initialValues: { name: '' } });
  const name = useWatch(form, 'name');

  return (
    <>
      <input aria-label="Name" {...form.field('name')} />
      <p>{name ? \`Hello, \${name}\` : 'Type your name'}</p>
    </>
  );
}
\`\`\`

### useFormState

The form-wide state, for a component that shows it without rendering the form: a submit button, a list of problems, a status line. It returns \`errors\`, \`submitting\`, \`submitCount\`, \`formError\`, \`droppedErrors\` and \`submitError\`, and renders again when a message or the submit state changes, not when a value changes.

\`\`\`tsx
import { useFormState, type Form } from '@koiwu/react-hooklink';

export function SubmitStatus({ form }: { form: Form<{ email: string }> }) {
  const { submitting, errors } = useFormState(form);
  const count = Object.keys(errors).length;

  return <p aria-live="polite">{submitting ? 'Sending…' : count > 0 ? \`\${count} problems to fix\` : ''}</p>;
}
\`\`\`

\`form.fieldId(path)\` gives the \`id\` of a field's input, for a label's \`htmlFor\` or a link to the field.

### useValidation

Checks one value without a form. A sync \`validate\` is answered in the same render. \`validateAsync\` runs after the value stops changing for \`debounce\` milliseconds (300 by default), only when \`validate\` found nothing, and gets an \`AbortSignal\` that fires when the value changes again. An answer for an older value is never shown for a newer one.

\`\`\`tsx
import { useState } from 'react';
import { useValidation } from '@koiwu/react-hooklink';

async function isTaken(name: string, signal: AbortSignal) {
  const response = await fetch(\`/api/names/\${encodeURIComponent(name)}\`, { signal });
  return response.ok;
}

export function Username() {
  const [name, setName] = useState('');
  const { error, validating } = useValidation(name, {
    validate: (value) => (value.length < 3 ? 'Use at least 3 characters' : undefined),
    validateAsync: async (value, signal) => ((await isTaken(value, signal)) ? 'That name is taken' : undefined),
  });

  return (
    <label>
      Username
      <input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={error ? true : undefined} />
      <span aria-live="polite">{validating ? 'Checking…' : error}</span>
    </label>
  );
}
\`\`\`

It returns \`{ error, validating, valid, failed }\`. \`valid\` is never \`true\` while a check is running or when \`enabled\` is \`false\`.

### useDirtyState

Whether a value has changed since it was saved. It compares by content for plain objects, lists and dates (or use \`isEqual\`). \`warnOnLeave: true\` asks the browser to confirm before the page is closed, only while there are unsaved changes.

Pass the value you actually sent to \`markClean\`. Anything typed while the save was running then stays dirty.

\`\`\`tsx
import { useState } from 'react';
import { useDirtyState } from '@koiwu/react-hooklink';

export function Notes() {
  const [text, setText] = useState('');
  const { dirty, markClean } = useDirtyState(text, { warnOnLeave: true });

  async function save() {
    const sent = text;
    await fetch('/api/notes', { method: 'PUT', body: sent });
    markClean(sent);
  }

  return (
    <>
      <textarea aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => void save()} disabled={!dirty}>
        Save
      </button>
    </>
  );
}
\`\`\`

Call \`markClean()\` yourself rather than passing it straight to \`onClick\`, which would hand it the event.

### useAutoSave

Saves a value a moment after it stops changing (\`delay\`, 1,000 ms by default). Saves never overlap: a change during a save is sent once, after it, with the latest value. A failed save is not retried: the value that failed is sent again only when it changes (the next change tries again) or when you call \`flush()\`, never by turning \`enabled\` off and on, a new \`delay\` or a render. Turning \`enabled\` off stops everything, a save that was waiting behind the one in flight included, and the save on unmount. Only an explicit \`flush()\` still saves while it is off: you asked for it. It does not save on the first render. When the component unmounts, a save in flight is aborted and nothing more is sent, unless you ask for \`saveOnUnmount: true\`, whose last save is never aborted (which does not send a value again that already failed, and reads the option as it is when the component goes: turning it off earlier saves nothing).

\`\`\`tsx
import { useState } from 'react';
import { useAutoSave } from '@koiwu/react-hooklink';

export function Draft() {
  const [text, setText] = useState('');
  const { status, flush } = useAutoSave(text, async (value, signal) => {
    await fetch('/api/draft', { method: 'PUT', body: value, signal });
  });

  return (
    <>
      <textarea aria-label="Draft" value={text} onChange={(event) => setText(event.target.value)} />
      <p aria-live="polite">{status === 'saving' ? 'Saving…' : status === 'error' ? 'Not saved' : status === 'saved' ? 'Saved' : ''}</p>
      <button onClick={() => void flush()}>Save now</button>
    </>
  );
}
\`\`\`

\`status\` is \`'idle'\`, \`'waiting'\`, \`'saving'\`, \`'saved'\` or \`'error'\`. It also returns \`error\` and \`savedAt\`.

### useMultiStepForm

The position in a form with steps, with a check before a step is left. \`next()\` runs \`validateStep\` and moves on only if it says yes; a check that throws counts as no. \`goTo\` backwards is immediate, and forwards it checks every step on the way, in order, and stops at the first that says no. Going back (or \`goTo\` an earlier step) while a check is running ends that check: its answer is ignored, so a late "yes" cannot move you forward again, and a new \`next()\` is not held up by it.

\`\`\`tsx
import { useForm, useMultiStepForm } from '@koiwu/react-hooklink';

const steps = ['account', 'payment', 'review'] as const;
const fieldsOf = { account: ['email'], payment: ['card'], review: [] } as const;

export function Checkout() {
  const form = useForm({ initialValues: { email: '', card: '' } });
  const wizard = useMultiStepForm(steps, {
    validateStep: (step) => form.validate([...fieldsOf[step]]),
  });

  return (
    <form {...form.formProps}>
      <p>
        Step {wizard.index + 1} of {wizard.count}
      </p>
      {wizard.step === 'account' && <input aria-label="Email" {...form.field('email')} />}
      {wizard.step === 'payment' && <input aria-label="Card" {...form.field('card')} />}
      <button type="button" onClick={wizard.back} disabled={wizard.isFirst}>
        Back
      </button>
      {wizard.isLast ? (
        <button>Place order</button>
      ) : (
        <button type="button" onClick={() => void wizard.next()} disabled={wizard.checking}>
          Next
        </button>
      )}
    </form>
  );
}
\`\`\`

The form's values stay in \`useForm\`, so going back keeps what was typed. \`completed\` lists the steps that passed.

## Async and reducers

### useAsync

Runs an async task on mount and again when the dependencies change. An outdated run is aborted through its \`signal\` and its result ignored. Returns \`data\`, \`error\`, \`loading\` and \`reload\`.

\`data\` is cleared when the dependencies change and kept during \`reload\`. Dependencies must be primitives or memoized values.

\`\`\`tsx
import { useAsync } from '@koiwu/react-hooklink';

async function loadUser(id: string, signal: AbortSignal) {
  const response = await fetch(\`/api/users/\${id}\`, { signal });
  if (!response.ok) throw new Error(response.statusText);
  return (await response.json()) as { name: string };
}

export function User({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync((signal) => loadUser(id, signal), [id]);

  if (loading) return <p>Loading…</p>;
  if (error) return <button onClick={reload}>Try again</button>;
  return <p>{data?.name}</p>;
}
\`\`\`

To have the hooks lint rule check the dependencies of \`useAsync\`, add it to your ESLint config:

\`\`\`js
rules: {
  'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '(useAsync)' }],
}
\`\`\`

### useAsyncReducer

Like \`useReducer\`, but \`dispatch\` also accepts an async function that can dispatch more actions and read the latest state. The third value is \`true\` while any async action is running.

\`\`\`tsx
import { useAsyncReducer } from '@koiwu/react-hooklink';

type State = { name: string };
type Action = { type: 'loaded'; name: string };

const reducer = (state: State, action: Action): State => ({ ...state, name: action.name });

export function Account() {
  const [state, dispatch, pending] = useAsyncReducer(reducer, { name: '' });

  const load = () =>
    dispatch(async (dispatch) => {
      const response = await fetch('/api/me');
      const { name } = (await response.json()) as State;
      dispatch({ type: 'loaded', name });
    });

  return (
    <button onClick={load} disabled={pending}>
      {state.name || 'Load'}
    </button>
  );
}
\`\`\`

### createReducerHook

Builds a reducer hook from plain functions, with typed actions. Each function takes the state first; anything after it becomes the action's arguments. Call it outside your components.

\`\`\`tsx
import { createReducerHook } from '@koiwu/react-hooklink';

const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

export function Counter() {
  const [count, actions] = useCounter();

  return (
    <>
      <button onClick={() => actions.add(5)}>{count}</button>
      <button onClick={actions.reset}>Reset</button>
    </>
  );
}
\`\`\`

## Context

### createStrictContext

A context whose hook throws a clear error when the provider is missing. Returns \`[Provider, useValue]\`.

\`\`\`tsx
import { createStrictContext } from '@koiwu/react-hooklink';

const [ThemeProvider, useTheme] = createStrictContext<'light' | 'dark'>('Theme');

function Label() {
  return <p>Theme: {useTheme()}</p>;
}

export function App() {
  return (
    <ThemeProvider value="dark">
      <Label />
    </ThemeProvider>
  );
}
\`\`\`

### createSelectableContext

A context whose consumers re-render only when the part they select changes. Give the provider a new value instead of mutating the old one. If your selector builds a new object or array, pass a second function that says when two results are equal.

A consumer still re-renders when its parent does, so wrap it in \`memo\` or pass it to the provider as \`children\`.

React can pause a transition partway. If the value is changing, it then redoes the whole update without pausing, so that every component sees the same data, as happens with Redux and Zustand. So:

- A value built while rendering, such as \`value={{ user, count }}\`, is new every time. Build it with \`useMemo\`, so that transitions which do not change it can still pause.
- Write selectors that cope with data that is not there yet, such as \`state.people[id]?.name\`. One that throws here can make React log an error and recover by putting the waiting update on screen at once, loading fallbacks included.

\`\`\`tsx
import { memo, useState } from 'react';
import { createSelectableContext } from '@koiwu/react-hooklink';

interface State {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<State>('Store');

// Re-renders when \`user\` changes, not when \`count\` does.
const UserName = memo(function UserName() {
  return <p>{useStore((state) => state.user)}</p>;
});

export function App() {
  const [state, setState] = useState<State>({ user: 'Koi', count: 0 });

  return (
    <StoreProvider value={state}>
      <button onClick={() => setState({ ...state, count: state.count + 1 })}>{state.count}</button>
      <UserName />
    </StoreProvider>
  );
}
\`\`\`

## Developer tools (experimental)

Hooks that hold a value can report it, as groundwork for Hooklink DevTools. Nothing is collected until something calls \`inspector.enable()\`.

\`inspector.entries()\` lists each one's \`hook\`, \`label\` and \`value\`. It only reports: values are copies, so nothing done to them reaches your app. Getters are never run, and they, functions and page elements appear as short names. The same goes for what an Error, a Map or a Set holds. A value that cannot be copied shows as \`[unreadable]\`. While it is on, those copies hold whatever your hooks do, cookies and saved data included, so call \`enable()\` only in development.

Saved and shared state is named by its key, and context by its name. Name other values with a \`label\`:

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean(false, { label: 'menu open' });

  return <button onClick={open.toggle}>{open.value ? 'Close' : 'Menu'}</button>;
}
\`\`\`

\`label\` works on \`useBoolean\`, \`useObjectState\`, \`useArray\`, \`useStateRef\`, \`useResettableState\`, \`useStateMachine\`, \`useAsync\` (third argument), \`useAsyncReducer\` and hooks made with \`createReducerHook\`. \`inspector\` and \`InspectEntry\` may change in any release.

## Server rendering

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server. Forms render their initial values on the server; a draft is read only after the page has loaded.

## Development

- \`npm test\`: run the tests
- \`npm run test:coverage\`: run the tests and check coverage
- \`npm run test:browser\`: try the built package in Chromium, Firefox and WebKit. Run \`npx playwright install chromium firefox webkit\` once first
- \`npm run typecheck\`: check types
- \`npm run lint\`: check code style and hook rules
- \`npm run build\`: build into \`dist/\`
- \`npm run size\`: after a build, show what each import costs and check the limits

See [RELEASING.md](RELEASING.md) to publish a version, and [CHANGELOG.md](CHANGELOG.md) for what changed.

## Author

Made by [Koiwu Beyan](https://koiwu.com), Senior Front-End / Full-Stack Engineer. Report a bug or ask a question in [GitHub issues](https://github.com/wuuster/koiwu/issues). To get in touch with the developer, see [About the developer](https://wuuster.github.io/hooklink-demo/#about) on the docs site.

## License

[MIT](LICENSE)
`,io=`import * as react from 'react';
import { ReactNode, ReactElement, DependencyList, SetStateAction, FormEvent, KeyboardEvent as KeyboardEvent$1 } from 'react';

interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

type Handlers<S> = Record<string, (state: S, ...args: never[]) => S>;
/** One function per handler, taking the arguments that follow \`state\`. */
type ReducerActions<H> = {
    [K in keyof H]: H[K] extends (state: never, ...args: infer Args) => unknown ? (...args: Args) => void : never;
};
/**
 * Builds a reducer hook from plain functions, one per action. Each function
 * takes the state first; anything after it becomes the action's arguments.
 * Call it outside your components.
 *
 * const useCounter = createReducerHook(0, {
 *   add: (count, amount: number) => count + amount,
 * });
 * const [count, actions] = useCounter();
 * actions.add(5);
 */
declare function createReducerHook<S, H extends Handlers<S>>(initialState: S, handlers: H): (startWith?: S, options?: HookOptions) => readonly [S, ReducerActions<H>];

interface ContextProviderProps<T> {
    value: T;
    children?: ReactNode;
}
/**
 * A context whose hook throws a clear error outside its provider, instead of
 * silently returning a default. Call it outside your components.
 *
 * const [ThemeProvider, useTheme] = createStrictContext<Theme>('Theme');
 */
declare function createStrictContext<T>(name: string): readonly [(props: ContextProviderProps<T>) => ReactElement, () => T];

type UseContextSelector<T> = <R>(selector: (value: T) => R, isEqual?: (previous: R, next: R) => boolean) => R;
/**
 * A context whose consumers re-render only when the part they select changes.
 * Call it outside your components, and give the provider a new value rather
 * than mutating the old one. Pass \`isEqual\` if the selector builds a new object
 * or array and you want to compare its contents.
 *
 * const [StoreProvider, useStore] = createSelectableContext<State>('Store');
 * const name = useStore((state) => state.user.name);
 */
declare function createSelectableContext<T>(name: string): readonly [(props: ContextProviderProps<T>) => ReactElement, UseContextSelector<T>];

/**
 * Experimental: the groundwork for Hooklink DevTools. It may change in any
 * release and is not covered by semantic versioning. It only reports: what it
 * hands out are copies, so nothing done to them reaches your app. While it is
 * on, those copies hold whatever your hooks do, cookies and saved values
 * included, so turn it on only in development.
 */
interface InspectEntry {
    id: number;
    /** The hook that holds the value, such as \`'useBoolean'\`. */
    hook: string;
    /** The \`label\` option, or the key or name the hook was given. */
    label: string | undefined;
    value: unknown;
}
declare const inspector: {
    /** Hooks report nothing until this is called, so call it before the app renders. */
    enable(): void;
    disable(): void;
    entries: () => InspectEntry[];
    subscribe: (listener: () => void) => () => void;
};

type Priority = 'polite' | 'assertive';

interface AnnouncerOptions {
    /**
     * Where to put the live regions. The page's \`body\` by default. Inside a modal
     * (a native \`<dialog>\` opened with \`showModal()\`, or a page made inert), the
     * rest of the page is out of reach of a screen reader, so pass the modal
     * element here. It should have other elements inside it, not only text, which
     * React replaces whole.
     */
    container?: HTMLElement | null;
}
/**
 * Tells screen readers something that changed, such as "3 results" or "Saved",
 * without moving focus. Returns a function that takes the message and, if it
 * cannot wait, \`'assertive'\`, which interrupts what is being read.
 *
 * The regions it speaks through are hidden, and are made for the first message
 * to find them already there. Messages that come close together are all kept,
 * in order, and a message sent twice is added twice. What a screen reader
 * speaks, and how, is up to the screen reader.
 *
 * const announce = useAnnouncer();
 * announce('3 results');
 */
declare function useAnnouncer({ container }?: AnnouncerOptions): (message: string, priority?: Priority) => void;

/** State for a list, with helpers that never mutate the previous array. */
declare function useArray<T>(initialValue?: T[] | (() => T[]), options?: HookOptions): {
    items: T[];
    setItems: react.Dispatch<react.SetStateAction<T[]>>;
    push: (...added: T[]) => void;
    updateAt: (index: number, item: T) => void;
    removeAt: (index: number) => void;
    clear: () => void;
    reset: () => void;
};

interface AsyncState<T> {
    data: T | undefined;
    error: unknown;
    loading: boolean;
    /** Runs the task again, keeping the current data until it finishes. */
    reload: () => void;
}
/**
 * Runs an async task on mount and again whenever \`deps\` change. An outdated run
 * is aborted through its \`signal\`, and its result is ignored.
 *
 * \`data\` always belongs to the current \`deps\`: it is cleared when they change
 * and kept during \`reload\`. \`deps\` must be primitives or memoized values.
 *
 * const { data, loading } = useAsync((signal) => fetchUser(id, signal), [id]);
 */
declare function useAsync<T>(task: (signal: AbortSignal) => Promise<T>, deps?: DependencyList, options?: HookOptions): AsyncState<T>;

type AsyncAction<S, A, R = unknown> = (dispatch: AsyncDispatch<S, A>, getState: () => S) => Promise<R>;
interface AsyncDispatch<S, A> {
    <R>(action: AsyncAction<S, A, R>): Promise<R>;
    (action: A): void;
}
/**
 * Like \`useReducer\`, but \`dispatch\` also accepts an async function, which can
 * dispatch more actions and read the latest state. The reducer stays pure.
 * The third value is \`true\` while any async action is running.
 *
 * dispatch(async (dispatch, getState) => {
 *   const user = await fetchUser(getState().id);
 *   dispatch({ type: 'loaded', user });
 * });
 */
declare function useAsyncReducer<S, A>(reducer: (state: S, action: A) => S, initialState: S | (() => S), options?: HookOptions): readonly [S, AsyncDispatch<S, A>, boolean];

interface AutoSaveOptions<T> {
    /** Milliseconds to wait after the last change. Default 1000. */
    delay?: number;
    /** Turn saving off. Default \`true\`. */
    enabled?: boolean;
    /** Save unsaved changes when the component unmounts. Off by default. That save is never aborted. */
    saveOnUnmount?: boolean;
    /** What counts as already saved. Default: the first value this hook sees. */
    initialValue?: T;
    isEqual?: (a: T, b: T) => boolean;
}
interface AutoSave {
    /** \`waiting\` has changes not yet sent, \`saving\` is in flight, \`error\` means the last save threw. */
    status: 'idle' | 'waiting' | 'saving' | 'saved' | 'error';
    /** What the last save threw. */
    error: unknown;
    /** When the last save finished, as a timestamp. */
    savedAt: number | undefined;
    /** Saves any changes now, after the save in flight, and resolves when that is done. */
    flush: () => Promise<void>;
}
/**
 * Saves a value a moment after it stops changing. Saves never overlap: a change during a save
 * is sent in one more save once the first ends, with the latest value. A failed save is not
 * retried; the next change tries again. Nothing is saved when the component first renders.
 *
 * const { status } = useAutoSave(draft, (draft, signal) => api.save(draft, signal));
 */
declare function useAutoSave<T>(value: T, save: (value: T, signal: AbortSignal) => void | Promise<void>, options?: AutoSaveOptions<T>): AutoSave;

/** A true/false value with helpers to set or flip it. */
declare function useBoolean(initialValue?: boolean | (() => boolean), options?: HookOptions): {
    value: boolean;
    setValue: react.Dispatch<react.SetStateAction<boolean>>;
    setTrue: () => void;
    setFalse: () => void;
    toggle: () => void;
};

/**
 * Calls \`handler\` when the user presses outside an element. Put the returned
 * ref on that element. Include the button that opens a menu inside it, or the
 * same press closes and reopens the menu. Content rendered through a portal
 * counts as outside.
 */
declare function useClickOutside<T extends Element = HTMLElement>(handler: (event: PointerEvent) => void): (node: T | null) => void;

/**
 * Copies text. \`copied\` turns \`true\` for \`resetAfter\` milliseconds after a
 * success, and \`error\` holds what went wrong after a failure. Both describe the
 * latest call to \`copy\`. Browsers allow this only on secure pages, and usually only in response to a click.
 */
declare function useClipboard(resetAfter?: number): {
    copy: (text: string) => Promise<boolean>;
    copied: boolean;
    error: unknown;
};

interface CookieOptions {
    /** Lifetime in seconds, rounded down. Without it the cookie ends with the browser session. */
    maxAge?: number;
    /** Defaults to \`/\`. */
    path?: string;
    domain?: string;
    /** Defaults to \`Lax\`. \`None\` also turns \`secure\` on. */
    sameSite?: 'Strict' | 'Lax' | 'None';
    /** Send over HTTPS only. */
    secure?: boolean;
}
/**
 * Reads, sets and removes a cookie. Changes made through this hook update every
 * component using it; changes made elsewhere show up on the next render.
 * \`HttpOnly\` cookies are invisible to JavaScript, so this is not for auth tokens.
 * Where cookies are blocked, the value stays \`undefined\`.
 *
 * Pass \`serverValue\` when server rendering, using the cookie from the request.
 * To remove a cookie, give the same \`path\` and \`domain\` it was set with.
 */
declare function useCookie(name: string, serverValue?: string): readonly [
    string | undefined,
    (value: string, options?: CookieOptions) => void,
    (options?: CookieOptions) => void
];

/**
 * Returns \`value\` once it has stopped changing for \`delay\` milliseconds.
 * Pass a primitive or memoized value: a new object on every render never settles.
 */
declare function useDebounce<T>(value: T, delay: number): T;

/**
 * Like \`useGlobalState\`, but returns something computed from the value, and
 * re-renders only when that result changes. The setter replaces the whole value.
 * Pass \`isEqual\` if the selector builds a new object or array and you want to
 * compare its contents.
 *
 * const [hasItems, setCart] = useDerivedState('cart', [], (items: string[]) => items.length > 0);
 */
declare function useDerivedState<E, R>(key: string, initialValue: [], selector: (value: E[]) => R, isEqual?: (previous: R, next: R) => boolean): readonly [R, (action: SetStateAction<E[]>) => void];
declare function useDerivedState<T, R>(key: string, initialValue: T | (() => T), selector: (value: T) => R, isEqual?: (previous: R, next: R) => boolean): readonly [R, (action: SetStateAction<T>) => void];

interface DirtyStateOptions<T> {
    /** What counts as unchanged. Default: the first value this hook sees. */
    initialValue?: T;
    /** Ask the browser to confirm before the page is closed or reloaded while there are unsaved changes. Default \`false\`. */
    warnOnLeave?: boolean;
    /** How to compare two values. Default: by content for plain objects, lists and dates. */
    isEqual?: (a: T, b: T) => boolean;
}
interface DirtyState<T> {
    /** The value differs from the saved one. */
    dirty: boolean;
    /** The value that counts as saved. */
    baseline: T;
    /**
     * Counts a value as saved. Pass the value that was actually sent: edits made while the
     * save was running then stay dirty. Without one, the current value counts as saved.
     * Call it as \`markClean()\`; do not pass it straight to \`onClick\`, which would hand it the event.
     */
    markClean: (savedValue?: T) => void;
}
/**
 * Whether a value has changed since it was last saved.
 *
 * const { dirty, markClean } = useDirtyState(draft, { warnOnLeave: true });
 */
declare function useDirtyState<T>(value: T, options?: DirtyStateOptions<T>): DirtyState<T>;

/**
 * A callback ref that keeps the DOM node in state, so your component re-renders
 * when the node appears or goes away.
 *
 * const [element, ref] = useElement<HTMLDivElement>();
 * return <div ref={ref} />;
 */
declare function useElement<T extends Element = HTMLElement>(): readonly [
    T | null,
    (node: T | null) => void
];

interface Size {
    width: number;
    height: number;
}
/** The size of the window in pixels. Zero during server rendering. */
declare function useWindowSize(): Size;

/**
 * The size of an element, border included. Put \`ref\` on the element. Zero until
 * the first measurement.
 *
 * const { ref, width, height } = useElementSize<HTMLDivElement>();
 */
declare function useElementSize<T extends Element = HTMLElement>(): Size & {
    ref: (node: T | null) => void;
};

/**
 * Returns a function that never changes identity but always runs the latest
 * \`callback\`. Call it from event handlers and effects, not during render.
 */
declare function useEventCallback<Args extends unknown[], Result>(callback: (...args: Args) => Result): (...args: Args) => Result;

/**
 * Adds an event listener and removes it when the component unmounts.
 *
 * Leave \`target\` out to listen on \`window\`. Pass \`null\` while the target does
 * not exist yet, for example the first value from \`useElement\`.
 */
declare function useEventListener<K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void, target?: Window | null, options?: AddEventListenerOptions): void;
declare function useEventListener<K extends keyof DocumentEventMap>(type: K, handler: (event: DocumentEventMap[K]) => void, target: Document | null, options?: AddEventListenerOptions): void;
declare function useEventListener<K extends keyof HTMLElementEventMap>(type: K, handler: (event: HTMLElementEventMap[K]) => void, target: HTMLElement | null, options?: AddEventListenerOptions): void;
declare function useEventListener(type: string, handler: (event: Event) => void, target: EventTarget | null | undefined, options?: AddEventListenerOptions): void;

/** A value that has no fields of its own to name in a path. */
type Leaf = string | number | boolean | bigint | symbol | null | undefined | Date | Blob | ((...args: never[]) => unknown);
type Down = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
/**
 * Every path to a field of \`T\`, such as \`'address.city'\` or \`'payments.0.amount'\`.
 * Past \`Depth\` levels (default 8) it falls back to \`string\`, which keeps the
 * type checker fast for very large or recursive types.
 */
type Path<T, Depth extends number = 8> = [Depth] extends [never] ? string : 0 extends 1 & T ? string : T extends Leaf ? never : T extends readonly (infer Item)[] ? \`\${number}\` | (Item extends Leaf ? never : \`\${number}.\${Path<Item, Down[Depth]>}\`) : {
    [Key in keyof T & string]: NonNullable<T[Key]> extends Leaf ? Key : Key | \`\${Key}.\${Path<NonNullable<T[Key]>, Down[Depth]>}\`;
}[keyof T & string];
type Step<T, Key extends string> = T extends readonly (infer Item)[] ? Key extends \`\${number}\` ? Item : never : Key extends keyof T ? T[Key] : never;
/** The type of the value at \`P\` in \`T\`. \`unknown\` when \`P\` is only known to be a string. */
type PathValue<T, P extends string> = string extends P ? unknown : P extends \`\${infer Head}.\${infer Rest}\` ? PathValue<Step<NonNullable<T>, Head>, Rest> : Step<NonNullable<T>, P>;
/** Thrown when a path cannot be used: a bad segment, or a place a value cannot be written. */
declare class FormPathError extends Error {
    constructor(message: string);
}

interface StandardSchema<Input = unknown, Output = Input> {
    readonly '~standard': {
        readonly version: 1;
        readonly vendor: string;
        readonly validate: (value: unknown) => StandardResult<Output> | Promise<StandardResult<Output>>;
        readonly types?: {
            readonly input: Input;
            readonly output: Output;
        } | undefined;
    };
}
type StandardResult<Output> = {
    readonly value: Output;
    readonly issues?: undefined;
} | {
    readonly issues: readonly StandardIssue[];
};
interface StandardIssue {
    readonly message: string;
    readonly path?: readonly (PropertyKey | {
        readonly key: PropertyKey;
    })[] | undefined;
}
interface FieldRules<Values = unknown> {
    /** Checked first, and at once. Return a message when the value is not acceptable. */
    validate?: (value: unknown, values: Values) => string | undefined | void;
    /** Checked only when the other checks pass. Its \`signal\` is aborted when a newer check starts. */
    validateAsync?: (value: unknown, values: Values, signal: AbortSignal) => Promise<string | undefined | void>;
}
type ValidateOn = 'change' | 'blur' | 'submit';
interface SubmitResult {
    /** Messages from the server, by field path. They show only where the field has not changed since the submit. */
    errors?: Readonly<Record<string, string>>;
    /** A message about the form as a whole. */
    formError?: string;
}
interface FormMessages {
    /** Shown when a check throws or rejects: a check that could not run never counts as passing. */
    validationFailed?: string;
    /** Shown when some server errors no longer apply because their fields changed. */
    staleErrors?: (count: number) => string;
}
interface StoreConfig {
    schema?: StandardSchema<never, unknown> | undefined;
    fields?: Readonly<Record<string, FieldRules<never>>> | undefined;
    validateOn: ValidateOn;
    messages: FormMessages | undefined;
    onSubmit?: ((values: never, context: {
        signal: AbortSignal;
    }) => unknown) | undefined;
}
interface FormMeta {
    submitting: boolean;
    submitCount: number;
    submitted: boolean;
    formError: string | undefined;
    droppedErrors: number;
    /** What the last \`onSubmit\` threw, if it threw. Never shown by the inspector. */
    submitError: unknown;
}
declare function createFormStore<Values extends object>(initialValues: Values): {
    validateField: (path: string) => Promise<void>;
    validate: (paths?: readonly string[]) => Promise<{
        ok: boolean;
        output: unknown;
        snapshot: unknown;
        keysSnapshot: Map<string, string[]>;
    }>;
    submit: () => Promise<boolean>;
    register: (path: string) => (element: HTMLElement | null) => void;
    focusFirstInvalid: () => boolean;
    focusField: (path: string) => boolean;
    isSubmitting: () => boolean;
    abortSubmit(): void;
    append: (path: string, value: unknown) => void;
    prepend: (path: string, value: unknown) => void;
    insert: (path: string, index: number, value: unknown) => void;
    remove: (path: string, index: number) => void;
    move: (path: string, from: number, to: number) => void;
    swap: (path: string, a: number, b: number) => void;
    replace: (path: string, next: readonly unknown[]) => void;
    subscribe: (listener: () => void) => () => void;
    configure(next: StoreConfig): void;
    getValues: () => Values;
    getInitialValues: () => Values;
    getValue: (path: string) => unknown;
    getErrors: () => Readonly<Record<string, string>>;
    getMeta: () => FormMeta;
    getError: (path: string) => string | undefined;
    isTouched: (path: string) => boolean;
    isDirty: (path?: string) => boolean;
    keysOf(path: string): string[];
    idOf: (path: string) => string;
    elementOf: (path: string) => HTMLElement | undefined;
    versionOf: (kind: "v" | "e" | "t", id: string) => number;
    fieldVersion: (path: string) => number;
    valueVersion: (path: string) => number;
    allValuesVersion: () => number;
    errorsVersion: () => number;
    metaVersion: () => number;
    setValue: (path: string, value: unknown, validateAfter?: boolean) => void;
    setError: (path: string, text: string | undefined) => void;
    touch: (path: string) => void;
    blur: (path: string) => void;
    reset: (next?: Values) => void;
    resetField: (path: string) => void;
    reinitialize: (next: Values) => void;
};
type FormStore<Values extends object = object> = ReturnType<typeof createFormStore<Values>>;

interface FormOptions<Input extends object, Output = Input> {
    initialValues: Input;
    /** Any Standard Schema: Zod, Valibot, ArkType and others. Fields hold its input type; \`onSubmit\` gets its output type. */
    schema?: StandardSchema<Input, Output>;
    /**
     * Checks for single fields, by path. Use \`*\` for each item of a list, as in \`'payments.*.amount'\`.
     * A field's own checks run before the schema, and a sync message skips the async check.
     */
    fields?: Readonly<Record<string, FieldRules<Input>>>;
    /** When a field is checked: \`'blur'\` (default; then on every change once it shows an error), \`'change'\` or \`'submit'\`. */
    validateOn?: ValidateOn;
    onSubmit?: (values: Output, context: {
        signal: AbortSignal;
    }) => void | SubmitResult | Promise<void | SubmitResult>;
    /** Take new \`initialValues\` in when they change, keeping fields that were edited. Default: ignore them. */
    reinitialize?: boolean;
    messages?: FormMessages;
    /** A name for this form in developer tools. Only counts are reported, never values or messages. */
    label?: string;
}
interface FieldOptions {
    /** \`'checkbox'\` gives \`checked\` (a boolean); \`'radio'\` gives \`checked\` for the \`value\` below. */
    type?: 'checkbox' | 'radio';
    /** For a radio: the value this radio stands for. */
    value?: string;
    /** Keep a number instead of text. An empty field becomes \`undefined\`. Money should stay text. */
    valueAsNumber?: boolean;
}
interface FieldProps {
    id: string;
    name: string;
    value?: string | readonly string[];
    checked?: boolean;
    /** Takes an event from an input, or a value. */
    onChange: (eventOrValue: unknown) => void;
    onBlur: () => void;
    ref: (element: HTMLElement | null) => void;
    'aria-invalid'?: true;
    'aria-describedby'?: string;
}
interface ErrorProps {
    id: string;
    'aria-live': 'polite';
}
interface Form<Input extends object> {
    /** The messages by field path, such as \`errors['payments.0.amount']\`. */
    readonly errors: Readonly<Record<string, string>>;
    readonly submitting: boolean;
    readonly submitCount: number;
    /** A message about the form as a whole. */
    readonly formError: string | undefined;
    /** What \`onSubmit\` threw, if it threw. */
    readonly submitError: unknown;
    /** Server messages left out because their fields changed after the submit. */
    readonly droppedErrors: number;
    /** Spread on the \`<form>\`. */
    readonly formProps: {
        onSubmit: (event?: FormEvent) => void;
        noValidate: true;
    };
    /**
     * Props for an input. The component that calls this renders again when the fields it
     * reads change, so use \`useField\` in a small component for large forms.
     */
    field: <P extends Path<Input>>(path: P, options?: FieldOptions) => FieldProps;
    /** Spread on the element that shows the field's message. It is the target of the input's \`aria-describedby\`. */
    errorProps: (path: Path<Input>) => ErrorProps;
    getValues: () => Input;
    getValue: <P extends Path<Input>>(path: P) => PathValue<Input, P>;
    setValue: <P extends Path<Input>>(path: P, value: PathValue<Input, P>) => void;
    setError: (path: Path<Input>, message: string | undefined) => void;
    /** Checks the given fields, or all of them, and focuses the first invalid one. Resolves to whether all passed. */
    validate: (paths?: readonly Path<Input>[]) => Promise<boolean>;
    /** Checks everything, then calls \`onSubmit\`. One submit runs at a time. Resolves to whether it went through. */
    submit: () => Promise<boolean>;
    reset: (values?: Input) => void;
    resetField: (path: Path<Input>) => void;
    focus: (path: Path<Input>) => boolean;
    /** The \`id\` of the input that \`field(path)\` gives, for a label's \`htmlFor\` or a link to the field. */
    fieldId: (path: Path<Input>) => string;
    isDirty: (path?: Path<Input>) => boolean;
    /** @internal Shared with \`useField\`, \`useWatch\` and \`useFieldArray\`. */
    readonly store: FormStore<Input>;
    /** @internal */
    readonly idBase: string;
}
/**
 * Form state outside React: only the components that read a field render when it changes.
 * Fields are checked when they lose focus, then on every change while they show a message.
 */
declare function useForm<Input extends object, Output = Input>(options: FormOptions<Input, Output>): Form<Input>;

interface UseField<Value> {
    value: Value;
    /** The current message for this field, if it has one. */
    error: string | undefined;
    /** Whether the field has lost focus at least once. */
    touched: boolean;
    /** Whether the value differs from the initial value. */
    dirty: boolean;
    setValue: (value: Value) => void;
    /** Marks the field as touched and checks it, as leaving it does. */
    blur: () => void;
    /** Props to spread on a native input, select or textarea. */
    props: FieldProps;
    /** Spread on the element that shows the message; the input's \`aria-describedby\` points at it. */
    errorProps: {
        id: string;
        'aria-live': 'polite';
    };
}
/**
 * One field of a form. The component that calls it renders again when this field's value,
 * message or touched state changes, and not for any other field.
 *
 * const email = useField(form, 'email');
 * <input type="email" {...email.props} />
 */
declare function useField<Input extends object, P extends Path<Input>>(form: Form<Input>, path: P, options?: FieldOptions): UseField<PathValue<Input, P>>;

interface FieldArrayItem {
    /** Stays with the item when the list is reordered. Use it as the React \`key\`. */
    key: string;
    index: number;
}
interface FieldArray<Item> {
    items: readonly FieldArrayItem[];
    length: number;
    append: (item: Item) => void;
    prepend: (item: Item) => void;
    insert: (index: number, item: Item) => void;
    remove: (index: number) => void;
    move: (from: number, to: number) => void;
    swap: (a: number, b: number) => void;
    /** Replaces the whole list. The new items are new items: their messages and keys start over. */
    replace: (items: readonly Item[]) => void;
}
type ListPaths<Input> = {
    [P in Path<Input>]: PathValue<Input, P> extends readonly unknown[] | undefined ? P : never;
}[Path<Input>];
type ItemOf<List> = NonNullable<List> extends readonly (infer Item)[] ? Item : never;
/**
 * A list of items in a form, such as payments. Each item keeps a stable \`key\`, so a message
 * stays with its item when the list is reordered or an earlier item is removed.
 *
 * const payments = useFieldArray(form, 'payments');
 */
declare function useFieldArray<Input extends object, P extends ListPaths<Input>>(form: Form<Input>, path: P): FieldArray<ItemOf<PathValue<Input, P>>>;

interface FocusTrapOptions {
    /**
     * Where focus goes when the trap turns on: the first element Tab stops on
     * (the default), the container itself, or nowhere (\`false\`). Focus that is
     * already inside, such as an \`autoFocus\` element, is left where it is.
     */
    initialFocus?: 'first' | 'container' | false;
    /** Return focus to where it was when the trap turns off. On by default. */
    restoreFocus?: boolean;
    /** Return focus here instead. See \`useRestoreFocus\`. */
    returnTo?: HTMLElement | null;
    /**
     * A CSS selector for elements outside the container that still count as
     * inside, such as a menu rendered into \`body\`. Anything marked
     * \`data-hooklink-keep\` always does.
     */
    keep?: string;
}
/**
 * Keeps Tab and Shift+Tab inside an element while \`active\` is \`true\`. Put the
 * returned ref on the container. Focus moves in when the trap turns on and
 * returns to where it was when it turns off.
 *
 * It does not close anything on Escape (use \`useKeyStroke\`) and adds no ARIA
 * attributes: give a dialog its own \`role="dialog"\` and \`aria-modal\`. Content
 * rendered through a portal counts as outside unless marked \`keep\`. For a
 * modal, prefer a native \`<dialog>\`, or \`useInert\` together with this.
 *
 * const ref = useFocusTrap<HTMLDivElement>(open);
 * return <div ref={ref} role="dialog" aria-modal="true">...</div>;
 */
declare function useFocusTrap<T extends HTMLElement = HTMLElement>(active?: boolean, { initialFocus, restoreFocus, returnTo, keep }?: FocusTrapOptions): (node: T | null) => void;

/**
 * Whether the browser would show a focus indicator on an element right now,
 * for the cases CSS \`:focus-visible\` cannot reach: showing a hint, scrolling
 * the element into view, or drawing a ring of your own.
 *
 * This is the browser's decision, not a guess: after a click a button is
 * focused but not focus-visible, a text field always is, and a key press while
 * an element has focus makes it so. It reads \`:focus-visible\` itself when the
 * element gains focus and when a key is pressed, and is \`false\` on blur. If
 * the browser cannot evaluate that selector, it answers \`true\`, because showing
 * a ring that was not needed is better than hiding one that was.
 *
 * Only the element itself counts, not the elements inside it.
 *
 * const { ref, focusVisible } = useFocusVisible<HTMLButtonElement>();
 * return <button ref={ref}>{focusVisible ? 'Press Enter' : 'Save'}</button>;
 */
declare function useFocusVisible<T extends HTMLElement = HTMLElement>(): {
    ref: (node: T | null) => void;
    focusVisible: boolean;
};

/**
 * Like \`useState\`, but every component using the same \`key\` shares the value.
 * The first \`initialValue\` to reach the screen wins, so give each key one initial
 * value and one type.
 * The value lasts until the page is reloaded.
 */
declare function useGlobalState<T>(key: string, initialValue: T | (() => T)): readonly [T, (action: SetStateAction<T>) => void];

/** \`true\` once the user has done nothing for \`timeout\` milliseconds. */
declare function useIdle(timeout?: number): boolean;

interface InertOptions {
    /**
     * A CSS selector for elements to leave alone, such as a pop-up rendered into
     * \`body\` from inside the modal. Anything marked \`data-hooklink-keep\`, and the
     * live regions made by \`useAnnouncer\`, are always left alone.
     */
    keep?: string;
    /**
     * Also make elements that are added behind the container later inert. On by
     * default. Turn it off only if you cannot mark the pop-ups your modal opens.
     */
    observe?: boolean;
}
/**
 * Makes everything outside an element non-interactive, and hidden from screen
 * readers, while \`active\` is \`true\`, using the browser's \`inert\` attribute.
 * Put the returned ref on the modal. Nothing the modal sits inside is touched,
 * only the content beside it.
 *
 * Something added to the page while the modal is open is made inert too. A
 * pop-up that the modal opens into \`body\`, such as a menu, is one of those:
 * mark it \`data-hooklink-keep\`, or name it with \`keep\`. In a browser without
 * \`inert\` this does nothing, so pair it with \`useFocusTrap\`.
 *
 * const ref = useInert<HTMLDivElement>(open);
 * return <div ref={ref} role="dialog" aria-modal="true">...</div>;
 */
declare function useInert<T extends HTMLElement = HTMLElement>(active?: boolean, { keep, observe }?: InertOptions): (node: T | null) => void;

interface IntersectionOptions {
    /** The scrolling box to measure against. The screen by default. */
    root?: Element | Document | null;
    rootMargin?: string;
    threshold?: number | number[];
}
/**
 * Whether an element is in view. Put \`ref\` on the element.
 *
 * const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.5 });
 */
declare function useIntersectionObserver<T extends Element = HTMLElement>(options?: IntersectionOptions): {
    ref: (node: T | null) => void;
    isIntersecting: boolean;
    entry: IntersectionObserverEntry | undefined;
};

/** Runs \`callback\` every \`delay\` milliseconds. Pass \`null\` to pause. */
declare function useInterval(callback: () => void, delay: number | null): void;

interface KeyStrokeOptions {
    /** Where to listen. Defaults to \`window\`; \`null\` turns the shortcut off. */
    target?: EventTarget | null;
    /** Stop the browser's own action, such as Ctrl+S opening "Save page". */
    preventDefault?: boolean;
    /** Do nothing while the user is typing in a text field. */
    ignoreInputs?: boolean;
}
/**
 * Calls \`handler\` when a key or combination is pressed, such as \`'Escape'\`,
 * \`'ctrl+k'\` or \`['mod+s', '?']\`. \`mod\` means Ctrl or Cmd.
 */
declare function useKeyStroke(keys: string | readonly string[], handler: (event: KeyboardEvent) => void, { target, preventDefault, ignoreInputs }?: KeyStrokeOptions): void;

/** Anywhere text can be kept by key. \`localStorage\` and \`sessionStorage\` fit. */
interface StorageProvider {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}
type StoredState<T> = readonly [T, (action: SetStateAction<T>) => void, () => void];

/**
 * Like \`useState\`, but saved in \`localStorage\` as JSON and shared by every
 * component using the same \`key\`. \`initialValue\` is used when nothing is saved,
 * the saved text is not valid JSON, or during server rendering. The shape of
 * saved data is not checked, and a \`Date\` comes back as a string.
 */
declare function useLocalStorage<T>(key: string, initialValue: T): StoredState<T>;

/**
 * Whether a CSS media query matches, such as \`'(min-width: 768px)'\` or
 * \`'(prefers-color-scheme: dark)'\`. \`serverValue\` is used during server
 * rendering, where there is no screen to measure.
 */
declare function useMediaQuery(query: string, serverValue?: boolean): boolean;

interface FormState {
    /** The messages by field path. */
    errors: Readonly<Record<string, string>>;
    submitting: boolean;
    submitCount: number;
    formError: string | undefined;
    droppedErrors: number;
    submitError: unknown;
}
/**
 * The form-wide state, for a component that shows it (a submit button, a list of problems)
 * without rendering the form itself. It renders again when a message or the submit state
 * changes, and not when a value changes.
 *
 * const { submitting } = useFormState(form);
 */
declare function useFormState<Input extends object>(form: Form<Input>): FormState;

interface MultiStepOptions<Step extends string> {
    /** Where to start. Default: the first step. */
    initialStep?: Step;
    /**
     * Called before moving forward from a step. Return \`false\`, or a promise of \`false\`, to stay.
     * Typically \`(step) => form.validate(fieldsOf[step])\`. A check that throws counts as \`false\`.
     */
    validateStep?: (step: Step, index: number) => boolean | Promise<boolean>;
}
interface MultiStepForm<Step extends string> {
    step: Step;
    index: number;
    count: number;
    isFirst: boolean;
    isLast: boolean;
    /** Steps that passed \`validateStep\` and were left behind, in order. */
    completed: readonly Step[];
    /** A step is being checked. Further \`next\` and \`goTo\` forwards are ignored until it finishes; going back ends the check, and its answer is ignored. */
    checking: boolean;
    /** Checks this step, then moves on. Resolves to whether it moved. On the last step it checks and stays. */
    next: () => Promise<boolean>;
    back: () => void;
    /** Backwards at once. Forwards, every step on the way is checked in order, and it stops at the first that says no. */
    goTo: (step: Step) => Promise<boolean>;
}
/**
 * The position in a form that has steps, with a check before each step is left.
 *
 * const wizard = useMultiStepForm(['account', 'payment', 'review'] as const, { validateStep });
 */
declare function useMultiStepForm<const Step extends string>(steps: readonly Step[], options?: MultiStepOptions<Step>): MultiStepForm<Step>;

type ObjectUpdate<T> = Partial<T> | ((current: T) => Partial<T>);
/**
 * State for a plain object. Updates are merged into the current value,
 * one level deep.
 */
declare function useObjectState<T extends object>(initialValue: T | (() => T), options?: HookOptions): readonly [T, (changes: ObjectUpdate<T>) => void, () => void];

/**
 * Whether the browser believes it is online. \`true\` can still mean the network
 * leads nowhere. \`serverValue\` is used during server rendering.
 */
declare function useOnlineStatus(serverValue?: boolean): boolean;

/**
 * \`false\` while the tab is hidden, for example to pause work.
 * \`serverValue\` is used during server rendering.
 */
declare function usePageVisibility(serverValue?: boolean): boolean;

interface PersistedStateOptions {
    /**
     * Where to keep the value. Defaults to \`localStorage\`. Declare your own
     * provider outside the component, so it stays the same object.
     */
    storage?: StorageProvider;
}
/**
 * Like \`useLocalStorage\`, with a storage provider of your choice. Components
 * using the same provider and \`key\` stay in step. Changes made to a custom
 * provider by other code are not noticed.
 */
declare function usePersistedState<T>(key: string, initialValue: T, options?: PersistedStateOptions): StoredState<T>;

/**
 * The value from before the latest change, or \`undefined\` before any change.
 * Pass a primitive or memoized value: a new object made on every render would
 * count as a change each time and loop.
 */
declare function usePrevious<T>(value: T): T | undefined;

/**
 * Whether the user has asked their system for less motion. \`serverValue\` is used
 * during server rendering, where there is no setting to read. It is \`true\` by
 * default, so the calm version renders first and motion starts only once the
 * browser says it is welcome.
 */
declare function useReducedMotion(serverValue?: boolean): boolean;

/** Like \`useState\`, plus a function that restores the initial value. */
declare function useResettableState<T>(initialValue: T | (() => T), options?: HookOptions): readonly [T, (action: SetStateAction<T>) => void, () => void];

interface RestoreFocusOptions {
    /** Do not scroll the page when focus returns. */
    preventScroll?: boolean;
    /** Return focus here, whatever had it. For when the opener is not the focused element. */
    returnTo?: HTMLElement | null;
    /**
     * Leave focus alone if the user already moved it somewhere else that is
     * still on the page, for example by clicking another field to close a menu.
     */
    keepMovedFocus?: boolean;
}
/**
 * While \`active\` is \`true\`, remembers what had focus when it turned on, and
 * returns focus there when it turns off or the component unmounts, if that
 * element is still on the page. Pair it with whatever moves focus into a modal
 * or menu. \`useFocusTrap\` already does.
 *
 * What had focus is taken at the moment of the commit that turns \`active\` on,
 * before React gives focus to an \`autoFocus\` element. A press or click seen
 * while the hook is mounted counts first, since a browser may not focus a
 * clicked button. Pass \`returnTo\` when none of that finds the right element.
 */
declare function useRestoreFocus(active?: boolean, options?: RestoreFocusOptions): void;

interface RovingTabIndexOptions {
    /** Which arrow keys move between items. Defaults to \`'horizontal'\`. */
    orientation?: 'horizontal' | 'vertical' | 'both';
    /** Go from the last item back to the first, and the reverse. On by default. */
    loop?: boolean;
    /** The item that Tab lands on first. Defaults to \`0\`. */
    initialIndex?: number;
    /**
     * Also skip items marked \`aria-disabled="true"\`. Off by default, because a
     * menu keeps them in reach so they can be read, while a toolbar usually skips
     * them. An item with the native \`disabled\` attribute is always skipped.
     */
    skipDisabled?: boolean;
}
interface RovingTabIndex<T extends HTMLElement> {
    /** The index of the item that Tab lands on. */
    activeIndex: number;
    /** Make another item the one Tab lands on. Does not move focus. */
    setActiveIndex: (index: number) => void;
    /** Props for the element around the items. */
    getContainerProps: () => {
        ref: (node: T | null) => void;
        onKeyDown: (event: KeyboardEvent$1<HTMLElement>) => void;
        'data-roving-container': '';
    };
    /** Props for the item at \`index\`. */
    getItemProps: (index: number) => {
        tabIndex: 0 | -1;
        'data-roving-item': number;
        onFocus: () => void;
    };
}
/**
 * One Tab stop for a whole group, with the arrow keys moving between its items:
 * a toolbar, a tab list, a menu. Spread \`getContainerProps()\` on the element
 * around the items and \`getItemProps(index)\` on each item.
 *
 * Home and End jump to the ends. Items that are disabled are skipped (see
 * \`skipDisabled\`), and so is a text field's own use of the arrow keys. In a
 * right-to-left page the horizontal arrows swap. The active item is kept by
 * position: if it goes away or is disabled, the next usable one takes over.
 *
 * const { getContainerProps, getItemProps } = useRovingTabIndex();
 * <div role="toolbar" {...getContainerProps()}>
 *   <button {...getItemProps(0)}>Bold</button>
 *   <button {...getItemProps(1)}>Italic</button>
 * </div>
 */
declare function useRovingTabIndex<T extends HTMLElement = HTMLElement>({ orientation, loop, initialIndex, skipDisabled, }?: RovingTabIndexOptions): RovingTabIndex<T>;

interface ScrollPosition {
    x: number;
    y: number;
}
/**
 * The scroll position of the page, or of an element from \`useElement\`.
 * Updates at most once every \`throttleMs\` milliseconds while scrolling.
 */
declare function useScroll(target?: Element | null, throttleMs?: number): ScrollPosition;

/**
 * Stops the page scrolling while \`locked\` is \`true\`, for example behind a modal.
 * Scrolling inside the modal still works. The page keeps its width, so nothing
 * jumps sideways when the scrollbar goes. With several locks open, the page
 * scrolls again only when the last one is released.
 *
 * Meant for pages that scroll top to bottom. How iOS Safari treats it can differ
 * from desktop browsers.
 */
declare function useScrollLock(locked?: boolean): void;

/** Like \`useLocalStorage\`, but the value lasts only as long as the browser tab. */
declare function useSessionStorage<T>(key: string, initialValue: T): StoredState<T>;

type States<T> = Record<keyof T, Partial<Record<string, keyof T & string>>>;
type EventName<T> = {
    [K in keyof T]: keyof T[K] & string;
}[keyof T];
interface StateMachine<T> {
    state: keyof T & string;
    /** Moves on, if the current state handles \`event\`. Otherwise does nothing. */
    send: (event: EventName<T>) => void;
    /** Whether the current state handles \`event\`. */
    can: (event: EventName<T>) => boolean;
    /** Returns to the initial state. */
    reset: () => void;
}
/**
 * State that changes only along the transitions you list. The definition is read
 * once, on mount. If you declare it outside the component, add \`as const\`.
 *
 * const door = useStateMachine({
 *   initial: 'closed',
 *   states: { closed: { open: 'opened' }, opened: { close: 'closed' } },
 * });
 * door.send('open');
 */
declare function useStateMachine<const T extends States<T>>(definition: {
    readonly initial: keyof T & string;
    readonly states: T;
}, options?: HookOptions): StateMachine<T>;

type StateRef<T> = readonly [T, (action: SetStateAction<T>) => void, {
    readonly current: T;
}];
/**
 * Like \`useState\`, plus a ref that holds the new value as soon as you set it,
 * without waiting for the next render.
 */
declare function useStateRef<T>(initialValue: T | (() => T), options?: HookOptions): StateRef<T>;

/**
 * Follows \`value\`, but changes at most once every \`interval\` milliseconds. The
 * latest value is never lost: it arrives when the interval ends.
 * Pass a primitive or memoized value.
 */
declare function useThrottle<T>(value: T, interval: number): T;

/** Runs \`callback\` once after \`delay\` milliseconds. Pass \`null\` to cancel. */
declare function useTimeout(callback: () => void, delay: number | null): void;

interface URLStateOptions {
    /** Add a history entry for each change, so Back undoes it. */
    push?: boolean;
}
/**
 * State kept in a query parameter such as \`?tab=settings\`, so it can be shared
 * as a link. Returns \`[value, set, remove]\`. \`initialValue\` is used when the
 * parameter is missing. Changes a router makes itself show up on its next render.
 */
declare function useURLState(key: string, initialValue?: string, options?: URLStateOptions): readonly [string, (action: SetStateAction<string>) => void, () => void];

interface ValidationOptions<T> {
    /** Checked while rendering, so there is never a frame that shows an old answer. Return a message when the value is not acceptable. */
    validate?: (value: T) => string | undefined | void;
    /** Checked after \`debounce\` milliseconds without a change, and only when \`validate\` found nothing. Its \`signal\` is aborted when the value changes. */
    validateAsync?: (value: T, signal: AbortSignal) => Promise<string | undefined | void>;
    /** Milliseconds to wait after the last change before the async check. Default 300. */
    debounce?: number;
    /** Turn checking off, for example until a field has been touched. Default \`true\`. */
    enabled?: boolean;
    /** Shown when a check throws or rejects. A check that could not run never counts as passing. */
    failureMessage?: string;
}
interface Validation {
    /** The message for the current value, from whichever check found one. */
    error: string | undefined;
    /** An async check for the current value has not finished. */
    validating: boolean;
    /** Every check has finished and passed. Never true while checking, or while \`enabled\` is false. */
    valid: boolean;
    /** A check threw or rejected, so \`error\` is the failure message rather than a verdict. */
    failed: boolean;
}
/**
 * Checks one value. A message from \`validate\` skips the async check. An answer for an older
 * value is never shown for a newer one. Pass primitives, or memoize an object value.
 *
 * const { error, validating } = useValidation(name, { validateAsync: (name, signal) => isTaken(name, signal) });
 */
declare function useValidation<T>(value: T, options?: ValidationOptions<T>): Validation;

/**
 * Reads a form's values and renders again when they change. Give it a path to watch one
 * field, and it renders again for that field alone; give it nothing to watch every value.
 *
 * const country = useWatch(form, 'address.country');
 */
declare function useWatch<Input extends object>(form: Form<Input>): Input;
declare function useWatch<Input extends object, P extends Path<Input>>(form: Form<Input>, path: P): PathValue<Input, P>;

export { FormPathError, createReducerHook, createSelectableContext, createStrictContext, inspector, useAnnouncer, useArray, useAsync, useAsyncReducer, useAutoSave, useBoolean, useClickOutside, useClipboard, useCookie, useDebounce, useDerivedState, useDirtyState, useElement, useElementSize, useEventCallback, useEventListener, useField, useFieldArray, useFocusTrap, useFocusVisible, useForm, useFormState, useGlobalState, useIdle, useInert, useIntersectionObserver, useInterval, useKeyStroke, useLocalStorage, useMediaQuery, useMultiStepForm, useObjectState, useOnlineStatus, usePageVisibility, usePersistedState, usePrevious, useReducedMotion, useResettableState, useRestoreFocus, useRovingTabIndex, useScroll, useScrollLock, useSessionStorage, useStateMachine, useStateRef, useThrottle, useTimeout, useURLState, useValidation, useWatch, useWindowSize };
export type { AnnouncerOptions, AsyncAction, AsyncDispatch, AsyncState, AutoSave, AutoSaveOptions, ContextProviderProps, CookieOptions, DirtyState, DirtyStateOptions, ErrorProps, FieldArray, FieldArrayItem, FieldOptions, FieldProps, FieldRules, FocusTrapOptions, Form, FormMessages, FormOptions, FormState, HookOptions, InertOptions, InspectEntry, IntersectionOptions, KeyStrokeOptions, MultiStepForm, MultiStepOptions, ObjectUpdate, Path, PathValue, PersistedStateOptions, ReducerActions, RestoreFocusOptions, RovingTabIndex, RovingTabIndexOptions, ScrollPosition, Size, StandardSchema, StateMachine, StorageProvider, StoredState, SubmitResult, URLStateOptions, UseContextSelector, UseField, ValidateOn, Validation, ValidationOptions };
`,ao=JSON.parse(`{
  "name": "@koiwu/react-hooklink",
  "version": "1.2.0",
  "description": "Small, typed React hooks and helpers for state, timers, browser APIs, async work and context.",
  "keywords": [
    "react",
    "hooks",
    "react-hooks",
    "typescript",
    "utilities",
    "helpers",
    "state",
    "state-management",
    "local-storage",
    "session-storage",
    "cookie",
    "url-state",
    "debounce",
    "throttle",
    "media-query",
    "intersection-observer",
    "clipboard",
    "keyboard-shortcuts",
    "async",
    "context",
    "reducer",
    "ssr",
    "accessibility",
    "a11y",
    "focus-trap",
    "aria"
  ],
  "license": "MIT",
  "author": {
    "name": "Koiwu Beyan",
    "url": "https://koiwu.com"
  },
  "homepage": "https://wuuster.github.io/hooklink-demo/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/wuuster/koiwu.git",
    "directory": "react-hooklink"
  },
  "bugs": {
    "url": "https://github.com/wuuster/koiwu/issues"
  },
  "type": "module",
  "sideEffects": false,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "files": [
    "dist",
    "CHANGELOG.md"
  ],
  "scripts": {
    "build": "tsup",
    "typecheck": "tsc --noEmit && tsc --noEmit -p e2e",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:browser": "playwright test",
    "prepublishOnly": "npm run typecheck && npm run lint && npm test && npm run build",
    "size": "node scripts/size.mjs",
    "check:readme": "node scripts/check-readme.mjs",
    "check:types-cost": "node scripts/check-type-cost.mjs",
    "test:coverage": "vitest run --coverage"
  },
  "publishConfig": {
    "access": "public"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.1",
    "@eslint/js": "^10.0.1",
    "@playwright/test": "^1.66.0",
    "@testing-library/dom": "^10.4.2",
    "@testing-library/react": "^16.3.3",
    "@types/node": "^22.20.8",
    "@types/react": "^19.3.3",
    "@types/react-dom": "^19.3.0",
    "@vitest/coverage-v8": "^5.1.2",
    "esbuild": "^0.28.2",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "jsdom": "^29.1.1",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "tsup": "^9.0.0",
    "typescript": "~6.0",
    "typescript-eslint": "^8.75.0",
    "vite": "^8.4.3",
    "vitest": "^5.1.2"
  }
}
`).version;function oo(e){let t=new Map,n=[],r=[],i=0,a=``;for(let o of e.split(`
`)){if(!r.length){let e=/^(?:declare (?:function|const)|interface|type) (\w+)/.exec(o);if(!e){o.startsWith(`/**`)?n=[o]:o.startsWith(` *`)?n.push(o):n=[];continue}a=e[1]}r.push(o);for(let e of o.replace(/\/\*\*.*?\*\/|^\s*\*.*$/g,``))`{([`.includes(e)?i++:`})]`.includes(e)&&i--;if(i===0&&/[;}]$/.test(o)){let e=r.join(`
`).replace(/^declare /,``).replaceAll(`react.`,``);t.set(a,[...t.get(a)??[],{doc:n.join(`
`),code:e}]),n=[],r=[]}}return t}var so=oo(io);function co(e){return(so.get(e)??[]).map(e=>e.code).join(`
`)}function lo(e){let t=new Set([e]),n=[],r=e=>{for(let[i]of e.matchAll(/\b[A-Z]\w+\b/g)){let e=so.get(i);if(e&&!t.has(i)){t.add(i),n.push(e.map(e=>[e.doc,e.code].filter(Boolean).join(`
`)).join(`
`));for(let t of e)r(t.code)}}};return r(co(e)),n.join(`

`)}var uo=e=>RegExp(`\\n### ${e}\\n([\\s\\S]*?)(?=\\n##|$)`).exec(`# @koiwu/react-hooklink

Small, typed React hooks and helpers for state, timers, browser APIs, async work and context.

Live examples and API reference: https://wuuster.github.io/hooklink-demo/

- Works with React 18 and 19
- Needs TypeScript 5 or newer, if you use TypeScript
- Written in TypeScript, with types included
- No dependencies besides React
- Safe to render on the server
- Unused hooks are left out of your bundle

## Install

\`\`\`bash
npm install @koiwu/react-hooklink
\`\`\`

The package ships ES modules only. With React Server Components (such as the Next.js App Router), use these hooks in client components.

## What's inside

| Group | Hooks and helpers |
| --- | --- |
| State | [\`useBoolean\`](#useboolean), [\`useObjectState\`](#useobjectstate), [\`useArray\`](#usearray), [\`useStateRef\`](#usestateref), [\`useResettableState\`](#useresettablestate), [\`usePrevious\`](#useprevious), [\`useGlobalState\`](#useglobalstate), [\`useDerivedState\`](#usederivedstate), [\`useStateMachine\`](#usestatemachine) |
| Saved state | [\`useLocalStorage\`](#uselocalstorage), [\`useSessionStorage\`](#usesessionstorage), [\`usePersistedState\`](#usepersistedstate), [\`useCookie\`](#usecookie), [\`useURLState\`](#useurlstate) |
| Timing and callbacks | [\`useDebounce\`](#usedebounce), [\`useThrottle\`](#usethrottle), [\`useTimeout\`](#usetimeout), [\`useInterval\`](#useinterval), [\`useEventCallback\`](#useeventcallback) |
| Browser and DOM | [\`useElement\`](#useelement), [\`useElementSize\`](#useelementsize), [\`useWindowSize\`](#usewindowsize), [\`useEventListener\`](#useeventlistener), [\`useClickOutside\`](#useclickoutside), [\`useKeyStroke\`](#usekeystroke), [\`useScroll\`](#usescroll), [\`useIntersectionObserver\`](#useintersectionobserver), [\`useMediaQuery\`](#usemediaquery), [\`useClipboard\`](#useclipboard), [\`useIdle\`](#useidle), [\`useOnlineStatus\`](#useonlinestatus), [\`usePageVisibility\`](#usepagevisibility) |
| Accessibility | [\`useReducedMotion\`](#usereducedmotion), [\`useScrollLock\`](#usescrolllock), [\`useRestoreFocus\`](#userestorefocus), [\`useFocusTrap\`](#usefocustrap), [\`useInert\`](#useinert), [\`useAnnouncer\`](#useannouncer), [\`useRovingTabIndex\`](#userovingtabindex), [\`useFocusVisible\`](#usefocusvisible) |
| Forms | [\`useForm\`](#useform), [\`useField\`](#usefield), [\`useFieldArray\`](#usefieldarray), [\`useWatch\`](#usewatch), [\`useFormState\`](#useformstate), [\`useValidation\`](#usevalidation), [\`useDirtyState\`](#usedirtystate), [\`useAutoSave\`](#useautosave), [\`useMultiStepForm\`](#usemultistepform) |
| Async and reducers | [\`useAsync\`](#useasync), [\`useAsyncReducer\`](#useasyncreducer), [\`createReducerHook\`](#createreducerhook) |
| Context | [\`createStrictContext\`](#createstrictcontext), [\`createSelectableContext\`](#createselectablecontext) |

## What hooks return

- **A single value** when there is one thing to read: \`useDebounce\`, \`useMediaQuery\`, \`useIdle\`.
- **An array** when the hook works like \`useState\` or \`useReducer\`, value first: \`useGlobalState\`, \`useLocalStorage\`, \`useElement\`.
- **An object** when there are named parts, helpers or a status: \`useBoolean\`, \`useAsync\`, \`useClipboard\`.

Take \`ref\` out of an object as you call the hook (\`const { ref, width } = useElementSize()\`). Reading \`size.ref\` while rendering trips React's \`react-hooks/refs\` lint rule.

## State

### useBoolean

A true/false value. Returns \`value\`, \`setValue\`, \`setTrue\`, \`setFalse\` and \`toggle\`.

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Details() {
  const open = useBoolean();

  return (
    <>
      <button onClick={open.toggle}>Details</button>
      {open.value && <p>Here they are.</p>}
    </>
  );
}
\`\`\`

### useObjectState

State for a plain object. Updates are merged in, one level deep. Returns \`[state, update, reset]\`.

\`\`\`tsx
import { useObjectState } from '@koiwu/react-hooklink';

export function Profile() {
  const [user, updateUser, resetUser] = useObjectState({ name: '', age: 0 });

  return (
    <>
      <input value={user.name} onChange={(e) => updateUser({ name: e.target.value })} />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Age: {user.age}</button>
      <button onClick={resetUser}>Reset</button>
    </>
  );
}
\`\`\`

### useArray

State for a list. Returns \`items\`, \`setItems\`, \`push\`, \`updateAt\`, \`removeAt\`, \`clear\` and \`reset\`.

\`\`\`tsx
import { useArray } from '@koiwu/react-hooklink';

export function Todos() {
  const { items, push, removeAt } = useArray<string>();

  return (
    <>
      <button onClick={() => push('New task')}>Add</button>
      <ul>
        {items.map((item, i) => (
          <li key={i} onClick={() => removeAt(i)}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

### useStateRef

Like \`useState\`, plus a read-only ref that has the new value as soon as you set it. Returns \`[state, setState, ref]\`.

\`\`\`tsx
import { useStateRef } from '@koiwu/react-hooklink';

export function Counter() {
  const [count, setCount, countRef] = useStateRef(0);

  const add = () => {
    setCount(countRef.current + 1);
    console.log(countRef.current); // already the new number
  };

  return <button onClick={add}>{count}</button>;
}
\`\`\`

### useResettableState

Like \`useState\`, plus a way back. Returns \`[value, setValue, reset]\`.

\`\`\`tsx
import { useResettableState } from '@koiwu/react-hooklink';


export function Search() {
  const [query, setQuery, reset] = useResettableState('');

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <button onClick={reset}>Clear</button>
    </>
  );
}
\`\`\`

### usePrevious

The value from before the latest change, or \`undefined\` before any change. Pass a primitive or memoized value.

\`\`\`tsx
import { usePrevious } from '@koiwu/react-hooklink';


export function Price({ amount }: { amount: number }) {
  const before = usePrevious(amount);

  return (
    <p>
      {amount} {before !== undefined && <del>{before}</del>}
    </p>
  );
}
\`\`\`

### useGlobalState

Like \`useState\`, shared by every component that uses the same key. The first initial value to reach the screen wins, so give each key one initial value and one type. The value lasts until the page reloads.

\`\`\`tsx
import { useGlobalState } from '@koiwu/react-hooklink';

function AddButton() {
  const [, setCount] = useGlobalState('cart', 0);
  return <button onClick={() => setCount((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [count] = useGlobalState('cart', 0);
  return <span>{count}</span>;
}

export function Shop() {
  return (
    <>
      <AddButton />
      <CartBadge />
    </>
  );
}
\`\`\`

### useDerivedState

Reads something computed from a \`useGlobalState\` value and re-renders only when that result changes. Returns \`[result, setValue]\`, where \`setValue\` replaces the whole value. If the selector builds a new object or array, pass a fourth argument that says when two results are equal.

\`\`\`tsx
import { useDerivedState } from '@koiwu/react-hooklink';


// Re-renders when the cart becomes empty or stops being empty, not on every item.
export function CartBadge() {
  const [hasItems] = useDerivedState('cart', [], (items: string[]) => items.length > 0);

  return hasItems ? <span>●</span> : null;
}

// Changes the cart without ever re-rendering for it.
export function AddApple() {
  const [, setCart] = useDerivedState('cart', [] as string[], () => null);

  return <button onClick={() => setCart((items) => [...items, 'apple'])}>Add apple</button>;
}
\`\`\`

### useStateMachine

State that changes only along the transitions you list. Returns \`state\`, \`send\`, \`can\` and \`reset\`. An event the current state does not handle is ignored. The definition is read once; if you declare it outside the component, add \`as const\`.

\`\`\`tsx
import { useStateMachine } from '@koiwu/react-hooklink';


export function Upload() {
  const upload = useStateMachine({
    initial: 'idle',
    states: {
      idle: { start: 'sending' },
      sending: { finish: 'done', fail: 'idle' },
      done: {},
    },
  });

  return (
    <button disabled={!upload.can('start')} onClick={() => upload.send('start')}>
      {upload.state}
    </button>
  );
}
\`\`\`

### useLocalStorage

Like \`useState\`, saved in \`localStorage\` as JSON and kept in step across components and tabs. Returns \`[value, setValue, remove]\`. The initial value is used when nothing is saved or the saved text is not valid JSON. The shape of saved data is not checked. If the browser refuses a save or a removal, the change stays in memory until something newer is saved, and is lost when the page closes. A refused removal only hides the value on this page: it is still saved in the browser and comes back after a reload, so do not take a cleared screen as proof that something was deleted.

Values come back as JSON leaves them: a \`Date\` returns as a string, and a \`Map\` or \`Set\` as an empty object.

\`\`\`tsx
import { useLocalStorage } from '@koiwu/react-hooklink';

export function ThemeToggle() {
  const [theme, setTheme, forgetTheme] = useLocalStorage('theme', 'light');

  return (
    <>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>
      <button onClick={forgetTheme}>Forget</button>
    </>
  );
}
\`\`\`

### useSessionStorage

Like \`useLocalStorage\`, but the value lasts only as long as the browser tab.

\`\`\`tsx
import { useSessionStorage } from '@koiwu/react-hooklink';


export function Wizard() {
  const [step, setStep] = useSessionStorage('step', 1);

  return <button onClick={() => setStep((current) => current + 1)}>Step {step}</button>;
}
\`\`\`

### usePersistedState

Like \`useLocalStorage\`, with a storage of your choice: anything with \`getItem\`, \`setItem\` and \`removeItem\` that works without waiting. Declare it outside the component, or keep it in \`useMemo\` if it depends on props. A new key or a new storage starts from the initial value passed with it. \`window.localStorage\` and \`window.sessionStorage\` passed in are treated as the very ones \`useLocalStorage\` and \`useSessionStorage\` use. Keep the provider, and an initial value that is an object, outside the component: written inline, each render makes a new one, so until something is saved the value is a new object on every render.

\`\`\`tsx
import { usePersistedState, type StorageProvider } from '@koiwu/react-hooklink';


const memory = new Map<string, string>();
const storage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

export function Draft() {
  const [draft, setDraft] = usePersistedState('draft', '', { storage });

  return <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />;
}
\`\`\`

### useURLState

State kept in a query parameter such as \`?tab=billing\`, so it can be shared as a link. Returns \`[value, setValue, remove]\`. Values are strings. Pass \`{ push: true }\` to make each change a history entry. Changes a router makes itself show up on its next render.

\`\`\`tsx
import { useURLState } from '@koiwu/react-hooklink';


export function Tabs() {
  const [tab, setTab] = useURLState('tab', 'profile');

  return <button onClick={() => setTab('billing')}>{tab}</button>;
}
\`\`\`

### useCookie

Reads, sets and removes a cookie. Returns \`[value, set, remove]\`. Options for \`set\` are \`maxAge\` (seconds), \`path\`, \`domain\`, \`sameSite\` and \`secure\`. To remove a cookie, pass the same \`path\` and \`domain\` you set it with.

Changes made through the hook update every component using it. \`HttpOnly\` cookies are invisible to JavaScript, so this is not for auth tokens.

Where cookies are blocked, the value stays \`undefined\`. Setting or removing throws if the name, path, domain or \`sameSite\` contains \`;\` or a control character, or the name contains \`=\`. Setting also throws on a \`maxAge\` that cannot be written as whole seconds, such as \`NaN\` or \`Infinity\`; a fraction is rounded down.

\`\`\`tsx
import { useCookie } from '@koiwu/react-hooklink';

export function Language() {
  const [language, setLanguage, removeLanguage] = useCookie('language');

  return (
    <>
      <p>Language: {language ?? 'not set'}</p>
      <button onClick={() => setLanguage('en', { maxAge: 60 * 60 * 24 * 365 })}>English</button>
      <button onClick={() => removeLanguage()}>Clear</button>
    </>
  );
}
\`\`\`

## Timing and callbacks

### useDebounce

Returns a value once it has stopped changing for the given time. Pass a primitive or memoized value: a new object on every render never settles.

\`\`\`tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

export function Search() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Searching for: {query}</p>
    </>
  );
}
\`\`\`

### useThrottle

Follows a value, but changes at most once per interval. The latest value always arrives. Pass a primitive or memoized value.

\`\`\`tsx
import { useState } from 'react';
import { useThrottle } from '@koiwu/react-hooklink';


export function Slider() {
  const [value, setValue] = useState(0);
  const slow = useThrottle(value, 200);

  return (
    <>
      <input type="range" value={value} onChange={(event) => setValue(Number(event.target.value))} />
      <p>Sent: {slow}</p>
    </>
  );
}
\`\`\`

### useTimeout

Runs a function once after a delay. Pass \`null\` to cancel. A new function does not restart the timer.

\`\`\`tsx
import { useBoolean, useTimeout } from '@koiwu/react-hooklink';

export function Toast() {
  const open = useBoolean(true);
  useTimeout(open.setFalse, open.value ? 3000 : null);

  return open.value ? <p>Saved!</p> : null;
}
\`\`\`

### useInterval

Runs a function repeatedly. Pass \`null\` to pause.

\`\`\`tsx
import { useState } from 'react';
import { useBoolean, useInterval } from '@koiwu/react-hooklink';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return <button onClick={running.toggle}>{seconds}s</button>;
}
\`\`\`

### useEventCallback

A function that keeps the same identity but always sees the latest values. Call it from event handlers and effects, not during render.

\`\`\`tsx
import { memo, useState } from 'react';
import { useEventCallback } from '@koiwu/react-hooklink';

const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  return <button onClick={onSend}>Send</button>;
});

export function Chat() {
  const [text, setText] = useState('');
  // The same function on every render, so SendButton does not re-render as you type.
  const send = useEventCallback(() => alert(text));

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SendButton onSend={send} />
    </>
  );
}
\`\`\`

## Browser and DOM

### useElement

A callback ref that keeps the DOM node in state, so your component knows when the node appears. Use it wherever another hook asks for an element.

\`\`\`tsx
import { useEffect } from 'react';
import { useBoolean, useElement } from '@koiwu/react-hooklink';

export function Rename() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  // Runs when the input appears.
  useEffect(() => input?.focus(), [input]);

  return editing.value ? <input ref={inputRef} /> : <button onClick={editing.setTrue}>Rename</button>;
}
\`\`\`

### useEventListener

Adds an event listener and removes it for you. Leave the target out to listen on \`window\`, or pass an element from \`useElement\`. A \`null\` target means "not there yet". A fourth argument takes the usual \`addEventListener\` options, \`signal\` included.

\`\`\`tsx
import { useState } from 'react';
import { useElement, useEventListener } from '@koiwu/react-hooklink';

export function Status() {
  const [online, setOnline] = useState(true);
  useEventListener('online', () => setOnline(true));
  useEventListener('offline', () => setOnline(false));

  const [box, boxRef] = useElement<HTMLDivElement>();
  useEventListener('dblclick', () => alert('Double-clicked'), box);

  return <div ref={boxRef}>{online ? 'Online' : 'Offline'}</div>;
}
\`\`\`

### useClickOutside

Calls a function when the user presses outside an element. Put the returned ref on that element, and include the button that opens a menu inside it. Content rendered through a portal counts as outside.

\`\`\`tsx
import { useBoolean, useClickOutside } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(open.setFalse);

  return (
    <div ref={ref}>
      <button onClick={open.toggle}>Menu</button>
      {open.value && <p>Settings</p>}
    </div>
  );
}
\`\`\`

### useKeyStroke

Calls a function when a key or combination is pressed, such as \`'esc'\`, \`'ctrl+k'\` or \`['mod+s', '?']\`. \`mod\` means Ctrl or Cmd. Options are \`target\`, \`preventDefault\` and \`ignoreInputs\`.

\`\`\`tsx
import { useBoolean, useKeyStroke } from '@koiwu/react-hooklink';

export function Editor() {
  const help = useBoolean();
  useKeyStroke('mod+s', () => console.log('save'), { preventDefault: true });
  useKeyStroke('?', help.setTrue, { ignoreInputs: true });
  useKeyStroke('esc', help.setFalse);

  return help.value ? <p>Ctrl/Cmd+S saves.</p> : <textarea />;
}
\`\`\`

### useScroll

The scroll position of the page, or of an element. Updates at most every 100 ms; change that with the second argument.

\`\`\`tsx
import { useElement, useScroll } from '@koiwu/react-hooklink';

export function ScrollInfo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <>
      <p>
        Page: {page.y}px. Panel: {inside.y}px.
      </p>
      <div ref={panelRef} style={{ height: 100, overflow: 'auto' }}>
        <div style={{ height: 500 }} />
      </div>
    </>
  );
}
\`\`\`

### useMediaQuery

Whether a CSS media query matches. The optional second argument is the answer to use during server rendering.

\`\`\`tsx
import { useMediaQuery } from '@koiwu/react-hooklink';

export function Layout() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <p>
      {wide ? 'Wide' : 'Narrow'} screen, {dark ? 'dark' : 'light'} theme
    </p>
  );
}
\`\`\`

### useElementSize

The size of an element, border included. Returns \`ref\`, \`width\` and \`height\`.

\`\`\`tsx
import { useElementSize } from '@koiwu/react-hooklink';


export function Panel() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <div ref={ref}>
      {width} × {height}
    </div>
  );
}
\`\`\`

### useWindowSize

The size of the window. Returns \`width\` and \`height\`.

\`\`\`tsx
import { useWindowSize } from '@koiwu/react-hooklink';


export function Layout() {
  const { width } = useWindowSize();

  return <p>{width < 600 ? 'Narrow' : 'Wide'}</p>;
}
\`\`\`

### useIntersectionObserver

Whether an element is in view. Returns \`ref\`, \`isIntersecting\` and the latest \`entry\`. Options are \`root\`, \`rootMargin\` and \`threshold\`.

\`\`\`tsx
import { useIntersectionObserver } from '@koiwu/react-hooklink';


export function LazyChart() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });

  return <div ref={ref}>{isIntersecting ? 'Chart' : 'Waiting'}</div>;
}
\`\`\`

### useClipboard

Copies text. Returns \`copy\`, \`copied\` (true for two seconds by default) and \`error\`, which describe the latest copy. Browsers allow this only on secure pages, usually in response to a click.

\`\`\`tsx
import { useClipboard } from '@koiwu/react-hooklink';


export function CopyLink({ url }: { url: string }) {
  const { copy, copied } = useClipboard();

  return <button onClick={() => copy(url)}>{copied ? 'Copied' : 'Copy link'}</button>;
}
\`\`\`

### useIdle

\`true\` once the user has done nothing for the given time (one minute by default).

\`\`\`tsx
import { useIdle } from '@koiwu/react-hooklink';


export function Status() {
  const away = useIdle(5 * 60_000);

  return <p>{away ? 'Away' : 'Here'}</p>;
}
\`\`\`

### useOnlineStatus

Whether the browser believes it is online. \`true\` can still mean the network leads nowhere.

\`\`\`tsx
import { useOnlineStatus } from '@koiwu/react-hooklink';


export function Offline() {
  return useOnlineStatus() ? null : <p>You are offline.</p>;
}
\`\`\`

### usePageVisibility

\`false\` while the tab is hidden, for example to pause work.

\`\`\`tsx
import { usePageVisibility, useInterval } from '@koiwu/react-hooklink';


export function Refresh({ load }: { load: () => void }) {
  useInterval(load, usePageVisibility() ? 5000 : null);

  return null;
}
\`\`\`

## Accessibility

Hooks for focus, announcements, motion and keyboard navigation. They add no ARIA of their own: give a dialog its \`role\` and \`aria-modal\`, and a toolbar its \`role="toolbar"\`.

**For a modal, use a native \`<dialog>\` opened with \`showModal()\` first.** The browser traps focus, makes the rest of the page inert, closes on Escape and returns focus. These hooks are for what it does not cover: custom menus, popovers and drawers, code that cannot move to \`<dialog>\` yet, and the pieces around a dialog, such as announcements and arrow-key navigation.

For a custom modal, combine \`useFocusTrap\` (which also returns focus when the modal closes), \`useInert\` and \`useScrollLock\`. Both of the first two give back a ref, so put them on the same element with one small callback. In a browser without \`inert\`, the trap still keeps Tab inside.

\`\`\`tsx
import { useCallback } from 'react';
import {
  useBoolean,
  useFocusTrap,
  useInert,
  useKeyStroke,
  useScrollLock,
} from '@koiwu/react-hooklink';

export function Modal() {
  const open = useBoolean();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <>
      <button onClick={open.setTrue}>Delete</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Delete this file?">
          <button onClick={open.setFalse}>Cancel</button>
          <button onClick={open.setFalse}>Delete</button>
        </div>
      )}
    </>
  );
}
\`\`\`

If one modal can open another, turn the older one's Escape key off while the newer is open, so that Escape closes only the newest: \`useKeyStroke('esc', close, { target: covered ? null : undefined })\`, where \`covered\` is \`true\` while the newer modal is open.

### useReducedMotion

\`true\` when the user has asked their system for less motion (\`prefers-reduced-motion: reduce\`). On the server it returns its argument, which is \`true\` by default: the page starts calm, and a visitor with no preference sees motion begin once it loads.

\`\`\`tsx
import { useReducedMotion } from '@koiwu/react-hooklink';

export function Welcome() {
  const reduced = useReducedMotion();

  return <h1 className={reduced ? 'title' : 'title slide-in'}>Welcome back</h1>;
}
\`\`\`

### useScrollLock

Stops the page scrolling while \`locked\` is \`true\` (the default), and keeps it from jumping sideways when the scrollbar goes. Scrolling inside the modal still works. Locks can overlap, and the page unlocks when the last one lets go. It does not support vertical writing modes, and has not been checked on iOS Safari, which handles page scrolling differently.

\`\`\`tsx
import { useBoolean, useScrollLock } from '@koiwu/react-hooklink';

export function Drawer() {
  const open = useBoolean();
  useScrollLock(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Details</button>
      {open.value && (
        <aside aria-label="Details">
          <button onClick={open.setFalse}>Close</button>
        </aside>
      )}
    </>
  );
}
\`\`\`

### useRestoreFocus

Returns focus to where it was when \`active\` turned on, once it turns off or the component unmounts, if that element is still on the page. The element is the one the user pressed or that had focus as \`active\` turned on: a press counts first, because Safari does not focus a button when it is clicked, and that only works if the hook is already mounted when the press happens. Pass \`returnTo\` when neither is right, such as for a menu opened with a shortcut. \`preventScroll\` stops the browser scrolling to the element, and \`keepMovedFocus\` leaves focus alone when the user has already moved it somewhere visible.

\`\`\`tsx
import { useBoolean, useRestoreFocus } from '@koiwu/react-hooklink';

export function Rename() {
  const open = useBoolean();
  useRestoreFocus(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useFocusTrap

Keeps Tab and Shift+Tab inside an element while \`active\` is \`true\`. Put the returned ref on the container. Focus moves in when it turns on, unless it is already inside (an \`autoFocus\` field stays focused), and goes back when it turns off. Set \`initialFocus\` to \`'container'\` or \`false\` to start somewhere else, \`restoreFocus: false\` to leave focus where it ends up, and \`returnTo\` to name where it goes back to.

It copes with radio groups (only buttons with the same, non-empty \`name\` are a group), with the focused element being removed or disabled (focus moves to its neighbour), and with traps inside traps: only the newest one acts. Content that a modal opens into another part of the page, such as a select menu, counts as outside unless you mark it \`data-hooklink-keep\` or name it with \`keep\`. It does not enter shadow DOM or cross-origin frames, and it treats a positive \`tabindex\` as \`0\`. It does not close anything on Escape: use \`useKeyStroke\`.

\`\`\`tsx
import { useBoolean, useFocusTrap, useKeyStroke } from '@koiwu/react-hooklink';

export function Invite() {
  const open = useBoolean();
  const ref = useFocusTrap<HTMLDivElement>(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <>
      <button onClick={open.setTrue}>Invite</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Invite">
          <input aria-label="Email" />
          <button onClick={open.setFalse}>Send</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useInert

Makes everything outside an element unreachable by pointer, keyboard and screen reader while \`active\` is \`true\`, using the browser's \`inert\` attribute. Put the returned ref on the modal. Only the content beside it is touched, never what it sits inside.

Elements added behind the modal while it is open are made inert too. A pop-up that the modal opens into another part of the page, such as a menu, needs \`data-hooklink-keep\` or the \`keep\` option (a CSS selector) to stay usable; \`observe: false\` turns the watching off. Live regions made by \`useAnnouncer\` are always left alone. In a browser without \`inert\` this does nothing, so pair it with \`useFocusTrap\`.

\`\`\`tsx
import { useBoolean, useInert } from '@koiwu/react-hooklink';

export function Panel() {
  const open = useBoolean();
  const ref = useInert<HTMLDivElement>(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Settings</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Settings">
          <button onClick={open.setFalse}>Close</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useAnnouncer

Tells screen readers that something changed, such as "3 results" or "Saved", without moving focus. It returns a function that takes the message and, if it cannot wait, \`'assertive'\`. Messages that arrive close together are all added to the page, in order, and one sent twice is added twice, so a screen reader is offered each of them. What it speaks, and how, is up to the screen reader and its settings. Call it from an event handler or an ordinary effect. A message sent from a \`useLayoutEffect\` in a component below the hook is lost when React's \`<Activity>\` shows hidden content again, because that effect runs before the hook's own.

The hidden regions it speaks through are added to the page when the component mounts, so they exist before the first message. Inside a modal, the rest of the page is out of reach of a screen reader: pass the element as \`container\` (for a native \`<dialog>\`, the dialog itself), and give that element child elements, not only text. It does nothing on the server.

\`\`\`tsx
import { useAnnouncer } from '@koiwu/react-hooklink';

export function Save({ save }: { save: () => Promise<void> }) {
  const announce = useAnnouncer();

  return (
    <button
      onClick={() => {
        save().then(
          () => announce('Saved'),
          () => announce('Could not save', 'assertive'),
        );
      }}
    >
      Save
    </button>
  );
}
\`\`\`

### useRovingTabIndex

One Tab stop for a group, with the arrow keys moving between its items: a toolbar, a tab list or a menu. Spread \`getContainerProps()\` on the element around the items and \`getItemProps(index)\` on each item. It returns those two, and \`activeIndex\` and \`setActiveIndex\`.

Options are \`orientation\` (\`'horizontal'\` by default, \`'vertical'\` or \`'both'\`), \`loop\` (on), \`initialIndex\` and \`skipDisabled\`. Home and End jump to the ends, and in a right-to-left page the horizontal arrows swap. A native \`disabled\` item, and one that is hidden (with \`hidden\`, \`inert\` or CSS such as \`display: none\`), is always skipped. An item marked \`aria-disabled="true"\` stays reachable, as a menu needs, unless you set \`skipDisabled\`, as a toolbar usually wants. The arrow keys are left alone inside text fields, selects and editable elements. The active item is tracked by its index: if it is removed, disabled or hidden, the next usable one takes over, so one item always stays tabbable. Give items the indices you pass to \`getItemProps\`, and keep them in the order they appear.

\`\`\`tsx
import { useRovingTabIndex } from '@koiwu/react-hooklink';

export function Toolbar() {
  const { getContainerProps, getItemProps } = useRovingTabIndex<HTMLDivElement>();

  return (
    <div role="toolbar" aria-label="Formatting" {...getContainerProps()}>
      <button {...getItemProps(0)}>Bold</button>
      <button {...getItemProps(1)}>Italic</button>
      <button {...getItemProps(2)} disabled>
        Underline
      </button>
    </div>
  );
}
\`\`\`

### useFocusVisible

Whether the browser would show a focus indicator on an element right now, for what CSS \`:focus-visible\` cannot do, such as showing a hint or drawing your own ring. Put the returned \`ref\` on the element. It reads the browser's own answer when the element gains focus and when a key is pressed, so a click on a button gives \`false\`, a text field \`true\`, and a key press while the button has focus \`true\`. If the browser cannot evaluate \`:focus-visible\`, it returns \`true\`. Only the element itself counts, not what is inside it.

\`\`\`tsx
import { useFocusVisible } from '@koiwu/react-hooklink';

export function Save() {
  const { ref, focusVisible } = useFocusVisible<HTMLButtonElement>();

  return <button ref={ref}>{focusVisible ? 'Save (press Enter)' : 'Save'}</button>;
}
\`\`\`

These hooks are designed toward WCAG 2.2 AA, and are not certified against it. Their tests run in jsdom on React 18 and 19, and in Chromium, Firefox and WebKit, where each test page is also scanned with axe-core. Automated checks find only some problems, so test your own pages with a keyboard and a screen reader.

## Forms

Hooks for forms with no components attached: you keep your own markup. They keep their state outside React, so typing in one field renders only the component that reads that field, however large the form.

- Fields are addressed by path, such as \`'address.city'\` or \`'payments.0.amount'\`. Paths and values are typed from your initial values. A path that is empty, too long or too deep, or that names \`__proto__\`, \`constructor\` or \`prototype\`, throws a \`FormPathError\` instead of writing anywhere.
- Checks run when a field loses focus, then on every change while it shows a message (\`validateOn: 'blur'\`, the default). \`'change'\` checks as people type, and \`'submit'\` only on submit.
- A schema can be anything that follows [Standard Schema](https://standardschema.dev): Zod, Valibot and ArkType need no adapter. Fields hold the schema's input type, and \`onSubmit\` receives its output type. A check that throws or rejects counts as a failure, never as a pass.
- Messages are kept for you to show. Nothing is rendered for you, and nothing about a value or a message is sent to the inspector.

### useForm

Takes the initial values and, if you like, a schema, checks for single fields and an \`onSubmit\`. \`form.field(path)\` gives the props for an input: \`name\`, \`id\`, \`value\`, \`onChange\` (it takes an event or a value), \`onBlur\`, a \`ref\` (so a failed submit can focus the first invalid field in page order) and, while the field shows a message, \`aria-invalid\` and \`aria-describedby\`. Spread \`form.errorProps(path)\` on the element that shows the message, and \`form.formProps\` on the \`<form>\`.

\`\`\`tsx
import { useForm } from '@koiwu/react-hooklink';

type Signup = { email: string; password: string; agree: boolean };

export function SignupForm() {
  const form = useForm<Signup>({
    initialValues: { email: '', password: '', agree: false },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
    onSubmit: async (values, { signal }) => {
      const response = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values), signal });
      if (!response.ok) return { formError: 'We could not sign you up. Try again.' };
    },
  });

  return (
    <form {...form.formProps}>
      <label>
        Email
        <input type="email" {...form.field('email')} />
      </label>
      <p {...form.errorProps('email')}>{form.errors.email}</p>

      <label>
        Password
        <input type="password" {...form.field('password')} />
      </label>

      <label>
        <input type="checkbox" {...form.field('agree', { type: 'checkbox' })} />I agree
      </label>

      {form.formError && <p role="alert">{form.formError}</p>}
      <button disabled={form.submitting}>Sign up</button>
    </form>
  );
}
\`\`\`

Details worth knowing:

- **Checking order.** A field's own \`validate\` runs first, then the schema's issues for that field, then \`validateAsync\`, and only if the others found nothing. \`fields\` keys may use \`*\` for each item of a list: \`'payments.*.amount'\`.
- **Late answers.** Each field's checks are numbered, and a late answer for an older value is dropped. A message you set by hand with \`setError\` while a check was running is kept: the check never replaces something newer than itself, whether it checks one field or the whole form, and while it stands the check (and so a submit) does not pass. A required-field message is shown for a field the values do not have yet, too. Submitting checks everything again and ignores earlier checks that are still running.
- **Submitting.** One submit runs at a time. If a field is invalid, \`onSubmit\` is not called and the first invalid field gets focus. \`onSubmit\` may return \`{ errors, formError }\` to show what the server said. A server message appears only on a field that has not changed since the submit; messages for fields that changed are dropped and counted in \`form.droppedErrors\`, with a message for the form. If \`onSubmit\` throws, \`form.submitError\` holds what it threw. \`signal\` aborts when the form unmounts or is reset.
- **Resetting.** \`form.reset()\` and \`form.reset(values)\` clear everything, and \`form.resetField(path)\` one field. New \`initialValues\` are ignored unless you pass \`reinitialize: true\`, which takes them in without overwriting fields that were edited.

### useField

One field, reading and re-rendering on its own. Use it in a small component for each input of a large form, so that the form component does not render when a field changes. \`props\` goes on a native input, \`errorProps\` on the element that shows the message.

\`\`\`tsx
import { useField, type Form } from '@koiwu/react-hooklink';

type Profile = { name: string; city: string };

export function TextInput({ form, name, label }: { form: Form<Profile>; name: 'name' | 'city'; label: string }) {
  const field = useField(form, name);

  return (
    <label>
      {label}
      <input {...field.props} />
      <span {...field.errorProps}>{field.error}</span>
    </label>
  );
}
\`\`\`

It also returns \`value\`, \`touched\`, \`dirty\`, \`setValue\` and \`blur\`.

### useFieldArray

A list of items, such as payments. Each item has a \`key\` that stays with it when the list is reordered, so use that as the React \`key\`. Messages follow their items: remove the first payment and the message for the second stays with the second.

\`\`\`tsx
import { useFieldArray, useForm } from '@koiwu/react-hooklink';

type Invoice = { payments: { amount: string }[] };

export function Payments() {
  const form = useForm<Invoice>({ initialValues: { payments: [{ amount: '' }] } });
  const payments = useFieldArray(form, 'payments');

  return (
    <form {...form.formProps}>
      {payments.items.map((item) => (
        <div key={item.key}>
          <input aria-label={\`Payment \${item.index + 1}\`} {...form.field(\`payments.\${item.index}.amount\`)} />
          <button type="button" onClick={() => payments.remove(item.index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => payments.append({ amount: '' })}>
        Add a payment
      </button>
    </form>
  );
}
\`\`\`

It also has \`prepend\`, \`insert\`, \`move\`, \`swap\` and \`replace\`. Replacing a list gives its items new keys and new messages.

### useWatch

Reads values from a form and renders again when they change. Give it a path to watch one field, and it renders again for that field alone.

\`\`\`tsx
import { useForm, useWatch } from '@koiwu/react-hooklink';

export function Greeting() {
  const form = useForm({ initialValues: { name: '' } });
  const name = useWatch(form, 'name');

  return (
    <>
      <input aria-label="Name" {...form.field('name')} />
      <p>{name ? \`Hello, \${name}\` : 'Type your name'}</p>
    </>
  );
}
\`\`\`

### useFormState

The form-wide state, for a component that shows it without rendering the form: a submit button, a list of problems, a status line. It returns \`errors\`, \`submitting\`, \`submitCount\`, \`formError\`, \`droppedErrors\` and \`submitError\`, and renders again when a message or the submit state changes, not when a value changes.

\`\`\`tsx
import { useFormState, type Form } from '@koiwu/react-hooklink';

export function SubmitStatus({ form }: { form: Form<{ email: string }> }) {
  const { submitting, errors } = useFormState(form);
  const count = Object.keys(errors).length;

  return <p aria-live="polite">{submitting ? 'Sending…' : count > 0 ? \`\${count} problems to fix\` : ''}</p>;
}
\`\`\`

\`form.fieldId(path)\` gives the \`id\` of a field's input, for a label's \`htmlFor\` or a link to the field.

### useValidation

Checks one value without a form. A sync \`validate\` is answered in the same render. \`validateAsync\` runs after the value stops changing for \`debounce\` milliseconds (300 by default), only when \`validate\` found nothing, and gets an \`AbortSignal\` that fires when the value changes again. An answer for an older value is never shown for a newer one.

\`\`\`tsx
import { useState } from 'react';
import { useValidation } from '@koiwu/react-hooklink';

async function isTaken(name: string, signal: AbortSignal) {
  const response = await fetch(\`/api/names/\${encodeURIComponent(name)}\`, { signal });
  return response.ok;
}

export function Username() {
  const [name, setName] = useState('');
  const { error, validating } = useValidation(name, {
    validate: (value) => (value.length < 3 ? 'Use at least 3 characters' : undefined),
    validateAsync: async (value, signal) => ((await isTaken(value, signal)) ? 'That name is taken' : undefined),
  });

  return (
    <label>
      Username
      <input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={error ? true : undefined} />
      <span aria-live="polite">{validating ? 'Checking…' : error}</span>
    </label>
  );
}
\`\`\`

It returns \`{ error, validating, valid, failed }\`. \`valid\` is never \`true\` while a check is running or when \`enabled\` is \`false\`.

### useDirtyState

Whether a value has changed since it was saved. It compares by content for plain objects, lists and dates (or use \`isEqual\`). \`warnOnLeave: true\` asks the browser to confirm before the page is closed, only while there are unsaved changes.

Pass the value you actually sent to \`markClean\`. Anything typed while the save was running then stays dirty.

\`\`\`tsx
import { useState } from 'react';
import { useDirtyState } from '@koiwu/react-hooklink';

export function Notes() {
  const [text, setText] = useState('');
  const { dirty, markClean } = useDirtyState(text, { warnOnLeave: true });

  async function save() {
    const sent = text;
    await fetch('/api/notes', { method: 'PUT', body: sent });
    markClean(sent);
  }

  return (
    <>
      <textarea aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => void save()} disabled={!dirty}>
        Save
      </button>
    </>
  );
}
\`\`\`

Call \`markClean()\` yourself rather than passing it straight to \`onClick\`, which would hand it the event.

### useAutoSave

Saves a value a moment after it stops changing (\`delay\`, 1,000 ms by default). Saves never overlap: a change during a save is sent once, after it, with the latest value. A failed save is not retried: the value that failed is sent again only when it changes (the next change tries again) or when you call \`flush()\`, never by turning \`enabled\` off and on, a new \`delay\` or a render. Turning \`enabled\` off stops everything, a save that was waiting behind the one in flight included, and the save on unmount. Only an explicit \`flush()\` still saves while it is off: you asked for it. It does not save on the first render. When the component unmounts, a save in flight is aborted and nothing more is sent, unless you ask for \`saveOnUnmount: true\`, whose last save is never aborted (which does not send a value again that already failed, and reads the option as it is when the component goes: turning it off earlier saves nothing).

\`\`\`tsx
import { useState } from 'react';
import { useAutoSave } from '@koiwu/react-hooklink';

export function Draft() {
  const [text, setText] = useState('');
  const { status, flush } = useAutoSave(text, async (value, signal) => {
    await fetch('/api/draft', { method: 'PUT', body: value, signal });
  });

  return (
    <>
      <textarea aria-label="Draft" value={text} onChange={(event) => setText(event.target.value)} />
      <p aria-live="polite">{status === 'saving' ? 'Saving…' : status === 'error' ? 'Not saved' : status === 'saved' ? 'Saved' : ''}</p>
      <button onClick={() => void flush()}>Save now</button>
    </>
  );
}
\`\`\`

\`status\` is \`'idle'\`, \`'waiting'\`, \`'saving'\`, \`'saved'\` or \`'error'\`. It also returns \`error\` and \`savedAt\`.

### useMultiStepForm

The position in a form with steps, with a check before a step is left. \`next()\` runs \`validateStep\` and moves on only if it says yes; a check that throws counts as no. \`goTo\` backwards is immediate, and forwards it checks every step on the way, in order, and stops at the first that says no. Going back (or \`goTo\` an earlier step) while a check is running ends that check: its answer is ignored, so a late "yes" cannot move you forward again, and a new \`next()\` is not held up by it.

\`\`\`tsx
import { useForm, useMultiStepForm } from '@koiwu/react-hooklink';

const steps = ['account', 'payment', 'review'] as const;
const fieldsOf = { account: ['email'], payment: ['card'], review: [] } as const;

export function Checkout() {
  const form = useForm({ initialValues: { email: '', card: '' } });
  const wizard = useMultiStepForm(steps, {
    validateStep: (step) => form.validate([...fieldsOf[step]]),
  });

  return (
    <form {...form.formProps}>
      <p>
        Step {wizard.index + 1} of {wizard.count}
      </p>
      {wizard.step === 'account' && <input aria-label="Email" {...form.field('email')} />}
      {wizard.step === 'payment' && <input aria-label="Card" {...form.field('card')} />}
      <button type="button" onClick={wizard.back} disabled={wizard.isFirst}>
        Back
      </button>
      {wizard.isLast ? (
        <button>Place order</button>
      ) : (
        <button type="button" onClick={() => void wizard.next()} disabled={wizard.checking}>
          Next
        </button>
      )}
    </form>
  );
}
\`\`\`

The form's values stay in \`useForm\`, so going back keeps what was typed. \`completed\` lists the steps that passed.

## Async and reducers

### useAsync

Runs an async task on mount and again when the dependencies change. An outdated run is aborted through its \`signal\` and its result ignored. Returns \`data\`, \`error\`, \`loading\` and \`reload\`.

\`data\` is cleared when the dependencies change and kept during \`reload\`. Dependencies must be primitives or memoized values.

\`\`\`tsx
import { useAsync } from '@koiwu/react-hooklink';

async function loadUser(id: string, signal: AbortSignal) {
  const response = await fetch(\`/api/users/\${id}\`, { signal });
  if (!response.ok) throw new Error(response.statusText);
  return (await response.json()) as { name: string };
}

export function User({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync((signal) => loadUser(id, signal), [id]);

  if (loading) return <p>Loading…</p>;
  if (error) return <button onClick={reload}>Try again</button>;
  return <p>{data?.name}</p>;
}
\`\`\`

To have the hooks lint rule check the dependencies of \`useAsync\`, add it to your ESLint config:

\`\`\`js
rules: {
  'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '(useAsync)' }],
}
\`\`\`

### useAsyncReducer

Like \`useReducer\`, but \`dispatch\` also accepts an async function that can dispatch more actions and read the latest state. The third value is \`true\` while any async action is running.

\`\`\`tsx
import { useAsyncReducer } from '@koiwu/react-hooklink';

type State = { name: string };
type Action = { type: 'loaded'; name: string };

const reducer = (state: State, action: Action): State => ({ ...state, name: action.name });

export function Account() {
  const [state, dispatch, pending] = useAsyncReducer(reducer, { name: '' });

  const load = () =>
    dispatch(async (dispatch) => {
      const response = await fetch('/api/me');
      const { name } = (await response.json()) as State;
      dispatch({ type: 'loaded', name });
    });

  return (
    <button onClick={load} disabled={pending}>
      {state.name || 'Load'}
    </button>
  );
}
\`\`\`

### createReducerHook

Builds a reducer hook from plain functions, with typed actions. Each function takes the state first; anything after it becomes the action's arguments. Call it outside your components.

\`\`\`tsx
import { createReducerHook } from '@koiwu/react-hooklink';

const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

export function Counter() {
  const [count, actions] = useCounter();

  return (
    <>
      <button onClick={() => actions.add(5)}>{count}</button>
      <button onClick={actions.reset}>Reset</button>
    </>
  );
}
\`\`\`

## Context

### createStrictContext

A context whose hook throws a clear error when the provider is missing. Returns \`[Provider, useValue]\`.

\`\`\`tsx
import { createStrictContext } from '@koiwu/react-hooklink';

const [ThemeProvider, useTheme] = createStrictContext<'light' | 'dark'>('Theme');

function Label() {
  return <p>Theme: {useTheme()}</p>;
}

export function App() {
  return (
    <ThemeProvider value="dark">
      <Label />
    </ThemeProvider>
  );
}
\`\`\`

### createSelectableContext

A context whose consumers re-render only when the part they select changes. Give the provider a new value instead of mutating the old one. If your selector builds a new object or array, pass a second function that says when two results are equal.

A consumer still re-renders when its parent does, so wrap it in \`memo\` or pass it to the provider as \`children\`.

React can pause a transition partway. If the value is changing, it then redoes the whole update without pausing, so that every component sees the same data, as happens with Redux and Zustand. So:

- A value built while rendering, such as \`value={{ user, count }}\`, is new every time. Build it with \`useMemo\`, so that transitions which do not change it can still pause.
- Write selectors that cope with data that is not there yet, such as \`state.people[id]?.name\`. One that throws here can make React log an error and recover by putting the waiting update on screen at once, loading fallbacks included.

\`\`\`tsx
import { memo, useState } from 'react';
import { createSelectableContext } from '@koiwu/react-hooklink';

interface State {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<State>('Store');

// Re-renders when \`user\` changes, not when \`count\` does.
const UserName = memo(function UserName() {
  return <p>{useStore((state) => state.user)}</p>;
});

export function App() {
  const [state, setState] = useState<State>({ user: 'Koi', count: 0 });

  return (
    <StoreProvider value={state}>
      <button onClick={() => setState({ ...state, count: state.count + 1 })}>{state.count}</button>
      <UserName />
    </StoreProvider>
  );
}
\`\`\`

## Developer tools (experimental)

Hooks that hold a value can report it, as groundwork for Hooklink DevTools. Nothing is collected until something calls \`inspector.enable()\`.

\`inspector.entries()\` lists each one's \`hook\`, \`label\` and \`value\`. It only reports: values are copies, so nothing done to them reaches your app. Getters are never run, and they, functions and page elements appear as short names. The same goes for what an Error, a Map or a Set holds. A value that cannot be copied shows as \`[unreadable]\`. While it is on, those copies hold whatever your hooks do, cookies and saved data included, so call \`enable()\` only in development.

Saved and shared state is named by its key, and context by its name. Name other values with a \`label\`:

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean(false, { label: 'menu open' });

  return <button onClick={open.toggle}>{open.value ? 'Close' : 'Menu'}</button>;
}
\`\`\`

\`label\` works on \`useBoolean\`, \`useObjectState\`, \`useArray\`, \`useStateRef\`, \`useResettableState\`, \`useStateMachine\`, \`useAsync\` (third argument), \`useAsyncReducer\` and hooks made with \`createReducerHook\`. \`inspector\` and \`InspectEntry\` may change in any release.

## Server rendering

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server. Forms render their initial values on the server; a draft is read only after the page has loaded.

## Development

- \`npm test\`: run the tests
- \`npm run test:coverage\`: run the tests and check coverage
- \`npm run test:browser\`: try the built package in Chromium, Firefox and WebKit. Run \`npx playwright install chromium firefox webkit\` once first
- \`npm run typecheck\`: check types
- \`npm run lint\`: check code style and hook rules
- \`npm run build\`: build into \`dist/\`
- \`npm run size\`: after a build, show what each import costs and check the limits

See [RELEASING.md](RELEASING.md) to publish a version, and [CHANGELOG.md](CHANGELOG.md) for what changed.

## Author

Made by [Koiwu Beyan](https://koiwu.com), Senior Front-End / Full-Stack Engineer. Report a bug or ask a question in [GitHub issues](https://github.com/wuuster/koiwu/issues). To get in touch with the developer, see [About the developer](https://wuuster.github.io/hooklink-demo/#about) on the docs site.

## License

[MIT](LICENSE)
`)?.[1]??``;function fo(e){return/```\w*\n([\s\S]*?)```/.exec(uo(e))?.[1]?.trim()??``}var po=e=>e.replace(/```[\s\S]*?```/g,``).split(`

`).map(e=>e.trim()).filter(Boolean),mo=e=>RegExp(`\\n## ${e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(`# @koiwu/react-hooklink

Small, typed React hooks and helpers for state, timers, browser APIs, async work and context.

Live examples and API reference: https://wuuster.github.io/hooklink-demo/

- Works with React 18 and 19
- Needs TypeScript 5 or newer, if you use TypeScript
- Written in TypeScript, with types included
- No dependencies besides React
- Safe to render on the server
- Unused hooks are left out of your bundle

## Install

\`\`\`bash
npm install @koiwu/react-hooklink
\`\`\`

The package ships ES modules only. With React Server Components (such as the Next.js App Router), use these hooks in client components.

## What's inside

| Group | Hooks and helpers |
| --- | --- |
| State | [\`useBoolean\`](#useboolean), [\`useObjectState\`](#useobjectstate), [\`useArray\`](#usearray), [\`useStateRef\`](#usestateref), [\`useResettableState\`](#useresettablestate), [\`usePrevious\`](#useprevious), [\`useGlobalState\`](#useglobalstate), [\`useDerivedState\`](#usederivedstate), [\`useStateMachine\`](#usestatemachine) |
| Saved state | [\`useLocalStorage\`](#uselocalstorage), [\`useSessionStorage\`](#usesessionstorage), [\`usePersistedState\`](#usepersistedstate), [\`useCookie\`](#usecookie), [\`useURLState\`](#useurlstate) |
| Timing and callbacks | [\`useDebounce\`](#usedebounce), [\`useThrottle\`](#usethrottle), [\`useTimeout\`](#usetimeout), [\`useInterval\`](#useinterval), [\`useEventCallback\`](#useeventcallback) |
| Browser and DOM | [\`useElement\`](#useelement), [\`useElementSize\`](#useelementsize), [\`useWindowSize\`](#usewindowsize), [\`useEventListener\`](#useeventlistener), [\`useClickOutside\`](#useclickoutside), [\`useKeyStroke\`](#usekeystroke), [\`useScroll\`](#usescroll), [\`useIntersectionObserver\`](#useintersectionobserver), [\`useMediaQuery\`](#usemediaquery), [\`useClipboard\`](#useclipboard), [\`useIdle\`](#useidle), [\`useOnlineStatus\`](#useonlinestatus), [\`usePageVisibility\`](#usepagevisibility) |
| Accessibility | [\`useReducedMotion\`](#usereducedmotion), [\`useScrollLock\`](#usescrolllock), [\`useRestoreFocus\`](#userestorefocus), [\`useFocusTrap\`](#usefocustrap), [\`useInert\`](#useinert), [\`useAnnouncer\`](#useannouncer), [\`useRovingTabIndex\`](#userovingtabindex), [\`useFocusVisible\`](#usefocusvisible) |
| Forms | [\`useForm\`](#useform), [\`useField\`](#usefield), [\`useFieldArray\`](#usefieldarray), [\`useWatch\`](#usewatch), [\`useFormState\`](#useformstate), [\`useValidation\`](#usevalidation), [\`useDirtyState\`](#usedirtystate), [\`useAutoSave\`](#useautosave), [\`useMultiStepForm\`](#usemultistepform) |
| Async and reducers | [\`useAsync\`](#useasync), [\`useAsyncReducer\`](#useasyncreducer), [\`createReducerHook\`](#createreducerhook) |
| Context | [\`createStrictContext\`](#createstrictcontext), [\`createSelectableContext\`](#createselectablecontext) |

## What hooks return

- **A single value** when there is one thing to read: \`useDebounce\`, \`useMediaQuery\`, \`useIdle\`.
- **An array** when the hook works like \`useState\` or \`useReducer\`, value first: \`useGlobalState\`, \`useLocalStorage\`, \`useElement\`.
- **An object** when there are named parts, helpers or a status: \`useBoolean\`, \`useAsync\`, \`useClipboard\`.

Take \`ref\` out of an object as you call the hook (\`const { ref, width } = useElementSize()\`). Reading \`size.ref\` while rendering trips React's \`react-hooks/refs\` lint rule.

## State

### useBoolean

A true/false value. Returns \`value\`, \`setValue\`, \`setTrue\`, \`setFalse\` and \`toggle\`.

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Details() {
  const open = useBoolean();

  return (
    <>
      <button onClick={open.toggle}>Details</button>
      {open.value && <p>Here they are.</p>}
    </>
  );
}
\`\`\`

### useObjectState

State for a plain object. Updates are merged in, one level deep. Returns \`[state, update, reset]\`.

\`\`\`tsx
import { useObjectState } from '@koiwu/react-hooklink';

export function Profile() {
  const [user, updateUser, resetUser] = useObjectState({ name: '', age: 0 });

  return (
    <>
      <input value={user.name} onChange={(e) => updateUser({ name: e.target.value })} />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Age: {user.age}</button>
      <button onClick={resetUser}>Reset</button>
    </>
  );
}
\`\`\`

### useArray

State for a list. Returns \`items\`, \`setItems\`, \`push\`, \`updateAt\`, \`removeAt\`, \`clear\` and \`reset\`.

\`\`\`tsx
import { useArray } from '@koiwu/react-hooklink';

export function Todos() {
  const { items, push, removeAt } = useArray<string>();

  return (
    <>
      <button onClick={() => push('New task')}>Add</button>
      <ul>
        {items.map((item, i) => (
          <li key={i} onClick={() => removeAt(i)}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

### useStateRef

Like \`useState\`, plus a read-only ref that has the new value as soon as you set it. Returns \`[state, setState, ref]\`.

\`\`\`tsx
import { useStateRef } from '@koiwu/react-hooklink';

export function Counter() {
  const [count, setCount, countRef] = useStateRef(0);

  const add = () => {
    setCount(countRef.current + 1);
    console.log(countRef.current); // already the new number
  };

  return <button onClick={add}>{count}</button>;
}
\`\`\`

### useResettableState

Like \`useState\`, plus a way back. Returns \`[value, setValue, reset]\`.

\`\`\`tsx
import { useResettableState } from '@koiwu/react-hooklink';


export function Search() {
  const [query, setQuery, reset] = useResettableState('');

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <button onClick={reset}>Clear</button>
    </>
  );
}
\`\`\`

### usePrevious

The value from before the latest change, or \`undefined\` before any change. Pass a primitive or memoized value.

\`\`\`tsx
import { usePrevious } from '@koiwu/react-hooklink';


export function Price({ amount }: { amount: number }) {
  const before = usePrevious(amount);

  return (
    <p>
      {amount} {before !== undefined && <del>{before}</del>}
    </p>
  );
}
\`\`\`

### useGlobalState

Like \`useState\`, shared by every component that uses the same key. The first initial value to reach the screen wins, so give each key one initial value and one type. The value lasts until the page reloads.

\`\`\`tsx
import { useGlobalState } from '@koiwu/react-hooklink';

function AddButton() {
  const [, setCount] = useGlobalState('cart', 0);
  return <button onClick={() => setCount((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [count] = useGlobalState('cart', 0);
  return <span>{count}</span>;
}

export function Shop() {
  return (
    <>
      <AddButton />
      <CartBadge />
    </>
  );
}
\`\`\`

### useDerivedState

Reads something computed from a \`useGlobalState\` value and re-renders only when that result changes. Returns \`[result, setValue]\`, where \`setValue\` replaces the whole value. If the selector builds a new object or array, pass a fourth argument that says when two results are equal.

\`\`\`tsx
import { useDerivedState } from '@koiwu/react-hooklink';


// Re-renders when the cart becomes empty or stops being empty, not on every item.
export function CartBadge() {
  const [hasItems] = useDerivedState('cart', [], (items: string[]) => items.length > 0);

  return hasItems ? <span>●</span> : null;
}

// Changes the cart without ever re-rendering for it.
export function AddApple() {
  const [, setCart] = useDerivedState('cart', [] as string[], () => null);

  return <button onClick={() => setCart((items) => [...items, 'apple'])}>Add apple</button>;
}
\`\`\`

### useStateMachine

State that changes only along the transitions you list. Returns \`state\`, \`send\`, \`can\` and \`reset\`. An event the current state does not handle is ignored. The definition is read once; if you declare it outside the component, add \`as const\`.

\`\`\`tsx
import { useStateMachine } from '@koiwu/react-hooklink';


export function Upload() {
  const upload = useStateMachine({
    initial: 'idle',
    states: {
      idle: { start: 'sending' },
      sending: { finish: 'done', fail: 'idle' },
      done: {},
    },
  });

  return (
    <button disabled={!upload.can('start')} onClick={() => upload.send('start')}>
      {upload.state}
    </button>
  );
}
\`\`\`

### useLocalStorage

Like \`useState\`, saved in \`localStorage\` as JSON and kept in step across components and tabs. Returns \`[value, setValue, remove]\`. The initial value is used when nothing is saved or the saved text is not valid JSON. The shape of saved data is not checked. If the browser refuses a save or a removal, the change stays in memory until something newer is saved, and is lost when the page closes. A refused removal only hides the value on this page: it is still saved in the browser and comes back after a reload, so do not take a cleared screen as proof that something was deleted.

Values come back as JSON leaves them: a \`Date\` returns as a string, and a \`Map\` or \`Set\` as an empty object.

\`\`\`tsx
import { useLocalStorage } from '@koiwu/react-hooklink';

export function ThemeToggle() {
  const [theme, setTheme, forgetTheme] = useLocalStorage('theme', 'light');

  return (
    <>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>
      <button onClick={forgetTheme}>Forget</button>
    </>
  );
}
\`\`\`

### useSessionStorage

Like \`useLocalStorage\`, but the value lasts only as long as the browser tab.

\`\`\`tsx
import { useSessionStorage } from '@koiwu/react-hooklink';


export function Wizard() {
  const [step, setStep] = useSessionStorage('step', 1);

  return <button onClick={() => setStep((current) => current + 1)}>Step {step}</button>;
}
\`\`\`

### usePersistedState

Like \`useLocalStorage\`, with a storage of your choice: anything with \`getItem\`, \`setItem\` and \`removeItem\` that works without waiting. Declare it outside the component, or keep it in \`useMemo\` if it depends on props. A new key or a new storage starts from the initial value passed with it. \`window.localStorage\` and \`window.sessionStorage\` passed in are treated as the very ones \`useLocalStorage\` and \`useSessionStorage\` use. Keep the provider, and an initial value that is an object, outside the component: written inline, each render makes a new one, so until something is saved the value is a new object on every render.

\`\`\`tsx
import { usePersistedState, type StorageProvider } from '@koiwu/react-hooklink';


const memory = new Map<string, string>();
const storage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

export function Draft() {
  const [draft, setDraft] = usePersistedState('draft', '', { storage });

  return <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />;
}
\`\`\`

### useURLState

State kept in a query parameter such as \`?tab=billing\`, so it can be shared as a link. Returns \`[value, setValue, remove]\`. Values are strings. Pass \`{ push: true }\` to make each change a history entry. Changes a router makes itself show up on its next render.

\`\`\`tsx
import { useURLState } from '@koiwu/react-hooklink';


export function Tabs() {
  const [tab, setTab] = useURLState('tab', 'profile');

  return <button onClick={() => setTab('billing')}>{tab}</button>;
}
\`\`\`

### useCookie

Reads, sets and removes a cookie. Returns \`[value, set, remove]\`. Options for \`set\` are \`maxAge\` (seconds), \`path\`, \`domain\`, \`sameSite\` and \`secure\`. To remove a cookie, pass the same \`path\` and \`domain\` you set it with.

Changes made through the hook update every component using it. \`HttpOnly\` cookies are invisible to JavaScript, so this is not for auth tokens.

Where cookies are blocked, the value stays \`undefined\`. Setting or removing throws if the name, path, domain or \`sameSite\` contains \`;\` or a control character, or the name contains \`=\`. Setting also throws on a \`maxAge\` that cannot be written as whole seconds, such as \`NaN\` or \`Infinity\`; a fraction is rounded down.

\`\`\`tsx
import { useCookie } from '@koiwu/react-hooklink';

export function Language() {
  const [language, setLanguage, removeLanguage] = useCookie('language');

  return (
    <>
      <p>Language: {language ?? 'not set'}</p>
      <button onClick={() => setLanguage('en', { maxAge: 60 * 60 * 24 * 365 })}>English</button>
      <button onClick={() => removeLanguage()}>Clear</button>
    </>
  );
}
\`\`\`

## Timing and callbacks

### useDebounce

Returns a value once it has stopped changing for the given time. Pass a primitive or memoized value: a new object on every render never settles.

\`\`\`tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

export function Search() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Searching for: {query}</p>
    </>
  );
}
\`\`\`

### useThrottle

Follows a value, but changes at most once per interval. The latest value always arrives. Pass a primitive or memoized value.

\`\`\`tsx
import { useState } from 'react';
import { useThrottle } from '@koiwu/react-hooklink';


export function Slider() {
  const [value, setValue] = useState(0);
  const slow = useThrottle(value, 200);

  return (
    <>
      <input type="range" value={value} onChange={(event) => setValue(Number(event.target.value))} />
      <p>Sent: {slow}</p>
    </>
  );
}
\`\`\`

### useTimeout

Runs a function once after a delay. Pass \`null\` to cancel. A new function does not restart the timer.

\`\`\`tsx
import { useBoolean, useTimeout } from '@koiwu/react-hooklink';

export function Toast() {
  const open = useBoolean(true);
  useTimeout(open.setFalse, open.value ? 3000 : null);

  return open.value ? <p>Saved!</p> : null;
}
\`\`\`

### useInterval

Runs a function repeatedly. Pass \`null\` to pause.

\`\`\`tsx
import { useState } from 'react';
import { useBoolean, useInterval } from '@koiwu/react-hooklink';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return <button onClick={running.toggle}>{seconds}s</button>;
}
\`\`\`

### useEventCallback

A function that keeps the same identity but always sees the latest values. Call it from event handlers and effects, not during render.

\`\`\`tsx
import { memo, useState } from 'react';
import { useEventCallback } from '@koiwu/react-hooklink';

const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  return <button onClick={onSend}>Send</button>;
});

export function Chat() {
  const [text, setText] = useState('');
  // The same function on every render, so SendButton does not re-render as you type.
  const send = useEventCallback(() => alert(text));

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SendButton onSend={send} />
    </>
  );
}
\`\`\`

## Browser and DOM

### useElement

A callback ref that keeps the DOM node in state, so your component knows when the node appears. Use it wherever another hook asks for an element.

\`\`\`tsx
import { useEffect } from 'react';
import { useBoolean, useElement } from '@koiwu/react-hooklink';

export function Rename() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  // Runs when the input appears.
  useEffect(() => input?.focus(), [input]);

  return editing.value ? <input ref={inputRef} /> : <button onClick={editing.setTrue}>Rename</button>;
}
\`\`\`

### useEventListener

Adds an event listener and removes it for you. Leave the target out to listen on \`window\`, or pass an element from \`useElement\`. A \`null\` target means "not there yet". A fourth argument takes the usual \`addEventListener\` options, \`signal\` included.

\`\`\`tsx
import { useState } from 'react';
import { useElement, useEventListener } from '@koiwu/react-hooklink';

export function Status() {
  const [online, setOnline] = useState(true);
  useEventListener('online', () => setOnline(true));
  useEventListener('offline', () => setOnline(false));

  const [box, boxRef] = useElement<HTMLDivElement>();
  useEventListener('dblclick', () => alert('Double-clicked'), box);

  return <div ref={boxRef}>{online ? 'Online' : 'Offline'}</div>;
}
\`\`\`

### useClickOutside

Calls a function when the user presses outside an element. Put the returned ref on that element, and include the button that opens a menu inside it. Content rendered through a portal counts as outside.

\`\`\`tsx
import { useBoolean, useClickOutside } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(open.setFalse);

  return (
    <div ref={ref}>
      <button onClick={open.toggle}>Menu</button>
      {open.value && <p>Settings</p>}
    </div>
  );
}
\`\`\`

### useKeyStroke

Calls a function when a key or combination is pressed, such as \`'esc'\`, \`'ctrl+k'\` or \`['mod+s', '?']\`. \`mod\` means Ctrl or Cmd. Options are \`target\`, \`preventDefault\` and \`ignoreInputs\`.

\`\`\`tsx
import { useBoolean, useKeyStroke } from '@koiwu/react-hooklink';

export function Editor() {
  const help = useBoolean();
  useKeyStroke('mod+s', () => console.log('save'), { preventDefault: true });
  useKeyStroke('?', help.setTrue, { ignoreInputs: true });
  useKeyStroke('esc', help.setFalse);

  return help.value ? <p>Ctrl/Cmd+S saves.</p> : <textarea />;
}
\`\`\`

### useScroll

The scroll position of the page, or of an element. Updates at most every 100 ms; change that with the second argument.

\`\`\`tsx
import { useElement, useScroll } from '@koiwu/react-hooklink';

export function ScrollInfo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <>
      <p>
        Page: {page.y}px. Panel: {inside.y}px.
      </p>
      <div ref={panelRef} style={{ height: 100, overflow: 'auto' }}>
        <div style={{ height: 500 }} />
      </div>
    </>
  );
}
\`\`\`

### useMediaQuery

Whether a CSS media query matches. The optional second argument is the answer to use during server rendering.

\`\`\`tsx
import { useMediaQuery } from '@koiwu/react-hooklink';

export function Layout() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <p>
      {wide ? 'Wide' : 'Narrow'} screen, {dark ? 'dark' : 'light'} theme
    </p>
  );
}
\`\`\`

### useElementSize

The size of an element, border included. Returns \`ref\`, \`width\` and \`height\`.

\`\`\`tsx
import { useElementSize } from '@koiwu/react-hooklink';


export function Panel() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <div ref={ref}>
      {width} × {height}
    </div>
  );
}
\`\`\`

### useWindowSize

The size of the window. Returns \`width\` and \`height\`.

\`\`\`tsx
import { useWindowSize } from '@koiwu/react-hooklink';


export function Layout() {
  const { width } = useWindowSize();

  return <p>{width < 600 ? 'Narrow' : 'Wide'}</p>;
}
\`\`\`

### useIntersectionObserver

Whether an element is in view. Returns \`ref\`, \`isIntersecting\` and the latest \`entry\`. Options are \`root\`, \`rootMargin\` and \`threshold\`.

\`\`\`tsx
import { useIntersectionObserver } from '@koiwu/react-hooklink';


export function LazyChart() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });

  return <div ref={ref}>{isIntersecting ? 'Chart' : 'Waiting'}</div>;
}
\`\`\`

### useClipboard

Copies text. Returns \`copy\`, \`copied\` (true for two seconds by default) and \`error\`, which describe the latest copy. Browsers allow this only on secure pages, usually in response to a click.

\`\`\`tsx
import { useClipboard } from '@koiwu/react-hooklink';


export function CopyLink({ url }: { url: string }) {
  const { copy, copied } = useClipboard();

  return <button onClick={() => copy(url)}>{copied ? 'Copied' : 'Copy link'}</button>;
}
\`\`\`

### useIdle

\`true\` once the user has done nothing for the given time (one minute by default).

\`\`\`tsx
import { useIdle } from '@koiwu/react-hooklink';


export function Status() {
  const away = useIdle(5 * 60_000);

  return <p>{away ? 'Away' : 'Here'}</p>;
}
\`\`\`

### useOnlineStatus

Whether the browser believes it is online. \`true\` can still mean the network leads nowhere.

\`\`\`tsx
import { useOnlineStatus } from '@koiwu/react-hooklink';


export function Offline() {
  return useOnlineStatus() ? null : <p>You are offline.</p>;
}
\`\`\`

### usePageVisibility

\`false\` while the tab is hidden, for example to pause work.

\`\`\`tsx
import { usePageVisibility, useInterval } from '@koiwu/react-hooklink';


export function Refresh({ load }: { load: () => void }) {
  useInterval(load, usePageVisibility() ? 5000 : null);

  return null;
}
\`\`\`

## Accessibility

Hooks for focus, announcements, motion and keyboard navigation. They add no ARIA of their own: give a dialog its \`role\` and \`aria-modal\`, and a toolbar its \`role="toolbar"\`.

**For a modal, use a native \`<dialog>\` opened with \`showModal()\` first.** The browser traps focus, makes the rest of the page inert, closes on Escape and returns focus. These hooks are for what it does not cover: custom menus, popovers and drawers, code that cannot move to \`<dialog>\` yet, and the pieces around a dialog, such as announcements and arrow-key navigation.

For a custom modal, combine \`useFocusTrap\` (which also returns focus when the modal closes), \`useInert\` and \`useScrollLock\`. Both of the first two give back a ref, so put them on the same element with one small callback. In a browser without \`inert\`, the trap still keeps Tab inside.

\`\`\`tsx
import { useCallback } from 'react';
import {
  useBoolean,
  useFocusTrap,
  useInert,
  useKeyStroke,
  useScrollLock,
} from '@koiwu/react-hooklink';

export function Modal() {
  const open = useBoolean();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <>
      <button onClick={open.setTrue}>Delete</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Delete this file?">
          <button onClick={open.setFalse}>Cancel</button>
          <button onClick={open.setFalse}>Delete</button>
        </div>
      )}
    </>
  );
}
\`\`\`

If one modal can open another, turn the older one's Escape key off while the newer is open, so that Escape closes only the newest: \`useKeyStroke('esc', close, { target: covered ? null : undefined })\`, where \`covered\` is \`true\` while the newer modal is open.

### useReducedMotion

\`true\` when the user has asked their system for less motion (\`prefers-reduced-motion: reduce\`). On the server it returns its argument, which is \`true\` by default: the page starts calm, and a visitor with no preference sees motion begin once it loads.

\`\`\`tsx
import { useReducedMotion } from '@koiwu/react-hooklink';

export function Welcome() {
  const reduced = useReducedMotion();

  return <h1 className={reduced ? 'title' : 'title slide-in'}>Welcome back</h1>;
}
\`\`\`

### useScrollLock

Stops the page scrolling while \`locked\` is \`true\` (the default), and keeps it from jumping sideways when the scrollbar goes. Scrolling inside the modal still works. Locks can overlap, and the page unlocks when the last one lets go. It does not support vertical writing modes, and has not been checked on iOS Safari, which handles page scrolling differently.

\`\`\`tsx
import { useBoolean, useScrollLock } from '@koiwu/react-hooklink';

export function Drawer() {
  const open = useBoolean();
  useScrollLock(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Details</button>
      {open.value && (
        <aside aria-label="Details">
          <button onClick={open.setFalse}>Close</button>
        </aside>
      )}
    </>
  );
}
\`\`\`

### useRestoreFocus

Returns focus to where it was when \`active\` turned on, once it turns off or the component unmounts, if that element is still on the page. The element is the one the user pressed or that had focus as \`active\` turned on: a press counts first, because Safari does not focus a button when it is clicked, and that only works if the hook is already mounted when the press happens. Pass \`returnTo\` when neither is right, such as for a menu opened with a shortcut. \`preventScroll\` stops the browser scrolling to the element, and \`keepMovedFocus\` leaves focus alone when the user has already moved it somewhere visible.

\`\`\`tsx
import { useBoolean, useRestoreFocus } from '@koiwu/react-hooklink';

export function Rename() {
  const open = useBoolean();
  useRestoreFocus(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useFocusTrap

Keeps Tab and Shift+Tab inside an element while \`active\` is \`true\`. Put the returned ref on the container. Focus moves in when it turns on, unless it is already inside (an \`autoFocus\` field stays focused), and goes back when it turns off. Set \`initialFocus\` to \`'container'\` or \`false\` to start somewhere else, \`restoreFocus: false\` to leave focus where it ends up, and \`returnTo\` to name where it goes back to.

It copes with radio groups (only buttons with the same, non-empty \`name\` are a group), with the focused element being removed or disabled (focus moves to its neighbour), and with traps inside traps: only the newest one acts. Content that a modal opens into another part of the page, such as a select menu, counts as outside unless you mark it \`data-hooklink-keep\` or name it with \`keep\`. It does not enter shadow DOM or cross-origin frames, and it treats a positive \`tabindex\` as \`0\`. It does not close anything on Escape: use \`useKeyStroke\`.

\`\`\`tsx
import { useBoolean, useFocusTrap, useKeyStroke } from '@koiwu/react-hooklink';

export function Invite() {
  const open = useBoolean();
  const ref = useFocusTrap<HTMLDivElement>(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <>
      <button onClick={open.setTrue}>Invite</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Invite">
          <input aria-label="Email" />
          <button onClick={open.setFalse}>Send</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useInert

Makes everything outside an element unreachable by pointer, keyboard and screen reader while \`active\` is \`true\`, using the browser's \`inert\` attribute. Put the returned ref on the modal. Only the content beside it is touched, never what it sits inside.

Elements added behind the modal while it is open are made inert too. A pop-up that the modal opens into another part of the page, such as a menu, needs \`data-hooklink-keep\` or the \`keep\` option (a CSS selector) to stay usable; \`observe: false\` turns the watching off. Live regions made by \`useAnnouncer\` are always left alone. In a browser without \`inert\` this does nothing, so pair it with \`useFocusTrap\`.

\`\`\`tsx
import { useBoolean, useInert } from '@koiwu/react-hooklink';

export function Panel() {
  const open = useBoolean();
  const ref = useInert<HTMLDivElement>(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Settings</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Settings">
          <button onClick={open.setFalse}>Close</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useAnnouncer

Tells screen readers that something changed, such as "3 results" or "Saved", without moving focus. It returns a function that takes the message and, if it cannot wait, \`'assertive'\`. Messages that arrive close together are all added to the page, in order, and one sent twice is added twice, so a screen reader is offered each of them. What it speaks, and how, is up to the screen reader and its settings. Call it from an event handler or an ordinary effect. A message sent from a \`useLayoutEffect\` in a component below the hook is lost when React's \`<Activity>\` shows hidden content again, because that effect runs before the hook's own.

The hidden regions it speaks through are added to the page when the component mounts, so they exist before the first message. Inside a modal, the rest of the page is out of reach of a screen reader: pass the element as \`container\` (for a native \`<dialog>\`, the dialog itself), and give that element child elements, not only text. It does nothing on the server.

\`\`\`tsx
import { useAnnouncer } from '@koiwu/react-hooklink';

export function Save({ save }: { save: () => Promise<void> }) {
  const announce = useAnnouncer();

  return (
    <button
      onClick={() => {
        save().then(
          () => announce('Saved'),
          () => announce('Could not save', 'assertive'),
        );
      }}
    >
      Save
    </button>
  );
}
\`\`\`

### useRovingTabIndex

One Tab stop for a group, with the arrow keys moving between its items: a toolbar, a tab list or a menu. Spread \`getContainerProps()\` on the element around the items and \`getItemProps(index)\` on each item. It returns those two, and \`activeIndex\` and \`setActiveIndex\`.

Options are \`orientation\` (\`'horizontal'\` by default, \`'vertical'\` or \`'both'\`), \`loop\` (on), \`initialIndex\` and \`skipDisabled\`. Home and End jump to the ends, and in a right-to-left page the horizontal arrows swap. A native \`disabled\` item, and one that is hidden (with \`hidden\`, \`inert\` or CSS such as \`display: none\`), is always skipped. An item marked \`aria-disabled="true"\` stays reachable, as a menu needs, unless you set \`skipDisabled\`, as a toolbar usually wants. The arrow keys are left alone inside text fields, selects and editable elements. The active item is tracked by its index: if it is removed, disabled or hidden, the next usable one takes over, so one item always stays tabbable. Give items the indices you pass to \`getItemProps\`, and keep them in the order they appear.

\`\`\`tsx
import { useRovingTabIndex } from '@koiwu/react-hooklink';

export function Toolbar() {
  const { getContainerProps, getItemProps } = useRovingTabIndex<HTMLDivElement>();

  return (
    <div role="toolbar" aria-label="Formatting" {...getContainerProps()}>
      <button {...getItemProps(0)}>Bold</button>
      <button {...getItemProps(1)}>Italic</button>
      <button {...getItemProps(2)} disabled>
        Underline
      </button>
    </div>
  );
}
\`\`\`

### useFocusVisible

Whether the browser would show a focus indicator on an element right now, for what CSS \`:focus-visible\` cannot do, such as showing a hint or drawing your own ring. Put the returned \`ref\` on the element. It reads the browser's own answer when the element gains focus and when a key is pressed, so a click on a button gives \`false\`, a text field \`true\`, and a key press while the button has focus \`true\`. If the browser cannot evaluate \`:focus-visible\`, it returns \`true\`. Only the element itself counts, not what is inside it.

\`\`\`tsx
import { useFocusVisible } from '@koiwu/react-hooklink';

export function Save() {
  const { ref, focusVisible } = useFocusVisible<HTMLButtonElement>();

  return <button ref={ref}>{focusVisible ? 'Save (press Enter)' : 'Save'}</button>;
}
\`\`\`

These hooks are designed toward WCAG 2.2 AA, and are not certified against it. Their tests run in jsdom on React 18 and 19, and in Chromium, Firefox and WebKit, where each test page is also scanned with axe-core. Automated checks find only some problems, so test your own pages with a keyboard and a screen reader.

## Forms

Hooks for forms with no components attached: you keep your own markup. They keep their state outside React, so typing in one field renders only the component that reads that field, however large the form.

- Fields are addressed by path, such as \`'address.city'\` or \`'payments.0.amount'\`. Paths and values are typed from your initial values. A path that is empty, too long or too deep, or that names \`__proto__\`, \`constructor\` or \`prototype\`, throws a \`FormPathError\` instead of writing anywhere.
- Checks run when a field loses focus, then on every change while it shows a message (\`validateOn: 'blur'\`, the default). \`'change'\` checks as people type, and \`'submit'\` only on submit.
- A schema can be anything that follows [Standard Schema](https://standardschema.dev): Zod, Valibot and ArkType need no adapter. Fields hold the schema's input type, and \`onSubmit\` receives its output type. A check that throws or rejects counts as a failure, never as a pass.
- Messages are kept for you to show. Nothing is rendered for you, and nothing about a value or a message is sent to the inspector.

### useForm

Takes the initial values and, if you like, a schema, checks for single fields and an \`onSubmit\`. \`form.field(path)\` gives the props for an input: \`name\`, \`id\`, \`value\`, \`onChange\` (it takes an event or a value), \`onBlur\`, a \`ref\` (so a failed submit can focus the first invalid field in page order) and, while the field shows a message, \`aria-invalid\` and \`aria-describedby\`. Spread \`form.errorProps(path)\` on the element that shows the message, and \`form.formProps\` on the \`<form>\`.

\`\`\`tsx
import { useForm } from '@koiwu/react-hooklink';

type Signup = { email: string; password: string; agree: boolean };

export function SignupForm() {
  const form = useForm<Signup>({
    initialValues: { email: '', password: '', agree: false },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
    onSubmit: async (values, { signal }) => {
      const response = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values), signal });
      if (!response.ok) return { formError: 'We could not sign you up. Try again.' };
    },
  });

  return (
    <form {...form.formProps}>
      <label>
        Email
        <input type="email" {...form.field('email')} />
      </label>
      <p {...form.errorProps('email')}>{form.errors.email}</p>

      <label>
        Password
        <input type="password" {...form.field('password')} />
      </label>

      <label>
        <input type="checkbox" {...form.field('agree', { type: 'checkbox' })} />I agree
      </label>

      {form.formError && <p role="alert">{form.formError}</p>}
      <button disabled={form.submitting}>Sign up</button>
    </form>
  );
}
\`\`\`

Details worth knowing:

- **Checking order.** A field's own \`validate\` runs first, then the schema's issues for that field, then \`validateAsync\`, and only if the others found nothing. \`fields\` keys may use \`*\` for each item of a list: \`'payments.*.amount'\`.
- **Late answers.** Each field's checks are numbered, and a late answer for an older value is dropped. A message you set by hand with \`setError\` while a check was running is kept: the check never replaces something newer than itself, whether it checks one field or the whole form, and while it stands the check (and so a submit) does not pass. A required-field message is shown for a field the values do not have yet, too. Submitting checks everything again and ignores earlier checks that are still running.
- **Submitting.** One submit runs at a time. If a field is invalid, \`onSubmit\` is not called and the first invalid field gets focus. \`onSubmit\` may return \`{ errors, formError }\` to show what the server said. A server message appears only on a field that has not changed since the submit; messages for fields that changed are dropped and counted in \`form.droppedErrors\`, with a message for the form. If \`onSubmit\` throws, \`form.submitError\` holds what it threw. \`signal\` aborts when the form unmounts or is reset.
- **Resetting.** \`form.reset()\` and \`form.reset(values)\` clear everything, and \`form.resetField(path)\` one field. New \`initialValues\` are ignored unless you pass \`reinitialize: true\`, which takes them in without overwriting fields that were edited.

### useField

One field, reading and re-rendering on its own. Use it in a small component for each input of a large form, so that the form component does not render when a field changes. \`props\` goes on a native input, \`errorProps\` on the element that shows the message.

\`\`\`tsx
import { useField, type Form } from '@koiwu/react-hooklink';

type Profile = { name: string; city: string };

export function TextInput({ form, name, label }: { form: Form<Profile>; name: 'name' | 'city'; label: string }) {
  const field = useField(form, name);

  return (
    <label>
      {label}
      <input {...field.props} />
      <span {...field.errorProps}>{field.error}</span>
    </label>
  );
}
\`\`\`

It also returns \`value\`, \`touched\`, \`dirty\`, \`setValue\` and \`blur\`.

### useFieldArray

A list of items, such as payments. Each item has a \`key\` that stays with it when the list is reordered, so use that as the React \`key\`. Messages follow their items: remove the first payment and the message for the second stays with the second.

\`\`\`tsx
import { useFieldArray, useForm } from '@koiwu/react-hooklink';

type Invoice = { payments: { amount: string }[] };

export function Payments() {
  const form = useForm<Invoice>({ initialValues: { payments: [{ amount: '' }] } });
  const payments = useFieldArray(form, 'payments');

  return (
    <form {...form.formProps}>
      {payments.items.map((item) => (
        <div key={item.key}>
          <input aria-label={\`Payment \${item.index + 1}\`} {...form.field(\`payments.\${item.index}.amount\`)} />
          <button type="button" onClick={() => payments.remove(item.index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => payments.append({ amount: '' })}>
        Add a payment
      </button>
    </form>
  );
}
\`\`\`

It also has \`prepend\`, \`insert\`, \`move\`, \`swap\` and \`replace\`. Replacing a list gives its items new keys and new messages.

### useWatch

Reads values from a form and renders again when they change. Give it a path to watch one field, and it renders again for that field alone.

\`\`\`tsx
import { useForm, useWatch } from '@koiwu/react-hooklink';

export function Greeting() {
  const form = useForm({ initialValues: { name: '' } });
  const name = useWatch(form, 'name');

  return (
    <>
      <input aria-label="Name" {...form.field('name')} />
      <p>{name ? \`Hello, \${name}\` : 'Type your name'}</p>
    </>
  );
}
\`\`\`

### useFormState

The form-wide state, for a component that shows it without rendering the form: a submit button, a list of problems, a status line. It returns \`errors\`, \`submitting\`, \`submitCount\`, \`formError\`, \`droppedErrors\` and \`submitError\`, and renders again when a message or the submit state changes, not when a value changes.

\`\`\`tsx
import { useFormState, type Form } from '@koiwu/react-hooklink';

export function SubmitStatus({ form }: { form: Form<{ email: string }> }) {
  const { submitting, errors } = useFormState(form);
  const count = Object.keys(errors).length;

  return <p aria-live="polite">{submitting ? 'Sending…' : count > 0 ? \`\${count} problems to fix\` : ''}</p>;
}
\`\`\`

\`form.fieldId(path)\` gives the \`id\` of a field's input, for a label's \`htmlFor\` or a link to the field.

### useValidation

Checks one value without a form. A sync \`validate\` is answered in the same render. \`validateAsync\` runs after the value stops changing for \`debounce\` milliseconds (300 by default), only when \`validate\` found nothing, and gets an \`AbortSignal\` that fires when the value changes again. An answer for an older value is never shown for a newer one.

\`\`\`tsx
import { useState } from 'react';
import { useValidation } from '@koiwu/react-hooklink';

async function isTaken(name: string, signal: AbortSignal) {
  const response = await fetch(\`/api/names/\${encodeURIComponent(name)}\`, { signal });
  return response.ok;
}

export function Username() {
  const [name, setName] = useState('');
  const { error, validating } = useValidation(name, {
    validate: (value) => (value.length < 3 ? 'Use at least 3 characters' : undefined),
    validateAsync: async (value, signal) => ((await isTaken(value, signal)) ? 'That name is taken' : undefined),
  });

  return (
    <label>
      Username
      <input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={error ? true : undefined} />
      <span aria-live="polite">{validating ? 'Checking…' : error}</span>
    </label>
  );
}
\`\`\`

It returns \`{ error, validating, valid, failed }\`. \`valid\` is never \`true\` while a check is running or when \`enabled\` is \`false\`.

### useDirtyState

Whether a value has changed since it was saved. It compares by content for plain objects, lists and dates (or use \`isEqual\`). \`warnOnLeave: true\` asks the browser to confirm before the page is closed, only while there are unsaved changes.

Pass the value you actually sent to \`markClean\`. Anything typed while the save was running then stays dirty.

\`\`\`tsx
import { useState } from 'react';
import { useDirtyState } from '@koiwu/react-hooklink';

export function Notes() {
  const [text, setText] = useState('');
  const { dirty, markClean } = useDirtyState(text, { warnOnLeave: true });

  async function save() {
    const sent = text;
    await fetch('/api/notes', { method: 'PUT', body: sent });
    markClean(sent);
  }

  return (
    <>
      <textarea aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => void save()} disabled={!dirty}>
        Save
      </button>
    </>
  );
}
\`\`\`

Call \`markClean()\` yourself rather than passing it straight to \`onClick\`, which would hand it the event.

### useAutoSave

Saves a value a moment after it stops changing (\`delay\`, 1,000 ms by default). Saves never overlap: a change during a save is sent once, after it, with the latest value. A failed save is not retried: the value that failed is sent again only when it changes (the next change tries again) or when you call \`flush()\`, never by turning \`enabled\` off and on, a new \`delay\` or a render. Turning \`enabled\` off stops everything, a save that was waiting behind the one in flight included, and the save on unmount. Only an explicit \`flush()\` still saves while it is off: you asked for it. It does not save on the first render. When the component unmounts, a save in flight is aborted and nothing more is sent, unless you ask for \`saveOnUnmount: true\`, whose last save is never aborted (which does not send a value again that already failed, and reads the option as it is when the component goes: turning it off earlier saves nothing).

\`\`\`tsx
import { useState } from 'react';
import { useAutoSave } from '@koiwu/react-hooklink';

export function Draft() {
  const [text, setText] = useState('');
  const { status, flush } = useAutoSave(text, async (value, signal) => {
    await fetch('/api/draft', { method: 'PUT', body: value, signal });
  });

  return (
    <>
      <textarea aria-label="Draft" value={text} onChange={(event) => setText(event.target.value)} />
      <p aria-live="polite">{status === 'saving' ? 'Saving…' : status === 'error' ? 'Not saved' : status === 'saved' ? 'Saved' : ''}</p>
      <button onClick={() => void flush()}>Save now</button>
    </>
  );
}
\`\`\`

\`status\` is \`'idle'\`, \`'waiting'\`, \`'saving'\`, \`'saved'\` or \`'error'\`. It also returns \`error\` and \`savedAt\`.

### useMultiStepForm

The position in a form with steps, with a check before a step is left. \`next()\` runs \`validateStep\` and moves on only if it says yes; a check that throws counts as no. \`goTo\` backwards is immediate, and forwards it checks every step on the way, in order, and stops at the first that says no. Going back (or \`goTo\` an earlier step) while a check is running ends that check: its answer is ignored, so a late "yes" cannot move you forward again, and a new \`next()\` is not held up by it.

\`\`\`tsx
import { useForm, useMultiStepForm } from '@koiwu/react-hooklink';

const steps = ['account', 'payment', 'review'] as const;
const fieldsOf = { account: ['email'], payment: ['card'], review: [] } as const;

export function Checkout() {
  const form = useForm({ initialValues: { email: '', card: '' } });
  const wizard = useMultiStepForm(steps, {
    validateStep: (step) => form.validate([...fieldsOf[step]]),
  });

  return (
    <form {...form.formProps}>
      <p>
        Step {wizard.index + 1} of {wizard.count}
      </p>
      {wizard.step === 'account' && <input aria-label="Email" {...form.field('email')} />}
      {wizard.step === 'payment' && <input aria-label="Card" {...form.field('card')} />}
      <button type="button" onClick={wizard.back} disabled={wizard.isFirst}>
        Back
      </button>
      {wizard.isLast ? (
        <button>Place order</button>
      ) : (
        <button type="button" onClick={() => void wizard.next()} disabled={wizard.checking}>
          Next
        </button>
      )}
    </form>
  );
}
\`\`\`

The form's values stay in \`useForm\`, so going back keeps what was typed. \`completed\` lists the steps that passed.

## Async and reducers

### useAsync

Runs an async task on mount and again when the dependencies change. An outdated run is aborted through its \`signal\` and its result ignored. Returns \`data\`, \`error\`, \`loading\` and \`reload\`.

\`data\` is cleared when the dependencies change and kept during \`reload\`. Dependencies must be primitives or memoized values.

\`\`\`tsx
import { useAsync } from '@koiwu/react-hooklink';

async function loadUser(id: string, signal: AbortSignal) {
  const response = await fetch(\`/api/users/\${id}\`, { signal });
  if (!response.ok) throw new Error(response.statusText);
  return (await response.json()) as { name: string };
}

export function User({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync((signal) => loadUser(id, signal), [id]);

  if (loading) return <p>Loading…</p>;
  if (error) return <button onClick={reload}>Try again</button>;
  return <p>{data?.name}</p>;
}
\`\`\`

To have the hooks lint rule check the dependencies of \`useAsync\`, add it to your ESLint config:

\`\`\`js
rules: {
  'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '(useAsync)' }],
}
\`\`\`

### useAsyncReducer

Like \`useReducer\`, but \`dispatch\` also accepts an async function that can dispatch more actions and read the latest state. The third value is \`true\` while any async action is running.

\`\`\`tsx
import { useAsyncReducer } from '@koiwu/react-hooklink';

type State = { name: string };
type Action = { type: 'loaded'; name: string };

const reducer = (state: State, action: Action): State => ({ ...state, name: action.name });

export function Account() {
  const [state, dispatch, pending] = useAsyncReducer(reducer, { name: '' });

  const load = () =>
    dispatch(async (dispatch) => {
      const response = await fetch('/api/me');
      const { name } = (await response.json()) as State;
      dispatch({ type: 'loaded', name });
    });

  return (
    <button onClick={load} disabled={pending}>
      {state.name || 'Load'}
    </button>
  );
}
\`\`\`

### createReducerHook

Builds a reducer hook from plain functions, with typed actions. Each function takes the state first; anything after it becomes the action's arguments. Call it outside your components.

\`\`\`tsx
import { createReducerHook } from '@koiwu/react-hooklink';

const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

export function Counter() {
  const [count, actions] = useCounter();

  return (
    <>
      <button onClick={() => actions.add(5)}>{count}</button>
      <button onClick={actions.reset}>Reset</button>
    </>
  );
}
\`\`\`

## Context

### createStrictContext

A context whose hook throws a clear error when the provider is missing. Returns \`[Provider, useValue]\`.

\`\`\`tsx
import { createStrictContext } from '@koiwu/react-hooklink';

const [ThemeProvider, useTheme] = createStrictContext<'light' | 'dark'>('Theme');

function Label() {
  return <p>Theme: {useTheme()}</p>;
}

export function App() {
  return (
    <ThemeProvider value="dark">
      <Label />
    </ThemeProvider>
  );
}
\`\`\`

### createSelectableContext

A context whose consumers re-render only when the part they select changes. Give the provider a new value instead of mutating the old one. If your selector builds a new object or array, pass a second function that says when two results are equal.

A consumer still re-renders when its parent does, so wrap it in \`memo\` or pass it to the provider as \`children\`.

React can pause a transition partway. If the value is changing, it then redoes the whole update without pausing, so that every component sees the same data, as happens with Redux and Zustand. So:

- A value built while rendering, such as \`value={{ user, count }}\`, is new every time. Build it with \`useMemo\`, so that transitions which do not change it can still pause.
- Write selectors that cope with data that is not there yet, such as \`state.people[id]?.name\`. One that throws here can make React log an error and recover by putting the waiting update on screen at once, loading fallbacks included.

\`\`\`tsx
import { memo, useState } from 'react';
import { createSelectableContext } from '@koiwu/react-hooklink';

interface State {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<State>('Store');

// Re-renders when \`user\` changes, not when \`count\` does.
const UserName = memo(function UserName() {
  return <p>{useStore((state) => state.user)}</p>;
});

export function App() {
  const [state, setState] = useState<State>({ user: 'Koi', count: 0 });

  return (
    <StoreProvider value={state}>
      <button onClick={() => setState({ ...state, count: state.count + 1 })}>{state.count}</button>
      <UserName />
    </StoreProvider>
  );
}
\`\`\`

## Developer tools (experimental)

Hooks that hold a value can report it, as groundwork for Hooklink DevTools. Nothing is collected until something calls \`inspector.enable()\`.

\`inspector.entries()\` lists each one's \`hook\`, \`label\` and \`value\`. It only reports: values are copies, so nothing done to them reaches your app. Getters are never run, and they, functions and page elements appear as short names. The same goes for what an Error, a Map or a Set holds. A value that cannot be copied shows as \`[unreadable]\`. While it is on, those copies hold whatever your hooks do, cookies and saved data included, so call \`enable()\` only in development.

Saved and shared state is named by its key, and context by its name. Name other values with a \`label\`:

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean(false, { label: 'menu open' });

  return <button onClick={open.toggle}>{open.value ? 'Close' : 'Menu'}</button>;
}
\`\`\`

\`label\` works on \`useBoolean\`, \`useObjectState\`, \`useArray\`, \`useStateRef\`, \`useResettableState\`, \`useStateMachine\`, \`useAsync\` (third argument), \`useAsyncReducer\` and hooks made with \`createReducerHook\`. \`inspector\` and \`InspectEntry\` may change in any release.

## Server rendering

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server. Forms render their initial values on the server; a draft is read only after the page has loaded.

## Development

- \`npm test\`: run the tests
- \`npm run test:coverage\`: run the tests and check coverage
- \`npm run test:browser\`: try the built package in Chromium, Firefox and WebKit. Run \`npx playwright install chromium firefox webkit\` once first
- \`npm run typecheck\`: check types
- \`npm run lint\`: check code style and hook rules
- \`npm run build\`: build into \`dist/\`
- \`npm run size\`: after a build, show what each import costs and check the limits

See [RELEASING.md](RELEASING.md) to publish a version, and [CHANGELOG.md](CHANGELOG.md) for what changed.

## Author

Made by [Koiwu Beyan](https://koiwu.com), Senior Front-End / Full-Stack Engineer. Report a bug or ask a question in [GitHub issues](https://github.com/wuuster/koiwu/issues). To get in touch with the developer, see [About the developer](https://wuuster.github.io/hooklink-demo/#about) on the docs site.

## License

[MIT](LICENSE)
`)?.[1]??``;function ho(e){let t=ro.indexOf(`\n### ${e}\n`);return[...`# @koiwu/react-hooklink

Small, typed React hooks and helpers for state, timers, browser APIs, async work and context.

Live examples and API reference: https://wuuster.github.io/hooklink-demo/

- Works with React 18 and 19
- Needs TypeScript 5 or newer, if you use TypeScript
- Written in TypeScript, with types included
- No dependencies besides React
- Safe to render on the server
- Unused hooks are left out of your bundle

## Install

\`\`\`bash
npm install @koiwu/react-hooklink
\`\`\`

The package ships ES modules only. With React Server Components (such as the Next.js App Router), use these hooks in client components.

## What's inside

| Group | Hooks and helpers |
| --- | --- |
| State | [\`useBoolean\`](#useboolean), [\`useObjectState\`](#useobjectstate), [\`useArray\`](#usearray), [\`useStateRef\`](#usestateref), [\`useResettableState\`](#useresettablestate), [\`usePrevious\`](#useprevious), [\`useGlobalState\`](#useglobalstate), [\`useDerivedState\`](#usederivedstate), [\`useStateMachine\`](#usestatemachine) |
| Saved state | [\`useLocalStorage\`](#uselocalstorage), [\`useSessionStorage\`](#usesessionstorage), [\`usePersistedState\`](#usepersistedstate), [\`useCookie\`](#usecookie), [\`useURLState\`](#useurlstate) |
| Timing and callbacks | [\`useDebounce\`](#usedebounce), [\`useThrottle\`](#usethrottle), [\`useTimeout\`](#usetimeout), [\`useInterval\`](#useinterval), [\`useEventCallback\`](#useeventcallback) |
| Browser and DOM | [\`useElement\`](#useelement), [\`useElementSize\`](#useelementsize), [\`useWindowSize\`](#usewindowsize), [\`useEventListener\`](#useeventlistener), [\`useClickOutside\`](#useclickoutside), [\`useKeyStroke\`](#usekeystroke), [\`useScroll\`](#usescroll), [\`useIntersectionObserver\`](#useintersectionobserver), [\`useMediaQuery\`](#usemediaquery), [\`useClipboard\`](#useclipboard), [\`useIdle\`](#useidle), [\`useOnlineStatus\`](#useonlinestatus), [\`usePageVisibility\`](#usepagevisibility) |
| Accessibility | [\`useReducedMotion\`](#usereducedmotion), [\`useScrollLock\`](#usescrolllock), [\`useRestoreFocus\`](#userestorefocus), [\`useFocusTrap\`](#usefocustrap), [\`useInert\`](#useinert), [\`useAnnouncer\`](#useannouncer), [\`useRovingTabIndex\`](#userovingtabindex), [\`useFocusVisible\`](#usefocusvisible) |
| Forms | [\`useForm\`](#useform), [\`useField\`](#usefield), [\`useFieldArray\`](#usefieldarray), [\`useWatch\`](#usewatch), [\`useFormState\`](#useformstate), [\`useValidation\`](#usevalidation), [\`useDirtyState\`](#usedirtystate), [\`useAutoSave\`](#useautosave), [\`useMultiStepForm\`](#usemultistepform) |
| Async and reducers | [\`useAsync\`](#useasync), [\`useAsyncReducer\`](#useasyncreducer), [\`createReducerHook\`](#createreducerhook) |
| Context | [\`createStrictContext\`](#createstrictcontext), [\`createSelectableContext\`](#createselectablecontext) |

## What hooks return

- **A single value** when there is one thing to read: \`useDebounce\`, \`useMediaQuery\`, \`useIdle\`.
- **An array** when the hook works like \`useState\` or \`useReducer\`, value first: \`useGlobalState\`, \`useLocalStorage\`, \`useElement\`.
- **An object** when there are named parts, helpers or a status: \`useBoolean\`, \`useAsync\`, \`useClipboard\`.

Take \`ref\` out of an object as you call the hook (\`const { ref, width } = useElementSize()\`). Reading \`size.ref\` while rendering trips React's \`react-hooks/refs\` lint rule.

## State

### useBoolean

A true/false value. Returns \`value\`, \`setValue\`, \`setTrue\`, \`setFalse\` and \`toggle\`.

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Details() {
  const open = useBoolean();

  return (
    <>
      <button onClick={open.toggle}>Details</button>
      {open.value && <p>Here they are.</p>}
    </>
  );
}
\`\`\`

### useObjectState

State for a plain object. Updates are merged in, one level deep. Returns \`[state, update, reset]\`.

\`\`\`tsx
import { useObjectState } from '@koiwu/react-hooklink';

export function Profile() {
  const [user, updateUser, resetUser] = useObjectState({ name: '', age: 0 });

  return (
    <>
      <input value={user.name} onChange={(e) => updateUser({ name: e.target.value })} />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Age: {user.age}</button>
      <button onClick={resetUser}>Reset</button>
    </>
  );
}
\`\`\`

### useArray

State for a list. Returns \`items\`, \`setItems\`, \`push\`, \`updateAt\`, \`removeAt\`, \`clear\` and \`reset\`.

\`\`\`tsx
import { useArray } from '@koiwu/react-hooklink';

export function Todos() {
  const { items, push, removeAt } = useArray<string>();

  return (
    <>
      <button onClick={() => push('New task')}>Add</button>
      <ul>
        {items.map((item, i) => (
          <li key={i} onClick={() => removeAt(i)}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
\`\`\`

### useStateRef

Like \`useState\`, plus a read-only ref that has the new value as soon as you set it. Returns \`[state, setState, ref]\`.

\`\`\`tsx
import { useStateRef } from '@koiwu/react-hooklink';

export function Counter() {
  const [count, setCount, countRef] = useStateRef(0);

  const add = () => {
    setCount(countRef.current + 1);
    console.log(countRef.current); // already the new number
  };

  return <button onClick={add}>{count}</button>;
}
\`\`\`

### useResettableState

Like \`useState\`, plus a way back. Returns \`[value, setValue, reset]\`.

\`\`\`tsx
import { useResettableState } from '@koiwu/react-hooklink';


export function Search() {
  const [query, setQuery, reset] = useResettableState('');

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <button onClick={reset}>Clear</button>
    </>
  );
}
\`\`\`

### usePrevious

The value from before the latest change, or \`undefined\` before any change. Pass a primitive or memoized value.

\`\`\`tsx
import { usePrevious } from '@koiwu/react-hooklink';


export function Price({ amount }: { amount: number }) {
  const before = usePrevious(amount);

  return (
    <p>
      {amount} {before !== undefined && <del>{before}</del>}
    </p>
  );
}
\`\`\`

### useGlobalState

Like \`useState\`, shared by every component that uses the same key. The first initial value to reach the screen wins, so give each key one initial value and one type. The value lasts until the page reloads.

\`\`\`tsx
import { useGlobalState } from '@koiwu/react-hooklink';

function AddButton() {
  const [, setCount] = useGlobalState('cart', 0);
  return <button onClick={() => setCount((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [count] = useGlobalState('cart', 0);
  return <span>{count}</span>;
}

export function Shop() {
  return (
    <>
      <AddButton />
      <CartBadge />
    </>
  );
}
\`\`\`

### useDerivedState

Reads something computed from a \`useGlobalState\` value and re-renders only when that result changes. Returns \`[result, setValue]\`, where \`setValue\` replaces the whole value. If the selector builds a new object or array, pass a fourth argument that says when two results are equal.

\`\`\`tsx
import { useDerivedState } from '@koiwu/react-hooklink';


// Re-renders when the cart becomes empty or stops being empty, not on every item.
export function CartBadge() {
  const [hasItems] = useDerivedState('cart', [], (items: string[]) => items.length > 0);

  return hasItems ? <span>●</span> : null;
}

// Changes the cart without ever re-rendering for it.
export function AddApple() {
  const [, setCart] = useDerivedState('cart', [] as string[], () => null);

  return <button onClick={() => setCart((items) => [...items, 'apple'])}>Add apple</button>;
}
\`\`\`

### useStateMachine

State that changes only along the transitions you list. Returns \`state\`, \`send\`, \`can\` and \`reset\`. An event the current state does not handle is ignored. The definition is read once; if you declare it outside the component, add \`as const\`.

\`\`\`tsx
import { useStateMachine } from '@koiwu/react-hooklink';


export function Upload() {
  const upload = useStateMachine({
    initial: 'idle',
    states: {
      idle: { start: 'sending' },
      sending: { finish: 'done', fail: 'idle' },
      done: {},
    },
  });

  return (
    <button disabled={!upload.can('start')} onClick={() => upload.send('start')}>
      {upload.state}
    </button>
  );
}
\`\`\`

### useLocalStorage

Like \`useState\`, saved in \`localStorage\` as JSON and kept in step across components and tabs. Returns \`[value, setValue, remove]\`. The initial value is used when nothing is saved or the saved text is not valid JSON. The shape of saved data is not checked. If the browser refuses a save or a removal, the change stays in memory until something newer is saved, and is lost when the page closes. A refused removal only hides the value on this page: it is still saved in the browser and comes back after a reload, so do not take a cleared screen as proof that something was deleted.

Values come back as JSON leaves them: a \`Date\` returns as a string, and a \`Map\` or \`Set\` as an empty object.

\`\`\`tsx
import { useLocalStorage } from '@koiwu/react-hooklink';

export function ThemeToggle() {
  const [theme, setTheme, forgetTheme] = useLocalStorage('theme', 'light');

  return (
    <>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>
      <button onClick={forgetTheme}>Forget</button>
    </>
  );
}
\`\`\`

### useSessionStorage

Like \`useLocalStorage\`, but the value lasts only as long as the browser tab.

\`\`\`tsx
import { useSessionStorage } from '@koiwu/react-hooklink';


export function Wizard() {
  const [step, setStep] = useSessionStorage('step', 1);

  return <button onClick={() => setStep((current) => current + 1)}>Step {step}</button>;
}
\`\`\`

### usePersistedState

Like \`useLocalStorage\`, with a storage of your choice: anything with \`getItem\`, \`setItem\` and \`removeItem\` that works without waiting. Declare it outside the component, or keep it in \`useMemo\` if it depends on props. A new key or a new storage starts from the initial value passed with it. \`window.localStorage\` and \`window.sessionStorage\` passed in are treated as the very ones \`useLocalStorage\` and \`useSessionStorage\` use. Keep the provider, and an initial value that is an object, outside the component: written inline, each render makes a new one, so until something is saved the value is a new object on every render.

\`\`\`tsx
import { usePersistedState, type StorageProvider } from '@koiwu/react-hooklink';


const memory = new Map<string, string>();
const storage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

export function Draft() {
  const [draft, setDraft] = usePersistedState('draft', '', { storage });

  return <textarea value={draft} onChange={(event) => setDraft(event.target.value)} />;
}
\`\`\`

### useURLState

State kept in a query parameter such as \`?tab=billing\`, so it can be shared as a link. Returns \`[value, setValue, remove]\`. Values are strings. Pass \`{ push: true }\` to make each change a history entry. Changes a router makes itself show up on its next render.

\`\`\`tsx
import { useURLState } from '@koiwu/react-hooklink';


export function Tabs() {
  const [tab, setTab] = useURLState('tab', 'profile');

  return <button onClick={() => setTab('billing')}>{tab}</button>;
}
\`\`\`

### useCookie

Reads, sets and removes a cookie. Returns \`[value, set, remove]\`. Options for \`set\` are \`maxAge\` (seconds), \`path\`, \`domain\`, \`sameSite\` and \`secure\`. To remove a cookie, pass the same \`path\` and \`domain\` you set it with.

Changes made through the hook update every component using it. \`HttpOnly\` cookies are invisible to JavaScript, so this is not for auth tokens.

Where cookies are blocked, the value stays \`undefined\`. Setting or removing throws if the name, path, domain or \`sameSite\` contains \`;\` or a control character, or the name contains \`=\`. Setting also throws on a \`maxAge\` that cannot be written as whole seconds, such as \`NaN\` or \`Infinity\`; a fraction is rounded down.

\`\`\`tsx
import { useCookie } from '@koiwu/react-hooklink';

export function Language() {
  const [language, setLanguage, removeLanguage] = useCookie('language');

  return (
    <>
      <p>Language: {language ?? 'not set'}</p>
      <button onClick={() => setLanguage('en', { maxAge: 60 * 60 * 24 * 365 })}>English</button>
      <button onClick={() => removeLanguage()}>Clear</button>
    </>
  );
}
\`\`\`

## Timing and callbacks

### useDebounce

Returns a value once it has stopped changing for the given time. Pass a primitive or memoized value: a new object on every render never settles.

\`\`\`tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

export function Search() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Searching for: {query}</p>
    </>
  );
}
\`\`\`

### useThrottle

Follows a value, but changes at most once per interval. The latest value always arrives. Pass a primitive or memoized value.

\`\`\`tsx
import { useState } from 'react';
import { useThrottle } from '@koiwu/react-hooklink';


export function Slider() {
  const [value, setValue] = useState(0);
  const slow = useThrottle(value, 200);

  return (
    <>
      <input type="range" value={value} onChange={(event) => setValue(Number(event.target.value))} />
      <p>Sent: {slow}</p>
    </>
  );
}
\`\`\`

### useTimeout

Runs a function once after a delay. Pass \`null\` to cancel. A new function does not restart the timer.

\`\`\`tsx
import { useBoolean, useTimeout } from '@koiwu/react-hooklink';

export function Toast() {
  const open = useBoolean(true);
  useTimeout(open.setFalse, open.value ? 3000 : null);

  return open.value ? <p>Saved!</p> : null;
}
\`\`\`

### useInterval

Runs a function repeatedly. Pass \`null\` to pause.

\`\`\`tsx
import { useState } from 'react';
import { useBoolean, useInterval } from '@koiwu/react-hooklink';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return <button onClick={running.toggle}>{seconds}s</button>;
}
\`\`\`

### useEventCallback

A function that keeps the same identity but always sees the latest values. Call it from event handlers and effects, not during render.

\`\`\`tsx
import { memo, useState } from 'react';
import { useEventCallback } from '@koiwu/react-hooklink';

const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  return <button onClick={onSend}>Send</button>;
});

export function Chat() {
  const [text, setText] = useState('');
  // The same function on every render, so SendButton does not re-render as you type.
  const send = useEventCallback(() => alert(text));

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SendButton onSend={send} />
    </>
  );
}
\`\`\`

## Browser and DOM

### useElement

A callback ref that keeps the DOM node in state, so your component knows when the node appears. Use it wherever another hook asks for an element.

\`\`\`tsx
import { useEffect } from 'react';
import { useBoolean, useElement } from '@koiwu/react-hooklink';

export function Rename() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  // Runs when the input appears.
  useEffect(() => input?.focus(), [input]);

  return editing.value ? <input ref={inputRef} /> : <button onClick={editing.setTrue}>Rename</button>;
}
\`\`\`

### useEventListener

Adds an event listener and removes it for you. Leave the target out to listen on \`window\`, or pass an element from \`useElement\`. A \`null\` target means "not there yet". A fourth argument takes the usual \`addEventListener\` options, \`signal\` included.

\`\`\`tsx
import { useState } from 'react';
import { useElement, useEventListener } from '@koiwu/react-hooklink';

export function Status() {
  const [online, setOnline] = useState(true);
  useEventListener('online', () => setOnline(true));
  useEventListener('offline', () => setOnline(false));

  const [box, boxRef] = useElement<HTMLDivElement>();
  useEventListener('dblclick', () => alert('Double-clicked'), box);

  return <div ref={boxRef}>{online ? 'Online' : 'Offline'}</div>;
}
\`\`\`

### useClickOutside

Calls a function when the user presses outside an element. Put the returned ref on that element, and include the button that opens a menu inside it. Content rendered through a portal counts as outside.

\`\`\`tsx
import { useBoolean, useClickOutside } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(open.setFalse);

  return (
    <div ref={ref}>
      <button onClick={open.toggle}>Menu</button>
      {open.value && <p>Settings</p>}
    </div>
  );
}
\`\`\`

### useKeyStroke

Calls a function when a key or combination is pressed, such as \`'esc'\`, \`'ctrl+k'\` or \`['mod+s', '?']\`. \`mod\` means Ctrl or Cmd. Options are \`target\`, \`preventDefault\` and \`ignoreInputs\`.

\`\`\`tsx
import { useBoolean, useKeyStroke } from '@koiwu/react-hooklink';

export function Editor() {
  const help = useBoolean();
  useKeyStroke('mod+s', () => console.log('save'), { preventDefault: true });
  useKeyStroke('?', help.setTrue, { ignoreInputs: true });
  useKeyStroke('esc', help.setFalse);

  return help.value ? <p>Ctrl/Cmd+S saves.</p> : <textarea />;
}
\`\`\`

### useScroll

The scroll position of the page, or of an element. Updates at most every 100 ms; change that with the second argument.

\`\`\`tsx
import { useElement, useScroll } from '@koiwu/react-hooklink';

export function ScrollInfo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <>
      <p>
        Page: {page.y}px. Panel: {inside.y}px.
      </p>
      <div ref={panelRef} style={{ height: 100, overflow: 'auto' }}>
        <div style={{ height: 500 }} />
      </div>
    </>
  );
}
\`\`\`

### useMediaQuery

Whether a CSS media query matches. The optional second argument is the answer to use during server rendering.

\`\`\`tsx
import { useMediaQuery } from '@koiwu/react-hooklink';

export function Layout() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <p>
      {wide ? 'Wide' : 'Narrow'} screen, {dark ? 'dark' : 'light'} theme
    </p>
  );
}
\`\`\`

### useElementSize

The size of an element, border included. Returns \`ref\`, \`width\` and \`height\`.

\`\`\`tsx
import { useElementSize } from '@koiwu/react-hooklink';


export function Panel() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <div ref={ref}>
      {width} × {height}
    </div>
  );
}
\`\`\`

### useWindowSize

The size of the window. Returns \`width\` and \`height\`.

\`\`\`tsx
import { useWindowSize } from '@koiwu/react-hooklink';


export function Layout() {
  const { width } = useWindowSize();

  return <p>{width < 600 ? 'Narrow' : 'Wide'}</p>;
}
\`\`\`

### useIntersectionObserver

Whether an element is in view. Returns \`ref\`, \`isIntersecting\` and the latest \`entry\`. Options are \`root\`, \`rootMargin\` and \`threshold\`.

\`\`\`tsx
import { useIntersectionObserver } from '@koiwu/react-hooklink';


export function LazyChart() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });

  return <div ref={ref}>{isIntersecting ? 'Chart' : 'Waiting'}</div>;
}
\`\`\`

### useClipboard

Copies text. Returns \`copy\`, \`copied\` (true for two seconds by default) and \`error\`, which describe the latest copy. Browsers allow this only on secure pages, usually in response to a click.

\`\`\`tsx
import { useClipboard } from '@koiwu/react-hooklink';


export function CopyLink({ url }: { url: string }) {
  const { copy, copied } = useClipboard();

  return <button onClick={() => copy(url)}>{copied ? 'Copied' : 'Copy link'}</button>;
}
\`\`\`

### useIdle

\`true\` once the user has done nothing for the given time (one minute by default).

\`\`\`tsx
import { useIdle } from '@koiwu/react-hooklink';


export function Status() {
  const away = useIdle(5 * 60_000);

  return <p>{away ? 'Away' : 'Here'}</p>;
}
\`\`\`

### useOnlineStatus

Whether the browser believes it is online. \`true\` can still mean the network leads nowhere.

\`\`\`tsx
import { useOnlineStatus } from '@koiwu/react-hooklink';


export function Offline() {
  return useOnlineStatus() ? null : <p>You are offline.</p>;
}
\`\`\`

### usePageVisibility

\`false\` while the tab is hidden, for example to pause work.

\`\`\`tsx
import { usePageVisibility, useInterval } from '@koiwu/react-hooklink';


export function Refresh({ load }: { load: () => void }) {
  useInterval(load, usePageVisibility() ? 5000 : null);

  return null;
}
\`\`\`

## Accessibility

Hooks for focus, announcements, motion and keyboard navigation. They add no ARIA of their own: give a dialog its \`role\` and \`aria-modal\`, and a toolbar its \`role="toolbar"\`.

**For a modal, use a native \`<dialog>\` opened with \`showModal()\` first.** The browser traps focus, makes the rest of the page inert, closes on Escape and returns focus. These hooks are for what it does not cover: custom menus, popovers and drawers, code that cannot move to \`<dialog>\` yet, and the pieces around a dialog, such as announcements and arrow-key navigation.

For a custom modal, combine \`useFocusTrap\` (which also returns focus when the modal closes), \`useInert\` and \`useScrollLock\`. Both of the first two give back a ref, so put them on the same element with one small callback. In a browser without \`inert\`, the trap still keeps Tab inside.

\`\`\`tsx
import { useCallback } from 'react';
import {
  useBoolean,
  useFocusTrap,
  useInert,
  useKeyStroke,
  useScrollLock,
} from '@koiwu/react-hooklink';

export function Modal() {
  const open = useBoolean();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <>
      <button onClick={open.setTrue}>Delete</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Delete this file?">
          <button onClick={open.setFalse}>Cancel</button>
          <button onClick={open.setFalse}>Delete</button>
        </div>
      )}
    </>
  );
}
\`\`\`

If one modal can open another, turn the older one's Escape key off while the newer is open, so that Escape closes only the newest: \`useKeyStroke('esc', close, { target: covered ? null : undefined })\`, where \`covered\` is \`true\` while the newer modal is open.

### useReducedMotion

\`true\` when the user has asked their system for less motion (\`prefers-reduced-motion: reduce\`). On the server it returns its argument, which is \`true\` by default: the page starts calm, and a visitor with no preference sees motion begin once it loads.

\`\`\`tsx
import { useReducedMotion } from '@koiwu/react-hooklink';

export function Welcome() {
  const reduced = useReducedMotion();

  return <h1 className={reduced ? 'title' : 'title slide-in'}>Welcome back</h1>;
}
\`\`\`

### useScrollLock

Stops the page scrolling while \`locked\` is \`true\` (the default), and keeps it from jumping sideways when the scrollbar goes. Scrolling inside the modal still works. Locks can overlap, and the page unlocks when the last one lets go. It does not support vertical writing modes, and has not been checked on iOS Safari, which handles page scrolling differently.

\`\`\`tsx
import { useBoolean, useScrollLock } from '@koiwu/react-hooklink';

export function Drawer() {
  const open = useBoolean();
  useScrollLock(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Details</button>
      {open.value && (
        <aside aria-label="Details">
          <button onClick={open.setFalse}>Close</button>
        </aside>
      )}
    </>
  );
}
\`\`\`

### useRestoreFocus

Returns focus to where it was when \`active\` turned on, once it turns off or the component unmounts, if that element is still on the page. The element is the one the user pressed or that had focus as \`active\` turned on: a press counts first, because Safari does not focus a button when it is clicked, and that only works if the hook is already mounted when the press happens. Pass \`returnTo\` when neither is right, such as for a menu opened with a shortcut. \`preventScroll\` stops the browser scrolling to the element, and \`keepMovedFocus\` leaves focus alone when the user has already moved it somewhere visible.

\`\`\`tsx
import { useBoolean, useRestoreFocus } from '@koiwu/react-hooklink';

export function Rename() {
  const open = useBoolean();
  useRestoreFocus(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useFocusTrap

Keeps Tab and Shift+Tab inside an element while \`active\` is \`true\`. Put the returned ref on the container. Focus moves in when it turns on, unless it is already inside (an \`autoFocus\` field stays focused), and goes back when it turns off. Set \`initialFocus\` to \`'container'\` or \`false\` to start somewhere else, \`restoreFocus: false\` to leave focus where it ends up, and \`returnTo\` to name where it goes back to.

It copes with radio groups (only buttons with the same, non-empty \`name\` are a group), with the focused element being removed or disabled (focus moves to its neighbour), and with traps inside traps: only the newest one acts. Content that a modal opens into another part of the page, such as a select menu, counts as outside unless you mark it \`data-hooklink-keep\` or name it with \`keep\`. It does not enter shadow DOM or cross-origin frames, and it treats a positive \`tabindex\` as \`0\`. It does not close anything on Escape: use \`useKeyStroke\`.

\`\`\`tsx
import { useBoolean, useFocusTrap, useKeyStroke } from '@koiwu/react-hooklink';

export function Invite() {
  const open = useBoolean();
  const ref = useFocusTrap<HTMLDivElement>(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <>
      <button onClick={open.setTrue}>Invite</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Invite">
          <input aria-label="Email" />
          <button onClick={open.setFalse}>Send</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useInert

Makes everything outside an element unreachable by pointer, keyboard and screen reader while \`active\` is \`true\`, using the browser's \`inert\` attribute. Put the returned ref on the modal. Only the content beside it is touched, never what it sits inside.

Elements added behind the modal while it is open are made inert too. A pop-up that the modal opens into another part of the page, such as a menu, needs \`data-hooklink-keep\` or the \`keep\` option (a CSS selector) to stay usable; \`observe: false\` turns the watching off. Live regions made by \`useAnnouncer\` are always left alone. In a browser without \`inert\` this does nothing, so pair it with \`useFocusTrap\`.

\`\`\`tsx
import { useBoolean, useInert } from '@koiwu/react-hooklink';

export function Panel() {
  const open = useBoolean();
  const ref = useInert<HTMLDivElement>(open.value);

  return (
    <>
      <button onClick={open.setTrue}>Settings</button>
      {open.value && (
        <div ref={ref} role="dialog" aria-modal="true" aria-label="Settings">
          <button onClick={open.setFalse}>Close</button>
        </div>
      )}
    </>
  );
}
\`\`\`

### useAnnouncer

Tells screen readers that something changed, such as "3 results" or "Saved", without moving focus. It returns a function that takes the message and, if it cannot wait, \`'assertive'\`. Messages that arrive close together are all added to the page, in order, and one sent twice is added twice, so a screen reader is offered each of them. What it speaks, and how, is up to the screen reader and its settings. Call it from an event handler or an ordinary effect. A message sent from a \`useLayoutEffect\` in a component below the hook is lost when React's \`<Activity>\` shows hidden content again, because that effect runs before the hook's own.

The hidden regions it speaks through are added to the page when the component mounts, so they exist before the first message. Inside a modal, the rest of the page is out of reach of a screen reader: pass the element as \`container\` (for a native \`<dialog>\`, the dialog itself), and give that element child elements, not only text. It does nothing on the server.

\`\`\`tsx
import { useAnnouncer } from '@koiwu/react-hooklink';

export function Save({ save }: { save: () => Promise<void> }) {
  const announce = useAnnouncer();

  return (
    <button
      onClick={() => {
        save().then(
          () => announce('Saved'),
          () => announce('Could not save', 'assertive'),
        );
      }}
    >
      Save
    </button>
  );
}
\`\`\`

### useRovingTabIndex

One Tab stop for a group, with the arrow keys moving between its items: a toolbar, a tab list or a menu. Spread \`getContainerProps()\` on the element around the items and \`getItemProps(index)\` on each item. It returns those two, and \`activeIndex\` and \`setActiveIndex\`.

Options are \`orientation\` (\`'horizontal'\` by default, \`'vertical'\` or \`'both'\`), \`loop\` (on), \`initialIndex\` and \`skipDisabled\`. Home and End jump to the ends, and in a right-to-left page the horizontal arrows swap. A native \`disabled\` item, and one that is hidden (with \`hidden\`, \`inert\` or CSS such as \`display: none\`), is always skipped. An item marked \`aria-disabled="true"\` stays reachable, as a menu needs, unless you set \`skipDisabled\`, as a toolbar usually wants. The arrow keys are left alone inside text fields, selects and editable elements. The active item is tracked by its index: if it is removed, disabled or hidden, the next usable one takes over, so one item always stays tabbable. Give items the indices you pass to \`getItemProps\`, and keep them in the order they appear.

\`\`\`tsx
import { useRovingTabIndex } from '@koiwu/react-hooklink';

export function Toolbar() {
  const { getContainerProps, getItemProps } = useRovingTabIndex<HTMLDivElement>();

  return (
    <div role="toolbar" aria-label="Formatting" {...getContainerProps()}>
      <button {...getItemProps(0)}>Bold</button>
      <button {...getItemProps(1)}>Italic</button>
      <button {...getItemProps(2)} disabled>
        Underline
      </button>
    </div>
  );
}
\`\`\`

### useFocusVisible

Whether the browser would show a focus indicator on an element right now, for what CSS \`:focus-visible\` cannot do, such as showing a hint or drawing your own ring. Put the returned \`ref\` on the element. It reads the browser's own answer when the element gains focus and when a key is pressed, so a click on a button gives \`false\`, a text field \`true\`, and a key press while the button has focus \`true\`. If the browser cannot evaluate \`:focus-visible\`, it returns \`true\`. Only the element itself counts, not what is inside it.

\`\`\`tsx
import { useFocusVisible } from '@koiwu/react-hooklink';

export function Save() {
  const { ref, focusVisible } = useFocusVisible<HTMLButtonElement>();

  return <button ref={ref}>{focusVisible ? 'Save (press Enter)' : 'Save'}</button>;
}
\`\`\`

These hooks are designed toward WCAG 2.2 AA, and are not certified against it. Their tests run in jsdom on React 18 and 19, and in Chromium, Firefox and WebKit, where each test page is also scanned with axe-core. Automated checks find only some problems, so test your own pages with a keyboard and a screen reader.

## Forms

Hooks for forms with no components attached: you keep your own markup. They keep their state outside React, so typing in one field renders only the component that reads that field, however large the form.

- Fields are addressed by path, such as \`'address.city'\` or \`'payments.0.amount'\`. Paths and values are typed from your initial values. A path that is empty, too long or too deep, or that names \`__proto__\`, \`constructor\` or \`prototype\`, throws a \`FormPathError\` instead of writing anywhere.
- Checks run when a field loses focus, then on every change while it shows a message (\`validateOn: 'blur'\`, the default). \`'change'\` checks as people type, and \`'submit'\` only on submit.
- A schema can be anything that follows [Standard Schema](https://standardschema.dev): Zod, Valibot and ArkType need no adapter. Fields hold the schema's input type, and \`onSubmit\` receives its output type. A check that throws or rejects counts as a failure, never as a pass.
- Messages are kept for you to show. Nothing is rendered for you, and nothing about a value or a message is sent to the inspector.

### useForm

Takes the initial values and, if you like, a schema, checks for single fields and an \`onSubmit\`. \`form.field(path)\` gives the props for an input: \`name\`, \`id\`, \`value\`, \`onChange\` (it takes an event or a value), \`onBlur\`, a \`ref\` (so a failed submit can focus the first invalid field in page order) and, while the field shows a message, \`aria-invalid\` and \`aria-describedby\`. Spread \`form.errorProps(path)\` on the element that shows the message, and \`form.formProps\` on the \`<form>\`.

\`\`\`tsx
import { useForm } from '@koiwu/react-hooklink';

type Signup = { email: string; password: string; agree: boolean };

export function SignupForm() {
  const form = useForm<Signup>({
    initialValues: { email: '', password: '', agree: false },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
    onSubmit: async (values, { signal }) => {
      const response = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(values), signal });
      if (!response.ok) return { formError: 'We could not sign you up. Try again.' };
    },
  });

  return (
    <form {...form.formProps}>
      <label>
        Email
        <input type="email" {...form.field('email')} />
      </label>
      <p {...form.errorProps('email')}>{form.errors.email}</p>

      <label>
        Password
        <input type="password" {...form.field('password')} />
      </label>

      <label>
        <input type="checkbox" {...form.field('agree', { type: 'checkbox' })} />I agree
      </label>

      {form.formError && <p role="alert">{form.formError}</p>}
      <button disabled={form.submitting}>Sign up</button>
    </form>
  );
}
\`\`\`

Details worth knowing:

- **Checking order.** A field's own \`validate\` runs first, then the schema's issues for that field, then \`validateAsync\`, and only if the others found nothing. \`fields\` keys may use \`*\` for each item of a list: \`'payments.*.amount'\`.
- **Late answers.** Each field's checks are numbered, and a late answer for an older value is dropped. A message you set by hand with \`setError\` while a check was running is kept: the check never replaces something newer than itself, whether it checks one field or the whole form, and while it stands the check (and so a submit) does not pass. A required-field message is shown for a field the values do not have yet, too. Submitting checks everything again and ignores earlier checks that are still running.
- **Submitting.** One submit runs at a time. If a field is invalid, \`onSubmit\` is not called and the first invalid field gets focus. \`onSubmit\` may return \`{ errors, formError }\` to show what the server said. A server message appears only on a field that has not changed since the submit; messages for fields that changed are dropped and counted in \`form.droppedErrors\`, with a message for the form. If \`onSubmit\` throws, \`form.submitError\` holds what it threw. \`signal\` aborts when the form unmounts or is reset.
- **Resetting.** \`form.reset()\` and \`form.reset(values)\` clear everything, and \`form.resetField(path)\` one field. New \`initialValues\` are ignored unless you pass \`reinitialize: true\`, which takes them in without overwriting fields that were edited.

### useField

One field, reading and re-rendering on its own. Use it in a small component for each input of a large form, so that the form component does not render when a field changes. \`props\` goes on a native input, \`errorProps\` on the element that shows the message.

\`\`\`tsx
import { useField, type Form } from '@koiwu/react-hooklink';

type Profile = { name: string; city: string };

export function TextInput({ form, name, label }: { form: Form<Profile>; name: 'name' | 'city'; label: string }) {
  const field = useField(form, name);

  return (
    <label>
      {label}
      <input {...field.props} />
      <span {...field.errorProps}>{field.error}</span>
    </label>
  );
}
\`\`\`

It also returns \`value\`, \`touched\`, \`dirty\`, \`setValue\` and \`blur\`.

### useFieldArray

A list of items, such as payments. Each item has a \`key\` that stays with it when the list is reordered, so use that as the React \`key\`. Messages follow their items: remove the first payment and the message for the second stays with the second.

\`\`\`tsx
import { useFieldArray, useForm } from '@koiwu/react-hooklink';

type Invoice = { payments: { amount: string }[] };

export function Payments() {
  const form = useForm<Invoice>({ initialValues: { payments: [{ amount: '' }] } });
  const payments = useFieldArray(form, 'payments');

  return (
    <form {...form.formProps}>
      {payments.items.map((item) => (
        <div key={item.key}>
          <input aria-label={\`Payment \${item.index + 1}\`} {...form.field(\`payments.\${item.index}.amount\`)} />
          <button type="button" onClick={() => payments.remove(item.index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => payments.append({ amount: '' })}>
        Add a payment
      </button>
    </form>
  );
}
\`\`\`

It also has \`prepend\`, \`insert\`, \`move\`, \`swap\` and \`replace\`. Replacing a list gives its items new keys and new messages.

### useWatch

Reads values from a form and renders again when they change. Give it a path to watch one field, and it renders again for that field alone.

\`\`\`tsx
import { useForm, useWatch } from '@koiwu/react-hooklink';

export function Greeting() {
  const form = useForm({ initialValues: { name: '' } });
  const name = useWatch(form, 'name');

  return (
    <>
      <input aria-label="Name" {...form.field('name')} />
      <p>{name ? \`Hello, \${name}\` : 'Type your name'}</p>
    </>
  );
}
\`\`\`

### useFormState

The form-wide state, for a component that shows it without rendering the form: a submit button, a list of problems, a status line. It returns \`errors\`, \`submitting\`, \`submitCount\`, \`formError\`, \`droppedErrors\` and \`submitError\`, and renders again when a message or the submit state changes, not when a value changes.

\`\`\`tsx
import { useFormState, type Form } from '@koiwu/react-hooklink';

export function SubmitStatus({ form }: { form: Form<{ email: string }> }) {
  const { submitting, errors } = useFormState(form);
  const count = Object.keys(errors).length;

  return <p aria-live="polite">{submitting ? 'Sending…' : count > 0 ? \`\${count} problems to fix\` : ''}</p>;
}
\`\`\`

\`form.fieldId(path)\` gives the \`id\` of a field's input, for a label's \`htmlFor\` or a link to the field.

### useValidation

Checks one value without a form. A sync \`validate\` is answered in the same render. \`validateAsync\` runs after the value stops changing for \`debounce\` milliseconds (300 by default), only when \`validate\` found nothing, and gets an \`AbortSignal\` that fires when the value changes again. An answer for an older value is never shown for a newer one.

\`\`\`tsx
import { useState } from 'react';
import { useValidation } from '@koiwu/react-hooklink';

async function isTaken(name: string, signal: AbortSignal) {
  const response = await fetch(\`/api/names/\${encodeURIComponent(name)}\`, { signal });
  return response.ok;
}

export function Username() {
  const [name, setName] = useState('');
  const { error, validating } = useValidation(name, {
    validate: (value) => (value.length < 3 ? 'Use at least 3 characters' : undefined),
    validateAsync: async (value, signal) => ((await isTaken(value, signal)) ? 'That name is taken' : undefined),
  });

  return (
    <label>
      Username
      <input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={error ? true : undefined} />
      <span aria-live="polite">{validating ? 'Checking…' : error}</span>
    </label>
  );
}
\`\`\`

It returns \`{ error, validating, valid, failed }\`. \`valid\` is never \`true\` while a check is running or when \`enabled\` is \`false\`.

### useDirtyState

Whether a value has changed since it was saved. It compares by content for plain objects, lists and dates (or use \`isEqual\`). \`warnOnLeave: true\` asks the browser to confirm before the page is closed, only while there are unsaved changes.

Pass the value you actually sent to \`markClean\`. Anything typed while the save was running then stays dirty.

\`\`\`tsx
import { useState } from 'react';
import { useDirtyState } from '@koiwu/react-hooklink';

export function Notes() {
  const [text, setText] = useState('');
  const { dirty, markClean } = useDirtyState(text, { warnOnLeave: true });

  async function save() {
    const sent = text;
    await fetch('/api/notes', { method: 'PUT', body: sent });
    markClean(sent);
  }

  return (
    <>
      <textarea aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => void save()} disabled={!dirty}>
        Save
      </button>
    </>
  );
}
\`\`\`

Call \`markClean()\` yourself rather than passing it straight to \`onClick\`, which would hand it the event.

### useAutoSave

Saves a value a moment after it stops changing (\`delay\`, 1,000 ms by default). Saves never overlap: a change during a save is sent once, after it, with the latest value. A failed save is not retried: the value that failed is sent again only when it changes (the next change tries again) or when you call \`flush()\`, never by turning \`enabled\` off and on, a new \`delay\` or a render. Turning \`enabled\` off stops everything, a save that was waiting behind the one in flight included, and the save on unmount. Only an explicit \`flush()\` still saves while it is off: you asked for it. It does not save on the first render. When the component unmounts, a save in flight is aborted and nothing more is sent, unless you ask for \`saveOnUnmount: true\`, whose last save is never aborted (which does not send a value again that already failed, and reads the option as it is when the component goes: turning it off earlier saves nothing).

\`\`\`tsx
import { useState } from 'react';
import { useAutoSave } from '@koiwu/react-hooklink';

export function Draft() {
  const [text, setText] = useState('');
  const { status, flush } = useAutoSave(text, async (value, signal) => {
    await fetch('/api/draft', { method: 'PUT', body: value, signal });
  });

  return (
    <>
      <textarea aria-label="Draft" value={text} onChange={(event) => setText(event.target.value)} />
      <p aria-live="polite">{status === 'saving' ? 'Saving…' : status === 'error' ? 'Not saved' : status === 'saved' ? 'Saved' : ''}</p>
      <button onClick={() => void flush()}>Save now</button>
    </>
  );
}
\`\`\`

\`status\` is \`'idle'\`, \`'waiting'\`, \`'saving'\`, \`'saved'\` or \`'error'\`. It also returns \`error\` and \`savedAt\`.

### useMultiStepForm

The position in a form with steps, with a check before a step is left. \`next()\` runs \`validateStep\` and moves on only if it says yes; a check that throws counts as no. \`goTo\` backwards is immediate, and forwards it checks every step on the way, in order, and stops at the first that says no. Going back (or \`goTo\` an earlier step) while a check is running ends that check: its answer is ignored, so a late "yes" cannot move you forward again, and a new \`next()\` is not held up by it.

\`\`\`tsx
import { useForm, useMultiStepForm } from '@koiwu/react-hooklink';

const steps = ['account', 'payment', 'review'] as const;
const fieldsOf = { account: ['email'], payment: ['card'], review: [] } as const;

export function Checkout() {
  const form = useForm({ initialValues: { email: '', card: '' } });
  const wizard = useMultiStepForm(steps, {
    validateStep: (step) => form.validate([...fieldsOf[step]]),
  });

  return (
    <form {...form.formProps}>
      <p>
        Step {wizard.index + 1} of {wizard.count}
      </p>
      {wizard.step === 'account' && <input aria-label="Email" {...form.field('email')} />}
      {wizard.step === 'payment' && <input aria-label="Card" {...form.field('card')} />}
      <button type="button" onClick={wizard.back} disabled={wizard.isFirst}>
        Back
      </button>
      {wizard.isLast ? (
        <button>Place order</button>
      ) : (
        <button type="button" onClick={() => void wizard.next()} disabled={wizard.checking}>
          Next
        </button>
      )}
    </form>
  );
}
\`\`\`

The form's values stay in \`useForm\`, so going back keeps what was typed. \`completed\` lists the steps that passed.

## Async and reducers

### useAsync

Runs an async task on mount and again when the dependencies change. An outdated run is aborted through its \`signal\` and its result ignored. Returns \`data\`, \`error\`, \`loading\` and \`reload\`.

\`data\` is cleared when the dependencies change and kept during \`reload\`. Dependencies must be primitives or memoized values.

\`\`\`tsx
import { useAsync } from '@koiwu/react-hooklink';

async function loadUser(id: string, signal: AbortSignal) {
  const response = await fetch(\`/api/users/\${id}\`, { signal });
  if (!response.ok) throw new Error(response.statusText);
  return (await response.json()) as { name: string };
}

export function User({ id }: { id: string }) {
  const { data, error, loading, reload } = useAsync((signal) => loadUser(id, signal), [id]);

  if (loading) return <p>Loading…</p>;
  if (error) return <button onClick={reload}>Try again</button>;
  return <p>{data?.name}</p>;
}
\`\`\`

To have the hooks lint rule check the dependencies of \`useAsync\`, add it to your ESLint config:

\`\`\`js
rules: {
  'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '(useAsync)' }],
}
\`\`\`

### useAsyncReducer

Like \`useReducer\`, but \`dispatch\` also accepts an async function that can dispatch more actions and read the latest state. The third value is \`true\` while any async action is running.

\`\`\`tsx
import { useAsyncReducer } from '@koiwu/react-hooklink';

type State = { name: string };
type Action = { type: 'loaded'; name: string };

const reducer = (state: State, action: Action): State => ({ ...state, name: action.name });

export function Account() {
  const [state, dispatch, pending] = useAsyncReducer(reducer, { name: '' });

  const load = () =>
    dispatch(async (dispatch) => {
      const response = await fetch('/api/me');
      const { name } = (await response.json()) as State;
      dispatch({ type: 'loaded', name });
    });

  return (
    <button onClick={load} disabled={pending}>
      {state.name || 'Load'}
    </button>
  );
}
\`\`\`

### createReducerHook

Builds a reducer hook from plain functions, with typed actions. Each function takes the state first; anything after it becomes the action's arguments. Call it outside your components.

\`\`\`tsx
import { createReducerHook } from '@koiwu/react-hooklink';

const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

export function Counter() {
  const [count, actions] = useCounter();

  return (
    <>
      <button onClick={() => actions.add(5)}>{count}</button>
      <button onClick={actions.reset}>Reset</button>
    </>
  );
}
\`\`\`

## Context

### createStrictContext

A context whose hook throws a clear error when the provider is missing. Returns \`[Provider, useValue]\`.

\`\`\`tsx
import { createStrictContext } from '@koiwu/react-hooklink';

const [ThemeProvider, useTheme] = createStrictContext<'light' | 'dark'>('Theme');

function Label() {
  return <p>Theme: {useTheme()}</p>;
}

export function App() {
  return (
    <ThemeProvider value="dark">
      <Label />
    </ThemeProvider>
  );
}
\`\`\`

### createSelectableContext

A context whose consumers re-render only when the part they select changes. Give the provider a new value instead of mutating the old one. If your selector builds a new object or array, pass a second function that says when two results are equal.

A consumer still re-renders when its parent does, so wrap it in \`memo\` or pass it to the provider as \`children\`.

React can pause a transition partway. If the value is changing, it then redoes the whole update without pausing, so that every component sees the same data, as happens with Redux and Zustand. So:

- A value built while rendering, such as \`value={{ user, count }}\`, is new every time. Build it with \`useMemo\`, so that transitions which do not change it can still pause.
- Write selectors that cope with data that is not there yet, such as \`state.people[id]?.name\`. One that throws here can make React log an error and recover by putting the waiting update on screen at once, loading fallbacks included.

\`\`\`tsx
import { memo, useState } from 'react';
import { createSelectableContext } from '@koiwu/react-hooklink';

interface State {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<State>('Store');

// Re-renders when \`user\` changes, not when \`count\` does.
const UserName = memo(function UserName() {
  return <p>{useStore((state) => state.user)}</p>;
});

export function App() {
  const [state, setState] = useState<State>({ user: 'Koi', count: 0 });

  return (
    <StoreProvider value={state}>
      <button onClick={() => setState({ ...state, count: state.count + 1 })}>{state.count}</button>
      <UserName />
    </StoreProvider>
  );
}
\`\`\`

## Developer tools (experimental)

Hooks that hold a value can report it, as groundwork for Hooklink DevTools. Nothing is collected until something calls \`inspector.enable()\`.

\`inspector.entries()\` lists each one's \`hook\`, \`label\` and \`value\`. It only reports: values are copies, so nothing done to them reaches your app. Getters are never run, and they, functions and page elements appear as short names. The same goes for what an Error, a Map or a Set holds. A value that cannot be copied shows as \`[unreadable]\`. While it is on, those copies hold whatever your hooks do, cookies and saved data included, so call \`enable()\` only in development.

Saved and shared state is named by its key, and context by its name. Name other values with a \`label\`:

\`\`\`tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean(false, { label: 'menu open' });

  return <button onClick={open.toggle}>{open.value ? 'Close' : 'Menu'}</button>;
}
\`\`\`

\`label\` works on \`useBoolean\`, \`useObjectState\`, \`useArray\`, \`useStateRef\`, \`useResettableState\`, \`useStateMachine\`, \`useAsync\` (third argument), \`useAsyncReducer\` and hooks made with \`createReducerHook\`. \`inspector\` and \`InspectEntry\` may change in any release.

## Server rendering

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server. Forms render their initial values on the server; a draft is read only after the page has loaded.

## Development

- \`npm test\`: run the tests
- \`npm run test:coverage\`: run the tests and check coverage
- \`npm run test:browser\`: try the built package in Chromium, Firefox and WebKit. Run \`npx playwright install chromium firefox webkit\` once first
- \`npm run typecheck\`: check types
- \`npm run lint\`: check code style and hook rules
- \`npm run build\`: build into \`dist/\`
- \`npm run size\`: after a build, show what each import costs and check the limits

See [RELEASING.md](RELEASING.md) to publish a version, and [CHANGELOG.md](CHANGELOG.md) for what changed.

## Author

Made by [Koiwu Beyan](https://koiwu.com), Senior Front-End / Full-Stack Engineer. Report a bug or ask a question in [GitHub issues](https://github.com/wuuster/koiwu/issues). To get in touch with the developer, see [About the developer](https://wuuster.github.io/hooklink-demo/#about) on the docs site.

## License

[MIT](LICENSE)
`.slice(0,t).matchAll(/\n## (.+)/g)].at(-1)?.[1]??``}var go=e=>po(mo(e).split(`
### `)[0]),_o=[`Accessibility`];function vo(e){if(!_o.includes(e))return[];let t=mo(e),n=t.lastIndexOf("```");return n<0?[]:po(t.slice(n+3))}function yo(e){let t=vo(ho(e));return po(uo(e)).filter(e=>!t.includes(e))}var bo=(e=``)=>e.split(/(?<=\.) /)[0],xo=`import { useBoolean, useDebounce, useLocalStorage } from '${ha}';

// True/false state, with a toggle
const { value: open, toggle } = useBoolean();
// A value that settles once typing stops
const search = useDebounce(query, 300);
// State saved across reloads and tabs
const [theme, setTheme] = useLocalStorage('theme', 'dark');`,So=[`TypeScript types included`,`React 18 and 19`,`No dependencies`,`Tree-shakable`,`Safe to render on the server`,`Most hooks under 1 KB gzipped`,`MIT licensed`];function Co(){return(0,j.jsxs)(`svg`,{className:`gift`,viewBox:`0 0 220 190`,"aria-hidden":`true`,focusable:`false`,children:[(0,j.jsx)(`ellipse`,{cx:`100`,cy:`176`,rx:`76`,ry:`9`,fill:`#000`,opacity:`.28`}),(0,j.jsx)(`rect`,{x:`34`,y:`84`,width:`132`,height:`86`,rx:`7`,fill:`#c8323f`}),(0,j.jsx)(`rect`,{x:`34`,y:`84`,width:`40`,height:`86`,rx:`7`,fill:`#000`,opacity:`.1`}),(0,j.jsx)(`rect`,{x:`26`,y:`64`,width:`148`,height:`30`,rx:`7`,fill:`#e24b5a`}),(0,j.jsx)(`rect`,{x:`86`,y:`64`,width:`28`,height:`106`,fill:`#f6d36b`}),(0,j.jsx)(`rect`,{x:`86`,y:`64`,width:`28`,height:`30`,fill:`#e7bb45`}),(0,j.jsx)(`path`,{d:`M100 64C78 28 40 26 44 48c3 16 34 18 56 16z`,fill:`#f6d36b`}),(0,j.jsx)(`path`,{d:`M100 64c22-36 60-38 56-16-3 16-34 18-56 16z`,fill:`#f6d36b`}),(0,j.jsx)(`path`,{d:`M100 64C84 44 62 40 56 50`,stroke:`#c99a26`,strokeWidth:`3`,fill:`none`,strokeLinecap:`round`}),(0,j.jsx)(`path`,{d:`M100 64c16-20 38-24 44-14`,stroke:`#c99a26`,strokeWidth:`3`,fill:`none`,strokeLinecap:`round`}),(0,j.jsx)(`ellipse`,{cx:`100`,cy:`62`,rx:`12`,ry:`10`,fill:`#e7bb45`}),(0,j.jsx)(`path`,{d:`M112 90C142 98 156 118 150 136`,stroke:`#f6d36b`,strokeWidth:`2.5`,fill:`none`,strokeLinecap:`round`}),(0,j.jsxs)(`g`,{transform:`rotate(10 150 150)`,children:[(0,j.jsx)(`path`,{d:`M128 136h44l9 12v34a5 5 0 0 1-5 5h-48a5 5 0 0 1-5-5v-41a5 5 0 0 1 5-5z`,fill:`#fff7e0`,stroke:`#d9c58f`,strokeWidth:`1.5`}),(0,j.jsx)(`circle`,{cx:`150`,cy:`146`,r:`3.5`,fill:`#c8323f`}),(0,j.jsx)(`text`,{x:`150`,y:`176`,textAnchor:`middle`,fontSize:`16.5`,fontWeight:`800`,fill:`#2a2338`,fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,children:`1.2.0`})]}),(0,j.jsxs)(`g`,{fill:`#fff`,opacity:`.9`,children:[(0,j.jsx)(`path`,{className:`sparkle`,d:`M186 36l3 8 8 3-8 3-3 8-3-8-8-3 8-3z`}),(0,j.jsx)(`path`,{className:`sparkle later`,d:`M30 52l2 5 5 2-5 2-2 5-2-5-5-2 5-2z`}),(0,j.jsx)(`circle`,{cx:`198`,cy:`96`,r:`2.2`}),(0,j.jsx)(`circle`,{cx:`14`,cy:`104`,r:`2`}),(0,j.jsx)(`circle`,{cx:`176`,cy:`20`,r:`1.6`})]})]})}function wo(){return(0,j.jsxs)(`section`,{className:`new-in`,"aria-labelledby":`new-in`,children:[(0,j.jsx)(Co,{}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`p`,{className:`eyebrow-small`,children:`New this Christmas`}),(0,j.jsx)(`h2`,{id:`new-in`,children:`Hooklink 1.2: forms, a data table and charts`}),(0,j.jsx)(`p`,{children:`Ten form hooks in the core package, and two new packages: accessible form components, and a table and charts for files of 100 MB or more.`}),(0,j.jsxs)(`p`,{className:`new-links`,children:[(0,j.jsx)(Ia,{to:`whats-new`,children:`What's new in 1.2`}),(0,j.jsx)(Ia,{to:`changelog`,children:`Changelog`}),(0,j.jsx)(Ia,{to:`dashboard`,children:`Live dashboard`}),(0,j.jsx)(Ia,{to:`components`,children:`Form components`})]})]})]})}function To(){return(0,j.jsxs)(`section`,{className:`hero`,children:[(0,j.jsxs)(`p`,{className:`eyebrow`,children:[(0,j.jsx)(`i`,{}),`React hooks library for TypeScript`]}),(0,j.jsxs)(`h1`,{tabIndex:-1,children:[`Ship React features faster with `,(0,j.jsx)(`em`,{children:`small, typed hooks`})]}),(0,j.jsxs)(`p`,{className:`lede`,children:[`Hooklink is `,ea,` helper hooks for state, storage, timers, browser APIs, accessibility, forms, async work and context. Drop them in, skip the boilerplate, and see each one running live before you install it.`]}),(0,j.jsxs)(`div`,{className:`actions`,children:[(0,j.jsx)(lr,{label:`npm install ${ha}`,value:`npm install ${ha}`}),(0,j.jsxs)(`a`,{className:`cta`,href:`#catalog`,children:[`Browse the hooks`,(0,j.jsx)(cr,{id:`arrow`})]}),(0,j.jsx)(`a`,{className:`cta ghost`,href:ga,children:`View on GitHub`})]}),(0,j.jsx)(`ul`,{className:`facts`,children:So.map(e=>(0,j.jsx)(`li`,{children:e},e))}),(0,j.jsx)(`div`,{className:`taste`,"aria-label":`Example`,children:(0,j.jsx)(or,{code:xo})})]})}function Eo(){return(0,j.jsx)(`div`,{className:`catalog`,id:`catalog`,children:Qi.map(e=>(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{children:e}),go(e)[0]&&(0,j.jsx)(`p`,{className:`lead`,children:(0,j.jsx)(R,{text:go(e)[0]})}),(0,j.jsx)(`ul`,{children:P.filter(t=>$i[t].group===e).map(e=>(0,j.jsx)(`li`,{children:(0,j.jsxs)(Ia,{to:e,children:[e,(0,j.jsx)(`span`,{children:(0,j.jsx)(R,{text:bo(yo(e)[0])})})]})},e))})]},e))})}var Do=()=>()=>{},Oo=()=>`koiwu.beyan@gmail.com`;function ko(){let e=(0,f.useSyncExternalStore)(Do,Oo,()=>``);return e?(0,j.jsx)(`a`,{href:`mailto:`+e,children:e}):(0,j.jsx)(`a`,{href:`https://koiwu.com`,children:`Contact`})}function Ao(){return(0,j.jsxs)(`footer`,{className:`about`,id:`about`,children:[(0,j.jsx)(`h2`,{children:`About the developer`}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Koiwu Beyan`}),`Senior Front-End / Full-Stack Engineer`]}),(0,j.jsxs)(`p`,{className:`links`,children:[(0,j.jsx)(`a`,{href:`https://koiwu.com`,children:`koiwu.com`}),(0,j.jsx)(`a`,{href:`https://github.com/wuuster`,children:`GitHub`}),(0,j.jsx)(`a`,{href:`https://www.linkedin.com/in/koiwubeyan`,children:`LinkedIn`}),(0,j.jsx)(ko,{})]})]})}function jo(){return(0,j.jsxs)(`div`,{className:`page home`,children:[(0,j.jsx)(To,{}),(0,j.jsx)(wo,{}),(0,j.jsx)(Eo,{}),(0,j.jsx)(Ao,{})]})}function Mo(){return(0,j.jsxs)(`div`,{className:`page home`,children:[(0,j.jsx)(`div`,{className:`category`,children:`404`}),(0,j.jsx)(`h1`,{tabIndex:-1,children:`Page not found`}),(0,j.jsxs)(`p`,{className:`hint`,children:[`There is no page at this address. Pick a hook below, or `,(0,j.jsx)(Ia,{to:``,children:`start from the home page`}),`.`]}),(0,j.jsx)(Eo,{}),(0,j.jsx)(Ao,{})]})}var No=[`key`,`Name the value is kept under. Everything using the same key shares it.`],z=(e=`options`)=>[e,"`{ label }`, a name for developer tools."],Po=[`initialValue`,`Starting value, or a function that makes it.`],Fo=[`initialValue`,`Used when nothing is saved.`],Io=`A ref to put on the element.`,Lo={useBoolean:{params:[[`initialValue`,"The starting state: `true`, `false` or a function that returns one. `false` by default."],z()],returns:"`{ value, setValue, setTrue, setFalse, toggle }`"},useObjectState:{params:[Po,z()],returns:"`[state, update, reset]`. `update` takes the fields to change, or a function that returns them."},useArray:{params:[[`initialValue`,`Starting list. Empty by default.`],z()],returns:"`{ items, setItems, push, updateAt, removeAt, clear, reset }`"},useStateRef:{params:[Po,z()],returns:"`[state, setState, ref]`. `ref.current` holds the new value as soon as you set it."},useResettableState:{params:[Po,z()],returns:"`[value, setValue, reset]`"},usePrevious:{params:[[`value`,`The value to follow.`]],returns:"The earlier value, or `undefined` before the first change."},useGlobalState:{params:[No,[`initialValue`,`The first one used for a key wins.`]],returns:"`[value, setValue]`"},useDerivedState:{params:[[`key`,"The `useGlobalState` key to read from."],[`initialValue`,`Used if the key has no value yet.`],[`selector`,`Computes what you want from the value.`],[`isEqual`,`Optional. Says when two results count as the same.`]],returns:"`[result, setValue]`. `setValue` replaces the whole value, not the result."},useStateMachine:{params:[[`definition`,"`{ initial, states }`, where each state lists its events and where they lead."],z()],returns:"`{ state, send, can, reset }`"},useLocalStorage:{params:[[`key`,"The `localStorage` key."],Fo],returns:"`[value, setValue, remove]`"},useSessionStorage:{params:[[`key`,"The `sessionStorage` key."],Fo],returns:"`[value, setValue, remove]`"},usePersistedState:{params:[[`key`,`The key in the storage.`],Fo,[`options`,"`{ storage }`. `localStorage` by default."]],returns:"`[value, setValue, remove]`"},useURLState:{params:[[`key`,`The query parameter.`],[`initialValue`,`Used when the parameter is missing. Empty by default.`],[`options`,"`{ push }` adds a history entry for each change."]],returns:"`[value, setValue, remove]`"},useCookie:{params:[[`name`,`The cookie name.`],[`serverValue`,`The value to use during server rendering.`]],returns:"`[value, set, remove]`. `value` is `undefined` when there is no cookie."},useDebounce:{params:[[`value`,`The value to follow.`],[`delay`,`How long it must stay unchanged, in milliseconds.`]],returns:`The settled value.`},useThrottle:{params:[[`value`,`The value to follow.`],[`interval`,`Shortest time between changes, in milliseconds.`]],returns:`The throttled value.`},useTimeout:{params:[[`callback`,`Runs once.`],[`delay`,"Milliseconds, or `null` to cancel."]],returns:`Nothing.`},useInterval:{params:[[`callback`,`Runs repeatedly.`],[`delay`,"Milliseconds, or `null` to pause."]],returns:`Nothing.`},useEventCallback:{params:[[`callback`,`The function to wrap.`]],returns:"A function that never changes and always runs the latest `callback`."},useElement:{params:[],returns:"`[element, ref]`. `element` is `null` until the node appears."},useElementSize:{params:[],returns:`\`{ ref, width, height }\`. ${Io}`},useWindowSize:{params:[],returns:"`{ width, height }` in pixels."},useEventListener:{params:[[`type`,`The event name.`],[`handler`,`Called with the event.`],[`target`,"Where to listen. `window` when left out; `null` while the target does not exist."],[`options`,"The usual `addEventListener` options."]],returns:`Nothing.`},useClickOutside:{params:[[`handler`,`Called when a press lands outside the element.`]],returns:Io},useKeyStroke:{params:[[`keys`,`A key or combination, or a list of them.`],[`handler`,`Called with the keyboard event.`],[`target`,"Option. Where to listen; `window` by default."],[`preventDefault`,`Option. Stops the browser acting on the keys.`],[`ignoreInputs`,`Option. Does nothing while the user types in a field.`]],returns:`Nothing.`},useScroll:{params:[[`target`,"An element from `useElement`. The page when left out."],[`throttleMs`,`Shortest time between updates. 100 by default.`]],returns:"`{ x, y }`"},useIntersectionObserver:{params:[[`options`,"`{ root, rootMargin, threshold }`"]],returns:"`{ ref, isIntersecting, entry }`"},useMediaQuery:{params:[[`query`,`A CSS media query.`],[`serverValue`,`The answer during server rendering.`]],returns:`Whether the query matches.`},useClipboard:{params:[[`resetAfter`,"How long `copied` stays `true`, in milliseconds. 2000 by default."]],returns:"`{ copy, copied, error }`. `copy` resolves to whether it worked."},useIdle:{params:[[`timeout`,`Milliseconds without activity. 60000 by default.`]],returns:`Whether the user is idle.`},useOnlineStatus:{params:[[`serverValue`,"The answer during server rendering. `true` by default."]],returns:`Whether the browser believes it is online.`},usePageVisibility:{params:[[`serverValue`,"The answer during server rendering. `true` by default."]],returns:`Whether the tab is visible.`},useReducedMotion:{params:[[`serverValue`,"The answer during server rendering. `true` by default, so the page starts calm."]],returns:`Whether the user has asked their system for less motion.`},useScrollLock:{params:[[`locked`,"Pass `true` to lock the page and `false` to let it scroll. `true` by default."]],returns:`Nothing.`},useRestoreFocus:{params:[[`active`,"Remembers what has focus when this turns `true`, and gives it back when it turns `false` or the component unmounts. `true` by default."],[`preventScroll`,`Option. Do not scroll the page when focus returns.`],[`returnTo`,`Option. Give focus to this element, whatever had it.`],[`keepMovedFocus`,`Option. Leave focus alone if the user already moved it somewhere else that is still on the page.`]],returns:`Nothing.`},useFocusTrap:{params:[[`active`,"Whether the trap is on. `true` by default."],[`initialFocus`,'Option. Where focus goes first: `"first"` (the default), `"container"` or `false`.'],[`restoreFocus`,`Option. Give focus back when the trap turns off. On by default.`],[`returnTo`,`Option. Give focus back to this element instead.`],[`keep`,`Option. A CSS selector for elements outside the container that still count as inside.`]],returns:`A callback ref. Put it on the container.`},useInert:{params:[[`active`,"Whether everything outside the element is inert. `true` by default."],[`keep`,"Option. A CSS selector for elements to leave alone. Anything marked `data-hooklink-keep` is always left alone."],[`observe`,`Option. Also make elements added behind the container later inert. On by default.`]],returns:`A callback ref. Put it on the modal.`},useAnnouncer:{params:[[`container`,"Option. The element to put the live regions in. `body` by default; pass the dialog inside a modal."]],returns:'A function `announce(message, priority?)`. `priority` is `"polite"` (the default) or `"assertive"`.'},useRovingTabIndex:{params:[[`orientation`,'Option. Which arrow keys move between items: `"horizontal"` (the default), `"vertical"` or `"both"`.'],[`loop`,`Option. Go from the last item back to the first, and the reverse. On by default.`],[`initialIndex`,"Option. The item that Tab lands on first. `0` by default."],[`skipDisabled`,'Option. Also skip items marked `aria-disabled="true"`. Off by default.']],returns:"`{ activeIndex, setActiveIndex, getContainerProps, getItemProps }`. Spread `getContainerProps()` on the container and `getItemProps(index)` on each item."},useFocusVisible:{params:[],returns:"`{ ref, focusVisible }`. Put `ref` on the element."},useForm:{params:[[`initialValues`,`The starting values. Paths and types come from them.`],[`schema`,`Optional. Any Standard Schema (Zod, Valibot, ArkType).`],[`fields`,"Optional checks for single fields, by path. `*` stands for each item of a list."],[`validateOn`,"`blur` (default), `change` or `submit`."],[`onSubmit`,"Receives the values and an `AbortSignal`. May return `{ errors, formError }`."],[`reinitialize`,"Take new `initialValues` in without overwriting edited fields. Off by default."]],returns:"`{ field, formProps, errorProps, errors, formError, submitting, submit, validate, reset, resetField, getValue, setValue, setError, … }`"},useField:{params:[[`form`,"The form returned by `useForm`."],[`path`,"The field, such as `'name'` or `'address.city'`."]],returns:"`{ props, errorProps, value, error, touched, dirty, setValue, blur }`"},useFieldArray:{params:[[`form`,"The form returned by `useForm`."],[`path`,`The path of a list.`]],returns:"`{ items, append, prepend, insert, remove, move, swap, replace }`. Each item has `key` and `index`."},useWatch:{params:[[`form`,"The form returned by `useForm`."],[`path`,`Optional. One field to follow; leave it out for the whole form.`]],returns:`The value at that path, or all the values.`},useFormState:{params:[[`form`,"The form returned by `useForm`."]],returns:"`{ errors, submitting, submitCount, formError, droppedErrors, submitError }`"},useValidation:{params:[[`value`,`The value to check.`],[`options`,"`{ validate, validateAsync, debounce, enabled }`. A sync `validate` answers in the same render."]],returns:"`{ error, validating, valid, failed }`"},useDirtyState:{params:[[`value`,`The value to follow.`],[`options`,"`{ initialValue, isEqual, warnOnLeave }`."]],returns:"`{ dirty, markClean }`. Pass `markClean` the value you actually saved."},useAutoSave:{params:[[`value`,`The value to keep saved.`],[`save`,"Receives the value and an `AbortSignal`."],[`options`,"`{ delay, enabled, saveOnUnmount, initialValue, isEqual }`. `delay` is 1,000 ms by default."]],returns:"`{ status, error, savedAt, flush }`"},useMultiStepForm:{params:[[`steps`,`The step names, in order.`],[`options`,"`{ validateStep }`, called before a step is left. It may be async."]],returns:"`{ step, index, count, isFirst, isLast, checking, completed, next, back, goTo }`"},FormPathError:{params:[],returns:"An `Error` thrown for a path that is empty, too long or too deep, or that names `__proto__`, `constructor` or `prototype`."},useAsync:{params:[[`task`,"The work. Receives an `AbortSignal`."],[`deps`,`Runs again when these change. Empty by default.`],z()],returns:"`{ data, error, loading, reload }`"},useAsyncReducer:{params:[[`reducer`,"A pure reducer, as for `useReducer`."],[`initialState`,`Starting state.`],z()],returns:"`[state, dispatch, pending]`"},createReducerHook:{params:[[`initialState`,`Starting state.`],[`handlers`,`One function per action, each taking the state first.`]],returns:"A hook that returns `[state, actions]`. It accepts its own starting state and `{ label }`."},createStrictContext:{params:[[`name`,`Used in the error message.`]],returns:"`[Provider, useValue]`"},createSelectableContext:{params:[[`name`,`Used in the error message.`]],returns:"`[Provider, useSelector]`"}};function Ro({name:e}){let{params:t,returns:n}=Lo[e],r=lo(e),i=fo(e);return(0,j.jsxs)(`section`,{className:`reference`,children:[(0,j.jsx)(`h2`,{children:`API reference`}),yo(e).map(e=>(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:e})},e)),i&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`h3`,{children:`Example`}),(0,j.jsx)(or,{code:i})]}),(0,j.jsx)(`h3`,{children:`Signature`}),(0,j.jsx)(or,{code:co(e)}),t.length>0&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`h3`,{children:`Parameters`}),(0,j.jsx)(`dl`,{children:t.map(([e,t])=>(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`dt`,{children:(0,j.jsx)(`code`,{children:e})}),(0,j.jsx)(`dd`,{children:(0,j.jsx)(R,{text:t})})]},e))})]}),(0,j.jsx)(`h3`,{children:`Returns`}),(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:n})}),r&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`h3`,{children:`Types`}),(0,j.jsx)(or,{code:r})]})]})}var zo={useBoolean:{since:`0.1.0`,when:`Open and closed, on and off, shown and hidden: any two-state value, such as a menu, a dialog or a checkbox.`,notes:["The start can be `true`, `false` or a function that returns one.","For more than two states, `useStateMachine` keeps impossible moves out."],related:[`useResettableState`,`useStateMachine`]},useObjectState:{since:`0.1.0`,when:`A group of related fields that change on their own, such as a filter panel or a settings form that does not need validation.`,notes:[`Updates merge one level deep. A nested object is replaced, not merged, so spread it yourself.`,"For validation, touched state and submit handling, use `useForm` instead."],related:[`useForm`,`useResettableState`]},useArray:{since:`0.1.0`,when:`A list the user adds to and removes from, such as tags or a to-do list.`,notes:["`updateAt` and `removeAt` take an index, so keep your own ids if rows can be reordered.","For a list of form fields with messages that follow their rows, use `useFieldArray`."],related:[`useFieldArray`,`useObjectState`]},useStateRef:{since:`0.1.0`,when:`A handler or timer that must read the value you just set, before React has rendered again.`,notes:["`ref.current` is read-only: set the value through `setState`.",`Reading the ref during render is not what it is for; read the state there.`],related:[`useEventCallback`,`usePrevious`]},useResettableState:{since:`0.1.0`,when:`A value with a way back to where it started, such as a filter with a "Clear" button.`,notes:["`reset` returns to the initial value the hook was first given.","For a whole form, `form.reset()` clears values, messages and touched state together."],related:[`useObjectState`,`useDirtyState`]},usePrevious:{since:`0.1.0`,when:`Comparing a value with the one before it: a number that went up or down, a tab that changed.`,notes:["It is `undefined` until the value has changed once.",`Pass a primitive or a memoized value, or every render looks like a change.`],related:[`useStateRef`,`useDirtyState`]},useGlobalState:{since:`0.1.0`,when:`A small value several distant components share, with no provider to set up: a theme, a signed-in name, a cart count.`,notes:[`The first initial value to reach the screen wins, so give each key one initial value and one type.`,"It lasts until the page reloads. To keep it, use `useLocalStorage`."],related:[`useDerivedState`,`useLocalStorage`,`createSelectableContext`]},useDerivedState:{since:`0.1.0`,when:`A component that needs only part of a global value, such as a count of the items in a cart, and should render only when that part changes.`,notes:[`If the selector builds a new object or array, pass the fourth argument that says when two results are equal.`],related:[`useGlobalState`,`createSelectableContext`]},useStateMachine:{since:`0.1.0`,when:`A flow with a few named states, such as idle, loading, success and failed, where some moves must be impossible.`,notes:[`An event the current state does not handle is ignored, which is the point.`,"The definition is read once. Declare it outside the component, with `as const`."],related:[`useBoolean`,`useAsync`]},useLocalStorage:{since:`0.1.0`,when:`A choice that should survive a reload and show up in every open tab: a theme, a sidebar width, a dismissed banner.`,notes:[`Values are saved as JSON, and their shape is not checked when read back.`,`If the browser refuses to save, the change stays in memory until the page closes.`,"Never keep secrets here: any script on the page can read `localStorage`."],related:[`useSessionStorage`,`usePersistedState`,`useCookie`]},useSessionStorage:{since:`1.0.0`,when:"The same as `useLocalStorage`, for a value that should be forgotten when the tab closes.",notes:[`Each tab has its own copy, so tabs do not stay in step.`],related:[`useLocalStorage`,`usePersistedState`]},usePersistedState:{since:`1.0.0`,when:`Saved state in a place of your choice, such as a test double, an in-memory store or a storage you wrap.`,notes:["The storage needs `getItem`, `setItem` and `removeItem`, and must work without waiting.",`Declare the storage outside the component, or memoize it.`],related:[`useLocalStorage`,`useSessionStorage`]},useURLState:{since:`1.0.0`,when:`A view the user may want to share or bookmark: a selected tab, a search term, a page number.`,notes:[`Values are strings, so parse numbers and lists yourself.`,"Pass `{ push: true }` so each change is a history entry and Back undoes it."],related:[`useLocalStorage`,`useDebounce`]},useCookie:{since:`0.1.0`,when:`A small value the server also needs to read, such as a language choice.`,notes:["`HttpOnly` cookies are invisible to JavaScript, so this is not for sign-in tokens.","To remove a cookie, pass the same `path` and `domain` it was set with.",`It refuses a name, path or domain that would add attributes of its own.`],related:[`useLocalStorage`,`useURLState`]},useDebounce:{since:`0.1.0`,when:`Waiting for typing to stop before searching or saving.`,notes:[`Pass a primitive or memoized value: a new object on every render never settles.`,"To limit how often something changes instead of waiting for quiet, use `useThrottle`."],related:[`useThrottle`,`useAsync`,`useAutoSave`]},useThrottle:{since:`1.0.0`,when:`A value that changes very fast, such as a scroll position or a slider, where you want updates now and then, not only at the end.`,notes:[`The latest value always arrives, even if it falls between two intervals.`],related:[`useDebounce`,`useScroll`]},useTimeout:{since:`0.1.0`,when:`Doing something once after a delay, such as hiding a message.`,notes:["Pass `null` as the delay to cancel.",`A new function does not restart the timer; only a new delay does.`],related:[`useInterval`,`useDebounce`]},useInterval:{since:`0.1.0`,when:`Doing something again and again, such as a clock or polling.`,notes:["Pass `null` as the delay to pause.","Pause it while the tab is hidden with `usePageVisibility` if the work is not needed there."],related:[`useTimeout`,`usePageVisibility`]},useEventCallback:{since:`0.1.0`,when:`A handler you pass to an effect or a child that must keep its identity yet read the latest props and state.`,notes:[`Call it from event handlers and effects, not during render.`],related:[`useStateRef`,`useEventListener`]},useElement:{since:`0.1.0`,when:`You need the DOM node itself in state, so a hook or an effect runs when it appears.`,notes:["It is a callback ref: pass it as the `ref` of an element.",'A `null` node means "not there yet", and hooks that take an element wait for it.'],related:[`useEventListener`,`useElementSize`,`useClickOutside`]},useEventListener:{since:`0.1.0`,when:"Listening to `window`, `document` or an element without writing the add and remove yourself.",notes:["Leave the target out to listen on `window`.","The `signal` option of `addEventListener` is supported."],related:[`useKeyStroke`,`useElement`]},useClickOutside:{since:`0.1.0`,when:`Closing a menu, popover or dropdown when the user presses elsewhere.`,notes:[`Include the button that opens it inside the same element, or the opening press closes it again.`,`Content rendered through a portal counts as outside.`],related:[`useKeyStroke`,`useFocusTrap`]},useKeyStroke:{since:`0.1.0`,when:"Keyboard shortcuts such as `Esc` to close, `/` to search or `mod+s` to save.",notes:["`mod` is Ctrl on Windows and Linux and Cmd on a Mac.","Use `ignoreInputs` so typing a letter in a field does not trigger a shortcut."],related:[`useEventListener`,`useClickOutside`]},useScroll:{since:`0.1.0`,when:`Showing a "back to top" button, a progress bar or a sticky header that reacts to scrolling.`,notes:[`It updates at most every 100 ms by default; change that with the second argument.`],related:[`useThrottle`,`useIntersectionObserver`]},useMediaQuery:{since:`0.1.0`,when:`Reading any CSS media query in JavaScript, such as a dark preference or a narrow screen.`,notes:[`The second argument is the answer used during server rendering.`,`For layout, plain CSS media queries are better; use this when the answer changes what you render.`],related:[`useReducedMotion`,`useWindowSize`]},useElementSize:{since:`1.0.0`,when:`A chart or canvas that must fit the box it sits in.`,notes:[`The size includes the border.`,"Put the returned `ref` on the element you want to measure."],related:[`useWindowSize`,`useElement`]},useWindowSize:{since:`1.0.0`,when:`Choosing between layouts in code, or sizing something to the whole window.`,notes:[`Prefer CSS media queries for layout; use this when the size itself changes what you render.`],related:[`useElementSize`,`useMediaQuery`]},useIntersectionObserver:{since:`1.0.0`,when:`Lazy loading, "load more" at the end of a list, or knowing which section is on screen.`,notes:["Set `rootMargin` to start a moment before the element is really visible."],related:[`useScroll`,`useElement`]},useClipboard:{since:`1.0.0`,when:`A "Copy" button for a code sample, a link or an invite code.`,notes:[`Browsers allow this only on secure pages, usually in response to a click.`,"`copied` turns back to `false` after two seconds by default; announce it for screen readers with `useAnnouncer`."],related:[`useAnnouncer`,`useTimeout`]},useIdle:{since:`1.0.0`,when:`Signing someone out after inactivity, or pausing a slideshow.`,notes:[`The default is one minute; pass another time to change it.`],related:[`usePageVisibility`,`useTimeout`]},useOnlineStatus:{since:`1.0.0`,when:`Showing an "offline" notice, or holding back requests until the browser is back online.`,notes:["`true` can still mean the network leads nowhere; treat it as a hint, not proof."],related:[`usePageVisibility`,`useAsync`]},usePageVisibility:{since:`1.0.0`,when:`Pausing animation, polling or video while the tab is hidden.`,notes:["It is `false` while the tab is hidden, for example to pause work."],related:[`useInterval`,`useIdle`]},useReducedMotion:{since:`1.1.0`,when:`Turning off or shortening animation for people who asked their system for less motion.`,notes:["It is `true` on the server, so a page starts calm and a visitor with no preference sees motion begin once it loads.","CSS can do the same with `@media (prefers-reduced-motion)`; use the hook when JavaScript runs the motion."],related:[`useMediaQuery`,`useScrollLock`]},useScrollLock:{since:`1.1.0`,when:`Stopping the page scrolling behind a modal or a full-screen menu.`,notes:[`Locks can overlap, and the page unlocks when the last one lets go.`,`It has not been checked on iOS Safari, which handles page scrolling differently, and it does not support vertical writing modes.`],related:[`useFocusTrap`,`useInert`,`useRestoreFocus`]},useRestoreFocus:{since:`1.1.0`,when:`Putting focus back on the button that opened a dialog, menu or drawer when it closes.`,notes:[`A press counts first, because Safari does not focus a button when it is clicked, so the hook must already be mounted when the press happens.`,"Pass `returnTo` when neither the pressed nor the focused element is the right place."],related:[`useFocusTrap`,`useInert`]},useFocusTrap:{since:`1.1.0`,when:"A custom modal or drawer where Tab must not leave. Prefer a native `<dialog>` when you can: it does this for you.",notes:["Focus moves in when it turns on, unless it is already inside, so an `autoFocus` field stays focused.","It adds no ARIA of its own: label the dialog and set `aria-modal` yourself.",`Content portaled out of the container counts as outside.`],related:[`useInert`,`useRestoreFocus`,`useScrollLock`]},useInert:{since:`1.1.0`,when:`Making the page behind a modal unreachable by pointer, keyboard and screen reader.`,notes:[`Only the content beside the modal is touched, never what it sits inside.`,"A pop-up that the modal opens elsewhere on the page needs `data-hooklink-keep`, or the `keep` option.","It uses the browser's `inert` attribute; in a browser without it, pair it with `useFocusTrap`."],related:[`useFocusTrap`,`useRestoreFocus`,`useAnnouncer`]},useAnnouncer:{since:`1.1.0`,when:`Telling screen reader users about a change that moves no focus: "3 results", "Saved", "Item removed".`,notes:["Inside a native `<dialog>` or an inert page, pass the dialog as `container` so announcements stay reachable.",`Messages that arrive close together are all kept, in order; what is spoken is up to the screen reader.`,`Call it from an event handler or effect, not during render.`],related:[`useClipboard`,`useInert`]},useRovingTabIndex:{since:`1.1.0`,when:`A toolbar, tab list or menu: one Tab stop, with the arrow keys moving between the items.`,notes:["Natively `disabled` items are always skipped. `aria-disabled` items stay focusable unless you set `skipDisabled`.",`In a right-to-left page the horizontal arrows swap.`,"It returns prop getters, a new shape for this library: spread `getContainerProps()` and `getItemProps(index)`."],related:[`useFocusVisible`,`useKeyStroke`]},useFocusVisible:{since:`1.1.0`,when:`Showing a hint or drawing your own ring only when the browser would show a focus indicator.`,notes:["It reads the browser's own answer, so a click on a button gives `false` and a text field gives `true`.","When the browser cannot tell, it answers `true`: in doubt, show the ring."],related:[`useRovingTabIndex`,`useRestoreFocus`]},useForm:{since:`1.2.0`,when:`A form with validation and a submit, where you keep your own markup. It keeps state outside React, so typing in one field renders only the component that reads it.`,notes:[`Paths and values are typed from your initial values; an invalid path is a compile error.`,`A check that throws or rejects counts as a failure, never as a pass.`,`Nothing about a value or a message is sent to the inspector.`,"For ready-made inputs bound to a form, see the components in `@koiwu/react-hooklink-ui`."],related:[`useField`,`useFieldArray`,`useFormState`,`useMultiStepForm`]},useField:{since:`1.2.0`,when:`One input of a large form, in a small component of its own, so the rest of the form does not render when it changes.`,notes:["`props` goes on a native input and `errorProps` on the element that shows the message."],related:[`useForm`,`useWatch`]},useFieldArray:{since:`1.2.0`,when:`A list of items inside a form, such as payments or addresses, that can be added, removed and reordered.`,notes:["Use `item.key` as the React `key`: it stays with the item when the list is reordered.",`Replacing the whole list gives its items new keys and new messages.`],related:[`useForm`,`useArray`]},useWatch:{since:`1.2.0`,when:`Showing something that depends on a form value, such as a live preview or a total.`,notes:[`Give it a path to render again for that field alone; leave the path out to follow every value.`],related:[`useForm`,`useField`]},useFormState:{since:`1.2.0`,when:`A submit button, a list of problems or a status line that must show form-wide state without rendering the whole form.`,notes:[`It renders again when a message or the submit state changes, not when a value does.`],related:[`useForm`,`useWatch`]},useValidation:{since:`1.2.0`,when:`Checking a single value with no form, such as a username that must be free.`,notes:["A sync `validate` answers in the same render; `validateAsync` waits for the value to settle and only runs when `validate` found nothing.","`valid` is never `true` while a check is running.",`An answer for an older value is never shown for a newer one.`],related:[`useForm`,`useDebounce`]},useDirtyState:{since:`1.2.0`,when:`Enabling a Save button, or warning before the page closes, while there are unsaved changes.`,notes:["Pass the value you actually sent to `markClean`, so anything typed while it saved stays dirty.","Call `markClean()` yourself rather than passing it straight to `onClick`, which would hand it the event."],related:[`useAutoSave`,`useForm`]},useAutoSave:{since:`1.2.0`,when:`Saving a draft or a setting a moment after the user stops typing, without a Save button.`,notes:[`Saves never overlap: a change during a save is sent once, after it, with the latest value.`,"A failed save is not retried by itself; the next change, or `flush()`, tries again.","Nothing is saved on the first render, and a save on unmount is opt-in with `saveOnUnmount`."],related:[`useDirtyState`,`useDebounce`]},useMultiStepForm:{since:`1.2.0`,when:`A wizard, checkout or onboarding with steps, where each step is checked before the next.`,notes:["The values stay in `useForm`, so going back keeps what was typed.",`Going back while a check runs ends that check, so a late "yes" cannot move you forward again.`],related:[`useForm`,`useValidation`]},FormPathError:{since:`1.2.0`,when:`Catching the error a form throws for an unsafe path, such as one built from user input.`,notes:["A path that is empty, too long or too deep, or that names `__proto__`, `constructor` or `prototype`, throws instead of writing anywhere."],related:[`useForm`,`useField`]},useAsync:{since:`0.1.0`,when:`Loading data when a component appears or an input changes, with loading and error states.`,notes:["An outdated run is aborted through its `signal` and its result ignored.",`Dependencies must be primitives or memoized values.`,"`data` is cleared when the dependencies change and kept during `reload`."],related:[`useAsyncReducer`,`useDebounce`,`useValidation`]},useAsyncReducer:{since:`0.1.0`,when:`State that follows actions, some of them async, such as a cart that saves on the server.`,notes:["`dispatch` also takes an async function that can dispatch more actions and read the latest state.","The third value is `true` while any async action is running."],related:[`createReducerHook`,`useAsync`]},createReducerHook:{since:`0.1.0`,when:`A reducer written as plain functions, with typed actions, instead of a switch statement.`,notes:[`Call it outside your components.`,`Each function takes the state first; anything after it becomes the action's arguments.`],related:[`useAsyncReducer`,`useStateMachine`]},createStrictContext:{since:`0.1.0`,when:"A context that must always have a provider, so forgetting it fails loudly in development instead of giving `undefined`.",notes:["It returns `[Provider, useValue]`, fully typed."],related:[`createSelectableContext`]},createSelectableContext:{since:`0.1.0`,when:`A context with a lot of state, where each consumer should render only when the part it uses changes.`,notes:[`Give the provider a new value instead of mutating the old one.`,"A consumer still renders when its parent does: wrap it in `memo`, or pass it as `children`."],related:[`createStrictContext`,`useGlobalState`]}};function Bo({group:e}){let t=[...go(e).filter(e=>e.startsWith(`**`)),...vo(e)];return t.length?(0,j.jsxs)(`section`,{className:`note`,children:[(0,j.jsxs)(`h2`,{children:[e,` hooks`]}),t.map(e=>(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:e})},e))]}):null}function Vo({name:e}){let{since:t,when:n,notes:r,related:i}=zo[e];return(0,j.jsxs)(`section`,{className:`guidance`,"aria-labelledby":`guidance`,children:[(0,j.jsx)(`h2`,{id:`guidance`,children:`When to use it`}),(0,j.jsxs)(`p`,{className:`since`,children:[`Added in `,(0,j.jsx)(Ia,{to:`changelog`,children:t})]}),(0,j.jsx)(`p`,{children:(0,j.jsx)(R,{text:n})}),(0,j.jsx)(`h3`,{children:`Good to know`}),(0,j.jsx)(`ul`,{children:r.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsx)(R,{text:e})},e))}),(0,j.jsx)(`h3`,{children:`See also`}),(0,j.jsx)(`p`,{className:`related`,children:i.map(e=>(0,j.jsx)(Ia,{to:e,children:e},e))})]})}function Ho({name:e,group:t}){let[n,r]=(0,f.useState)(0),{Demo:i}=$i[e],a=P.indexOf(e),o=P[(a+P.length-1)%P.length],s=P[(a+1)%P.length];return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsx)(`div`,{className:`category`,children:t}),(0,j.jsxs)(`h1`,{tabIndex:-1,children:[e,(0,j.jsx)(`span`,{children:`()`})]}),(0,j.jsx)(ur,{value:()=>r(e=>e+1),children:(0,j.jsx)(i,{},n)}),(0,j.jsx)(Bo,{group:t}),(0,j.jsx)(Vo,{name:e}),(0,j.jsx)(Ro,{name:e}),(0,j.jsxs)(`nav`,{className:`pager`,"aria-label":`Previous and next hook`,children:[(0,j.jsxs)(Ia,{to:o,children:[(0,j.jsx)(cr,{id:`arrow`}),o]}),(0,j.jsxs)(Ia,{to:s,children:[s,(0,j.jsx)(cr,{id:`arrow`})]})]})]})}function Uo({current:e,route:t,open:n,asideRef:r,onClose:i}){let[a,o]=(0,f.useState)(``),[s,c]=Ie();qt(`/`,()=>s?.focus(),{preventDefault:!0,ignoreInputs:!0}),(0,f.useEffect)(()=>{document.querySelector(`#hooks [aria-current]`)?.scrollIntoView({block:`nearest`})},[t,n]);let l=P.filter(e=>e.toLowerCase().includes(a.trim().toLowerCase()));return(0,j.jsxs)(`aside`,{id:`hooks`,ref:r,className:n?`open`:void 0,children:[(0,j.jsx)(`button`,{className:`close-menu`,onClick:i,children:`Close menu`}),(0,j.jsx)(`input`,{ref:c,type:`search`,"aria-label":`Find a hook or component`,placeholder:`Find a hook or component`,value:a,onChange:e=>o(e.target.value)}),!a.trim()&&(0,j.jsxs)(`nav`,{"aria-label":`Guides`,className:`guides`,children:[(0,j.jsx)(`h2`,{children:`Guides`}),ua.map(e=>(0,j.jsx)(Ia,{to:e,"aria-current":e===t?`page`:void 0,children:fa[e].title},e))]}),(0,j.jsx)(`nav`,{"aria-label":`Components and data hooks`,className:`parts`,children:la.map(e=>{let n=L.filter(t=>I[t].group===e&&t.toLowerCase().includes(a.trim().toLowerCase()));return n.length?(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h2`,{children:e}),n.map(e=>(0,j.jsx)(Ia,{to:e,"aria-current":e===t?`page`:void 0,children:e},e))]},e):null})}),(0,j.jsxs)(`nav`,{"aria-label":`Hooks`,children:[Qi.map(t=>{let n=l.filter(e=>$i[e].group===t);return n.length?(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h2`,{children:t}),n.map(t=>(0,j.jsx)(Ia,{to:t,"aria-current":t===e?`page`:void 0,children:t},t))]},t):null}),!l.length&&!L.some(e=>e.toLowerCase().includes(a.trim().toLowerCase()))&&(0,j.jsx)(`p`,{children:`No hook or component matches.`})]})]})}function B({route:e}){let t=Na(e),n=Fe(),r=ta(t)?t:void 0,i=ve(),a=(0,f.useRef)(null),o=(0,f.useRef)(!0);(0,f.useEffect)(()=>{Ta(t),n.setFalse(),o.current?o.current=!1:(i(Ca(t).title.split(` | `)[0]),a.current?.querySelector(`h1`)?.focus({preventScroll:!0}))},[t]);let s=fn(`(max-width: 860px)`)&&n.value,c=jt(s),l=Vt(s);return Ln(s),kt(s),(0,f.useEffect)(Fa,[]),Le(`hashchange`,Fa),qt(`esc`,n.setFalse),Le(`keydown`,e=>{if(!(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)&&!e.target.closest(`[aria-modal="true"]`)){if(e.target.closest(`input,textarea,select,[contenteditable=true],pre`))e.key===`Escape`&&e.target.blur();else if(r&&(e.key===`ArrowRight`||e.key===`ArrowLeft`)){e.preventDefault();let t=e.key===`ArrowRight`?1:-1;Pa(P[(P.indexOf(r)+t+P.length)%P.length])}}}),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`a`,{className:`skip`,href:`#main`,onClick:e=>{e.preventDefault(),a.current?.querySelector(`h1`)?.focus()},children:`Skip to content`}),(0,j.jsxs)(`header`,{children:[(0,j.jsxs)(`button`,{className:`menu-button`,"aria-expanded":n.value,"aria-controls":`hooks`,onClick:n.toggle,children:[(0,j.jsx)(cr,{id:`menu`}),(0,j.jsx)(`span`,{className:`sr`,children:`Hooks`})]}),(0,j.jsxs)(Ia,{className:`brand`,to:``,"aria-label":`Hooklink ${ao} home`,children:[(0,j.jsx)(cr,{id:`link`}),(0,j.jsxs)(`span`,{children:[`Hooklink `,(0,j.jsx)(`sup`,{children:ao})]})]}),(0,j.jsx)(lr,{label:`npm i ${ha}`,value:`npm i ${ha}`}),(0,j.jsx)(`a`,{className:`link`,href:ga,children:`GitHub`}),(0,j.jsx)(`a`,{className:`link`,href:_a,children:`npm`})]}),(0,j.jsxs)(`div`,{className:`layout`,children:[(0,j.jsx)(Uo,{current:r,route:t,open:n.value,asideRef:e=>{c(e),l(e)},onClose:n.setFalse}),(0,j.jsx)(`main`,{id:`main`,ref:a,children:r?(0,j.jsx)(Ho,{name:r,group:$i[r].group},r):ca(t)?(0,j.jsx)(Ja,{name:t},t):da(t)?(0,j.jsx)(no,{name:t},t):t===`404`?(0,j.jsx)(Mo,{}):(0,j.jsx)(jo,{})})]})]})}var V=`G-EE2PC1GP6M`,Wo=[new URL(pa).hostname];function Go(){if(!Wo.includes(location.hostname))return;let{doNotTrack:e,globalPrivacyControl:t}=navigator;if(e===`1`||t)return;window.dataLayer||=[];function n(...e){window.dataLayer.push(arguments)}n(`js`,new Date),n(`config`,V,{allow_google_signals:!1,allow_ad_personalization_signals:!1});let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${V}`,document.head.append(r)}var Ko=document.getElementById(`root`);Ko.hasChildNodes()?(0,u.hydrateRoot)(Ko,(0,j.jsx)(B,{})):(0,u.createRoot)(Ko).render((0,j.jsx)(B,{})),Go();export{o as _,w as a,xe as c,gt as d,pn as f,Zn as g,mn as h,rr as i,T as l,dn as m,cr as n,d as o,Ut as p,or as r,ve as s,lr as t,_t as u,n as v};