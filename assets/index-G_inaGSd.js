var e=Object.defineProperty,t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var r=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&se(ee,t.startTime-e)}}}var te=!1,x=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function se(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,se(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=t(((e,t)=>{t.exports=r()})),a=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),o=t(((e,t)=>{t.exports=a()})),s=t((e=>{var t=o();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=i.p;try{if(u.T=null,i.p=2,e)return e()}finally{u.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),c=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=t((e=>{var t=i(),n=o(),r=c();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(a(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return f(i),e;if(o===r)return f(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=o;break}if(c===r){s=!0,r=i,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=i;break}if(c===r){s=!0,r=o,n=i;break}c=c.sibling}if(!s)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function ne(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:(e=Se&&e[Se]||e[`@@iterator`],typeof e==`function`?e:null)}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case he:return t=e.displayName||null,t===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Oe=[],ke=-1;function Ae(e){return{current:e}}function je(e){0>ke||(e.current=Oe[ke],Oe[ke]=null,ke--)}function E(e,t){ke++,Oe[ke]=e.current,e.current=t}var Me=Ae(null),Ne=Ae(null),Pe=Ae(null),Fe=Ae(null);function Ie(e,t){switch(E(Pe,t),E(Ne,e),E(Me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}je(Me),E(Me,e)}function Le(){je(Me),je(Ne),je(Pe)}function Re(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,E(Fe,e)),t=Me.current;var n=dp(t,e.type);t!==n&&(E(Ne,e),E(Me,n))}function ze(e){Ne.current===e&&(je(Me),je(Ne)),Fe.current===e&&(je(Fe),sh._currentValue=De)}var Be,Ve;function He(e){if(Be===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Be=t&&t[1]||``,Ve=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Be+e+Ve}var Ue=!1;function We(e,t){if(!e||Ue)return``;Ue=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ue=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?He(n):``}function Ge(e,t){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He(`Lazy`);case 13:return e.child!==t&&t!==null?He(`Suspense Fallback`):He(`Suspense`);case 19:return He(`SuspenseList`);case 0:case 15:return We(e.type,!1);case 11:return We(e.type.render,!1);case 1:return We(e.type,!0);case 31:return He(`Activity`);case 30:return He(`ViewTransition`);default:return``}}function Ke(e){try{var t=``,n=null;do t+=Ge(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var qe=Object.prototype.hasOwnProperty,Je=t.unstable_scheduleCallback,Ye=t.unstable_cancelCallback,Xe=t.unstable_shouldYield,Ze=t.unstable_requestPaint,Qe=t.unstable_now,$e=t.unstable_getCurrentPriorityLevel,et=t.unstable_ImmediatePriority,tt=t.unstable_UserBlockingPriority,nt=t.unstable_NormalPriority,rt=t.unstable_LowPriority,it=t.unstable_IdlePriority,at=t.log,ot=t.unstable_setDisableYieldValue,st=null,ct=null;function lt(e){if(typeof at==`function`&&ot(e),ct&&typeof ct.setStrictMode==`function`)try{ct.setStrictMode(st,e)}catch{}}var ut=Math.clz32?Math.clz32:pt,dt=Math.log,ft=Math.LN2;function pt(e){return e>>>=0,e===0?32:31-(dt(e)/ft|0)|0}var mt=256,ht=262144,gt=4194304;function _t(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function vt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=_t(n))):i=_t(o):i=_t(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=_t(n))):i=_t(o)):i=_t(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function yt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ut(n),i=1<<r;t|=e[r],n&=~i}return t}function xt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function St(){var e=gt;return gt<<=1,!(gt&62914560)&&(gt=4194304),e}function Ct(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ut(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Et(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Et(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ut(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ut(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ot(e,t){var n=t&-t;return n=n&42?1:kt(n),(n&(e.suspendedLanes|t))===0?n:0}function kt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function At(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function jt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Mt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Nt=Math.random().toString(36).slice(2),Pt=`__reactFiber$`+Nt,Ft=`__reactProps$`+Nt,It=`__reactContainer$`+Nt,Lt=`__reactEvents$`+Nt,Rt=`__reactListeners$`+Nt,zt=`__reactHandles$`+Nt,Bt=`__reactResources$`+Nt,Vt=`__reactMarker$`+Nt,Ht=`__reactLoad$`+Nt;function Ut(e){delete e[Pt],delete e[Ft],delete e[Rt],delete e[zt]}function Wt(e){var t;if(t=e[Pt])return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Pt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Gt(e){if(e=e[Pt]||e[It]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Kt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function qt(e){var t=e[Bt];return t||=e[Bt]={hoistableStyles:new Map,hoistableScripts:new Map}}function D(e){e[Vt]=!0}function Jt(e){e[Ht]=void 0}var Yt=new Set,Xt={};function Zt(e,t){Qt(e,t),Qt(e+`Capture`,t)}function Qt(e,t){for(Xt[e]=t,e=0;e<t.length;e++)Yt.add(t[e])}var $t=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),en={},tn={};function nn(e){return qe.call(tn,e)?!0:qe.call(en,e)?!1:$t.test(e)?tn[e]=!0:(en[e]=!0,!1)}var O=!1;function rn(){var e=O;return O=!1,e}function an(e,t,n){if(nn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function on(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function sn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function cn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ln(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function un(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dn(e){if(!e._valueTracker){var t=ln(e)?`checked`:`value`;e._valueTracker=un(e,t,``+e[t])}}function fn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ln(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var pn=/[\n"\\]/g;function mn(e){return e.replace(pn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function hn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+cn(t)):e.value!==``+cn(t)&&(e.value=``+cn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):_n(e,cn(n)):o===`number`&&e.value==t?_n(e,cn(e.value)):_n(e,cn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+cn(s):e.removeAttribute(`name`)}function gn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){dn(e);return}n=n==null?``:``+cn(n),t=t==null?n:``+cn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),dn(e)}function _n(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function vn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+cn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yn(e,t,n){t!=null&&(t=``+cn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+cn(n)}function bn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(Ee(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n??=``,t=n}n=cn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),dn(e)}function xn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function k(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,O=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(Cn(e,i,r),O=!0)}else for(var o in t)t.hasOwnProperty(o)&&Cn(e,o,t[o])}function wn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Tn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),En=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dn(e){return En.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function On(){}var kn=null;function An(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jn=null,Mn=null;function Nn(e){var t=Gt(e);if(t&&(e=t.stateNode)){var n=e[Ft]||null;switch(e=t.stateNode,t.type){case`input`:if(hn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+mn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Ft]||null;if(!i)throw Error(a(90));hn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&fn(r)}break;case`textarea`:yn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}}}var Pn=!1;function Fn(e,t,n){if(Pn)return e(t,n);Pn=!0;try{return e(t)}finally{if(Pn=!1,(jn!==null||Mn!==null)&&(zd(),jn&&(t=jn,e=Mn,Mn=jn=null,Nn(t),e)))for(t=0;t<e.length;t++)Nn(e[t])}}function A(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ft]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jn=Kn(qn),Yn=C({},qn,{view:0,detail:0}),Xn=Kn(Yn),Zn,Qn,$n,er=C({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==$n&&($n&&e.type===`mousemove`?(Zn=e.screenX-$n.screenX,Qn=e.screenY-$n.screenY):Qn=Zn=0,$n=e),Zn)},movementY:function(e){return`movementY`in e?e.movementY:Qn}}),tr=Kn(er),nr=Kn(C({},er,{dataTransfer:0})),rr=Kn(C({},Yn,{relatedTarget:0})),ir=Kn(C({},qn,{animationName:0,elapsedTime:0,pseudoElement:0})),ar=Kn(C({},qn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),or=Kn(C({},qn,{data:0})),sr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},cr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},lr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ur(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lr[e])?!!t[e]:!1}function dr(){return ur}var fr=Kn(C({},Yn,{key:function(e){if(e.key){var t=sr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?cr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dr,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),pr=Kn(C({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mr=Kn(C({},qn,{submitter:0})),hr=Kn(C({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dr})),gr=Kn(C({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0})),_r=Kn(C({},er,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vr=Kn(C({},qn,{newState:0,oldState:0,source:0})),yr=[9,13,27,32],br=In&&`CompositionEvent`in window,xr=null;In&&`documentMode`in document&&(xr=document.documentMode);var Sr=In&&`TextEvent`in window&&!xr,Cr=In&&(!br||xr&&8<xr&&11>=xr),wr=` `,Tr=!1;function Er(e,t){switch(e){case`keyup`:return yr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Dr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Or=!1;function kr(e,t){switch(e){case`compositionend`:return Dr(t);case`keypress`:return t.which===32?(Tr=!0,wr):null;case`textInput`:return e=t.data,e===wr&&Tr?null:e;default:return null}}function Ar(e,t){if(Or)return e===`compositionend`||!br&&Er(e,t)?(e=Hn(),Vn=Bn=zn=null,Or=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Cr&&t.locale!==`ko`?null:t.data;default:return null}}var jr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!jr[e.type]:t===`textarea`}function Nr(e,t,n,r){jn?Mn?Mn.push(r):Mn=[r]:jn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Pr=null,Fr=null;function Ir(e){Vf(e,0)}function Lr(e){if(fn(Kt(e)))return e}function Rr(e,t){if(e===`change`)return t}var zr=!1;if(In){var Br;if(In){var Vr=`oninput`in document;if(!Vr){var Hr=document.createElement(`div`);Hr.setAttribute(`oninput`,`return;`),Vr=typeof Hr.oninput==`function`}Br=Vr}else Br=!1;zr=Br&&(!document.documentMode||9<document.documentMode)}function Ur(){Pr&&(Pr.detachEvent(`onpropertychange`,Wr),Fr=Pr=null)}function Wr(e){if(e.propertyName===`value`&&Lr(Fr)){var t=[];Nr(t,Fr,e,An(e)),Fn(Ir,t)}}function Gr(e,t,n){e===`focusin`?(Ur(),Pr=t,Fr=n,Pr.attachEvent(`onpropertychange`,Wr)):e===`focusout`&&Ur()}function Kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Lr(Fr)}function qr(e,t){if(e===`click`)return Lr(t)}function Jr(e,t){if(e===`input`||e===`change`)return Lr(t)}function Yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Xr=typeof Object.is==`function`?Object.is:Yr;function Zr(e,t){if(Xr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!qe.call(t,i)||!Xr(e[i],t[i]))return!1}return!0}function Qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function $r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ei(e,t){var n=$r(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$r(n)}}function ti(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ti(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ni(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Qr(e.document)}return t}function ri(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var j=In&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Qr(r)||(r=ii,`selectionStart`in r&&ri(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Zr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new Jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};In&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Zt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ut(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,i,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=Bi(31,n,t,i),e.elementType=_e,e.lanes=o,e;case se:return Gi(n.children,i,o,t);case ce:s=8,i|=24;break;case le:return e=Bi(12,n,t,i|2),e.elementType=le,e.lanes=o,e;case pe:return e=Bi(13,n,t,i),e.elementType=pe,e.lanes=o,e;case me:return e=Bi(19,n,t,i),e.elementType=me,e.lanes=o,e;case ve:case be:return e=i|32,e=Bi(30,n,t,e),e.elementType=be,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:s=10;break e;case ue:s=9;break e;case fe:s=11;break e;case he:s=14;break e;case ge:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:Ke(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:Ke(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-ut(r)-1;r&=~(1<<i),n+=1;var a=32-ut(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-ut(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,M=null,N=!1,fa=null,pa=!1,ma=Error(a(519));function ha(e){throw xa(Xi(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Pt]=e,t[Ft]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),gn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),bn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=On),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:da=da.return}}function va(e){if(e!==da)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=da?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=da=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=Ae(null),Ca=null,wa=null;function Ta(e,t,n){E(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,je(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(a(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Da(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function ka(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if(s=s.memoizedProps,s!==null){var c=i.type;Xr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===Fe.current){if(s=i.alternate,s===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Xr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(a(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=w.S;w.S=function(e,t){if(gd=Qe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=Ae(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?E(Za,Za.current):E(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(a(460)),no=Error(a(474)),ro=Error(a(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(On,On),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(On,On);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(a(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(a(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ie?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===se?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ge&&so(a)===t.type)?(t=i(t,n.props),ho(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=Wi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case oe:return t=Ji(t,e.mode,n),t.return=e,t;case ge:return t=so(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===de)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case ge:return n=so(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===de)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=so(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===de)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&oa(i,h),l}function g(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),N&&oa(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&oa(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),N&&oa(i,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===se&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===se){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),ho(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&so(l)===r.type){n(e,r.sibling),c=i(r,o.props),ho(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===se?(c=Gi(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case oe:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case ge:return o=so(o),_(e,r,o,c)}if(Ee(o))return h(e,r,o,c);if(Ce(o)){if(l=Ce(o),typeof l!=`function`)throw Error(a(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===de)return _(e,r,Na(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=Ae(null),No=Ae(0);function Po(e,t){e=od,E(No,e),E(Mo,t),od=e|t.baseLanes}function Fo(){E(No,od),E(Mo,Mo.current)}function Io(){od=No.current,je(Mo),je(No)}var Lo=Ae(null),Ro=null;function zo(e){var t=e.alternate;E(Wo,Wo.current&1),E(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){E(Wo,Wo.current),E(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(E(Wo,Wo.current),E(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){E(Wo,Wo.current),E(Lo,Lo.current)}function Uo(e){je(Lo),Ro===e&&(Ro=null),je(Wo)}var Wo=Ae(0);function Go(e,t){E(Lo,Lo.current),E(Wo,t)}function Ko(e){je(Wo),je(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(a(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){w.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(a(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var i=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=i)throw Error(a(301));if(i+=1,L=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=xc,o=t(n,r)}while(Xo);return o}function os(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(a(467)):Error(a(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return Ma(e)}throw Error(a(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Xr(o,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);Xr(o,t.memoizedState)||(B=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=F,i=z(),o=N;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!Xr((I||i).memoizedState,n);if(s&&(i.memoizedState=n,B=!0),i=i.queue,Ws(Ss.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(a(349));o||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xr(e,n)}catch{return!0}}function ws(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){lt(!0);try{n()}finally{lt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,i){if(hc(e))throw Error(a(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break e}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Xr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Xr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,mc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(a(476));nc(e,ac(e).queue,t,De,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:De},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Xr(s,o))return Ni(e,t,i,0),G===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(a(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){lt(!0);try{n(t)}finally{lt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,i=us();if(N){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),G===null)throw Error(a(349));q&127||bs(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=aa,r=ia;n=(r&~(1<<32-ut(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Zr(n,r)||!Zr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){Oi(e)}function Oc(e){console.error(e)}function kc(e){Oi(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,i,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(a(435,n.tag))}return mf(e,r,i),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(a(423),{cause:r}),xa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Xi(r,n),i=Mc(e.stateNode,r,i),Eo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ma&&(e=Error(a(422),{cause:r}),xa(Xi(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=Xi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Nc(i),Pc(i,e,n,r),Eo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(a(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&ca(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Zr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Zr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(B||ka(e,t,n,!1),i=(n&e.childLanes)!==0,B||i){if(Mo.current===null){if(r=G,r!==null&&(s=Ot(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),Ic;Kd()}t=Gc(e,t,n)}else e=o.treeContext,M=lm(s.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),o=i.fallback,s=t.mode,i=rl({mode:`visible`,children:i.children},s),o=Gi(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,vo(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,xa({value:i,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=Ot(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,Fi(e,i),Pd(r,e,i),Ic;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,M=lm(o.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=nl(t,i.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ea:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Ie(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Re(t);break;case 4:Ie(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===fe){t.tag=11,t=Rc(null,t,e,r,n);break e}if(i===he){t.tag=14,t=zc(null,t,e,r,n);break e}if(i===de){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=Te(e)||e,Error(a(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Ec(r,t.pendingProps),Xc(e,t,r,i,n);case 3:e:{if(Ie(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,P,r),r!==o.cache&&Oa(t,[P],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==i){i=Xi(Error(a(424)),t),xa(i),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=lm(e.firstChild),da=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ya(),r===i){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,Pe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Re(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,Pe.current),da=t,pa=!0,i=M,Sp(t.type)?(um=i,M=lm(r.firstChild)):M=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((i=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?i=!1:(t.stateNode=r,da=t,M=lm(r.firstChild),pa=!1,i=!0)),i||ha(t)),Re(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(i,o)?r=null:s!==null&&pp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=rs(e,t,os,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,da=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Ie(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ja(t),i=Ma(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(i=Qa(),i===null&&(i=G,o=Ra(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},xo(t),Ta(t,P,i)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,Ta(t,P,r),r!==i.cache&&Oa(t,[P],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:St(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Le(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(ze(t),n=Pe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}e=Me.current,va(t)?ga(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(ze(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Me.current,va(t))ga(t,o);else{var s=lp(Pe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[Pt]=t,o[Ft]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=Pe.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=da,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Pt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[Pt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(557));e[Pt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(a(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(a(317));i[Pt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Le(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),o=r.rendering,o===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Qe()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=qo(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!N)return V(t),null}else 2*Qe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Qe(),e.sibling=null,o=Wo.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,o):(n=o,E(Lo,t),E(Wo,n),Ro===null&&(Ro=t)),N&&oa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&je(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(a(156,t.tag))}function Sl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Le(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ze(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(a(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Le(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&je(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;default:return null}}function Cl(e,t){switch(la(t),t.tag){case 3:Ea(P),Le();break;case 26:case 27:case 5:ze(t);break;case 4:Le();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&je(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ft]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=On)),Al(e,r),O=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),O=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Pt]=e,t[Ft]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ni(e),ri(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Ec(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Di(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,O=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ut(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(ct&&typeof ct.onCommitFiberUnmount==`function`)try{ct.onCommitFiberUnmount(st,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(a(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(a(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Vt]||r[Pt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Pt]=e,D(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[Pt]=e,D(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{xn(t,``),O=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,O=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(O=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),O=!1;break;case 4:i=cu,cu=su,r=rn(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,O&&pu&&(mu=!0),O=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Qe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=rn(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Di(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&O&&(e.flags|=4),pu=o,O=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(Nl(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(xn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:w.T===null?jt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=ht;ht<<=1,!(ht&3932160)&&(ht=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),wt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||yt(e,t),i=r?Yd(e,t):qd(e,t,!0),o=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))i=qd(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,i=4;break e}o=pd,pd=i,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=hd+300-Qe(),10<i)){if(Rd(r,t,ud,!rd),vt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Qe():(a&4194048)===a?gd-Qe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Xr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=bt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ut(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Et(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Hi(e.current,null),q=t,J=0,nd=null,rd=!1,id=yt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=bt(e,t),Mi(),n}function Hd(e,t){F=null,w.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Xi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=w.H;return w.H=vc,e===null?vc:e}function Gd(){var e=w.A;return w.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,Mi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Qe()+500,Vd(e,t)):id=yt(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ao(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break e;default:throw Error(a(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,w.H=r,w.A=i,W=n,K===null?(G=null,q=0,Mi(),Y):0}function Xd(){for(;K!==null&&!Xe();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===da&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Ui(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Xi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Xi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,Tt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(nt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,T.p=i,w.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ni(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ti(s.ownerDocument.documentElement,s)){if(c!==null&&ri(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ei(s,h),v=ei(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,T.p=i,w.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ze();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),At(r),n=n.stateNode,ct&&typeof ct.onCommitFiberRoot==`function`)try{ct.onCommitFiberRoot(st,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=At(Sd),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(a(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),ct&&typeof ct.onPostCommitFiberRoot==`function`)try{ct.onPostCommitFiberRoot(st,o)}catch{}return!0}finally{T.p=i,w.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(wt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Xi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),wt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Qe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=St()),e=Fi(e,t),e!==null&&(wt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Je(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ut(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=vt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||yt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Qe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ut(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=xt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=vt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ye(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||yt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ye(r),At(n)){case 2:case 8:n=tt;break;case 32:n=nt;break;case 268435456:n=it;break;default:n=nt}return r=jf.bind(null,e),n=Je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ye(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=vt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Qe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Je(et,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=mt,mt<<=1,!(mt&261888)&&(mt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Dn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ft]||null).action),o=r.submitter;o&&(t=(t=o[Ft]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Qt(`onMouseEnter`,[`mouseout`,`mouseover`]),Qt(`onMouseLeave`,[`mouseout`,`mouseover`]),Qt(`onPointerEnter`,[`pointerout`,`pointerover`]),Qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Lt];n===void 0&&(n=t[Lt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Yt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Wt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Fn(function(){var r=a,i=An(n),o=[];e:{var s=xi.get(e);if(s!==void 0){var c=Jn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:c=fr;break;case`focusin`:u=`focus`,c=rr;break;case`focusout`:u=`blur`,c=rr;break;case`beforeblur`:case`afterblur`:c=rr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=tr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=nr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=hr;break;case mi:case hi:case gi:c=ir;break;case bi:c=gr;break;case`scroll`:case`scrollend`:c=Xn;break;case`wheel`:c=_r;break;case`copy`:case`cut`:case`paste`:c=ar;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=pr;break;case`submit`:c=mr;break;case`toggle`:case`beforetoggle`:c=vr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=A(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==kn&&(u=n.relatedTarget||n.fromElement)&&(Wt(u)||u[It]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Wt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=tr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=pr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Kt(s),h=c==null?u:Kt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Wt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?re(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Kt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Rr;else if(Mr(s)){if(zr)_=Jr;else{_=Kr;var v=Gr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&wn(r.elementType)&&(_=Rr):_=qr;if(_&&=_(e,r)){Nr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Kt(r):window,e){case`focusin`:(Mr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(o,n,i);break;case`selectionchange`:if(j)break;case`keydown`:case`keyup`:ci(o,n,i)}var y;if(br)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Or?Er(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Cr&&n.locale!==`ko`&&(Or||b!==`onCompositionStart`?b===`onCompositionEnd`&&Or&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Or=!0)),v=Jf(r,b),0<v.length&&(b=new or(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Dr(n),y!==null&&(b.data=y)))),(y=Sr?kr(e,n):Ar(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new or(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=A(e,n),i!=null&&r.unshift(qf(e,i,a)),i=A(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=A(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=A(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&xn(e,``+r);else return;break;case`className`:on(e,`class`,r);break;case`tabIndex`:on(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:on(e,n,r);break;case`style`:k(e,r,o);return;case`data`:if(t!==`object`){on(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=On);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Dn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),an(e,`popover`,r);break;case`xlinkActuate`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:an(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Tn.get(n)||n,an(e,n,r);else return}O=!0}function tp(e,t,n,r,i,o){switch(n){case`style`:k(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)xn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=On);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Xt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[Ft]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}O=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):an(e,n,r)}return}O=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}gn(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&vn(e,!!r,n,!0):vn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}bn(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(wn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(O=!0),o=m;break;case`name`:m!==f&&(O=!0),i=m;break;case`checked`:m!==f&&(O=!0),u=m;break;case`defaultChecked`:m!==f&&(O=!0),d=m;break;case`value`:m!==f&&(O=!0),s=m;break;case`defaultValue`:m!==f&&(O=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}hn(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(O=!0),p=o;break;case`defaultValue`:o!==l&&(O=!0),c=o;break;case`multiple`:o!==l&&(O=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?vn(e,!!n,n?[]:``,!1):vn(e,!!n,t,!0)):vn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(O=!0),p=i;break;case`defaultValue`:i!==o&&(O=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}yn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(O=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(wn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Pt]=r,n[Ft]=t,np(n,e,t),D(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Vt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Wt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ut(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Vt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(a(452));return e;case`head`:if(e=t.head,!e)throw Error(a(453));return e;case`body`:if(e=t.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===On&&(e.onclick=null),Ut(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ut(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Gt(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=mn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),D(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+mn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+mn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+mn(n.imageSizes)+`"]`)):i+=`[href="`+mn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Ht]=!0,o.onload=o.onerror=function(){Jt(o)}),D(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+mn(r)+`"][href="`+mn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),D(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=qt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);D(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=qt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),D(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=qt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),D(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Pe.current)?bm(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=qt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=qt(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=qt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Pm(e){return`href="`+mn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ht]){r.loading=1;return}}else t=e.createElement(`link`),t[Ht]=!0,t.onload=t.onerror=Jt.bind(null,t),np(t,`link`,n),D(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+mn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+mn(n.href)+`"]`);if(r)return t.instance=r,D(r),r;var i=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),D(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var o=e.querySelector(Fm(i));if(o)return t.state.loading|=4,t.instance=o,D(o),o;r=Im(n),(i=vm.get(i))&&Hm(r,i),o=(e.ownerDocument||e).createElement(`link`),D(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(i=e.querySelector(zm(o)))?(t.instance=i,D(i),i):(r=n,(i=vm.get(o))&&(r=C({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),D(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Vt]||a[Pt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,D(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),D(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:de,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ct(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.hiddenUpdates=Ct(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?e=Ri:Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=kt(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Gt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=_t(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ut(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Qe()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=An(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Wt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch($e()){case et:return 2;case tt:return 8;case nt:case rt:return 32;case it:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Gt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Wt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);kn=r,n.target.dispatchEvent(r),kn=null}else return t=Gt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Gt(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ft]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ft]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[It]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=jt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(a(527,Kh,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{st=Jh.inject(qh),ct=Jh}catch{}}e.createRoot=function(e,t){if(!s(e))throw Error(a(299));var n=!1,r=``,i=Dc,o=Oc,c=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,o,c,Uh),e[It]=t.current,Wf(e),new Wh(t)},e.hydrateRoot=function(e,t,n){if(!s(e))throw Error(a(299));var r=!1,i=``,o=Dc,c=Oc,l=kc,u=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=lh(e,1,!0,t,n??null,r,i,u,o,c,l,Uh),t.context=uh(null),n=t.current,r=jd(),r=kt(r),i=Co(r),i.callback=null,wo(n,i,r),n=r,t.current.lanes=n,wt(t,n),Ef(t),e[It]=t.current,Wf(e),new Gh(t)}})),u=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=l()}))(),d=n({createReducerHook:()=>ne,createSelectableContext:()=>ce,createStrictContext:()=>C,inspector:()=>te,useAnnouncer:()=>be,useArray:()=>xe,useAsync:()=>Ce,useAsyncReducer:()=>Ee,useBoolean:()=>w,useClickOutside:()=>Oe,useClipboard:()=>ke,useCookie:()=>Fe,useDebounce:()=>Ie,useDerivedState:()=>We,useElement:()=>T,useElementSize:()=>Ge,useEventCallback:()=>ye,useEventListener:()=>De,useFocusTrap:()=>it,useFocusVisible:()=>at,useGlobalState:()=>ot,useIdle:()=>ct,useInert:()=>mt,useIntersectionObserver:()=>ht,useInterval:()=>gt,useKeyStroke:()=>bt,useLocalStorage:()=>Rt,useMediaQuery:()=>zt,useObjectState:()=>Bt,useOnlineStatus:()=>Ht,usePageVisibility:()=>Wt,usePersistedState:()=>Gt,usePrevious:()=>Kt,useReducedMotion:()=>qt,useResettableState:()=>D,useRestoreFocus:()=>nt,useRovingTabIndex:()=>$t,useScroll:()=>nn,useScrollLock:()=>sn,useSessionStorage:()=>cn,useStateMachine:()=>un,useStateRef:()=>Te,useThrottle:()=>dn,useTimeout:()=>fn,useURLState:()=>vn,useWindowSize:()=>Sn}),f=o();function p(){let e=new Set;return{subscribe(t){return e.add(t),()=>{e.delete(t)}},emit(){e.forEach(e=>e())}}}var m=new Map,h=p(),g=!1,_=0,v=()=>++_;function y(e,t,n){let r=Object.getOwnPropertyDescriptor(e,t);if(r)return`value`in r?b(r.value,n):`[accessor]`;let i=Object.getPrototypeOf(e);return i&&y(i,t,n)}function b(e,t){if(typeof e==`function`)return`[function]`;if(typeof e!=`object`||!e)return e;if(typeof window<`u`&&e===window)return`[window]`;if(typeof Node<`u`&&e instanceof Node)return`[${e.nodeName}]`;if(`$$typeof`in e)return`[React element]`;if(e instanceof Date)return new Date(e);let n=t.get(e);if(n!==void 0)return n;if(e instanceof Error){let n={};return t.set(e,n),n.name=y(e,`name`,t),n.message=y(e,`message`,t),n}if(e instanceof Map){let n=new Map;return t.set(e,n),Map.prototype.forEach.call(e,(e,r)=>{n.set(b(r,t),b(e,t))}),n}if(e instanceof Set){let n=new Set;return t.set(e,n),Set.prototype.forEach.call(e,e=>{n.add(b(e,t))}),n}let r=Array.isArray(e)?Array(e.length):{};t.set(e,r);for(let n of Object.keys(e)){let i=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(r,n,{value:i&&`value`in i?b(i.value,t):`[accessor]`,enumerable:!0,writable:!0,configurable:!0})}return r}function ee(e){try{return b(e,new Map)}catch{return`[unreadable]`}}var te={enable(){g=!0},disable(){g=!1,m.clear(),h.emit()},entries:()=>[...m.values()].map(e=>({...e,value:ee(e.value)})),subscribe:e=>h.subscribe(e)};function x(e,t,n){let[r]=(0,f.useState)(v);(0,f.useEffect)(()=>{if(!g)return;let i=m.get(r);i&&Object.is(i.value,t)&&i.label===n||(m.set(r,{id:r,hook:e,label:n,value:t}),h.emit())}),(0,f.useEffect)(()=>()=>{m.delete(r)&&h.emit()},[r])}function ne(e,t){return function(n=e,r){let[i,a]=(0,f.useState)(n),[o]=(0,f.useState)(()=>Object.fromEntries(Object.entries(t).map(([e,t])=>[e,(...e)=>a(n=>t(n,...e))])));return x(`createReducerHook`,i,r?.label),[i,o]}}var S=e=>Error(`No provider found for the "${e}" context. Wrap this component in its provider.`),re=Symbol(`missing provider`);function C(e){let t=(0,f.createContext)(re);t.displayName=e;function n({value:n,children:r}){return x(`createStrictContext`,n,e),(0,f.createElement)(t.Provider,{value:n},r)}function r(){let n=(0,f.useContext)(t);if(n===re)throw S(e);return n}return[n,r]}var ie=typeof window>`u`?f.useEffect:f.useLayoutEffect;function ae(e,t,n){let r;return()=>{let i=e();if(r&&Object.is(r.value,i))return r.result;let a=t(i),o=r&&n(r.result,a)?r.result:a;return r={value:i,result:o},o}}function oe(e,t,n,r=Object.is,i=t){let a=(0,f.useMemo)(()=>ae(t,n,r),[t,n,r]),o=(0,f.useMemo)(()=>ae(i,n,r),[i,n,r]);return(0,f.useSyncExternalStore)(e,a,o)}function se(e){let t={committed:e,latest:e,rendering:!1,read:()=>t.rendering?t.latest:t.committed,...p()};return t}function ce(e){let t=(0,f.createContext)(null);t.displayName=e;function n({value:n,children:r}){let[i]=(0,f.useState)(()=>se(n));return i.latest=n,i.rendering=!0,queueMicrotask(()=>{i.rendering=!1}),(0,f.useSyncExternalStore)(i.subscribe,i.read,i.read),(0,f.useInsertionEffect)(()=>{i.committed=n},[i,n]),ie(()=>i.emit(),[i,n]),x(`createSelectableContext`,n,e),(0,f.createElement)(t.Provider,{value:i},r)}function r(n,r){let i=(0,f.useContext)(t);if(!i)throw S(e);return oe(i.subscribe,i.read,n,r)}return[n,r]}var le=`[data-hooklink-keep]`,ue=`data-hooklink-live`,de=`[${ue}]`,fe=5e3,pe=8,me=new Map;function he(e){let t=document.createElement(`div`);t.setAttribute(ue,``),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`});let n=e=>{let n=t.appendChild(document.createElement(`div`));return n.setAttribute(`role`,e),n.setAttribute(`aria-atomic`,`false`),n};return e.append(t),{element:t,regions:{polite:n(`status`),assertive:n(`alert`)},users:0}}function ge(e){let t=me.get(e);if(t&&!t.element.isConnected){let{users:n}=t;t={...he(e),users:n},me.set(e,t)}return t||(t=he(e),me.set(e,t)),t}function _e(e){return ge(e).users++,()=>{let t=me.get(e);t&&--t.users<=0&&(t.element.remove(),me.delete(e))}}function ve(e,t,n){let r=ge(e).regions[n],i=r.appendChild(document.createElement(`div`));for(i.textContent=t,setTimeout(()=>i.remove(),fe);r.childElementCount>pe;)r.firstElementChild?.remove()}function ye(e){let t=(0,f.useRef)(e);return(0,f.useInsertionEffect)(()=>{t.current=e},[e]),(0,f.useCallback)((...e)=>t.current(...e),[])}function be({container:e}={}){let t=(0,f.useRef)(`live`),n=(0,f.useRef)([]);return ie(()=>{t.current=`live`;let r=e??document.body,i=_e(r),a=n.current;for(let[e,t]of a.splice(0))ve(r,e,t);return()=>{t.current=`closing`,i(),queueMicrotask(()=>{t.current===`closing`&&(t.current=`gone`,a.length=0)})}},[e]),ye((r,i=`polite`)=>{typeof document<`u`&&t.current!==`gone`&&(t.current===`closing`?n.current.push([r,i]):ve(e??document.body,r,i))})}function xe(e=[],t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n),a=(0,f.useCallback)((...e)=>{i(t=>[...t,...e])},[]),o=(0,f.useCallback)((e,t)=>{i(n=>n.map((n,r)=>r===e?t:n))},[]),s=(0,f.useCallback)(e=>{i(t=>t.filter((t,n)=>n!==e))},[]),c=(0,f.useCallback)(()=>i([]),[]),l=(0,f.useCallback)(()=>i(n),[n]);return x(`useArray`,r,t?.label),{items:r,setItems:i,push:a,updateAt:o,removeAt:s,clear:c,reset:l}}var Se=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]));function Ce(e,t=[],n){let[r,i]=(0,f.useState)({deps:t,generation:0,attempt:0});Se(r.deps,t)||i({deps:t,generation:r.generation+1,attempt:0});let[a,o]=(0,f.useState)(),s=ye(e);(0,f.useEffect)(()=>{let e=new AbortController,t=t=>{e.signal.aborted||o({run:r,...t})};return new Promise(t=>t(s(e.signal))).then(e=>t({data:e}),e=>t({error:e})),()=>e.abort()},[r,s]);let c=(0,f.useCallback)(()=>i(e=>({...e,attempt:e.attempt+1})),[]),l=a?.run===r,u=a?.run.generation===r.generation?a.data:void 0,d=l?a.error:void 0,p=(0,f.useMemo)(()=>({data:u,error:d,loading:!l}),[u,d,l]);return x(`useAsync`,p,n?.label),{...p,reload:c}}function we(e){let[t,n]=(0,f.useState)(e),r=(0,f.useRef)(t);return[t,(0,f.useCallback)(e=>{let t=typeof e==`function`?e(r.current):e;r.current=t,n(()=>t)},[]),r]}function Te(e,t){let n=we(e);return x(`useStateRef`,n[0],t?.label),n}function Ee(e,t,n){let[r,i,a]=we(t),[o,s]=(0,f.useState)(0),c=ye(e),l=(0,f.useCallback)(()=>a.current,[a]),u=(0,f.useCallback)(function e(t){if(typeof t!=`function`){i(e=>c(e,t));return}let n=t;return s(e=>e+1),new Promise(t=>t(n(e,l))).finally(()=>s(e=>e-1))},[i,c,l]);return x(`useAsyncReducer`,r,n?.label),[r,u,o>0]}function w(e=!1,t){let[n,r]=(0,f.useState)(e),i=(0,f.useCallback)(()=>r(!0),[]),a=(0,f.useCallback)(()=>r(!1),[]),o=(0,f.useCallback)(()=>r(e=>!e),[]);return x(`useBoolean`,n,t?.label),{value:n,setValue:r,setTrue:i,setFalse:a,toggle:o}}function T(){let[e,t]=(0,f.useState)(null);return[e,t]}function De(e,t,n,r={}){let i=ye(t),{capture:a,passive:o,once:s,signal:c}=r;(0,f.useEffect)(()=>{let t=n===void 0?window:n;if(!t)return;let r={capture:a,passive:o,once:s,signal:c};return t.addEventListener(e,i,r),()=>t.removeEventListener(e,i,r)},[e,n,i,a,o,s,c])}function Oe(e){let[t,n]=T();return De(`pointerdown`,n=>{t&&!n.composedPath().includes(t)&&e(n)},t?document:null,{capture:!0}),n}function ke(e=2e3){let[t,n]=(0,f.useState)(),r=(0,f.useRef)(0),i=(0,f.useCallback)(async e=>{let t=++r.current,i=e=>{t===r.current&&n(e)};try{return await navigator.clipboard.writeText(e),i({copied:!0}),!0}catch(e){return i({copied:!1,error:e}),!1}},[]);return(0,f.useEffect)(()=>{if(!t?.copied)return;let r=setTimeout(()=>n(void 0),e);return()=>clearTimeout(r)},[t,e]),{copy:i,copied:t?.copied??!1,error:t?.error}}var Ae=p();function je(e){let t;try{t=document.cookie}catch{return}let n=`${e}=`,r=t.split(`; `).find(e=>e.startsWith(n));if(r===void 0)return;let i=r.slice(n.length);try{return decodeURIComponent(i)}catch{return i}}function E(e,t){throw Error(`useCookie: the ${e} ${JSON.stringify(t)} is not allowed`)}function Me(e,t,n=``){[...t].some(e=>e===`;`||e===n||e<` `||e===``)&&E(e,t)}function Ne(e){let t=Number.isFinite(e)?Math.floor(e):NaN;return Number.isSafeInteger(t)||E(`maxAge`,String(e)),t}function Pe(e,t,n){let{maxAge:r,path:i=`/`,domain:a,sameSite:o=`Lax`,secure:s}=n;Me(`name`,e,`=`),Me(`path`,i),Me(`domain`,a??``),Me(`sameSite`,o);let c=[`${e}=${encodeURIComponent(t)}`,`Path=${i}`,`SameSite=${o}`];r!==void 0&&c.push(`Max-Age=${Ne(r)}`),a&&c.push(`Domain=${a}`),(s||o===`None`)&&c.push(`Secure`);try{document.cookie=c.join(`; `)}catch{}Ae.emit()}function Fe(e,t){let n=(0,f.useSyncExternalStore)(Ae.subscribe,()=>je(e),()=>t),r=(0,f.useCallback)((t,n={})=>Pe(e,t,n),[e]),i=(0,f.useCallback)((t={})=>Pe(e,``,{...t,maxAge:0}),[e]);return x(`useCookie`,n,e),[n,r,i]}function Ie(e,t){let[n,r]=(0,f.useState)(()=>e);return(0,f.useEffect)(()=>{let n=setTimeout(()=>r(()=>e),t);return()=>clearTimeout(n)},[e,t]),n}var Le=e=>typeof e==`function`?e():e;function Re(e,t){let[n,r]=(0,f.useState)(()=>({key:t,value:Le(e)}));if(n.key===t)return n.value;let i={key:t,value:Le(e)};return r(i),i.value}var ze=new Map,Be=p();function Ve(e,t){return ze.has(e)?ze.get(e):t}function He(e,t,n){let r=Ve(e,t),i=typeof n==`function`?n(r):n;ze.set(e,i),Be.emit()}function Ue(e,t){let n=Re(t,e);return ie(()=>{ze.has(e)||(ze.set(e,n),Be.emit())},[e,n]),n}function We(e,t,n,r){let i=Ue(e,t),a=(0,f.useCallback)(()=>Ve(e,i),[e,i]),o=(0,f.useCallback)(()=>i,[i]),s=oe(Be.subscribe,a,n,r,o),c=(0,f.useCallback)(t=>He(e,i,t),[e,i]);return x(`useDerivedState`,s,e),[s,c]}function Ge(){let[e,t]=T(),[n,r]=(0,f.useState)();(0,f.useEffect)(()=>{if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(t=>{let n=t[t.length-1];if(!n)return;let i=n.borderBoxSize?.[0],a=/^(vertical|sideways)/.test(getComputedStyle(e).writingMode),o=a?`blockSize`:`inlineSize`,s=a?`inlineSize`:`blockSize`,c=i?i[o]:n.contentRect.width,l=i?i[s]:n.contentRect.height;r(t=>t?.element===e&&t.width===c&&t.height===l?t:{element:e,width:c,height:l})});return t.observe(e,{box:`border-box`}),()=>t.disconnect()},[e]);let i=n&&n.element===e?n:void 0;return{ref:t,width:i?.width??0,height:i?.height??0}}var Ke=`a[href],button,input,select,textarea,summary,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"]),[tabindex]`;function qe(e,t){if([`hidden`,`collapse`].includes(getComputedStyle(e).visibility))return!0;for(let n=e;n;n=n.parentElement){if(n.hasAttribute(`hidden`)||n.hasAttribute(`inert`)||getComputedStyle(n).display===`none`)return!0;if(n===t)break}return!1}function Je(e,t){if(!e.name)return!0;let n=t.filter(t=>t instanceof HTMLInputElement&&t.type===`radio`&&t.name===e.name&&t.form===e.form);return e===(n.find(e=>e.checked)??n[0])}function Ye(e){let t=[...e.querySelectorAll(Ke)].filter(t=>!t.matches(`:disabled`)&&!(t instanceof HTMLInputElement&&t.type===`hidden`)&&!(Number.parseInt(t.getAttribute(`tabindex`)??``,10)<0)&&!qe(t,e));return t.filter(e=>!(e instanceof HTMLInputElement&&e.type===`radio`)||Je(e,t))}var Xe,Ze=0,Qe=[`pointerdown`,`click`,`keydown`];function $e(e){let t=e.target instanceof Element?e.target.closest(Ke):null;Xe=t??void 0,setTimeout(()=>{Xe===t&&(Xe=void 0)})}function et(){if(Ze++===0)for(let e of Qe)document.addEventListener(e,$e,!0);return()=>{if(--Ze===0)for(let e of Qe)document.removeEventListener(e,$e,!0)}}function tt(){let{activeElement:e}=document,t=e instanceof HTMLElement&&e!==document.body?e:null;return Xe?.isConnected?Xe:t}function nt(e=!0,t={}){let n=(0,f.useRef)(null),r=(0,f.useRef)(0),i=ye(()=>t);(0,f.useEffect)(et,[]),(0,f.useInsertionEffect)(()=>{e&&(n.current=tt())},[e]),(0,f.useEffect)(()=>{if(!e)return;let t=++r.current;return()=>{queueMicrotask(()=>{if(r.current!==t)return;let{returnTo:e,preventScroll:a,keepMovedFocus:o}=i(),s=e??n.current;if(n.current=null,!s?.isConnected)return;let{activeElement:c}=document,l=c instanceof HTMLElement&&c!==document.body&&c.getClientRects().length>0;o&&l||s.focus({preventScroll:a})})}},[e,i])}var rt=[];function it(e=!0,{initialFocus:t=`first`,restoreFocus:n=!0,returnTo:r,keep:i}={}){let[a,o]=T(),s=ye(()=>({initialFocus:t,keep:i}));return nt(e&&n,{returnTo:r}),(0,f.useEffect)(()=>{if(!e||!a)return;rt.push(a);let t=()=>rt[rt.length-1]===a,n=e=>{if(!(e instanceof Node))return!1;if(a.contains(e))return!0;let{keep:t}=s(),n=t?`${le},${t}`:le;return(e instanceof Element?e:e.parentElement)?.closest(n)!=null},r=!a.hasAttribute(`tabindex`);r&&a.setAttribute(`tabindex`,`-1`);let i=0,o=!1,c=()=>{let e=Ye(a);o=!1,(e[Math.min(i,e.length-1)]??a).focus()},l=e=>{if(t()){if(!n(e.target))return c();o=!0,i=Math.max(0,Ye(a).indexOf(e.target))}},u=e=>{if(e.key!==`Tab`||!t())return;let r=Ye(a),i=r[0],o=r[r.length-1],s=document.activeElement;if(!i||!o)e.preventDefault(),a.focus();else if(!a.contains(s)){if(n(s)&&s!==document.body)return;e.preventDefault(),(e.shiftKey?o:i).focus()}else if(e.shiftKey&&(s===i||s===a))e.preventDefault(),o.focus();else if(!e.shiftKey&&s===o)e.preventDefault(),i.focus();else if(s instanceof HTMLInputElement&&s.type===`radio`&&!s.name){let t=r.indexOf(s),n=t<0?void 0:r[t+(e.shiftKey?-1:1)];n&&(e.preventDefault(),n.focus())}},d=!1,f=new MutationObserver(()=>{d||(d=!0,queueMicrotask(()=>{d=!1;let e=document.activeElement,n=!e||e===document.body||a.contains(e)&&(e.matches(`:disabled`)||e.closest(`[hidden],[inert]`)!==null);t()&&o&&n&&c()}))});if(f.observe(a,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`disabled`,`hidden`,`inert`]}),document.addEventListener(`keydown`,u,!0),document.addEventListener(`focusin`,l),a.contains(document.activeElement))o=!0,i=Math.max(0,Ye(a).indexOf(document.activeElement));else{let{initialFocus:e}=s();e===`first`?(Ye(a)[0]??a).focus():e===`container`&&a.focus()}return()=>{document.removeEventListener(`keydown`,u,!0),document.removeEventListener(`focusin`,l),f.disconnect(),rt.splice(rt.lastIndexOf(a),1),r&&a.removeAttribute(`tabindex`)}},[e,a,s]),o}function at(){let[e,t]=T(),[n,r]=(0,f.useState)(!1),i=ye(()=>{try{r(e?.matches(`:focus-visible`)??!1)}catch{r(!0)}});return De(`focus`,i,e),De(`keydown`,i,e),De(`blur`,()=>r(!1),e),(0,f.useEffect)(()=>(e&&e.ownerDocument.activeElement===e&&i(),()=>r(!1)),[e,i]),{ref:t,focusVisible:n}}function ot(e,t){let n=Ue(e,t),r=(0,f.useSyncExternalStore)(Be.subscribe,()=>Ve(e,n),()=>n),i=(0,f.useCallback)(t=>He(e,n,t),[e,n]);return x(`useGlobalState`,r,e),[r,i]}var st=[`pointerdown`,`pointermove`,`keydown`,`wheel`,`touchstart`];function ct(e=6e4){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let t=setTimeout(()=>n(!0),e),r=()=>{n(!1),clearTimeout(t),t=setTimeout(()=>n(!0),e)};for(let e of st)window.addEventListener(e,r,{passive:!0});return()=>{clearTimeout(t);for(let e of st)window.removeEventListener(e,r)}},[e]),t}var lt=[],ut=new Set,dt,ft=[`SCRIPT`,`STYLE`,`LINK`,`TEMPLATE`,`NOSCRIPT`];function pt(){let e=lt[lt.length-1],t=new Set,n=[],r=[le,de,e?.keep].filter(Boolean).join(`,`);for(let i=e?.container??null;i&&i!==document.body;){let e=i.parentElement;if(!e)break;n.push(e);for(let n of e.children)n!==i&&!ft.includes(n.tagName)&&!n.matches(r)&&t.add(n);i=e}for(let e of ut)t.has(e)||(e.removeAttribute(`inert`),ut.delete(e));for(let e of t)ut.has(e)||e.hasAttribute(`inert`)||(e.setAttribute(`inert`,``),ut.add(e));if(dt?.disconnect(),e?.observe){dt??=new MutationObserver(pt);for(let e of n)dt.observe(e,{childList:!0})}}function mt(e=!0,{keep:t=``,observe:n=!0}={}){let[r,i]=T(),a=(0,f.useRef)(null),o=ye(()=>({keep:t,observe:n}));return ie(()=>{if(!e||!r)return;let t={container:r,keep:o().keep??``,observe:o().observe??!0};return a.current=t,lt.push(t),pt(),()=>{a.current=null,lt.splice(lt.indexOf(t),1),pt()}},[e,r,o]),ie(()=>{let e=a.current;!e||e.keep===t&&e.observe===n||(e.keep=t,e.observe=n,pt())},[t,n]),i}function ht(e={}){let[t,n]=T(),[r,i]=(0,f.useState)(),{root:a,rootMargin:o,threshold:s=0}=e,c=[s].flat().join();(0,f.useEffect)(()=>{if(!t||typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>i(e[e.length-1]),{root:a,rootMargin:o,threshold:c.split(`,`).map(Number)});return e.observe(t),()=>e.disconnect()},[t,a,o,c]);let l=r&&r.target===t?r:void 0;return{ref:n,isIntersecting:l?.isIntersecting??!1,entry:l}}function gt(e,t){let n=ye(e);(0,f.useEffect)(()=>{if(t===null)return;let e=setInterval(n,t);return()=>clearInterval(e)},[t,n])}var _t={esc:`escape`,space:` `};function vt(e,t){let n=t.toLowerCase().split(`+`),r=n.pop()??``;r===``&&(r=`+`,n.pop()),r=_t[r]??r;let i=n.includes(`mod`),a=n.includes(`ctrl`),o=n.includes(`meta`)||n.includes(`cmd`),s=n.includes(`alt`),c=n.includes(`shift`);if(i){if(!e.ctrlKey&&!e.metaKey)return!1}else if(e.ctrlKey!==a||e.metaKey!==o)return!1;if(e.altKey!==s)return!1;let l=r.length===1&&!/[a-z ]/.test(r);if(e.shiftKey!==c&&(!l||c))return!1;if(e.key.toLowerCase()===r)return!0;let u=e.code.toLowerCase();return s&&(u===`key${r}`||u===`digit${r}`)}function yt(e){return e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName))}function bt(e,t,{target:n,preventDefault:r=!1,ignoreInputs:i=!1}={}){De(`keydown`,n=>{let a=n;a.isComposing||i&&yt(a.composedPath()[0]??null)||(typeof e==`string`?[e]:e).some(e=>vt(a,e))&&(r&&a.preventDefault(),t(a))},n)}var xt=()=>window.localStorage,St=()=>window.sessionStorage,Ct=p(),wt=new WeakMap,Tt=e=>typeof e==`function`?e():e,Et=new WeakMap;function Dt(e){return typeof e==`function`?e:Et.get(e)??Ot(e)??e}function Ot(e){for(let t of[xt,St]){try{if(t()!==e)continue}catch{continue}Et.set(e,t);let n=wt.get(e);return n&&(wt.delete(e),wt.set(t,new Map([...n,...wt.get(t)??[]]))),t}}function kt(e){let t=Ct.subscribe(e);return window.addEventListener(`storage`,e),()=>{t(),window.removeEventListener(`storage`,e)}}function At(e,t){try{return Tt(e).getItem(t)}catch{return}}function jt(e,t){let n=At(e,t),r=wt.get(Dt(e)),i=r?.get(t);return i?n===void 0||(i.stored===void 0&&(i.stored=n),i.stored===n)?i.raw:(r?.delete(t),n):n??null}function Mt(e,t,n){let r=Dt(e);wt.get(r)?.delete(t);try{n===void 0?Tt(e).removeItem(t):Tt(e).setItem(t,n)}catch{let i=wt.get(r)??new Map;wt.set(r,i.set(t,{raw:n??null,stored:At(e,t)}))}Ct.emit()}function Nt(e,t){if(e===null)return t;try{return JSON.parse(e)}catch{return t}}var Pt=()=>null;function Ft(e,t,n){return(0,f.useMemo)(()=>Le(n),[e,t])}var It={};function Lt(e,t,n){let r=Ft(e,t,n),i=(0,f.useSyncExternalStore)(kt,()=>jt(e,t),Pt),a=(0,f.useMemo)(()=>Nt(i,It),[i]);return[a===It?r:a,(0,f.useCallback)(n=>{let i=typeof n==`function`?n(Nt(jt(e,t),r)):n;Mt(e,t,JSON.stringify(i))},[e,t,r]),(0,f.useCallback)(()=>Mt(e,t,void 0),[e,t])]}function Rt(e,t){let n=Lt(xt,e,t);return x(`useLocalStorage`,n[0],e),n}function zt(e,t=!1){let n=(0,f.useCallback)(t=>{let n=window.matchMedia(e);return n.addEventListener(`change`,t),()=>n.removeEventListener(`change`,t)},[e]);return(0,f.useSyncExternalStore)(n,()=>window.matchMedia(e).matches,()=>t)}function Bt(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n),a=(0,f.useCallback)(e=>{i(t=>({...t,...typeof e==`function`?e(t):e}))},[]),o=(0,f.useCallback)(()=>i(()=>n),[n]);return x(`useObjectState`,r,t?.label),[r,a,o]}function Vt(e){return window.addEventListener(`online`,e),window.addEventListener(`offline`,e),()=>{window.removeEventListener(`online`,e),window.removeEventListener(`offline`,e)}}function Ht(e=!0){return(0,f.useSyncExternalStore)(Vt,()=>navigator.onLine,()=>e)}function Ut(e){return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)}function Wt(e=!0){return(0,f.useSyncExternalStore)(Ut,()=>document.visibilityState===`visible`,()=>e)}function Gt(e,t,n={}){let r=Lt(n.storage??xt,e,t);return x(`usePersistedState`,r[0],e),r}function Kt(e){let[t,n]=(0,f.useState)(()=>({value:e}));return Object.is(t.value,e)?t.previous:(n({value:e,previous:t.value}),t.value)}function qt(e=!0){return zt(`(prefers-reduced-motion: reduce)`,e)}function D(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(()=>n),a=(0,f.useCallback)(()=>i(()=>n),[n]);return x(`useResettableState`,r,t?.label),[r,i,a]}var Jt=`[data-roving-container]`,Yt=`[data-roving-item]`,Xt=`textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type=button],[type=submit],[type=reset],[type=image],[type=checkbox],[type=file],[type=color])`,Zt=e=>[...e.querySelectorAll(Yt)].filter(t=>t.closest(Jt)===e),Qt=e=>Number(e.getAttribute(`data-roving-item`));function $t({orientation:e=`horizontal`,loop:t=!0,initialIndex:n=0,skipDisabled:r=!1}={}){let[i,a]=(0,f.useState)(n),[o,s]=T(),c=e=>!e.matches(`:disabled`)&&!qe(e)&&!(r&&e.getAttribute(`aria-disabled`)===`true`),l=ye(()=>{if(!o)return;let e=Zt(o),t=e.find(e=>Qt(e)===i);if(t&&c(t))return;let n=e.filter(c),r=n.find(e=>Qt(e)>i)??n[n.length-1];r&&a(Qt(r))});(0,f.useEffect)(()=>{if(!o)return;let e=new MutationObserver(l);e.observe(o,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`disabled`,`aria-disabled`,`hidden`,`inert`,`style`,`class`,`data-roving-item`]});for(let t=o.parentElement;t;t=t.parentElement)e.observe(t,{attributes:!0,attributeFilter:[`hidden`,`inert`,`disabled`,`style`,`class`]});return window.addEventListener(`resize`,l),()=>{e.disconnect(),window.removeEventListener(`resize`,l)}},[o,l]),(0,f.useEffect)(l,[l,o,i,r]);let u=ye(n=>{let r=n.target,i=r.closest(Yt);if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!i||i.closest(Jt)!==n.currentTarget||r.closest(Xt))return;let{key:a}=n,o=e!==`vertical`,s=e!==`horizontal`,l=o&&getComputedStyle(n.currentTarget).direction===`rtl`,u=a===`ArrowRight`&&o&&(l?-1:1)||a===`ArrowLeft`&&o&&(l?1:-1)||a===`ArrowDown`&&s&&1||a===`ArrowUp`&&s&&-1||0;if(!u&&a!==`Home`&&a!==`End`)return;n.preventDefault();let d=Zt(n.currentTarget),f=d.indexOf(i),p=[...d].reverse();(a===`Home`?d:a===`End`?p:u>0?[...d.slice(f+1),...t?d:[]]:[...d.slice(0,f).reverse(),...t?p:[]]).find(c)?.focus()});return{activeIndex:i,setActiveIndex:a,getContainerProps:()=>({ref:s,onKeyDown:u,"data-roving-container":``}),getItemProps:e=>({tabIndex:e===i?0:-1,"data-roving-item":e,onFocus:()=>a(e)})}}function en(e){return e===void 0?`${window.scrollX},${window.scrollY}`:e?`${e.scrollLeft},${e.scrollTop}`:`0,0`}var tn=()=>`0,0`;function nn(e,t=100){let n=(0,f.useCallback)(n=>{let r=e===void 0?window:e;if(!r)return()=>{};let i,a=()=>{i??=setTimeout(()=>{i=void 0,n()},t)};return r.addEventListener(`scroll`,a,{passive:!0}),()=>{r.removeEventListener(`scroll`,a),clearTimeout(i)}},[e,t]),r=(0,f.useSyncExternalStore)(n,()=>en(e),tn);return(0,f.useMemo)(()=>{let[e=0,t=0]=r.split(`,`).map(Number);return{x:e,y:t}},[r])}var O=0,rn;function an(){if(O++>0)return;let e=document.documentElement,{body:t}=document,n=window.innerWidth-e.clientWidth,r=e.clientLeft>0?`Left`:`Right`,i=getComputedStyle(e).getPropertyValue(`scrollbar-gutter`),a=n>0&&!i.startsWith(`stable`),o=`padding${r}`;rn={root:e.style.overflow,body:t.style.overflow,padding:t.style[o],side:r},a&&(t.style[o]=`${(parseFloat(getComputedStyle(t)[o])||0)+n}px`),e.style.overflow=`hidden`,t.style.overflow=`hidden`}function on(){--O>0||!rn||(document.documentElement.style.overflow=rn.root,document.body.style.overflow=rn.body,document.body.style[`padding${rn.side}`]=rn.padding,rn=void 0)}function sn(e=!0){ie(()=>{if(e)return an(),on},[e])}function cn(e,t){let n=Lt(St,e,t);return x(`useSessionStorage`,n[0],e),n}var ln=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function un(e,t){let[n]=(0,f.useState)(e),[r,i]=(0,f.useState)(n.initial),a=(0,f.useCallback)(e=>{i(t=>{let r=n.states[t];return ln(r,e)?r[e]??t:t})},[n]),o=(0,f.useCallback)(e=>ln(n.states[r],e),[n,r]),s=(0,f.useCallback)(()=>i(()=>n.initial),[n]);return x(`useStateMachine`,r,t?.label),{state:r,send:a,can:o,reset:s}}function dn(e,t){let[n,r]=(0,f.useState)(()=>e),i=(0,f.useRef)({value:e,at:-1/0});return(0,f.useEffect)(()=>{if(Object.is(i.current.value,e))return;let n=Math.max(0,i.current.at+t-Date.now()),a=setTimeout(()=>{i.current={value:e,at:Date.now()},r(()=>e)},n);return()=>clearTimeout(a)},[e,t]),n}function fn(e,t){let n=ye(e);(0,f.useEffect)(()=>{if(t===null)return;let e=setTimeout(n,t);return()=>clearTimeout(e)},[t,n])}var pn=p();function mn(e){let t=pn.subscribe(e);return window.addEventListener(`popstate`,e),()=>{t(),window.removeEventListener(`popstate`,e)}}var hn=e=>new URLSearchParams(window.location.search).get(e);function gn(e,t,n){let r=new URL(window.location.href);t===null?r.searchParams.delete(e):r.searchParams.set(e,t),window.history[n?`pushState`:`replaceState`](window.history.state,``,r),pn.emit()}var _n=()=>null;function vn(e,t=``,n={}){let r=(0,f.useSyncExternalStore)(mn,()=>hn(e),_n)??t,{push:i=!1}=n,a=(0,f.useCallback)(n=>{gn(e,typeof n==`function`?n(hn(e)??t):n,i)},[e,t,i]),o=(0,f.useCallback)(()=>gn(e,null,i),[e,i]);return x(`useURLState`,r,e),[r,a,o]}function yn(e){return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)}var bn=()=>`${window.innerWidth},${window.innerHeight}`,xn=()=>`0,0`;function Sn(){let e=(0,f.useSyncExternalStore)(yn,bn,xn);return(0,f.useMemo)(()=>{let[t=0,n=0]=e.split(`,`).map(Number);return{width:t,height:n}},[e])}var Cn=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=t(((e,t)=>{t.exports=Cn()}))(),wn=/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|'[^'\n]*'|\b(?:import|from|const|return|function|export|default|declare|true|false|interface|type|readonly|extends|async|await)\b|\b(?:use|create)[A-Z]\w*)/g;function Tn(e){return e.startsWith(`'`)?`str`:e.startsWith(`/`)?`comment`:/^(use|create)[A-Z]/.test(e)?`fn`:`keyword`}function En({code:e}){return(0,k.jsx)(`pre`,{tabIndex:0,children:(0,k.jsx)(`code`,{children:e.split(wn).map((e,t)=>t%2?(0,k.jsx)(`span`,{className:Tn(e),children:e},t):e)})})}var Dn={menu:`M4 6h16M4 12h16M4 18h16`,link:`M9 15l6-6 M10 6l2-2a5.66 5.66 0 0 1 8 8l-3 3 M14 18l-2 2a5.66 5.66 0 0 1-8-8l3-3`,arrow:`M4 12h16m-7-7 7 7-7 7`,code:`m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16`,reset:`M4 5v6h6M4 11a8 8 0 1 1 2 7`,copy:`M9 9h11v12H9zM15 6V3H4v12h2`,check:`m4 12 5 5L20 6`};function On({id:e}){return(0,k.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,k.jsx)(`path`,{d:Dn[e]})})}function kn({value:e,label:t}){let[n,r]=(0,f.useState)(``);return fn(()=>r(``),n?1800:null),(0,k.jsxs)(`button`,{className:`copy`,title:`Copy to clipboard`,onClick:async()=>{try{await navigator.clipboard.writeText(e),r(`Copied`)}catch{window.prompt(`Copy this text`,e)}},children:[n||t,(0,k.jsx)(On,{id:n?`check`:`copy`})]})}var[An,jn]=C(`Restart`),Mn=[`Component`,`memo`,`useCallback`,`useEffect`,`useId`,`useRef`,`useState`,`ReactNode`],Nn=[`StorageProvider`];function Pn(e,t){let n={};for(let t of e)for(let[,e,r]of t.matchAll(/\/\/ #region (.+)\n([\s\S]*?)\n\/\/ #endregion/g))for(let t of e.split(` `))(n[t]??=[]).push(r.trim());let r={};for(let[e,i]of Object.entries(n)){let n=i.join(`

`).replace(/<Card [^\n]*>/g,`<>`).replace(/<\/Card>/g,`</>`).replace(/^function (\w+Demo)\(/m,`export default function $1(`),a=e=>e.filter(e=>RegExp(`\\b${e}\\b`).test(n)),o=a(Mn).map(e=>e===`ReactNode`?`type ReactNode`:e);r[e]=`${[...o.length?[`import { ${o.join(`, `)} } from 'react';`]:[],`import { ${[...a(t),...a(Nn).map(e=>`type ${e}`)].join(`, `)} } from '@koiwu/react-hooklink';`].join(`
`)}\n\n${n}\n`}return r}var Fn=Pn([`import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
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
  const settled = useDebounce(text, 500);

  return (
    <Card name="useDebounce" hint="Updates half a second after you stop typing.">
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
`],Object.keys(d));function A({name:e,hint:t,children:n}){let[r,i]=(0,f.useState)(!1),a=jn();return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{className:`hint`,children:t}),(0,k.jsxs)(`article`,{"data-demo":e,children:[(0,k.jsxs)(`div`,{className:`toolbar`,children:[(0,k.jsxs)(`button`,{"aria-pressed":!r,onClick:()=>i(!1),children:[(0,k.jsx)(`i`,{}),`Live demo`]}),(0,k.jsxs)(`button`,{"aria-pressed":r,onClick:()=>i(!0),children:[(0,k.jsx)(On,{id:`code`}),`Code`]}),r?(0,k.jsx)(kn,{label:`Copy`,value:Fn[e]}):(0,k.jsx)(`button`,{className:`reset`,title:`Remount demo`,"aria-label":`Restart demo`,onClick:a,children:(0,k.jsx)(On,{id:`reset`})})]}),(0,k.jsx)(`div`,{className:`stage`,hidden:r,children:(0,k.jsx)(`div`,{className:`demo`,children:n})}),r&&(0,k.jsx)(En,{code:Fn[e]})]})]})}function In(){let e=qt(),[t,n]=T(),r=n=>t?.scrollTo({top:n,behavior:e?`auto`:`smooth`});return(0,k.jsxs)(A,{name:`useReducedMotion`,hint:`Switch “Reduce motion” on in your system settings: this page follows at once.`,children:[(0,k.jsxs)(`p`,{children:[`Reduced motion: `,(0,k.jsx)(`b`,{children:e?`on, so it jumps`:`off, so it glides`})]}),(0,k.jsx)(`button`,{onClick:()=>r(t?.scrollHeight??0),children:`Go to the end`}),(0,k.jsx)(`button`,{onClick:()=>r(0),children:`Back to the start`}),(0,k.jsx)(`div`,{ref:n,className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:30},(e,t)=>(0,k.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function Ln(){let e=w();return sn(e.value),(0,k.jsxs)(A,{name:`useScrollLock`,hint:`Lock the page, then try to scroll it. The box still scrolls.`,children:[(0,k.jsx)(`button`,{"aria-pressed":e.value,onClick:e.toggle,children:`Lock page scrolling`}),(0,k.jsxs)(`p`,{children:[`Page scrolling is `,e.value?`locked`:`free`,`.`]}),(0,k.jsx)(`div`,{className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:20},(e,t)=>(0,k.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function Rn(){let e=w(),[t,n]=(0,f.useState)(`nothing yet`);return nt(e.value),bt(`esc`,e.setFalse),De(`focusin`,e=>{let t=e.target;n(t.getAttribute(`aria-label`)??t.textContent??t.tagName)}),(0,k.jsxs)(A,{name:`useRestoreFocus`,hint:`Open the box, then close it with Done or Escape. Focus goes back to Rename.`,children:[(0,k.jsx)(`button`,{onClick:e.setTrue,children:`Rename`}),e.value&&(0,k.jsxs)(`div`,{role:`dialog`,"aria-label":`Rename`,className:`popover`,children:[(0,k.jsx)(`input`,{"aria-label":`New name`,autoFocus:!0}),(0,k.jsx)(`button`,{onClick:e.setFalse,children:`Done`})]}),(0,k.jsxs)(`p`,{children:[`Focus is on: `,t]})]})}function zn(){let e=w(),t=(0,f.useId)();sn(e.value),bt(`esc`,e.setFalse);let n=it(e.value),r=mt(e.value),i=(0,f.useCallback)(e=>{n(e),r(e)},[n,r]);return(0,k.jsxs)(A,{name:`useFocusTrap`,hint:`Open the dialog and press Tab: focus stays inside. Escape closes it.`,children:[(0,k.jsx)(`button`,{onClick:e.setTrue,children:`Delete file`}),e.value&&(0,k.jsx)(`div`,{ref:i,className:`backdrop`,children:(0,k.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":t,className:`modal`,children:[(0,k.jsx)(`h2`,{id:t,children:`Delete this file?`}),(0,k.jsx)(`p`,{children:`This cannot be undone.`}),(0,k.jsxs)(`div`,{className:`row`,children:[(0,k.jsx)(`button`,{onClick:e.setFalse,children:`Cancel`}),(0,k.jsx)(`button`,{className:`danger`,onClick:e.setFalse,children:`Delete`})]})]})})]})}function Bn(){let e=w(),t=(0,f.useId)(),n=mt(e.value);return nt(e.value),bt(`esc`,e.setFalse),(0,k.jsxs)(A,{name:`useInert`,hint:`Open the panel. Nothing behind it can be reached with Tab, a click or a screen reader.`,children:[(0,k.jsx)(`button`,{onClick:e.setTrue,children:`Open the panel`}),e.value&&(0,k.jsx)(`div`,{ref:n,className:`backdrop`,children:(0,k.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":t,className:`modal`,children:[(0,k.jsx)(`h2`,{id:t,children:`Notifications`}),(0,k.jsx)(`p`,{children:`You have no new notifications.`}),(0,k.jsx)(`div`,{className:`row`,children:(0,k.jsx)(`button`,{autoFocus:!0,onClick:e.setFalse,children:`Close`})})]})})]})}function Vn(){let e=be(),[t,n]=(0,f.useState)(`3 results`),[r,i]=(0,f.useState)(`nothing yet`),a=n=>{e(t,n),i(`${t} (${n??`polite`})`)};return(0,k.jsxs)(A,{name:`useAnnouncer`,hint:`Turn on a screen reader (VoiceOver: Cmd + F5), type a message and send it.`,children:[(0,k.jsx)(`input`,{"aria-label":`Message`,value:t,onChange:e=>n(e.target.value)}),(0,k.jsx)(`button`,{onClick:()=>a(),children:`Announce`}),(0,k.jsx)(`button`,{onClick:()=>a(`assertive`),children:`Announce as alert`}),(0,k.jsxs)(`p`,{children:[`Sent: `,r]})]})}function Hn(){let[e,t]=(0,f.useState)(!1),{getContainerProps:n,getItemProps:r,activeIndex:i}=$t({skipDisabled:e}),[a,o]=(0,f.useState)(`nothing yet`);return(0,k.jsxs)(A,{name:`useRovingTabIndex`,hint:`Tab into the toolbar once, then use the arrow keys, Home and End.`,children:[(0,k.jsxs)(`div`,{role:`toolbar`,"aria-label":`Text formatting`,className:`row`,...n(),children:[(0,k.jsx)(`button`,{...r(0),onClick:()=>o(`Bold`),children:`Bold`}),(0,k.jsx)(`button`,{...r(1),onClick:()=>o(`Italic`),children:`Italic`}),(0,k.jsx)(`button`,{...r(2),"aria-disabled":`true`,children:`Underline`}),(0,k.jsx)(`button`,{...r(3),disabled:!0,children:`Strike`}),(0,k.jsx)(`button`,{...r(4),onClick:()=>o(`Link`),children:`Link`})]}),(0,k.jsxs)(`label`,{children:[(0,k.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` Skip Underline (aria-disabled)`]}),(0,k.jsxs)(`p`,{children:[`Tab stop: item `,i,`. Pressed: `,a,`.`]})]})}function Un(){let{ref:e,focusVisible:t}=at(),{ref:n,focusVisible:r}=at();return(0,k.jsxs)(A,{name:`useFocusVisible`,hint:`Click the button, then focus it with Tab. A text field always shows its focus.`,children:[(0,k.jsx)(`button`,{ref:e,children:t?`Save (press Enter)`:`Save`}),(0,k.jsx)(`input`,{ref:n,"aria-label":`Name`,placeholder:`Name`}),(0,k.jsxs)(`p`,{children:[`Button ring: `,t?`shown`:`hidden`,`. Field ring: `,r?`shown`:`hidden`,`.`]})]})}function Wn(e,t){return new Promise((n,r)=>{let i=setTimeout(()=>n(e),700);t?.addEventListener(`abort`,()=>{clearTimeout(i),r(new DOMException(`Aborted`,`AbortError`))})})}var Gn={1:`Ada`,2:`Grace`};function Kn(){let[e,t]=(0,f.useState)(`1`),{data:n,error:r,loading:i,reload:a}=Ce(async t=>{let n=await Wn(Gn[e],t);if(!n)throw Error(`No user ${e}`);return n},[e]);return(0,k.jsxs)(A,{name:`useAsync`,hint:`Loads again when the choice changes. User 3 does not exist.`,children:[(0,k.jsxs)(`select`,{"aria-label":`user`,value:e,onChange:e=>t(e.target.value),children:[(0,k.jsx)(`option`,{value:`1`,children:`User 1`}),(0,k.jsx)(`option`,{value:`2`,children:`User 2`}),(0,k.jsx)(`option`,{value:`3`,children:`User 3`})]}),(0,k.jsx)(`button`,{onClick:a,children:`Reload`}),i?(0,k.jsx)(`p`,{children:`Loading…`}):r?(0,k.jsxs)(`p`,{className:`error`,children:[`Error: `,r.message]}):(0,k.jsxs)(`p`,{children:[`Name: `,n]})]})}var qn=(e,t)=>({messages:[...e.messages,t.text]});function Jn(){let[e,t,n]=Ee(qn,{messages:[]});return(0,k.jsxs)(A,{name:`useAsyncReducer`,hint:`Dispatch an async action and track its pending state.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(async(e,t)=>{e({type:`received`,text:await Wn(`Message ${t().messages.length+1}`)})}),disabled:n,children:n?`Fetching…`:`Fetch message`}),(0,k.jsx)(`p`,{children:e.messages.join(`, `)||`No messages.`})]})}var Yn=ne(0,{add:(e,t)=>e+t,reset:()=>0});function Xn(){let[e,t]=Yn();return(0,k.jsxs)(A,{name:`createReducerHook`,hint:`Typed actions with no switch statement.`,children:[(0,k.jsx)(`button`,{onClick:()=>t.add(1),children:`+1`}),(0,k.jsx)(`button`,{onClick:()=>t.add(10),children:`+10`}),(0,k.jsx)(`button`,{onClick:t.reset,children:`Reset`}),(0,k.jsxs)(`p`,{children:[`Total: `,e]})]})}function Zn(){let e=w(),[t,n]=T();return(0,f.useEffect)(()=>t?.focus(),[t]),(0,k.jsx)(A,{name:`useElement`,hint:`The input is focused as soon as it appears.`,children:e.value?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`input`,{"aria-label":`rename`,ref:n}),(0,k.jsx)(`button`,{onClick:e.setFalse,children:`Done`})]}):(0,k.jsx)(`button`,{onClick:e.setTrue,children:`Rename`})})}function Qn(){let[e,t]=(0,f.useState)();(0,f.useEffect)(()=>t(window.innerWidth),[]),De(`resize`,()=>t(window.innerWidth));let[n,r]=T(),[i,a]=(0,f.useState)(`Move over the box.`);return De(`pointermove`,e=>a(`${Math.round(e.offsetX)}, ${Math.round(e.offsetY)}`),n),(0,k.jsxs)(A,{name:`useEventListener`,hint:`Listens to the window and to one element.`,children:[(0,k.jsxs)(`p`,{children:[`Window width: `,e??`…`,`px`]}),(0,k.jsx)(`div`,{ref:r,className:`pad`,children:i})]})}function $n(){let e=w(),t=Oe(e.setFalse);return(0,k.jsx)(A,{name:`useClickOutside`,hint:`Open the menu, then click anywhere else.`,children:(0,k.jsxs)(`div`,{ref:t,className:`menu`,children:[(0,k.jsx)(`button`,{onClick:e.toggle,children:`Menu`}),e.value&&(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`Profile`}),(0,k.jsx)(`li`,{children:`Settings`})]})]})})}function er(){let[e,t]=(0,f.useState)(`none yet`);return bt(`mod+k`,()=>t(`Ctrl/Cmd + K`),{preventDefault:!0}),bt(`?`,()=>t(`?`),{ignoreInputs:!0}),bt(`esc`,()=>t(`Escape`)),(0,k.jsxs)(A,{name:`useKeyStroke`,hint:`Press Ctrl/Cmd + K, ? or Escape. ? is ignored while you type.`,children:[(0,k.jsxs)(`p`,{children:[`Last shortcut: `,e]}),(0,k.jsx)(`input`,{"aria-label":`shortcut test`,placeholder:`Type ? here`})]})}function tr(){let e=nn(),[t,n]=T(),r=nn(t);return(0,k.jsxs)(A,{name:`useScroll`,hint:`Scroll inside the box to track its position.`,children:[(0,k.jsxs)(`p`,{children:[`Page: `,Math.round(e.y),`px. Box: `,Math.round(r.y),`px.`]}),(0,k.jsx)(`div`,{ref:n,className:`pad scroller`,role:`region`,"aria-label":`Scrolling box`,tabIndex:0,children:Array.from({length:20},(e,t)=>(0,k.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function nr(){let e=zt(`(min-width: 768px)`),t=zt(`(prefers-color-scheme: dark)`);return(0,k.jsxs)(A,{name:`useMediaQuery`,hint:`Resize the window or switch your system theme.`,children:[(0,k.jsxs)(`p`,{children:[`Screen: `,e?`wide`:`narrow`]}),(0,k.jsxs)(`p`,{children:[`Theme: `,t?`dark`:`light`]})]})}var[rr,ir]=C(`Name`);function ar(){return(0,k.jsxs)(`p`,{children:[`Hello, `,ir(),`.`]})}var or=class extends f.Component{state={message:``};static getDerivedStateFromError(e){return{message:e.message}}render(){let{message:e}=this.state;return e?(0,k.jsx)(`p`,{className:`error`,children:e}):this.props.children}};function sr(){let e=w();return(0,k.jsxs)(A,{name:`createStrictContext`,hint:`A missing provider gives a clear error.`,children:[(0,k.jsx)(rr,{value:`Koi`,children:(0,k.jsx)(ar,{})}),(0,k.jsx)(`button`,{onClick:e.toggle,children:e.value?`Hide`:`Try it without a provider`}),e.value&&(0,k.jsx)(or,{children:(0,k.jsx)(ar,{})})]})}var[cr,lr]=ce(`Store`);function ur(){let e=(0,f.useRef)(null),t=(0,f.useRef)(0);return(0,f.useEffect)(()=>{t.current++,e.current&&(e.current.textContent=`Renders: ${t.current}`)}),e}var dr=(0,f.memo)(function(){let e=lr(e=>e.user),t=ur();return(0,k.jsxs)(`p`,{children:[`User: `,e,` `,(0,k.jsx)(`small`,{ref:t})]})}),fr=(0,f.memo)(function(){let e=lr(e=>e.count),t=ur();return(0,k.jsxs)(`p`,{children:[`Count: `,e,` `,(0,k.jsx)(`small`,{ref:t})]})});function pr(){let[e,t]=Bt({user:`Koi`,count:0});return(0,k.jsx)(A,{name:`createSelectableContext`,hint:`Only the line whose value changed renders again.`,children:(0,k.jsxs)(cr,{value:e,children:[(0,k.jsx)(`button`,{onClick:()=>t(e=>({count:e.count+1})),children:`Count up`}),(0,k.jsx)(`button`,{onClick:()=>t(e=>({user:e.user===`Koi`?`Lofa`:`Koi`})),children:`Switch user`}),(0,k.jsx)(dr,{}),(0,k.jsx)(fr,{})]})})}function mr(){let[e,t,n]=cn(`hooklink-docs-step`,1);return(0,k.jsxs)(A,{name:`useSessionStorage`,hint:`Survives a reload, but not closing the tab.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(e=>e+1),children:`Next step`}),(0,k.jsx)(`button`,{onClick:n,children:`Start over`}),(0,k.jsxs)(`p`,{children:[`Step `,e]})]})}var hr=new Map,gr={getItem:e=>hr.get(e)??null,setItem:(e,t)=>void hr.set(e,t),removeItem:e=>void hr.delete(e)};function _r(){let[e,t,n]=Gt(`draft`,``,{storage:gr});return(0,k.jsxs)(A,{name:`usePersistedState`,hint:`Your own storage. Restart the demo: the draft is still here.`,children:[(0,k.jsx)(`input`,{"aria-label":`draft`,placeholder:`Write a draft`,value:e,onChange:e=>t(e.target.value)}),(0,k.jsx)(`button`,{onClick:n,children:`Discard`}),(0,k.jsxs)(`p`,{children:[`Saved: `,e||`(nothing)`]})]})}function vr(){let[e,t,n]=vn(`plan`,`free`),[r,i]=(0,f.useState)(``);return(0,k.jsxs)(A,{name:`useURLState`,hint:`The choice lives in the address bar, so it can be shared.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(`free`),"aria-pressed":e===`free`,children:`Free`}),(0,k.jsx)(`button`,{onClick:()=>t(`pro`),"aria-pressed":e===`pro`,children:`Pro`}),(0,k.jsx)(`button`,{onClick:n,children:`Remove`}),(0,k.jsxs)(`p`,{children:[`Plan: `,e]}),(0,k.jsx)(`button`,{onClick:()=>i(window.location.search||`(no query)`),children:`Read the address`}),(0,k.jsx)(`p`,{children:r})]})}function yr(){let{ref:e,width:t,height:n}=Ge();return(0,k.jsx)(A,{name:`useElementSize`,hint:`Drag the bottom right corner of the box.`,children:(0,k.jsxs)(`div`,{ref:e,className:`pad resizable`,children:[Math.round(t),` × `,Math.round(n)]})})}function br(){let{width:e,height:t}=Sn();return(0,k.jsxs)(A,{name:`useWindowSize`,hint:`Resize the window.`,children:[(0,k.jsxs)(`p`,{children:[`Width: `,e,`px`]}),(0,k.jsxs)(`p`,{children:[`Height: `,t,`px`]})]})}function xr(){let[e,t]=T(),{ref:n,isIntersecting:r}=ht({root:e,threshold:.6});return(0,k.jsxs)(A,{name:`useIntersectionObserver`,hint:`Scroll until the marked row is in view.`,children:[(0,k.jsxs)(`p`,{children:[`Marked row: `,r?`in view`:`out of view`]}),(0,k.jsx)(`div`,{ref:t,className:`pad scroller`,role:`region`,"aria-label":`Rows to scroll`,tabIndex:0,children:Array.from({length:16},(e,t)=>t===11?(0,k.jsx)(`div`,{ref:n,className:`marked`,children:`The marked row`},t):(0,k.jsxs)(`div`,{children:[`Row `,t+1]},t))})]})}function Sr(){let{copy:e,copied:t,error:n}=ke(),[r,i]=(0,f.useState)(`Hello from Hooklink`);return(0,k.jsxs)(A,{name:`useClipboard`,hint:`Copy the text, then paste it somewhere.`,children:[(0,k.jsx)(`input`,{"aria-label":`text to copy`,value:r,onChange:e=>i(e.target.value)}),(0,k.jsx)(`button`,{onClick:()=>e(r),children:t?`Copied`:`Copy`}),!!n&&(0,k.jsx)(`p`,{className:`error`,children:`This browser did not allow copying.`})]})}function Cr(){let e=ct(3e3);return(0,k.jsx)(A,{name:`useIdle`,hint:`Keep still for three seconds.`,children:(0,k.jsx)(`p`,{children:e?`You are idle.`:`You are active.`})})}function wr(){let e=Ht();return(0,k.jsx)(A,{name:`useOnlineStatus`,hint:`Turn your network off and on again.`,children:(0,k.jsx)(`p`,{children:e?`You are online.`:`You are offline.`})})}function Tr(){let e=Wt(),[t,n]=(0,f.useState)(0);return gt(()=>n(e=>e+1),e?1e3:null),(0,k.jsx)(A,{name:`usePageVisibility`,hint:`Switch to another tab: the count waits for you.`,children:(0,k.jsxs)(`p`,{children:[`Seconds watched: `,t]})})}function Er(){let e=w(!0);return(0,k.jsxs)(A,{name:`useBoolean`,hint:`Toggle a value between true and false.`,children:[(0,k.jsx)(`button`,{className:`switch`,role:`switch`,"aria-label":`Toggle value`,"aria-checked":e.value,onClick:e.toggle,children:(0,k.jsx)(`span`,{children:e.value?`ON`:`OFF`})}),(0,k.jsxs)(`output`,{children:[`value `,(0,k.jsx)(`span`,{children:`=`}),` `,(0,k.jsx)(`b`,{children:String(e.value)})]})]})}function Dr(){let[e,t,n]=Bt({name:`Koi`,age:30});return(0,k.jsxs)(A,{name:`useObjectState`,hint:`Change one field without spreading the rest.`,children:[(0,k.jsx)(`input`,{"aria-label":`name`,placeholder:`Name`,value:e.name,onChange:e=>t({name:e.target.value})}),(0,k.jsx)(`button`,{onClick:()=>t(e=>({age:e.age+1})),children:`Birthday`}),(0,k.jsx)(`button`,{onClick:n,children:`Reset`}),(0,k.jsx)(`p`,{children:JSON.stringify(e)})]})}function Or(){let e=xe([`apples`,`bread`]),[t,n]=(0,f.useState)(``);return(0,k.jsxs)(A,{name:`useArray`,hint:`Add, change and remove list items.`,children:[(0,k.jsxs)(`form`,{onSubmit:r=>{r.preventDefault(),t&&(e.push(t),n(``))},children:[(0,k.jsx)(`input`,{"aria-label":`new item`,placeholder:`New item`,value:t,onChange:e=>n(e.target.value)}),(0,k.jsx)(`button`,{children:`Add`})]}),(0,k.jsx)(`ul`,{children:e.items.map((t,n)=>(0,k.jsxs)(`li`,{children:[t,` `,(0,k.jsx)(`button`,{onClick:()=>e.updateAt(n,t.toUpperCase()),children:`Shout`}),(0,k.jsx)(`button`,{onClick:()=>e.removeAt(n),children:`Remove`})]},n))}),(0,k.jsx)(`button`,{onClick:e.clear,children:`Clear`}),(0,k.jsx)(`button`,{onClick:e.reset,children:`Reset`})]})}function kr(){let[e,t,n]=Te(0),[r,i]=(0,f.useState)(`Not clicked yet.`);return(0,k.jsxs)(A,{name:`useStateRef`,hint:`The ref has the new value before the next render.`,children:[(0,k.jsxs)(`button`,{onClick:()=>{t(n.current+1),i(`Ref is ${n.current}, this render still says ${e}.`)},children:[`Count: `,e]}),(0,k.jsx)(`p`,{children:r})]})}function Ar(){let[,e]=ot(`cart`,0);return(0,k.jsx)(`button`,{onClick:()=>e(e=>e+1),children:`Add to cart`})}function jr(){let[e]=ot(`cart`,0);return(0,k.jsxs)(`p`,{children:[`Items in cart: `,e]})}function Mr(){return(0,k.jsxs)(A,{name:`useGlobalState`,hint:`Two separate components share one value, with no provider.`,children:[(0,k.jsx)(Ar,{}),(0,k.jsx)(jr,{})]})}function Nr(){let[e,t,n]=Rt(`hooklink-tour-visits`,0);return(0,k.jsxs)(A,{name:`useLocalStorage`,hint:`Survives a reload. Open a second tab to see it stay in step.`,children:[(0,k.jsxs)(`button`,{onClick:()=>t(e=>e+1),children:[`Saved count: `,e]}),(0,k.jsx)(`button`,{onClick:n,children:`Forget`})]})}function Pr(){let e=`hooklink-tour-probe`;try{document.cookie=e+`=1; Path=/; Max-Age=10; SameSite=Lax`;let t=document.cookie.split(`; `).includes(e+`=1`);return document.cookie=e+`=; Path=/; Max-Age=0; SameSite=Lax`,t}catch{return!1}}var Fr,Ir=()=>Fr??=Pr(),Lr=()=>()=>{};function Rr(){let[e,t,n]=Rt(`hooklink-tour-preview`,{language:``,expires:0});return(0,k.jsxs)(A,{name:`useCookie`,hint:`Set a language preference, switch it, or clear it.`,children:[(0,k.jsx)(zr,{language:e.expires>Date.now()?e.language:void 0,choose:e=>t({language:e,expires:Date.now()+864e5}),clear:n}),(0,k.jsx)(`small`,{children:`Local preview · Browser cookies unavailable`})]})}function zr({language:e,choose:t,clear:n}){return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`button`,{onClick:()=>t(`en`),children:`English`}),(0,k.jsx)(`button`,{onClick:()=>t(`fr`),children:`French`}),(0,k.jsx)(`button`,{onClick:n,children:`Clear`}),(0,k.jsxs)(`p`,{"aria-live":`polite`,children:[`Language: `,e??`not set`]})]})}function Br(){let[e,t,n]=Fe(`hooklink-tour-language`);return(0,k.jsx)(A,{name:`useCookie`,hint:`Set a language preference, switch it, or clear it.`,children:(0,k.jsx)(zr,{language:e,choose:e=>t(e,{maxAge:86400}),clear:()=>n()})})}function Vr(){return(0,f.useSyncExternalStore)(Lr,Ir,()=>!0)?(0,k.jsx)(Br,{}):(0,k.jsx)(Rr,{})}function Hr(){let[e,t,n]=D(18);return(0,k.jsxs)(A,{name:`useResettableState`,hint:`Change the value, then go back to where it started.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(e=>e+2),children:`Bigger`}),(0,k.jsx)(`button`,{onClick:()=>t(e=>e-2),children:`Smaller`}),(0,k.jsx)(`button`,{onClick:n,children:`Reset`}),(0,k.jsxs)(`p`,{style:{fontSize:e},children:[`Size: `,e,`px`]})]})}function Ur(){let[e,t]=(0,f.useState)(0),n=Kt(e);return(0,k.jsxs)(A,{name:`usePrevious`,hint:`Remembers what the value was before it changed.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(e+1),children:`Add one`}),(0,k.jsx)(`button`,{onClick:()=>t(e+10),children:`Add ten`}),(0,k.jsxs)(`p`,{children:[`Now: `,e,`. Before: `,n??`nothing yet`,`.`]})]})}function Wr(){let e=(0,f.useRef)(null),t=(0,f.useRef)(0);return(0,f.useEffect)(()=>{t.current++,e.current&&(e.current.textContent=`Renders: ${t.current}`)}),e}function Gr(){let[,e]=We(`basket`,[],e=>null),t=Wr();return(0,k.jsxs)(`div`,{className:`row`,children:[(0,k.jsx)(`button`,{onClick:()=>e(e=>[...e,`fig`]),children:`Add a fig`}),(0,k.jsx)(`button`,{onClick:()=>e([]),children:`Empty`}),` `,(0,k.jsx)(`small`,{ref:t})]})}function Kr(){let[e]=We(`basket`,[],e=>e.length>0),t=Wr();return(0,k.jsxs)(`p`,{children:[`Basket: `,e?`has items`:`empty`,` `,(0,k.jsx)(`small`,{ref:t})]})}function qr(){let[e]=ot(`basket`,[]),t=Wr();return(0,k.jsxs)(`p`,{children:[`Items: `,e.length,` `,(0,k.jsx)(`small`,{ref:t})]})}function Jr(){return(0,k.jsxs)(A,{name:`useDerivedState`,hint:`Re-render only when the answer you care about changes.`,children:[(0,k.jsx)(Gr,{}),(0,k.jsx)(Kr,{}),(0,k.jsx)(qr,{})]})}var Yr={initial:`stopped`,states:{stopped:{play:`playing`},playing:{pause:`paused`,stop:`stopped`},paused:{play:`playing`,stop:`stopped`}}};function Xr(){let{state:e,send:t,can:n}=un(Yr);return(0,k.jsxs)(A,{name:`useStateMachine`,hint:`Only the listed moves are possible.`,children:[(0,k.jsx)(`button`,{onClick:()=>t(`play`),disabled:!n(`play`),children:`Play`}),(0,k.jsx)(`button`,{onClick:()=>t(`pause`),disabled:!n(`pause`),children:`Pause`}),(0,k.jsx)(`button`,{onClick:()=>t(`stop`),disabled:!n(`stop`),children:`Stop`}),(0,k.jsxs)(`p`,{children:[`State: `,e]})]})}function Zr(){let[e,t]=(0,f.useState)(``),n=Ie(e,500);return(0,k.jsxs)(A,{name:`useDebounce`,hint:`Updates half a second after you stop typing.`,children:[(0,k.jsx)(`input`,{"aria-label":`debounce`,placeholder:`Type here`,value:e,onChange:e=>t(e.target.value)}),(0,k.jsxs)(`p`,{children:[`Settled value: `,n||`(empty)`]})]})}function Qr(){let e=w();return fn(e.setFalse,e.value?2e3:null),(0,k.jsxs)(A,{name:`useTimeout`,hint:`The message hides itself after two seconds.`,children:[(0,k.jsx)(`button`,{onClick:e.setTrue,children:`Save`}),(0,k.jsx)(`p`,{children:e.value?`Saved!`:`Nothing to show.`})]})}function $r(){let[e,t]=(0,f.useState)(0),n=w(!0);return gt(()=>t(e=>e+1),n.value?1e3:null),(0,k.jsxs)(A,{name:`useInterval`,hint:`A stopwatch you can pause.`,children:[(0,k.jsx)(`button`,{onClick:n.toggle,children:n.value?`Pause`:`Resume`}),(0,k.jsx)(`button`,{onClick:()=>t(0),children:`Reset`}),(0,k.jsxs)(`p`,{children:[e,` seconds`]})]})}var ei=(0,f.memo)(function({onSend:e}){let t=(0,f.useRef)(new Set),n=(0,f.useRef)(null);return(0,f.useEffect)(()=>{t.current.add(e),n.current&&(n.current.textContent=String(t.current.size))},[e]),(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`button`,{onClick:e,children:`Send`}),(0,k.jsxs)(`p`,{children:[`Different functions this button has received: `,(0,k.jsx)(`span`,{ref:n})]})]})});function ti(){let[e,t]=(0,f.useState)(``),[n,r]=(0,f.useState)(``),i=ye(()=>r(e));return(0,k.jsxs)(A,{name:`useEventCallback`,hint:`The function never changes, yet reads the latest text.`,children:[(0,k.jsx)(`input`,{"aria-label":`message`,placeholder:`Message`,value:e,onChange:e=>t(e.target.value)}),(0,k.jsx)(ei,{onSend:i}),(0,k.jsxs)(`p`,{children:[`Last sent: `,n||`(nothing)`]})]})}function ni(){let[e,t]=(0,f.useState)(20),n=dn(e,500);return(0,k.jsxs)(A,{name:`useThrottle`,hint:`Drag the slider: the second number follows twice a second.`,children:[(0,k.jsx)(`input`,{type:`range`,"aria-label":`value`,value:e,onChange:e=>t(Number(e.target.value))}),(0,k.jsxs)(`p`,{children:[`Now: `,e]}),(0,k.jsxs)(`p`,{children:[`Throttled: `,n]})]})}var ri=[`State`,`Saved state`,`Timing and callbacks`,`Browser and DOM`,`Accessibility`,`Async and reducers`,`Context`],j=(e,t)=>({group:e,Demo:t}),ii={useBoolean:j(`State`,Er),useObjectState:j(`State`,Dr),useArray:j(`State`,Or),useStateRef:j(`State`,kr),useResettableState:j(`State`,Hr),usePrevious:j(`State`,Ur),useGlobalState:j(`State`,Mr),useDerivedState:j(`State`,Jr),useStateMachine:j(`State`,Xr),useLocalStorage:j(`Saved state`,Nr),useSessionStorage:j(`Saved state`,mr),usePersistedState:j(`Saved state`,_r),useURLState:j(`Saved state`,vr),useCookie:j(`Saved state`,Vr),useDebounce:j(`Timing and callbacks`,Zr),useThrottle:j(`Timing and callbacks`,ni),useTimeout:j(`Timing and callbacks`,Qr),useInterval:j(`Timing and callbacks`,$r),useEventCallback:j(`Timing and callbacks`,ti),useElement:j(`Browser and DOM`,Zn),useElementSize:j(`Browser and DOM`,yr),useWindowSize:j(`Browser and DOM`,br),useEventListener:j(`Browser and DOM`,Qn),useClickOutside:j(`Browser and DOM`,$n),useKeyStroke:j(`Browser and DOM`,er),useScroll:j(`Browser and DOM`,tr),useIntersectionObserver:j(`Browser and DOM`,xr),useMediaQuery:j(`Browser and DOM`,nr),useClipboard:j(`Browser and DOM`,Sr),useIdle:j(`Browser and DOM`,Cr),useOnlineStatus:j(`Browser and DOM`,wr),usePageVisibility:j(`Browser and DOM`,Tr),useReducedMotion:j(`Accessibility`,In),useScrollLock:j(`Accessibility`,Ln),useRestoreFocus:j(`Accessibility`,Rn),useFocusTrap:j(`Accessibility`,zn),useInert:j(`Accessibility`,Bn),useAnnouncer:j(`Accessibility`,Vn),useRovingTabIndex:j(`Accessibility`,Hn),useFocusVisible:j(`Accessibility`,Un),useAsync:j(`Async and reducers`,Kn),useAsyncReducer:j(`Async and reducers`,Jn),createReducerHook:j(`Async and reducers`,Xn),createStrictContext:j(`Context`,sr),createSelectableContext:j(`Context`,pr)},ai=Object.keys(ii),oi=e=>Object.hasOwn(ii,e);function si({text:e}){let t=!1;return e.replace(/\[([^\]]+)\]\([^)]+\)/g,`$1`).split(/(`[^`]+`|\*\*)/g).map((e,n)=>{if(e===`**`)return t=!t,null;let r=e.startsWith("`")?(0,k.jsx)(`code`,{children:e.slice(1,-1)},n):e;return t&&e?(0,k.jsx)(`strong`,{children:r},n):r})}var ci=`# @koiwu/react-hooklink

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

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server.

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
`,li=`import * as react from 'react';
import { ReactNode, ReactElement, DependencyList, SetStateAction, KeyboardEvent as KeyboardEvent$1 } from 'react';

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

export { createReducerHook, createSelectableContext, createStrictContext, inspector, useAnnouncer, useArray, useAsync, useAsyncReducer, useBoolean, useClickOutside, useClipboard, useCookie, useDebounce, useDerivedState, useElement, useElementSize, useEventCallback, useEventListener, useFocusTrap, useFocusVisible, useGlobalState, useIdle, useInert, useIntersectionObserver, useInterval, useKeyStroke, useLocalStorage, useMediaQuery, useObjectState, useOnlineStatus, usePageVisibility, usePersistedState, usePrevious, useReducedMotion, useResettableState, useRestoreFocus, useRovingTabIndex, useScroll, useScrollLock, useSessionStorage, useStateMachine, useStateRef, useThrottle, useTimeout, useURLState, useWindowSize };
export type { AnnouncerOptions, AsyncAction, AsyncDispatch, AsyncState, ContextProviderProps, CookieOptions, FocusTrapOptions, HookOptions, InertOptions, InspectEntry, IntersectionOptions, KeyStrokeOptions, ObjectUpdate, PersistedStateOptions, ReducerActions, RestoreFocusOptions, RovingTabIndex, RovingTabIndexOptions, ScrollPosition, Size, StateMachine, StorageProvider, StoredState, URLStateOptions, UseContextSelector };
`,ui=JSON.parse(`{
  "name": "@koiwu/react-hooklink",
  "version": "1.1.0",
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
`).version;function di(e){let t=new Map,n=[],r=[],i=0,a=``;for(let o of e.split(`
`)){if(!r.length){let e=/^(?:declare (?:function|const)|interface|type) (\w+)/.exec(o);if(!e){o.startsWith(`/**`)?n=[o]:o.startsWith(` *`)?n.push(o):n=[];continue}a=e[1]}r.push(o);for(let e of o.replace(/\/\*\*.*?\*\/|^\s*\*.*$/g,``))`{([`.includes(e)?i++:`})]`.includes(e)&&i--;if(i===0&&/[;}]$/.test(o)){let e=r.join(`
`).replace(/^declare /,``).replaceAll(`react.`,``);t.set(a,[...t.get(a)??[],{doc:n.join(`
`),code:e}]),n=[],r=[]}}return t}var fi=di(li);function pi(e){return(fi.get(e)??[]).map(e=>e.code).join(`
`)}function mi(e){let t=new Set([e]),n=[],r=e=>{for(let[i]of e.matchAll(/\b[A-Z]\w+\b/g)){let e=fi.get(i);if(e&&!t.has(i)){t.add(i),n.push(e.map(e=>[e.doc,e.code].filter(Boolean).join(`
`)).join(`
`));for(let t of e)r(t.code)}}};return r(pi(e)),n.join(`

`)}var hi=e=>RegExp(`\\n### ${e}\\n([\\s\\S]*?)(?=\\n##|$)`).exec(`# @koiwu/react-hooklink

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

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server.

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
`)?.[1]??``;function gi(e){return/```\w*\n([\s\S]*?)```/.exec(hi(e))?.[1]?.trim()??``}var _i=e=>e.replace(/```[\s\S]*?```/g,``).split(`

`).map(e=>e.trim()).filter(Boolean),vi=e=>RegExp(`\\n## ${e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(`# @koiwu/react-hooklink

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

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server.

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
`)?.[1]??``;function yi(e){let t=ci.indexOf(`\n### ${e}\n`);return[...`# @koiwu/react-hooklink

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

Everything renders on the server, where browser values get a stand-in: \`useMediaQuery\` returns its second argument, \`useCookie\` its second argument, \`useOnlineStatus\` and \`usePageVisibility\` their argument (\`true\` by default), \`useScroll\`, \`useWindowSize\` and \`useElementSize\` zero, \`useElement\` \`null\`, and \`useIdle\` and \`useIntersectionObserver\` \`false\`. Saved, shared and URL state start from the initial value. \`useAsync\` reports \`loading\`. \`useReducedMotion\` returns its argument (\`true\` by default), \`useFocusVisible\` returns \`false\`, and \`useRovingTabIndex\` starts from \`initialIndex\`. The other accessibility hooks only act once the page has loaded, and \`useAnnouncer\`'s function does nothing on the server.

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
`.slice(0,t).matchAll(/\n## (.+)/g)].at(-1)?.[1]??``}var bi=e=>_i(vi(e).split(`
### `)[0]);function xi(e){let t=vi(e),n=t.lastIndexOf("```");return n<0?[]:_i(t.slice(n+3))}function Si(e){let t=xi(yi(e));return _i(hi(e)).filter(e=>!t.includes(e))}var Ci={url:`https://wuuster.github.io/hooklink-demo/`}.url,wi=`Hooklink`,Ti=`@koiwu/react-hooklink`,Ei=`https://github.com/wuuster/koiwu/tree/master/react-hooklink`,Di=`https://www.npmjs.com/package/@koiwu/react-hooklink`,Oi={path:`og.png`,width:1200,height:630,alt:`Hooklink: small, typed React hooks for state, storage, timers, the browser and accessibility`},ki={useBoolean:{does:`toggle true/false state`,description:`useBoolean is a React hook for true/false state. It returns value, setValue, setTrue, setFalse and toggle. Typed and tiny, with a live demo and API reference.`},useObjectState:{does:`state for a plain object`,description:`useObjectState keeps a plain object in React state and merges partial updates one level deep. Returns [state, update, reset]. Typed, with a live demo.`},useArray:{does:`list state with helpers`,description:`useArray manages list state in React with push, updateAt, removeAt, clear and reset helpers. A typed hook with a live example and API reference.`},useStateRef:{does:`state with a fresh ref`,description:`useStateRef works like useState and adds a read-only ref that holds the new value as soon as you set it, so callbacks can read it without waiting for a render.`},useResettableState:{does:`useState with a reset`,description:`useResettableState is useState with a way back. It returns [value, setValue, reset] so you can restore the starting value in one call. A typed React hook.`},usePrevious:{does:`get the previous value`,description:`usePrevious returns the value from before the latest change, or undefined before any change. A tiny typed React hook for comparing current and previous values.`},useGlobalState:{does:`share state by key`,description:`useGlobalState is useState shared by every component that uses the same key, with no provider or store to set up. Typed; the value lasts until reload.`},useDerivedState:{does:`select from shared state`,description:`useDerivedState reads a computed value from useGlobalState and re-renders only when that result changes. Selective re-rendering for shared React state.`},useStateMachine:{does:`a small state machine`,description:`useStateMachine is a small state machine hook for React. State changes only along the transitions you list. Returns state, send, can and reset. Fully typed.`},useLocalStorage:{does:`state in localStorage`,description:`useLocalStorage is a React hook that saves state in localStorage as JSON and keeps components and tabs in step. Typed and safe to render on the server.`},useSessionStorage:{does:`state in sessionStorage`,description:`useSessionStorage works like useLocalStorage, but the value lasts only as long as the browser tab. A typed React hook that is safe to render on the server.`},usePersistedState:{does:`state in any storage`,description:`usePersistedState saves React state in a storage you provide: anything with getItem, setItem and removeItem that works without waiting. Typed, with a live demo.`},useURLState:{does:`state in a query parameter`,description:`useURLState keeps React state in a query parameter such as ?tab=billing, so it can be shared as a link. Returns [value, setValue, remove]. Typed, with a demo.`},useCookie:{does:`read, set and remove a cookie`,description:`useCookie reads, sets and removes a cookie in React, with maxAge, path, domain, sameSite and secure options. Updates every component that uses it. Typed hook.`},useDebounce:{does:`debounce a value`,description:`useDebounce returns a React value once it has stopped changing for a given delay, handy for search boxes and inputs. A typed hook with a live demo and API.`},useThrottle:{does:`throttle a value`,description:`useThrottle follows a React value but changes at most once per interval, and the latest value always arrives. A typed hook with a live demo and API reference.`},useTimeout:{does:`run a function after a delay`,description:`useTimeout runs a function once after a delay in React. Pass null to cancel it, and a new callback will not restart the timer. A typed hook with a live demo.`},useInterval:{does:`run a function repeatedly`,description:`useInterval runs a function repeatedly in React and pauses when you pass null. A typed setInterval hook with a live demo and an API reference.`},useEventCallback:{does:`stable event callback`,description:`useEventCallback gives a React function a stable identity that always sees the latest props and state, so handlers and effects avoid stale closures.`},useElement:{does:`keep a DOM node in state`,description:`useElement is a callback ref that keeps a DOM node in React state, so your component knows when the node appears. Works with the other Hooklink DOM hooks.`},useElementSize:{does:`measure an element`,description:`useElementSize measures an element in React and keeps its width and height up to date. Returns ref, width and height, border included. A typed hook with a demo.`},useWindowSize:{does:`track the window size`,description:`useWindowSize returns the browser window width and height in React and updates when the window is resized. A typed hook that is safe to render on the server.`},useEventListener:{does:`manage event listeners`,description:`useEventListener adds a DOM event listener in React and removes it for you. Listen on the window or any element, with the usual addEventListener options.`},useClickOutside:{does:`detect outside clicks`,description:`useClickOutside calls a function when the user presses outside an element in React, which is handy for closing menus, popovers and dropdowns. A typed hook.`},useKeyStroke:{does:`keyboard shortcuts`,description:`useKeyStroke runs a function when a key or combination is pressed in React, such as esc, ctrl+k or mod+s. Keyboard shortcuts as a small typed hook.`},useScroll:{does:`track scroll position`,description:`useScroll tracks the scroll position of the page or of an element in React, updating at most every 100 ms by default. A typed hook with a live demo.`},useIntersectionObserver:{does:`element in view`,description:`useIntersectionObserver tells you whether an element is in view in React. Returns ref, isIntersecting and the latest entry, with root, rootMargin and threshold.`},useMediaQuery:{does:`match a CSS media query`,description:`useMediaQuery reports whether a CSS media query matches in React, with an optional answer for server rendering. A typed hook for responsive logic.`},useClipboard:{does:`copy text to the clipboard`,description:`useClipboard copies text to the clipboard in React and tells you whether it worked. Returns copy, copied and error. A typed hook with a live demo.`},useIdle:{does:`detect user inactivity`,description:`useIdle returns true once the user has done nothing for a set time, one minute by default. A typed React hook for idle detection and inactivity timeouts.`},useOnlineStatus:{does:`detect online and offline`,description:`useOnlineStatus tells you whether the browser believes it is online in React. A small typed hook for offline banners and connection-aware interfaces.`},usePageVisibility:{does:`detect a hidden tab`,description:`usePageVisibility returns false while the browser tab is hidden, so you can pause work in React until the user comes back. A tiny typed hook with a live demo.`},useReducedMotion:{does:`respect reduced motion`,description:`useReducedMotion tells a React component when the user has asked for less motion, so you can skip animations. Typed and safe to render on the server.`},useScrollLock:{does:`lock page scrolling`,description:`useScrollLock stops the page scrolling behind a modal or drawer in React, without the layout jumping sideways when the scrollbar goes. Typed, with a live demo.`},useRestoreFocus:{does:`return focus when closing`,description:`useRestoreFocus gives focus back to the element that had it before a dialog or menu opened, once it closes. A typed React hook with a live demo.`},useFocusTrap:{does:`keep Tab inside a dialog`,description:`useFocusTrap keeps Tab and Shift+Tab inside a React element, such as a custom modal, and returns focus when it closes. Typed, with a live demo.`},useInert:{does:`make the background inert`,description:`useInert makes everything outside a React modal unreachable by pointer, keyboard and screen reader, using the inert attribute. A typed hook with a live demo.`},useAnnouncer:{does:`announce to screen readers`,description:`useAnnouncer tells screen readers about a change, such as "3 results" or "Saved", without moving focus. A typed React hook for live regions, with a live demo.`},useRovingTabIndex:{does:`one Tab stop per group`,description:`useRovingTabIndex gives a toolbar, tab list or menu one Tab stop, with the arrow keys moving between items. A typed React hook with a live demo.`},useFocusVisible:{does:`check if a focus ring shows`,description:`useFocusVisible tells you whether the browser would show a focus ring on an element, for hints and rings that CSS :focus-visible cannot draw. A typed hook.`},useAsync:{does:`async tasks with loading state`,description:`useAsync runs an async task on mount and when its dependencies change, aborts outdated runs, and returns data, error, loading and reload. A typed React hook.`},useAsyncReducer:{does:`async useReducer`,description:`useAsyncReducer is useReducer with an async dispatch: pass an async function that can dispatch more actions and read the latest state. A typed React hook.`},createReducerHook:{does:`build reducer hooks`,description:`createReducerHook builds a typed reducer hook for React from plain functions. Each function takes the state first, and the rest become typed action arguments.`},createStrictContext:{does:`a strict context`,description:`createStrictContext makes a React context whose hook throws a clear error when the provider is missing. Returns [Provider, useValue], fully typed.`},createSelectableContext:{does:`selector context`,description:`createSelectableContext makes a React context whose consumers re-render only when the part they select changes. Typed, with support for custom equality.`}},Ai={title:`Hooklink: Typed React Hooks for State, the Browser and Accessibility`,description:`Hooklink is a TypeScript library of ${ai.length} React hooks and helpers for state, storage, timers, the browser, accessibility, async work and context, with live demos.`},ji={title:`Page not found · Hooklink`,description:`This page does not exist. Browse the Hooklink React hooks from the home page.`},Mi=e=>e.startsWith(`use`)?`React hook`:`React helper`;function Ni(e){if(e===``)return Ai;if(e===`404`)return ji;let{does:t,description:n}=ki[e];return{title:`${e} ${Mi(e)}: ${t} | ${wi}`,description:n}}var Pi=e=>Ci+(e&&e!==`404`?e+`/`:``);Ci+Oi.path;function Fi(e){let{title:t,description:n}=Ni(e),r=(e,t,n)=>document.head.querySelector(e)?.setAttribute(t,n);document.title=t,r(`meta[name="description"]`,`content`,n),r(`link[rel="canonical"]`,`href`,Pi(e)),r(`meta[property="og:title"]`,`content`,t),r(`meta[property="og:description"]`,`content`,n),r(`meta[property="og:url"]`,`content`,Pi(e)),r(`meta[name="twitter:title"]`,`content`,t),r(`meta[name="twitter:description"]`,`content`,n)}var Ii=`/hooklink-demo/`,Li=()=>typeof location<`u`&&location.protocol===`file:`,Ri=(e=``)=>Li()?`#`+e:Ii+(e?e+`/`:``),zi=new Set,Bi=()=>zi.forEach(e=>e());function Vi(e){return zi.add(e),window.addEventListener(`popstate`,e),window.addEventListener(`hashchange`,e),()=>{zi.delete(e),window.removeEventListener(`popstate`,e),window.removeEventListener(`hashchange`,e)}}function Hi(){if(Li()){let e=location.hash.slice(1);return oi(e)?e:``}let e=location.pathname.slice(15).replace(/\/+$/,``);return oi(e)?e:e===``||e===`index.html`?``:`404`}var Ui=(e=``)=>(0,f.useSyncExternalStore)(Vi,Hi,()=>typeof location>`u`?e:Hi());function Wi(e){Li()?location.hash=e:(document.title=Ni(e).title,history.pushState(null,``,Ri(e)),Bi()),window.scrollTo(0,0)}function Gi(){if(Li())return;let e=location.hash.slice(1);oi(e)&&(history.replaceState(null,``,Ri(e)),Bi(),window.scrollTo(0,0))}function Ki({to:e=``,onClick:t,children:n,...r}){return(0,k.jsx)(`a`,{...r,href:Ri(e),onClick:n=>{t?.(n);let r=!(n.metaKey||n.ctrlKey||n.shiftKey||n.altKey);n.defaultPrevented||n.button!==0||!r||Li()||(n.preventDefault(),Wi(e))},children:n})}var qi=(e=``)=>e.split(/(?<=\.) /)[0],Ji=`import { useBoolean, useDebounce, useLocalStorage } from '${Ti}';

// True/false state, with a toggle
const { value: open, toggle } = useBoolean();
// A value that settles once typing stops
const search = useDebounce(query, 300);
// State saved across reloads and tabs
const [theme, setTheme] = useLocalStorage('theme', 'dark');`,Yi=[`TypeScript types included`,`React 18 and 19`,`No dependencies`,`Tree-shakable`,`Safe to render on the server`,`Most hooks under 1 KB gzipped`,`MIT licensed`];function Xi(){return(0,k.jsxs)(`section`,{className:`hero`,children:[(0,k.jsxs)(`p`,{className:`eyebrow`,children:[(0,k.jsx)(`i`,{}),`React hooks library for TypeScript`]}),(0,k.jsxs)(`h1`,{children:[`Ship React features faster with `,(0,k.jsx)(`em`,{children:`small, typed hooks`})]}),(0,k.jsxs)(`p`,{className:`lede`,children:[`Hooklink is `,ai.length,` helper hooks for state, storage, timers, browser APIs, accessibility, async work and context. Drop them in, skip the boilerplate, and see each one running live before you install it.`]}),(0,k.jsxs)(`div`,{className:`actions`,children:[(0,k.jsx)(kn,{label:`npm install ${Ti}`,value:`npm install ${Ti}`}),(0,k.jsxs)(`a`,{className:`cta`,href:`#catalog`,children:[`Browse the hooks`,(0,k.jsx)(On,{id:`arrow`})]}),(0,k.jsx)(`a`,{className:`cta ghost`,href:Ei,children:`View on GitHub`})]}),(0,k.jsx)(`ul`,{className:`facts`,children:Yi.map(e=>(0,k.jsx)(`li`,{children:e},e))}),(0,k.jsx)(`div`,{className:`taste`,"aria-label":`Example`,children:(0,k.jsx)(En,{code:Ji})})]})}function Zi(){return(0,k.jsx)(`div`,{className:`catalog`,id:`catalog`,children:ri.map(e=>(0,k.jsxs)(`section`,{children:[(0,k.jsx)(`h2`,{children:e}),bi(e)[0]&&(0,k.jsx)(`p`,{className:`lead`,children:(0,k.jsx)(si,{text:bi(e)[0]})}),(0,k.jsx)(`ul`,{children:ai.filter(t=>ii[t].group===e).map(e=>(0,k.jsx)(`li`,{children:(0,k.jsxs)(Ki,{to:e,children:[e,(0,k.jsx)(`span`,{children:(0,k.jsx)(si,{text:qi(Si(e)[0])})})]})},e))})]},e))})}var Qi=()=>()=>{},$i=()=>`koiwu.beyan@gmail.com`;function ea(){let e=(0,f.useSyncExternalStore)(Qi,$i,()=>``);return e?(0,k.jsx)(`a`,{href:`mailto:`+e,children:e}):(0,k.jsx)(`a`,{href:`https://koiwu.com`,children:`Contact`})}function ta(){return(0,k.jsxs)(`footer`,{className:`about`,id:`about`,children:[(0,k.jsx)(`h2`,{children:`About the developer`}),(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`strong`,{children:`Koiwu Beyan`}),`Senior Front-End / Full-Stack Engineer`]}),(0,k.jsxs)(`p`,{className:`links`,children:[(0,k.jsx)(`a`,{href:`https://koiwu.com`,children:`koiwu.com`}),(0,k.jsx)(`a`,{href:`https://github.com/wuuster`,children:`GitHub`}),(0,k.jsx)(`a`,{href:`https://www.linkedin.com/in/koiwubeyan`,children:`LinkedIn`}),(0,k.jsx)(ea,{})]})]})}function na(){return(0,k.jsxs)(`div`,{className:`page home`,children:[(0,k.jsx)(Xi,{}),(0,k.jsx)(Zi,{}),(0,k.jsx)(ta,{})]})}function ra(){return(0,k.jsxs)(`div`,{className:`page home`,children:[(0,k.jsx)(`div`,{className:`category`,children:`404`}),(0,k.jsx)(`h1`,{children:`Page not found`}),(0,k.jsxs)(`p`,{className:`hint`,children:[`There is no page at this address. Pick a hook below, or `,(0,k.jsx)(Ki,{to:``,children:`start from the home page`}),`.`]}),(0,k.jsx)(Zi,{}),(0,k.jsx)(ta,{})]})}var ia=[`key`,`Name the value is kept under. Everything using the same key shares it.`],aa=(e=`options`)=>[e,"`{ label }`, a name for developer tools."],oa=[`initialValue`,`Starting value, or a function that makes it.`],sa=[`initialValue`,`Used when nothing is saved.`],ca=`A ref to put on the element.`,la={useBoolean:{params:[[`initialValue`,"`true`, `false` or a function that returns one. `false` by default."],aa()],returns:"`{ value, setValue, setTrue, setFalse, toggle }`"},useObjectState:{params:[oa,aa()],returns:"`[state, update, reset]`. `update` takes the fields to change, or a function that returns them."},useArray:{params:[[`initialValue`,`Starting list. Empty by default.`],aa()],returns:"`{ items, setItems, push, updateAt, removeAt, clear, reset }`"},useStateRef:{params:[oa,aa()],returns:"`[state, setState, ref]`. `ref.current` holds the new value as soon as you set it."},useResettableState:{params:[oa,aa()],returns:"`[value, setValue, reset]`"},usePrevious:{params:[[`value`,`The value to follow.`]],returns:"The earlier value, or `undefined` before the first change."},useGlobalState:{params:[ia,[`initialValue`,`The first one used for a key wins.`]],returns:"`[value, setValue]`"},useDerivedState:{params:[[`key`,"The `useGlobalState` key to read from."],[`initialValue`,`Used if the key has no value yet.`],[`selector`,`Computes what you want from the value.`],[`isEqual`,`Optional. Says when two results count as the same.`]],returns:"`[result, setValue]`. `setValue` replaces the whole value, not the result."},useStateMachine:{params:[[`definition`,"`{ initial, states }`, where each state lists its events and where they lead."],aa()],returns:"`{ state, send, can, reset }`"},useLocalStorage:{params:[[`key`,"The `localStorage` key."],sa],returns:"`[value, setValue, remove]`"},useSessionStorage:{params:[[`key`,"The `sessionStorage` key."],sa],returns:"`[value, setValue, remove]`"},usePersistedState:{params:[[`key`,`The key in the storage.`],sa,[`options`,"`{ storage }`. `localStorage` by default."]],returns:"`[value, setValue, remove]`"},useURLState:{params:[[`key`,`The query parameter.`],[`initialValue`,`Used when the parameter is missing. Empty by default.`],[`options`,"`{ push }` adds a history entry for each change."]],returns:"`[value, setValue, remove]`"},useCookie:{params:[[`name`,`The cookie name.`],[`serverValue`,`The value to use during server rendering.`]],returns:"`[value, set, remove]`. `value` is `undefined` when there is no cookie."},useDebounce:{params:[[`value`,`The value to follow.`],[`delay`,`How long it must stay unchanged, in milliseconds.`]],returns:`The settled value.`},useThrottle:{params:[[`value`,`The value to follow.`],[`interval`,`Shortest time between changes, in milliseconds.`]],returns:`The throttled value.`},useTimeout:{params:[[`callback`,`Runs once.`],[`delay`,"Milliseconds, or `null` to cancel."]],returns:`Nothing.`},useInterval:{params:[[`callback`,`Runs repeatedly.`],[`delay`,"Milliseconds, or `null` to pause."]],returns:`Nothing.`},useEventCallback:{params:[[`callback`,`The function to wrap.`]],returns:"A function that never changes and always runs the latest `callback`."},useElement:{params:[],returns:"`[element, ref]`. `element` is `null` until the node appears."},useElementSize:{params:[],returns:`\`{ ref, width, height }\`. ${ca}`},useWindowSize:{params:[],returns:"`{ width, height }` in pixels."},useEventListener:{params:[[`type`,`The event name.`],[`handler`,`Called with the event.`],[`target`,"Where to listen. `window` when left out; `null` while the target does not exist."],[`options`,"The usual `addEventListener` options."]],returns:`Nothing.`},useClickOutside:{params:[[`handler`,`Called when a press lands outside the element.`]],returns:ca},useKeyStroke:{params:[[`keys`,`A key or combination, or a list of them.`],[`handler`,`Called with the keyboard event.`],[`target`,"Option. Where to listen; `window` by default."],[`preventDefault`,`Option. Stops the browser acting on the keys.`],[`ignoreInputs`,`Option. Does nothing while the user types in a field.`]],returns:`Nothing.`},useScroll:{params:[[`target`,"An element from `useElement`. The page when left out."],[`throttleMs`,`Shortest time between updates. 100 by default.`]],returns:"`{ x, y }`"},useIntersectionObserver:{params:[[`options`,"`{ root, rootMargin, threshold }`"]],returns:"`{ ref, isIntersecting, entry }`"},useMediaQuery:{params:[[`query`,`A CSS media query.`],[`serverValue`,`The answer during server rendering.`]],returns:`Whether the query matches.`},useClipboard:{params:[[`resetAfter`,"How long `copied` stays `true`, in milliseconds. 2000 by default."]],returns:"`{ copy, copied, error }`. `copy` resolves to whether it worked."},useIdle:{params:[[`timeout`,`Milliseconds without activity. 60000 by default.`]],returns:`Whether the user is idle.`},useOnlineStatus:{params:[[`serverValue`,"The answer during server rendering. `true` by default."]],returns:`Whether the browser believes it is online.`},usePageVisibility:{params:[[`serverValue`,"The answer during server rendering. `true` by default."]],returns:`Whether the tab is visible.`},useReducedMotion:{params:[[`serverValue`,"The answer during server rendering. `true` by default, so the page starts calm."]],returns:`Whether the user has asked their system for less motion.`},useScrollLock:{params:[[`locked`,"`true` to lock the page, `false` to let it scroll. `true` by default."]],returns:`Nothing.`},useRestoreFocus:{params:[[`active`,"Remembers what has focus when this turns `true`, and gives it back when it turns `false` or the component unmounts. `true` by default."],[`preventScroll`,`Option. Do not scroll the page when focus returns.`],[`returnTo`,`Option. Give focus to this element, whatever had it.`],[`keepMovedFocus`,`Option. Leave focus alone if the user already moved it somewhere else that is still on the page.`]],returns:`Nothing.`},useFocusTrap:{params:[[`active`,"Whether the trap is on. `true` by default."],[`initialFocus`,'Option. Where focus goes first: `"first"` (the default), `"container"` or `false`.'],[`restoreFocus`,`Option. Give focus back when the trap turns off. On by default.`],[`returnTo`,`Option. Give focus back to this element instead.`],[`keep`,`Option. A CSS selector for elements outside the container that still count as inside.`]],returns:`A callback ref. Put it on the container.`},useInert:{params:[[`active`,"Whether everything outside the element is inert. `true` by default."],[`keep`,"Option. A CSS selector for elements to leave alone. Anything marked `data-hooklink-keep` is always left alone."],[`observe`,`Option. Also make elements added behind the container later inert. On by default.`]],returns:`A callback ref. Put it on the modal.`},useAnnouncer:{params:[[`container`,"Option. The element to put the live regions in. `body` by default; pass the dialog inside a modal."]],returns:'A function `announce(message, priority?)`. `priority` is `"polite"` (the default) or `"assertive"`.'},useRovingTabIndex:{params:[[`orientation`,'Option. Which arrow keys move between items: `"horizontal"` (the default), `"vertical"` or `"both"`.'],[`loop`,`Option. Go from the last item back to the first, and the reverse. On by default.`],[`initialIndex`,"Option. The item that Tab lands on first. `0` by default."],[`skipDisabled`,'Option. Also skip items marked `aria-disabled="true"`. Off by default.']],returns:"`{ activeIndex, setActiveIndex, getContainerProps, getItemProps }`. Spread `getContainerProps()` on the container and `getItemProps(index)` on each item."},useFocusVisible:{params:[],returns:"`{ ref, focusVisible }`. Put `ref` on the element."},useAsync:{params:[[`task`,"The work. Receives an `AbortSignal`."],[`deps`,`Runs again when these change. Empty by default.`],aa()],returns:"`{ data, error, loading, reload }`"},useAsyncReducer:{params:[[`reducer`,"A pure reducer, as for `useReducer`."],[`initialState`,`Starting state.`],aa()],returns:"`[state, dispatch, pending]`"},createReducerHook:{params:[[`initialState`,`Starting state.`],[`handlers`,`One function per action, each taking the state first.`]],returns:"A hook that returns `[state, actions]`. It accepts its own starting state and `{ label }`."},createStrictContext:{params:[[`name`,`Used in the error message.`]],returns:"`[Provider, useValue]`"},createSelectableContext:{params:[[`name`,`Used in the error message.`]],returns:"`[Provider, useSelector]`"}};function ua({name:e}){let{params:t,returns:n}=la[e],r=mi(e),i=gi(e);return(0,k.jsxs)(`section`,{className:`reference`,children:[(0,k.jsx)(`h2`,{children:`API reference`}),Si(e).map(e=>(0,k.jsx)(`p`,{children:(0,k.jsx)(si,{text:e})},e)),i&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h3`,{children:`Example`}),(0,k.jsx)(En,{code:i})]}),(0,k.jsx)(`h3`,{children:`Signature`}),(0,k.jsx)(En,{code:pi(e)}),t.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h3`,{children:`Parameters`}),(0,k.jsx)(`dl`,{children:t.map(([e,t])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:(0,k.jsx)(`code`,{children:e})}),(0,k.jsx)(`dd`,{children:(0,k.jsx)(si,{text:t})})]},e))})]}),(0,k.jsx)(`h3`,{children:`Returns`}),(0,k.jsx)(`p`,{children:(0,k.jsx)(si,{text:n})}),r&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h3`,{children:`Types`}),(0,k.jsx)(En,{code:r})]})]})}function da({group:e}){let t=[...bi(e).filter(e=>e.startsWith(`**`)),...xi(e)];return t.length?(0,k.jsxs)(`section`,{className:`note`,children:[(0,k.jsxs)(`h2`,{children:[e,` hooks`]}),t.map(e=>(0,k.jsx)(`p`,{children:(0,k.jsx)(si,{text:e})},e))]}):null}function M({name:e,group:t}){let[n,r]=(0,f.useState)(0),{Demo:i}=ii[e],a=ai.indexOf(e),o=ai[(a+ai.length-1)%ai.length],s=ai[(a+1)%ai.length];return(0,k.jsxs)(`div`,{className:`page`,children:[(0,k.jsx)(`div`,{className:`category`,children:t}),(0,k.jsxs)(`h1`,{children:[e,(0,k.jsx)(`span`,{children:`()`})]}),(0,k.jsx)(An,{value:()=>r(e=>e+1),children:(0,k.jsx)(i,{},n)}),(0,k.jsx)(da,{group:t}),(0,k.jsx)(ua,{name:e}),(0,k.jsxs)(`nav`,{className:`pager`,"aria-label":`Previous and next hook`,children:[(0,k.jsxs)(Ki,{to:o,children:[(0,k.jsx)(On,{id:`arrow`}),o]}),(0,k.jsxs)(Ki,{to:s,children:[s,(0,k.jsx)(On,{id:`arrow`})]})]})]})}function N({current:e,open:t}){let[n,r]=(0,f.useState)(``),[i,a]=T();bt(`/`,()=>i?.focus(),{preventDefault:!0,ignoreInputs:!0}),(0,f.useEffect)(()=>{document.querySelector(`#hooks [aria-current]`)?.scrollIntoView({block:`nearest`})},[e,t]);let o=ai.filter(e=>e.toLowerCase().includes(n.trim().toLowerCase()));return(0,k.jsxs)(`aside`,{id:`hooks`,className:t?`open`:void 0,children:[(0,k.jsx)(`input`,{ref:a,type:`search`,"aria-label":`Find a hook`,placeholder:`Find a hook  /`,value:n,onChange:e=>r(e.target.value)}),(0,k.jsxs)(`nav`,{"aria-label":`Hooks`,children:[ri.map(t=>{let n=o.filter(e=>ii[e].group===t);return n.length?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h2`,{children:t}),n.map(t=>(0,k.jsx)(Ki,{to:t,"aria-current":t===e?`page`:void 0,children:t},t))]},t):null}),!o.length&&(0,k.jsx)(`p`,{children:`No hook matches.`})]})]})}function fa({route:e}){let t=Ui(e),n=w(),r=oi(t)?t:void 0;return(0,f.useEffect)(()=>{Fi(t),n.setFalse()},[t]),(0,f.useEffect)(Gi,[]),De(`hashchange`,Gi),bt(`esc`,n.setFalse),De(`keydown`,e=>{if(!(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)&&!e.target.closest(`[aria-modal="true"]`)){if(e.target.closest(`input,textarea,select,[contenteditable=true],pre`))e.key===`Escape`&&e.target.blur();else if(r&&(e.key===`ArrowRight`||e.key===`ArrowLeft`)){e.preventDefault();let t=e.key===`ArrowRight`?1:-1;Wi(ai[(ai.indexOf(r)+t+ai.length)%ai.length])}}}),(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`header`,{children:[(0,k.jsxs)(`button`,{className:`menu-button`,"aria-expanded":n.value,"aria-controls":`hooks`,onClick:n.toggle,children:[(0,k.jsx)(On,{id:`menu`}),(0,k.jsx)(`span`,{className:`sr`,children:`Hooks`})]}),(0,k.jsxs)(Ki,{className:`brand`,to:``,"aria-label":`Hooklink ${ui} home`,children:[(0,k.jsx)(On,{id:`link`}),(0,k.jsxs)(`span`,{children:[`Hooklink `,(0,k.jsx)(`sup`,{children:ui})]})]}),(0,k.jsx)(kn,{label:`npm i ${Ti}`,value:`npm i ${Ti}`}),(0,k.jsx)(`a`,{className:`link`,href:Ei,children:`GitHub`}),(0,k.jsx)(`a`,{className:`link`,href:Di,children:`npm`})]}),(0,k.jsxs)(`div`,{className:`layout`,children:[(0,k.jsx)(N,{current:r,open:n.value}),(0,k.jsx)(`main`,{children:r?(0,k.jsx)(M,{name:r,group:ii[r].group},r):t===`404`?(0,k.jsx)(ra,{}):(0,k.jsx)(na,{})})]})]})}var pa=`G-EE2PC1GP6M`,ma=[new URL(Ci).hostname];function ha(){if(!ma.includes(location.hostname))return;let{doNotTrack:e,globalPrivacyControl:t}=navigator;if(e===`1`||t)return;window.dataLayer||=[];function n(...e){window.dataLayer.push(arguments)}n(`js`,new Date),n(`config`,pa,{allow_google_signals:!1,allow_ad_personalization_signals:!1});let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${pa}`,document.head.append(r)}var ga=document.getElementById(`root`);ga.hasChildNodes()?(0,u.hydrateRoot)(ga,(0,k.jsx)(fa,{})):(0,u.createRoot)(ga).render((0,k.jsx)(fa,{})),ha();