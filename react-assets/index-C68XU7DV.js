(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function sv(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var td={exports:{}},nl={};var jg;function vy(){if(jg)return nl;jg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return nl.Fragment=e,nl.jsx=a,nl.jsxs=a,nl}var Zg;function xy(){return Zg||(Zg=1,td.exports=vy()),td.exports}var xt=xy(),ed={exports:{}},oe={};var Kg;function Sy(){if(Kg)return oe;Kg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function w(H){return H===null||typeof H!="object"?null:(H=M&&H[M]||H["@@iterator"],typeof H=="function"?H:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function N(H,G,ft){this.props=H,this.context=G,this.refs=S,this.updater=ft||U}N.prototype.isReactComponent={},N.prototype.setState=function(H,G){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,G,"setState")},N.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function D(){}D.prototype=N.prototype;function b(H,G,ft){this.props=H,this.context=G,this.refs=S,this.updater=ft||U}var B=b.prototype=new D;B.constructor=b,y(B,N.prototype),B.isPureReactComponent=!0;var P=Array.isArray;function L(){}var z={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function A(H,G,ft){var lt=ft.ref;return{$$typeof:o,type:H,key:G,ref:lt!==void 0?lt:null,props:ft}}function O(H,G){return A(H.type,G,H.props)}function q(H){return typeof H=="object"&&H!==null&&H.$$typeof===o}function W(H){var G={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(ft){return G[ft]})}var K=/\/+/g;function at(H,G){return typeof H=="object"&&H!==null&&H.key!=null?W(""+H.key):G.toString(36)}function k(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(L,L):(H.status="pending",H.then(function(G){H.status==="pending"&&(H.status="fulfilled",H.value=G)},function(G){H.status==="pending"&&(H.status="rejected",H.reason=G)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function nt(H,G,ft,lt,Et){var Rt=typeof H;(Rt==="undefined"||Rt==="boolean")&&(H=null);var Lt=!1;if(H===null)Lt=!0;else switch(Rt){case"bigint":case"string":case"number":Lt=!0;break;case"object":switch(H.$$typeof){case o:case e:Lt=!0;break;case v:return Lt=H._init,nt(Lt(H._payload),G,ft,lt,Et)}}if(Lt)return Et=Et(H),Lt=lt===""?"."+at(H,0):lt,P(Et)?(ft="",Lt!=null&&(ft=Lt.replace(K,"$&/")+"/"),nt(Et,G,ft,"",function(V){return V})):Et!=null&&(q(Et)&&(Et=O(Et,ft+(Et.key==null||H&&H.key===Et.key?"":(""+Et.key).replace(K,"$&/")+"/")+Lt)),G.push(Et)),1;Lt=0;var Ct=lt===""?".":lt+":";if(P(H))for(var Tt=0;Tt<H.length;Tt++)lt=H[Tt],Rt=Ct+at(lt,Tt),Lt+=nt(lt,G,ft,Rt,Et);else if(Tt=w(H),typeof Tt=="function")for(H=Tt.call(H),Tt=0;!(lt=H.next()).done;)lt=lt.value,Rt=Ct+at(lt,Tt++),Lt+=nt(lt,G,ft,Rt,Et);else if(Rt==="object"){if(typeof H.then=="function")return nt(k(H),G,ft,lt,Et);throw G=String(H),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.")}return Lt}function j(H,G,ft){if(H==null)return H;var lt=[],Et=0;return nt(H,lt,"","",function(Rt){return G.call(ft,Rt,Et++)}),lt}function _t(H){if(H._status===-1){var G=H._result,ft=G();ft.then(function(lt){(H._status===0||H._status===-1)&&(H._status=1,H._result=lt,ft.status===void 0&&(ft.status="fulfilled",ft.value=lt))},function(lt){(H._status===0||H._status===-1)&&(H._status=2,H._result=lt,ft.status===void 0&&(ft.status="rejected",ft.reason=lt))}),H._status===-1&&(H._status=0,H._result=ft)}if(H._status===1)return H._result.default;throw H._result}var gt=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var G=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(G))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Dt(H){var G=z.T,ft={};ft.types=G!==null?G.types:null,z.T=ft;try{var lt=H(),Et=z.S;Et!==null&&Et(ft,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(L,gt)}catch(Rt){gt(Rt)}finally{G!==null&&ft.types!==null&&(G.types=ft.types),z.T=G}}function Xt(H){var G=z.T;if(G!==null){var ft=G.types;ft===null?G.types=[H]:ft.indexOf(H)===-1&&ft.push(H)}else Dt(Xt.bind(null,H))}var te={map:j,forEach:function(H,G,ft){j(H,function(){G.apply(this,arguments)},ft)},count:function(H){var G=0;return j(H,function(){G++}),G},toArray:function(H){return j(H,function(G){return G})||[]},only:function(H){if(!q(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return oe.Activity=p,oe.Children=te,oe.Component=N,oe.Fragment=a,oe.Profiler=u,oe.PureComponent=b,oe.StrictMode=s,oe.Suspense=_,oe.ViewTransition=x,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,oe.__COMPILER_RUNTIME={__proto__:null,c:function(H){return z.H.useMemoCache(H)}},oe.addTransitionType=Xt,oe.cache=function(H){return function(){return H.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(H,G,ft){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var lt=y({},H.props),Et=H.key;if(G!=null)for(Rt in G.key!==void 0&&(Et=""+G.key),G)!R.call(G,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&G.ref===void 0||(lt[Rt]=G[Rt]);var Rt=arguments.length-2;if(Rt===1)lt.children=ft;else if(1<Rt){for(var Lt=Array(Rt),Ct=0;Ct<Rt;Ct++)Lt[Ct]=arguments[Ct+2];lt.children=Lt}return A(H.type,Et,lt)},oe.createContext=function(H){return H={$$typeof:d,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:f,_context:H},H},oe.createElement=function(H,G,ft){var lt,Et={},Rt=null;if(G!=null)for(lt in G.key!==void 0&&(Rt=""+G.key),G)R.call(G,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Et[lt]=G[lt]);var Lt=arguments.length-2;if(Lt===1)Et.children=ft;else if(1<Lt){for(var Ct=Array(Lt),Tt=0;Tt<Lt;Tt++)Ct[Tt]=arguments[Tt+2];Et.children=Ct}if(H&&H.defaultProps)for(lt in Lt=H.defaultProps,Lt)Et[lt]===void 0&&(Et[lt]=Lt[lt]);return A(H,Rt,Et)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(H){return{$$typeof:h,render:H}},oe.isValidElement=q,oe.lazy=function(H){return{$$typeof:v,_payload:{_status:-1,_result:H},_init:_t}},oe.memo=function(H,G){return{$$typeof:m,type:H,compare:G===void 0?null:G}},oe.startTransition=Dt,oe.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},oe.use=function(H){return z.H.use(H)},oe.useActionState=function(H,G,ft){return z.H.useActionState(H,G,ft)},oe.useCallback=function(H,G){return z.H.useCallback(H,G)},oe.useContext=function(H){return z.H.useContext(H)},oe.useDebugValue=function(){},oe.useDeferredValue=function(H,G){return z.H.useDeferredValue(H,G)},oe.useEffect=function(H,G){return z.H.useEffect(H,G)},oe.useEffectEvent=function(H){return z.H.useEffectEvent(H)},oe.useId=function(){return z.H.useId()},oe.useImperativeHandle=function(H,G,ft){return z.H.useImperativeHandle(H,G,ft)},oe.useInsertionEffect=function(H,G){return z.H.useInsertionEffect(H,G)},oe.useLayoutEffect=function(H,G){return z.H.useLayoutEffect(H,G)},oe.useMemo=function(H,G){return z.H.useMemo(H,G)},oe.useOptimistic=function(H,G){return z.H.useOptimistic(H,G)},oe.useReducer=function(H,G,ft){return z.H.useReducer(H,G,ft)},oe.useRef=function(H){return z.H.useRef(H)},oe.useState=function(H){return z.H.useState(H)},oe.useSyncExternalStore=function(H,G,ft){return z.H.useSyncExternalStore(H,G,ft)},oe.useTransition=function(){return z.H.useTransition()},oe.version="19.3.1",oe}var Qg;function Rp(){return Qg||(Qg=1,ed.exports=Sy()),ed.exports}var xa=Rp();const yy=sv(xa);var nd={exports:{}},il={},id={exports:{}},ad={};var Jg;function My(){return Jg||(Jg=1,(function(o){function e(k,nt){var j=k.length;k.push(nt);t:for(;0<j;){var _t=j-1>>>1,gt=k[_t];if(0<u(gt,nt))k[_t]=nt,k[j]=gt,j=_t;else break t}}function a(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var nt=k[0],j=k.pop();if(j!==nt){k[0]=j;t:for(var _t=0,gt=k.length,Dt=gt>>>1;_t<Dt;){var Xt=2*(_t+1)-1,te=k[Xt],H=Xt+1,G=k[H];if(0>u(te,j))H<gt&&0>u(G,te)?(k[_t]=G,k[H]=j,_t=H):(k[_t]=te,k[Xt]=j,_t=Xt);else if(H<gt&&0>u(G,j))k[_t]=G,k[H]=j,_t=H;else break t}}return nt}function u(k,nt){var j=k.sortIndex-nt.sortIndex;return j!==0?j:k.id-nt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var _=[],m=[],v=1,p=null,x=3,M=!1,w=!1,U=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function b(k){for(var nt=a(m);nt!==null;){if(nt.callback===null)s(m);else if(nt.startTime<=k)s(m),nt.sortIndex=nt.expirationTime,e(_,nt);else break;nt=a(m)}}function B(k){if(U=!1,b(k),!w)if(a(_)!==null)w=!0,P||(P=!0,q());else{var nt=a(m);nt!==null&&at(B,nt.startTime-k)}}var P=!1,L=-1,z=5,R=-1;function A(){return y?!0:!(o.unstable_now()-R<z)}function O(){if(y=!1,P){var k=o.unstable_now();R=k;var nt=!0;try{t:{w=!1,U&&(U=!1,N(L),L=-1),M=!0;var j=x;try{e:{for(b(k),p=a(_);p!==null&&!(p.expirationTime>k&&A());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,x=p.priorityLevel;var gt=_t(p.expirationTime<=k);if(k=o.unstable_now(),typeof gt=="function"){p.callback=gt,b(k),nt=!0;break e}p===a(_)&&s(_),b(k)}else s(_);p=a(_)}if(p!==null)nt=!0;else{var Dt=a(m);Dt!==null&&at(B,Dt.startTime-k),nt=!1}}break t}finally{p=null,x=j,M=!1}nt=void 0}}finally{nt?q():P=!1}}}var q;if(typeof D=="function")q=function(){D(O)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,K=W.port2;W.port1.onmessage=O,q=function(){K.postMessage(null)}}else q=function(){S(O,0)};function at(k,nt){L=S(function(){k(o.unstable_now())},nt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var nt=3;break;default:nt=x}var j=x;x=nt;try{return k()}finally{x=j}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(k,nt){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var j=x;x=k;try{return nt()}finally{x=j}},o.unstable_scheduleCallback=function(k,nt,j){var _t=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?_t+j:_t):j=_t,k){case 1:var gt=-1;break;case 2:gt=250;break;case 5:gt=1073741823;break;case 4:gt=1e4;break;default:gt=5e3}return gt=j+gt,k={id:v++,callback:nt,priorityLevel:k,startTime:j,expirationTime:gt,sortIndex:-1},j>_t?(k.sortIndex=j,e(m,k),a(_)===null&&k===a(m)&&(U?(N(L),L=-1):U=!0,at(B,j-_t))):(k.sortIndex=gt,e(_,k),w||M||(w=!0,P||(P=!0,q()))),k},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(k){var nt=x;return function(){var j=x;x=nt;try{return k.apply(this,arguments)}finally{x=j}}}})(ad)),ad}var $g;function Ey(){return $g||($g=1,id.exports=My()),id.exports}var rd={exports:{}},Cn={};var t_;function Ty(){if(t_)return Cn;t_=1;var o=Rp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(v){return{$$typeof:f,_reason:v}},Cn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,x)},Cn.flushSync=function(v){var p=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=p,s.p=x,s.d.f()}},Cn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Cn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Cn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin),w=typeof p.integrity=="string"?p.integrity:void 0,U=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:w,fetchPriority:U}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:w,fetchPriority:U,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Cn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Cn.requestFormReset=function(v){s.d.r(v)},Cn.unstable_batchedUpdates=function(v,p){return v(p)},Cn.useFormState=function(v,p,x){return _.H.useFormState(v,p,x)},Cn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var e_;function Ay(){if(e_)return rd.exports;e_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),rd.exports=Ty(),rd.exports}var n_;function by(){if(n_)return il;n_=1;var o=Ey(),e=Rp(),a=Ay();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var i=t,r=n;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),n;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function w(t){var n=[null,null],i=x(t);return i===null||U(n,t,i.child,{foundSelf:!1}),n}function U(t,n,i,r){for(;i!==null;){if(i===n)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&U(t,n,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,N=null;function D(t,n,i){return t===i?!0:t===n?(S=t,!0):!1}function b(t,n,i){return t===i?(N=t,!1):t===n?(N!==null&&(S=t),!0):!1}function B(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=n;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)n=i(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var L=Object.assign,z=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),at=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),nt=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),gt=Symbol.for("react.lazy"),Dt=Symbol.for("react.activity"),Xt=Symbol.for("react.legacy_hidden"),te=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),G=Symbol.for("react.recoverable"),ft=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=ft&&t[ft]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case W:return"Profiler";case q:return"StrictMode";case nt:return"Suspense";case j:return"SuspenseList";case Dt:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case at:return t.displayName||"Context";case K:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Rt(t.type)||"Memo";case gt:n=t._payload,t=t._init;try{return Rt(t(n))}catch{}}return null}var Lt=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V={pending:!1,data:null,method:null,action:null},ze=[],Jt=-1;function fe(t){return{current:t}}function Ht(t){0>Jt||(t.current=ze[Jt],ze[Jt]=null,Jt--)}function re(t,n){Jt++,ze[Jt]=t.current,t.current=n}var Ft=fe(null),le=fe(null),Ye=fe(null),We=fe(null);function I(t,n){switch(re(Ye,n),re(le,t),re(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ig(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ig(n),t=ag(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ht(Ft),re(Ft,t)}function T(){Ht(Ft),Ht(le),Ht(Ye)}function rt(t){var n=t.memoizedState;n!==null&&(Ds._currentValue=n.memoizedState,re(We,t)),n=Ft.current;var i=ag(n,t.type);n!==i&&(re(le,t),re(Ft,i))}function pt(t){le.current===t&&(Ht(Ft),Ht(le)),We.current===t&&(Ht(We),Ds._currentValue=V)}var St,ht;function Yt(t){if(St===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ht}var wt=!1;function Zt(t,n){if(!t||wt)return"";wt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Ot){var Z=Ot}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Ot){Z=Ot}mt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Z=Ot}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Ot){if(Ot&&Z&&typeof Ot.stack=="string")return[Ot.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var F=g.split(`
`),J=E.split(`
`);for(l=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;l<J.length&&!J[l].includes("DetermineComponentFrameRoot");)l++;if(r===F.length||l===J.length)for(r=F.length-1,l=J.length-1;1<=r&&0<=l&&F[r]!==J[l];)l--;for(;1<=r&&0<=l;r--,l--)if(F[r]!==J[l]){if(r!==1||l!==1)do if(r--,l--,0>l||F[r]!==J[l]){var ot=`
`+F[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=l);break}}}finally{wt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Yt(i):""}function Qt(t,n){switch(t.tag){case 26:case 27:case 5:return Yt(t.type);case 16:return Yt("Lazy");case 13:return t.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function At(t){try{var n="",i=null;do n+=Qt(t,i),i=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var zt=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,ce=o.unstable_requestPaint,Y=o.unstable_now,bt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,vt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,ue=o.log,Ge=o.unstable_setDisableYieldValue,Ee=null,tn=null;function dn(t){if(typeof ue=="function"&&Ge(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ee,t)}catch{}}var Dn=Math.clz32?Math.clz32:yl,Ki=Math.log,fo=Math.LN2;function yl(t){return t>>>=0,t===0?32:31-(Ki(t)/fo|0)|0}var or=256,Qi=262144,lr=4194304;function ci(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ur(t,n,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=ci(r):(g&=E,g!==0?l=ci(g):i||(i=E&~t,i!==0&&(l=ci(i))))):(E=r&~c,E!==0?l=ci(E):g!==0?l=ci(g):i||(i=r&~t,i!==0&&(l=ci(i)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,i=n&-n,c>=i||c===32&&(i&4194048)!==0)?n:l}function ya(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ml(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var r=31-Dn(i),l=1<<r;n|=t[r],i&=~l}return n}function Rc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function El(){var t=lr;return lr<<=1,(lr&62914560)===0&&(lr=4194304),t}function ho(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function cr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Cc(t,n,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,F=t.expirationTimes,J=t.hiddenUpdates;for(i=g&~i;0<i;){var ot=31-Dn(i),mt=1<<ot;E[ot]=0,F[ot]=-1;var Z=J[ot];if(Z!==null)for(J[ot]=null,ot=0;ot<Z.length;ot++){var it=Z[ot];it!==null&&(it.lane&=-536870913)}i&=~mt}r!==0&&C(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function C(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function $(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&n|t[r]&n&&(t[r]|=n),i&=~l}}function ut(t,n){var i=n&-n;return i=(i&42)!==0?1:ct(i),(i&(t.suspendedLanes|n))!==0?0:i}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Mt(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:Gg(t.type))}function It(t,n){var i=Tt.p;try{return Tt.p=t,n()}finally{Tt.p=i}}var Gt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Gt,qt="__reactProps$"+Gt,ie="__reactContainer$"+Gt,ee="__reactEvents$"+Gt,xe="__reactListeners$"+Gt,Pe="__reactHandles$"+Gt,Qe="__reactResources$"+Gt,Ne="__reactMarker$"+Gt,Ce="__reactLoad$"+Gt;function ne(t){delete t[Ut],delete t[qt],delete t[xe],delete t[Pe]}function Le(t){var n;if(n=t[Ut])return n;for(var i=t.parentNode;i;){if(n=i[ie]||i[Ut]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=yg(t);t!==null;){if(i=t[Ut])return i;t=yg(t)}return n}t=i,i=t.parentNode}return null}function _e(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Kn(t){var n=t[Qe];return n||(n=t[Qe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function we(t){t[Ne]=!0}function Ma(t){t[Ce]=void 0}var je=new Set,zn={};function on(t,n){nn(t,n),nn(t+"Capture",n)}function nn(t,n){for(zn[t]=n,t=0;t<n.length;t++)je.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wr={},Li={};function Iv(t){return zt.call(Li,t)?!0:zt.call(Wr,t)?!1:Un.test(t)?Li[t]=!0:(Wr[t]=!0,!1)}var De=!1;function Xp(){var t=De;return De=!1,t}function Tl(t,n,i){if(Iv(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function Al(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function Ji(t,n,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,r)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function kp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Bv(t,n,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function wc(t){if(!t._valueTracker){var n=kp(t)?"checked":"value";t._valueTracker=Bv(t,n,""+t[n])}}function Yp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return t&&(r=kp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(n.setValue(t),!0):!1}var Fv=/[\n"\\]/g;function fi(t){return t.replace(Fv,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Dc(t,n,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Qn(n)):t.value!==""+Qn(n)&&(t.value=""+Qn(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Uc(t,Qn(t.value)):Uc(t,Qn(n)):i!=null?Uc(t,Qn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Qn(E):t.removeAttribute("name")}function qp(t,n,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){wc(t);return}i=i!=null?""+Qn(i):"",n=n!=null?""+Qn(n):i,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),wc(t)}function Uc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function jr(t,n,i,r){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Qn(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Wp(t,n,i){if(n!=null&&(n=""+Qn(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Qn(i):""}function jp(t,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(s(92));if(Lt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=Qn(n),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),wc(t)}function Zr(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var Hv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Zp(t,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,i):typeof i!="number"||i===0||Hv.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Kp(t,n,i){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&i[l]!==r&&(Zp(t,l,r),De=!0)}else for(var c in n)n.hasOwnProperty(c)&&Zp(t,c,n[c])}function Nc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Vv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return Vv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Oi(){}var Lc=null;function Oc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kr=null,Qr=null;function Qp(t){var n=_e(t);if(n&&(t=n.stateNode)){var i=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Dc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==t&&r.form===t.form){var l=r[qt]||null;if(!l)throw Error(s(90));Dc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===t.form&&Yp(r)}break t;case"textarea":Wp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&jr(t,!!i.multiple,n,!1)}}}var zc=!1;function Jp(t,n,i){if(zc)return t(n,i);zc=!0;try{var r=t(n);return r}finally{if(zc=!1,(Kr!==null||Qr!==null)&&(bu(),Kr&&(n=Kr,t=Qr,Qr=Kr=null,Qp(n),t)))for(n=0;n<t.length;n++)Qp(t[n])}}function po(t,n){var i=t.stateNode;if(i===null)return null;var r=i[qt]||null;if(r===null)return null;i=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,n,typeof i));return i}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pc=!1;if($i)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){Pc=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{Pc=!1}var Ea=null,Ic=null,Rl=null;function $p(){if(Rl)return Rl;var t,n=Ic,i=n.length,r,l="value"in Ea?Ea.value:Ea.textContent,c=l.length;for(t=0;t<i&&n[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&n[i-r]===l[c-r];r++);return Rl=l.slice(t,1<r?1-r:void 0)}function Cl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function tm(){return!1}function Pn(t){function n(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?wl:tm,this.isPropagationStopped=tm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),n}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Pn(Ta),go=L({},Ta,{view:0,detail:0}),Xv=Pn(go),Bc,Fc,_o,Ul=L({},go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_o&&(_o&&t.type==="mousemove"?(Bc=t.screenX-_o.screenX,Fc=t.screenY-_o.screenY):Fc=Bc=0,_o=t),Bc)},movementY:function(t){return"movementY"in t?t.movementY:Fc}}),em=Pn(Ul),kv=L({},Ul,{dataTransfer:0}),Yv=Pn(kv),qv=L({},go,{relatedTarget:0}),Hc=Pn(qv),Wv=L({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),jv=Pn(Wv),Zv=L({},Ta,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Kv=Pn(Zv),Qv=L({},Ta,{data:0}),nm=Pn(Qv),Jv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$v={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ex(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=tx[t])?!!n[t]:!1}function Gc(){return ex}var nx=L({},go,{key:function(t){if(t.key){var n=Jv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$v[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gc,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ix=Pn(nx),ax=L({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=Pn(ax),rx=L({},Ta,{submitter:0}),sx=Pn(rx),ox=L({},go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gc}),lx=Pn(ox),ux=L({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),cx=Pn(ux),fx=L({},Ul,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hx=Pn(fx),dx=L({},Ta,{newState:0,oldState:0,source:0}),px=Pn(dx),mx=[9,13,27,32],Vc=$i&&"CompositionEvent"in window,vo=null;$i&&"documentMode"in document&&(vo=document.documentMode);var gx=$i&&"TextEvent"in window&&!vo,am=$i&&(!Vc||vo&&8<vo&&11>=vo),rm=" ",sm=!1;function om(t,n){switch(t){case"keyup":return mx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Jr=!1;function _x(t,n){switch(t){case"compositionend":return lm(n);case"keypress":return n.which!==32?null:(sm=!0,rm);case"textInput":return t=n.data,t===rm&&sm?null:t;default:return null}}function vx(t,n){if(Jr)return t==="compositionend"||!Vc&&om(t,n)?(t=$p(),Rl=Ic=Ea=null,Jr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return am&&n.locale!=="ko"?null:n.data;default:return null}}var xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!xx[t.type]:n==="textarea"}function cm(t,n,i,r){Kr?Qr?Qr.push(r):Qr=[r]:Kr=r,n=Nu(n,"onChange"),0<n.length&&(i=new Dl("onChange","change",null,i,r),t.push({event:i,listeners:n}))}var xo=null,So=null;function Sx(t){Q1(t,0)}function Nl(t){var n=pn(t);if(Yp(n))return t}function fm(t,n){if(t==="change")return n}var hm=!1;if($i){var Xc;if($i){var kc="oninput"in document;if(!kc){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),kc=typeof dm.oninput=="function"}Xc=kc}else Xc=!1;hm=Xc&&(!document.documentMode||9<document.documentMode)}function pm(){xo&&(xo.detachEvent("onpropertychange",mm),So=xo=null)}function mm(t){if(t.propertyName==="value"&&Nl(So)){var n=[];cm(n,So,t,Oc(t)),Jp(Sx,n)}}function yx(t,n,i){t==="focusin"?(pm(),xo=n,So=i,xo.attachEvent("onpropertychange",mm)):t==="focusout"&&pm()}function Mx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(So)}function Ex(t,n){if(t==="click")return Nl(n)}function Tx(t,n){if(t==="input"||t==="change")return Nl(n)}function Ax(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Jn=typeof Object.is=="function"?Object.is:Ax;function yo(t,n){if(Jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!zt.call(n,l)||!Jn(t[l],n[l]))return!1}return!0}function Yc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _m(t,n){var i=gm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=n&&r>=n)return{node:i,offset:n-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=gm(i)}}function vm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?vm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Yc(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Yc(t.document)}return n}function qc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var bx=$i&&"documentMode"in document&&11>=document.documentMode,$r=null,Wc=null,Mo=null,jc=!1;function Sm(t,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;jc||$r==null||$r!==Yc(r)||(r=$r,"selectionStart"in r&&qc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mo&&yo(Mo,r)||(Mo=r,r=Nu(Wc,"onSelect"),0<r.length&&(n=new Dl("onSelect","select",null,n,i),t.push({event:n,listeners:r}),n.target=$r)))}function fr(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var ts={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionrun:fr("Transition","TransitionRun"),transitionstart:fr("Transition","TransitionStart"),transitioncancel:fr("Transition","TransitionCancel"),transitionend:fr("Transition","TransitionEnd")},Zc={},ym={};$i&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function hr(t){if(Zc[t])return Zc[t];if(!ts[t])return t;var n=ts[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in ym)return Zc[t]=n[i];return t}var Mm=hr("animationend"),Em=hr("animationiteration"),Tm=hr("animationstart"),Rx=hr("transitionrun"),Cx=hr("transitionstart"),wx=hr("transitioncancel"),Am=hr("transitionend"),bm=new Map,Kc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Kc.push("scrollEnd");function yi(t,n){bm.set(t,n),on(n,[t])}var Dx=0;function ta(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ai.identifierPrefix;var i=Dx++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function Rm(t){if(t==null||typeof t=="string")return t;var n=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ea(t,n){return t=Rm(t),n=Rm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],es=0,Qc=0;function Ol(){for(var t=es,n=Qc=es=0;n<t;){var i=hi[n];hi[n++]=null;var r=hi[n];hi[n++]=null;var l=hi[n];hi[n++]=null;var c=hi[n];if(hi[n++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Cm(i,l,c)}}function zl(t,n,i,r){hi[es++]=t,hi[es++]=n,hi[es++]=i,hi[es++]=r,Qc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Jc(t,n,i,r){return zl(t,n,i,r),Pl(t)}function dr(t,n){return zl(t,null,null,n),Pl(t)}function Cm(t,n,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Dn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=i|536870912),c):null}function Pl(t){if(50<ko)throw ko=0,Au=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ns={};function Ux(t,n,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,i,r){return new Ux(t,n,i,r)}function $c(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,n){var i=t.alternate;return i===null?(i=Yn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function wm(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Il(t,n,i,r,l,c){var g=0;if(r=t,typeof r=="function")$c(r)&&(g=1);else if(typeof r=="string")g=ry(t,i,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Dt:return t=Yn(31,i,n,l),t.elementType=Dt,t.lanes=c,t;case O:return pr(i.children,l,c,n);case q:g=8,l|=24;break;case W:return t=Yn(12,i,n,l|2),t.elementType=W,t.lanes=c,t;case nt:return t=Yn(13,i,n,l),t.elementType=nt,t.lanes=c,t;case j:return t=Yn(19,i,n,l),t.elementType=j,t.lanes=c,t;case Xt:case H:return t=l|32,t=Yn(30,i,n,t),t.elementType=H,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case at:g=10;break t;case K:g=9;break t;case k:g=11;break t;case _t:g=14;break t;case gt:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(g,i,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function pr(t,n,i,r){return t=Yn(7,t,r,n),t.lanes=i,t}function tf(t,n,i){return t=Yn(6,t,null,n),t.lanes=i,t}function Dm(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function ef(t,n,i){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Um=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var i=Um.get(t);return i!==void 0?i:(n={value:t,source:n,stack:At(n)},Um.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var is=[],as=0,Bl=null,Eo=0,pi=[],mi=0,Aa=null,zi=1,Pi="";function ia(t,n){is[as++]=Eo,is[as++]=Bl,Bl=t,Eo=n}function Nm(t,n,i){pi[mi++]=zi,pi[mi++]=Pi,pi[mi++]=Aa,Aa=t;var r=zi;t=Pi;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var c=32-Dn(n)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,zi=1<<32-Dn(n)+l|i<<l|r,Pi=c+t}else zi=1<<c|i<<l|r,Pi=t}function Fl(t){t.return!==null&&(ia(t,1),Nm(t,1,0))}function nf(t){for(;t===Bl;)Bl=is[--as],is[as]=null,Eo=is[--as],is[as]=null;for(;t===Aa;)Aa=pi[--mi],pi[mi]=null,Pi=pi[--mi],pi[mi]=null,zi=pi[--mi],pi[mi]=null}function Lm(t,n){pi[mi++]=zi,pi[mi++]=Pi,pi[mi++]=Aa,zi=n.id,Pi=n.overflow,Aa=t}var xn=null,Ze=null,ve=!1,ba=null,gi=!1,af=Error(s(519));function Ra(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw To(di(n,t)),af}function Om(t){var n=t.stateNode,i=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[qt]=r,i){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(i=0;i<qo.length;i++)ye(qo[i],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),qp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),jp(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||eg(n.textContent,i)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=Oi),n=!0):n=!1,n||Ra(t,!0)}function Hl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:xn=xn.return}}function rs(t){if(t!==xn)return!1;if(!ve)return Hl(t),ve=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Oh(t.type,t.memoizedProps)),i=!i),i&&Ze&&Ra(t),Hl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=Sg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=Sg(t)}else n===27?(n=Ze,Xa(t.type)?(t=Xh,Xh=null,Ze=t):Ze=n):Ze=xn?vi(t.stateNode.nextSibling):null;return!0}function mr(){Ze=xn=null,ve=!1}function rf(){var t=ba;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),ba=null),t}function To(t){ba===null?ba=[t]:ba.push(t)}var sf=fe(null),gr=null,aa=null;function Ca(t,n,i){re(sf,n._currentValue),n._currentValue=i}function ra(t){t._currentValue=sf.current,Ht(sf)}function Gl(t,n,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===i)break;t=t.return}}function of(t,n,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var F=0;F<n.length;F++)if(E.context===n[F]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Gl(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Gl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Gl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function _r(t,n,i,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;Jn(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===We.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ds):t=[Ds])}l=l.return}return t!==null&&of(n,t,i,r),n.flags|=262144,t!==null}function Vl(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function vr(t){gr=t,aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return zm(gr,t)}function Xl(t,n){return gr===null&&vr(t),zm(t,n)}function zm(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},aa===null){if(t===null)throw Error(s(308));aa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else aa=aa.next=n;return i}var Nx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},Lx=o.unstable_scheduleCallback,Ox=o.unstable_NormalPriority,ln={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lf(){return{controller:new Nx,data:new Map,refCount:0}}function Ao(t){t.refCount--,t.refCount===0&&Lx(Ox,function(){t.controller.abort()})}function Pm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}var bo=null;function zx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ro=null,uf=0,xr=0,ss=null;function Px(t,n){if(Ro===null){var i=Ro=[];uf=0,xr=Ah(),ss={status:"pending",value:void 0,then:function(r){i.push(r)}}}return uf++,n.then(Im,Im),n}function Im(){if(--uf===0&&(bo=null,Ro!==null)){ss!==null&&(ss.status="fulfilled");var t=Ro;Ro=null,xr=0,ss=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ix(t,n){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Bm=Ct.S;Ct.S=function(t,n){if(D1=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Px(t,n),bo!==null)for(var i=Ts;i!==null;)Pm(i,bo),i=i.next;if(i=t.types,i!==null){for(var r=Ts;r!==null;)Pm(r,i),r=r.next;if(xr!==0){r=bo,r===null&&(r=bo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Bm!==null&&Bm(t,n)};var Sr=fe(null);function cf(){var t=Sr.current;return t!==null?t:qe.pooledCache}function kl(t,n){n===null?re(Sr,Sr.current):re(Sr,n.pool)}function Fm(){var t=cf();return t===null?null:{parent:ln._currentValue,pool:t}}var os=Error(s(460)),ff=Error(s(474)),Yl=Error(s(542)),ql={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Gm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(Oi,Oi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Oi,Oi);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xm(t),t}throw Mr=n,os}}function yr(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Mr=i,os):i}}var Mr=null;function Vm(){if(Mr===null)throw Error(s(459));var t=Mr;return Mr=null,t}function Xm(t){if(t===os||t===Yl)throw Error(s(483))}var ls=null,Co=0;function Wl(t){var n=Co;return Co+=1,ls===null&&(ls=[]),Gm(ls,t,n)}function wa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function jl(t,n){throw n.$$typeof===z?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function km(t){function n(Q,X){if(t){var et=Q.deletions;et===null?(Q.deletions=[X],Q.flags|=16):et.push(X)}}function i(Q,X){if(!t)return null;for(;X!==null;)n(Q,X),X=X.sibling;return null}function r(Q){for(var X=new Map;Q!==null;)Q.key===null?X.set(Q.index,Q):X.set(Q.key,Q),Q=Q.sibling;return X}function l(Q,X){return Q=na(Q,X),Q.index=0,Q.sibling=null,Q}function c(Q,X,et){return Q.index=et,t?(et=Q.alternate,et!==null?(et=et.index,et<X?(Q.flags|=2,X):et):(Q.flags|=134217730,X)):(Q.flags|=1048576,X)}function g(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function E(Q,X,et,dt){return X===null||X.tag!==6?(X=tf(et,Q.mode,dt),X.return=Q,X):(X=l(X,et),X.return=Q,X)}function F(Q,X,et,dt){var Vt=et.type;return Vt===O?(Q=ot(Q,X,et.props.children,dt,et.key),wa(Q,et),Q):X!==null&&(X.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===gt&&yr(Vt)===X.type)?(X=l(X,et.props),wa(X,et),X.return=Q,X):(X=Il(et.type,et.key,et.props,null,Q.mode,dt),wa(X,et),X.return=Q,X)}function J(Q,X,et,dt){return X===null||X.tag!==4||X.stateNode.containerInfo!==et.containerInfo||X.stateNode.implementation!==et.implementation?(X=ef(et,Q.mode,dt),X.return=Q,X):(X=l(X,et.children||[]),X.return=Q,X)}function ot(Q,X,et,dt,Vt){return X===null||X.tag!==7?(X=pr(et,Q.mode,dt,Vt),X.return=Q,X):(X=l(X,et),X.return=Q,X)}function mt(Q,X,et){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=tf(""+X,Q.mode,et),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case R:return et=Il(X.type,X.key,X.props,null,Q.mode,et),wa(et,X),et.return=Q,et;case A:return X=ef(X,Q.mode,et),X.return=Q,X;case gt:return X=yr(X),mt(Q,X,et)}if(Lt(X)||lt(X))return X=pr(X,Q.mode,et,null),X.return=Q,X;if(typeof X.then=="function")return mt(Q,Wl(X),et);if(X.$$typeof===at)return mt(Q,Xl(Q,X),et);jl(Q,X)}return null}function Z(Q,X,et,dt){var Vt=X!==null?X.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Vt!==null?null:E(Q,X,""+et,dt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case R:return et.key===Vt?F(Q,X,et,dt):null;case A:return et.key===Vt?J(Q,X,et,dt):null;case gt:return et=yr(et),Z(Q,X,et,dt)}if(Lt(et)||lt(et))return Vt!==null?null:ot(Q,X,et,dt,null);if(typeof et.then=="function")return Z(Q,X,Wl(et),dt);if(et.$$typeof===at)return Z(Q,X,Xl(Q,et),dt);jl(Q,et)}return null}function it(Q,X,et,dt,Vt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Q=Q.get(et)||null,E(X,Q,""+dt,Vt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case R:return Q=Q.get(dt.key===null?et:dt.key)||null,F(X,Q,dt,Vt);case A:return Q=Q.get(dt.key===null?et:dt.key)||null,J(X,Q,dt,Vt);case gt:return dt=yr(dt),it(Q,X,et,dt,Vt)}if(Lt(dt)||lt(dt))return Q=Q.get(et)||null,ot(X,Q,dt,Vt,null);if(typeof dt.then=="function")return it(Q,X,et,Wl(dt),Vt);if(dt.$$typeof===at)return it(Q,X,et,Xl(X,dt),Vt);jl(X,dt)}return null}function Ot(Q,X,et,dt){for(var Vt=null,Ae=null,$t=X,se=X=0,fn=null;$t!==null&&se<et.length;se++){$t.index>se?(fn=$t,$t=null):fn=$t.sibling;var be=Z(Q,$t,et[se],dt);if(be===null){$t===null&&($t=fn);break}t&&$t&&be.alternate===null&&n(Q,$t),X=c(be,X,se),Ae===null?Vt=be:Ae.sibling=be,Ae=be,$t=fn}if(se===et.length)return i(Q,$t),ve&&ia(Q,se),Vt;if($t===null){for(;se<et.length;se++)$t=mt(Q,et[se],dt),$t!==null&&(X=c($t,X,se),Ae===null?Vt=$t:Ae.sibling=$t,Ae=$t);return ve&&ia(Q,se),Vt}for($t=r($t);se<et.length;se++)fn=it($t,Q,se,et[se],dt),fn!==null&&(t&&(be=fn.alternate,be!==null&&$t.delete(be.key===null?se:be.key)),X=c(fn,X,se),Ae===null?Vt=fn:Ae.sibling=fn,Ae=fn);return t&&$t.forEach(function(ja){return n(Q,ja)}),ve&&ia(Q,se),Vt}function Wt(Q,X,et,dt){if(et==null)throw Error(s(151));for(var Vt=null,Ae=null,$t=X,se=X=0,fn=null,be=et.next();$t!==null&&!be.done;se++,be=et.next()){$t.index>se?(fn=$t,$t=null):fn=$t.sibling;var ja=Z(Q,$t,be.value,dt);if(ja===null){$t===null&&($t=fn);break}t&&$t&&ja.alternate===null&&n(Q,$t),X=c(ja,X,se),Ae===null?Vt=ja:Ae.sibling=ja,Ae=ja,$t=fn}if(be.done)return i(Q,$t),ve&&ia(Q,se),Vt;if($t===null){for(;!be.done;se++,be=et.next())be=mt(Q,be.value,dt),be!==null&&(X=c(be,X,se),Ae===null?Vt=be:Ae.sibling=be,Ae=be);return ve&&ia(Q,se),Vt}for($t=r($t);!be.done;se++,be=et.next())be=it($t,Q,se,be.value,dt),be!==null&&(t&&(fn=be.alternate,fn!==null&&$t.delete(fn.key===null?se:fn.key)),X=c(be,X,se),Ae===null?Vt=be:Ae.sibling=be,Ae=be);return t&&$t.forEach(function(_y){return n(Q,_y)}),ve&&ia(Q,se),Vt}function de(Q,X,et,dt){if(typeof et=="object"&&et!==null&&et.type===O&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case R:t:{for(var Vt=et.key;X!==null;){if(X.key===Vt){if(Vt=et.type,Vt===O){if(X.tag===7){i(Q,X.sibling),dt=l(X,et.props.children),wa(dt,et),dt.return=Q,Q=dt;break t}}else if(X.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===gt&&yr(Vt)===X.type){i(Q,X.sibling),dt=l(X,et.props),wa(dt,et),dt.return=Q,Q=dt;break t}i(Q,X);break}else n(Q,X);X=X.sibling}et.type===O?(dt=pr(et.props.children,Q.mode,dt,et.key),wa(dt,et),dt.return=Q,Q=dt):(dt=Il(et.type,et.key,et.props,null,Q.mode,dt),wa(dt,et),dt.return=Q,Q=dt)}return g(Q);case A:t:{for(Vt=et.key;X!==null;){if(X.key===Vt)if(X.tag===4&&X.stateNode.containerInfo===et.containerInfo&&X.stateNode.implementation===et.implementation){i(Q,X.sibling),dt=l(X,et.children||[]),dt.return=Q,Q=dt;break t}else{i(Q,X);break}else n(Q,X);X=X.sibling}dt=ef(et,Q.mode,dt),dt.return=Q,Q=dt}return g(Q);case gt:return et=yr(et),de(Q,X,et,dt)}if(Lt(et))return Ot(Q,X,et,dt);if(lt(et)){if(Vt=lt(et),typeof Vt!="function")throw Error(s(150));return et=Vt.call(et),Wt(Q,X,et,dt)}if(typeof et.then=="function")return de(Q,X,Wl(et),dt);if(et.$$typeof===at)return de(Q,X,Xl(Q,et),dt);jl(Q,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,X!==null&&X.tag===6?(i(Q,X.sibling),dt=l(X,et),dt.return=Q,Q=dt):(i(Q,X),dt=tf(et,Q.mode,dt),dt.return=Q,Q=dt),g(Q)):i(Q,X)}return function(Q,X,et,dt){try{Co=0;var Vt=de(Q,X,et,dt);return ls=null,Vt}catch($t){if($t===os||$t===Yl)throw $t;var Ae=Yn(29,$t,null,Q.mode);return Ae.lanes=dt,Ae.return=Q,Ae}}}var Er=km(!0),Ym=km(!1),Da=!1;function hf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ua(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Na(t,n,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Pl(t),Cm(t,null,i),n}return zl(t,r,n,i),Pl(t)}function wo(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,$(t,i)}}function pf(t,n){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=n:c=c.next=n}else l=c=n;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var mf=!1;function Do(){if(mf){var t=ss;if(t!==null)throw t}}function Uo(t,n,i,r){mf=!1;var l=t.updateQueue;Da=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var F=E,J=F.next;F.next=null,g===null?c=J:g.next=J,g=F;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=J:E.next=J,ot.lastBaseUpdate=F))}if(c!==null){var mt=l.baseState;g=0,ot=J=F=null,E=c;do{var Z=E.lane&-536870913,it=Z!==E.lane;if(it?(Te&Z)===Z:(r&Z)===Z){Z!==0&&Z===xr&&(mf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ot=t,Wt=E;Z=n;var de=i;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){mt=Ot.call(de,mt,Z);break t}mt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,Z=typeof Ot=="function"?Ot.call(de,mt,Z):Ot,Z==null)break t;mt=L({},mt,Z);break t;case 2:Da=!0}}Z=E.callback,Z!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[Z]:it.push(Z))}else it={lane:Z,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(J=ot=it,F=mt):ot=ot.next=it,g|=Z;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);ot===null&&(F=mt),l.baseState=F,l.firstBaseUpdate=J,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),Fa|=g,t.lanes=g,t.memoizedState=mt}}function qm(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Wm(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)qm(i[t],n)}var La=fe(null),Zl=fe(0);function jm(t,n){t=ca,re(Zl,t),re(La,n),ca=t|n.baseLanes}function gf(){re(Zl,ca),re(La,La.current)}function _f(){ca=Zl.current,Ht(La),Ht(Zl)}var Tn=fe(null),Nn=null;function Oa(t){var n=t.alternate;re(An,An.current&1),re(Tn,t),Nn===null&&(n===null||La.current!==null||n.memoizedState!==null)&&(Nn=t)}function vf(t){re(An,An.current),re(Tn,t),Nn===null&&(Nn=t)}function Zm(t){t.tag===22?(re(An,An.current),re(Tn,t),Nn===null&&(Nn=t)):za()}function za(){re(An,An.current),re(Tn,Tn.current)}function $n(t){Ht(Tn),Nn===t&&(Nn=null),Ht(An)}var An=fe(0);function No(t,n){re(Tn,Tn.current),re(An,n)}function xf(t){Ht(An),Ht(Tn),Nn===t&&(Nn=null)}function Kl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Gh(i)||Vh(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var sa=0,he=null,Ve=null,un=null,Ql=!1,us=!1,Tr=!1,Jl=0,Lo=0,cs=null,Bx=0;function an(){throw Error(s(321))}function Sf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!Jn(t[i],n[i]))return!1;return!0}function yf(t,n,i,r,l,c){return sa=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?N0:L0,Tr=!1,c=i(r,l),Tr=!1,us&&(c=Qm(n,i,r,l)),Km(t),c}function Km(t){Ct.H=ru;var n=Ve!==null&&Ve.next!==null;if(sa=0,un=Ve=he=null,Ql=!1,Lo=0,cs=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&Vl(t)&&(cn=!0))}function Qm(t,n,i,r){he=t;var l=0;do{if(us&&(cs=null),Lo=0,us=!1,25<=l)throw Error(s(301));if(l+=1,un=Ve=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=qx,c=n(i,r)}while(us);return c}function Fx(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?Oo(n):n,t=t.useState()[0],(Ve!==null?Ve.memoizedState:null)!==t&&(he.flags|=1024),n}function Mf(){var t=Jl!==0;return Jl=0,t}function Ef(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function Tf(t){if(Ql){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ql=!1}sa=0,un=Ve=he=null,us=!1,Lo=Jl=0,cs=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?he.memoizedState=un=t:un=un.next=t,un}function sn(){if(Ve===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Ve.next;var n=un===null?he.memoizedState:un.next;if(n!==null)un=n,Ve=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));Ve=t,t={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},un===null?he.memoizedState=un=t:un=un.next=t}return un}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(t){var n=Lo;return Lo+=1,cs===null&&(cs=[]),t=Gm(cs,t,n),n=he,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?N0:L0),t}function tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Oo(t);if(t.$$typeof===G)return;if(t.$$typeof===at)return En(t)}throw Error(s(438,String(t)))}function Af(t){var n=null,i=he.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=$l(),he.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),r=0;r<t;r++)i[r]=te;return n.index++,i}function oa(t,n){return typeof n=="function"?n(t):n}function eu(t){var n=sn();return bf(n,Ve,t)}function bf(t,n,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=g=null,F=null,J=n,ot=!1;do{var mt=J.lane&-536870913;if(mt!==J.lane?(Te&mt)===mt:(sa&mt)===mt){var Z=J.revertLane;if(Z===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),mt===xr&&(ot=!0);else if((sa&Z)===Z){J=J.next,Z===xr&&(ot=!0);continue}else mt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(E=F=mt,g=c):F=F.next=mt,he.lanes|=Z,Fa|=Z;mt=J.action,Tr&&i(c,mt),c=J.hasEagerState?J.eagerState:i(c,mt)}else Z={lane:mt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(E=F=Z,g=c):F=F.next=Z,he.lanes|=mt,Fa|=mt;J=J.next}while(J!==null&&J!==n);if(F===null?g=c:F.next=E,!Jn(c,t.memoizedState)&&(cn=!0,ot&&(i=ss,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=F,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Rf(t){var n=sn(),i=n.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=n.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);Jn(c,n.memoizedState)||(cn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),i.lastRenderedState=c}return[c,r]}function Jm(t,n,i){var r=he,l=sn(),c=ve;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=n();var g=!Jn((Ve||l).memoizedState,i);if(g&&(l.memoizedState=i,cn=!0),l=l.queue,Df(e0.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||g||un!==null&&(un.memoizedState.tag&1)!==0,fs(t?9:8,{destroy:void 0},t0.bind(null,r,l,i,n),null),t){if(r.flags|=2048,qe===null)throw Error(s(349));c||(sa&127)!==0||$m(r,n,i)}return i}function $m(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=he.updateQueue,n===null?(n=$l(),he.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function t0(t,n,i,r){n.value=i,n.getSnapshot=r,n0(n)&&i0(t)}function e0(t,n,i){return i(function(){n0(n)&&i0(t)})}function n0(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!Jn(t,i)}catch{return!0}}function i0(t){var n=dr(t,2);n!==null&&Zn(n,t,2)}function Cf(t){var n=In();if(typeof t=="function"){var i=t;if(t=i(),Tr){dn(!0);try{i()}finally{dn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},n}function a0(t,n,i,r){return t.baseState=i,bf(t,Ve,typeof r=="function"?r:oa)}function Hx(t,n,i,r,l){if(au(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Ct.T!==null?i(!0):c.isTransition=!1,r(c),i=n.pending,i===null?(c.next=n.pending=c,r0(n,c)):(c.next=i.next,n.pending=i.next=c)}}function r0(t,n){var i=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Ct.T,g={};g.types=c!==null?c.types:null,Ct.T=g;try{var E=i(l,r),F=Ct.S;F!==null&&F(g,E),s0(t,n,E)}catch(J){wf(t,n,J)}finally{c!==null&&g.types!==null&&(c.types=g.types),Ct.T=c}}else try{c=i(l,r),s0(t,n,c)}catch(J){wf(t,n,J)}}function s0(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){o0(t,n,r)},function(r){return wf(t,n,r)}):o0(t,n,i)}function o0(t,n,i){n.status="fulfilled",n.value=i,l0(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,r0(t,i)))}function wf(t,n,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,l0(n),n=n.next;while(n!==r)}t.action=null}function l0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function u0(t,n){return n}function c0(t,n){if(ve){var i=qe.formState;if(i!==null){t:{var r=he;if(ve){if(Ze){e:{for(var l=Ze,c=gi;l.nodeType!==8;){if(!c){l=null;break e}if(l=vi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=vi(l.nextSibling),r=l.data==="F!";break t}}Ra(r)}r=!1}r&&(n=i[0])}}return i=In(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:u0,lastRenderedState:n},i.queue=r,i=w0.bind(null,he,r),r.dispatch=i,r=Cf(!1),c=zf.bind(null,he,!1,r.queue),r=In(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,i=Hx.bind(null,he,l,c,i),l.dispatch=i,r.memoizedState=t,[n,i,!1]}function f0(t){var n=sn();return h0(n,Ve,t)}function h0(t,n,i){if(n=bf(t,n,u0)[0],t=eu(oa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Oo(n)}catch(g){throw g===os?Yl:g}else r=n;n=sn();var l=n.queue,c=l.dispatch;return i!==n.memoizedState&&(he.flags|=2048,fs(9,{destroy:void 0},Gx.bind(null,l,i),null)),[r,c,t]}function Gx(t,n){t.action=n}function d0(t){var n=sn(),i=Ve;if(i!==null)return h0(n,i,t);sn(),n=n.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=t,[n,r,!1]}function fs(t,n,i,r){return t={tag:t,create:i,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=$l(),he.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,n.lastEffect=t),t}function p0(){return sn().memoizedState}function nu(t,n,i,r){var l=In();he.flags|=t,l.memoizedState=fs(1|n,{destroy:void 0},i,r===void 0?null:r)}function iu(t,n,i,r){var l=sn();r=r===void 0?null:r;var c=l.memoizedState.inst;Ve!==null&&r!==null&&Sf(r,Ve.memoizedState.deps)?l.memoizedState=fs(n,c,i,r):(he.flags|=t,l.memoizedState=fs(1|n,c,i,r))}function m0(t,n){nu(8390656,8,t,n)}function Df(t,n){iu(2048,8,t,n)}function Vx(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=$l(),he.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function g0(t){var n=sn().memoizedState;return Vx({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function _0(t,n){return iu(4,2,t,n)}function v0(t,n){return iu(4,4,t,n)}function x0(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function S0(t,n,i){i=i!=null?i.concat([t]):null,iu(4,4,x0.bind(null,n,t),i)}function Uf(){}function y0(t,n){var i=sn();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&Sf(n,r[1])?r[0]:(i.memoizedState=[t,n],t)}function M0(t,n){var i=sn();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&Sf(n,r[1]))return r[0];if(r=t(),Tr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,n],r}function Nf(t,n,i){return i===void 0||(sa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=N1(),he.lanes|=t,Fa|=t,i)}function E0(t,n,i,r){return Jn(i,n)?i:La.current!==null?(t=Nf(t,i,r),Jn(t,n)||(cn=!0),t):(sa&106)===0||(sa&1073741824)!==0&&(Te&261930)===0?(cn=!0,t.memoizedState=i):(t=N1(),he.lanes|=t,Fa|=t,n)}function T0(t,n,i,r,l){var c=Tt.p;Tt.p=c!==0&&8>c?c:8;var g=Ct.T,E={};E.types=g!==null?g.types:null,Ct.T=E,zf(t,!1,n,i);try{var F=l(),J=Ct.S;if(J!==null&&J(E,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ot=Ix(F,r);zo(t,n,ot,ii(t))}else zo(t,n,r,ii(t))}catch(mt){zo(t,n,{then:function(){},status:"rejected",reason:mt},ii())}finally{Tt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Ct.T=g}}function Xx(){}function Lf(t,n,i,r){if(t.tag!==5)throw Error(s(476));var l=A0(t).queue;T0(t,l,n,V,i===null?Xx:function(){return b0(t),i(r)})}function A0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:V,baseState:V,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:V},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function b0(t){var n=A0(t);n.next===null&&(n=t.alternate.memoizedState),zo(t,n.next.queue,{},ii())}function Of(){return En(Ds)}function R0(){return sn().memoizedState}function C0(){return sn().memoizedState}function kx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ii();t=Ua(i);var r=Na(n,t,i);r!==null&&(Zn(r,n,i),wo(r,n,i)),n={cache:lf()},t.payload=n;return}n=n.return}}function Yx(t,n,i){var r=ii();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},au(t)?D0(n,i):(i=Jc(t,n,i,r),i!==null&&(Zn(i,t,r),U0(i,n,r)))}function w0(t,n,i){var r=ii();zo(t,n,i,r)}function zo(t,n,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(au(t))D0(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,Jn(E,g))return zl(t,n,l,0),qe===null&&Ol(),!1}catch{}if(i=Jc(t,n,l,r),i!==null)return Zn(i,t,r),U0(i,n,r),!0}return!1}function zf(t,n,i,r){if(r={lane:2,revertLane:Ah(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},au(t)){if(n)throw Error(s(479))}else n=Jc(t,i,r,2),n!==null&&Zn(n,t,2)}function au(t){var n=t.alternate;return t===he||n!==null&&n===he}function D0(t,n){us=Ql=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function U0(t,n,i){if((i&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,$(t,i)}}var ru={readContext:En,use:tu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},N0={readContext:En,use:tu,useCallback:function(t,n){return In().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:m0,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,nu(4194308,4,x0.bind(null,n,t),i)},useLayoutEffect:function(t,n){return nu(4194308,4,t,n)},useInsertionEffect:function(t,n){nu(4,2,t,n)},useMemo:function(t,n){var i=In();n=n===void 0?null:n;var r=t();if(Tr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,n],r},useReducer:function(t,n,i){var r=In();if(i!==void 0){var l=i(n);if(Tr){dn(!0);try{i(n)}finally{dn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Yx.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=In();return t={current:t},n.memoizedState=t},useState:function(t){t=Cf(t);var n=t.queue,i=w0.bind(null,he,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Uf,useDeferredValue:function(t,n){var i=In();return Nf(i,t,n)},useTransition:function(){var t=Cf(!1);return t=T0.bind(null,he,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var r=he,l=In();if(ve){if(i===void 0)throw Error(s(407));i=i()}else{if(i=n(),qe===null)throw Error(s(349));(Te&127)!==0||$m(r,n,i)}l.memoizedState=i;var c={value:i,getSnapshot:n};return l.queue=c,m0(e0.bind(null,r,c,t),[t]),r.flags|=2048,fs(9,{destroy:void 0},t0.bind(null,r,c,i,n),null),i},useId:function(){var t=In(),n=qe.identifierPrefix;if(ve){var i=Pi,r=zi;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Jl++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=Bx++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Of,useFormState:c0,useActionState:c0,useOptimistic:function(t){var n=In();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=zf.bind(null,he,!0,i),i.dispatch=n,[t,n]},useMemoCache:Af,useCacheRefresh:function(){return In().memoizedState=kx.bind(null,he)},useEffectEvent:function(t){var n=In(),i={impl:t};return n.memoizedState=i,function(){if((Oe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},L0={readContext:En,use:tu,useCallback:y0,useContext:En,useEffect:Df,useImperativeHandle:S0,useInsertionEffect:_0,useLayoutEffect:v0,useMemo:M0,useReducer:eu,useRef:p0,useState:function(){return eu(oa)},useDebugValue:Uf,useDeferredValue:function(t,n){var i=sn();return E0(i,Ve.memoizedState,t,n)},useTransition:function(){var t=eu(oa)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:Jm,useId:R0,useHostTransitionStatus:Of,useFormState:f0,useActionState:f0,useOptimistic:function(t,n){var i=sn();return a0(i,Ve,t,n)},useMemoCache:Af,useCacheRefresh:C0,useEffectEvent:g0},qx={readContext:En,use:tu,useCallback:y0,useContext:En,useEffect:Df,useImperativeHandle:S0,useInsertionEffect:_0,useLayoutEffect:v0,useMemo:M0,useReducer:Rf,useRef:p0,useState:function(){return Rf(oa)},useDebugValue:Uf,useDeferredValue:function(t,n){var i=sn();return Ve===null?Nf(i,t,n):E0(i,Ve.memoizedState,t,n)},useTransition:function(){var t=Rf(oa)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:Jm,useId:R0,useHostTransitionStatus:Of,useFormState:d0,useActionState:d0,useOptimistic:function(t,n){var i=sn();return Ve!==null?a0(i,Ve,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Af,useCacheRefresh:C0,useEffectEvent:g0};function Pf(t,n,i,r){n=t.memoizedState,i=i(r,n),i=i==null?n:L({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var If={enqueueSetState:function(t,n,i){t=t._reactInternals;var r=ii(),l=Ua(r);l.payload=n,i!=null&&(l.callback=i),n=Na(t,l,r),n!==null&&(Zn(n,t,r),wo(n,t,r))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var r=ii(),l=Ua(r);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Na(t,l,r),n!==null&&(Zn(n,t,r),wo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ii(),r=Ua(i);r.tag=2,n!=null&&(r.callback=n),n=Na(t,r,i),n!==null&&(Zn(n,t,i),wo(n,t,i))}};function O0(t,n,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!yo(i,r)||!yo(l,c):!0}function z0(t,n,i,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==t&&If.enqueueReplaceState(n,n.state,null)}function Ar(t,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(t=t.defaultProps){i===n&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function P0(t){Ll(t)}function I0(t){console.error(t)}function B0(t){Ll(t)}function su(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function F0(t,n,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Bf(t,n,i){return i=Ua(i),i.tag=3,i.payload={element:null},i.callback=function(){su(t,n)},i}function H0(t){return t=Ua(t),t.tag=3,t}function G0(t,n,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){F0(n,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){F0(n,i,r),typeof l!="function"&&(Ha===null?Ha=new Set([this]):Ha.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Wx(t,n,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&_r(n,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Ru():i.alternate===null&&rn===0&&(rn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===ql?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),Mh(t,r,l)),!1;case 22:return i.flags|=65536,r===ql?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),Mh(t,r,l)),!1}throw Error(s(435,i.tag))}return Mh(t,r,l),Ru(),!1}if(ve)return n=Tn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==af&&(t=Error(s(422),{cause:r}),To(di(t,i)))):(r!==af&&(n=Error(s(423),{cause:r}),To(di(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=di(r,i),l=Bf(t.stateNode,r,l),pf(t,l),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=di(c,i),Xo===null?Xo=[c]:Xo.push(c),rn!==4&&(rn=2),n===null)return!0;r=di(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Bf(i.stateNode,r,t),pf(i,t),!1;case 1:if(n=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ha===null||!Ha.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=H0(l),G0(l,t,i,r),pf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Ff=Error(s(461)),cn=!1;function mn(t,n,i,r){n.child=t===null?Ym(n,null,i,r):Er(n,t.child,i,r)}function V0(t,n,i,r,l){i=i.render;var c=n.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return vr(n),r=yf(t,n,i,g,c,l),E=Mf(),t!==null&&!cn?(Ef(t,n,l),la(t,n,l)):(ve&&E&&Fl(n),n.flags|=1,mn(t,n,r,l),n.child)}function X0(t,n,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!$c(c)&&c.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=c,k0(t,n,c,r,l)):(t=Il(i.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Wf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:yo,i(g,r)&&t.ref===n.ref)return la(t,n,l)}return n.flags|=1,t=na(c,r),t.ref=n.ref,t.return=n,n.child=t}function k0(t,n,i,r,l){if(t!==null){var c=t.memoizedProps;if(yo(c,r)&&t.ref===n.ref)if(cn=!1,n.pendingProps=r=c,Wf(t,l))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,la(t,n,l)}return Hf(t,n,i,r,l)}function Y0(t,n,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return q0(t,n,c,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&kl(n,c!==null?c.cachePool:null),c!==null?jm(n,c):gf(),Zm(n);else return r=n.lanes=536870912,q0(t,n,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(kl(n,c.cachePool),jm(n,c),za(),n.memoizedState=null):(t!==null&&kl(n,null),gf(),za());return mn(t,n,l,i),n.child}function Po(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function q0(t,n,i,r,l){var c=cf();return c=c===null?null:{parent:ln._currentValue,pool:c},n.memoizedState={baseLanes:i,cachePool:c},t!==null&&kl(n,null),gf(),Zm(n),t!==null&&_r(t,n,r,!0),n.childLanes=l,null}function ou(t,n){return n=lu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function W0(t,n,i){return Er(n,t.child,null,i),t=ou(n,n.pendingProps),t.flags|=2,$n(n),n.memoizedState=null,t}function jx(t,n,i){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=ou(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Po(null,t);if(vf(n),(t=Ze)?(t=xg(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Aa!==null?{id:zi,overflow:Pi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=n,n.child=i,xn=n,Ze=null)):t=null,t===null)throw Ra(n);return n.lanes=536870912,null}return ou(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(vf(n),l)if(n.flags&256)n.flags&=-257,n=W0(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||_r(t,n,i,!1),l=(i&t.childLanes)!==0,cn||l){if(La.current===null){if(r=qe,r!==null&&(g=ut(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,dr(t,g),Zn(r,t,g),Ff;Ru()}n=W0(t,n,i)}else t=c.treeContext,Ze=vi(g.nextSibling),xn=n,ve=!0,ba=null,gi=!1,t!==null&&Lm(n,t),n=ou(n,r),n.flags|=134221824;return n}return t=na(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function hs(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Hf(t,n,i,r,l){return vr(n),i=yf(t,n,i,r,void 0,l),r=Mf(),t!==null&&!cn?(Ef(t,n,l),la(t,n,l)):(ve&&r&&Fl(n),n.flags|=1,mn(t,n,i,l),n.child)}function j0(t,n,i,r,l,c){return vr(n),n.updateQueue=null,i=Qm(n,r,i,l),Km(t),r=Mf(),t!==null&&!cn?(Ef(t,n,c),la(t,n,c)):(ve&&r&&Fl(n),n.flags|=1,mn(t,n,i,c),n.child)}function Z0(t,n,i,r,l){if(vr(n),n.stateNode===null){var c=ns,g=i.contextType;typeof g=="object"&&g!==null&&(c=En(g)),c=new i(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=If,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},hf(n),g=i.contextType,c.context=typeof g=="object"&&g!==null?En(g):ns,c.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Pf(n,i,g,r),c.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&If.enqueueReplaceState(c,c.state,null),Uo(n,r,c,l),Do(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,F=Ar(i,E);c.props=F;var J=c.context,ot=i.contextType;g=ns,typeof ot=="object"&&ot!==null&&(g=En(ot));var mt=i.getDerivedStateFromProps;ot=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||J!==g)&&z0(n,c,r,g),Da=!1;var Z=n.memoizedState;c.state=Z,Uo(n,r,c,l),Do(),J=n.memoizedState,E||Z!==J||Da?(typeof mt=="function"&&(Pf(n,i,mt,r),J=n.memoizedState),(F=Da||O0(n,i,F,r,Z,J,g))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),c.props=r,c.state=J,c.context=g,r=F):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,df(t,n),g=n.memoizedProps,ot=Ar(i,g),c.props=ot,mt=n.pendingProps,Z=c.context,J=i.contextType,F=ns,typeof J=="object"&&J!==null&&(F=En(J)),E=i.getDerivedStateFromProps,(J=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==mt||Z!==F)&&z0(n,c,r,F),Da=!1,Z=n.memoizedState,c.state=Z,Uo(n,r,c,l),Do();var it=n.memoizedState;g!==mt||Z!==it||Da||t!==null&&t.dependencies!==null&&Vl(t.dependencies)?(typeof E=="function"&&(Pf(n,i,E,r),it=n.memoizedState),(ot=Da||O0(n,i,ot,r,Z,it,F)||t!==null&&t.dependencies!==null&&Vl(t.dependencies))?(J||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,F),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,F)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),c.props=r,c.state=it,c.context=F,r=ot):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,hs(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Er(n,t.child,null,l),n.child=Er(n,null,i,l)):mn(t,n,i,l),n.memoizedState=c.state,t=n.child):t=la(t,n,l),t}function K0(t,n,i,r){return mr(),n.flags|=256,mn(t,n,i,r),n.child}var Gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vf(t){return{baseLanes:t,cachePool:Fm()}}function Xf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ni),t}function Q0(t,n,i){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(l?Oa(n):za(),(t=Ze)?(t=xg(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Aa!==null?{id:zi,overflow:Pi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=n,n.child=i,xn=n,Ze=null)):t=null,t===null)throw Ra(n);return Vh(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(za(),l=n.mode,c=lu({mode:"hidden",children:c},l),r=pr(r,l,i,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=Vf(i),r.childLanes=Xf(t,g,i),n.memoizedState=Gf,Po(null,r)):(Oa(n),kf(n,c))}var E=t.memoizedState;if(E!==null){var F=E.dehydrated;if(F!==null)return Zx(t,n,c,g,r,F,E,i)}return l?(za(),l=r.fallback,c=n.mode,E=t.child,F=E.sibling,r=na(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,F!==null?l=na(F,l):(l=pr(l,c,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Po(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Vf(i):(c=l.cachePool,c!==null?(E=ln._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Fm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Xf(t,g,i),n.memoizedState=Gf,Po(t.child,r)):(Oa(n),i=t.child,t=i.sibling,i=na(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=i,n.memoizedState=null,i)}function kf(t,n){return n=lu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function lu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function uu(t,n,i){return Er(n,t.child,null,i),t=kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zx(t,n,i,r,l,c,g,E){if(i)return n.flags&256?(Oa(n),n.flags&=-257,uu(t,n,E)):n.memoizedState!==null?(za(),n.child=t.child,n.flags|=128,null):(za(),c=l.fallback,g=n.mode,l=lu({mode:"visible",children:l.children},g),c=pr(c,g,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Er(n,t.child,null,E),l=n.child,l.memoizedState=Vf(E),l.childLanes=Xf(t,r,E),n.memoizedState=Gf,Po(null,l));if(Oa(n),Vh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,To({value:l,source:null,stack:null})),uu(t,n,E)}if(cn||_r(t,n,E,!1),r=(E&t.childLanes)!==0,cn||r){if(La.current!==null)return uu(t,n,E);if(r=qe,r!==null&&(l=ut(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,dr(t,l),Zn(r,t,l),Ff;return Gh(c)||Ru(),uu(t,n,E)}return Gh(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Ze=vi(c.nextSibling),xn=n,ve=!0,ba=null,gi=!1,t!==null&&Lm(n,t),n=kf(n,l.children),n.flags|=134221824,n)}function J0(t,n,i){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Gl(t.return,n,i)}function $0(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Kl(i)===null&&(n=t),t=t.sibling}return n}function cu(t,n,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Yf(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function qf(t,n,i){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=An.current;if(n.flags&128)return No(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,No(n,g),l==="backwards"&&t!==null?(Yf(t),mn(t,n,r,i),Yf(t)):mn(t,n,r,i),r=ve?Eo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&J0(t,i,n);else if(t.tag===19)J0(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=$0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,Yf(n)),cu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}cu(n,!0,i,null,c,r);break;case"together":cu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:i=$0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),cu(n,!1,l,i,c,r)}return n.child}function t1(t,n,i){var r=n.pendingProps;return Ca(n,n.type,r.value),mn(t,n,r.children,i),n.child}function la(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Fa|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(_r(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,i=na(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=na(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Wf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Vl(t)))}function Kx(t,n,i){switch(n.tag){case 3:I(n,n.stateNode.containerInfo),Ca(n,ln,t.memoizedState.cache),mr();break;case 27:case 5:rt(n);break;case 4:I(n,n.stateNode.containerInfo);break;case 10:Ca(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,vf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Oa(n),n.flags|=128,null;r=_r(t,n,i,!1);var l=n.child.childLanes;return r||(i&l)!==0?Q0(t,n,i):(Oa(n),t=la(t,n,i),t!==null?t.sibling:null)}Oa(n);break;case 19:if(n.flags&128)return qf(t,n,i);if(l=(t.flags&128)!==0,r=(i&n.childLanes)!==0,r||(_r(t,n,i,!1),r=(i&n.childLanes)!==0),l){if(r)return qf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),No(n,An.current),r)break;return null;case 22:return n.lanes=0,Y0(t,n,i,n.pendingProps);case 24:Ca(n,ln,t.memoizedState.cache)}return la(t,n,i)}function e1(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!Wf(t,i)&&(n.flags&128)===0)return cn=!1,Kx(t,n,i);cn=(t.flags&131072)!==0}else cn=!1,ve&&(n.flags&1048576)!==0&&Nm(n,Eo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=yr(n.elementType),n.type=t,typeof t=="function")$c(t)?(r=Ar(t,r),n.tag=1,n=Z0(null,n,t,r,i)):(n.tag=0,n=Hf(null,n,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=V0(null,n,t,r,i);break t}else if(l===_t){n.tag=14,n=X0(null,n,t,r,i);break t}else if(l===at){n.tag=10,n.type=t,n=t1(null,n,i);break t}}throw n=Rt(t)||t,Error(s(306,n,""))}}return n;case 0:return Hf(t,n,n.type,n.pendingProps,i);case 1:return r=n.type,l=Ar(r,n.pendingProps),Z0(t,n,r,l,i);case 3:t:{if(I(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,df(t,n),Uo(n,r,null,i);var g=n.memoizedState;if(r=g.cache,Ca(n,ln,r),r!==c.cache&&of(n,[ln],i,!0),Do(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=K0(t,n,r,i);break t}else if(r!==l){l=di(Error(s(424)),n),To(l),n=K0(t,n,r,i);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ze=vi(t.firstChild),xn=n,ve=!0,ba=null,gi=!0,i=Ym(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(mr(),r===l){n=la(t,n,i);break t}mn(t,n,r,i)}n=n.child}return n;case 26:return hs(t,n),t===null?(i=bg(n.type,null,n.pendingProps,null))?n.memoizedState=i:ve||(n.stateNode=rg(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=bg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return rt(n),t===null&&ve&&(r=n.stateNode=Mg(n.type,n.pendingProps,Ye.current),xn=n,gi=!0,l=Ze,Xa(n.type)?(Xh=l,Ze=vi(r.firstChild)):Ze=l),mn(t,n,n.pendingProps.children,i),hs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((l=r=Ze)&&(r=kS(r,n.type,n.pendingProps,gi),r!==null?(n.stateNode=r,xn=n,Ze=vi(r.firstChild),gi=!1,l=!0):l=!1),l||Ra(n)),rt(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Oh(l,c)?r=null:g!==null&&Oh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=yf(t,n,Fx,null,null,i),Ds._currentValue=l),hs(t,n),mn(t,n,r,i),n.child;case 6:return t===null&&ve&&((t=i=Ze)&&(i=YS(i,n.pendingProps,gi),i!==null?(n.stateNode=i,xn=n,Ze=null,t=!0):t=!1),t||Ra(n)),null;case 13:return Q0(t,n,i);case 4:return I(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Er(n,null,r,i):mn(t,n,r,i),n.child;case 11:return V0(t,n,n.type,n.pendingProps,i);case 7:return r=n.pendingProps,hs(t,n),mn(t,n,r,i),n.child;case 8:return mn(t,n,n.pendingProps.children,i),n.child;case 12:return mn(t,n,n.pendingProps.children,i),n.child;case 10:return t1(t,n,i);case 9:return l=n.type._context,r=n.pendingProps.children,vr(n),l=En(l),r=r(l),n.flags|=1,mn(t,n,r,i),n.child;case 14:return X0(t,n,n.type,n.pendingProps,i);case 15:return k0(t,n,n.type,n.pendingProps,i);case 19:return qf(t,n,i);case 31:return jx(t,n,i);case 22:return Y0(t,n,i,n.pendingProps);case 24:return vr(n),r=En(ln),t===null?(l=cf(),l===null&&(l=qe,c=lf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),n.memoizedState={parent:r,cache:l},hf(n),Ca(n,ln,l)):((t.lanes&i)!==0&&(df(t,n),Uo(n,null,null,i),Do()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ca(n,ln,r)):(r=c.cache,Ca(n,ln,r),r!==l.cache&&of(n,[ln],i,!0))),mn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Fl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:hs(t,n),mn(t,n,r.children,i),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ua(t){t.flags|=4}function jf(t,n,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Dg(n,r):Dg(n,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(P1())t.flags|=8192;else throw Mr=ql,ff}else t.flags&=-16777217}function n1(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ug(n))if(P1())t.flags|=8192;else throw Mr=ql,ff}function fu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?El():536870912,t.lanes|=n,_s|=n)}function Io(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,n}function Qx(t,n,i){var r=n.pendingProps;switch(nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return i=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ra(ln),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(rs(n)?ua(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,rf())),Ke(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ua(n),c!==null?(Ke(n),n1(n,c)):(Ke(n),jf(n,l,null,r,i))):c?c!==t.memoizedState?(ua(n),Ke(n),n1(n,c)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ua(n),Ke(n),jf(n,l,t,r,i)),null;case 27:if(pt(n),i=Ye.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=Ft.current,rs(n)?Om(n):(t=Mg(l,r,i),n.stateNode=t,ua(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(c=Ft.current,rs(n))Om(n);else{var g=jo(Ye.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Ut]=n,c[qt]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Rn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ua(n)}}return Ke(n),n.subtreeFlags&=-33554433,jf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ye.current,rs(n)){if(t=n.stateNode,i=n.memoizedProps,r=null,l=xn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||eg(t.nodeValue,i)),t||Ra(n,!0)}else t=jo(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return Ke(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(r=rs(n),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else i=rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=rs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),l=!1}else l=rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),fu(n,n.updateQueue),Ke(n),null);case 4:return T(),t===null&&wh(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return ra(n.type),Ke(n),null;case 19:if(xf(n),r=n.memoizedState,r===null)return Ke(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)Io(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Kl(t),c!==null){for(n.flags|=128,Io(r,!1),t=c.updateQueue,n.updateQueue=t,fu(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)wm(i,t),i=i.sibling;return No(n,An.current&1|2),ve&&ia(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Eu&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304)}else{if(!l)if(t=Kl(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,fu(n,t),Io(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ve)return Ke(n),null}else 2*Y()-r.renderingStartTime>Eu&&i!==536870912&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ve?No(n,c):(i=c,re(Tn,n),re(An,i),Nn===null&&(Nn=n)),ve&&ia(n,r.treeForkCount),t}return Ke(n),null;case 22:case 23:return $n(n),_f(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),i=n.updateQueue,i!==null&&fu(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),t!==null&&Ht(Sr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),ra(ln),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(s(156,n.tag))}function Jx(t,n){switch(nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ra(ln),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(s(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if($n(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return xf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ra(n.type),null;case 22:case 23:return $n(n),_f(),t!==null&&Ht(Sr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ra(ln),null;case 25:return null;default:return null}}function i1(t,n){switch(nf(n),n.tag){case 3:ra(ln),T();break;case 26:case 27:case 5:pt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:xf(n);break;case 10:ra(n.type);break;case 22:case 23:$n(n),_f(),t!==null&&Ht(Sr);break;case 24:ra(ln)}}function Bo(t,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Fe(n,n.return,E)}}function Pa(t,n,i){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=n;var F=i,J=E;try{J()}catch(ot){Fe(l,F,ot)}}}r=r.next}while(r!==c)}}catch(ot){Fe(n,n.return,ot)}}function a1(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{Wm(n,i)}catch(r){Fe(t,t.return,r)}}}function r1(t,n,i){i.props=Ar(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Fe(t,n,r)}}function Ii(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ta(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=hg(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new ai(t);p(t.child,!1,VS,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Fe(t,n,E)}}function bn(t,n){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Fe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Fe(t,n,l)}else i.current=null}function hu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)vg(t.stateNode,n[i])}function s1(t){for(var n=t.return;n!==null&&(Kf(n)&&vg(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(Kf(n)&&XS(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function Zf(t){return t.tag===5||t.tag===3||t.tag===27}function Kf(t){return t&&t.tag===7&&t.stateNode!==null}function Qf(t){var n=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Fe(t,t.return,l)}}function Jf(t,n,i){try{var r=t.stateNode;TS(r,t.type,i,n),r[qt]=n}catch(l){Fe(t,t.return,l)}}function o1(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Xa(t.type)||t.tag===4}function $f(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||o1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Xa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function th(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Oi)),hu(t,r),De=!0;else if(l!==4&&(l===27&&(hu(t,r),r=null,Xa(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(th(t,n,i,r),t=t.sibling;t!==null;)th(t,n,i,r),t=t.sibling}function du(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),hu(t,r),De=!0;else if(l!==4&&(l===27&&(hu(t,r),r=null,Xa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(du(t,n,i,r),t=t.sibling;t!==null;)du(t,n,i,r),t=t.sibling}function l1(t){var n=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Rn(n,r,i),n[Ut]=t,n[qt]=i}catch(c){Fe(t,t.return,c)}}var pu=!1,ti=null;function u1(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pu=!0)}var Bi=null;function c1(){var t=Bi;return Bi=null,t}var qn=0;function ds(t,n,i,r,l){return qn=0,f1(t.child,n,i,r,l)}function f1(t,n,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Ih(g);r.push(E),E.view&&(c=!0)}else c||Ih(g).view&&(c=!0);pu=!0,cg(g,qn===0?n:n+"_"+qn,i),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||f1(t.child,n,i,r,l)&&(c=!0));t=t.sibling}return c}function Fi(t,n){for(;t!==null;)t.tag===5?fg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Fi(t.child,n)),t=t.sibling}function mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var i=n.name;n=ea(n.default,n.share),n!=="none"&&(ds(t,i,n,null,!1)||Fi(t.child,!1))}t=t.sibling}}function eh(t,n){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ta(r,i),c=ea(r.default,i.paired?r.share:r.enter);c!=="none"?ds(t,l,c,null,!1)?(mu(t),i.paired||n||ys(t,r.onEnter)):Fi(t.child,!1):mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)eh(t,n),t=t.sibling;else mu(t)}function nh(t){if(ti!==null&&ti.size!==0){var n=ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=ea(i.default,i.share);if(c!=="none"&&(ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,ys(t,i.onShare)):Fi(t.child,!1)),n.delete(r),n.size===0)break}}}nh(t)}t=t.sibling}}}function ih(t){if(t.tag===30){var n=t.memoizedProps,i=ta(n,t.stateNode),r=ti!==null?ti.get(i):void 0,l=ea(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ti.delete(i),ys(t,n.onShare)):ys(t,n.onExit):Fi(t.child,!1)),ti!==null&&nh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ih(t),t=t.sibling;else ti!==null&&nh(t)}function h1(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=ta(n,t.stateNode);n=ea(n.default,n.update),t.flags&=-5,n!=="none"&&ds(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&h1(t);t=t.sibling}}function ah(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Fi(t.child,!1))}ah(t)}t=t.sibling}}function gu(t){if(t.tag===30)t.stateNode.paired=null,Fi(t.child,!1),ah(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gu(t),t=t.sibling;else ah(t)}function d1(t){for(t=t.child;t!==null;)t.tag===30?Fi(t.child,!1):(t.subtreeFlags&33554432)!==0&&d1(t),t=t.sibling}function rh(t,n,i,r,l,c,g){for(var E=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(c!==null&&qn<c.length){var J=c[qn],ot=Ih(F);(J.view||ot.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(ot.clip)mt=!0;else{mt=J.rect;var Z=ot.rect;mt=mt.y!==Z.y||mt.x!==Z.x||mt.height!==Z.height||mt.width!==Z.width}mt&&(t.flags|=4),ot.abs?ot=!J.abs:(J=J.rect,ot=ot.rect,ot=J.height!==ot.height||J.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&cg(F,qn===0?i:i+"_"+qn,l),E&&(t.flags&4)!==0||(Bi===null&&(Bi=[]),Bi.push(F,qn===0?r:r+"_"+qn,n.memoizedProps)),qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:rh(t,n.child,i,r,l,c,g)&&(E=!0));n=n.sibling}return E}function p1(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ta(i,r),c=ea(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;qn=0,l=rh(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&ys(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&p1(t);t=t.sibling}}var Sn=!1,Ie=!1,Hi=!1,sh=!1,m1=typeof WeakSet=="function"?WeakSet:Set,yn=null,Gi=!1,Ho=!1,_u=!1,oh=!1;function $x(t,n,i){if(t=t.containerInfo,Nh=Us,t=xm(t),qc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,F=-1,J=-1,ot=0,mt=0,Z=t,it=null;e:for(;;){for(var Ot;Z!==r||c!==0&&Z.nodeType!==3||(F=E+c),Z!==g||l!==0&&Z.nodeType!==3||(J=E+l),Z.nodeType===3&&(E+=Z.nodeValue.length),(Ot=Z.firstChild)!==null;)it=Z,Z=Ot;for(;;){if(Z===t)break e;if(it===r&&++ot===c&&(F=E),it===g&&++mt===l&&(J=E),(Ot=Z.nextSibling)!==null)break;Z=it,it=Z.parentNode}Z=Ot}r=F===-1||J===-1?null:{start:F,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Lh={focusedElem:t,selectionRange:r},Us=!1,i=(i&335544064)===i,yn=n,n=i?9270:1024;yn!==null;){if(t=yn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&ih(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&u1(t),vu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&ih(r),vu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&u1(t),vu(i);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,yn=r):(i&&h1(t),vu(i))}}ti=null}function vu(t){for(;yn!==null;){var n=yn,i=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Ar(n.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Fe(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,i=r.nodeType,i===9)Hh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Hh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ta(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=ea(l.default,l.update),l!=="none"&&ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,yn=r;break}yn=n.return}}function g1(t,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Vi(t,i),r&4&&Bo(5,i);break;case 1:if(Vi(t,i),r&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(g){Fe(i,i.return,g)}else{var l=Ar(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Fe(i,i.return,g)}}r&64&&a1(i),r&512&&Ii(i,i.return);break;case 3:if(Vi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Wm(t,n)}catch(g){Fe(i,i.return,g)}}break;case 27:n===null&&r&4&&l1(i);case 26:case 5:Vi(t,i),n===null&&r&4&&Qf(i),r&512&&Ii(i,i.return);break;case 12:Vi(t,i);break;case 31:Vi(t,i),r&4&&S1(t,i);break;case 13:Vi(t,i),r&4&&y1(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=fS.bind(null,i),qS(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=Sn,l=Ie,Sn=r,(Ie=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ti(t,i,r)):Vi(t,i),Sn=n,Ie=l}break;case 30:Vi(t,i),r&512&&Ii(i,i.return);break;case 7:r&512&&Ii(i,i.return);default:Vi(t,i)}}function lh(t,n){for(t=t.child;t!==null;)_1(t,n),t=t.sibling}function _1(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(F){Fe(t,t.return,F)}uh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(F){Fe(t,t.return,F)}break;case 18:try{var E=t.stateNode;n?ug(E,!0):ug(t.stateNode,!1)}catch(F){Fe(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&lh(t,n);break;default:lh(t,n)}}function uh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=n;switch(i.tag){case 4:_1(i,r);break t;case 22:i.memoizedState===null&&uh(i,r);break t;default:uh(i,r)}}t=t.sibling}}function v1(t){var n=t.alternate;n!==null&&(t.alternate=null,v1(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Wn=!1;function Mi(t,n,i){for(i=i.child;i!==null;)x1(t,n,i),i=i.sibling}function x1(t,n,i){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ee,i)}catch{}switch(i.tag){case 26:Ie||bn(i,n),Mi(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ie&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ie||bn(i,n),Fo(i);var r=$e,l=Wn;Xa(i.type)&&($e=i.stateNode,Wn=!1),Mi(t,n,i),Eg(i.stateNode,i.type,i.memoizedProps),$e=r,Wn=l;break;case 5:Ie||bn(i,n),Fo(i);case 6:if(i.tag===6&&Fo(i),r=$e,l=Wn,$e=null,Mi(t,n,i),$e=r,Wn=l,$e!==null)if(Wn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),De=!0}catch(c){Fe(i,n,c)}else try{$e.removeChild(i.stateNode),De=!0}catch(c){Fe(i,n,c)}break;case 18:$e!==null&&(Wn?(t=$e,lg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ns(t)):lg($e,i.stateNode));break;case 4:r=$e,l=Wn,$e=i.stateNode.containerInfo,Wn=!0,Mi(t,n,i),$e=r,Wn=l;break;case 0:case 11:case 14:case 15:Pa(2,i,n),Ie||Pa(4,i,n),Mi(t,n,i);break;case 1:Ie||(bn(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&r1(i,n,r)),Mi(t,n,i);break;case 21:Mi(t,n,i);break;case 22:Ie=(r=Ie)||i.memoizedState!==null,Mi(t,n,i),Ie=r;break;case 30:bn(i,n),Mi(t,n,i);break;case 7:Ie||bn(i,n),Mi(t,n,i);break;default:Mi(t,n,i)}}function S1(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ns(t)}catch(i){Fe(n,n.return,i)}}}function y1(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ns(t)}catch(i){Fe(n,n.return,i)}}function tS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new m1),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new m1),n;default:throw Error(s(435,t.tag))}}function xu(t,n){var i=tS(t);n.forEach(function(r){if(!i.has(r)){i.add(r);var l=hS.bind(null,t,r);r.then(l,l)}})}function Bn(t,n,i){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=n,F=E;t:for(;F!==null;){switch(F.tag){case 27:if(Xa(F.type)){$e=F.stateNode,Wn=!1;break t}break;case 5:$e=F.stateNode,Wn=!1;break t;case 3:case 4:$e=F.stateNode.containerInfo,Wn=!0;break t}F=F.return}if($e===null)throw Error(s(160));x1(g,E,c),$e=null,Wn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)M1(n,t,i),n=n.sibling}var Ei=null;function M1(t,n,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Bn(n,t,i),Fn(t),l&4&&(Pa(3,t,t.return),Bo(3,t),Pa(5,t,t.return));break;case 1:Bn(n,t,i),Fn(t),l&512&&(Ie||r===null||bn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(c=Ei,Bn(n,t,i),Fn(t),l&512&&(Ie||r===null||bn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=rg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ne]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Rn(r,n,i),r[Ut]=t,we(r),n=r;break t;case"link":if(c=wg("link","href",l).get(n+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(n),Rn(r,n,i),l.head.appendChild(r);break;case"meta":if(c=wg("meta","content",l).get(n+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(n),Rn(r,n,i),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,we(r),n=r}t.stateNode=n}else Sn||Wh(c,t.type,t.stateNode);else t.stateNode=Cg(c,i,t.memoizedProps);else l!==i?(l===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,i===null?Sn||Wh(c,t.type,t.stateNode):Cg(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Jf(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(n,t,i),Fn(t),l&512&&(Ie||r===null||bn(r,r.return)),r!==null&&l&4&&Jf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Hi,Hi=!1,Bn(n,t,i),Hi=c,Fn(t),l&512&&(Ie||r===null||bn(r,r.return)),t.flags&32){n=t.stateNode;try{Zr(n,""),De=!0}catch(ot){Fe(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Jf(t,n,r!==null?r.memoizedProps:n)),l&1024&&(sh=!0);break;case 6:if(Bn(n,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,De=!0}catch(ot){Fe(t,t.return,ot)}}break;case 3:if(De=!1,Ou=null,c=Ei,Ei=Zo(n.containerInfo),Bn(n,t,i),Ei=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ns(n.containerInfo)}catch(ot){Fe(t,t.return,ot)}sh&&(sh=!1,E1(t)),De=!1;break;case 4:l=Hi,Hi=Sn,r=Xp(),c=Ei,Ei=Zo(t.stateNode.containerInfo),Bn(n,t,i),Fn(t),Ei=c,De&&Ho&&(_u=!0),De=r,Hi=l;break;case 12:Bn(n,t,i),Fn(t);break;case 31:Bn(n,t,i),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 13:Bn(n,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mu=Y()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Sn,F=Ie,J=Hi;Sn=E||c,Hi=J||c,Ie=F||g,Bn(n,t,i),Ie=F,Hi=J,Sn=E,Fn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||Sn||Ie||(n=g||Ie,i=Sn,r=Ie,Sn=c||Sn,Ie=n,Ia(t,2),Sn=i,Ie=r),!c&&Hi||lh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,xu(t,i))));break;case 19:Bn(n,t,i),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 30:l&512&&(Ie||r===null||bn(r,r.return)),l=Xp(),c=Ho,g=(i&335544064)===i,E=t.memoizedProps,Ho=g&&ea(E.default,E.update)!=="none",Bn(n,t,i),Fn(t),g&&r!==null&&De&&(t.flags|=4),Ho=c,De=l;break;case 21:break;case 7:l&512&&(Ie||r===null||bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(n,t,i),Fn(t)}}function Fn(t){var n=t.flags;if(n&2){try{for(var i,r=t.return;r!==null;){if(o1(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Kf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Zf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,F=$f(t);du(t,F,E,g);break;case 5:var J=i.stateNode;i.flags&32&&(Zr(J,""),i.flags&=-33);var ot=$f(t);du(t,ot,J,g);break;case 3:case 4:var mt=i.stateNode.containerInfo,Z=$f(t);th(t,Z,mt,g);break;default:throw Error(s(161))}}catch(it){Fe(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function E1(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;E1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Us=!0,n.reset(),Us=!1),t=t.sibling}}function ps(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)T1(n,t),n=n.sibling;else p1(n)}function T1(t,n){var i=t.alternate;if(i===null)eh(t,!1);else switch(t.tag){case 3:if(oh=Gi=!1,c1(),ps(n,t),!Gi&&!_u){if(t=Bi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];fg(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),oh=!0}Bi=null;break;case 5:ps(n,t);break;case 4:r=Gi,Gi=!1,ps(n,t),Gi&&(_u=!0),Gi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?eh(t,!1):ps(n,t));break;case 30:r=Gi,l=c1(),Gi=!1,ps(n,t),Gi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ta(c,g),g=ta(i.memoizedProps,g);var E=ea(c.default,c.update);E==="none"?n=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,qn=0,n=rh(t,i,n,g,E,c,!0),qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(ys(t,t.memoizedProps.onUpdate),Bi=l):l!==null&&(l.push.apply(l,Bi),Bi=l),Gi=(t.flags&32)!==0?!0:r;break;default:ps(n,t)}}function Vi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)g1(t,n.alternate,n),n=n.sibling}function Ia(t,n){for(t=t.child;t!==null;){var i=t,r=n;switch(i.tag){case 0:case 11:case 14:case 15:Pa(4,i,i.return),Ia(i,r);break;case 1:bn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&r1(i,i.return,l),Ia(i,r);break;case 27:(r&2)!==0&&Eg(i.stateNode,i.type,i.memoizedProps);case 5:bn(i,i.return),i.tag!==5&&i.tag!==27||Fo(i),Ia(i,r);break;case 6:Fo(i);break;case 26:bn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),Ia(i,r);break;case 22:i.memoizedState===null&&Ia(i,r);break;case 30:bn(i,i.return),Ia(i,r);break;case 7:bn(i,i.return);default:Ia(i,r)}t=t.sibling}}function Ti(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ti(l,c,i),Bo(4,c);break;case 1:if(Ti(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Fe(r,r.return,ot)}if(r=c,l=r.updateQueue,l!==null){var F=r.stateNode;try{var J=l.shared.hiddenCallbacks;if(J!==null)for(l.shared.hiddenCallbacks=null,l=0;l<J.length;l++)qm(J[l],F)}catch(ot){Fe(r,r.return,ot)}}E&&g&64&&a1(c),Ii(c,c.return);break;case 27:(i&2)!==0&&l1(c);case 5:c.tag!==5&&c.tag!==27||s1(c),Ti(l,c,i),E&&r===null&&g&4&&Qf(c),Ii(c,c.return);break;case 6:s1(c);break;case 26:F=c.stateNode,c.memoizedState!==null||F===null||Sn||Wh(Zo(F.ownerDocument),c.type,F),Ti(l,c,i),E&&r===null&&g&4&&Qf(c),Ii(c,c.return);break;case 12:Ti(l,c,i);break;case 31:Ti(l,c,i),E&&g&4&&S1(l,c);break;case 13:Ti(l,c,i),E&&g&4&&y1(l,c);break;case 22:c.memoizedState===null&&Ti(l,c,i),Ii(c,c.return);break;case 30:Ti(l,c,i),Ii(c,c.return);break;case 7:Ii(c,c.return);default:Ti(l,c,i)}n=n.sibling}}function ch(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ao(i))}function fh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ao(t))}function _i(t,n,i,r){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)A1(t,n,i,r),n=n.sibling;else l&&d1(n)}function A1(t,n,i,r){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&gu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,i,r),c&2048&&Bo(9,n);break;case 1:_i(t,n,i,r);break;case 3:_i(t,n,i,r),l&&oh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ao(c)));break;case 12:if(c&2048){_i(t,n,i,r),c=n.stateNode;try{var g=n.memoizedProps,E=g.id,F=g.onPostCommit;typeof F=="function"&&F(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(J){Fe(n,n.return,J)}}else _i(t,n,i,r);break;case 31:_i(t,n,i,r);break;case 13:_i(t,n,i,r);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&gu(E),g._visibility&2?_i(t,n,i,r):Go(t,n)):(l&&E!==null&&E.memoizedState!==null&&gu(n),g._visibility&2?_i(t,n,i,r):(g._visibility|=2,ms(t,n,i,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&ch(E,n);break;case 24:_i(t,n,i,r),c&2048&&fh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Fi(c.child,!0),Fi(n.child,!0))),_i(t,n,i,r);break;default:_i(t,n,i,r)}}function ms(t,n,i,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,E=i,F=r,J=g.flags;switch(g.tag){case 0:case 11:case 15:ms(c,g,E,F,l),Bo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?ms(c,g,E,F,l):Go(c,g):(ot._visibility|=2,ms(c,g,E,F,l)),l&&J&2048&&ch(g.alternate,g);break;case 24:ms(c,g,E,F,l),l&&J&2048&&fh(g.alternate,g);break;default:ms(c,g,E,F,l)}n=n.sibling}}function Go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,r=n,l=r.flags;switch(r.tag){case 22:Go(i,r),l&2048&&ch(r.alternate,r);break;case 24:Go(i,r),l&2048&&fh(r.alternate,r);break;default:Go(i,r)}n=n.sibling}}var br=8192;function Rr(t,n,i){if(t.subtreeFlags&br)for(t=t.child;t!==null;)b1(t,n,i),t=t.sibling}function b1(t,n,i){switch(t.tag){case 26:Rr(t,n,i),t.flags&br&&(t.memoizedState!==null?sy(i,Ei,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Lg(i,t)));break;case 5:Rr(t,n,i),t.flags&br&&(t=t.stateNode,(n&335544128)===n&&Lg(i,t));break;case 3:case 4:var r=Ei;Ei=Zo(t.stateNode.containerInfo),Rr(t,n,i),Ei=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=br,br=16777216,Rr(t,n,i),br=r):Rr(t,n,i));break;case 30:if((t.flags&br)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ti===null&&(ti=new Map),ti.set(r,l)}Rr(t,n,i);break;default:Rr(t,n,i)}}function R1(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];yn=r,w1(r,t)}R1(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)C1(t),t=t.sibling}function C1(t){switch(t.tag){case 0:case 11:case 15:Vo(t),t.flags&2048&&Pa(9,t,t.return);break;case 3:Vo(t);break;case 12:Vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Su(t)):Vo(t);break;default:Vo(t)}}function Su(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];yn=r,w1(r,t)}R1(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Pa(8,n,n.return),Su(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,Su(n));break;default:Su(n)}t=t.sibling}}function w1(t,n){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:Pa(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ao(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,yn=r;else t:for(i=t;yn!==null;){r=yn;var l=r.sibling,c=r.return;if(v1(r),r===i){yn=null;break t}if(l!==null){l.return=c,yn=l;break t}yn=c}}}var eS={getCacheForType:function(t){var n=En(ln),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return En(ln).controller.signal}},nS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,Se=null,Te=0,Be=0,ei=null,Ba=!1,gs=!1,hh=!1,ca=0,rn=0,Fa=0,Cr=0,yu=0,ni=0,_s=0,Xo=null,jn=null,dh=!1,Mu=0,D1=0,Eu=1/0,Tu=null,Ha=null,en=0,Ai=null,wr=null,Xi=0,ph=0,mh=null,U1=null,vs=null,xs=null,Ss=null,ko=0,Au=null;function ii(){return(Oe&2)!==0&&Te!==0?Te&-Te:Ct.T!==null?Ah():Mt()}function N1(){if(ni===0)if((Te&536870912)===0||ve){var t=Qi;Qi<<=1,(Qi&3932160)===0&&(Qi=262144),ni=t}else ni=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ni}function ys(t,n){if(n!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=hg(ta(t.memoizedProps,i))),xs===null&&(xs=[]),xs.push(n.bind(null,r))}}function Zn(t,n,i){(t===qe&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Ms(t,0),Ga(t,Te,ni,!1)),cr(t,i),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(Cr|=i),rn===4&&Ga(t,Te,ni,!1)),ki(t))}function L1(t,n,i){if((Oe&6)!==0)throw Error(s(327));var r=!i&&(n&127)===0&&(n&t.expiredLanes)===0||ya(t,n),l=r?rS(t,n):_h(t,n,!0),c=r;do{if(l===0){gs&&!r&&Ga(t,n,0,!1);break}else{if(i=t.current.alternate,c&&!iS(i)){l=_h(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;l=Xo;var F=E.current.memoizedState.isDehydrated;if(F&&(Ms(E,g).flags|=256),g=_h(E,g,!1),g!==2&&g!==6){if(hh&&!F){E.errorRecoveryDisabledLanes|=c,Cr|=c,l=4;break t}c=jn,jn=l,c!==null&&(jn===null?jn=c:jn.push.apply(jn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Ms(t,0),Ga(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ga(r,n,ni,!Ba);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Mu+300-Y(),10<l)){if(Ga(r,n,ni,!Ba),ur(r,0,!0)!==0)break t;Xi=n,r.timeoutHandle=Ph(O1.bind(null,r,i,jn,Tu,dh,n,ni,Cr,_s,Ba,c,"Throttled",-0,0),l);break t}O1(r,i,jn,Tu,dh,n,ni,Cr,_s,Ba,c,null,-0,0)}}break}while(!0);ki(t)}function O1(t,n,i,r,l,c,g,E,F,J,ot,mt,Z,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Wt=(c&335544064)===c;if(mt=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oi},ti=null,b1(n,c,mt),Wt&&(Ot=mt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Jo.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Mu-Y():(c&4194048)===c?D1-Y():0,Ot=oy(mt,Ot),Ot!==null)){Xi=c,t.cancelPendingCommit=Ot(V1.bind(null,t,n,c,i,r,l,g,E,F,J,ot,mt,null,Z,it)),Ga(t,c,g,!J);return}V1(t,n,c,i,r,l,g,E,F,J,ot,mt)}function iS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Jn(c(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ga(t,n,i,r){n=Ml(t,n),n&=~yu,n&=~Cr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Dn(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&C(t,i,n)}function bu(){return(Oe&6)===0?(Yo(0),!1):!0}function gh(){if(Se!==null){if(Be===0)var t=Se.return;else t=Se,aa=gr=null,Tf(t),ls=null,Co=0,t=Se;for(;t!==null;)i1(t.alternate,t),t=t.return;Se=null}}function Ms(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,RS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Xi=0,gh(),qe=t,Se=i=na(t.current,null),Te=n,Be=0,ei=null,Ba=!1,gs=ya(t,n),hh=!1,_s=ni=yu=Cr=Fa=rn=0,jn=Xo=null,dh=!1,ca=Ml(t,n),Ol(),i}function z1(t,n){he=null,Ct.H=ru,n===os||n===Yl?(n=Vm(),Be=3):n===ff?(n=Vm(),Be=4):Be=n===Ff?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ei=n,Se===null&&(rn=1,su(t,di(n,t.current)))}function P1(){var t=Tn.current;return t===null?!0:(Te&4194048)===Te?Nn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Nn:!1}function I1(){var t=Ct.H;return Ct.H=ru,t===null?ru:t}function B1(){var t=Ct.A;return Ct.A=eS,t}function Ru(){rn=4,Ba||(Te&4194048)!==Te&&Tn.current!==null||(gs=!0),(Fa&134217727)===0&&(Cr&134217727)===0||qe===null||Ga(qe,Te,ni,!1)}function _h(t,n,i){var r=Oe;Oe|=2;var l=I1(),c=B1();(qe!==t||Te!==n)&&(Tu=null,Ms(t,n)),n=!1;var g=rn;t:do try{if(Be!==0&&Se!==null){var E=Se,F=ei;switch(Be){case 8:gh(),g=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(n=!0);var J=Be;if(Be=0,ei=null,Es(t,E,F,J),i&&gs){g=0;break t}break;default:J=Be,Be=0,ei=null,Es(t,E,F,J)}}aS(),g=rn;break}catch(ot){z1(t,ot)}while(!0);return n&&t.shellSuspendCounter++,aa=gr=null,Oe=r,Ct.H=l,Ct.A=c,Se===null&&(qe=null,Te=0,Ol()),g}function aS(){for(;Se!==null;)F1(Se)}function rS(t,n){var i=Oe;Oe|=2;var r=I1(),l=B1();qe!==t||Te!==n?(Tu=null,Eu=Y()+500,Ms(t,n)):gs=ya(t,n);t:do try{if(Be!==0&&Se!==null){n=Se;var c=ei;e:switch(Be){case 1:Be=0,ei=null,Es(t,n,c,1);break;case 2:case 9:if(Hm(c)){Be=0,ei=null,H1(n);break}n=function(){Be!==2&&Be!==9||qe!==t||(Be=7),ki(t)},c.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:Hm(c)?(Be=0,ei=null,H1(n)):(Be=0,ei=null,Es(t,n,c,7));break;case 5:var g=null;switch(Se.tag){case 26:g=Se.memoizedState;case 5:case 27:var E=Se;if(g?Ug(g):E.stateNode.complete){Be=0,ei=null;var F=E.sibling;if(F!==null)Se=F;else{var J=E.return;J!==null?(Se=J,Cu(J)):Se=null}break e}}Be=0,ei=null,Es(t,n,c,5);break;case 6:Be=0,ei=null,Es(t,n,c,6);break;case 8:gh(),rn=6;break t;default:throw Error(s(462))}}sS();break}catch(ot){z1(t,ot)}while(!0);return aa=gr=null,Ct.H=r,Ct.A=l,Oe=i,Se!==null?0:(qe=null,Te=0,Ol(),rn)}function sS(){for(;Se!==null&&!Pt();)F1(Se)}function F1(t){var n=e1(t.alternate,t,ca);t.memoizedProps=t.pendingProps,n===null?Cu(t):Se=n}function H1(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=j0(i,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=j0(i,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Tf(n);var r=n;r===xn&&(ve?(Hl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Hl(r),ve=!0));default:i1(i,n),n=Se=wm(n,ca),n=e1(i,n,ca)}t.memoizedProps=t.pendingProps,n===null?Cu(t):Se=n}function Es(t,n,i,r){aa=gr=null,Tf(n),ls=null,Co=0;var l=n.return;try{if(Wx(t,l,n,i,Te)){rn=1,su(t,di(i,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;rn=1,su(t,di(i,t.current)),Se=null;return}n.flags&32768?(ve||r===1?t=!0:gs||(Te&536870912)!==0?t=!1:(Ba=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),G1(n,t)):Cu(n)}function Cu(t){var n=t;do{if((n.flags&32768)!==0){G1(n,Ba);return}t=n.return;var i=Qx(n.alternate,n,ca);if(i!==null){Se=i;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);rn===0&&(rn=5)}function G1(t,n){do{var i=Jx(t.alternate,t);if(i!==null){i.flags&=32767,Se=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=i}while(t!==null);rn=6,Se=null}function V1(t,n,i,r,l,c,g,E,F,J,ot,mt){t.cancelPendingCommit=null;do wu();while(en!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===qe&&(Se=qe=null,Te=0),wr=n,Ai=t,Xi=i,mh=l,U1=r,oS(t,n,i,g,E,F,mt)}}function oS(t,n,i,r,l,c,g){var E=n.lanes|n.childLanes;if(ph=E,E|=Qc,Cc(t,i,E,r,l,c),xs=null,(i&335544064)===i?(Ss=zx(t),r=10262):(Ss=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,dS(yt,function(){return yh(),null})):(t.callbackNode=null,t.callbackPriority=0),pu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,l=Tt.p,Tt.p=2,c=Oe,Oe|=4;try{$x(t,n,i)}finally{Oe=c,Tt.p=l,Ct.T=r}}en=1,pu?vs=LS(g,t.containerInfo,Ss,vh,xh,uS,Sh,yh,lS):(vh(),xh(),Sh())}function lS(t){if(en!==0){var n=Ai.onRecoverableError;n(t,{componentStack:null})}}function uS(){en===3&&(en=0,T1(wr,Ai),en=4)}function vh(){if(en===1){en=0;var t=Ai,n=wr,i=Xi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var l=Tt.p;Tt.p=2;var c=Oe;Oe|=4;try{Ho=_u=!1,M1(n,t,i),i=Lh;var g=xm(t.containerInfo),E=i.focusedElem,F=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&vm(E.ownerDocument.documentElement,E)){if(F!==null&&qc(E)){var J=F.start,ot=F.end;if(ot===void 0&&(ot=J),"selectionStart"in E)E.selectionStart=J,E.selectionEnd=Math.min(ot,E.value.length);else{var mt=E.ownerDocument||document,Z=mt&&mt.defaultView||window;if(Z.getSelection){var it=Z.getSelection(),Ot=E.textContent.length,Wt=Math.min(F.start,Ot),de=F.end===void 0?Wt:Math.min(F.end,Ot);!it.extend&&Wt>de&&(g=de,de=Wt,Wt=g);var Q=_m(E,Wt),X=_m(E,de);if(Q&&X&&(it.rangeCount!==1||it.anchorNode!==Q.node||it.anchorOffset!==Q.offset||it.focusNode!==X.node||it.focusOffset!==X.offset)){var et=mt.createRange();et.setStart(Q.node,Q.offset),it.removeAllRanges(),Wt>de?(it.addRange(et),it.extend(X.node,X.offset)):(et.setEnd(X.node,X.offset),it.addRange(et))}}}}for(mt=[],it=E;it=it.parentNode;)it.nodeType===1&&mt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var dt=mt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Us=!!Nh,Lh=Nh=null}finally{Oe=c,Tt.p=l,Ct.T=r}}t.current=n,en=2}}function xh(){if(en===2){en=0;var t=Ai,n=wr,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Ct.T,Ct.T=null;var r=Tt.p;Tt.p=2;var l=Oe;Oe|=4;try{g1(t,n.alternate,n)}finally{Oe=l,Tt.p=r,Ct.T=i}}en=3}}function Sh(){if(en===4||en===3){en=0;var t=vs;vs=null,ce();var n=Ai,i=wr,r=Xi,l=U1,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?en=5:(en=0,wr=Ai=null,X1(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ha=null),tt(r),i=i.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ee,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Ct.T,c=Tt.p,Tt.p=2,Ct.T=null;try{for(var g=n.onRecoverableError,E=0;E<l.length;E++){var F=l[E];g(F.value,{componentStack:F.stack})}}finally{Ct.T=i,Tt.p=c}}if(l=xs,g=Ss,Ss=null,l!==null&&(xs=null,g===null&&(g=[]),t!==null))for(F=0;F<l.length;F++)i=(0,l[F])(g),i!==void 0&&t.finished.finally(i);(Xi&3)!==0&&wu(),ki(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Au?ko++:(ko=0,Au=n):(ko=0,Au=null),Yo(0)}}function X1(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ao(n)))}function wu(){return vs!==null&&(vs.skipTransition(),vs=null),vh(),xh(),Sh(),yh()}function yh(){if(en!==5)return!1;var t=Ai,n=ph;ph=0;var i=tt(Xi),r=Ct.T,l=Tt.p;try{Tt.p=32>i?32:i,Ct.T=null,i=mh,mh=null;var c=Ai,g=Xi;if(en=0,wr=Ai=null,Xi=0,(Oe&6)!==0)throw Error(s(331));var E=Oe;if(Oe|=4,C1(c.current),A1(c,c.current,g,i),Oe=E,Yo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ee,c)}catch{}return!0}finally{Tt.p=l,Ct.T=r,X1(t,n)}}function k1(t,n,i){n=di(i,n),n=Bf(t.stateNode,n,2),t=Na(t,n,2),t!==null&&(cr(t,2),ki(t))}function Fe(t,n,i){if(t.tag===3)k1(t,t,i);else for(;n!==null;){if(n.tag===3){k1(n,t,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ha===null||!Ha.has(r))){t=di(i,t),i=H0(2),r=Na(n,i,2),r!==null&&(G0(i,r,n,t),cr(r,2),ki(r));break}}n=n.return}}function Mh(t,n,i){var r=t.pingCache;if(r===null){r=t.pingCache=new nS;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(i)||(hh=!0,l.add(i),t=cS.bind(null,t,n,i),n.then(t,t))}function cS(t,n,i){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,qe===t&&(Te&i)===i&&((rn===4||rn===3&&(Te&62914560)===Te&&300>Y()-Mu)&&(Oe&2)===0?Ms(t,0):yu|=i,_s===Te&&(_s=0)),ki(t)}function Y1(t,n){n===0&&(n=El()),t=dr(t,n),t!==null&&(cr(t,n),ki(t))}function fS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),Y1(t,i)}function hS(t,n){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Y1(t,i)}function dS(t,n){return ae(t,n)}var Ts=null,As=null,Eh=!1,Du=!1,Th=!1,Va=0;function ki(t){t!==As&&t.next===null&&(As===null?Ts=As=t:As=As.next=t),Du=!0,Eh||(Eh=!0,mS())}function Yo(t,n){if(!Th&&Du){Th=!0;do for(var i=!1,r=Ts;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Z1(r,c))}else c=Te,c=ur(r,r===qe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||ya(r,c)||(i=!0,Z1(r,c));r=r.next}while(i);Th=!1}}function pS(){q1()}function q1(){Du=Eh=!1;var t=0;Va!==0&&bS()&&(t=Va);for(var n=Y(),i=null,r=Ts;r!==null;){var l=r.next,c=W1(r,n);c===0?(r.next=null,i===null?Ts=l:i.next=l,l===null&&(As=i)):(i=r,(t!==0||(c&3)!==0)&&(Du=!0)),r=l}en!==0&&en!==5||Yo(t),Va!==0&&(Va=0)}function W1(t,n){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Dn(c),E=1<<g,F=l[g];F===-1?((E&i)===0||(E&r)!==0)&&(l[g]=Rc(E,n)):F<=n&&(t.expiredLanes|=E),c&=~E}if(n=qe,i=Te,i=ur(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Kt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||ya(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(r!==null&&Kt(r),tt(i)){case 2:case 8:i=kt;break;case 32:i=yt;break;case 268435456:i=jt;break;default:i=yt}return r=j1.bind(null,t),i=ae(i,r),t.callbackPriority=n,t.callbackNode=i,n}return r!==null&&r!==null&&Kt(r),t.callbackPriority=2,t.callbackNode=null,2}function j1(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(wu()&&t.callbackNode!==i)return null;var r=Te;return r=ur(t,t===qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(L1(t,r,n),W1(t,Y()),t.callbackNode!=null&&t.callbackNode===i?j1.bind(null,t):null)}function Z1(t,n){if(wu())return null;L1(t,n,!0)}function mS(){CS(function(){(Oe&6)!==0?ae(Nt,pS):q1()})}function Ah(){if(Va===0){var t=xr;t===0&&(t=or,or<<=1,(or&261888)===0&&(or=256)),Va=t}return Va}function K1(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function gS(t,n,i,r,l){if(n==="submit"&&i&&i.stateNode===l){var c=K1((l[qt]||null).action),g=r.submitter;g&&(n=(n=g[qt]||null)?K1(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var E=new Dl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Va!==0){var F=new FormData(l,g);Lf(i,{pending:!0,data:F,method:l.method,action:c},null,F)}}else typeof c=="function"&&(E.preventDefault(),F=new FormData(l,g),Lf(i,{pending:!0,data:F,method:l.method,action:c},c,F))},currentTarget:l}]})}}for(var bh=0;bh<Kc.length;bh++){var Rh=Kc[bh],_S=Rh.toLowerCase(),vS=Rh[0].toUpperCase()+Rh.slice(1);yi(_S,"on"+vS)}yi(Mm,"onAnimationEnd"),yi(Em,"onAnimationIteration"),yi(Tm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(Rx,"onTransitionRun"),yi(Cx,"onTransitionStart"),yi(wx,"onTransitionCancel"),yi(Am,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function Q1(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var E=r[g],F=E.instance,J=E.currentTarget;if(E=E.listener,F!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=J;try{c(l)}catch(ot){Ll(ot)}l.currentTarget=null,c=F}else for(g=0;g<r.length;g++){if(E=r[g],F=E.instance,J=E.currentTarget,E=E.listener,F!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=J;try{c(l)}catch(ot){Ll(ot)}l.currentTarget=null,c=F}}}}function ye(t,n){var i=n[ee];i===void 0&&(i=n[ee]=new Set);var r=t+"__bubble";i.has(r)||(J1(n,t,2,!1),i.add(r))}function Ch(t,n,i){var r=0;n&&(r|=4),J1(i,t,r,n)}var Uu="_reactListening"+Math.random().toString(36).slice(2);function wh(t){if(!t[Uu]){t[Uu]=!0,je.forEach(function(i){i!=="selectionchange"&&(xS.has(i)||Ch(i,!1,t),Ch(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Uu]||(n[Uu]=!0,Ch("selectionchange",!1,n))}}function J1(t,n,i,r){switch(Gg(n)){case 2:var l=fy;break;case 8:l=hy;break;default:l=Zh}i=l.bind(null,n,i,t),l=void 0,!Pc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Dh(t,n,i,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var F=g.tag;if((F===3||F===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Le(E),g===null)return;if(F=g.tag,F===5||F===6||F===26||F===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Jp(function(){var J=c,ot=Oc(i),mt=[];t:{var Z=bm.get(t);if(Z!==void 0){var it=Dl,Ot=t;switch(t){case"keypress":if(Cl(i)===0)break t;case"keydown":case"keyup":it=ix;break;case"focusin":Ot="focus",it=Hc;break;case"focusout":Ot="blur",it=Hc;break;case"beforeblur":case"afterblur":it=Hc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Yv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=lx;break;case Mm:case Em:case Tm:it=jv;break;case Am:it=cx;break;case"scroll":case"scrollend":it=Xv;break;case"wheel":it=hx;break;case"copy":case"cut":case"paste":it=Kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=im;break;case"submit":it=sx;break;case"toggle":case"beforetoggle":it=px}var Wt=(n&4)!==0,de=!Wt&&(t==="scroll"||t==="scrollend"),Q=Wt?Z!==null?Z+"Capture":null:Z;Wt=[];for(var X=J,et;X!==null;){var dt=X;if(et=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||et===null||Q===null||(dt=po(X,Q),dt!=null&&Wt.push(Wo(X,dt,et))),de)break;X=X.return}0<Wt.length&&(Z=new it(Z,Ot,null,i,ot),mt.push({event:Z,listeners:Wt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",it&&i!==Lc&&(Ot=i.relatedTarget||i.fromElement)&&(Le(Ot)||Ot[ie]))break t;(Z||it)&&(Ot=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,Z?(it=i.relatedTarget||i.toElement,Z=J,it=it?Le(it):null,it!==null&&(de=f(it),Wt=it.tag,it!==de||Wt!==5&&Wt!==27&&Wt!==6)&&(it=null)):(Z=null,it=J),Z!==it&&(Wt=em,dt="onMouseLeave",Q="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=im,dt="onPointerLeave",Q="onPointerEnter",X="pointer"),de=Z==null?Ot:pn(Z),et=it==null?Ot:pn(it),Ot=new Wt(dt,X+"leave",Z,i,ot),Ot.target=de,Ot.relatedTarget=et,dt=null,Le(ot)===J&&(Wt=new Wt(Q,X+"enter",it,i,ot),Wt.target=et,Wt.relatedTarget=de,dt=Wt),de=dt,Wt=Z&&it?P(Z,it,SS):null,Z!==null&&$1(mt,Ot,Z,Wt,!1),it!==null&&de!==null&&$1(mt,de,it,Wt,!0)))}t:{if(Z=J?pn(J):window,it=Z.nodeName&&Z.nodeName.toLowerCase(),it==="select"||it==="input"&&Z.type==="file")var Vt=fm;else if(um(Z))if(hm)Vt=Tx;else{Vt=Mx;var Ae=yx}else it=Z.nodeName,!it||it.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Nc(J.elementType)&&(Vt=fm):Vt=Ex;if(Vt&&(Vt=Vt(t,J))){cm(mt,Vt,i,ot);break t}Ae&&Ae(t,Z,J)}switch(Ae=J?pn(J):window,t){case"focusin":(um(Ae)||Ae.contentEditable==="true")&&($r=Ae,Wc=J,Mo=null);break;case"focusout":Mo=Wc=$r=null;break;case"mousedown":jc=!0;break;case"contextmenu":case"mouseup":case"dragend":jc=!1,Sm(mt,i,ot);break;case"selectionchange":if(bx)break;case"keydown":case"keyup":Sm(mt,i,ot)}var $t;if(Vc)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else Jr?om(t,i)&&(se="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(se="onCompositionStart");se&&(am&&i.locale!=="ko"&&(Jr||se!=="onCompositionStart"?se==="onCompositionEnd"&&Jr&&($t=$p()):(Ea=ot,Ic="value"in Ea?Ea.value:Ea.textContent,Jr=!0)),Ae=Nu(J,se),0<Ae.length&&(se=new nm(se,t,null,i,ot),mt.push({event:se,listeners:Ae}),$t?se.data=$t:($t=lm(i),$t!==null&&(se.data=$t)))),($t=gx?_x(t,i):vx(t,i))&&(se=Nu(J,"onBeforeInput"),0<se.length&&(Ae=new nm("onBeforeInput","beforeinput",null,i,ot),mt.push({event:Ae,listeners:se}),Ae.data=$t)),gS(mt,t,J,i,ot)}Q1(mt,n)})}function Wo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function Nu(t,n){for(var i=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=po(t,i),l!=null&&r.unshift(Wo(t,l,c)),l=po(t,n),l!=null&&r.push(Wo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function SS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function $1(t,n,i,r,l){for(var c=n._reactName,g=[];i!==null&&i!==r;){var E=i,F=E.alternate,J=E.stateNode;if(E=E.tag,F!==null&&F===r)break;E!==5&&E!==26&&E!==27||J===null||(F=J,l?(J=po(i,c),J!=null&&g.unshift(Wo(i,J,F))):l||(J=po(i,c),J!=null&&g.push(Wo(i,J,F)))),i=i.return}g.length!==0&&t.push({event:n,listeners:g})}var yS=/\r\n?/g,MS=/\u0000|\uFFFD/g;function tg(t){return(typeof t=="string"?t:""+t).replace(yS,`
`).replace(MS,"")}function eg(t,n){return n=tg(n),tg(t)===n}function He(t,n,i,r,l,c){switch(i){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Zr(t,""+r);else return;break;case"className":Al(t,"class",r);break;case"tabIndex":Al(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Al(t,i,r);break;case"style":Kp(t,r,c);return;case"data":if(n!=="object"){Al(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(n!=="input"&&He(t,n,"name",l.name,l,null),He(t,n,"formEncType",l.formEncType,l,null),He(t,n,"formMethod",l.formMethod,l,null),He(t,n,"formTarget",l.formTarget,l,null)):(He(t,n,"encType",l.encType,l,null),He(t,n,"method",l.method,l,null),He(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Oi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Tl(t,"popover",r);break;case"xlinkActuate":Ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ji(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ji(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ji(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ji(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Tl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Gv.get(i)||i,Tl(t,i,r);else return}De=!0}function Uh(t,n,i,r,l,c){switch(i){case"style":Kp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")Zr(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Oi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!zn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),n=t[qt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}De=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Tl(t,i,r)}return}De=!0}function Rn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,c,g,i,null)}}l&&He(t,n,"srcSet",i.srcSet,i,null),r&&He(t,n,"src",i.src,i,null);return;case"input":ye("invalid",t);var E=c=g=l=null,F=null,J=null;for(r in i)if(i.hasOwnProperty(r)){var ot=i[r];if(ot!=null)switch(r){case"name":l=ot;break;case"type":g=ot;break;case"checked":F=ot;break;case"defaultChecked":J=ot;break;case"value":c=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:He(t,n,r,ot,i,null)}}qp(t,c,E,F,J,g,l,!1);return;case"select":ye("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:He(t,n,l,E,i,null)}n=c,i=g,t.multiple=!!r,n!=null?jr(t,!!r,n,!1):i!=null&&jr(t,!!r,i,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:He(t,n,g,E,i,null)}jp(t,r,l,c);return;case"option":for(F in i)i.hasOwnProperty(F)&&(r=i[F],r!=null)&&(F==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":He(t,n,F,r,i,null));return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)ye(qo[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in i)if(i.hasOwnProperty(J)&&(r=i[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,J,r,i,null)}return;default:if(Nc(n)){for(ot in i)i.hasOwnProperty(ot)&&(r=i[ot],r!==void 0&&Uh(t,n,ot,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&He(t,n,E,r,i,null))}var ES={};function TS(t,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,F=null,J=null,ot=null;for(it in i){var mt=i[it];if(i.hasOwnProperty(it)&&mt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":F=mt;default:r.hasOwnProperty(it)||He(t,n,it,null,r,mt)}}for(var Z in r){var it=r[Z];if(mt=i[Z],r.hasOwnProperty(Z)&&(it!=null||mt!=null))switch(Z){case"type":it!==mt&&(De=!0),c=it;break;case"name":it!==mt&&(De=!0),l=it;break;case"checked":it!==mt&&(De=!0),J=it;break;case"defaultChecked":it!==mt&&(De=!0),ot=it;break;case"value":it!==mt&&(De=!0),g=it;break;case"defaultValue":it!==mt&&(De=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==mt&&He(t,n,Z,it,r,mt)}}Dc(t,g,E,F,J,ot,c,l);return;case"select":it=g=E=Z=null;for(c in i)if(F=i[c],i.hasOwnProperty(c)&&F!=null)switch(c){case"value":break;case"multiple":it=F;default:r.hasOwnProperty(c)||He(t,n,c,null,r,F)}for(l in r)if(c=r[l],F=i[l],r.hasOwnProperty(l)&&(c!=null||F!=null))switch(l){case"value":c!==F&&(De=!0),Z=c;break;case"defaultValue":c!==F&&(De=!0),E=c;break;case"multiple":c!==F&&(De=!0),g=c;default:c!==F&&He(t,n,l,c,r,F)}n=E,i=g,r=it,Z!=null?jr(t,!!i,Z,!1):!!r!=!!i&&(n!=null?jr(t,!!i,n,!0):jr(t,!!i,i?[]:"",!1));return;case"textarea":it=Z=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:He(t,n,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(De=!0),Z=l;break;case"defaultValue":l!==c&&(De=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&He(t,n,g,l,r,c)}Wp(t,Z,it);return;case"option":for(var Ot in i)Z=i[Ot],i.hasOwnProperty(Ot)&&Z!=null&&!r.hasOwnProperty(Ot)&&(Ot==="selected"?t.selected=!1:He(t,n,Ot,null,r,Z));for(F in r)Z=r[F],it=i[F],r.hasOwnProperty(F)&&Z!==it&&(Z!=null||it!=null)&&(F==="selected"?(Z!==it&&(De=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):He(t,n,F,Z,r,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in i)Z=i[Wt],i.hasOwnProperty(Wt)&&Z!=null&&!r.hasOwnProperty(Wt)&&He(t,n,Wt,null,r,Z);for(J in r)if(Z=r[J],it=i[J],r.hasOwnProperty(J)&&Z!==it&&(Z!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:He(t,n,J,Z,r,it)}return;default:if(Nc(n)){for(var de in i)Z=i[de],i.hasOwnProperty(de)&&Z!==void 0&&!r.hasOwnProperty(de)&&Uh(t,n,de,void 0,r,Z);for(ot in r)Z=r[ot],it=i[ot],!r.hasOwnProperty(ot)||Z===it||Z===void 0&&it===void 0||Uh(t,n,ot,Z,r,it);return}}for(var Q in i)Z=i[Q],i.hasOwnProperty(Q)&&Z!=null&&!r.hasOwnProperty(Q)&&He(t,n,Q,null,r,Z);for(mt in r)Z=r[mt],it=i[mt],!r.hasOwnProperty(mt)||Z===it||Z==null&&it==null||He(t,n,mt,Z,r,it)}function ng(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function AS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&ng(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var F=i[r],J=F.startTime;if(J>E)break;var ot=F.transferSize,mt=F.initiatorType;ot&&ng(mt)&&(F=F.responseEnd,g+=ot*(F<E?1:(E-J)/(F-J)))}if(--r,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Nh=null,Lh=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function ig(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ag(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function rg(t,n,i,r){return i=jo(i).createElement(t),i[Ut]=r,i[qt]=n,Rn(i,t,n),we(i),i}function Oh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zh=null;function bS(){var t=window.event;return t&&t.type==="popstate"?t===zh?!1:(zh=t,!0):(zh=null,!1)}var Ph=typeof setTimeout=="function"?setTimeout:void 0,RS=typeof clearTimeout=="function"?clearTimeout:void 0,sg=typeof Promise=="function"?Promise:void 0,og=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ph,CS=typeof queueMicrotask=="function"?queueMicrotask:typeof sg<"u"?function(t){return sg.resolve(null).then(t).catch(wS)}:Ph;function wS(t){setTimeout(function(){throw t})}function Xa(t){return t==="head"}function lg(t,n){var i=n,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ns(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")kh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,kh(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&kh(t.ownerDocument.body);i=l}while(i);Ns(n)}function ug(t,n){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function cg(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function fg(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function DS(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Ih(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return DS(n,i,t)}function US(t){return t.documentElement.clientHeight}function NS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function LS(t,n,i,r,l,c,g,E,F){var J=n.nodeType===9?n:n.ownerDocument;try{var ot=J.startViewTransition({update:function(){var Z=J.defaultView,it=Z.navigation&&Z.navigation.transition,Ot=J.fonts.status;r();var Wt=[];if(Ot==="loaded"&&(US(J),J.fonts.status==="loading"&&Wt.push(J.fonts.ready)),Ot=Wt.length,t!==null)for(var de=t.suspenseyImages,Q=0,X=0;X<de.length;X++){var et=de[X];if(!et.complete){var dt=et.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<Z.innerHeight&&dt.left<Z.innerWidth){if(Q+=Ng(et),Q>zu){Wt.length=Ot;break}et=new Promise(NS.bind(et)),Wt.push(et)}}}if(0<Wt.length)return Z=Promise.race([Promise.all(Wt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,Z]):Z).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:i});J.__reactViewTransition=ot;var mt=[];return ot.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),it=0;it<Z.length;it++){var Ot=Z[it],Wt=Ot.effect,de=Wt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){mt.push(Ot),Ot=Wt.getKeyframes();for(var Q=de=void 0,X=!0,et=0;et<Ot.length;et++){var dt=Ot[et],Vt=dt.width;if(de===void 0)de=Vt;else if(de!==Vt){X=!1;break}if(Vt=dt.height,Q===void 0)Q=Vt;else if(Q!==Vt){X=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}X&&de!==void 0&&Q!==void 0&&(Wt.setKeyframes(Ot),X=getComputedStyle(Wt.target,Wt.pseudoElement),X.width!==de||X.height!==Q)&&(X=Ot[0],X.width=de,X.height=Q,X=Ot[Ot.length-1],X.width=de,X.height=Q,Wt.setKeyframes(Ot))}}g()},function(Z){J.__reactViewTransition===ot&&(J.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&F(Z)}finally{r(),l(),g()}}),ot.finished.finally(function(){for(var Z=0;Z<mt.length;Z++)mt[Z].cancel();J.__reactViewTransition===ot&&(J.__reactViewTransition=null),E()}),ot}catch{return r(),l(),g(),null}}function Dr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Dr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Dr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(i[l])}return r},Dr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function hg(t){return{name:t,group:new Dr("group",t),imagePair:new Dr("image-pair",t),old:new Dr("old",t),new:new Dr("new",t)}}function ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(t,n,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(pg(c,t,n,i)===-1){var g=this,E=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(F){g.removeEventListener(t,n,i),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(l=g.removeEventListener.bind(g,t,n,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=bs(i),c.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,OS,t,E,r)}this._eventListeners=c}};function OS(t,n,i,r){return y(t).addEventListener(n,i,r),!1}ai.prototype.removeEventListener=function(t,n,i){var r=this._eventListeners;if(r!==null&&(n=pg(r,t,n,i),n!==-1)){var l=r[n];i=l.attachedListener;var c=l.cleanup;l=bs(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,zS,t,i,l),r.splice(n,1),c!==null&&c()}};function zS(t,n,i,r){return y(t).removeEventListener(n,i,r),!1}function bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function dg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function pg(t,n,i,r){if(t.length===0)return-1;r=dg(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===i&&dg(c.optionsOrUseCapture)===r)return l}return-1}ai.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ai.prototype.focus=function(t){p(this._fragmentFiber.child,!0,mg,t,void 0,void 0)};function mg(t,n){return t.tag===6?!1:(t=y(t),WS(t,n))}ai.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Bh,n,void 0,void 0);for(var i=n.length-1;0<=i&&!mg(n[i],t);i--);};function Bh(t,n){return n.push(t),!1}ai.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=jo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,PS,t,void 0,void 0))};function PS(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,IS,t,void 0,void 0)};function IS(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ai.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,BS,t,void 0,void 0);for(var i=n=0;i<bi.length;i++){var r=bi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function BS(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var bi=[],Fh=!1;function FS(t,n,i){bi.push({fragmentInstance:t,observer:n,instance:i}),Fh||(Fh=!0,jS(function(){Fh=!1;var r=bi;bi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ai.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,HS,t,void 0,void 0),t};function HS(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ai.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ai.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Bh,i,void 0,void 0);var r=y(n);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=w(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),F=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||F||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GS(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GS(t,n,i,r,l){var c=Le(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===i)&&(n=P(i,c,B),n===null?n=!1:(p(n,!0,D,c,i),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=P(r,c,B),n===null?n=!1:(p(n,!0,b,c,r),c=S,N=S=null,n=c!==null)),n):!1}function gg(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Bh,n,void 0,void 0);var i=t!==!1;if(n.length===0){var r=w(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),gg(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?n.length-1:0;r!==(i?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),gg(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function VS(t,n){return t=y(t),_g(t,n),!1}function _g(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function vg(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<bi.length;E++){var F=bi[E];(F.fragmentInstance!==n||F.observer!==c||F.instance!==t)&&(bi[g++]=F)}bi.length=g,c.observe(t)}),_g(t,n))}function XS(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?FS(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Hh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Hh(i),ne(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function kS(t,n,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function YS(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=vi(t.nextSibling),t===null))return null;return t}function xg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=vi(t.nextSibling),t===null))return null;return t}function Gh(t){return t.data==="$?"||t.data==="$~"}function Vh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function qS(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Xh=null;function Sg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return vi(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function yg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function WS(t,n){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function jS(t){og(function(){og(function(n){return t(n)})})}function Mg(t,n,i){switch(n=jo(i),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Eg(t,n,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&He(t,n,r,null,ES,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Oi&&(t.onclick=null),ne(t)}function kh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var xi=new Map,Tg=new Set;function Zo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var fa=Tt.d;Tt.d={f:ZS,r:KS,D:QS,C:JS,L:$S,m:ty,X:ny,S:ey,M:iy};function ZS(){var t=fa.f(),n=bu();return t||n}function KS(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?b0(n):fa.r(t)}var Rs=typeof document>"u"?null:document;function Ag(t,n,i){var r=Rs;if(r&&typeof n=="string"&&n){var l=fi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Tg.has(l)||(Tg.add(l),t={rel:t,crossOrigin:i,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Rn(n,"link",t),we(n),r.head.appendChild(n)))}}function QS(t){fa.D(t),Ag("dns-prefetch",t,null)}function JS(t,n){fa.C(t,n),Ag("preconnect",t,n)}function $S(t,n,i){fa.L(t,n,i);var r=Rs;if(r&&t&&n){var l='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+fi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+fi(i.imageSizes)+'"]')):l+='[href="'+fi(t)+'"]';var c=l;switch(n){case"style":c=Cs(t);break;case"script":c=ws(t)}if(!(xi.has(c)||(t=L({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),xi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Ko(c))||n==="script"&&r.querySelector(Qo(c))))){var g=r.createElement("link");Rn(g,"link",t),n==="style"&&(g[Ce]=!0,g.onload=g.onerror=function(){Ma(g)}),we(g),r.head.appendChild(g)}}}function ty(t,n){fa.m(t,n);var i=Rs;if(i&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ws(t)}if(!xi.has(c)&&(t=L({rel:"modulepreload",href:t},n),xi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Qo(c)))return}r=i.createElement("link"),Rn(r,"link",t),we(r),i.head.appendChild(r)}}}function ey(t,n,i){fa.S(t,n,i);var r=Rs;if(r&&t){var l=Kn(r).hoistableStyles,c=Cs(t);n=n||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(Ko(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},i),(i=xi.get(c))&&Yh(t,i);var F=g=r.createElement("link");we(F),Rn(F,"link",t),F._p=new Promise(function(J,ot){F.onload=J,F.onerror=ot}),F.addEventListener("load",function(){E.loading|=1}),F.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Lu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function ny(t,n){fa.X(t,n);var i=Rs;if(i&&t){var r=Kn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(Qo(l)),c||(t=L({src:t,async:!0},n),(n=xi.get(l))&&qh(t,n),c=i.createElement("script"),we(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function iy(t,n){fa.M(t,n);var i=Rs;if(i&&t){var r=Kn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(Qo(l)),c||(t=L({src:t,async:!0,type:"module"},n),(n=xi.get(l))&&qh(t,n),c=i.createElement("script"),we(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function bg(t,n,i,r){var l=(l=Ye.current)?Zo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cs(i.href),n=Kn(l).hoistableStyles,r=n.get(i),r||(r={type:"style",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Cs(i.href);var c=Kn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Ko(t)))?c._p||(g.instance=c,g.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},xi.set(t,c)),ay(l,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=ws(i),n=Kn(l).hoistableScripts,r=n.get(i),r||(r={type:"script",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Cs(t){return'href="'+fi(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function Rg(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function ay(t,n,i,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ce]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ce]=!0,n.onload=n.onerror=Ma.bind(null,n),Rn(n,"link",i),we(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function ws(t){return'[src="'+fi(t)+'"]'}function Qo(t){return"script[async]"+t}function Cg(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+fi(i.href)+'"]');if(r)return n.instance=r,we(r),r;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),we(r),Rn(r,"style",l),Lu(r,i.precedence,t),n.instance=r;case"stylesheet":l=Cs(i.href);var c=t.querySelector(Ko(l));if(c)return n.state.loading|=4,n.instance=c,we(c),c;r=Rg(i),(l=xi.get(l))&&Yh(r,l),c=(t.ownerDocument||t).createElement("link"),we(c);var g=c;return g._p=new Promise(function(E,F){g.onload=E,g.onerror=F}),Rn(c,"link",r),n.state.loading|=4,Lu(c,i.precedence,t),n.instance=c;case"script":return c=ws(i.src),(l=t.querySelector(Qo(c)))?(n.instance=l,we(l),l):(r=i,(l=xi.get(c))&&(r=L({},i),qh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),we(l),Rn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Lu(r,i.precedence,t));return n.instance}function Lu(t,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Yh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ou=null;function wg(t,n,i){if(Ou===null){var r=new Map,l=Ou=new Map;l.set(i,r)}else l=Ou,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ne]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function Wh(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function ry(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Dg(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Ug(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Ng(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Lg(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Ng(n),t.suspenseyImages.push(n)),t=ly.bind(t),n.decode().then(t,t))}function sy(t,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Cs(r.href),c=n.querySelector(Ko(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=c,we(c);return}c=n.ownerDocument||n,r=Rg(r),(l=xi.get(l))&&Yh(r,l),c=c.createElement("link"),we(c);var g=c;g._p=new Promise(function(E,F){g.onload=E,g.onerror=F}),Rn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Jo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var zu=0;function oy(t,n){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&zu===0&&(zu=62500*AS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>zu?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Og(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Iu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Jo(){this.count--,Og(this)}function ly(){this.imgCount--,Og(this)}var Pu=null;function Iu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Pu=new Map,n.forEach(uy,t),Pu=null,Jo.call(t))}function uy(t,n){if(!(n.state.loading&4)){var i=Pu.get(t);if(i)var r=i.get(null);else{i=new Map,Pu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=n.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=Jo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ds={$$typeof:at,Provider:null,Consumer:null,_currentValue:V,_currentValue2:V,_threadCount:0};function cy(t,n,i,r,l,c,g,E,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function zg(t,n,i,r,l,c,g,E,F,J,ot,mt){return t=new cy(t,n,i,g,F,J,ot,mt,E),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=lf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:n},hf(c),t}function Pg(t){return t?(t=ns,t):ns}function Ig(t,n,i,r,l,c){l=Pg(l),r.context===null?r.context=l:r.pendingContext=l,r=Ua(n),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Na(t,r,n),i!==null&&(Zn(i,t,n),wo(i,t,n))}function Bg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function jh(t,n){Bg(t,n),(t=t.alternate)&&Bg(t,n)}function Fg(t){if(t.tag===13||t.tag===31){var n=dr(t,67108864);n!==null&&Zn(n,t,67108864),jh(t,67108864)}}function Hg(t){if(t.tag===13||t.tag===31){var n=ii();n=ct(n);var i=dr(t,n);i!==null&&Zn(i,t,n),jh(t,n)}}var Us=!0;function fy(t,n,i,r){var l=Ct.T;Ct.T=null;var c=Tt.p;try{Tt.p=2,Zh(t,n,i,r)}finally{Tt.p=c,Ct.T=l}}function hy(t,n,i,r){var l=Ct.T;Ct.T=null;var c=Tt.p;try{Tt.p=8,Zh(t,n,i,r)}finally{Tt.p=c,Ct.T=l}}function Zh(t,n,i,r){if(Us){var l=Kh(r);if(l===null)Dh(t,n,r,Bu,i),Vg(t,r);else if(py(l,t,n,i,r))r.stopPropagation();else if(Vg(t,r),n&4&&-1<dy.indexOf(t)){for(;l!==null;){var c=_e(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=ci(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var F=1<<31-Dn(g);E.entanglements[1]|=F,g&=~F}ki(c),(Oe&6)===0&&(Eu=Y()+500,Yo(0))}}break;case 31:case 13:E=dr(c,2),E!==null&&Zn(E,c,2),bu(),jh(c,2)}if(c=Kh(r),c===null&&Dh(t,n,r,Bu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Dh(t,n,r,null,i)}}function Kh(t){return t=Oc(t),Qh(t)}var Bu=null;function Qh(t){if(Bu=null,t=Le(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=d(n),t!==null)return t;t=null}else if(i===31){if(t=h(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Bu=t,null}function Gg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bt()){case Nt:return 2;case kt:return 8;case yt:case vt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var Jh=!1,ka=null,Ya=null,qa=null,$o=new Map,tl=new Map,Wa=[],dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Vg(t,n){switch(t){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":$o.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(n.pointerId)}}function el(t,n,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=_e(n),n!==null&&Fg(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function py(t,n,i,r,l){switch(n){case"focusin":return ka=el(ka,t,n,i,r,l),!0;case"dragenter":return Ya=el(Ya,t,n,i,r,l),!0;case"mouseover":return qa=el(qa,t,n,i,r,l),!0;case"pointerover":var c=l.pointerId;return $o.set(c,el($o.get(c)||null,t,n,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,tl.set(c,el(tl.get(c)||null,t,n,i,r,l)),!0}return!1}function Xg(t){var n=Le(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){t.blockedOn=n,It(t.priority,function(){Hg(i)});return}}else if(n===31){if(n=h(i),n!==null){t.blockedOn=n,It(t.priority,function(){Hg(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=Kh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Lc=r,i.target.dispatchEvent(r),Lc=null}else return n=_e(i),n!==null&&Fg(n),t.blockedOn=i,!1;n.shift()}return!0}function kg(t,n,i){Fu(t)&&i.delete(n)}function my(){Jh=!1,ka!==null&&Fu(ka)&&(ka=null),Ya!==null&&Fu(Ya)&&(Ya=null),qa!==null&&Fu(qa)&&(qa=null),$o.forEach(kg),tl.forEach(kg)}function Hu(t,n){t.blockedOn===n&&(t.blockedOn=null,Jh||(Jh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,my)))}var Gu=null;function Yg(t){Gu!==t&&(Gu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var n=0;n<t.length;n+=3){var i=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(Qh(r||i)===null)continue;break}var c=_e(i);c!==null&&(t.splice(n,3),n-=3,Lf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ns(t){function n(F){return Hu(F,t)}ka!==null&&Hu(ka,t),Ya!==null&&Hu(Ya,t),qa!==null&&Hu(qa,t),$o.forEach(n),tl.forEach(n);for(var i=0;i<Wa.length;i++){var r=Wa[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Wa.length&&(i=Wa[0],i.blockedOn===null);)Xg(i),i.blockedOn===null&&Wa.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[qt]||null;if(typeof c=="function")g||Yg(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[qt]||null)E=g.formAction;else if(Qh(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Yg(i)}}}function qg(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function $h(t){this._internalRoot=t}Vu.prototype.render=$h.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var i=n.current,r=ii();Ig(i,r,t,n,null,null)},Vu.prototype.unmount=$h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Ig(t.current,2,null,t,null,null),bu(),n[ie]=null}};function Vu(t){this._internalRoot=t}Vu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Mt();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Wa.length&&n!==0&&n<Wa[i].priority;i++);Wa.splice(i,0,t),i===0&&Xg(t)}};var Wg=e.version;if(Wg!=="19.3.1")throw Error(s(527,Wg,"19.3.1"));Tt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var gy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Ee=Xu.inject(gy),tn=Xu}catch{}}return il.createRoot=function(t,n){if(!u(t))throw Error(s(299));var i=!1,r="",l=P0,c=I0,g=B0;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=zg(t,1,!1,null,null,i,r,null,l,c,g,qg),t[ie]=n.current,wh(t),new $h(n)},il.hydrateRoot=function(t,n,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=P0,g=I0,E=B0,F=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(F=i.formState)),n=zg(t,1,!0,n,i??null,r,l,F,c,g,E,qg),n.context=Pg(null),i=n.current,r=ii(),r=ct(r),l=Ua(r),l.callback=null,Na(i,l,r),i=r,n.current.lanes=i,cr(n,i),ki(n),t[ie]=n.current,wh(t),new Vu(n)},il.version="19.3.1",il}var i_;function Ry(){if(i_)return nd.exports;i_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),nd.exports=by(),nd.exports}var Cy=Ry();const wy=sv(Cy);function a_({name:o,size:e=18}){const a={menu:xt.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"}),plus:xt.jsx("path",{d:"M12 5v14M5 12h14"}),search:xt.jsxs(xt.Fragment,{children:[xt.jsx("circle",{cx:"11",cy:"11",r:"7"}),xt.jsx("path",{d:"m20 20-4-4"})]}),chat:xt.jsx("path",{d:"M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5A8 8 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"}),folder:xt.jsx("path",{d:"M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"}),settings:xt.jsxs(xt.Fragment,{children:[xt.jsx("circle",{cx:"12",cy:"12",r:"3"}),xt.jsx("path",{d:"m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.7Z"})]}),pin:xt.jsx("path",{d:"m16 3 5 5-4 1-4 4-1 5-2-2-4 4-1-1 4-4-2-2 5-1 4-4Z"}),panel:xt.jsxs(xt.Fragment,{children:[xt.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),xt.jsx("path",{d:"M16 4v16"})]}),send:xt.jsxs(xt.Fragment,{children:[xt.jsx("path",{d:"m22 2-7 20-4-9-9-4Z"}),xt.jsx("path",{d:"M22 2 11 13"})]}),attach:xt.jsx("path",{d:"m21 11.5-8.5 8.5a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"}),mic:xt.jsxs(xt.Fragment,{children:[xt.jsx("rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}),xt.jsx("path",{d:"M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"})]})};return xt.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a[o]||null})}function Dy({Icon:o,conversations:e,activeChat:a,setActiveChat:s,setMessages:u,panelsOpen:f,setPanelsOpen:d,mobileNavOpen:h,setMobileNavOpen:_,activeSection:m,setActiveSection:v,startNewConversation:p}){return xt.jsxs(xt.Fragment,{children:[xt.jsxs("aside",{className:`left-panel ${h?"mobile-open":""}`,children:[xt.jsx("button",{className:"mobile-close-button",onClick:()=>_(!1),"aria-label":"Close navigation",children:"×"}),xt.jsxs("div",{className:"brand-row",children:[xt.jsx("div",{className:"brand-mark",children:"N"}),xt.jsxs("div",{className:"brand-name",children:["NEXUS",xt.jsx("span",{children:" AI"})]}),xt.jsx("button",{className:"icon-button panel-toggle",onClick:()=>d(!f),"aria-label":f?"Minimize panels":"Expand panels",title:f?"Minimize panels":"Expand panels",children:xt.jsx(o,{name:"panel"})})]}),xt.jsxs("button",{className:"new-chat",title:"New conversation","aria-label":"New conversation",onClick:p,children:[xt.jsx(o,{name:"plus"}),xt.jsx("span",{children:"New conversation"})]}),xt.jsxs("div",{className:"nav-group",children:[xt.jsx("div",{className:"section-label",children:"WORKSPACE"}),[["Conversations","chat"],["NEXUS Files","folder"]].map(([x,M])=>xt.jsxs("button",{className:`nav-item ${m===x?"selected":""}`,title:x,"aria-label":x,onClick:()=>{v(x),_(!1)},children:[xt.jsx(o,{name:M}),xt.jsx("span",{children:x})]},x))]}),xt.jsxs("div",{className:"conversation-list",children:[xt.jsxs("div",{className:"list-heading",children:[xt.jsx("span",{children:"PINNED"}),xt.jsx(o,{name:"pin",size:13})]}),xt.jsxs("button",{className:`conversation-item ${a==="Hello NEXUS"?"active":""}`,title:"Hello NEXUS",onClick:()=>{s("Hello NEXUS"),u([]),_(!1)},children:[xt.jsx("span",{className:"status-dot"}),"Hello NEXUS"]}),xt.jsxs("div",{className:"list-heading recent-heading",children:[xt.jsx("span",{children:"RECENT"}),xt.jsx("button",{className:"small-icon","aria-label":"Search",children:xt.jsx(o,{name:"search",size:15})})]}),e.slice(1).map(x=>xt.jsxs("button",{className:`conversation-item ${a===x?"active":""}`,title:x,onClick:()=>{s(x),u([]),_(!1)},children:[xt.jsx("span",{className:"status-dot muted"}),x]},x))]}),xt.jsxs("div",{className:"profile-area",children:[xt.jsx("div",{className:"profile-avatar",title:"Profile",children:"N"}),xt.jsxs("div",{className:"profile-copy",children:[xt.jsx("strong",{children:"Naman"}),xt.jsx("span",{children:"Personal workspace"})]}),xt.jsx("button",{className:"icon-button","aria-label":"Settings",title:"Settings",children:xt.jsx(o,{name:"settings"})})]})]}),h&&xt.jsx("button",{className:"mobile-backdrop",onClick:()=>_(!1),"aria-label":"Close navigation"})]})}const Uy="/NEXUS-AI/react-assets/nyan-cat-Du4avRTw.gif";const Cp="179",Ny=0,r_=1,Ly=2,ov=1,Oy=2,_a=3,ar=0,Xn=1,va=2,nr=0,Qs=1,s_=2,o_=3,l_=4,zy=5,Fr=100,Py=101,Iy=102,By=103,Fy=104,Hy=200,Gy=201,Vy=202,Xy=203,Bd=204,Fd=205,ky=206,Yy=207,qy=208,Wy=209,jy=210,Zy=211,Ky=212,Qy=213,Jy=214,Hd=0,Gd=1,Vd=2,to=3,Xd=4,kd=5,Yd=6,qd=7,wp=0,$y=1,tM=2,ir=0,eM=1,nM=2,iM=3,aM=4,rM=5,sM=6,oM=7,lv=300,eo=301,no=302,Wd=303,jd=304,Tc=306,Zd=1e3,Gr=1001,Kd=1002,ui=1003,lM=1004,ku=1005,qi=1006,sd=1007,Vr=1008,Zi=1009,uv=1010,cv=1011,pl=1012,Dp=1013,kr=1014,Wi=1015,xl=1016,Up=1017,Np=1018,ml=1020,fv=35902,hv=1021,dv=1022,Ui=1023,gl=1026,_l=1027,Lp=1028,Op=1029,pv=1030,zp=1031,Pp=1033,mc=33776,gc=33777,_c=33778,vc=33779,Qd=35840,Jd=35841,$d=35842,tp=35843,ep=36196,np=37492,ip=37496,ap=37808,rp=37809,sp=37810,op=37811,lp=37812,up=37813,cp=37814,fp=37815,hp=37816,dp=37817,pp=37818,mp=37819,gp=37820,_p=37821,xc=36492,vp=36494,xp=36495,mv=36283,Sp=36284,yp=36285,Mp=36286,uM=3200,cM=3201,Ip=0,fM=1,er="",oi="srgb",io="srgb-linear",yc="linear",Xe="srgb",Ls=7680,u_=519,hM=512,dM=513,pM=514,gv=515,mM=516,gM=517,_M=518,vM=519,c_=35044,Yu=35048,f_="300 es",ji=2e3,Mc=2001;class ro{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const s=a[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let h_=1234567;const hl=Math.PI/180,vl=180/Math.PI;function so(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Me(o,e,a){return Math.max(e,Math.min(a,o))}function Bp(o,e){return(o%e+e)%e}function xM(o,e,a,s,u){return s+(o-e)*(u-s)/(a-e)}function SM(o,e,a){return o!==e?(a-o)/(e-o):0}function dl(o,e,a){return(1-a)*o+a*e}function yM(o,e,a,s){return dl(o,e,1-Math.exp(-a*s))}function MM(o,e=1){return e-Math.abs(Bp(o,e*2)-e)}function EM(o,e,a){return o<=e?0:o>=a?1:(o=(o-e)/(a-e),o*o*(3-2*o))}function TM(o,e,a){return o<=e?0:o>=a?1:(o=(o-e)/(a-e),o*o*o*(o*(o*6-15)+10))}function AM(o,e){return o+Math.floor(Math.random()*(e-o+1))}function bM(o,e){return o+Math.random()*(e-o)}function RM(o){return o*(.5-Math.random())}function CM(o){o!==void 0&&(h_=o);let e=h_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wM(o){return o*hl}function DM(o){return o*vl}function UM(o){return(o&o-1)===0&&o!==0}function NM(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function LM(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function OM(o,e,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),_=d(a/2),m=f((e+s)/2),v=d((e+s)/2),p=f((e-s)/2),x=d((e-s)/2),M=f((s-e)/2),w=d((s-e)/2);switch(u){case"XYX":o.set(h*v,_*p,_*x,h*m);break;case"YZY":o.set(_*x,h*v,_*p,h*m);break;case"ZXZ":o.set(_*p,_*x,h*v,h*m);break;case"XZX":o.set(h*v,_*w,_*M,h*m);break;case"YXY":o.set(_*M,h*v,_*w,h*m);break;case"ZYZ":o.set(_*w,_*M,h*v,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Zs(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Hn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const od={DEG2RAD:hl,RAD2DEG:vl,generateUUID:so,clamp:Me,euclideanModulo:Bp,mapLinear:xM,inverseLerp:SM,lerp:dl,damp:yM,pingpong:MM,smoothstep:EM,smootherstep:TM,randInt:AM,randFloat:bM,randFloatSpread:RM,seededRandom:CM,degToRad:wM,radToDeg:DM,isPowerOfTwo:UM,ceilPowerOfTwo:NM,floorPowerOfTwo:LM,setQuaternionFromProperEuler:OM,normalize:Hn,denormalize:Zs};class Re{constructor(e=0,a=0){Re.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,s=this.y,u=e.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Me(this.x,e.x,a.x),this.y=Me(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Me(this.x,e,a),this.y=Me(this.y,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sl{constructor(e=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=u}static slerpFlat(e,a,s,u,f,d,h){let _=s[u+0],m=s[u+1],v=s[u+2],p=s[u+3];const x=f[d+0],M=f[d+1],w=f[d+2],U=f[d+3];if(h===0){e[a+0]=_,e[a+1]=m,e[a+2]=v,e[a+3]=p;return}if(h===1){e[a+0]=x,e[a+1]=M,e[a+2]=w,e[a+3]=U;return}if(p!==U||_!==x||m!==M||v!==w){let y=1-h;const S=_*x+m*M+v*w+p*U,N=S>=0?1:-1,D=1-S*S;if(D>Number.EPSILON){const B=Math.sqrt(D),P=Math.atan2(B,S*N);y=Math.sin(y*P)/B,h=Math.sin(h*P)/B}const b=h*N;if(_=_*y+x*b,m=m*y+M*b,v=v*y+w*b,p=p*y+U*b,y===1-h){const B=1/Math.sqrt(_*_+m*m+v*v+p*p);_*=B,m*=B,v*=B,p*=B}}e[a]=_,e[a+1]=m,e[a+2]=v,e[a+3]=p}static multiplyQuaternionsFlat(e,a,s,u,f,d){const h=s[u],_=s[u+1],m=s[u+2],v=s[u+3],p=f[d],x=f[d+1],M=f[d+2],w=f[d+3];return e[a]=h*w+v*p+_*M-m*x,e[a+1]=_*w+v*x+m*p-h*M,e[a+2]=m*w+v*M+h*x-_*p,e[a+3]=v*w-h*p-_*x-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,u){return this._x=e,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,_=Math.sin,m=h(s/2),v=h(u/2),p=h(f/2),x=_(s/2),M=_(u/2),w=_(f/2);switch(d){case"XYZ":this._x=x*v*p+m*M*w,this._y=m*M*p-x*v*w,this._z=m*v*w+x*M*p,this._w=m*v*p-x*M*w;break;case"YXZ":this._x=x*v*p+m*M*w,this._y=m*M*p-x*v*w,this._z=m*v*w-x*M*p,this._w=m*v*p+x*M*w;break;case"ZXY":this._x=x*v*p-m*M*w,this._y=m*M*p+x*v*w,this._z=m*v*w+x*M*p,this._w=m*v*p-x*M*w;break;case"ZYX":this._x=x*v*p-m*M*w,this._y=m*M*p+x*v*w,this._z=m*v*w-x*M*p,this._w=m*v*p+x*M*w;break;case"YZX":this._x=x*v*p+m*M*w,this._y=m*M*p+x*v*w,this._z=m*v*w-x*M*p,this._w=m*v*p-x*M*w;break;case"XZY":this._x=x*v*p-m*M*w,this._y=m*M*p-x*v*w,this._z=m*v*w+x*M*p,this._w=m*v*p+x*M*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const s=a/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],_=a[9],m=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-m)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-_)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+m)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-m)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+m)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,a){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const s=e._x,u=e._y,f=e._z,d=e._w,h=a._x,_=a._y,m=a._z,v=a._w;return this._x=s*v+d*h+u*m-f*_,this._y=u*v+d*_+f*h-s*m,this._z=f*v+d*m+s*_-u*h,this._w=d*v-s*h-u*_-f*m,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+u*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const _=1-h*h;if(_<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(_),v=Math.atan2(m,h),p=Math.sin((1-a)*v)/m,x=Math.sin(a*v)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(e=0,a=0,s=0){st.prototype.isVector3=!0,this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(d_.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(d_.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const a=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,_=e.w,m=2*(d*u-h*s),v=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+_*m+d*p-h*v,this.y=s+_*v+h*m-f*p,this.z=u+_*p+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Me(this.x,e.x,a.x),this.y=Me(this.y,e.y,a.y),this.z=Me(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Me(this.x,e,a),this.y=Me(this.y,e,a),this.z=Me(this.z,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const s=e.x,u=e.y,f=e.z,d=a.x,h=a.y,_=a.z;return this.x=u*_-f*h,this.y=f*d-s*_,this.z=s*h-u*d,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return ld.copy(this).projectOnVector(e),this.sub(ld)}reflect(e){return this.sub(ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return a*a+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){const u=Math.sin(a)*e;return this.x=u*Math.sin(s),this.y=Math.cos(a)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ld=new st,d_=new Sl;class pe{constructor(e,a,s,u,f,d,h,_,m){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,u,f,d,h,_,m)}set(e,a,s,u,f,d,h,_,m){const v=this.elements;return v[0]=e,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],_=s[6],m=s[1],v=s[4],p=s[7],x=s[2],M=s[5],w=s[8],U=u[0],y=u[3],S=u[6],N=u[1],D=u[4],b=u[7],B=u[2],P=u[5],L=u[8];return f[0]=d*U+h*N+_*B,f[3]=d*y+h*D+_*P,f[6]=d*S+h*b+_*L,f[1]=m*U+v*N+p*B,f[4]=m*y+v*D+p*P,f[7]=m*S+v*b+p*L,f[2]=x*U+M*N+w*B,f[5]=x*y+M*D+w*P,f[8]=x*S+M*b+w*L,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],m=e[7],v=e[8];return a*d*v-a*h*m-s*f*v+s*h*_+u*f*m-u*d*_}invert(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],m=e[7],v=e[8],p=v*d-h*m,x=h*_-v*f,M=m*f-d*_,w=a*p+s*x+u*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/w;return e[0]=p*U,e[1]=(u*m-v*s)*U,e[2]=(h*s-u*d)*U,e[3]=x*U,e[4]=(v*a-u*_)*U,e[5]=(u*f-h*a)*U,e[6]=M*U,e[7]=(s*_-m*a)*U,e[8]=(d*a-s*f)*U,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,u,f,d,h){const _=Math.cos(f),m=Math.sin(f);return this.set(s*_,s*m,-s*(_*d+m*h)+d+e,-u*m,u*_,-u*(-m*d+_*h)+h+a,0,0,1),this}scale(e,a){return this.premultiply(ud.makeScale(e,a)),this}rotate(e){return this.premultiply(ud.makeRotation(-e)),this}translate(e,a){return this.premultiply(ud.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,s=e.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ud=new pe;function _v(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ec(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function zM(){const o=Ec("canvas");return o.style.display="block",o}const p_={};function Js(o){o in p_||(p_[o]=!0,console.warn(o))}function PM(o,e,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const m_=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g_=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IM(){const o={enabled:!0,workingColorSpace:io,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Xe&&(u.r=Sa(u.r),u.g=Sa(u.g),u.b=Sa(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Xe&&(u.r=$s(u.r),u.g=$s(u.g),u.b=$s(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===er?yc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[io]:{primaries:e,whitePoint:s,transfer:yc,toXYZ:m_,fromXYZ:g_,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:m_,fromXYZ:g_,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),o}const Ue=IM();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $s(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Os;class BM{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Os===void 0&&(Os=Ec("canvas")),Os.width=e.width,Os.height=e.height;const u=Os.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=Os}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=Ec("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(e.data){const a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Sa(a[s]/255)*255):a[s]=Sa(a[s]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let FM=0;class Fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const a=this.data;return a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(cd(u[d].image)):f.push(cd(u[d]))}else f=cd(u);s.url=f}return a||(e.images[this.uuid]=s),s}}function cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?BM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let HM=0;const fd=new st;class kn extends ro{constructor(e=kn.DEFAULT_IMAGE,a=kn.DEFAULT_MAPPING,s=Gr,u=Gr,f=qi,d=Vr,h=Ui,_=Zi,m=kn.DEFAULT_ANISOTROPY,v=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=so(),this.name="",this.source=new Fp(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=_,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fd).x}get height(){return this.source.getSize(fd).y}get depth(){return this.source.getSize(fd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zd:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case Kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zd:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case Kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=lv;kn.DEFAULT_ANISOTROPY=1;class ke{constructor(e=0,a=0,s=0,u=1){ke.prototype.isVector4=!0,this.x=e,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,s,u){return this.x=e,this.y=a,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,s,u,f;const _=e.elements,m=_[0],v=_[4],p=_[8],x=_[1],M=_[5],w=_[9],U=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(p-U)<.01&&Math.abs(w-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+U)<.1&&Math.abs(w+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const D=(m+1)/2,b=(M+1)/2,B=(S+1)/2,P=(v+x)/4,L=(p+U)/4,z=(w+y)/4;return D>b&&D>B?D<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(D),u=P/s,f=L/s):b>B?b<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(b),s=P/u,f=z/u):B<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(B),s=L/f,u=z/f),this.set(s,u,f,a),this}let N=Math.sqrt((y-w)*(y-w)+(p-U)*(p-U)+(x-v)*(x-v));return Math.abs(N)<.001&&(N=1),this.x=(y-w)/N,this.y=(p-U)/N,this.z=(x-v)/N,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Me(this.x,e.x,a.x),this.y=Me(this.y,e.y,a.y),this.z=Me(this.z,e.z,a.z),this.w=Me(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Me(this.x,e,a),this.y=Me(this.y,e,a),this.z=Me(this.z,e,a),this.w=Me(this.w,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this.w=e.w+(a.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GM extends ro{constructor(e=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=s.depth,this.scissor=new ke(0,0,e,a),this.scissorTest=!1,this.viewport=new ke(0,0,e,a);const u={width:e,height:a,depth:s.depth},f=new kn(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const a={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,s=1){if(this.width!==e||this.height!==a||this.depth!==s){this.width=e,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,s=e.textures.length;a<s;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},e.textures[a].image);this.textures[a].source=new Fp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends GM{constructor(e=1,a=1,s={}){super(e,a,s),this.isWebGLRenderTarget=!0}}class vv extends kn{constructor(e=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:s,depth:u},this.magFilter=ui,this.minFilter=ui,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class VM extends kn{constructor(e=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:s,depth:u},this.magFilter=ui,this.minFilter=ui,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qr{constructor(e=new st(1/0,1/0,1/0),a=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(Ri.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(Ri.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const s=Ri.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ri):Ri.fromBufferAttribute(f,d),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),qu.copy(s.boundingBox)),qu.applyMatrix4(e.matrixWorld),this.union(qu)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(al),Wu.subVectors(this.max,al),zs.subVectors(e.a,al),Ps.subVectors(e.b,al),Is.subVectors(e.c,al),Za.subVectors(Ps,zs),Ka.subVectors(Is,Ps),Ur.subVectors(zs,Is);let a=[0,-Za.z,Za.y,0,-Ka.z,Ka.y,0,-Ur.z,Ur.y,Za.z,0,-Za.x,Ka.z,0,-Ka.x,Ur.z,0,-Ur.x,-Za.y,Za.x,0,-Ka.y,Ka.x,0,-Ur.y,Ur.x,0];return!hd(a,zs,Ps,Is,Wu)||(a=[1,0,0,0,1,0,0,0,1],!hd(a,zs,Ps,Is,Wu))?!1:(ju.crossVectors(Za,Ka),a=[ju.x,ju.y,ju.z],hd(a,zs,Ps,Is,Wu))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ha=[new st,new st,new st,new st,new st,new st,new st,new st],Ri=new st,qu=new qr,zs=new st,Ps=new st,Is=new st,Za=new st,Ka=new st,Ur=new st,al=new st,Wu=new st,ju=new st,Nr=new st;function hd(o,e,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Nr.fromArray(o,f);const h=u.x*Math.abs(Nr.x)+u.y*Math.abs(Nr.y)+u.z*Math.abs(Nr.z),_=e.dot(Nr),m=a.dot(Nr),v=s.dot(Nr);if(Math.max(-Math.max(_,m,v),Math.min(_,m,v))>h)return!1}return!0}const XM=new qr,rl=new st,dd=new st;class oo{constructor(e=new st,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const s=this.center;a!==void 0?s.copy(a):XM.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);const a=rl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(rl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(dd)),this.expandByPoint(rl.copy(e.center).sub(dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const da=new st,pd=new st,Zu=new st,Qa=new st,md=new st,Ku=new st,gd=new st;class kM{constructor(e=new st,a=new st(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,da)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=da.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(e))}distanceSqToSegment(e,a,s,u){pd.copy(e).add(a).multiplyScalar(.5),Zu.copy(a).sub(e).normalize(),Qa.copy(this.origin).sub(pd);const f=e.distanceTo(a)*.5,d=-this.direction.dot(Zu),h=Qa.dot(this.direction),_=-Qa.dot(Zu),m=Qa.lengthSq(),v=Math.abs(1-d*d);let p,x,M,w;if(v>0)if(p=d*_-h,x=d*h-_,w=f*v,p>=0)if(x>=-w)if(x<=w){const U=1/v;p*=U,x*=U,M=p*(p+d*x+2*h)+x*(d*p+x+2*_)+m}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;else x<=-w?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+m):x<=w?(p=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(pd).addScaledVector(Zu,x),M}intersectSphere(e,a){da.subVectors(e.center,this.origin);const s=da.dot(this.direction),u=da.dot(da)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,_=s+d;return _<0?null:h<0?this.at(_,a):this.at(h,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/a;return s>=0?s:null}intersectPlane(e,a){const s=this.distanceToPlane(e);return s===null?null:this.at(s,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let s,u,f,d,h,_;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,u=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,u=(e.min.x-x.x)*m),v>=0?(f=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(e.min.z-x.z)*p,_=(e.max.z-x.z)*p):(h=(e.max.z-x.z)*p,_=(e.min.z-x.z)*p),s>_||h>u)||((h>s||s!==s)&&(s=h),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(e){return this.intersectBox(e,da)!==null}intersectTriangle(e,a,s,u,f){md.subVectors(a,e),Ku.subVectors(s,e),gd.crossVectors(md,Ku);let d=this.direction.dot(gd),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Qa.subVectors(this.origin,e);const _=h*this.direction.dot(Ku.crossVectors(Qa,Ku));if(_<0)return null;const m=h*this.direction.dot(md.cross(Qa));if(m<0||_+m>d)return null;const v=-h*Qa.dot(gd);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,a,s,u,f,d,h,_,m,v,p,x,M,w,U,y){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,u,f,d,h,_,m,v,p,x,M,w,U,y)}set(e,a,s,u,f,d,h,_,m,v,p,x,M,w,U,y){const S=this.elements;return S[0]=e,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=_,S[2]=m,S[6]=v,S[10]=p,S[14]=x,S[3]=M,S[7]=w,S[11]=U,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){const a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,s=e.elements,u=1/Bs.setFromMatrixColumn(e,0).length(),f=1/Bs.setFromMatrixColumn(e,1).length(),d=1/Bs.setFromMatrixColumn(e,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),_=Math.cos(u),m=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const x=d*v,M=d*p,w=h*v,U=h*p;a[0]=_*v,a[4]=-_*p,a[8]=m,a[1]=M+w*m,a[5]=x-U*m,a[9]=-h*_,a[2]=U-x*m,a[6]=w+M*m,a[10]=d*_}else if(e.order==="YXZ"){const x=_*v,M=_*p,w=m*v,U=m*p;a[0]=x+U*h,a[4]=w*h-M,a[8]=d*m,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-w,a[6]=U+x*h,a[10]=d*_}else if(e.order==="ZXY"){const x=_*v,M=_*p,w=m*v,U=m*p;a[0]=x-U*h,a[4]=-d*p,a[8]=w+M*h,a[1]=M+w*h,a[5]=d*v,a[9]=U-x*h,a[2]=-d*m,a[6]=h,a[10]=d*_}else if(e.order==="ZYX"){const x=d*v,M=d*p,w=h*v,U=h*p;a[0]=_*v,a[4]=w*m-M,a[8]=x*m+U,a[1]=_*p,a[5]=U*m+x,a[9]=M*m-w,a[2]=-m,a[6]=h*_,a[10]=d*_}else if(e.order==="YZX"){const x=d*_,M=d*m,w=h*_,U=h*m;a[0]=_*v,a[4]=U-x*p,a[8]=w*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-m*v,a[6]=M*p+w,a[10]=x-U*p}else if(e.order==="XZY"){const x=d*_,M=d*m,w=h*_,U=h*m;a[0]=_*v,a[4]=-p,a[8]=m*v,a[1]=x*p+U,a[5]=d*v,a[9]=M*p-w,a[2]=w*p-M,a[6]=h*v,a[10]=U*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(YM,e,qM)}lookAt(e,a,s){const u=this.elements;return ri.subVectors(e,a),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ja.crossVectors(s,ri),Ja.lengthSq()===0&&(Math.abs(s.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ja.crossVectors(s,ri)),Ja.normalize(),Qu.crossVectors(ri,Ja),u[0]=Ja.x,u[4]=Qu.x,u[8]=ri.x,u[1]=Ja.y,u[5]=Qu.y,u[9]=ri.y,u[2]=Ja.z,u[6]=Qu.z,u[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],_=s[8],m=s[12],v=s[1],p=s[5],x=s[9],M=s[13],w=s[2],U=s[6],y=s[10],S=s[14],N=s[3],D=s[7],b=s[11],B=s[15],P=u[0],L=u[4],z=u[8],R=u[12],A=u[1],O=u[5],q=u[9],W=u[13],K=u[2],at=u[6],k=u[10],nt=u[14],j=u[3],_t=u[7],gt=u[11],Dt=u[15];return f[0]=d*P+h*A+_*K+m*j,f[4]=d*L+h*O+_*at+m*_t,f[8]=d*z+h*q+_*k+m*gt,f[12]=d*R+h*W+_*nt+m*Dt,f[1]=v*P+p*A+x*K+M*j,f[5]=v*L+p*O+x*at+M*_t,f[9]=v*z+p*q+x*k+M*gt,f[13]=v*R+p*W+x*nt+M*Dt,f[2]=w*P+U*A+y*K+S*j,f[6]=w*L+U*O+y*at+S*_t,f[10]=w*z+U*q+y*k+S*gt,f[14]=w*R+U*W+y*nt+S*Dt,f[3]=N*P+D*A+b*K+B*j,f[7]=N*L+D*O+b*at+B*_t,f[11]=N*z+D*q+b*k+B*gt,f[15]=N*R+D*W+b*nt+B*Dt,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],_=e[9],m=e[13],v=e[2],p=e[6],x=e[10],M=e[14],w=e[3],U=e[7],y=e[11],S=e[15];return w*(+f*_*p-u*m*p-f*h*x+s*m*x+u*h*M-s*_*M)+U*(+a*_*M-a*m*x+f*d*x-u*d*M+u*m*v-f*_*v)+y*(+a*m*p-a*h*M-f*d*p+s*d*M+f*h*v-s*m*v)+S*(-u*h*v-a*_*p+a*h*x+u*d*p-s*d*x+s*_*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=a,u[14]=s),this}invert(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],m=e[7],v=e[8],p=e[9],x=e[10],M=e[11],w=e[12],U=e[13],y=e[14],S=e[15],N=p*y*m-U*x*m+U*_*M-h*y*M-p*_*S+h*x*S,D=w*x*m-v*y*m-w*_*M+d*y*M+v*_*S-d*x*S,b=v*U*m-w*p*m+w*h*M-d*U*M-v*h*S+d*p*S,B=w*p*_-v*U*_-w*h*x+d*U*x+v*h*y-d*p*y,P=a*N+s*D+u*b+f*B;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return e[0]=N*L,e[1]=(U*x*f-p*y*f-U*u*M+s*y*M+p*u*S-s*x*S)*L,e[2]=(h*y*f-U*_*f+U*u*m-s*y*m-h*u*S+s*_*S)*L,e[3]=(p*_*f-h*x*f-p*u*m+s*x*m+h*u*M-s*_*M)*L,e[4]=D*L,e[5]=(v*y*f-w*x*f+w*u*M-a*y*M-v*u*S+a*x*S)*L,e[6]=(w*_*f-d*y*f-w*u*m+a*y*m+d*u*S-a*_*S)*L,e[7]=(d*x*f-v*_*f+v*u*m-a*x*m-d*u*M+a*_*M)*L,e[8]=b*L,e[9]=(w*p*f-v*U*f-w*s*M+a*U*M+v*s*S-a*p*S)*L,e[10]=(d*U*f-w*h*f+w*s*m-a*U*m-d*s*S+a*h*S)*L,e[11]=(v*h*f-d*p*f-v*s*m+a*p*m+d*s*M-a*h*M)*L,e[12]=B*L,e[13]=(v*U*u-w*p*u+w*s*x-a*U*x-v*s*y+a*p*y)*L,e[14]=(w*h*u-d*U*u-w*s*_+a*U*_+d*s*y-a*h*y)*L,e[15]=(d*p*u-v*h*u+v*s*_-a*p*_-d*s*x+a*h*x)*L,this}scale(e){const a=this.elements,s=e.x,u=e.y,f=e.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=e.x,h=e.y,_=e.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-u*_,m*_+u*h,0,m*h+u*_,v*h+s,v*_-u*d,0,m*_-u*h,v*_+u*d,f*_*_+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,a,u,1,0,0,0,0,1),this}compose(e,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,_=a._w,m=f+f,v=d+d,p=h+h,x=f*m,M=f*v,w=f*p,U=d*v,y=d*p,S=h*p,N=_*m,D=_*v,b=_*p,B=s.x,P=s.y,L=s.z;return u[0]=(1-(U+S))*B,u[1]=(M+b)*B,u[2]=(w-D)*B,u[3]=0,u[4]=(M-b)*P,u[5]=(1-(x+S))*P,u[6]=(y+N)*P,u[7]=0,u[8]=(w+D)*L,u[9]=(y-N)*L,u[10]=(1-(x+U))*L,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,a,s){const u=this.elements;let f=Bs.set(u[0],u[1],u[2]).length();const d=Bs.set(u[4],u[5],u[6]).length(),h=Bs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ci.copy(this);const m=1/f,v=1/d,p=1/h;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=v,Ci.elements[5]*=v,Ci.elements[6]*=v,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,a.setFromRotationMatrix(Ci),s.x=f,s.y=d,s.z=h,this}makePerspective(e,a,s,u,f,d,h=ji,_=!1){const m=this.elements,v=2*f/(a-e),p=2*f/(s-u),x=(a+e)/(a-e),M=(s+u)/(s-u);let w,U;if(_)w=f/(d-f),U=d*f/(d-f);else if(h===ji)w=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===Mc)w=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=w,m[14]=U,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,a,s,u,f,d,h=ji,_=!1){const m=this.elements,v=2/(a-e),p=2/(s-u),x=-(a+e)/(a-e),M=-(s+u)/(s-u);let w,U;if(_)w=1/(d-f),U=d/(d-f);else if(h===ji)w=-2/(d-f),U=-(d+f)/(d-f);else if(h===Mc)w=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=w,m[14]=U,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const a=this.elements,s=e.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}}const Bs=new st,Ci=new Je,YM=new st(0,0,0),qM=new st(1,1,1),Ja=new st,Qu=new st,ri=new st,__=new Je,v_=new Sl;class Ni{constructor(e=0,a=0,s=0,u=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,u=this._order){return this._x=e,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],_=u[1],m=u[5],v=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(_,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Me(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return __.makeRotationFromQuaternion(e),this.setFromRotationMatrix(__,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return v_.setFromEuler(this),this.setFromQuaternion(v_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class xv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WM=0;const x_=new st,Fs=new Sl,pa=new Je,Ju=new st,sl=new st,jM=new st,ZM=new Sl,S_=new st(1,0,0),y_=new st(0,1,0),M_=new st(0,0,1),E_={type:"added"},KM={type:"removed"},Hs={type:"childadded",child:null},_d={type:"childremoved",child:null};class wn extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WM++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new st,a=new Ni,s=new Sl,u=new st(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Je},normalMatrix:{value:new pe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Fs.setFromAxisAngle(e,a),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,a){return Fs.setFromAxisAngle(e,a),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(S_,e)}rotateY(e){return this.rotateOnAxis(y_,e)}rotateZ(e){return this.rotateOnAxis(M_,e)}translateOnAxis(e,a){return x_.copy(e).applyQuaternion(this.quaternion),this.position.add(x_.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(S_,e)}translateY(e){return this.translateOnAxis(y_,e)}translateZ(e){return this.translateOnAxis(M_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?Ju.copy(e):Ju.set(e,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(sl,Ju,this.up):pa.lookAt(Ju,sl,this.up),this.quaternion.setFromRotationMatrix(pa),u&&(pa.extractRotation(u.matrixWorld),Fs.setFromRotationMatrix(pa),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(E_),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(KM),_d.child=e,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(E_),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,a);if(d!==void 0)return d}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,jM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,ZM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,_){return h[_.uuid]===void 0&&(h[_.uuid]=_.toJSON(e)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const _=h.shapes;if(Array.isArray(_))for(let m=0,v=_.length;m<v;m++){const p=_[m];f(e.shapes,p)}else f(e.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let _=0,m=this.material.length;_<m;_++)h.push(f(e.materials,this.material[_]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const _=this.animations[h];u.animations.push(f(e.animations,_))}}if(a){const h=d(e.geometries),_=d(e.materials),m=d(e.textures),v=d(e.images),p=d(e.shapes),x=d(e.skeletons),M=d(e.animations),w=d(e.nodes);h.length>0&&(s.geometries=h),_.length>0&&(s.materials=_),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),w.length>0&&(s.nodes=w)}return s.object=u,s;function d(h){const _=[];for(const m in h){const v=h[m];delete v.metadata,_.push(v)}return _}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}wn.DEFAULT_UP=new st(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new st,ma=new st,vd=new st,ga=new st,Gs=new st,Vs=new st,T_=new st,xd=new st,Sd=new st,yd=new st,Md=new ke,Ed=new ke,Td=new ke;class Di{constructor(e=new st,a=new st,s=new st){this.a=e,this.b=a,this.c=s}static getNormal(e,a,s,u){u.subVectors(s,a),wi.subVectors(e,a),u.cross(wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,a,s,u,f){wi.subVectors(u,a),ma.subVectors(s,a),vd.subVectors(e,a);const d=wi.dot(wi),h=wi.dot(ma),_=wi.dot(vd),m=ma.dot(ma),v=ma.dot(vd),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(m*_-h*v)*x,w=(d*v-h*_)*x;return f.set(1-M-w,w,M)}static containsPoint(e,a,s,u){return this.getBarycoord(e,a,s,u,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,a,s,u,f,d,h,_){return this.getBarycoord(e,a,s,u,ga)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,ga.x),_.addScaledVector(d,ga.y),_.addScaledVector(h,ga.z),_)}static getInterpolatedAttribute(e,a,s,u,f,d){return Md.setScalar(0),Ed.setScalar(0),Td.setScalar(0),Md.fromBufferAttribute(e,a),Ed.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Md,f.x),d.addScaledVector(Ed,f.y),d.addScaledVector(Td,f.z),d}static isFrontFacing(e,a,s,u){return wi.subVectors(s,a),ma.subVectors(e,a),wi.cross(ma).dot(u)<0}set(e,a,s){return this.a.copy(e),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(e,a,s,u){return this.a.copy(e[a]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,a,s,u){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),wi.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Di.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,s,u,f){return Di.getInterpolation(e,this.a,this.b,this.c,a,s,u,f)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const s=this.a,u=this.b,f=this.c;let d,h;Gs.subVectors(u,s),Vs.subVectors(f,s),xd.subVectors(e,s);const _=Gs.dot(xd),m=Vs.dot(xd);if(_<=0&&m<=0)return a.copy(s);Sd.subVectors(e,u);const v=Gs.dot(Sd),p=Vs.dot(Sd);if(v>=0&&p<=v)return a.copy(u);const x=_*p-v*m;if(x<=0&&_>=0&&v<=0)return d=_/(_-v),a.copy(s).addScaledVector(Gs,d);yd.subVectors(e,f);const M=Gs.dot(yd),w=Vs.dot(yd);if(w>=0&&M<=w)return a.copy(f);const U=M*m-_*w;if(U<=0&&m>=0&&w<=0)return h=m/(m-w),a.copy(s).addScaledVector(Vs,h);const y=v*w-M*p;if(y<=0&&p-v>=0&&M-w>=0)return T_.subVectors(f,u),h=(p-v)/(p-v+(M-w)),a.copy(u).addScaledVector(T_,h);const S=1/(y+U+x);return d=U*S,h=x*S,a.copy(s).addScaledVector(Gs,d).addScaledVector(Vs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$a={h:0,s:0,l:0},$u={h:0,s:0,l:0};function Ad(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class me{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.colorSpaceToWorking(this,a),this}setRGB(e,a,s,u=Ue.workingColorSpace){return this.r=e,this.g=a,this.b=s,Ue.colorSpaceToWorking(this,u),this}setHSL(e,a,s,u=Ue.workingColorSpace){if(e=Bp(e,1),a=Me(a,0,1),s=Me(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ad(d,f,e+1/3),this.g=Ad(d,f,e),this.b=Ad(d,f,e-1/3)}return Ue.colorSpaceToWorking(this,u),this}setStyle(e,a=oi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=oi){const s=Sv[e.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Ue.workingToColorSpace(On.copy(this),e),Math.round(Me(On.r*255,0,255))*65536+Math.round(Me(On.g*255,0,255))*256+Math.round(Me(On.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Ue.workingColorSpace){Ue.workingToColorSpace(On.copy(this),a);const s=On.r,u=On.g,f=On.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let _,m;const v=(h+d)/2;if(h===d)_=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-s)/p+2;break;case f:_=(s-u)/p+4;break}_/=6}return e.h=_,e.s=m,e.l=v,e}getRGB(e,a=Ue.workingColorSpace){return Ue.workingToColorSpace(On.copy(this),a),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=oi){Ue.workingToColorSpace(On.copy(this),e);const a=On.r,s=On.g,u=On.b;return e!==oi?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,a,s){return this.getHSL($a),this.setHSL($a.h+e,$a.s+a,$a.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL($a),e.getHSL($u);const s=dl($a.h,$u.h,a),u=dl($a.s,$u.s,a),f=dl($a.l,$u.l,a);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new me;me.NAMES=Sv;let QM=0;class lo extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Qs,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=Fd,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(s.blending=this.blending),this.side!==ar&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Bd&&(s.blendSrc=this.blendSrc),this.blendDst!==Fd&&(s.blendDst=this.blendDst),this.blendEquation!==Fr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const _=f[h];delete _.metadata,d.push(_)}return d}if(a){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yv extends lo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new st,tc=new Re;let JM=0;class Vn{constructor(e,a,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JM++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=c_,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=a.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)tc.fromBufferAttribute(this,a),tc.applyMatrix3(e),this.setXY(a,tc.x,tc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=Zs(s,this.array)),s}setComponent(e,a,s){return this.normalized&&(s=Hn(s,this.array)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Zs(a,this.array)),a}setX(e,a){return this.normalized&&(a=Hn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Zs(a,this.array)),a}setY(e,a){return this.normalized&&(a=Hn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Zs(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Hn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Zs(a,this.array)),a}setW(e,a){return this.normalized&&(a=Hn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=Hn(a,this.array),s=Hn(s,this.array)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,u){return e*=this.itemSize,this.normalized&&(a=Hn(a,this.array),s=Hn(s,this.array),u=Hn(u,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,a,s,u,f){return e*=this.itemSize,this.normalized&&(a=Hn(a,this.array),s=Hn(s,this.array),u=Hn(u,this.array),f=Hn(f,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==c_&&(e.usage=this.usage),e}}class Mv extends Vn{constructor(e,a,s){super(new Uint16Array(e),a,s)}}class Ev extends Vn{constructor(e,a,s){super(new Uint32Array(e),a,s)}}class Xr extends Vn{constructor(e,a,s){super(new Float32Array(e),a,s)}}let $M=0;const Si=new Je,bd=new wn,Xs=new st,si=new qr,ol=new qr,Mn=new st;class sr extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_v(e)?Ev:Mv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new pe().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,a,s){return Si.makeTranslation(e,a,s),this.applyMatrix4(Si),this}scale(e,a,s){return Si.makeScale(e,a,s),this.applyMatrix4(Si),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Xr(s,3))}else{const s=Math.min(e.length,a.count);for(let u=0;u<s;u++){const f=e[u];a.setXYZ(u,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];si.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(e),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ol.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(si.min,ol.min),si.expandByPoint(Mn),Mn.addVectors(si.max,ol.max),si.expandByPoint(Mn)):(si.expandByPoint(ol.min),si.expandByPoint(ol.max))}si.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)Mn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],_=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)Mn.fromBufferAttribute(h,m),_&&(Xs.fromBufferAttribute(e,m),Mn.add(Xs)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],_=[];for(let z=0;z<s.count;z++)h[z]=new st,_[z]=new st;const m=new st,v=new st,p=new st,x=new Re,M=new Re,w=new Re,U=new st,y=new st;function S(z,R,A){m.fromBufferAttribute(s,z),v.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(f,z),M.fromBufferAttribute(f,R),w.fromBufferAttribute(f,A),v.sub(m),p.sub(m),M.sub(x),w.sub(x);const O=1/(M.x*w.y-w.x*M.y);isFinite(O)&&(U.copy(v).multiplyScalar(w.y).addScaledVector(p,-M.y).multiplyScalar(O),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-w.x).multiplyScalar(O),h[z].add(U),h[R].add(U),h[A].add(U),_[z].add(y),_[R].add(y),_[A].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let z=0,R=N.length;z<R;++z){const A=N[z],O=A.start,q=A.count;for(let W=O,K=O+q;W<K;W+=3)S(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const D=new st,b=new st,B=new st,P=new st;function L(z){B.fromBufferAttribute(u,z),P.copy(B);const R=h[z];D.copy(R),D.sub(B.multiplyScalar(B.dot(R))).normalize(),b.crossVectors(P,R);const O=b.dot(_[z])<0?-1:1;d.setXYZW(z,D.x,D.y,D.z,O)}for(let z=0,R=N.length;z<R;++z){const A=N[z],O=A.start,q=A.count;for(let W=O,K=O+q;W<K;W+=3)L(e.getX(W+0)),L(e.getX(W+1)),L(e.getX(W+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Vn(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new st,f=new st,d=new st,h=new st,_=new st,m=new st,v=new st,p=new st;if(e)for(let x=0,M=e.count;x<M;x+=3){const w=e.getX(x+0),U=e.getX(x+1),y=e.getX(x+2);u.fromBufferAttribute(a,w),f.fromBufferAttribute(a,U),d.fromBufferAttribute(a,y),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),h.fromBufferAttribute(s,w),_.fromBufferAttribute(s,U),m.fromBufferAttribute(s,y),h.add(v),_.add(v),m.add(v),s.setXYZ(w,h.x,h.y,h.z),s.setXYZ(U,_.x,_.y,_.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)Mn.fromBufferAttribute(e,a),Mn.normalize(),e.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(h,_){const m=h.array,v=h.itemSize,p=h.normalized,x=new m.constructor(_.length*v);let M=0,w=0;for(let U=0,y=_.length;U<y;U++){h.isInterleavedBufferAttribute?M=_[U]*h.data.stride+h.offset:M=_[U]*v;for(let S=0;S<v;S++)x[w++]=m[M++]}return new Vn(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new sr,s=this.index.array,u=this.attributes;for(const h in u){const _=u[h],m=e(_,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const _=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const x=m[v],M=e(x,s);_.push(M)}a.morphAttributes[h]=_}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,_=d.length;h<_;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const m in _)_[m]!==void 0&&(e[m]=_[m]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const m=s[_];e.data.attributes[_]=m.toJSON(e.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const m=this.morphAttributes[_],v=[];for(let p=0,x=m.length;p<x;p++){const M=m[p];v.push(M.toJSON(e.data))}v.length>0&&(u[_]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const v=u[m];this.setAttribute(m,v.clone(a))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const _=e.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const A_=new Je,Lr=new kM,ec=new oo,b_=new st,nc=new st,ic=new st,ac=new st,Rd=new st,rc=new st,R_=new st,sc=new st;class gn extends wn{constructor(e=new sr,a=new yv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){rc.set(0,0,0);for(let _=0,m=f.length;_<m;_++){const v=h[_],p=f[_];v!==0&&(Rd.fromBufferAttribute(p,e),d?rc.addScaledVector(Rd,v):rc.addScaledVector(Rd.sub(a),v))}a.add(rc)}return a}raycast(e,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ec.copy(s.boundingSphere),ec.applyMatrix4(f),Lr.copy(e.ray).recast(e.near),!(ec.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(ec,b_)===null||Lr.origin.distanceToSquared(b_)>(e.far-e.near)**2))&&(A_.copy(f).invert(),Lr.copy(e.ray).applyMatrix4(A_),!(s.boundingBox!==null&&Lr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,a,Lr)))}_computeIntersections(e,a,s){let u;const f=this.geometry,d=this.material,h=f.index,_=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let w=0,U=x.length;w<U;w++){const y=x[w],S=d[y.materialIndex],N=Math.max(y.start,M.start),D=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let b=N,B=D;b<B;b+=3){const P=h.getX(b),L=h.getX(b+1),z=h.getX(b+2);u=oc(this,S,e,s,m,v,p,P,L,z),u&&(u.faceIndex=Math.floor(b/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const w=Math.max(0,M.start),U=Math.min(h.count,M.start+M.count);for(let y=w,S=U;y<S;y+=3){const N=h.getX(y),D=h.getX(y+1),b=h.getX(y+2);u=oc(this,d,e,s,m,v,p,N,D,b),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(d))for(let w=0,U=x.length;w<U;w++){const y=x[w],S=d[y.materialIndex],N=Math.max(y.start,M.start),D=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let b=N,B=D;b<B;b+=3){const P=b,L=b+1,z=b+2;u=oc(this,S,e,s,m,v,p,P,L,z),u&&(u.faceIndex=Math.floor(b/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const w=Math.max(0,M.start),U=Math.min(_.count,M.start+M.count);for(let y=w,S=U;y<S;y+=3){const N=y,D=y+1,b=y+2;u=oc(this,d,e,s,m,v,p,N,D,b),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function tE(o,e,a,s,u,f,d,h){let _;if(e.side===Xn?_=s.intersectTriangle(d,f,u,!0,h):_=s.intersectTriangle(u,f,d,e.side===ar,h),_===null)return null;sc.copy(h),sc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(sc);return m<a.near||m>a.far?null:{distance:m,point:sc.clone(),object:o}}function oc(o,e,a,s,u,f,d,h,_,m){o.getVertexPosition(h,nc),o.getVertexPosition(_,ic),o.getVertexPosition(m,ac);const v=tE(o,e,a,s,nc,ic,ac,R_);if(v){const p=new st;Di.getBarycoord(R_,nc,ic,ac,p),u&&(v.uv=Di.getInterpolatedAttribute(u,h,_,m,p,new Re)),f&&(v.uv1=Di.getInterpolatedAttribute(f,h,_,m,p,new Re)),d&&(v.normal=Di.getInterpolatedAttribute(d,h,_,m,p,new st),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:_,c:m,normal:new st,materialIndex:0};Di.getNormal(nc,ic,ac,x.normal),v.face=x,v.barycoord=p}return v}class uo extends sr{constructor(e=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const _=[],m=[],v=[],p=[];let x=0,M=0;w("z","y","x",-1,-1,s,a,e,d,f,0),w("z","y","x",1,-1,s,a,-e,d,f,1),w("x","z","y",1,1,e,s,a,u,d,2),w("x","z","y",1,-1,e,s,-a,u,d,3),w("x","y","z",1,-1,e,a,s,u,f,4),w("x","y","z",-1,-1,e,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new Xr(m,3)),this.setAttribute("normal",new Xr(v,3)),this.setAttribute("uv",new Xr(p,2));function w(U,y,S,N,D,b,B,P,L,z,R){const A=b/L,O=B/z,q=b/2,W=B/2,K=P/2,at=L+1,k=z+1;let nt=0,j=0;const _t=new st;for(let gt=0;gt<k;gt++){const Dt=gt*O-W;for(let Xt=0;Xt<at;Xt++){const te=Xt*A-q;_t[U]=te*N,_t[y]=Dt*D,_t[S]=K,m.push(_t.x,_t.y,_t.z),_t[U]=0,_t[y]=0,_t[S]=P>0?1:-1,v.push(_t.x,_t.y,_t.z),p.push(Xt/L),p.push(1-gt/z),nt+=1}}for(let gt=0;gt<z;gt++)for(let Dt=0;Dt<L;Dt++){const Xt=x+Dt+at*gt,te=x+Dt+at*(gt+1),H=x+(Dt+1)+at*(gt+1),G=x+(Dt+1)+at*gt;_.push(Xt,te,G),_.push(te,H,G),j+=6}h.addGroup(M,j,R),M+=j,x+=nt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ao(o){const e={};for(const a in o){e[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=u.clone():Array.isArray(u)?e[a][s]=u.slice():e[a][s]=u}}return e}function Gn(o){const e={};for(let a=0;a<o.length;a++){const s=ao(o[a]);for(const u in s)e[u]=s[u]}return e}function eE(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function Tv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const nE={clone:ao,merge:Gn};var iE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends lo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iE,this.fragmentShader=aE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=eE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Av extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const tr=new st,C_=new Re,w_=new Re;class li extends Av{constructor(e=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=vl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,s){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,a){return this.getViewBounds(e,C_,w_),a.subVectors(w_,C_)}setViewOffset(e,a,s,u,f,d){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(hl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const _=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/_,a-=d.offsetY*s/m,u*=d.width/_,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const ks=-90,Ys=1;class rE extends wn{constructor(e,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new li(ks,Ys,e,a);u.layers=this.layers,this.add(u);const f=new li(ks,Ys,e,a);f.layers=this.layers,this.add(f);const d=new li(ks,Ys,e,a);d.layers=this.layers,this.add(d);const h=new li(ks,Ys,e,a);h.layers=this.layers,this.add(h);const _=new li(ks,Ys,e,a);_.layers=this.layers,this.add(_);const m=new li(ks,Ys,e,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,_]=a;for(const m of a)this.remove(m);if(e===ji)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(e===Mc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of a)this.add(m),m.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,_,m,v]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const U=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(a,f),e.setRenderTarget(s,1,u),e.render(a,d),e.setRenderTarget(s,2,u),e.render(a,h),e.setRenderTarget(s,3,u),e.render(a,_),e.setRenderTarget(s,4,u),e.render(a,m),s.texture.generateMipmaps=U,e.setRenderTarget(s,5,u),e.render(a,v),e.setRenderTarget(p,x,M),e.xr.enabled=w,s.texture.needsPMREMUpdate=!0}}class bv extends kn{constructor(e=[],a=eo,s,u,f,d,h,_,m,v){super(e,a,s,u,f,d,h,_,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sE extends Yr{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new bv(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new uo(5,5,5),f=new rr({name:"CubemapFromEquirect",uniforms:ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Xn,blending:nr});f.uniforms.tEquirect.value=a;const d=new gn(u,f),h=a.minFilter;return a.minFilter===Vr&&(a.minFilter=qi),new rE(1,10,this).update(e,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,a=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(a,s,u);e.setRenderTarget(f)}}class lc extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oE={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const s of e.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,s){let u=null,f=null,d=null;const h=this._targetRay,_=this._grip,m=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const U of e.hand.values()){const y=a.getJointPose(U,s),S=this._getHandJoint(m,U);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,w=.005;m.inputState.pinching&&x>M+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=M-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else _!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));h!==null&&(u=a.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(oE)))}return h!==null&&(h.visible=u!==null),_!==null&&(_.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const s=new lc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[a.jointName]=s,e.add(s)}return e.joints[a.jointName]}}class Rv extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class lE extends kn{constructor(e=null,a=1,s=1,u,f,d,h,_,m=ui,v=ui,p,x){super(null,d,h,_,m,v,u,f,p,x),this.isDataTexture=!0,this.image={data:e,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class D_ extends Vn{constructor(e,a,s,u=1){super(e,a,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new Je,U_=new Je,uc=[],N_=new qr,uE=new Je,ll=new gn,ul=new oo;class cE extends gn{constructor(e,a,s){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new D_(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let u=0;u<s;u++)this.setMatrixAt(u,uE)}computeBoundingBox(){const e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<a;s++)this.getMatrixAt(s,qs),N_.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(N_)}computeBoundingSphere(){const e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<a;s++)this.getMatrixAt(s,qs),ul.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(ul)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,a){a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){const s=a.morphTargetInfluences,u=this.morphTexture.source.data.data,f=s.length+1,d=e*f+1;for(let h=0;h<s.length;h++)s[h]=u[d+h]}raycast(e,a){const s=this.matrixWorld,u=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(s),e.ray.intersectsSphere(ul)!==!1))for(let f=0;f<u;f++){this.getMatrixAt(f,qs),U_.multiplyMatrices(s,qs),ll.matrixWorld=U_,ll.raycast(e,uc);for(let d=0,h=uc.length;d<h;d++){const _=uc[d];_.instanceId=f,_.object=this,a.push(_)}uc.length=0}}setColorAt(e,a){this.instanceColor===null&&(this.instanceColor=new D_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,a){a.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,a){const s=a.morphTargetInfluences,u=s.length+1;this.morphTexture===null&&(this.morphTexture=new lE(new Float32Array(u*this.count),u,this.count,Lp,Wi));const f=this.morphTexture.source.data.data;let d=0;for(let m=0;m<s.length;m++)d+=s[m];const h=this.geometry.morphTargetsRelative?1:1-d,_=u*e;f[_]=h,f.set(s,_+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wd=new st,fE=new st,hE=new pe;class Ir{constructor(e=new st(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,s,u){return this.normal.set(e,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,s){const u=wd.subVectors(s,a).cross(fE.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const s=e.delta(wd),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return a<0&&s>0||s<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const s=a||hE.getNormalMatrix(e),u=this.coplanarPoint(wd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Or=new oo,dE=new Re(.5,.5),cc=new st;class Hp{constructor(e=new Ir,a=new Ir,s=new Ir,u=new Ir,f=new Ir,d=new Ir){this.planes=[e,a,s,u,f,d]}set(e,a,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,a=ji,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],_=f[2],m=f[3],v=f[4],p=f[5],x=f[6],M=f[7],w=f[8],U=f[9],y=f[10],S=f[11],N=f[12],D=f[13],b=f[14],B=f[15];if(u[0].setComponents(m-d,M-v,S-w,B-N).normalize(),u[1].setComponents(m+d,M+v,S+w,B+N).normalize(),u[2].setComponents(m+h,M+p,S+U,B+D).normalize(),u[3].setComponents(m-h,M-p,S-U,B-D).normalize(),s)u[4].setComponents(_,x,y,b).normalize(),u[5].setComponents(m-_,M-x,S-y,B-b).normalize();else if(u[4].setComponents(m-_,M-x,S-y,B-b).normalize(),a===ji)u[5].setComponents(m+_,M+x,S+y,B+b).normalize();else if(a===Mc)u[5].setComponents(_,x,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Or.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);const a=dE.distanceTo(e.center);return Or.radius=.7071067811865476+a,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){const a=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(cc.x=u.normal.x>0?e.max.x:e.min.x,cc.y=u.normal.y>0?e.max.y:e.min.y,cc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cv extends kn{constructor(e,a,s=kr,u,f,d,h=ui,_=ui,m,v=gl,p=1){if(v!==gl&&v!==_l)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:a,depth:p};super(x,u,f,d,h,_,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ac extends sr{constructor(e=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:s,heightSegments:u};const f=e/2,d=a/2,h=Math.floor(s),_=Math.floor(u),m=h+1,v=_+1,p=e/h,x=a/_,M=[],w=[],U=[],y=[];for(let S=0;S<v;S++){const N=S*x-d;for(let D=0;D<m;D++){const b=D*p-f;w.push(b,-N,0),U.push(0,0,1),y.push(D/h),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let N=0;N<h;N++){const D=N+m*S,b=N+m*(S+1),B=N+1+m*(S+1),P=N+1+m*S;M.push(D,b,P),M.push(b,B,P)}this.setIndex(M),this.setAttribute("position",new Xr(w,3)),this.setAttribute("normal",new Xr(U,3)),this.setAttribute("uv",new Xr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ep extends lo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ip,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pE extends Ep{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mE extends lo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ip,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gE extends lo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _E extends lo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gp extends wn{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const Dd=new Je,L_=new st,O_=new st;class wv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hp,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,s=this.matrix;L_.setFromMatrixPosition(e.matrixWorld),a.position.copy(L_),O_.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(O_),a.updateMatrixWorld(),Dd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd,a.coordinateSystem,a.reversedDepth),a.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const z_=new Je,cl=new st,Ud=new st;class vE extends wv{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new st(1,0,0),new st(-1,0,0),new st(0,0,1),new st(0,0,-1),new st(0,1,0),new st(0,-1,0)],this._cubeUps=[new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,0,1),new st(0,0,-1)]}updateMatrices(e,a=0){const s=this.camera,u=this.matrix,f=e.distance||s.far;f!==s.far&&(s.far=f,s.updateProjectionMatrix()),cl.setFromMatrixPosition(e.matrixWorld),s.position.copy(cl),Ud.copy(s.position),Ud.add(this._cubeDirections[a]),s.up.copy(this._cubeUps[a]),s.lookAt(Ud),s.updateMatrixWorld(),u.makeTranslation(-cl.x,-cl.y,-cl.z),z_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(z_,s.coordinateSystem,s.reversedDepth)}}class Tp extends Gp{constructor(e,a,s=0,u=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=u,this.shadow=new vE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Dv extends Av{constructor(e=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,_=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class xE extends wv{constructor(){super(new Dv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class SE extends Gp{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new xE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yE extends Gp{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class ME extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class EE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=performance.now();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}}function P_(o,e,a,s){const u=TE(s);switch(a){case hv:return o*e;case Lp:return o*e/u.components*u.byteLength;case Op:return o*e/u.components*u.byteLength;case pv:return o*e*2/u.components*u.byteLength;case zp:return o*e*2/u.components*u.byteLength;case dv:return o*e*3/u.components*u.byteLength;case Ui:return o*e*4/u.components*u.byteLength;case Pp:return o*e*4/u.components*u.byteLength;case mc:case gc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jd:case tp:return Math.max(o,16)*Math.max(e,8)/4;case Qd:case $d:return Math.max(o,8)*Math.max(e,8)/2;case ep:case np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case op:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case xc:case vp:case xp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case mv:case Sp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case yp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function TE(o){switch(o){case Zi:case uv:return{byteLength:1,components:1};case pl:case cv:case xl:return{byteLength:2,components:1};case Up:case Np:return{byteLength:2,components:4};case kr:case Dp:case Wi:return{byteLength:4,components:1};case fv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);function Uv(){let o=null,e=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&a!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function AE(o){const e=new WeakMap;function a(h,_){const m=h.array,v=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,m,v),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,_,m){const v=_.array,p=_.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((M,w)=>M.start-w.start);let x=0;for(let M=1;M<p.length;M++){const w=p[x],U=p[M];U.start<=w.start+w.count+1?w.count=Math.max(w.count,U.start+U.count-w.start):(++x,p[x]=U)}p.length=x+1;for(let M=0,w=p.length;M<w;M++){const U=p[M];o.bufferSubData(m,U.start*v.BYTES_PER_ELEMENT,v,U.start,U.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const _=e.get(h);_&&(o.deleteBuffer(_.buffer),e.delete(h))}function d(h,_){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,a(h,_));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,_),m.version=h.version}}return{get:u,remove:f,update:d}}var bE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RE=`#ifdef USE_ALPHAHASH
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
#endif`,CE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NE=`#ifdef USE_AOMAP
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
#endif`,LE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OE=`#ifdef USE_BATCHING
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
#endif`,zE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FE=`#ifdef USE_IRIDESCENCE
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
#endif`,HE=`#ifdef USE_BUMPMAP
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
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ZE=`#define PI 3.141592653589793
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
} // validated`,KE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,QE=`vec3 transformedNormal = objectNormal;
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
#endif`,JE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nT="gl_FragColor = linearToOutputTexel( gl_FragColor );",iT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aT=`#ifdef USE_ENVMAP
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
#endif`,rT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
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
#endif`,uT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dT=`#ifdef USE_GRADIENTMAP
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
}`,pT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_T=`uniform bool receiveShadow;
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
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,xT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ST=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ET=`PhysicalMaterial material;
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
#endif`,TT=`struct PhysicalMaterial {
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
}`,AT=`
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
#endif`,bT=`#if defined( RE_IndirectDiffuse )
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
#endif`,RT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zT=`#if defined( USE_POINTS_UV )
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
#endif`,PT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`#ifdef USE_MORPHTARGETS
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
#endif`,VT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jT=`#ifdef USE_NORMALMAP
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
#endif`,ZT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$T=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cA=`float getShadowMask() {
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
}`,fA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pA=`#ifdef USE_SKINNING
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
#endif`,mA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xA=`#ifdef USE_TRANSMISSION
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
#endif`,SA=`#ifdef USE_TRANSMISSION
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bA=`uniform sampler2D t2D;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`#include <common>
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
}`,NA=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,LA=`#define DISTANCE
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
}`,OA=`#define DISTANCE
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`uniform float scale;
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#include <common>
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,XA=`#define MATCAP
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
}`,kA=`#define MATCAP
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
}`,YA=`#define NORMAL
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
}`,qA=`#define NORMAL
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
}`,WA=`#define PHONG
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
}`,jA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,KA=`#define STANDARD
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
}`,QA=`#define TOON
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
}`,JA=`#define TOON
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
}`,$A=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,nb=`uniform vec3 color;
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
}`,ib=`uniform float rotation;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:bE,alphahash_pars_fragment:RE,alphamap_fragment:CE,alphamap_pars_fragment:wE,alphatest_fragment:DE,alphatest_pars_fragment:UE,aomap_fragment:NE,aomap_pars_fragment:LE,batching_pars_vertex:OE,batching_vertex:zE,begin_vertex:PE,beginnormal_vertex:IE,bsdfs:BE,iridescence_fragment:FE,bumpmap_pars_fragment:HE,clipping_planes_fragment:GE,clipping_planes_pars_fragment:VE,clipping_planes_pars_vertex:XE,clipping_planes_vertex:kE,color_fragment:YE,color_pars_fragment:qE,color_pars_vertex:WE,color_vertex:jE,common:ZE,cube_uv_reflection_fragment:KE,defaultnormal_vertex:QE,displacementmap_pars_vertex:JE,displacementmap_vertex:$E,emissivemap_fragment:tT,emissivemap_pars_fragment:eT,colorspace_fragment:nT,colorspace_pars_fragment:iT,envmap_fragment:aT,envmap_common_pars_fragment:rT,envmap_pars_fragment:sT,envmap_pars_vertex:oT,envmap_physical_pars_fragment:vT,envmap_vertex:lT,fog_vertex:uT,fog_pars_vertex:cT,fog_fragment:fT,fog_pars_fragment:hT,gradientmap_pars_fragment:dT,lightmap_pars_fragment:pT,lights_lambert_fragment:mT,lights_lambert_pars_fragment:gT,lights_pars_begin:_T,lights_toon_fragment:xT,lights_toon_pars_fragment:ST,lights_phong_fragment:yT,lights_phong_pars_fragment:MT,lights_physical_fragment:ET,lights_physical_pars_fragment:TT,lights_fragment_begin:AT,lights_fragment_maps:bT,lights_fragment_end:RT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:wT,logdepthbuf_pars_vertex:DT,logdepthbuf_vertex:UT,map_fragment:NT,map_pars_fragment:LT,map_particle_fragment:OT,map_particle_pars_fragment:zT,metalnessmap_fragment:PT,metalnessmap_pars_fragment:IT,morphinstance_vertex:BT,morphcolor_vertex:FT,morphnormal_vertex:HT,morphtarget_pars_vertex:GT,morphtarget_vertex:VT,normal_fragment_begin:XT,normal_fragment_maps:kT,normal_pars_fragment:YT,normal_pars_vertex:qT,normal_vertex:WT,normalmap_pars_fragment:jT,clearcoat_normal_fragment_begin:ZT,clearcoat_normal_fragment_maps:KT,clearcoat_pars_fragment:QT,iridescence_pars_fragment:JT,opaque_fragment:$T,packing:tA,premultiplied_alpha_fragment:eA,project_vertex:nA,dithering_fragment:iA,dithering_pars_fragment:aA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:sA,shadowmap_pars_fragment:oA,shadowmap_pars_vertex:lA,shadowmap_vertex:uA,shadowmask_pars_fragment:cA,skinbase_vertex:fA,skinning_pars_vertex:hA,skinning_vertex:dA,skinnormal_vertex:pA,specularmap_fragment:mA,specularmap_pars_fragment:gA,tonemapping_fragment:_A,tonemapping_pars_fragment:vA,transmission_fragment:xA,transmission_pars_fragment:SA,uv_pars_fragment:yA,uv_pars_vertex:MA,uv_vertex:EA,worldpos_vertex:TA,background_vert:AA,background_frag:bA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:wA,cube_frag:DA,depth_vert:UA,depth_frag:NA,distanceRGBA_vert:LA,distanceRGBA_frag:OA,equirect_vert:zA,equirect_frag:PA,linedashed_vert:IA,linedashed_frag:BA,meshbasic_vert:FA,meshbasic_frag:HA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:XA,meshmatcap_frag:kA,meshnormal_vert:YA,meshnormal_frag:qA,meshphong_vert:WA,meshphong_frag:jA,meshphysical_vert:ZA,meshphysical_frag:KA,meshtoon_vert:QA,meshtoon_frag:JA,points_vert:$A,points_frag:tb,shadow_vert:eb,shadow_frag:nb,sprite_vert:ib,sprite_frag:ab},Bt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Gn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Gn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new me(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Gn([Bt.points,Bt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Gn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Gn([Bt.common,Bt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Gn([Bt.sprite,Bt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Gn([Bt.common,Bt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Gn([Bt.lights,Bt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const fc={r:0,b:0,g:0},zr=new Ni,rb=new Je;function sb(o,e,a,s,u,f,d){const h=new me(0);let _=f===!0?0:1,m,v,p=null,x=0,M=null;function w(D){let b=D.isScene===!0?D.background:null;return b&&b.isTexture&&(b=(D.backgroundBlurriness>0?a:e).get(b)),b}function U(D){let b=!1;const B=w(D);B===null?S(h,_):B&&B.isColor&&(S(B,1),b=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(D,b){const B=w(b);B&&(B.isCubeTexture||B.mapping===Tc)?(v===void 0&&(v=new gn(new uo(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:ao(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(P,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),zr.copy(b.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),v.material.uniforms.envMap.value=B,v.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(zr)),v.material.toneMapped=Ue.getTransfer(B.colorSpace)!==Xe,(p!==B||x!==B.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=B,x=B.version,M=o.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):B&&B.isTexture&&(m===void 0&&(m=new gn(new Ac(2,2),new rr({name:"BackgroundMaterial",uniforms:ao(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=B,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.toneMapped=Ue.getTransfer(B.colorSpace)!==Xe,B.matrixAutoUpdate===!0&&B.updateMatrix(),m.material.uniforms.uvTransform.value.copy(B.matrix),(p!==B||x!==B.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=B,x=B.version,M=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function S(D,b){D.getRGB(fc,Tv(o)),s.buffers.color.setClear(fc.r,fc.g,fc.b,b,d)}function N(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,b=1){h.set(D),_=b,S(h,_)},getClearAlpha:function(){return _},setClearAlpha:function(D){_=D,S(h,_)},render:U,addToRenderList:y,dispose:N}}function ob(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(A,O,q,W,K){let at=!1;const k=p(W,q,O);f!==k&&(f=k,m(f.object)),at=M(A,W,q,K),at&&w(A,W,q,K),K!==null&&e.update(K,o.ELEMENT_ARRAY_BUFFER),(at||d)&&(d=!1,b(A,O,q,W),K!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function _(){return o.createVertexArray()}function m(A){return o.bindVertexArray(A)}function v(A){return o.deleteVertexArray(A)}function p(A,O,q){const W=q.wireframe===!0;let K=s[A.id];K===void 0&&(K={},s[A.id]=K);let at=K[O.id];at===void 0&&(at={},K[O.id]=at);let k=at[W];return k===void 0&&(k=x(_()),at[W]=k),k}function x(A){const O=[],q=[],W=[];for(let K=0;K<a;K++)O[K]=0,q[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:W,object:A,attributes:{},index:null}}function M(A,O,q,W){const K=f.attributes,at=O.attributes;let k=0;const nt=q.getAttributes();for(const j in nt)if(nt[j].location>=0){const gt=K[j];let Dt=at[j];if(Dt===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Dt=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Dt=A.instanceColor)),gt===void 0||gt.attribute!==Dt||Dt&&gt.data!==Dt.data)return!0;k++}return f.attributesNum!==k||f.index!==W}function w(A,O,q,W){const K={},at=O.attributes;let k=0;const nt=q.getAttributes();for(const j in nt)if(nt[j].location>=0){let gt=at[j];gt===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(gt=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(gt=A.instanceColor));const Dt={};Dt.attribute=gt,gt&&gt.data&&(Dt.data=gt.data),K[j]=Dt,k++}f.attributes=K,f.attributesNum=k,f.index=W}function U(){const A=f.newAttributes;for(let O=0,q=A.length;O<q;O++)A[O]=0}function y(A){S(A,0)}function S(A,O){const q=f.newAttributes,W=f.enabledAttributes,K=f.attributeDivisors;q[A]=1,W[A]===0&&(o.enableVertexAttribArray(A),W[A]=1),K[A]!==O&&(o.vertexAttribDivisor(A,O),K[A]=O)}function N(){const A=f.newAttributes,O=f.enabledAttributes;for(let q=0,W=O.length;q<W;q++)O[q]!==A[q]&&(o.disableVertexAttribArray(q),O[q]=0)}function D(A,O,q,W,K,at,k){k===!0?o.vertexAttribIPointer(A,O,q,K,at):o.vertexAttribPointer(A,O,q,W,K,at)}function b(A,O,q,W){U();const K=W.attributes,at=q.getAttributes(),k=O.defaultAttributeValues;for(const nt in at){const j=at[nt];if(j.location>=0){let _t=K[nt];if(_t===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor)),_t!==void 0){const gt=_t.normalized,Dt=_t.itemSize,Xt=e.get(_t);if(Xt===void 0)continue;const te=Xt.buffer,H=Xt.type,G=Xt.bytesPerElement,ft=H===o.INT||H===o.UNSIGNED_INT||_t.gpuType===Dp;if(_t.isInterleavedBufferAttribute){const lt=_t.data,Et=lt.stride,Rt=_t.offset;if(lt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<j.locationSize;Lt++)S(j.location+Lt,lt.meshPerAttribute);A.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<j.locationSize;Lt++)y(j.location+Lt);o.bindBuffer(o.ARRAY_BUFFER,te);for(let Lt=0;Lt<j.locationSize;Lt++)D(j.location+Lt,Dt/j.locationSize,H,gt,Et*G,(Rt+Dt/j.locationSize*Lt)*G,ft)}else{if(_t.isInstancedBufferAttribute){for(let lt=0;lt<j.locationSize;lt++)S(j.location+lt,_t.meshPerAttribute);A.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let lt=0;lt<j.locationSize;lt++)y(j.location+lt);o.bindBuffer(o.ARRAY_BUFFER,te);for(let lt=0;lt<j.locationSize;lt++)D(j.location+lt,Dt/j.locationSize,H,gt,Dt*G,Dt/j.locationSize*lt*G,ft)}}else if(k!==void 0){const gt=k[nt];if(gt!==void 0)switch(gt.length){case 2:o.vertexAttrib2fv(j.location,gt);break;case 3:o.vertexAttrib3fv(j.location,gt);break;case 4:o.vertexAttrib4fv(j.location,gt);break;default:o.vertexAttrib1fv(j.location,gt)}}}}N()}function B(){z();for(const A in s){const O=s[A];for(const q in O){const W=O[q];for(const K in W)v(W[K].object),delete W[K];delete O[q]}delete s[A]}}function P(A){if(s[A.id]===void 0)return;const O=s[A.id];for(const q in O){const W=O[q];for(const K in W)v(W[K].object),delete W[K];delete O[q]}delete s[A.id]}function L(A){for(const O in s){const q=s[O];if(q[A.id]===void 0)continue;const W=q[A.id];for(const K in W)v(W[K].object),delete W[K];delete q[A.id]}}function z(){R(),d=!0,f!==u&&(f=u,m(f.object))}function R(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:z,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:U,enableAttribute:y,disableUnusedAttributes:N}}function lb(o,e,a){let s;function u(m){s=m}function f(m,v){o.drawArrays(s,m,v),a.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),a.update(v,s,p))}function h(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let M=0;for(let w=0;w<p;w++)M+=v[w];a.update(M,s,1)}function _(m,v,p,x){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let w=0;w<m.length;w++)d(m[w],v[w],x[w]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,v,0,x,0,p);let w=0;for(let U=0;U<p;U++)w+=v[U]*x[U];a.update(w,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=_}function ub(o,e,a,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(L){return!(L!==Ui&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const z=L===xl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Zi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Wi&&!z)}function _(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const v=_(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=w>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:w,maxTextureSize:U,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:N,maxVaryings:D,maxFragmentUniforms:b,vertexTextures:B,maxSamples:P}}function cb(o){const e=this;let a=null,s=0,u=!1,f=!1;const d=new Ir,h=new pe,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const w=p.clippingPlanes,U=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!u||w===null||w.length===0||f&&!y)f?v(null):m();else{const N=f?0:s,D=N*4;let b=S.clippingState||null;_.value=b,b=v(w,x,D,M);for(let B=0;B!==D;++B)b[B]=a[B];S.clippingState=b,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=N}};function m(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,x,M,w){const U=p!==null?p.length:0;let y=null;if(U!==0){if(y=_.value,w!==!0||y===null){const S=M+U*4,N=x.matrixWorldInverse;h.getNormalMatrix(N),(y===null||y.length<S)&&(y=new Float32Array(S));for(let D=0,b=M;D!==U;++D,b+=4)d.copy(p[D]).applyMatrix4(N,h),d.normal.toArray(y,b),y[b+3]=d.constant}_.value=y,_.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,y}}function fb(o){let e=new WeakMap;function a(d,h){return h===Wd?d.mapping=eo:h===jd&&(d.mapping=no),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Wd||h===jd)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const m=new sE(_.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const Ks=4,I_=[.125,.215,.35,.446,.526,.582],Hr=20,Nd=new Dv,B_=new me;let Ld=null,Od=0,zd=0,Pd=!1;const Br=(1+Math.sqrt(5))/2,Ws=1/Br,F_=[new st(-Br,Ws,0),new st(Br,Ws,0),new st(-Ws,0,Br),new st(Ws,0,Br),new st(0,Br,-Ws),new st(0,Br,Ws),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],hb=new st;class Ap{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=hb}=f;Ld=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(e,s,u,_,h),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ld,Od,zd),this._renderer.xr.enabled=Pd,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===eo||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ld=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:xl,format:Ui,colorSpace:io,depthBuffer:!1},u=H_(e,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H_(e,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=db(f)),this._blurMaterial=pb(f,e,a)}return u}_compileMaterial(e){const a=new gn(this._lodPlanes[0],e);this._renderer.compile(a,Nd)}_sceneToCubeUV(e,a,s,u,f){const _=new li(90,1,a,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(B_),p.toneMapping=ir,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const U=new yv({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),y=new gn(new uo,U);let S=!1;const N=e.background;N?N.isColor&&(U.color.copy(N),e.background=null,S=!0):(U.color.copy(B_),S=!0);for(let D=0;D<6;D++){const b=D%3;b===0?(_.up.set(0,m[D],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[D],f.y,f.z)):b===1?(_.up.set(0,0,m[D]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[D],f.z)):(_.up.set(0,m[D],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[D]));const B=this._cubeSize;hc(u,b*B,D>2?B:0,B,B),p.setRenderTarget(u),S&&p.render(y,_),p.render(e,_)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=x,e.background=N}_textureToCubeUV(e,a){const s=this._renderer,u=e.mapping===eo||e.mapping===no;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=V_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G_());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new gn(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const _=this._cubeSize;hc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(d,Nd)}_applyPMREM(e){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=F_[(u-f-1)%F_.length];this._blur(e,f-1,f,d,h)}a.autoClear=s}_blur(e,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,a,s,u,"latitudinal",f),this._halfBlur(d,e,s,s,u,"longitudinal",f)}_halfBlur(e,a,s,u,f,d,h){const _=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new gn(this._lodPlanes[u],m),x=m.uniforms,M=this._sizeLods[s]-1,w=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Hr-1),U=f/w,y=isFinite(f)?1+Math.floor(v*U):Hr;y>Hr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hr}`);const S=[];let N=0;for(let L=0;L<Hr;++L){const z=L/U,R=Math.exp(-z*z/2);S.push(R),L===0?N+=R:L<y&&(N+=2*R)}for(let L=0;L<S.length;L++)S[L]=S[L]/N;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:D}=this;x.dTheta.value=w,x.mipInt.value=D-s;const b=this._sizeLods[u],B=3*b*(u>D-Ks?u-D+Ks:0),P=4*(this._cubeSize-b);hc(a,B,P,3*b,2*b),_.setRenderTarget(a),_.render(p,Nd)}}function db(o){const e=[],a=[],s=[];let u=o;const f=o-Ks+1+I_.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let _=1/h;d>o-Ks?_=I_[d-o+Ks-1]:d===0&&(_=0),s.push(_);const m=1/(h-2),v=-m,p=1+m,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,w=6,U=3,y=2,S=1,N=new Float32Array(U*w*M),D=new Float32Array(y*w*M),b=new Float32Array(S*w*M);for(let P=0;P<M;P++){const L=P%3*2/3-1,z=P>2?0:-1,R=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];N.set(R,U*w*P),D.set(x,y*w*P);const A=[P,P,P,P,P,P];b.set(A,S*w*P)}const B=new sr;B.setAttribute("position",new Vn(N,U)),B.setAttribute("uv",new Vn(D,y)),B.setAttribute("faceIndex",new Vn(b,S)),e.push(B),u>Ks&&u--}return{lodPlanes:e,sizeLods:a,sigmas:s}}function H_(o,e,a){const s=new Yr(o,e,a);return s.texture.mapping=Tc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function hc(o,e,a,s,u){o.viewport.set(e,a,s,u),o.scissor.set(e,a,s,u)}function pb(o,e,a){const s=new Float32Array(Hr),u=new st(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function G_(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function V_(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function mb(o){let e=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const _=h.mapping,m=_===Wd||_===jd,v=_===eo||_===no;if(m||v){let p=e.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new Ap(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return m&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new Ap(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let _=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&_++;return _===m}function f(h){const _=h.target;_.removeEventListener("dispose",f);const m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function d(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function gb(o){const e={};function a(s){if(e[s]!==void 0)return e[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return e[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Js("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function _b(o,e,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const w in x.attributes)e.remove(x.attributes[w]);x.removeEventListener("dispose",d),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function _(p){const x=p.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function m(p){const x=[],M=p.index,w=p.attributes.position;let U=0;if(M!==null){const N=M.array;U=M.version;for(let D=0,b=N.length;D<b;D+=3){const B=N[D+0],P=N[D+1],L=N[D+2];x.push(B,P,P,L,L,B)}}else if(w!==void 0){const N=w.array;U=w.version;for(let D=0,b=N.length/3-1;D<b;D+=3){const B=D+0,P=D+1,L=D+2;x.push(B,P,P,L,L,B)}}else return;const y=new(_v(x)?Ev:Mv)(x,1);y.version=U;const S=f.get(p);S&&e.remove(S),f.set(p,y)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:_,getWireframeAttribute:v}}function vb(o,e,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function m(x,M,w){w!==0&&(o.drawElementsInstanced(s,M,f,x*d,w),a.update(M,s,w))}function v(x,M,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,w);let y=0;for(let S=0;S<w;S++)y+=M[S];a.update(y,s,1)}function p(x,M,w,U){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)m(x[S]/d,M[S],U[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,U,0,w);let S=0;for(let N=0;N<w;N++)S+=M[N]*U[N];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=_,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function xb(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:u,update:s}}function Sb(o,e,a){const s=new WeakMap,u=new ke;function f(d,h,_){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let A=function(){z.dispose(),s.delete(h),h.removeEventListener("dispose",A)};var M=A;x!==void 0&&x.texture.dispose();const w=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let b=0;w===!0&&(b=1),U===!0&&(b=2),y===!0&&(b=3);let B=h.attributes.position.count*b,P=1;B>e.maxTextureSize&&(P=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const L=new Float32Array(B*P*4*p),z=new vv(L,B,P,p);z.type=Wi,z.needsUpdate=!0;const R=b*4;for(let O=0;O<p;O++){const q=S[O],W=N[O],K=D[O],at=B*P*4*O;for(let k=0;k<q.count;k++){const nt=k*R;w===!0&&(u.fromBufferAttribute(q,k),L[at+nt+0]=u.x,L[at+nt+1]=u.y,L[at+nt+2]=u.z,L[at+nt+3]=0),U===!0&&(u.fromBufferAttribute(W,k),L[at+nt+4]=u.x,L[at+nt+5]=u.y,L[at+nt+6]=u.z,L[at+nt+7]=0),y===!0&&(u.fromBufferAttribute(K,k),L[at+nt+8]=u.x,L[at+nt+9]=u.y,L[at+nt+10]=u.z,L[at+nt+11]=K.itemSize===4?u.w:1)}}x={count:p,texture:z,size:new Re(B,P)},s.set(h,x),h.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let w=0;for(let y=0;y<m.length;y++)w+=m[y];const U=h.morphTargetsRelative?1:1-w;_.getUniforms().setValue(o,"morphTargetBaseInfluence",U),_.getUniforms().setValue(o,"morphTargetInfluences",m)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function yb(o,e,a,s){let u=new WeakMap;function f(_){const m=s.render.frame,v=_.geometry,p=e.get(_,v);if(u.get(p)!==m&&(e.update(p),u.set(p,m)),_.isInstancedMesh&&(_.hasEventListener("dispose",h)===!1&&_.addEventListener("dispose",h),u.get(_)!==m&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,m))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return p}function d(){u=new WeakMap}function h(_){const m=_.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const Nv=new kn,X_=new Cv(1,1),Lv=new vv,Ov=new VM,zv=new bv,k_=[],Y_=[],q_=new Float32Array(16),W_=new Float32Array(9),j_=new Float32Array(4);function co(o,e,a){const s=o[0];if(s<=0||s>0)return o;const u=e*a;let f=k_[u];if(f===void 0&&(f=new Float32Array(u),k_[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=a,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==e[a])return!1;return!0}function vn(o,e){for(let a=0,s=e.length;a<s;a++)o[a]=e[a]}function bc(o,e){let a=Y_[e];a===void 0&&(a=new Int32Array(e),Y_[e]=a);for(let s=0;s!==e;++s)a[s]=o.allocateTextureUnit();return a}function Mb(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function Eb(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2fv(this.addr,e),vn(a,e)}}function Tb(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(_n(a,e))return;o.uniform3fv(this.addr,e),vn(a,e)}}function Ab(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4fv(this.addr,e),vn(a,e)}}function bb(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;j_.set(s),o.uniformMatrix2fv(this.addr,!1,j_),vn(a,s)}}function Rb(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;W_.set(s),o.uniformMatrix3fv(this.addr,!1,W_),vn(a,s)}}function Cb(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;q_.set(s),o.uniformMatrix4fv(this.addr,!1,q_),vn(a,s)}}function wb(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function Db(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2iv(this.addr,e),vn(a,e)}}function Ub(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3iv(this.addr,e),vn(a,e)}}function Nb(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4iv(this.addr,e),vn(a,e)}}function Lb(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function Ob(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2uiv(this.addr,e),vn(a,e)}}function zb(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3uiv(this.addr,e),vn(a,e)}}function Pb(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4uiv(this.addr,e),vn(a,e)}}function Ib(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(X_.compareFunction=gv,f=X_):f=Nv,a.setTexture2D(e||f,u)}function Bb(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(e||Ov,u)}function Fb(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(e||zv,u)}function Hb(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(e||Lv,u)}function Gb(o){switch(o){case 5126:return Mb;case 35664:return Eb;case 35665:return Tb;case 35666:return Ab;case 35674:return bb;case 35675:return Rb;case 35676:return Cb;case 5124:case 35670:return wb;case 35667:case 35671:return Db;case 35668:case 35672:return Ub;case 35669:case 35673:return Nb;case 5125:return Lb;case 36294:return Ob;case 36295:return zb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Hb}}function Vb(o,e){o.uniform1fv(this.addr,e)}function Xb(o,e){const a=co(e,this.size,2);o.uniform2fv(this.addr,a)}function kb(o,e){const a=co(e,this.size,3);o.uniform3fv(this.addr,a)}function Yb(o,e){const a=co(e,this.size,4);o.uniform4fv(this.addr,a)}function qb(o,e){const a=co(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function Wb(o,e){const a=co(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function jb(o,e){const a=co(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function Zb(o,e){o.uniform1iv(this.addr,e)}function Kb(o,e){o.uniform2iv(this.addr,e)}function Qb(o,e){o.uniform3iv(this.addr,e)}function Jb(o,e){o.uniform4iv(this.addr,e)}function $b(o,e){o.uniform1uiv(this.addr,e)}function t2(o,e){o.uniform2uiv(this.addr,e)}function e2(o,e){o.uniform3uiv(this.addr,e)}function n2(o,e){o.uniform4uiv(this.addr,e)}function i2(o,e,a){const s=this.cache,u=e.length,f=bc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(e[d]||Nv,f[d])}function a2(o,e,a){const s=this.cache,u=e.length,f=bc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(e[d]||Ov,f[d])}function r2(o,e,a){const s=this.cache,u=e.length,f=bc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(e[d]||zv,f[d])}function s2(o,e,a){const s=this.cache,u=e.length,f=bc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(e[d]||Lv,f[d])}function o2(o){switch(o){case 5126:return Vb;case 35664:return Xb;case 35665:return kb;case 35666:return Yb;case 35674:return qb;case 35675:return Wb;case 35676:return jb;case 5124:case 35670:return Zb;case 35667:case 35671:return Kb;case 35668:case 35672:return Qb;case 35669:case 35673:return Jb;case 5125:return $b;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return s2}}class l2{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.setValue=Gb(a.type)}}class u2{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=o2(a.type)}}class c2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,a[h.id],s)}}}const Id=/(\w+)(\])?(\[|\.)?/g;function Z_(o,e){o.seq.push(e),o.map[e.id]=e}function f2(o,e,a){const s=o.name,u=s.length;for(Id.lastIndex=0;;){const f=Id.exec(s),d=Id.lastIndex;let h=f[1];const _=f[2]==="]",m=f[3];if(_&&(h=h|0),m===void 0||m==="["&&d+2===u){Z_(a,m===void 0?new l2(h,o,e):new u2(h,o,e));break}else{let p=a.map[h];p===void 0&&(p=new c2(h),Z_(a,p)),a=p}}}class Sc{constructor(e,a){this.seq=[],this.map={};const s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(a,u),d=e.getUniformLocation(a,f.name);f2(f,d,this)}}setValue(e,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(e,s,u)}setOptional(e,a,s){const u=a[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],_=s[h.id];_.needsUpdate!==!1&&h.setValue(e,_.value,u)}}static seqWithValue(e,a){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in a&&s.push(d)}return s}}function K_(o,e,a){const s=o.createShader(e);return o.shaderSource(s,a),o.compileShader(s),s}const h2=37297;let d2=0;function p2(o,e){const a=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const Q_=new pe;function m2(o){Ue._getMatrix(Q_,Ue.workingColorSpace,o);const e=`mat3( ${Q_.elements.map(a=>a.toFixed(4))} )`;switch(Ue.getTransfer(o)){case yc:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function J_(o,e,a){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+p2(o.getShaderSource(e),h)}else return f}function g2(o,e){const a=m2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function _2(o,e){let a;switch(e){case eM:a="Linear";break;case nM:a="Reinhard";break;case iM:a="Cineon";break;case aM:a="ACESFilmic";break;case sM:a="AgX";break;case oM:a="Neutral";break;case rM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const dc=new st;function v2(){Ue.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),e=dc.y.toFixed(4),a=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function S2(o){const e=[];for(const a in o){const s=o[a];s!==!1&&e.push("#define "+a+" "+s)}return e.join(`
`)}function y2(o,e){const a={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return a}function fl(o){return o!==""}function $_(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(o){return o.replace(M2,T2)}const E2=new Map;function T2(o,e){let a=ge[e];if(a===void 0){const s=E2.get(e);if(s!==void 0)a=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return bp(a)}const A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(o){return o.replace(A2,b2)}function b2(o,e,a,s){let u="";for(let f=parseInt(e);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function nv(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ov?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Oy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===_a&&(e="SHADOWMAP_TYPE_VSM"),e}function C2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case eo:case no:e="ENVMAP_TYPE_CUBE";break;case Tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function D2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case wp:e="ENVMAP_BLENDING_MULTIPLY";break;case $y:e="ENVMAP_BLENDING_MIX";break;case tM:e="ENVMAP_BLENDING_ADD";break}return e}function U2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function N2(o,e,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const _=R2(a),m=C2(a),v=w2(a),p=D2(a),x=U2(a),M=x2(a),w=S2(f),U=u.createProgram();let y,S,N=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,w].filter(fl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,w].filter(fl).join(`
`),S.length>0&&(S+=`
`)):(y=[nv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,w,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),S=[nv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,w,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ir?"#define TONE_MAPPING":"",a.toneMapping!==ir?ge.tonemapping_pars_fragment:"",a.toneMapping!==ir?_2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,g2("linearToOutputTexel",a.outputColorSpace),v2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(fl).join(`
`)),d=bp(d),d=$_(d,a),d=tv(d,a),h=bp(h),h=$_(h,a),h=tv(h,a),d=ev(d),h=ev(h),a.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===f_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===f_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=N+y+d,b=N+S+h,B=K_(u,u.VERTEX_SHADER,D),P=K_(u,u.FRAGMENT_SHADER,b);u.attachShader(U,B),u.attachShader(U,P),a.index0AttributeName!==void 0?u.bindAttribLocation(U,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(U,0,"position"),u.linkProgram(U);function L(O){if(o.debug.checkShaderErrors){const q=u.getProgramInfoLog(U)||"",W=u.getShaderInfoLog(B)||"",K=u.getShaderInfoLog(P)||"",at=q.trim(),k=W.trim(),nt=K.trim();let j=!0,_t=!0;if(u.getProgramParameter(U,u.LINK_STATUS)===!1)if(j=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,U,B,P);else{const gt=J_(u,B,"vertex"),Dt=J_(u,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(U,u.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+at+`
`+gt+`
`+Dt)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(k===""||nt==="")&&(_t=!1);_t&&(O.diagnostics={runnable:j,programLog:at,vertexShader:{log:k,prefix:y},fragmentShader:{log:nt,prefix:S}})}u.deleteShader(B),u.deleteShader(P),z=new Sc(u,U),R=y2(u,U)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let A=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=u.getProgramParameter(U,h2)),A},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(U),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=d2++,this.cacheKey=e,this.usedTimes=1,this.program=U,this.vertexShader=B,this.fragmentShader=P,this}let L2=0;class O2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let s=a.get(e);return s===void 0&&(s=new Set,a.set(e,s)),s}_getShaderStage(e){const a=this.shaderCache;let s=a.get(e);return s===void 0&&(s=new z2(e),a.set(e,s)),s}}class z2{constructor(e){this.id=L2++,this.code=e,this.usedTimes=0}}function P2(o,e,a,s,u,f,d){const h=new xv,_=new O2,m=new Set,v=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function U(R){return m.add(R),R===0?"uv":`uv${R}`}function y(R,A,O,q,W){const K=q.fog,at=W.geometry,k=R.isMeshStandardMaterial?q.environment:null,nt=(R.isMeshStandardMaterial?a:e).get(R.envMap||k),j=nt&&nt.mapping===Tc?nt.image.height:null,_t=w[R.type];R.precision!==null&&(M=u.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const gt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Dt=gt!==void 0?gt.length:0;let Xt=0;at.morphAttributes.position!==void 0&&(Xt=1),at.morphAttributes.normal!==void 0&&(Xt=2),at.morphAttributes.color!==void 0&&(Xt=3);let te,H,G,ft;if(_t){const Ee=Yi[_t];te=Ee.vertexShader,H=Ee.fragmentShader}else te=R.vertexShader,H=R.fragmentShader,_.update(R),G=_.getVertexShaderID(R),ft=_.getFragmentShaderID(R);const lt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Rt=W.isInstancedMesh===!0,Lt=W.isBatchedMesh===!0,Ct=!!R.map,Tt=!!R.matcap,V=!!nt,ze=!!R.aoMap,Jt=!!R.lightMap,fe=!!R.bumpMap,Ht=!!R.normalMap,re=!!R.displacementMap,Ft=!!R.emissiveMap,le=!!R.metalnessMap,Ye=!!R.roughnessMap,We=R.anisotropy>0,I=R.clearcoat>0,T=R.dispersion>0,rt=R.iridescence>0,pt=R.sheen>0,St=R.transmission>0,ht=We&&!!R.anisotropyMap,Yt=I&&!!R.clearcoatMap,wt=I&&!!R.clearcoatNormalMap,Zt=I&&!!R.clearcoatRoughnessMap,Qt=rt&&!!R.iridescenceMap,At=rt&&!!R.iridescenceThicknessMap,zt=pt&&!!R.sheenColorMap,ae=pt&&!!R.sheenRoughnessMap,Kt=!!R.specularMap,Pt=!!R.specularColorMap,ce=!!R.specularIntensityMap,Y=St&&!!R.transmissionMap,bt=St&&!!R.thicknessMap,Nt=!!R.gradientMap,kt=!!R.alphaMap,yt=R.alphaTest>0,vt=!!R.alphaHash,jt=!!R.extensions;let ue=ir;R.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Ge={shaderID:_t,shaderType:R.type,shaderName:R.name,vertexShader:te,fragmentShader:H,defines:R.defines,customVertexShaderID:G,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Lt,batchingColor:Lt&&W._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&W.instanceColor!==null,instancingMorph:Rt&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:io,alphaToCoverage:!!R.alphaToCoverage,map:Ct,matcap:Tt,envMap:V,envMapMode:V&&nt.mapping,envMapCubeUVHeight:j,aoMap:ze,lightMap:Jt,bumpMap:fe,normalMap:Ht,displacementMap:x&&re,emissiveMap:Ft,normalMapObjectSpace:Ht&&R.normalMapType===fM,normalMapTangentSpace:Ht&&R.normalMapType===Ip,metalnessMap:le,roughnessMap:Ye,anisotropy:We,anisotropyMap:ht,clearcoat:I,clearcoatMap:Yt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Zt,dispersion:T,iridescence:rt,iridescenceMap:Qt,iridescenceThicknessMap:At,sheen:pt,sheenColorMap:zt,sheenRoughnessMap:ae,specularMap:Kt,specularColorMap:Pt,specularIntensityMap:ce,transmission:St,transmissionMap:Y,thicknessMap:bt,gradientMap:Nt,opaque:R.transparent===!1&&R.blending===Qs&&R.alphaToCoverage===!1,alphaMap:kt,alphaTest:yt,alphaHash:vt,combine:R.combine,mapUv:Ct&&U(R.map.channel),aoMapUv:ze&&U(R.aoMap.channel),lightMapUv:Jt&&U(R.lightMap.channel),bumpMapUv:fe&&U(R.bumpMap.channel),normalMapUv:Ht&&U(R.normalMap.channel),displacementMapUv:re&&U(R.displacementMap.channel),emissiveMapUv:Ft&&U(R.emissiveMap.channel),metalnessMapUv:le&&U(R.metalnessMap.channel),roughnessMapUv:Ye&&U(R.roughnessMap.channel),anisotropyMapUv:ht&&U(R.anisotropyMap.channel),clearcoatMapUv:Yt&&U(R.clearcoatMap.channel),clearcoatNormalMapUv:wt&&U(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&U(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&U(R.iridescenceMap.channel),iridescenceThicknessMapUv:At&&U(R.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&U(R.sheenColorMap.channel),sheenRoughnessMapUv:ae&&U(R.sheenRoughnessMap.channel),specularMapUv:Kt&&U(R.specularMap.channel),specularColorMapUv:Pt&&U(R.specularColorMap.channel),specularIntensityMapUv:ce&&U(R.specularIntensityMap.channel),transmissionMapUv:Y&&U(R.transmissionMap.channel),thicknessMapUv:bt&&U(R.thicknessMap.channel),alphaMapUv:kt&&U(R.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Ht||We),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!at.attributes.uv&&(Ct||kt),fog:!!K,useFog:R.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Et,skinning:W.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Xt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&O.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ct&&R.map.isVideoTexture===!0&&Ue.getTransfer(R.map.colorSpace)===Xe,decodeVideoTextureEmissive:Ft&&R.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(R.emissiveMap.colorSpace)===Xe,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===va,flipSided:R.side===Xn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:jt&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&R.extensions.multiDraw===!0||Lt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ge.vertexUv1s=m.has(1),Ge.vertexUv2s=m.has(2),Ge.vertexUv3s=m.has(3),m.clear(),Ge}function S(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const O in R.defines)A.push(O),A.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(N(A,R),D(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function N(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function D(R,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),A.gradientMap&&h.enable(22),R.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reversedDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),R.push(h.mask)}function b(R){const A=w[R.type];let O;if(A){const q=Yi[A];O=nE.clone(q.uniforms)}else O=R.uniforms;return O}function B(R,A){let O;for(let q=0,W=v.length;q<W;q++){const K=v[q];if(K.cacheKey===A){O=K,++O.usedTimes;break}}return O===void 0&&(O=new N2(o,A,R,f),v.push(O)),O}function P(R){if(--R.usedTimes===0){const A=v.indexOf(R);v[A]=v[v.length-1],v.pop(),R.destroy()}}function L(R){_.remove(R)}function z(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:b,acquireProgram:B,releaseProgram:P,releaseShaderCache:L,programs:v,dispose:z}}function I2(){let o=new WeakMap;function e(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,_){o.get(d)[h]=_}function f(){o=new WeakMap}return{has:e,get:a,remove:s,update:u,dispose:f}}function B2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function iv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function av(){const o=[];let e=0;const a=[],s=[],u=[];function f(){e=0,a.length=0,s.length=0,u.length=0}function d(p,x,M,w,U,y){let S=o[e];return S===void 0?(S={id:p.id,object:p,geometry:x,material:M,groupOrder:w,renderOrder:p.renderOrder,z:U,group:y},o[e]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=M,S.groupOrder=w,S.renderOrder=p.renderOrder,S.z=U,S.group=y),e++,S}function h(p,x,M,w,U,y){const S=d(p,x,M,w,U,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(p,x,M,w,U,y){const S=d(p,x,M,w,U,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function m(p,x){a.length>1&&a.sort(p||B2),s.length>1&&s.sort(x||iv),u.length>1&&u.sort(x||iv)}function v(){for(let p=e,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:_,finish:v,sort:m}}function F2(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new av,o.set(s,[d])):u>=f.length?(d=new av,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:e,dispose:a}}function H2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new st,color:new me};break;case"SpotLight":a={position:new st,direction:new st,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new st,color:new me,distance:0,decay:0};break;case"HemisphereLight":a={direction:new st,skyColor:new me,groundColor:new me};break;case"RectAreaLight":a={color:new me,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=a,a}}}function G2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let V2=0;function X2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function k2(o){const e=new H2,a=G2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new st);const u=new st,f=new Je,d=new Je;function h(m){let v=0,p=0,x=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let M=0,w=0,U=0,y=0,S=0,N=0,D=0,b=0,B=0,P=0,L=0;m.sort(X2);for(let R=0,A=m.length;R<A;R++){const O=m[R],q=O.color,W=O.intensity,K=O.distance,at=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)v+=q.r*W,p+=q.g*W,x+=q.b*W;else if(O.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(O.sh.coefficients[k],W);L++}else if(O.isDirectionalLight){const k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const nt=O.shadow,j=a.get(O);j.shadowIntensity=nt.intensity,j.shadowBias=nt.bias,j.shadowNormalBias=nt.normalBias,j.shadowRadius=nt.radius,j.shadowMapSize=nt.mapSize,s.directionalShadow[M]=j,s.directionalShadowMap[M]=at,s.directionalShadowMatrix[M]=O.shadow.matrix,N++}s.directional[M]=k,M++}else if(O.isSpotLight){const k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(q).multiplyScalar(W),k.distance=K,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,s.spot[U]=k;const nt=O.shadow;if(O.map&&(s.spotLightMap[B]=O.map,B++,nt.updateMatrices(O),O.castShadow&&P++),s.spotLightMatrix[U]=nt.matrix,O.castShadow){const j=a.get(O);j.shadowIntensity=nt.intensity,j.shadowBias=nt.bias,j.shadowNormalBias=nt.normalBias,j.shadowRadius=nt.radius,j.shadowMapSize=nt.mapSize,s.spotShadow[U]=j,s.spotShadowMap[U]=at,b++}U++}else if(O.isRectAreaLight){const k=e.get(O);k.color.copy(q).multiplyScalar(W),k.halfWidth.set(O.width*.5,0,0),k.halfHeight.set(0,O.height*.5,0),s.rectArea[y]=k,y++}else if(O.isPointLight){const k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){const nt=O.shadow,j=a.get(O);j.shadowIntensity=nt.intensity,j.shadowBias=nt.bias,j.shadowNormalBias=nt.normalBias,j.shadowRadius=nt.radius,j.shadowMapSize=nt.mapSize,j.shadowCameraNear=nt.camera.near,j.shadowCameraFar=nt.camera.far,s.pointShadow[w]=j,s.pointShadowMap[w]=at,s.pointShadowMatrix[w]=O.shadow.matrix,D++}s.point[w]=k,w++}else if(O.isHemisphereLight){const k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(W),k.groundColor.copy(O.groundColor).multiplyScalar(W),s.hemi[S]=k,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const z=s.hash;(z.directionalLength!==M||z.pointLength!==w||z.spotLength!==U||z.rectAreaLength!==y||z.hemiLength!==S||z.numDirectionalShadows!==N||z.numPointShadows!==D||z.numSpotShadows!==b||z.numSpotMaps!==B||z.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=U,s.rectArea.length=y,s.point.length=w,s.hemi.length=S,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=b+B-P,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=L,z.directionalLength=M,z.pointLength=w,z.spotLength=U,z.rectAreaLength=y,z.hemiLength=S,z.numDirectionalShadows=N,z.numPointShadows=D,z.numSpotShadows=b,z.numSpotMaps=B,z.numLightProbes=L,s.version=V2++)}function _(m,v){let p=0,x=0,M=0,w=0,U=0;const y=v.matrixWorldInverse;for(let S=0,N=m.length;S<N;S++){const D=m[S];if(D.isDirectionalLight){const b=s.directional[p];b.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(u),b.direction.transformDirection(y),p++}else if(D.isSpotLight){const b=s.spot[M];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(u),b.direction.transformDirection(y),M++}else if(D.isRectAreaLight){const b=s.rectArea[w];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),d.identity(),f.copy(D.matrixWorld),f.premultiply(y),d.extractRotation(f),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),b.halfWidth.applyMatrix4(d),b.halfHeight.applyMatrix4(d),w++}else if(D.isPointLight){const b=s.point[x];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const b=s.hemi[U];b.direction.setFromMatrixPosition(D.matrixWorld),b.direction.transformDirection(y),U++}}}return{setup:h,setupView:_,state:s}}function rv(o){const e=new k2(o),a=[],s=[];function u(v){m.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){e.setup(a)}function _(v){e.setupView(a,v)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:_,pushLight:f,pushShadow:d}}function Y2(o){let e=new WeakMap;function a(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new rv(o),e.set(u,[h])):f>=d.length?(h=new rv(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:a,dispose:s}}const q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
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
}`;function j2(o,e,a){let s=new Hp;const u=new Re,f=new Re,d=new ke,h=new gE({depthPacking:cM}),_=new _E,m={},v=a.maxTextureSize,p={[ar]:Xn,[Xn]:ar,[va]:va},x=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:q2,fragmentShader:W2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const w=new sr;w.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new gn(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ov;let S=this.type;this.render=function(P,L,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),O=o.getActiveMipmapLevel(),q=o.state;q.setBlending(nr),q.buffers.depth.getReversed()?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const W=S!==_a&&this.type===_a,K=S===_a&&this.type!==_a;for(let at=0,k=P.length;at<k;at++){const nt=P[at],j=nt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;u.copy(j.mapSize);const _t=j.getFrameExtents();if(u.multiply(_t),f.copy(j.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/_t.x),u.x=f.x*_t.x,j.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/_t.y),u.y=f.y*_t.y,j.mapSize.y=f.y)),j.map===null||W===!0||K===!0){const Dt=this.type!==_a?{minFilter:ui,magFilter:ui}:{};j.map!==null&&j.map.dispose(),j.map=new Yr(u.x,u.y,Dt),j.map.texture.name=nt.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const gt=j.getViewportCount();for(let Dt=0;Dt<gt;Dt++){const Xt=j.getViewport(Dt);d.set(f.x*Xt.x,f.y*Xt.y,f.x*Xt.z,f.y*Xt.w),q.viewport(d),j.updateMatrices(nt,Dt),s=j.getFrustum(),b(L,z,j.camera,nt,this.type)}j.isPointLightShadow!==!0&&this.type===_a&&N(j,z),j.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(R,A,O)};function N(P,L){const z=e.update(U);x.defines.VSM_SAMPLES!==P.blurSamples&&(x.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Yr(u.x,u.y)),x.uniforms.shadow_pass.value=P.map.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(L,null,z,x,U,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(L,null,z,M,U,null)}function D(P,L,z,R){let A=null;const O=z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)A=O;else if(A=z.isPointLight===!0?_:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const q=A.uuid,W=L.uuid;let K=m[q];K===void 0&&(K={},m[q]=K);let at=K[W];at===void 0&&(at=A.clone(),K[W]=at,L.addEventListener("dispose",B)),A=at}if(A.visible=L.visible,A.wireframe=L.wireframe,R===_a?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:p[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const q=o.properties.get(A);q.light=z}return A}function b(P,L,z,R,A){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===_a)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,P.matrixWorld);const W=e.update(P),K=P.material;if(Array.isArray(K)){const at=W.groups;for(let k=0,nt=at.length;k<nt;k++){const j=at[k],_t=K[j.materialIndex];if(_t&&_t.visible){const gt=D(P,_t,R,A);P.onBeforeShadow(o,P,L,z,W,gt,j),o.renderBufferDirect(z,null,W,gt,P,j),P.onAfterShadow(o,P,L,z,W,gt,j)}}}else if(K.visible){const at=D(P,K,R,A);P.onBeforeShadow(o,P,L,z,W,at,null),o.renderBufferDirect(z,null,W,at,P,null),P.onAfterShadow(o,P,L,z,W,at,null)}}const q=P.children;for(let W=0,K=q.length;W<K;W++)b(q[W],L,z,R,A)}function B(P){P.target.removeEventListener("dispose",B);for(const z in m){const R=m[z],A=P.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const Z2={[Hd]:Gd,[Vd]:Yd,[Xd]:qd,[to]:kd,[Gd]:Hd,[Yd]:Vd,[qd]:Xd,[kd]:to};function K2(o,e){function a(){let Y=!1;const bt=new ke;let Nt=null;const kt=new ke(0,0,0,0);return{setMask:function(yt){Nt!==yt&&!Y&&(o.colorMask(yt,yt,yt,yt),Nt=yt)},setLocked:function(yt){Y=yt},setClear:function(yt,vt,jt,ue,Ge){Ge===!0&&(yt*=ue,vt*=ue,jt*=ue),bt.set(yt,vt,jt,ue),kt.equals(bt)===!1&&(o.clearColor(yt,vt,jt,ue),kt.copy(bt))},reset:function(){Y=!1,Nt=null,kt.set(-1,0,0,0)}}}function s(){let Y=!1,bt=!1,Nt=null,kt=null,yt=null;return{setReversed:function(vt){if(bt!==vt){const jt=e.get("EXT_clip_control");vt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),bt=vt;const ue=yt;yt=null,this.setClear(ue)}},getReversed:function(){return bt},setTest:function(vt){vt?lt(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(vt){Nt!==vt&&!Y&&(o.depthMask(vt),Nt=vt)},setFunc:function(vt){if(bt&&(vt=Z2[vt]),kt!==vt){switch(vt){case Hd:o.depthFunc(o.NEVER);break;case Gd:o.depthFunc(o.ALWAYS);break;case Vd:o.depthFunc(o.LESS);break;case to:o.depthFunc(o.LEQUAL);break;case Xd:o.depthFunc(o.EQUAL);break;case kd:o.depthFunc(o.GEQUAL);break;case Yd:o.depthFunc(o.GREATER);break;case qd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=vt}},setLocked:function(vt){Y=vt},setClear:function(vt){yt!==vt&&(bt&&(vt=1-vt),o.clearDepth(vt),yt=vt)},reset:function(){Y=!1,Nt=null,kt=null,yt=null,bt=!1}}}function u(){let Y=!1,bt=null,Nt=null,kt=null,yt=null,vt=null,jt=null,ue=null,Ge=null;return{setTest:function(Ee){Y||(Ee?lt(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Ee){bt!==Ee&&!Y&&(o.stencilMask(Ee),bt=Ee)},setFunc:function(Ee,tn,dn){(Nt!==Ee||kt!==tn||yt!==dn)&&(o.stencilFunc(Ee,tn,dn),Nt=Ee,kt=tn,yt=dn)},setOp:function(Ee,tn,dn){(vt!==Ee||jt!==tn||ue!==dn)&&(o.stencilOp(Ee,tn,dn),vt=Ee,jt=tn,ue=dn)},setLocked:function(Ee){Y=Ee},setClear:function(Ee){Ge!==Ee&&(o.clearStencil(Ee),Ge=Ee)},reset:function(){Y=!1,bt=null,Nt=null,kt=null,yt=null,vt=null,jt=null,ue=null,Ge=null}}}const f=new a,d=new s,h=new u,_=new WeakMap,m=new WeakMap;let v={},p={},x=new WeakMap,M=[],w=null,U=!1,y=null,S=null,N=null,D=null,b=null,B=null,P=null,L=new me(0,0,0),z=0,R=!1,A=null,O=null,q=null,W=null,K=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,nt=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=nt>=1):j.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=nt>=2);let _t=null,gt={};const Dt=o.getParameter(o.SCISSOR_BOX),Xt=o.getParameter(o.VIEWPORT),te=new ke().fromArray(Dt),H=new ke().fromArray(Xt);function G(Y,bt,Nt,kt){const yt=new Uint8Array(4),vt=o.createTexture();o.bindTexture(Y,vt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Nt;jt++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(bt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(bt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return vt}const ft={};ft[o.TEXTURE_2D]=G(o.TEXTURE_2D,o.TEXTURE_2D,1),ft[o.TEXTURE_CUBE_MAP]=G(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[o.TEXTURE_2D_ARRAY]=G(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ft[o.TEXTURE_3D]=G(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),lt(o.DEPTH_TEST),d.setFunc(to),fe(!1),Ht(r_),lt(o.CULL_FACE),ze(nr);function lt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function Et(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function Rt(Y,bt){return p[Y]!==bt?(o.bindFramebuffer(Y,bt),p[Y]=bt,Y===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=bt),Y===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=bt),!0):!1}function Lt(Y,bt){let Nt=M,kt=!1;if(Y){Nt=x.get(bt),Nt===void 0&&(Nt=[],x.set(bt,Nt));const yt=Y.textures;if(Nt.length!==yt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,jt=yt.length;vt<jt;vt++)Nt[vt]=o.COLOR_ATTACHMENT0+vt;Nt.length=yt.length,kt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Nt)}function Ct(Y){return w!==Y?(o.useProgram(Y),w=Y,!0):!1}const Tt={[Fr]:o.FUNC_ADD,[Py]:o.FUNC_SUBTRACT,[Iy]:o.FUNC_REVERSE_SUBTRACT};Tt[By]=o.MIN,Tt[Fy]=o.MAX;const V={[Hy]:o.ZERO,[Gy]:o.ONE,[Vy]:o.SRC_COLOR,[Bd]:o.SRC_ALPHA,[jy]:o.SRC_ALPHA_SATURATE,[qy]:o.DST_COLOR,[ky]:o.DST_ALPHA,[Xy]:o.ONE_MINUS_SRC_COLOR,[Fd]:o.ONE_MINUS_SRC_ALPHA,[Wy]:o.ONE_MINUS_DST_COLOR,[Yy]:o.ONE_MINUS_DST_ALPHA,[Zy]:o.CONSTANT_COLOR,[Ky]:o.ONE_MINUS_CONSTANT_COLOR,[Qy]:o.CONSTANT_ALPHA,[Jy]:o.ONE_MINUS_CONSTANT_ALPHA};function ze(Y,bt,Nt,kt,yt,vt,jt,ue,Ge,Ee){if(Y===nr){U===!0&&(Et(o.BLEND),U=!1);return}if(U===!1&&(lt(o.BLEND),U=!0),Y!==zy){if(Y!==y||Ee!==R){if((S!==Fr||b!==Fr)&&(o.blendEquation(o.FUNC_ADD),S=Fr,b=Fr),Ee)switch(Y){case Qs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s_:o.blendFunc(o.ONE,o.ONE);break;case o_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Qs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case o_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}N=null,D=null,B=null,P=null,L.set(0,0,0),z=0,y=Y,R=Ee}return}yt=yt||bt,vt=vt||Nt,jt=jt||kt,(bt!==S||yt!==b)&&(o.blendEquationSeparate(Tt[bt],Tt[yt]),S=bt,b=yt),(Nt!==N||kt!==D||vt!==B||jt!==P)&&(o.blendFuncSeparate(V[Nt],V[kt],V[vt],V[jt]),N=Nt,D=kt,B=vt,P=jt),(ue.equals(L)===!1||Ge!==z)&&(o.blendColor(ue.r,ue.g,ue.b,Ge),L.copy(ue),z=Ge),y=Y,R=!1}function Jt(Y,bt){Y.side===va?Et(o.CULL_FACE):lt(o.CULL_FACE);let Nt=Y.side===Xn;bt&&(Nt=!Nt),fe(Nt),Y.blending===Qs&&Y.transparent===!1?ze(nr):ze(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),d.setFunc(Y.depthFunc),d.setTest(Y.depthTest),d.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const kt=Y.stencilWrite;h.setTest(kt),kt&&(h.setMask(Y.stencilWriteMask),h.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),h.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ft(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Y){A!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),A=Y)}function Ht(Y){Y!==Ny?(lt(o.CULL_FACE),Y!==O&&(Y===r_?o.cullFace(o.BACK):Y===Ly?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),O=Y}function re(Y){Y!==q&&(k&&o.lineWidth(Y),q=Y)}function Ft(Y,bt,Nt){Y?(lt(o.POLYGON_OFFSET_FILL),(W!==bt||K!==Nt)&&(o.polygonOffset(bt,Nt),W=bt,K=Nt)):Et(o.POLYGON_OFFSET_FILL)}function le(Y){Y?lt(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function Ye(Y){Y===void 0&&(Y=o.TEXTURE0+at-1),_t!==Y&&(o.activeTexture(Y),_t=Y)}function We(Y,bt,Nt){Nt===void 0&&(_t===null?Nt=o.TEXTURE0+at-1:Nt=_t);let kt=gt[Nt];kt===void 0&&(kt={type:void 0,texture:void 0},gt[Nt]=kt),(kt.type!==Y||kt.texture!==bt)&&(_t!==Nt&&(o.activeTexture(Nt),_t=Nt),o.bindTexture(Y,bt||ft[Y]),kt.type=Y,kt.texture=bt)}function I(){const Y=gt[_t];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function St(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function zt(Y){te.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function ae(Y){H.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function Kt(Y,bt){let Nt=m.get(bt);Nt===void 0&&(Nt=new WeakMap,m.set(bt,Nt));let kt=Nt.get(Y);kt===void 0&&(kt=o.getUniformBlockIndex(bt,Y.name),Nt.set(Y,kt))}function Pt(Y,bt){const kt=m.get(bt).get(Y);_.get(bt)!==kt&&(o.uniformBlockBinding(bt,kt,Y.__bindingPointIndex),_.set(bt,kt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,gt={},p={},x=new WeakMap,M=[],w=null,U=!1,y=null,S=null,N=null,D=null,b=null,B=null,P=null,L=new me(0,0,0),z=0,R=!1,A=null,O=null,q=null,W=null,K=null,te.set(0,0,o.canvas.width,o.canvas.height),H.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:lt,disable:Et,bindFramebuffer:Rt,drawBuffers:Lt,useProgram:Ct,setBlending:ze,setMaterial:Jt,setFlipSided:fe,setCullFace:Ht,setLineWidth:re,setPolygonOffset:Ft,setScissorTest:le,activeTexture:Ye,bindTexture:We,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:rt,texImage2D:Qt,texImage3D:At,updateUBOMapping:Kt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:Zt,texSubImage2D:pt,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:Yt,scissor:zt,viewport:ae,reset:ce}}function Q2(o,e,a,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Re,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,T){return M?new OffscreenCanvas(I,T):Ec("canvas")}function U(I,T,rt){let pt=1;const St=We(I);if((St.width>rt||St.height>rt)&&(pt=rt/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ht=Math.floor(pt*St.width),Yt=Math.floor(pt*St.height);p===void 0&&(p=w(ht,Yt));const wt=T?w(ht,Yt):p;return wt.width=ht,wt.height=Yt,wt.getContext("2d").drawImage(I,0,0,ht,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ht+"x"+Yt+")."),wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),I;return I}function y(I){return I.generateMipmaps}function S(I){o.generateMipmap(I)}function N(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(I,T,rt,pt,St=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht=T;if(T===o.RED&&(rt===o.FLOAT&&(ht=o.R32F),rt===o.HALF_FLOAT&&(ht=o.R16F),rt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(ht=o.R8UI),rt===o.UNSIGNED_SHORT&&(ht=o.R16UI),rt===o.UNSIGNED_INT&&(ht=o.R32UI),rt===o.BYTE&&(ht=o.R8I),rt===o.SHORT&&(ht=o.R16I),rt===o.INT&&(ht=o.R32I)),T===o.RG&&(rt===o.FLOAT&&(ht=o.RG32F),rt===o.HALF_FLOAT&&(ht=o.RG16F),rt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),rt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),rt===o.UNSIGNED_INT&&(ht=o.RG32UI),rt===o.BYTE&&(ht=o.RG8I),rt===o.SHORT&&(ht=o.RG16I),rt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),rt===o.UNSIGNED_INT&&(ht=o.RGB32UI),rt===o.BYTE&&(ht=o.RGB8I),rt===o.SHORT&&(ht=o.RGB16I),rt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),rt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),rt===o.BYTE&&(ht=o.RGBA8I),rt===o.SHORT&&(ht=o.RGBA16I),rt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&rt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),T===o.RGBA){const Yt=St?yc:Ue.getTransfer(pt);rt===o.FLOAT&&(ht=o.RGBA32F),rt===o.HALF_FLOAT&&(ht=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(ht=Yt===Xe?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function b(I,T){let rt;return I?T===null||T===kr||T===ml?rt=o.DEPTH24_STENCIL8:T===Wi?rt=o.DEPTH32F_STENCIL8:T===pl&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kr||T===ml?rt=o.DEPTH_COMPONENT24:T===Wi?rt=o.DEPTH_COMPONENT32F:T===pl&&(rt=o.DEPTH_COMPONENT16),rt}function B(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==ui&&I.minFilter!==qi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){const T=I.target;T.removeEventListener("dispose",P),z(T),T.isVideoTexture&&v.delete(T)}function L(I){const T=I.target;T.removeEventListener("dispose",L),A(T)}function z(I){const T=s.get(I);if(T.__webglInit===void 0)return;const rt=I.source,pt=x.get(rt);if(pt){const St=pt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&R(I),Object.keys(pt).length===0&&x.delete(rt)}s.remove(I)}function R(I){const T=s.get(I);o.deleteTexture(T.__webglTexture);const rt=I.source,pt=x.get(rt);delete pt[T.__cacheKey],d.memory.textures--}function A(I){const T=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let St=0;St<T.__webglFramebuffer[pt].length;St++)o.deleteFramebuffer(T.__webglFramebuffer[pt][St]);else o.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)o.deleteFramebuffer(T.__webglFramebuffer[pt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const rt=I.textures;for(let pt=0,St=rt.length;pt<St;pt++){const ht=s.get(rt[pt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),d.memory.textures--),s.remove(rt[pt])}s.remove(I)}let O=0;function q(){O=0}function W(){const I=O;return I>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+u.maxTextures),O+=1,I}function K(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function at(I,T){const rt=s.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&rt.__version!==I.version){const pt=I.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(rt,I,T);return}}else I.isExternalTexture&&(rt.__webglTexture=I.sourceTexture?I.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+T)}function k(I,T){const rt=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){ft(rt,I,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+T)}function nt(I,T){const rt=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){ft(rt,I,T);return}a.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+T)}function j(I,T){const rt=s.get(I);if(I.version>0&&rt.__version!==I.version){lt(rt,I,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+T)}const _t={[Zd]:o.REPEAT,[Gr]:o.CLAMP_TO_EDGE,[Kd]:o.MIRRORED_REPEAT},gt={[ui]:o.NEAREST,[lM]:o.NEAREST_MIPMAP_NEAREST,[ku]:o.NEAREST_MIPMAP_LINEAR,[qi]:o.LINEAR,[sd]:o.LINEAR_MIPMAP_NEAREST,[Vr]:o.LINEAR_MIPMAP_LINEAR},Dt={[hM]:o.NEVER,[vM]:o.ALWAYS,[dM]:o.LESS,[gv]:o.LEQUAL,[pM]:o.EQUAL,[_M]:o.GEQUAL,[mM]:o.GREATER,[gM]:o.NOTEQUAL};function Xt(I,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===qi||T.magFilter===sd||T.magFilter===ku||T.magFilter===Vr||T.minFilter===qi||T.minFilter===sd||T.minFilter===ku||T.minFilter===Vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,_t[T.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,gt[T.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ui||T.minFilter!==ku&&T.minFilter!==Vr||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function te(I,T){let rt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P));const pt=T.source;let St=x.get(pt);St===void 0&&(St={},x.set(pt,St));const ht=K(T);if(ht!==I.__cacheKey){St[ht]===void 0&&(St[ht]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,rt=!0),St[ht].usedTimes++;const Yt=St[I.__cacheKey];Yt!==void 0&&(St[I.__cacheKey].usedTimes--,Yt.usedTimes===0&&R(T)),I.__cacheKey=ht,I.__webglTexture=St[ht].texture}return rt}function H(I,T,rt){return Math.floor(Math.floor(I/rt)/T)}function G(I,T,rt,pt){const ht=I.updateRanges;if(ht.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,rt,pt,T.data);else{ht.sort((At,zt)=>At.start-zt.start);let Yt=0;for(let At=1;At<ht.length;At++){const zt=ht[Yt],ae=ht[At],Kt=zt.start+zt.count,Pt=H(ae.start,T.width,4),ce=H(zt.start,T.width,4);ae.start<=Kt+1&&Pt===ce&&H(ae.start+ae.count-1,T.width,4)===Pt?zt.count=Math.max(zt.count,ae.start+ae.count-zt.start):(++Yt,ht[Yt]=ae)}ht.length=Yt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),Qt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let At=0,zt=ht.length;At<zt;At++){const ae=ht[At],Kt=Math.floor(ae.start/4),Pt=Math.ceil(ae.count/4),ce=Kt%T.width,Y=Math.floor(Kt/T.width),bt=Pt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,Y),a.texSubImage2D(o.TEXTURE_2D,0,ce,Y,bt,Nt,rt,pt,T.data)}I.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Qt)}}function ft(I,T,rt){let pt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=o.TEXTURE_3D);const St=te(I,T),ht=T.source;a.bindTexture(pt,I.__webglTexture,o.TEXTURE0+rt);const Yt=s.get(ht);if(ht.version!==Yt.__version||St===!0){a.activeTexture(o.TEXTURE0+rt);const wt=Ue.getPrimaries(Ue.workingColorSpace),Zt=T.colorSpace===er?null:Ue.getPrimaries(T.colorSpace),Qt=T.colorSpace===er||wt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let At=U(T.image,!1,u.maxTextureSize);At=Ye(T,At);const zt=f.convert(T.format,T.colorSpace),ae=f.convert(T.type);let Kt=D(T.internalFormat,zt,ae,T.colorSpace,T.isVideoTexture);Xt(pt,T);let Pt;const ce=T.mipmaps,Y=T.isVideoTexture!==!0,bt=Yt.__version===void 0||St===!0,Nt=ht.dataReady,kt=B(T,At);if(T.isDepthTexture)Kt=b(T.format===_l,T.type),bt&&(Y?a.texStorage2D(o.TEXTURE_2D,1,Kt,At.width,At.height):a.texImage2D(o.TEXTURE_2D,0,Kt,At.width,At.height,0,zt,ae,null));else if(T.isDataTexture)if(ce.length>0){Y&&bt&&a.texStorage2D(o.TEXTURE_2D,kt,Kt,ce[0].width,ce[0].height);for(let yt=0,vt=ce.length;yt<vt;yt++)Pt=ce[yt],Y?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,zt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,yt,Kt,Pt.width,Pt.height,0,zt,ae,Pt.data);T.generateMipmaps=!1}else Y?(bt&&a.texStorage2D(o.TEXTURE_2D,kt,Kt,At.width,At.height),Nt&&G(T,At,zt,ae)):a.texImage2D(o.TEXTURE_2D,0,Kt,At.width,At.height,0,zt,ae,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&bt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Kt,ce[0].width,ce[0].height,At.depth);for(let yt=0,vt=ce.length;yt<vt;yt++)if(Pt=ce[yt],T.format!==Ui)if(zt!==null)if(Y){if(Nt)if(T.layerUpdates.size>0){const jt=P_(Pt.width,Pt.height,T.format,T.type);for(const ue of T.layerUpdates){const Ge=Pt.data.subarray(ue*jt/Pt.data.BYTES_PER_ELEMENT,(ue+1)*jt/Pt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ue,Pt.width,Pt.height,1,zt,Ge)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,At.depth,zt,Pt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Kt,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Nt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,At.depth,zt,ae,Pt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,yt,Kt,Pt.width,Pt.height,At.depth,0,zt,ae,Pt.data)}else{Y&&bt&&a.texStorage2D(o.TEXTURE_2D,kt,Kt,ce[0].width,ce[0].height);for(let yt=0,vt=ce.length;yt<vt;yt++)Pt=ce[yt],T.format!==Ui?zt!==null?Y?Nt&&a.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,zt,Pt.data):a.compressedTexImage2D(o.TEXTURE_2D,yt,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,zt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,yt,Kt,Pt.width,Pt.height,0,zt,ae,Pt.data)}else if(T.isDataArrayTexture)if(Y){if(bt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Kt,At.width,At.height,At.depth),Nt)if(T.layerUpdates.size>0){const yt=P_(At.width,At.height,T.format,T.type);for(const vt of T.layerUpdates){const jt=At.data.subarray(vt*yt/At.data.BYTES_PER_ELEMENT,(vt+1)*yt/At.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,zt,ae,jt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,ae,At.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,At.width,At.height,At.depth,0,zt,ae,At.data);else if(T.isData3DTexture)Y?(bt&&a.texStorage3D(o.TEXTURE_3D,kt,Kt,At.width,At.height,At.depth),Nt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,ae,At.data)):a.texImage3D(o.TEXTURE_3D,0,Kt,At.width,At.height,At.depth,0,zt,ae,At.data);else if(T.isFramebufferTexture){if(bt)if(Y)a.texStorage2D(o.TEXTURE_2D,kt,Kt,At.width,At.height);else{let yt=At.width,vt=At.height;for(let jt=0;jt<kt;jt++)a.texImage2D(o.TEXTURE_2D,jt,Kt,yt,vt,0,zt,ae,null),yt>>=1,vt>>=1}}else if(ce.length>0){if(Y&&bt){const yt=We(ce[0]);a.texStorage2D(o.TEXTURE_2D,kt,Kt,yt.width,yt.height)}for(let yt=0,vt=ce.length;yt<vt;yt++)Pt=ce[yt],Y?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt,ae,Pt):a.texImage2D(o.TEXTURE_2D,yt,Kt,zt,ae,Pt);T.generateMipmaps=!1}else if(Y){if(bt){const yt=We(At);a.texStorage2D(o.TEXTURE_2D,kt,Kt,yt.width,yt.height)}Nt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,ae,At)}else a.texImage2D(o.TEXTURE_2D,0,Kt,zt,ae,At);y(T)&&S(pt),Yt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function lt(I,T,rt){if(T.image.length!==6)return;const pt=te(I,T),St=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+rt);const ht=s.get(St);if(St.version!==ht.__version||pt===!0){a.activeTexture(o.TEXTURE0+rt);const Yt=Ue.getPrimaries(Ue.workingColorSpace),wt=T.colorSpace===er?null:Ue.getPrimaries(T.colorSpace),Zt=T.colorSpace===er||Yt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Qt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let vt=0;vt<6;vt++)!Qt&&!At?zt[vt]=U(T.image[vt],!0,u.maxCubemapSize):zt[vt]=At?T.image[vt].image:T.image[vt],zt[vt]=Ye(T,zt[vt]);const ae=zt[0],Kt=f.convert(T.format,T.colorSpace),Pt=f.convert(T.type),ce=D(T.internalFormat,Kt,Pt,T.colorSpace),Y=T.isVideoTexture!==!0,bt=ht.__version===void 0||pt===!0,Nt=St.dataReady;let kt=B(T,ae);Xt(o.TEXTURE_CUBE_MAP,T);let yt;if(Qt){Y&&bt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,ce,ae.width,ae.height);for(let vt=0;vt<6;vt++){yt=zt[vt].mipmaps;for(let jt=0;jt<yt.length;jt++){const ue=yt[jt];T.format!==Ui?Kt!==null?Y?Nt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,ue.width,ue.height,Kt,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,ue.width,ue.height,Kt,Pt,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,ce,ue.width,ue.height,0,Kt,Pt,ue.data)}}}else{if(yt=T.mipmaps,Y&&bt){yt.length>0&&kt++;const vt=We(zt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,ce,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){Y?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,zt[vt].width,zt[vt].height,Kt,Pt,zt[vt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ce,zt[vt].width,zt[vt].height,0,Kt,Pt,zt[vt].data);for(let jt=0;jt<yt.length;jt++){const Ge=yt[jt].image[vt].image;Y?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,Ge.width,Ge.height,Kt,Pt,Ge.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,ce,Ge.width,Ge.height,0,Kt,Pt,Ge.data)}}else{Y?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Kt,Pt,zt[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ce,Kt,Pt,zt[vt]);for(let jt=0;jt<yt.length;jt++){const ue=yt[jt];Y?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,Kt,Pt,ue.image[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,ce,Kt,Pt,ue.image[vt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=St.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Et(I,T,rt,pt,St,ht){const Yt=f.convert(rt.format,rt.colorSpace),wt=f.convert(rt.type),Zt=D(rt.internalFormat,Yt,wt,rt.colorSpace),Qt=s.get(T),At=s.get(rt);if(At.__renderTarget=T,!Qt.__hasExternalTextures){const zt=Math.max(1,T.width>>ht),ae=Math.max(1,T.height>>ht);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?a.texImage3D(St,ht,Zt,zt,ae,T.depth,0,Yt,wt,null):a.texImage2D(St,ht,Zt,zt,ae,0,Yt,wt,null)}a.bindFramebuffer(o.FRAMEBUFFER,I),Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,St,At.__webglTexture,0,re(T)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,St,At.__webglTexture,ht),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Rt(I,T,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,I),T.depthBuffer){const pt=T.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,ht=b(T.stencilBuffer,St),Yt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=re(T);Ft(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,ht,T.width,T.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,I)}else{const pt=T.textures;for(let St=0;St<pt.length;St++){const ht=pt[St],Yt=f.convert(ht.format,ht.colorSpace),wt=f.convert(ht.type),Zt=D(ht.internalFormat,Yt,wt,ht.colorSpace),Qt=re(T);rt&&Ft(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Zt,T.width,T.height):Ft(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,Zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),at(T.depthTexture,0);const St=pt.__webglTexture,ht=re(T);if(T.depthTexture.format===gl)Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(T.depthTexture.format===_l)Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Ct(I){const T=s.get(I),rt=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const pt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=pt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");const pt=I.texture.mipmaps;pt&&pt.length>0?Lt(T.__webglFramebuffer[0],I):Lt(T.__webglFramebuffer,I)}else if(rt){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=o.createRenderbuffer(),Rt(T.__webglDepthbuffer[pt],I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}else{const pt=I.texture.mipmaps;if(pt&&pt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Rt(T.__webglDepthbuffer,I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(I,T,rt){const pt=s.get(I);T!==void 0&&Et(pt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&Ct(I)}function V(I){const T=I.texture,rt=s.get(I),pt=s.get(T);I.addEventListener("dispose",L);const St=I.textures,ht=I.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=T.version,d.memory.textures++),ht){rt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){rt.__webglFramebuffer[wt]=[];for(let Zt=0;Zt<T.mipmaps.length;Zt++)rt.__webglFramebuffer[wt][Zt]=o.createFramebuffer()}else rt.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){rt.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)rt.__webglFramebuffer[wt]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let wt=0,Zt=St.length;wt<Zt;wt++){const Qt=s.get(St[wt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Ft(I)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let wt=0;wt<St.length;wt++){const Zt=St[wt];rt.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[wt]);const Qt=f.convert(Zt.format,Zt.colorSpace),At=f.convert(Zt.type),zt=D(Zt.internalFormat,Qt,At,Zt.colorSpace,I.isXRRenderTarget===!0),ae=re(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,zt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,rt.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),Rt(rt.__webglDepthRenderbuffer,I,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){a.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),Xt(o.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)Et(rt.__webglFramebuffer[wt][Zt],I,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt);else Et(rt.__webglFramebuffer[wt],I,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Yt){for(let wt=0,Zt=St.length;wt<Zt;wt++){const Qt=St[wt],At=s.get(Qt);let zt=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(zt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(zt,At.__webglTexture),Xt(zt,Qt),Et(rt.__webglFramebuffer,I,Qt,o.COLOR_ATTACHMENT0+wt,zt,0),y(Qt)&&S(zt)}a.unbindTexture()}else{let wt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(wt,pt.__webglTexture),Xt(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)Et(rt.__webglFramebuffer[Zt],I,T,o.COLOR_ATTACHMENT0,wt,Zt);else Et(rt.__webglFramebuffer,I,T,o.COLOR_ATTACHMENT0,wt,0);y(T)&&S(wt),a.unbindTexture()}I.depthBuffer&&Ct(I)}function ze(I){const T=I.textures;for(let rt=0,pt=T.length;rt<pt;rt++){const St=T[rt];if(y(St)){const ht=N(I),Yt=s.get(St).__webglTexture;a.bindTexture(ht,Yt),S(ht),a.unbindTexture()}}}const Jt=[],fe=[];function Ht(I){if(I.samples>0){if(Ft(I)===!1){const T=I.textures,rt=I.width,pt=I.height;let St=o.COLOR_BUFFER_BIT;const ht=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(I),wt=T.length>1;if(wt)for(let Qt=0;Qt<T.length;Qt++)a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Zt=I.texture.mipmaps;Zt&&Zt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Qt=0;Qt<T.length;Qt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Qt]);const At=s.get(T[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,rt,pt,0,0,rt,pt,St,o.NEAREST),_===!0&&(Jt.length=0,fe.length=0,Jt.push(o.COLOR_ATTACHMENT0+Qt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Jt.push(ht),fe.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,fe)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Jt))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Qt=0;Qt<T.length;Qt++){a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Qt]);const At=s.get(T[Qt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,At,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&_){const T=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function re(I){return Math.min(u.maxSamples,I.samples)}function Ft(I){const T=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(I){const T=d.render.frame;v.get(I)!==T&&(v.set(I,T),I.update())}function Ye(I,T){const rt=I.colorSpace,pt=I.format,St=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||rt!==io&&rt!==er&&(Ue.getTransfer(rt)===Xe?(pt!==Ui||St!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),T}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=W,this.resetTextureUnits=q,this.setTexture2D=at,this.setTexture2DArray=k,this.setTexture3D=nt,this.setTextureCube=j,this.rebindTextures=Tt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ft}function J2(o,e){function a(s,u=er){let f;const d=Ue.getTransfer(u);if(s===Zi)return o.UNSIGNED_BYTE;if(s===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Np)return o.UNSIGNED_SHORT_5_5_5_1;if(s===fv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===uv)return o.BYTE;if(s===cv)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===Dp)return o.INT;if(s===kr)return o.UNSIGNED_INT;if(s===Wi)return o.FLOAT;if(s===xl)return o.HALF_FLOAT;if(s===hv)return o.ALPHA;if(s===dv)return o.RGB;if(s===Ui)return o.RGBA;if(s===gl)return o.DEPTH_COMPONENT;if(s===_l)return o.DEPTH_STENCIL;if(s===Lp)return o.RED;if(s===Op)return o.RED_INTEGER;if(s===pv)return o.RG;if(s===zp)return o.RG_INTEGER;if(s===Pp)return o.RGBA_INTEGER;if(s===mc||s===gc||s===_c||s===vc)if(d===Xe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===vc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Qd||s===Jd||s===$d||s===tp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Qd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Jd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===$d)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ep||s===np||s===ip)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===ep||s===np)return d===Xe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===ip)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===_p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===ap)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===rp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===sp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===op)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===lp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===up)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===cp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===fp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===hp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===dp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===mp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===_p)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===xc||s===vp||s===xp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===xc)return d===Xe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===xp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===mv||s===Sp||s===yp||s===Mp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===xc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Sp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===yp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Mp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}class Pv extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tR=`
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

}`;class eR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){const s=new Pv(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,s=new rr({vertexShader:$2,fragmentShader:tR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new gn(new Ac(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nR extends ro{constructor(e,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",_=1,m=null,v=null,p=null,x=null,M=null,w=null;const U=new eR,y={},S=a.getContextAttributes();let N=null,D=null;const b=[],B=[],P=new Re;let L=null;const z=new li;z.viewport=new ke;const R=new li;R.viewport=new ke;const A=[z,R],O=new ME;let q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ft=b[G];return ft===void 0&&(ft=new Cd,b[G]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(G){let ft=b[G];return ft===void 0&&(ft=new Cd,b[G]=ft),ft.getGripSpace()},this.getHand=function(G){let ft=b[G];return ft===void 0&&(ft=new Cd,b[G]=ft),ft.getHandSpace()};function K(G){const ft=B.indexOf(G.inputSource);if(ft===-1)return;const lt=b[ft];lt!==void 0&&(lt.update(G.inputSource,G.frame,m||d),lt.dispatchEvent({type:G.type,data:G.inputSource}))}function at(){u.removeEventListener("select",K),u.removeEventListener("selectstart",K),u.removeEventListener("selectend",K),u.removeEventListener("squeeze",K),u.removeEventListener("squeezestart",K),u.removeEventListener("squeezeend",K),u.removeEventListener("end",at),u.removeEventListener("inputsourceschange",k);for(let G=0;G<b.length;G++){const ft=B[G];ft!==null&&(B[G]=null,b[G].disconnect(ft))}q=null,W=null,U.reset();for(const G in y)delete y[G];e.setRenderTarget(N),M=null,x=null,p=null,u=null,D=null,H.stop(),s.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){f=G,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){h=G,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(G){m=G},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p},this.getFrame=function(){return w},this.getSession=function(){return u},this.setSession=async function(G){if(u=G,u!==null){if(N=e.getRenderTarget(),u.addEventListener("select",K),u.addEventListener("selectstart",K),u.addEventListener("selectend",K),u.addEventListener("squeeze",K),u.addEventListener("squeezestart",K),u.addEventListener("squeezeend",K),u.addEventListener("end",at),u.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await a.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&(p=new XRWebGLBinding(u,a)),p!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Et=null,Rt=null;S.depth&&(Rt=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,lt=S.stencil?_l:gl,Et=S.stencil?ml:kr);const Lt={colorFormat:a.RGBA8,depthFormat:Rt,scaleFactor:f};x=p.createProjectionLayer(Lt),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Yr(x.textureWidth,x.textureHeight,{format:Ui,type:Zi,depthTexture:new Cv(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const lt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,lt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Yr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(_),m=null,d=await u.requestReferenceSpace(h),H.setContext(u),H.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function k(G){for(let ft=0;ft<G.removed.length;ft++){const lt=G.removed[ft],Et=B.indexOf(lt);Et>=0&&(B[Et]=null,b[Et].disconnect(lt))}for(let ft=0;ft<G.added.length;ft++){const lt=G.added[ft];let Et=B.indexOf(lt);if(Et===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=B.length){B.push(lt),Et=Lt;break}else if(B[Lt]===null){B[Lt]=lt,Et=Lt;break}if(Et===-1)break}const Rt=b[Et];Rt&&Rt.connect(lt)}}const nt=new st,j=new st;function _t(G,ft,lt){nt.setFromMatrixPosition(ft.matrixWorld),j.setFromMatrixPosition(lt.matrixWorld);const Et=nt.distanceTo(j),Rt=ft.projectionMatrix.elements,Lt=lt.projectionMatrix.elements,Ct=Rt[14]/(Rt[10]-1),Tt=Rt[14]/(Rt[10]+1),V=(Rt[9]+1)/Rt[5],ze=(Rt[9]-1)/Rt[5],Jt=(Rt[8]-1)/Rt[0],fe=(Lt[8]+1)/Lt[0],Ht=Ct*Jt,re=Ct*fe,Ft=Et/(-Jt+fe),le=Ft*-Jt;if(ft.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(le),G.translateZ(Ft),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Rt[10]===-1)G.projectionMatrix.copy(ft.projectionMatrix),G.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const Ye=Ct+Ft,We=Tt+Ft,I=Ht-le,T=re+(Et-le),rt=V*Tt/We*Ye,pt=ze*Tt/We*Ye;G.projectionMatrix.makePerspective(I,T,rt,pt,Ye,We),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function gt(G,ft){ft===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ft.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(u===null)return;let ft=G.near,lt=G.far;U.texture!==null&&(U.depthNear>0&&(ft=U.depthNear),U.depthFar>0&&(lt=U.depthFar)),O.near=R.near=z.near=ft,O.far=R.far=z.far=lt,(q!==O.near||W!==O.far)&&(u.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,W=O.far),O.layers.mask=G.layers.mask|6,z.layers.mask=O.layers.mask&3,R.layers.mask=O.layers.mask&5;const Et=G.parent,Rt=O.cameras;gt(O,Et);for(let Lt=0;Lt<Rt.length;Lt++)gt(Rt[Lt],Et);Rt.length===2?_t(O,z,R):O.projectionMatrix.copy(z.projectionMatrix),Dt(G,O,Et)};function Dt(G,ft,lt){lt===null?G.matrix.copy(ft.matrixWorld):(G.matrix.copy(lt.matrixWorld),G.matrix.invert(),G.matrix.multiply(ft.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ft.projectionMatrix),G.projectionMatrixInverse.copy(ft.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=vl*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function(G){_=G,x!==null&&(x.fixedFoveation=G),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=G)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(O)},this.getCameraTexture=function(G){return y[G]};let Xt=null;function te(G,ft){if(v=ft.getViewerPose(m||d),w=ft,v!==null){const lt=v.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Et=!1;lt.length!==O.cameras.length&&(O.cameras.length=0,Et=!0);for(let Tt=0;Tt<lt.length;Tt++){const V=lt[Tt];let ze=null;if(M!==null)ze=M.getViewport(V);else{const fe=p.getViewSubImage(x,V);ze=fe.viewport,Tt===0&&(e.setRenderTargetTextures(D,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(D))}let Jt=A[Tt];Jt===void 0&&(Jt=new li,Jt.layers.enable(Tt),Jt.viewport=new ke,A[Tt]=Jt),Jt.matrix.fromArray(V.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(V.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ze.x,ze.y,ze.width,ze.height),Tt===0&&(O.matrix.copy(Jt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Et===!0&&O.cameras.push(Jt)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&p){const Tt=p.getDepthInformation(lt[0]);Tt&&Tt.isValid&&Tt.texture&&U.init(Tt,u.renderState)}if(Rt&&Rt.includes("camera-access")&&(e.state.unbindTexture(),p))for(let Tt=0;Tt<lt.length;Tt++){const V=lt[Tt].camera;if(V){let ze=y[V];ze||(ze=new Pv,y[V]=ze);const Jt=p.getCameraImage(V);ze.sourceTexture=Jt}}}for(let lt=0;lt<b.length;lt++){const Et=B[lt],Rt=b[lt];Et!==null&&Rt!==void 0&&Rt.update(Et,ft,m||d)}Xt&&Xt(G,ft),ft.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ft}),w=null}const H=new Uv;H.setAnimationLoop(te),this.setAnimationLoop=function(G){Xt=G},this.dispose=function(){}}}const Pr=new Ni,iR=new Je;function aR(o,e){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,Tv(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,N,D,b){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,b)):S.isMeshMatcapMaterial?(f(y,S),w(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),U(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?_(y,S,N,D):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Xn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Xn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const N=e.get(S),D=N.envMap,b=N.envMapRotation;D&&(y.envMap.value=D,Pr.copy(b),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),y.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(Pr)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,N,D){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*N,y.scale.value=D*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,N){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Xn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,S){S.matcap&&(y.matcap.value=S.matcap)}function U(y,S){const N=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function rR(o,e,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(N,D){const b=D.program;s.uniformBlockBinding(N,b)}function m(N,D){let b=u[N.id];b===void 0&&(w(N),b=v(N),u[N.id]=b,N.addEventListener("dispose",y));const B=D.program;s.updateUBOMapping(N,B);const P=e.render.frame;f[N.id]!==P&&(x(N),f[N.id]=P)}function v(N){const D=p();N.__bindingPointIndex=D;const b=o.createBuffer(),B=N.__size,P=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,B,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,b),b}function p(){for(let N=0;N<h;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(N){const D=u[N.id],b=N.uniforms,B=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let P=0,L=b.length;P<L;P++){const z=Array.isArray(b[P])?b[P]:[b[P]];for(let R=0,A=z.length;R<A;R++){const O=z[R];if(M(O,P,R,B)===!0){const q=O.__offset,W=Array.isArray(O.value)?O.value:[O.value];let K=0;for(let at=0;at<W.length;at++){const k=W[at],nt=U(k);typeof k=="number"||typeof k=="boolean"?(O.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,q+K,O.__data)):k.isMatrix3?(O.__data[0]=k.elements[0],O.__data[1]=k.elements[1],O.__data[2]=k.elements[2],O.__data[3]=0,O.__data[4]=k.elements[3],O.__data[5]=k.elements[4],O.__data[6]=k.elements[5],O.__data[7]=0,O.__data[8]=k.elements[6],O.__data[9]=k.elements[7],O.__data[10]=k.elements[8],O.__data[11]=0):(k.toArray(O.__data,K),K+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,q,O.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(N,D,b,B){const P=N.value,L=D+"_"+b;if(B[L]===void 0)return typeof P=="number"||typeof P=="boolean"?B[L]=P:B[L]=P.clone(),!0;{const z=B[L];if(typeof P=="number"||typeof P=="boolean"){if(z!==P)return B[L]=P,!0}else if(z.equals(P)===!1)return z.copy(P),!0}return!1}function w(N){const D=N.uniforms;let b=0;const B=16;for(let L=0,z=D.length;L<z;L++){const R=Array.isArray(D[L])?D[L]:[D[L]];for(let A=0,O=R.length;A<O;A++){const q=R[A],W=Array.isArray(q.value)?q.value:[q.value];for(let K=0,at=W.length;K<at;K++){const k=W[K],nt=U(k),j=b%B,_t=j%nt.boundary,gt=j+_t;b+=_t,gt!==0&&B-gt<nt.storage&&(b+=B-gt),q.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=b,b+=nt.storage}}}const P=b%B;return P>0&&(b+=B-P),N.__size=b,N.__cache={},this}function U(N){const D={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(D.boundary=4,D.storage=4):N.isVector2?(D.boundary=8,D.storage=8):N.isVector3||N.isColor?(D.boundary=16,D.storage=12):N.isVector4?(D.boundary=16,D.storage=16):N.isMatrix3?(D.boundary=48,D.storage=48):N.isMatrix4?(D.boundary=64,D.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),D}function y(N){const D=N.target;D.removeEventListener("dispose",y);const b=d.indexOf(D.__bindingPointIndex);d.splice(b,1),o.deleteBuffer(u[D.id]),delete u[D.id],delete f[D.id]}function S(){for(const N in u)o.deleteBuffer(u[N]);d=[],u={},f={}}return{bind:_,update:m,dispose:S}}class sR{constructor(e={}){const{canvas:a=zM(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const w=new Uint32Array(4),U=new Int32Array(4);let y=null,S=null;const N=[],D=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let B=!1;this._outputColorSpace=oi;let P=0,L=0,z=null,R=-1,A=null;const O=new ke,q=new ke;let W=null;const K=new me(0);let at=0,k=a.width,nt=a.height,j=1,_t=null,gt=null;const Dt=new ke(0,0,k,nt),Xt=new ke(0,0,k,nt);let te=!1;const H=new Hp;let G=!1,ft=!1;const lt=new Je,Et=new st,Rt=new ke,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Tt(){return z===null?j:1}let V=s;function ze(C,$){return a.getContext(C,$)}try{const C={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:_,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Cp}`),a.addEventListener("webglcontextlost",Nt,!1),a.addEventListener("webglcontextrestored",kt,!1),a.addEventListener("webglcontextcreationerror",yt,!1),V===null){const $="webgl2";if(V=ze($,C),V===null)throw ze($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Jt,fe,Ht,re,Ft,le,Ye,We,I,T,rt,pt,St,ht,Yt,wt,Zt,Qt,At,zt,ae,Kt,Pt,ce;function Y(){Jt=new gb(V),Jt.init(),Kt=new J2(V,Jt),fe=new ub(V,Jt,e,Kt),Ht=new K2(V,Jt),fe.reversedDepthBuffer&&x&&Ht.buffers.depth.setReversed(!0),re=new xb(V),Ft=new I2,le=new Q2(V,Jt,Ht,Ft,fe,Kt,re),Ye=new fb(b),We=new mb(b),I=new AE(V),Pt=new ob(V,I),T=new _b(V,I,re,Pt),rt=new yb(V,T,I,re),At=new Sb(V,fe,le),wt=new cb(Ft),pt=new P2(b,Ye,We,Jt,fe,Pt,wt),St=new aR(b,Ft),ht=new F2,Yt=new Y2(Jt),Qt=new sb(b,Ye,We,Ht,rt,M,_),Zt=new j2(b,rt,fe),ce=new rR(V,re,fe,Ht),zt=new lb(V,Jt,re),ae=new vb(V,Jt,re),re.programs=pt.programs,b.capabilities=fe,b.extensions=Jt,b.properties=Ft,b.renderLists=ht,b.shadowMap=Zt,b.state=Ht,b.info=re}Y();const bt=new nR(b,V);this.xr=bt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(k,nt,!1))},this.getSize=function(C){return C.set(k,nt)},this.setSize=function(C,$,ut=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,nt=$,a.width=Math.floor(C*j),a.height=Math.floor($*j),ut===!0&&(a.style.width=C+"px",a.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(k*j,nt*j).floor()},this.setDrawingBufferSize=function(C,$,ut){k=C,nt=$,j=ut,a.width=Math.floor(C*ut),a.height=Math.floor($*ut),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(Dt)},this.setViewport=function(C,$,ut,ct){C.isVector4?Dt.set(C.x,C.y,C.z,C.w):Dt.set(C,$,ut,ct),Ht.viewport(O.copy(Dt).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,$,ut,ct){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,$,ut,ct),Ht.scissor(q.copy(Xt).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Ht.setScissorTest(te=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){gt=C},this.getClearColor=function(C){return C.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ut=!0){let ct=0;if(C){let tt=!1;if(z!==null){const Mt=z.texture.format;tt=Mt===Pp||Mt===zp||Mt===Op}if(tt){const Mt=z.texture.type,It=Mt===Zi||Mt===kr||Mt===pl||Mt===ml||Mt===Up||Mt===Np,Gt=Qt.getClearColor(),Ut=Qt.getClearAlpha(),qt=Gt.r,ie=Gt.g,ee=Gt.b;It?(w[0]=qt,w[1]=ie,w[2]=ee,w[3]=Ut,V.clearBufferuiv(V.COLOR,0,w)):(U[0]=qt,U[1]=ie,U[2]=ee,U[3]=Ut,V.clearBufferiv(V.COLOR,0,U))}else ct|=V.COLOR_BUFFER_BIT}$&&(ct|=V.DEPTH_BUFFER_BIT),ut&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Nt,!1),a.removeEventListener("webglcontextrestored",kt,!1),a.removeEventListener("webglcontextcreationerror",yt,!1),Qt.dispose(),ht.dispose(),Yt.dispose(),Ft.dispose(),Ye.dispose(),We.dispose(),rt.dispose(),Pt.dispose(),ce.dispose(),pt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",dn),bt.removeEventListener("sessionend",Dn),Ki.stop()};function Nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const C=re.autoReset,$=Zt.enabled,ut=Zt.autoUpdate,ct=Zt.needsUpdate,tt=Zt.type;Y(),re.autoReset=C,Zt.enabled=$,Zt.autoUpdate=ut,Zt.needsUpdate=ct,Zt.type=tt}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function vt(C){const $=C.target;$.removeEventListener("dispose",vt),jt($)}function jt(C){ue(C),Ft.remove(C)}function ue(C){const $=Ft.get(C).programs;$!==void 0&&($.forEach(function(ut){pt.releaseProgram(ut)}),C.isShaderMaterial&&pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ut,ct,tt,Mt){$===null&&($=Lt);const It=tt.isMesh&&tt.matrixWorld.determinant()<0,Gt=Ml(C,$,ut,ct,tt);Ht.setMaterial(ct,It);let Ut=ut.index,qt=1;if(ct.wireframe===!0){if(Ut=T.getWireframeAttribute(ut),Ut===void 0)return;qt=2}const ie=ut.drawRange,ee=ut.attributes.position;let xe=ie.start*qt,Pe=(ie.start+ie.count)*qt;Mt!==null&&(xe=Math.max(xe,Mt.start*qt),Pe=Math.min(Pe,(Mt.start+Mt.count)*qt)),Ut!==null?(xe=Math.max(xe,0),Pe=Math.min(Pe,Ut.count)):ee!=null&&(xe=Math.max(xe,0),Pe=Math.min(Pe,ee.count));const Qe=Pe-xe;if(Qe<0||Qe===1/0)return;Pt.setup(tt,ct,Gt,ut,Ut);let Ne,Ce=zt;if(Ut!==null&&(Ne=I.get(Ut),Ce=ae,Ce.setIndex(Ne)),tt.isMesh)ct.wireframe===!0?(Ht.setLineWidth(ct.wireframeLinewidth*Tt()),Ce.setMode(V.LINES)):Ce.setMode(V.TRIANGLES);else if(tt.isLine){let ne=ct.linewidth;ne===void 0&&(ne=1),Ht.setLineWidth(ne*Tt()),tt.isLineSegments?Ce.setMode(V.LINES):tt.isLineLoop?Ce.setMode(V.LINE_LOOP):Ce.setMode(V.LINE_STRIP)}else tt.isPoints?Ce.setMode(V.POINTS):tt.isSprite&&Ce.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ne=tt._multiDrawStarts,Le=tt._multiDrawCounts,_e=tt._multiDrawCount,pn=Ut?I.get(Ut).bytesPerElement:1,Kn=Ft.get(ct).currentProgram.getUniforms();for(let we=0;we<_e;we++)Kn.setValue(V,"_gl_DrawID",we),Ce.render(ne[we]/pn,Le[we])}else if(tt.isInstancedMesh)Ce.renderInstances(xe,Qe,tt.count);else if(ut.isInstancedBufferGeometry){const ne=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Le=Math.min(ut.instanceCount,ne);Ce.renderInstances(xe,Qe,Le)}else Ce.render(xe,Qe)};function Ge(C,$,ut){C.transparent===!0&&C.side===va&&C.forceSinglePass===!1?(C.side=Xn,C.needsUpdate=!0,ci(C,$,ut),C.side=ar,C.needsUpdate=!0,ci(C,$,ut),C.side=va):ci(C,$,ut)}this.compile=function(C,$,ut=null){ut===null&&(ut=C),S=Yt.get(ut),S.init($),D.push(S),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),C!==ut&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights();const ct=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Mt=tt.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){const Gt=Mt[It];Ge(Gt,ut,tt),ct.add(Gt)}else Ge(Mt,ut,tt),ct.add(Mt)}),S=D.pop(),ct},this.compileAsync=function(C,$,ut=null){const ct=this.compile(C,$,ut);return new Promise(tt=>{function Mt(){if(ct.forEach(function(It){Ft.get(It).currentProgram.isReady()&&ct.delete(It)}),ct.size===0){tt(C);return}setTimeout(Mt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ee=null;function tn(C){Ee&&Ee(C)}function dn(){Ki.stop()}function Dn(){Ki.start()}const Ki=new Uv;Ki.setAnimationLoop(tn),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(C){Ee=C,bt.setAnimationLoop(C),C===null?Ki.stop():Ki.start()},bt.addEventListener("sessionstart",dn),bt.addEventListener("sessionend",Dn),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera($),$=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,$,z),S=Yt.get(C,D.length),S.init($),D.push(S),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H.setFromProjectionMatrix(lt,ji,$.reversedDepth),ft=this.localClippingEnabled,G=wt.init(this.clippingPlanes,ft),y=ht.get(C,N.length),y.init(),N.push(y),bt.enabled===!0&&bt.isPresenting===!0){const Mt=b.xr.getDepthSensingMesh();Mt!==null&&fo(Mt,$,-1/0,b.sortObjects)}fo(C,$,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(_t,gt),Ct=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Ct&&Qt.addToRenderList(y,C),this.info.render.frame++,G===!0&&wt.beginShadows();const ut=S.state.shadowsArray;Zt.render(ut,C,$),G===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=y.opaque,tt=y.transmissive;if(S.setupLights(),$.isArrayCamera){const Mt=$.cameras;if(tt.length>0)for(let It=0,Gt=Mt.length;It<Gt;It++){const Ut=Mt[It];or(ct,tt,C,Ut)}Ct&&Qt.render(C);for(let It=0,Gt=Mt.length;It<Gt;It++){const Ut=Mt[It];yl(y,C,Ut,Ut.viewport)}}else tt.length>0&&or(ct,tt,C,$),Ct&&Qt.render(C),yl(y,C,$);z!==null&&L===0&&(le.updateMultisampleRenderTarget(z),le.updateRenderTargetMipmap(z)),C.isScene===!0&&C.onAfterRender(b,C,$),Pt.resetDefaultState(),R=-1,A=null,D.pop(),D.length>0?(S=D[D.length-1],G===!0&&wt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,N.pop(),N.length>0?y=N[N.length-1]:y=null};function fo(C,$,ut,ct){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ut=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){ct&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const It=rt.update(C),Gt=C.material;Gt.visible&&y.push(C,It,Gt,ut,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const It=rt.update(C),Gt=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Rt.copy(It.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(Gt)){const Ut=It.groups;for(let qt=0,ie=Ut.length;qt<ie;qt++){const ee=Ut[qt],xe=Gt[ee.materialIndex];xe&&xe.visible&&y.push(C,It,xe,ut,Rt.z,ee)}}else Gt.visible&&y.push(C,It,Gt,ut,Rt.z,null)}}const Mt=C.children;for(let It=0,Gt=Mt.length;It<Gt;It++)fo(Mt[It],$,ut,ct)}function yl(C,$,ut,ct){const tt=C.opaque,Mt=C.transmissive,It=C.transparent;S.setupLightsView(ut),G===!0&&wt.setGlobalState(b.clippingPlanes,ut),ct&&Ht.viewport(O.copy(ct)),tt.length>0&&Qi(tt,$,ut),Mt.length>0&&Qi(Mt,$,ut),It.length>0&&Qi(It,$,ut),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function or(C,$,ut,ct){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ct.id]===void 0&&(S.state.transmissionRenderTarget[ct.id]=new Yr(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?xl:Zi,minFilter:Vr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Mt=S.state.transmissionRenderTarget[ct.id],It=ct.viewport||O;Mt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);const Gt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),qt=b.getActiveMipmapLevel();b.setRenderTarget(Mt),b.getClearColor(K),at=b.getClearAlpha(),at<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&Qt.render(ut);const ie=b.toneMapping;b.toneMapping=ir;const ee=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),S.setupLightsView(ct),G===!0&&wt.setGlobalState(b.clippingPlanes,ct),Qi(C,ut,ct),le.updateMultisampleRenderTarget(Mt),le.updateRenderTargetMipmap(Mt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Pe=0,Qe=$.length;Pe<Qe;Pe++){const Ne=$[Pe],Ce=Ne.object,ne=Ne.geometry,Le=Ne.material,_e=Ne.group;if(Le.side===va&&Ce.layers.test(ct.layers)){const pn=Le.side;Le.side=Xn,Le.needsUpdate=!0,lr(Ce,ut,ct,ne,Le,_e),Le.side=pn,Le.needsUpdate=!0,xe=!0}}xe===!0&&(le.updateMultisampleRenderTarget(Mt),le.updateRenderTargetMipmap(Mt))}b.setRenderTarget(Gt,Ut,qt),b.setClearColor(K,at),ee!==void 0&&(ct.viewport=ee),b.toneMapping=ie}function Qi(C,$,ut){const ct=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Mt=C.length;tt<Mt;tt++){const It=C[tt],Gt=It.object,Ut=It.geometry,qt=It.group;let ie=It.material;ie.allowOverride===!0&&ct!==null&&(ie=ct),Gt.layers.test(ut.layers)&&lr(Gt,$,ut,Ut,ie,qt)}}function lr(C,$,ut,ct,tt,Mt){C.onBeforeRender(b,$,ut,ct,tt,Mt),C.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(b,$,ut,ct,C,Mt),tt.transparent===!0&&tt.side===va&&tt.forceSinglePass===!1?(tt.side=Xn,tt.needsUpdate=!0,b.renderBufferDirect(ut,$,ct,tt,C,Mt),tt.side=ar,tt.needsUpdate=!0,b.renderBufferDirect(ut,$,ct,tt,C,Mt),tt.side=va):b.renderBufferDirect(ut,$,ct,tt,C,Mt),C.onAfterRender(b,$,ut,ct,tt,Mt)}function ci(C,$,ut){$.isScene!==!0&&($=Lt);const ct=Ft.get(C),tt=S.state.lights,Mt=S.state.shadowsArray,It=tt.state.version,Gt=pt.getParameters(C,tt.state,Mt,$,ut),Ut=pt.getProgramCacheKey(Gt);let qt=ct.programs;ct.environment=C.isMeshStandardMaterial?$.environment:null,ct.fog=$.fog,ct.envMap=(C.isMeshStandardMaterial?We:Ye).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",vt),qt=new Map,ct.programs=qt);let ie=qt.get(Ut);if(ie!==void 0){if(ct.currentProgram===ie&&ct.lightsStateVersion===It)return ya(C,Gt),ie}else Gt.uniforms=pt.getUniforms(C),C.onBeforeCompile(Gt,b),ie=pt.acquireProgram(Gt,Ut),qt.set(Ut,ie),ct.uniforms=Gt.uniforms;const ee=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=wt.uniform),ya(C,Gt),ct.needsLights=El(C),ct.lightsStateVersion=It,ct.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),ct.currentProgram=ie,ct.uniformsList=null,ie}function ur(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Sc.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function ya(C,$){const ut=Ft.get(C);ut.outputColorSpace=$.outputColorSpace,ut.batching=$.batching,ut.batchingColor=$.batchingColor,ut.instancing=$.instancing,ut.instancingColor=$.instancingColor,ut.instancingMorph=$.instancingMorph,ut.skinning=$.skinning,ut.morphTargets=$.morphTargets,ut.morphNormals=$.morphNormals,ut.morphColors=$.morphColors,ut.morphTargetsCount=$.morphTargetsCount,ut.numClippingPlanes=$.numClippingPlanes,ut.numIntersection=$.numClipIntersection,ut.vertexAlphas=$.vertexAlphas,ut.vertexTangents=$.vertexTangents,ut.toneMapping=$.toneMapping}function Ml(C,$,ut,ct,tt){$.isScene!==!0&&($=Lt),le.resetTextureUnits();const Mt=$.fog,It=ct.isMeshStandardMaterial?$.environment:null,Gt=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:io,Ut=(ct.isMeshStandardMaterial?We:Ye).get(ct.envMap||It),qt=ct.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ie=!!ut.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ee=!!ut.morphAttributes.position,xe=!!ut.morphAttributes.normal,Pe=!!ut.morphAttributes.color;let Qe=ir;ct.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Qe=b.toneMapping);const Ne=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ce=Ne!==void 0?Ne.length:0,ne=Ft.get(ct),Le=S.state.lights;if(G===!0&&(ft===!0||C!==A)){const nn=C===A&&ct.id===R;wt.setState(ct,C,nn)}let _e=!1;ct.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Le.state.version||ne.outputColorSpace!==Gt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isBatchedMesh&&ne.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ne.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ne.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ne.instancingMorph===!1&&tt.morphTexture!==null||ne.envMap!==Ut||ct.fog===!0&&ne.fog!==Mt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==wt.numPlanes||ne.numIntersection!==wt.numIntersection)||ne.vertexAlphas!==qt||ne.vertexTangents!==ie||ne.morphTargets!==ee||ne.morphNormals!==xe||ne.morphColors!==Pe||ne.toneMapping!==Qe||ne.morphTargetsCount!==Ce)&&(_e=!0):(_e=!0,ne.__version=ct.version);let pn=ne.currentProgram;_e===!0&&(pn=ci(ct,$,tt));let Kn=!1,we=!1,Ma=!1;const je=pn.getUniforms(),zn=ne.uniforms;if(Ht.useProgram(pn.program)&&(Kn=!0,we=!0,Ma=!0),ct.id!==R&&(R=ct.id,we=!0),Kn||A!==C){Ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),je.setValue(V,"projectionMatrix",C.projectionMatrix),je.setValue(V,"viewMatrix",C.matrixWorldInverse);const Un=je.map.cameraPosition;Un!==void 0&&Un.setValue(V,Et.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&je.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&je.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,we=!0,Ma=!0)}if(tt.isSkinnedMesh){je.setOptional(V,tt,"bindMatrix"),je.setOptional(V,tt,"bindMatrixInverse");const nn=tt.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),je.setValue(V,"boneTexture",nn.boneTexture,le))}tt.isBatchedMesh&&(je.setOptional(V,tt,"batchingTexture"),je.setValue(V,"batchingTexture",tt._matricesTexture,le),je.setOptional(V,tt,"batchingIdTexture"),je.setValue(V,"batchingIdTexture",tt._indirectTexture,le),je.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&je.setValue(V,"batchingColorTexture",tt._colorsTexture,le));const on=ut.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&At.update(tt,ut,pn),(we||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,je.setValue(V,"receiveShadow",tt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(zn.envMap.value=Ut,zn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&$.environment!==null&&(zn.envMapIntensity.value=$.environmentIntensity),we&&(je.setValue(V,"toneMappingExposure",b.toneMappingExposure),ne.needsLights&&Rc(zn,Ma),Mt&&ct.fog===!0&&St.refreshFogUniforms(zn,Mt),St.refreshMaterialUniforms(zn,ct,j,nt,S.state.transmissionRenderTarget[C.id]),Sc.upload(V,ur(ne),zn,le)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Sc.upload(V,ur(ne),zn,le),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&je.setValue(V,"center",tt.center),je.setValue(V,"modelViewMatrix",tt.modelViewMatrix),je.setValue(V,"normalMatrix",tt.normalMatrix),je.setValue(V,"modelMatrix",tt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const nn=ct.uniformsGroups;for(let Un=0,Wr=nn.length;Un<Wr;Un++){const Li=nn[Un];ce.update(Li,pn),ce.bind(Li,pn)}}return pn}function Rc(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function El(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,$,ut){const ct=Ft.get(C);ct.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Ft.get(C.texture).__webglTexture=$,Ft.get(C.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ut,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const ut=Ft.get(C);ut.__webglFramebuffer=$,ut.__useDefaultFramebuffer=$===void 0};const ho=V.createFramebuffer();this.setRenderTarget=function(C,$=0,ut=0){z=C,P=$,L=ut;let ct=!0,tt=null,Mt=!1,It=!1;if(C){const Ut=Ft.get(C);if(Ut.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(V.FRAMEBUFFER,null),ct=!1;else if(Ut.__webglFramebuffer===void 0)le.setupRenderTarget(C);else if(Ut.__hasExternalTextures)le.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ee=C.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&Ft.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(C)}}const qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const ie=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[$])?tt=ie[$][ut]:tt=ie[$],Mt=!0):C.samples>0&&le.useMultisampledRTT(C)===!1?tt=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[ut]:tt=ie,O.copy(C.viewport),q.copy(C.scissor),W=C.scissorTest}else O.copy(Dt).multiplyScalar(j).floor(),q.copy(Xt).multiplyScalar(j).floor(),W=te;if(ut!==0&&(tt=ho),Ht.bindFramebuffer(V.FRAMEBUFFER,tt)&&ct&&Ht.drawBuffers(C,tt),Ht.viewport(O),Ht.scissor(q),Ht.setScissorTest(W),Mt){const Ut=Ft.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ut)}else if(It){const Ut=$;for(let qt=0;qt<C.textures.length;qt++){const ie=Ft.get(C.textures[qt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qt,ie.__webglTexture,ut,Ut)}}else if(C!==null&&ut!==0){const Ut=Ft.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,ut)}R=-1},this.readRenderTargetPixels=function(C,$,ut,ct,tt,Mt,It,Gt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){Ht.bindFramebuffer(V.FRAMEBUFFER,Ut);try{const qt=C.textures[Gt],ie=qt.format,ee=qt.type;if(!fe.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ct&&ut>=0&&ut<=C.height-tt&&(C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Gt),V.readPixels($,ut,ct,tt,Kt.convert(ie),Kt.convert(ee),Mt))}finally{const qt=z!==null?Ft.get(z).__webglFramebuffer:null;Ht.bindFramebuffer(V.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,$,ut,ct,tt,Mt,It,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut)if($>=0&&$<=C.width-ct&&ut>=0&&ut<=C.height-tt){Ht.bindFramebuffer(V.FRAMEBUFFER,Ut);const qt=C.textures[Gt],ie=qt.format,ee=qt.type;if(!fe.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,xe),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Gt),V.readPixels($,ut,ct,tt,Kt.convert(ie),Kt.convert(ee),0);const Pe=z!==null?Ft.get(z).__webglFramebuffer:null;Ht.bindFramebuffer(V.FRAMEBUFFER,Pe);const Qe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await PM(V,Qe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,xe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.deleteBuffer(xe),V.deleteSync(Qe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ut=0){const ct=Math.pow(2,-ut),tt=Math.floor(C.image.width*ct),Mt=Math.floor(C.image.height*ct),It=$!==null?$.x:0,Gt=$!==null?$.y:0;le.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,ut,0,0,It,Gt,tt,Mt),Ht.unbindTexture()};const cr=V.createFramebuffer(),Cc=V.createFramebuffer();this.copyTextureToTexture=function(C,$,ut=null,ct=null,tt=0,Mt=null){Mt===null&&(tt!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=tt,tt=0):Mt=0);let It,Gt,Ut,qt,ie,ee,xe,Pe,Qe;const Ne=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(ut!==null)It=ut.max.x-ut.min.x,Gt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,qt=ut.min.x,ie=ut.min.y,ee=ut.isBox3?ut.min.z:0;else{const on=Math.pow(2,-tt);It=Math.floor(Ne.width*on),Gt=Math.floor(Ne.height*on),C.isDataArrayTexture?Ut=Ne.depth:C.isData3DTexture?Ut=Math.floor(Ne.depth*on):Ut=1,qt=0,ie=0,ee=0}ct!==null?(xe=ct.x,Pe=ct.y,Qe=ct.z):(xe=0,Pe=0,Qe=0);const Ce=Kt.convert($.format),ne=Kt.convert($.type);let Le;$.isData3DTexture?(le.setTexture3D($,0),Le=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(le.setTexture2DArray($,0),Le=V.TEXTURE_2D_ARRAY):(le.setTexture2D($,0),Le=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);const _e=V.getParameter(V.UNPACK_ROW_LENGTH),pn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Kn=V.getParameter(V.UNPACK_SKIP_PIXELS),we=V.getParameter(V.UNPACK_SKIP_ROWS),Ma=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ne.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ee);const je=C.isDataArrayTexture||C.isData3DTexture,zn=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const on=Ft.get(C),nn=Ft.get($),Un=Ft.get(on.__renderTarget),Wr=Ft.get(nn.__renderTarget);Ht.bindFramebuffer(V.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ht.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Li=0;Li<Ut;Li++)je&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,tt,ee+Li),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get($).__webglTexture,Mt,Qe+Li)),V.blitFramebuffer(qt,ie,It,Gt,xe,Pe,It,Gt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ht.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||Ft.has(C)){const on=Ft.get(C),nn=Ft.get($);Ht.bindFramebuffer(V.READ_FRAMEBUFFER,cr),Ht.bindFramebuffer(V.DRAW_FRAMEBUFFER,Cc);for(let Un=0;Un<Ut;Un++)je?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,tt,ee+Un):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,tt),zn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nn.__webglTexture,Mt,Qe+Un):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,nn.__webglTexture,Mt),tt!==0?V.blitFramebuffer(qt,ie,It,Gt,xe,Pe,It,Gt,V.COLOR_BUFFER_BIT,V.NEAREST):zn?V.copyTexSubImage3D(Le,Mt,xe,Pe,Qe+Un,qt,ie,It,Gt):V.copyTexSubImage2D(Le,Mt,xe,Pe,qt,ie,It,Gt);Ht.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Le,Mt,xe,Pe,Qe,It,Gt,Ut,Ce,ne,Ne.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(Le,Mt,xe,Pe,Qe,It,Gt,Ut,Ce,Ne.data):V.texSubImage3D(Le,Mt,xe,Pe,Qe,It,Gt,Ut,Ce,ne,Ne):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,xe,Pe,It,Gt,Ce,ne,Ne.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,xe,Pe,Ne.width,Ne.height,Ce,Ne.data):V.texSubImage2D(V.TEXTURE_2D,Mt,xe,Pe,It,Gt,Ce,ne,Ne);V.pixelStorei(V.UNPACK_ROW_LENGTH,_e),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Kn),V.pixelStorei(V.UNPACK_SKIP_ROWS,we),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ma),Mt===0&&$.generateMipmaps&&V.generateMipmap(Le),Ht.unbindTexture()},this.copyTextureToTexture3D=function(C,$,ut=null,ct=null,tt=0){return Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,ut,ct,tt)},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&le.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?le.setTextureCube(C,0):C.isData3DTexture?le.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?le.setTexture2DArray(C,0):le.setTexture2D(C,0),Ht.unbindTexture()},this.resetState=function(){P=0,L=0,z=null,Ht.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),a.unpackColorSpace=Ue._getUnpackColorSpace()}}class oR extends gn{constructor(e,a,s=!1,u=!1,f=1e4){const d=new sr;super(d,a),this.isMarchingCubes=!0;const h=this,_=new Float32Array(36),m=new Float32Array(36),v=new Float32Array(36);this.enableUvs=s,this.enableColors=u,this.init=function(N){this.resolution=N,this.isolation=80,this.size=N,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;const D=f*3;this.positionArray=new Float32Array(D*3);const b=new Vn(this.positionArray,3);b.setUsage(Yu),d.setAttribute("position",b),this.normalArray=new Float32Array(D*3);const B=new Vn(this.normalArray,3);if(B.setUsage(Yu),d.setAttribute("normal",B),this.enableUvs){this.uvArray=new Float32Array(D*2);const P=new Vn(this.uvArray,2);P.setUsage(Yu),d.setAttribute("uv",P)}if(this.enableColors){this.colorArray=new Float32Array(D*3);const P=new Vn(this.colorArray,3);P.setUsage(Yu),d.setAttribute("color",P)}d.boundingSphere=new oo(new st,1)};function p(N,D,b){return N+(D-N)*b}function x(N,D,b,B,P,L,z,R,A,O){const q=(b-z)/(R-z),W=h.normal_cache;_[D+0]=B+q*h.delta,_[D+1]=P,_[D+2]=L,m[D+0]=p(W[N+0],W[N+3],q),m[D+1]=p(W[N+1],W[N+4],q),m[D+2]=p(W[N+2],W[N+5],q),v[D+0]=p(h.palette[A*3+0],h.palette[O*3+0],q),v[D+1]=p(h.palette[A*3+1],h.palette[O*3+1],q),v[D+2]=p(h.palette[A*3+2],h.palette[O*3+2],q)}function M(N,D,b,B,P,L,z,R,A,O){const q=(b-z)/(R-z),W=h.normal_cache;_[D+0]=B,_[D+1]=P+q*h.delta,_[D+2]=L;const K=N+h.yd*3;m[D+0]=p(W[N+0],W[K+0],q),m[D+1]=p(W[N+1],W[K+1],q),m[D+2]=p(W[N+2],W[K+2],q),v[D+0]=p(h.palette[A*3+0],h.palette[O*3+0],q),v[D+1]=p(h.palette[A*3+1],h.palette[O*3+1],q),v[D+2]=p(h.palette[A*3+2],h.palette[O*3+2],q)}function w(N,D,b,B,P,L,z,R,A,O){const q=(b-z)/(R-z),W=h.normal_cache;_[D+0]=B,_[D+1]=P,_[D+2]=L+q*h.delta;const K=N+h.zd*3;m[D+0]=p(W[N+0],W[K+0],q),m[D+1]=p(W[N+1],W[K+1],q),m[D+2]=p(W[N+2],W[K+2],q),v[D+0]=p(h.palette[A*3+0],h.palette[O*3+0],q),v[D+1]=p(h.palette[A*3+1],h.palette[O*3+1],q),v[D+2]=p(h.palette[A*3+2],h.palette[O*3+2],q)}function U(N){const D=N*3;h.normal_cache[D]===0&&(h.normal_cache[D+0]=h.field[N-1]-h.field[N+1],h.normal_cache[D+1]=h.field[N-h.yd]-h.field[N+h.yd],h.normal_cache[D+2]=h.field[N-h.zd]-h.field[N+h.zd])}function y(N,D,b,B,P){const L=B+1,z=B+h.yd,R=B+h.zd,A=L+h.yd,O=L+h.zd,q=B+h.yd+h.zd,W=L+h.yd+h.zd;let K=0;const at=h.field[B],k=h.field[L],nt=h.field[z],j=h.field[A],_t=h.field[R],gt=h.field[O],Dt=h.field[q],Xt=h.field[W];at<P&&(K|=1),k<P&&(K|=2),nt<P&&(K|=8),j<P&&(K|=4),_t<P&&(K|=16),gt<P&&(K|=32),Dt<P&&(K|=128),Xt<P&&(K|=64);const te=lR[K];if(te===0)return 0;const H=h.delta,G=N+H,ft=D+H,lt=b+H;te&1&&(U(B),U(L),x(B*3,0,P,N,D,b,at,k,B,L)),te&2&&(U(L),U(A),M(L*3,3,P,G,D,b,k,j,L,A)),te&4&&(U(z),U(A),x(z*3,6,P,N,ft,b,nt,j,z,A)),te&8&&(U(B),U(z),M(B*3,9,P,N,D,b,at,nt,B,z)),te&16&&(U(R),U(O),x(R*3,12,P,N,D,lt,_t,gt,R,O)),te&32&&(U(O),U(W),M(O*3,15,P,G,D,lt,gt,Xt,O,W)),te&64&&(U(q),U(W),x(q*3,18,P,N,ft,lt,Dt,Xt,q,W)),te&128&&(U(R),U(q),M(R*3,21,P,N,D,lt,_t,Dt,R,q)),te&256&&(U(B),U(R),w(B*3,24,P,N,D,b,at,_t,B,R)),te&512&&(U(L),U(O),w(L*3,27,P,G,D,b,k,gt,L,O)),te&1024&&(U(A),U(W),w(A*3,30,P,G,ft,b,j,Xt,A,W)),te&2048&&(U(z),U(q),w(z*3,33,P,N,ft,b,nt,Dt,z,q)),K<<=4;let Et,Rt,Lt,Ct=0,Tt=0;for(;pc[K+Tt]!=-1;)Et=K+Tt,Rt=Et+1,Lt=Et+2,S(_,m,v,3*pc[Et],3*pc[Rt],3*pc[Lt]),Tt+=3,Ct++;return Ct}function S(N,D,b,B,P,L){const z=h.count*3;if(h.positionArray[z+0]=N[B],h.positionArray[z+1]=N[B+1],h.positionArray[z+2]=N[B+2],h.positionArray[z+3]=N[P],h.positionArray[z+4]=N[P+1],h.positionArray[z+5]=N[P+2],h.positionArray[z+6]=N[L],h.positionArray[z+7]=N[L+1],h.positionArray[z+8]=N[L+2],h.material.flatShading===!0){const R=(D[B+0]+D[P+0]+D[L+0])/3,A=(D[B+1]+D[P+1]+D[L+1])/3,O=(D[B+2]+D[P+2]+D[L+2])/3;h.normalArray[z+0]=R,h.normalArray[z+1]=A,h.normalArray[z+2]=O,h.normalArray[z+3]=R,h.normalArray[z+4]=A,h.normalArray[z+5]=O,h.normalArray[z+6]=R,h.normalArray[z+7]=A,h.normalArray[z+8]=O}else h.normalArray[z+0]=D[B+0],h.normalArray[z+1]=D[B+1],h.normalArray[z+2]=D[B+2],h.normalArray[z+3]=D[P+0],h.normalArray[z+4]=D[P+1],h.normalArray[z+5]=D[P+2],h.normalArray[z+6]=D[L+0],h.normalArray[z+7]=D[L+1],h.normalArray[z+8]=D[L+2];if(h.enableUvs){const R=h.count*2;h.uvArray[R+0]=N[B+0],h.uvArray[R+1]=N[B+2],h.uvArray[R+2]=N[P+0],h.uvArray[R+3]=N[P+2],h.uvArray[R+4]=N[L+0],h.uvArray[R+5]=N[L+2]}h.enableColors&&(h.colorArray[z+0]=b[B+0],h.colorArray[z+1]=b[B+1],h.colorArray[z+2]=b[B+2],h.colorArray[z+3]=b[P+0],h.colorArray[z+4]=b[P+1],h.colorArray[z+5]=b[P+2],h.colorArray[z+6]=b[L+0],h.colorArray[z+7]=b[L+1],h.colorArray[z+8]=b[L+2]),h.count+=3}this.addBall=function(N,D,b,B,P,L){const z=Math.sign(B);B=Math.abs(B);const R=L!=null;let A=new me(N,D,b);if(R)try{A=L instanceof me?L:Array.isArray(L)?new me(Math.min(Math.abs(L[0]),1),Math.min(Math.abs(L[1]),1),Math.min(Math.abs(L[2]),1)):new me(L)}catch{A=new me(N,D,b)}const O=this.size*Math.sqrt(B/P),q=b*this.size,W=D*this.size,K=N*this.size;let at=Math.floor(q-O);at<1&&(at=1);let k=Math.floor(q+O);k>this.size-1&&(k=this.size-1);let nt=Math.floor(W-O);nt<1&&(nt=1);let j=Math.floor(W+O);j>this.size-1&&(j=this.size-1);let _t=Math.floor(K-O);_t<1&&(_t=1);let gt=Math.floor(K+O);gt>this.size-1&&(gt=this.size-1);let Dt,Xt,te,H,G,ft,lt,Et,Rt,Lt,Ct;for(te=at;te<k;te++)for(G=this.size2*te,Et=te/this.size-b,Rt=Et*Et,Xt=nt;Xt<j;Xt++)for(H=G+this.size*Xt,lt=Xt/this.size-D,Lt=lt*lt,Dt=_t;Dt<gt;Dt++)if(ft=Dt/this.size-N,Ct=B/(1e-6+ft*ft+Lt+Rt)-P,Ct>0){this.field[H+Dt]+=Ct*z;const Tt=Math.sqrt((Dt-K)*(Dt-K)+(Xt-W)*(Xt-W)+(te-q)*(te-q))/O,V=1-Tt*Tt*Tt*(Tt*(Tt*6-15)+10);this.palette[(H+Dt)*3+0]+=A.r*V,this.palette[(H+Dt)*3+1]+=A.g*V,this.palette[(H+Dt)*3+2]+=A.b*V}},this.addPlaneX=function(N,D){const b=this.size,B=this.yd,P=this.zd,L=this.field;let z,R,A,O,q,W,K,at=b*Math.sqrt(N/D);for(at>b&&(at=b),z=0;z<at;z++)if(W=z/b,O=W*W,q=N/(1e-4+O)-D,q>0)for(R=0;R<b;R++)for(K=z+R*B,A=0;A<b;A++)L[P*A+K]+=q},this.addPlaneY=function(N,D){const b=this.size,B=this.yd,P=this.zd,L=this.field;let z,R,A,O,q,W,K,at,k=b*Math.sqrt(N/D);for(k>b&&(k=b),R=0;R<k;R++)if(W=R/b,O=W*W,q=N/(1e-4+O)-D,q>0)for(K=R*B,z=0;z<b;z++)for(at=K+z,A=0;A<b;A++)L[P*A+at]+=q},this.addPlaneZ=function(N,D){const b=this.size,B=this.yd,P=this.zd,L=this.field;let z,R,A,O,q,W,K,at,k=b*Math.sqrt(N/D);for(k>b&&(k=b),A=0;A<k;A++)if(W=A/b,O=W*W,q=N/(1e-4+O)-D,q>0)for(K=P*A,R=0;R<b;R++)for(at=K+R*B,z=0;z<b;z++)L[at+z]+=q},this.setCell=function(N,D,b,B){const P=this.size2*b+this.size*D+N;this.field[P]=B},this.getCell=function(N,D,b){const B=this.size2*b+this.size*D+N;return this.field[B]},this.blur=function(N=1){const D=this.field,b=D.slice(),B=this.size,P=this.size2;for(let L=0;L<B;L++)for(let z=0;z<B;z++)for(let R=0;R<B;R++){const A=P*R+B*z+L;let O=b[A],q=1;for(let W=-1;W<=1;W+=2){const K=W+L;if(!(K<0||K>=B))for(let at=-1;at<=1;at+=2){const k=at+z;if(!(k<0||k>=B))for(let nt=-1;nt<=1;nt+=2){const j=nt+R;if(j<0||j>=B)continue;const _t=P*j+B*k+K,gt=b[_t];q++,O+=N*(gt-O)/q}}}D[A]=O}},this.reset=function(){for(let N=0;N<this.size3;N++)this.normal_cache[N*3]=0,this.field[N]=0,this.palette[N*3]=this.palette[N*3+1]=this.palette[N*3+2]=0},this.update=function(){this.count=0;const N=this.size-2;for(let D=1;D<N;D++){const b=this.size2*D,B=(D-this.halfsize)/this.halfsize;for(let P=1;P<N;P++){const L=b+this.size*P,z=(P-this.halfsize)/this.halfsize;for(let R=1;R<N;R++){const A=(R-this.halfsize)/this.halfsize,O=L+R;y(A,z,B,O,this.isolation)}}}this.geometry.setDrawRange(0,this.count),d.getAttribute("position").needsUpdate=!0,d.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(d.getAttribute("uv").needsUpdate=!0),this.enableColors&&(d.getAttribute("color").needsUpdate=!0),this.count/3>f&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}}const lR=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),pc=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);class uR extends Rv{constructor(){super();const e=new uo;e.deleteAttribute("uv");const a=new Ep({side:Xn}),s=new Ep,u=new Tp(16777215,900,28,2);u.position.set(.418,16.199,.3),this.add(u);const f=new gn(e,a);f.position.set(-.757,13.219,.717),f.scale.set(31.713,28.305,28.591),this.add(f);const d=new cE(e,s,6),h=new wn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),d.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),d.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),d.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),d.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),d.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),d.setMatrixAt(5,h.matrix),this.add(d);const _=new gn(e,js(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);const m=new gn(e,js(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const v=new gn(e,js(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const p=new gn(e,js(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const x=new gn(e,js(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const M=new gn(e,js(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(const a of e)a.dispose()}}function js(o){return new mE({color:0,emissive:16777215,emissiveIntensity:o})}function cR(){const o=xa.useRef(null);return xa.useEffect(()=>{const e=o.current;if(!e)return;const a=new Rv,s=new li(40,1,.1,100);s.position.z=3.3;const u=new sR({alpha:!0,antialias:!0,powerPreference:"high-performance"});u.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),u.setSize(e.clientWidth,e.clientHeight),u.setClearColor(0,0),u.outputColorSpace=oi,e.appendChild(u.domElement);const f=new Ap(u),d=new uR,h=f.fromScene(d,.04);a.environment=h.texture,d.dispose(),f.dispose(),a.add(new yE(16777215,1.1));const _=new SE(16777215,4);_.position.set(-3,4,5),a.add(_);const m=new Tp(12175839,25,8);m.position.set(3,1,2),a.add(m);const v=new Tp(16777215,20,8);v.position.set(-2,-3,-2),a.add(v);const p=new pE({color:14738924,metalness:.92,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),x=new oR(32,p,!1,!1,12e3);x.isolation=80,x.scale.setScalar(1.35),a.add(x);const M=24;function w(){const q=[];for(let W=0;W<M;W++){const K=1-W/(M-1)*2,at=Math.sqrt(1-K*K),k=W*Math.PI*(3-Math.sqrt(5));q.push([.5+Math.cos(k)*at*.23,.5+K*.23,.5+Math.sin(k)*at*.23])}return q}function U(){return Array.from({length:M},(q,W)=>{const K=W/M*Math.PI*2,at=W%4*.035;return[.5+Math.cos(K)*(.22+at),.5+Math.sin(K)*(.22+at),.5+Math.sin(K*3)*.07]})}function y(){return Array.from({length:M},(q,W)=>{const K=W*7%3-1,at=W*5%3-1,k=W*11%3-1;return[.5+K*.2,.5+at*.2,.5+k*.2]})}function S(){return Array.from({length:M},(q,W)=>{const K=W/(M-1),at=K*Math.PI*4;return[.5+Math.cos(at)*.2,.5+(K-.5)*.48,.5+Math.sin(at)*.2]})}function N(){return Array.from({length:M},(q,W)=>{const K=W/M*Math.PI*2,at=.16+.09*Math.cos(K*5);return[.5+Math.cos(K)*at,.5+Math.sin(K)*at,.5+Math.sin(K*5)*.09]})}function D(){return Array.from({length:M},(q,W)=>{const K=W/(M-1);return[.5+(K-.5)*.48,.5+Math.sin(K*Math.PI*3)*.18,.5+Math.cos(K*Math.PI*2)*.12]})}const b=[w(),U(),y(),S(),N(),D()],B=new EE;let P,L=0;function z(q){return q*q*(3-2*q)}function R(){P=requestAnimationFrame(R);const q=B.getElapsedTime();if(x.rotation.y=q*.13,x.rotation.x=Math.sin(q*.18)*.16,x.rotation.z=Math.cos(q*.14)*.1,q-L>1/30){L=q;const K=q/7,at=Math.floor(K)%b.length,k=(at+1)%b.length,nt=z(K-Math.floor(K)),j=b[at],_t=b[k];x.reset();for(let gt=0;gt<M;gt++){const Dt=j[gt],Xt=_t[gt],te=od.lerp(Dt[0],Xt[0],nt),H=od.lerp(Dt[1],Xt[1],nt),G=od.lerp(Dt[2],Xt[2],nt),ft=Math.sin(q*.7+gt*1.8)*.012;x.addBall(te+ft,H+ft*.6,G-ft,.75,12)}x.update()}u.render(a,s)}function A(){const q=e.clientWidth,W=e.clientHeight;!q||!W||(s.aspect=q/W,s.updateProjectionMatrix(),u.setSize(q,W))}const O=new ResizeObserver(A);return O.observe(e),A(),R(),()=>{cancelAnimationFrame(P),O.disconnect(),a.remove(x),a.environment=null,h.dispose(),x.geometry.dispose(),p.dispose(),u.dispose(),u.domElement.parentNode===e&&e.removeChild(u.domElement)}},[]),xt.jsx("div",{ref:o,className:"liquid-core-layer"})}function fR({Icon:o,messages:e,message:a,setMessage:s,sendMessage:u,mobileNavOpen:f,setMobileNavOpen:d}){return xt.jsxs("section",{className:"main-panel",children:[xt.jsx("button",{className:"mobile-menu-button",onClick:()=>d(!0),"aria-label":"Open navigation",children:xt.jsx(o,{name:"menu",size:21})}),xt.jsxs("div",{className:"connection-indicator",children:[xt.jsx("i",{})," SYSTEM ONLINE"]}),xt.jsxs("div",{className:"chat-scroll",children:[xt.jsx(cR,{}),e.length===0?xt.jsx("div",{className:"welcome",children:xt.jsx("h1",{children:"Welcome to NEXUS"})}):xt.jsxs("div",{className:"message-list",children:[e.map((h,_)=>xt.jsx("div",{className:"user-message",children:xt.jsx("span",{children:h})},_)),xt.jsx("div",{className:"local-note",children:"Message displayed locally. AI connection will be added next."})]})]}),xt.jsxs("div",{className:"composer-area",children:[xt.jsxs("form",{className:"composer",onSubmit:u,children:[xt.jsx("button",{type:"button",className:"composer-icon","aria-label":"Attach file",title:"Attach file",children:xt.jsx(o,{name:"attach"})}),xt.jsx("input",{value:a,onChange:h=>s(h.target.value),placeholder:"Message NEXUS...","aria-label":"Message NEXUS"}),xt.jsx("button",{type:"button",className:"composer-icon mic-button","aria-label":"Voice input",title:"Voice input",children:xt.jsx(o,{name:"mic"})}),xt.jsx("button",{type:"submit",className:"send-button","aria-label":"Send message",title:"Send message",children:xt.jsx(o,{name:"send",size:17})})]}),xt.jsxs("div",{className:"composer-footnote",children:[xt.jsx("span",{children:"Trust me Bro."}),xt.jsx("img",{src:Uy,alt:"Nyan Cat",className:"nyan-cat"})]})]})]})}function hR(){return xt.jsxs("aside",{className:"right-panel",children:[xt.jsx("div",{className:"right-heading",children:xt.jsx("span",{children:"CONTEXT"})}),xt.jsxs("div",{className:"context-section",children:[xt.jsx("div",{className:"section-label",children:"QUICK ACCESS"}),["Recent files","Pinned resources","Connected accounts"].map(o=>xt.jsxs("button",{className:"context-link",children:[xt.jsx("span",{children:o}),xt.jsx("span",{children:"›"})]},o))]}),xt.jsxs("div",{className:"right-footer",children:[xt.jsx("div",{className:"footer-orb"}),xt.jsx("span",{children:"NEXUS INTELLIGENCE"}),xt.jsx("small",{children:"Ready when you are."})]})]})}const dR=["Hello NEXUS","Project development","Research and agriculture","Ideas for the future","Previous conversation","System architecture","Personal workspace"];function pR(o){const[e,a]=xa.useState("Hello NEXUS"),[s,u]=xa.useState(""),[f,d]=xa.useState([]);function h(m){m.preventDefault();const v=s.trim();v&&(d(p=>[...p,v]),u(""))}function _(){a("New conversation"),d([]),o(!1)}return{conversations:dR,activeChat:e,setActiveChat:a,message:s,setMessage:u,messages:f,setMessages:d,sendMessage:h,startNewConversation:_}}function mR(){const[o,e]=xa.useState(!1),{conversations:a,activeChat:s,setActiveChat:u,message:f,setMessage:d,messages:h,setMessages:_,sendMessage:m,startNewConversation:v}=pR(e),[p,x]=xa.useState(!0),[M,w]=xa.useState("Conversations");return xt.jsxs("main",{className:`nexus-shell ${p?"":"panels-collapsed"}`,children:[xt.jsx(Dy,{Icon:a_,conversations:a,activeChat:s,setActiveChat:u,setMessages:_,panelsOpen:p,setPanelsOpen:x,mobileNavOpen:o,setMobileNavOpen:e,activeSection:M,setActiveSection:w,startNewConversation:v}),xt.jsx(fR,{Icon:a_,messages:h,message:f,setMessage:d,sendMessage:m,mobileNavOpen:o,setMobileNavOpen:e}),p&&xt.jsx(hR,{})]})}wy.createRoot(document.getElementById("root")).render(xt.jsx(yy.StrictMode,{children:xt.jsx(mR,{})}));
