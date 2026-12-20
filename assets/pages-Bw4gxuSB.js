import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,v as _}from"./index-BCqmEIQe.js";var v=e(),y=class extends Error{code;file;row;column;constructor(e,t,n={}){super(t),this.name=`DataError`,this.code=e,n.file!==void 0&&(this.file=n.file),n.row!==void 0&&(this.row=n.row),n.column!==void 0&&(this.column=n.column)}toJSON(){let e={code:this.code,message:this.message};return this.file!==void 0&&(e.file=this.file),this.row!==void 0&&(e.row=this.row),this.column!==void 0&&(e.column=this.column),e}},b=class extends y{constructor(){super(`aborted`,`aborted`),this.name=`AbortError`}},x=class extends y{constructor(e){super(`memory`,e),this.name=`MemoryBudgetError`}},S=class extends y{constructor(e=`the worker stopped`){super(`worker-terminated`,e),this.name=`WorkerTerminatedError`}};function C(e){return e instanceof y?e.toJSON():e instanceof Error?{code:`worker-error`,message:e.message}:{code:`worker-error`,message:String(e)}}function w(e){return e.code===`aborted`?new b:e.code===`memory`?new x(e.message):e.code===`worker-terminated`?new S(e.message):new y(e.code,e.message,e)}var T={status:`opening`,revision:0,columns:[],rowCount:0,progress:0,files:[],issues:{items:[],counts:{},capped:!1},incomplete:!1,error:null,memory:{used:0,peak:0,limit:0},edits:{count:0,canUndo:!1,canRedo:!1},warnings:{}},E=class{constructor(e,t,n,r={}){this.factory=n,this.files=[...e],this.options=structuredClone(t),this.cancelGraceMs=r.cancelGraceMs??2e3,this.maxRestarts=r.maxRestarts??2,this.transport=this.spawn()}factory;capabilities={edit:!0,export:!0,aggregate:!0,live:!1};transport;snapshot=T;listeners=new Set;pending=new Map;cancelled=new Map;exportWaiters=new Map;nextId=1;restarts=0;raw=T;restoring=!1;disposed=!1;gaveUp=null;gate=Promise.resolve();log=[];logBytes=0;logLost=!1;cancelGraceMs;maxRestarts;files;options;spawn(){let e=this.factory();return e.onMessage(t=>{e===this.transport&&this.receive(t)}),e.onFailure(t=>{e===this.transport&&this.failed(t)}),e.post({t:`open`,files:this.files.map(e=>({blob:e,name:e.name})),options:this.options}),e}receive(e){switch(e.t){case`snapshot`:this.raw=e.snapshot,this.compose();break;case`result`:{let t=this.cancelled.get(e.id);if(t!==void 0){clearTimeout(t),this.cancelled.delete(e.id);break}let n=this.pending.get(e.id);this.pending.delete(e.id),n?.resolve(e.value);break}case`error`:{let t=this.cancelled.get(e.id);if(t!==void 0){clearTimeout(t),this.cancelled.delete(e.id);break}let n=this.exportWaiters.get(e.id);if(n){this.exportWaiters.delete(e.id),n.reject(w(e.error));break}let r=this.pending.get(e.id);this.pending.delete(e.id),r?.reject(w(e.error));break}case`chunk`:{let t=this.exportWaiters.get(e.id);this.exportWaiters.delete(e.id),t?.resolve(e.bytes);break}}}emit(){for(let e of[...this.listeners])e()}compose(){let e=this.raw;this.snapshot={...e,status:this.restoring&&e.status===`ready`?`opening`:e.status,restarts:this.restarts},this.emit()}failed(e){if(this.disposed)return;let t=new S(e.message);this.transport.terminate();for(let e of this.cancelled.values())clearTimeout(e);this.cancelled.clear();for(let e of this.pending.values())e.reject(t);this.pending.clear();for(let e of this.exportWaiters.values())e.reject(t);this.exportWaiters.clear(),this.restarts>=this.maxRestarts?(this.gaveUp=new S(`the worker stopped ${this.restarts+1} times; ${e.message}`),this.snapshot={...this.snapshot,status:`error`,error:C(this.gaveUp),restarts:this.restarts},this.emit()):(this.restarts++,this.raw=T,this.restoring=!0,this.compose(),this.transport=this.spawn(),this.gate=this.restore())}async restore(){try{if(await new Promise((e,t)=>{let n=()=>{if(this.raw.status===`ready`)e();else if(this.raw.status===`error`)t(w(this.raw.error));else return!1;return this.listeners.delete(n),!0};n()||this.listeners.add(n)}),this.logLost)throw new S(`the worker stopped and the edits were too many to bring back`);for(let e of this.log)e.kind===`apply`?await this.send(`edit.apply`,[e.patches,{}]):e.kind===`undo`?await this.send(`edit.undo`,[]):e.kind===`redo`?await this.send(`edit.redo`,[]):await this.send(`setColumnType`,[e.column,e.spec]);this.restoring=!1}catch(e){if(this.disposed)return;this.restoring=!1,this.snapshot={...this.raw,status:`error`,error:C(e),restarts:this.restarts},this.emit();return}this.compose()}send(e,t,n){if(this.disposed)return Promise.reject(new y(`disposed`,`this data source has been disposed`));if(this.gaveUp)return Promise.reject(this.gaveUp);if(n?.aborted)return Promise.reject(new b);let r=this.nextId++;return new Promise((i,a)=>{let o,s=()=>o&&n?.removeEventListener(`abort`,o);this.pending.set(r,{resolve:e=>(s(),i(e)),reject:e=>(s(),a(e))}),n&&(o=()=>{this.pending.delete(r)&&(this.cancelled.set(r,setTimeout(()=>{this.cancelled.delete(r),this.failed(Error(`the worker did not stop ${e} within ${this.cancelGraceMs} ms`))},this.cancelGraceMs)),this.transport.post({t:`cancel`,id:r}),a(new b))},n.addEventListener(`abort`,o,{once:!0})),this.transport.post({t:`call`,id:r,method:e,args:t})})}async request(e,t,n){for(let e=this.gate;await e,e!==this.gate;e=this.gate);return await this.send(e,t,n)}remember(e){if(this.logLost)return;let t=e.kind===`apply`?e.patches.reduce((e,t)=>e+(t.value.length+t.column.length)*2+64,0):128;this.logBytes+=t,this.logBytes>(this.options.historyBytes??33554432)?(this.logLost=!0,this.log.length=0):this.log.push(e)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getSnapshot(){return this.snapshot}getRows(e,t,n={}){return this.request(`getRows`,[e,t],n.signal)}stats(e,t,n={}){let{signal:r,...i}=n;return this.request(`stats`,[e,t,i],r)}aggregate(e,t,n={}){return this.request(`aggregate`,[e,t],n.signal)}chart(e,t,n={}){return this.request(`chart`,[e,t],n.signal)}edit={apply:async(e,t={})=>{let n=e.map(e=>({...e})),r=await this.request(`edit.apply`,[n,t]);return this.remember({kind:`apply`,patches:n}),r},undo:async()=>{let e=await this.request(`edit.undo`,[]);return e.applied>0&&this.remember({kind:`undo`}),e},redo:async()=>{let e=await this.request(`edit.redo`,[]);return e.applied>0&&this.remember({kind:`redo`}),e}};async setColumnType(e,t){let n=typeof t==`string`?t:structuredClone(t);await this.request(`setColumnType`,[e,n]),this.remember({kind:`type`,column:e,spec:n})}export(e,t={}){let{signal:n,...r}=t,i=this.nextId++,a=!1,o=null,s=()=>{this.exportWaiters.delete(i);let e=this.pending.get(i);this.pending.delete(i),e?.reject(new b),!this.disposed&&o===this.transport&&this.transport.post({t:`export.cancel`,id:i})};return new ReadableStream({start:async t=>{n?.aborted?t.error(new b):(n?.addEventListener(`abort`,()=>{s(),t.error(new b)},{once:!0}),await this.gate,n?.aborted||(o=this.transport,await new Promise((t,n)=>{this.pending.set(i,{resolve:()=>t(),reject:n}),this.transport.post({t:`export.start`,id:i,query:e,options:r})}).then(()=>void(a=!0),e=>t.error(e))))},pull:async e=>{if(a)try{if(o!==this.transport)throw new S(`the worker that was writing this export has been replaced`);let t=await new Promise((e,t)=>{this.exportWaiters.set(i,{resolve:e,reject:t}),this.transport.post({t:`export.pull`,id:i})});t===null?e.close():e.enqueue(t)}catch(t){e.error(t)}},cancel:()=>s()})}dispose(){if(this.disposed)return;this.disposed=!0;let e=new y(`disposed`,`this data source has been disposed`);for(let t of this.pending.values())t.reject(e);this.pending.clear();for(let t of this.exportWaiters.values())t.reject(e);this.exportWaiters.clear();for(let e of this.cancelled.values())clearTimeout(e);this.cancelled.clear(),this.transport.post({t:`dispose`}),this.transport.terminate(),this.listeners.clear()}};function D(){let e=new Worker(new URL(`/hooklink-demo/assets/worker-CZunDfbL.js`,``+import.meta.url),{type:`module`});return{post:(t,n=[])=>e.postMessage(t,n),onMessage:t=>e.addEventListener(`message`,e=>t(e.data)),onFailure:t=>{e.addEventListener(`error`,e=>t(Error(e.message||`the worker failed`))),e.addEventListener(`messageerror`,()=>t(Error(`the worker sent a message that could not be read`)))},terminate:()=>e.terminate()}}function O(e,t={}){if(typeof Worker>`u`)throw new y(`unsupported`,`Web Workers are not available here. In Node or a test, import createInlineSource from "@koiwu/react-hooklink-data/engine".`);let{cancelGraceMs:n,maxRestarts:r,...i}=t;return new E(e,i,D,{cancelGraceMs:n,maxRestarts:r})}var k=_({MAX_SUMMARY_COLUMNS:()=>100,useChartData:()=>ie,useChartDataSet:()=>oe,useDataGroups:()=>se,useDataHistory:()=>ge,useDataSource:()=>N,useDataSummaries:()=>ae,useDataSummary:()=>re,useDataView:()=>ne,useDataViewState:()=>xe,useSavedView:()=>he}),A={status:`opening`,revision:0,columns:[],rowCount:0,progress:0,files:[],issues:{items:[],counts:{},capped:!1},incomplete:!1,error:null,memory:{used:0,peak:0,limit:0},edits:{count:0,canUndo:!1,canRedo:!1},warnings:{}},j=(e,t)=>e===t||!!e&&!!t&&e.length===t.length&&e.every((e,n)=>e===t[n]),M=()=>()=>{};function N(e,t={}){let{create:n,...r}=t,i=JSON.stringify(r),[a,o]=(0,v.useState)(e);j(a,e)||o(e);let[s,c]=(0,v.useState)(null),[l,u]=(0,v.useState)(!1),d=!a||a.length===0;d&&s!==null&&c(null),d&&l&&u(!1);let f=(0,v.useRef)(null),p=(0,v.useRef)(n);(0,v.useEffect)(()=>{p.current=n}),(0,v.useEffect)(()=>{if(!a||a.length===0){let e=f.current;f.current=null,e?.dispose();return}let e=(p.current??O)(a,JSON.parse(i)),t=!1,n,r=()=>{if(n?.(),n=void 0,t)return;let r=f.current;f.current=e,c(e),u(!1),r&&r!==e&&r.dispose()};if(!f.current)r();else{u(!0);let t=()=>{e.getSnapshot().status!==`opening`&&r()};n=e.subscribe(t),t()}return()=>{t=!0,n?.(),f.current!==e&&e.dispose()}},[a,i]),(0,v.useEffect)(()=>()=>{let e=f.current;f.current=null,e?.dispose()},[]);let m=(0,v.useCallback)(e=>s?s.subscribe(e):M(),[s]);return{source:s,snapshot:(0,v.useSyncExternalStore)(m,()=>s?s.getSnapshot():A,()=>A),switching:l}}function P(e,t,n,r=0){let[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(null),c=(0,v.useRef)(n);(0,v.useEffect)(()=>{c.current=n}),(0,v.useEffect)(()=>{if(!e)return;let n=new AbortController;return c.current(n.signal).then(e=>{n.signal.aborted||(a({key:t,scope:r,value:e}),s(null))},e=>{n.signal.aborted||e?.code===`aborted`||s({key:t,error:e instanceof Error?e:Error(String(e))})}),()=>n.abort()},[e,t,r]);let l=i!==null&&i.scope===r?i:null,u=o?.key===t;return{value:l?.value??null,loading:e&&l?.key!==t&&!u,stale:l!==null&&l.key!==t,error:u?o.error:null}}var F=(e,t)=>e!==null&&t.status!==`error`,I=new WeakMap,ee=0,L=e=>{if(!e)return 0;let t=I.get(e);return t===void 0&&I.set(e,t=++ee),t},te=e=>e.error?w(e.error):null;function ne(e,t,n){let{source:r,snapshot:i}=e,a=P(F(r,i),JSON.stringify([L(r),i.status,i.revision,t,n]),e=>r.getRows(t,n,{signal:e}),L(r)),o=a.value;return{result:o,rows:o?.rows??[],total:o?.total??0,columns:o?.columns??[],partial:o?.partial??!1,loading:a.loading,stale:a.stale,error:a.error??te(i)}}function re(e,t,n={},r={}){let{source:i,snapshot:a}=e,o=P(F(i,a)&&a.status===`ready`&&t!==null&&!!i?.stats,JSON.stringify([L(i),a.revision,t,n,r]),e=>i.stats(t,n,{...r,signal:e}),L(i));return{stats:o.value,loading:o.loading,stale:o.stale,error:o.error}}function ie(e,t,n={}){let{source:r,snapshot:i}=e,a=P(F(r,i)&&i.status===`ready`&&t!==null&&!!r?.chart,JSON.stringify([L(r),i.revision,t,n]),e=>r.chart(t,n,{signal:e}),L(r));return{chart:a.value,loading:a.loading,stale:a.stale,error:a.error}}function ae(e,t,n={},r={}){let{source:i,snapshot:a}=e,o=t??a.columns.slice(0,100).map(e=>e.key),s=P(F(i,a)&&a.status===`ready`&&o.length>0&&!!i?.stats,JSON.stringify([L(i),a.revision,o,n,r]),async e=>{let t=await Promise.all(o.map(t=>i.stats(t,n,{...r,signal:e})));return Object.fromEntries(o.map((e,n)=>[e,t[n]]))},L(i));return{stats:s.value,loading:s.loading,stale:s.stale,error:s.error}}function oe(e,t,n={}){let{source:r,snapshot:i}=e,a=t.slice(0,12),o=P(F(r,i)&&i.status===`ready`&&a.length>0&&!!r?.chart,JSON.stringify([L(r),i.revision,a,n]),e=>Promise.all(a.map(t=>r.chart(t,n,{signal:e}))),L(r));return{charts:o.value,loading:o.loading,stale:o.stale,error:o.error}}function se(e,t,n={}){let{source:r,snapshot:i}=e,a=P(F(r,i)&&i.status===`ready`&&t!==null&&!!r?.aggregate,JSON.stringify([L(r),i.revision,t,n]),e=>r.aggregate(t,n,{signal:e}),L(r));return{groups:a.value?.groups??null,truncated:a.value?.truncated??!1,loading:a.loading,stale:a.stale,error:a.error}}var ce=new Set([`asc`,`desc`]),le=new Set([`locale`,`natural`,`code`]),ue=new Set([`equals`,`eq`,`ne`,`gt`,`gte`,`lt`,`lte`,`between`,`contains`,`startsWith`,`endsWith`,`in`,`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),de=new Set([`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),fe=()=>{try{return typeof localStorage>`u`?null:localStorage}catch{return null}},pe=e=>typeof e==`string`;function me(e,t){if(!e)return null;let n;try{n=JSON.parse(e)}catch{return null}if(!n||typeof n!=`object`)return null;let r=n;if(r.version!==1)return null;let i=[];if(Array.isArray(r.sort))for(let e of r.sort.slice(0,20)){let t=e;t&&pe(t.column)&&i.push({column:t.column,...pe(t.direction)&&ce.has(t.direction)?{direction:t.direction}:{},...pe(t.collation)&&le.has(t.collation)?{collation:t.collation}:{}})}let a=[];if(Array.isArray(r.filters))for(let e of r.filters.slice(0,50)){let n=e;if(!n||!pe(n.column)||!t.has(n.column)||!pe(n.op)||!ue.has(n.op))continue;let r=n.op,i=Array.isArray(n.values)&&n.values.every(pe)?n.values.slice(0,1e3):null;(r===`in`?i===null:!de.has(r)&&!pe(n.value))||(r!==`between`||pe(n.value2))&&a.push({column:n.column,op:n.op,...pe(n.value)?{value:n.value}:{},...pe(n.value2)?{value2:n.value2}:{},...i?{values:i}:{},...n.caseSensitive===!0?{caseSensitive:!0}:{},...n.not===!0?{not:!0}:{}})}let o=Number(r.pageSize);return{version:1,sort:i,filters:a,pageSize:Number.isFinite(o)&&o>=1&&o<=1e4?Math.floor(o):0,search:pe(r.search)?r.search.slice(0,1e3):``,...`extra`in r?{extra:r.extra}:{}}}function he(e,t){let{key:n,filterColumns:r=[],search:i=!1,autoSave:a=!1}=t,o=t.storage===void 0?fe():t.storage,[s,c]=(0,v.useState)(!1),l=(0,v.useRef)({state:e,options:t,storage:o});(0,v.useEffect)(()=>{l.current={state:e,options:t,storage:o}});let u=r.join(`\0`),d=(0,v.useCallback)(()=>{let{state:e,options:t}=l.current,n=new Set(t.filterColumns??[]);return{version:1,sort:e.sort,pageSize:e.pageSize,search:t.search?e.search:``,filters:e.filters.filter(e=>n.has(e.column)),...t.extra===void 0?{}:{extra:t.extra}}},[]),f=(0,v.useCallback)(()=>{let{storage:e}=l.current;if(e)try{e.setItem(n,JSON.stringify(d())),c(!0)}catch{}},[d,n]),p=(0,v.useCallback)(()=>{let{state:e,options:t,storage:r}=l.current;if(!r)return!1;let i;try{i=me(r.getItem(n),new Set(t.filterColumns??[]))}catch{return!1}return i?(e.setSort(i.sort),i.pageSize>0&&e.setPageSize(i.pageSize),e.setFilters(i.filters),t.search&&e.setSearch(i.search),`extra`in i&&t.onRestoreExtra?.(i.extra),c(!0),!0):!1},[n]),m=(0,v.useCallback)(()=>{try{l.current.storage?.removeItem(n)}catch{}c(!1)},[n]);(0,v.useEffect)(()=>{try{c(o?.getItem(n)!=null)}catch{c(!1)}},[n,o]);let h=JSON.stringify([e.sort,e.pageSize,i?e.search:``,e.filters,t.extra,u]),g=(0,v.useRef)(h);return(0,v.useEffect)(()=>{if(a===!1||g.current===h)return;g.current=h;let e=setTimeout(f,a);return()=>clearTimeout(e)},[h,a,f]),{saved:s,save:f,restore:p,clear:m}}function ge(e){let{source:t,snapshot:n}=e,[r,i]=(0,v.useState)(0),a=(0,v.useCallback)(async e=>{if(!t?.edit)throw new y(`unsupported`,`this data source cannot be edited`);i(e=>e+1);try{return await e(t.edit)}finally{i(e=>e-1)}},[t]),o=(0,v.useCallback)((e,t)=>a(n=>n.apply(e,t)),[a]),s=(0,v.useCallback)(()=>a(e=>e.undo()),[a]),c=(0,v.useCallback)(()=>a(e=>e.redo()),[a]);return{count:n.edits.count,canUndo:n.edits.canUndo,canRedo:n.edits.canRedo,busy:r>0,apply:o,undo:s,redo:c}}var _e=new Set,ve=(e,t)=>({...e,...t,page:0,all:!1,ids:_e});function ye(e,t){switch(t.t){case`page`:return{...e,page:Math.max(0,Math.floor(t.page)||0)};case`size`:return{...e,pageSize:Math.max(1,Math.floor(t.size)||1),page:0};case`sort`:return{...e,sort:t.sort,page:0};case`toggleSort`:{let n=e.sort.find(e=>e.column===t.column),r=n?n.direction===`desc`?null:{...n,direction:`desc`}:{column:t.column,direction:`asc`},i=t.additive?e.sort.filter(e=>e.column!==t.column):[],a=t.additive&&n&&r?e.sort.map(e=>e.column===t.column?r:e):r?[...i,r]:i;return{...e,sort:a,page:0}}case`filters`:return ve(e,{filters:t.filters});case`columnFilter`:{let n=e.filters.filter(e=>e.column!==t.column);return ve(e,{filters:t.filter?[...n,{...t.filter,column:t.column}]:n})}case`search`:return ve(e,{search:t.search});case`reset`:return t.to;case`toggle`:{let n=new Set(e.ids);return n.delete(t.id)||n.add(t.id),{...e,ids:n}}case`set`:{let n=new Set(e.ids),r=e.all?!t.selected:t.selected;for(let e of t.ids)r?n.add(e):n.delete(e);return{...e,ids:n}}case`all`:return{...e,all:!0,ids:_e};case`clear`:return{...e,all:!1,ids:_e}}}var be=e=>({page:0,pageSize:Math.max(1,e.pageSize??50),sort:e.sort??[],filters:e.filters??[],search:e.search??``,all:!1,ids:_e});function xe(e={}){let[t,n]=(0,v.useReducer)(ye,e,be),{page:r,pageSize:i,sort:a,filters:o,search:s,all:c,ids:l}=t,u=(0,v.useMemo)(()=>{let e={};return a.length&&(e.sort=a),o.length&&(e.filters=o),s&&(e.search=s),e},[a,o,s]),d=(0,v.useMemo)(()=>({all:c,ids:l,isSelected:e=>c?!l.has(e):l.has(e),count:e=>c?Math.max(0,e-l.size):l.size}),[c,l]),f=(0,v.useMemo)(()=>be(e),[e.pageSize,e.sort,e.filters,e.search]);return{query:u,page:r,pageSize:i,offset:r*i,pageCount:(0,v.useCallback)(e=>Math.max(1,Math.ceil(e/i)),[i]),setPage:(0,v.useCallback)(e=>n({t:`page`,page:e}),[]),setPageSize:(0,v.useCallback)(e=>n({t:`size`,size:e}),[]),sort:a,setSort:(0,v.useCallback)(e=>n({t:`sort`,sort:e}),[]),toggleSort:(0,v.useCallback)((e,t={})=>n({t:`toggleSort`,column:e,additive:!!t.additive}),[]),filters:o,setFilters:(0,v.useCallback)(e=>n({t:`filters`,filters:e}),[]),setColumnFilter:(0,v.useCallback)((e,t)=>n({t:`columnFilter`,column:e,filter:t}),[]),search:s,setSearch:(0,v.useCallback)(e=>n({t:`search`,search:e}),[]),reset:(0,v.useCallback)(()=>n({t:`reset`,to:f}),[f]),selection:d,toggleSelected:(0,v.useCallback)(e=>n({t:`toggle`,id:e}),[]),setSelected:(0,v.useCallback)((e,t)=>n({t:`set`,ids:e,selected:t}),[]),selectAll:(0,v.useCallback)(()=>n({t:`all`}),[]),clearSelection:(0,v.useCallback)(()=>n({t:`clear`}),[])}}var R=s(),z=(...e)=>e.filter(Boolean).join(` `)||void 0;function Se({form:e,name:t,options:n,render:r}){let i=g(e,t,n);return(0,R.jsx)(R.Fragment,{children:r(i)})}function B(e,t,n){if(!e.form)return n(void 0);if(typeof e.name!=`string`)throw TypeError("A component bound to a form needs the `name` of a field.");return(0,R.jsx)(Se,{form:e.form,name:e.name,options:t,render:n})}function V(...e){return(...t)=>{for(let n of e)n?.(...t)}}function H(...e){return t=>{for(let n of e)typeof n==`function`?n(t):n&&(n.current=t)}}function Ce({label:e,value:t,max:n=100,formatValue:r,showValue:i=!0,className:a,classNames:o,...s}){let c=(0,v.useId)(),l=typeof t==`number`&&Number.isFinite(t),u=l?Math.min(n,Math.max(0,t)):void 0,d=u===void 0?void 0:r?r(u,n):`${Math.round(u/n*100)}%`;return(0,R.jsxs)(`div`,{...s,"data-hl":`progress`,"data-indeterminate":l?void 0:``,className:z(a,o?.root),children:[(0,R.jsxs)(`div`,{"data-hl-part":`header`,className:o?.header,children:[(0,R.jsx)(`label`,{htmlFor:c,"data-hl-part":`label`,className:o?.label,children:e}),i&&d!==void 0&&(0,R.jsx)(`span`,{"data-hl-part":`value`,"aria-hidden":`true`,className:o?.value,children:d})]}),(0,R.jsx)(`progress`,{id:c,"data-hl-part":`bar`,className:o?.bar,value:u,max:n,"aria-valuetext":r?d:void 0,children:d})]})}function we({shape:e=`text`,lines:t=3,label:n,className:r,classNames:i,...a}){let o=e===`text`?Math.max(1,Math.floor(t)):1,s=Array.from({length:o},(e,t)=>(0,R.jsx)(`span`,{"data-hl-part":`block`,className:i?.block},t)),c=n!==void 0;return(0,R.jsxs)(`div`,{...a,"data-hl":`skeleton`,"data-shape":e,role:c?`status`:void 0,"aria-hidden":!c||void 0,className:z(r,i?.root),children:[c&&(0,R.jsx)(`span`,{"data-hl-part":`label`,className:i?.label,children:n}),(0,R.jsx)(`span`,{"aria-hidden":`true`,"data-hl-part":`blocks`,children:s})]})}function Te(e,t,n=1,r=1){let i=new Set,a=(e,n)=>{for(let r=Math.max(1,e);r<=Math.min(t,n);r++)i.add(r)};a(1,r),a(t-r+1,t),a(e-n,e+n);let o=[...i].sort((e,t)=>e-t),s=[];return o.forEach((e,t)=>{let n=o[t-1];n!==void 0&&e-n===2?s.push(n+1):n!==void 0&&e-n>2&&s.push(`gap`),s.push(e)}),s}function Ee({page:e,pageCount:t,onPageChange:n,href:r,siblings:i=1,boundaries:a=1,label:o=`Pagination`,previousLabel:s=`Previous`,nextLabel:c=`Next`,pageLabel:l=e=>`Page ${e}`,className:u,classNames:d}){if(t<2)return null;let f=Math.min(t,Math.max(1,Math.floor(e))),p=(e,t,i,a,o=!1,s=!1)=>{let c={"data-hl-part":`link`,"data-kind":t,"aria-current":s?`page`:void 0,"aria-label":a,"aria-disabled":o?!0:void 0,className:z(d?.link,t!==`link`&&d?.[t])},l=t=>{if(o)return t.preventDefault();n&&(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),n(e)))};return r?(0,R.jsx)(`a`,{...c,href:o?void 0:r(e),onClick:l,children:i}):(0,R.jsx)(`button`,{...c,type:`button`,onClick:l,children:i})};return(0,R.jsx)(`nav`,{"aria-label":o,"data-hl":`pagination`,className:z(u,d?.root),children:(0,R.jsxs)(`ul`,{"data-hl-part":`list`,className:d?.list,children:[(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(f-1,`previous`,(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`‹`}),` `,s]}),void 0,f===1)}),Te(f,t,i,a).map((e,t)=>e===`gap`?(0,R.jsx)(`li`,{"data-hl-part":`item`,"aria-hidden":`true`,className:d?.item,children:(0,R.jsx)(`span`,{"data-hl-part":`gap`,className:d?.gap,children:`…`})},`gap-${t}`):(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(e,`link`,e,l(e),!1,e===f)},e)),(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(f+1,`next`,(0,R.jsxs)(R.Fragment,{children:[c,` `,(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`›`})]}),void 0,f===t)})]})})}function De({steps:e,current:t,onStepChange:n,label:r=`Progress`,completedLabel:i=`completed`,orientation:a=`horizontal`,className:o,classNames:s}){return(0,R.jsx)(`nav`,{"aria-label":r,"data-hl":`steps`,"data-orientation":a,className:z(o,s?.root),children:(0,R.jsx)(`ol`,{"data-hl-part":`list`,className:s?.list,children:e.map((e,r)=>{let a=r<t?`complete`:r===t?`current`:`upcoming`,o=(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{"data-hl-part":`marker`,"aria-hidden":`true`,className:s?.marker,children:a===`complete`?`✓`:r+1}),(0,R.jsxs)(`span`,{"data-hl-part":`text`,className:s?.text,children:[(0,R.jsx)(`span`,{"data-hl-part":`label`,className:s?.label,children:e.label}),e.description&&(0,R.jsx)(`span`,{"data-hl-part":`description`,className:s?.description,children:e.description}),a===`complete`&&(0,R.jsx)(`span`,{"data-hl-part":`status`,className:s?.status,children:` (${i})`})]})]});return(0,R.jsx)(`li`,{"data-hl-part":`item`,"data-state":a,className:s?.item,children:a===`complete`&&n?(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,className:s?.step,onClick:()=>n(r),children:o}):(0,R.jsx)(`span`,{"data-hl-part":`step`,"aria-current":a===`current`?`step`:void 0,className:s?.step,children:o})},r)})})})}var Oe=_({Checkbox:()=>je,CheckboxGroup:()=>Re,Combobox:()=>ut,CurrencyField:()=>et,DateField:()=>He,ErrorSummary:()=>ke,Field:()=>W,FileDrop:()=>_t,NumberField:()=>Ze,Pagination:()=>Ee,PasswordField:()=>Ue,ProgressBar:()=>Ce,RadioGroup:()=>Fe,STATE_SWITCH_MAX:()=>7,SearchField:()=>rt,Select:()=>ze,Skeleton:()=>we,Slider:()=>at,StateSwitch:()=>K,Steps:()=>De,SubmitButton:()=>U,Switch:()=>G,TextArea:()=>We,TextField:()=>q,Tooltip:()=>ot,cx:()=>z,formatSize:()=>dt,matchesAccept:()=>ft,normalizeDecimal:()=>Ye,pageItems:()=>Te});function U({form:e,onClick:t,className:n,children:r,...a}){let{submitting:o}=i(e);return(0,R.jsx)(`button`,{"data-hl":`submit-button`,type:`submit`,...a,className:z(n),"aria-busy":o?!0:void 0,"aria-disabled":o?!0:void 0,"data-busy":o?``:void 0,onClick:V(e=>{o&&e.preventDefault()},t),children:r})}function ke({form:e,title:t=`There is a problem`,labels:n,headingLevel:r=2,className:a,classNames:o}){let{errors:s,formError:c}=i(e),l=(0,v.useId)(),u=Object.entries(s);if(u.length===0&&!c)return null;let d=`h${r}`;return(0,R.jsxs)(`section`,{"data-hl":`error-summary`,"aria-labelledby":l,className:z(a,o?.root),children:[(0,R.jsx)(d,{id:l,"data-hl-part":`title`,className:o?.title,children:t}),c&&(0,R.jsx)(`p`,{"data-hl-part":`formError`,className:o?.formError,children:c}),u.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`list`,className:o?.list,children:u.map(([t,r])=>(0,R.jsx)(`li`,{"data-hl-part":`item`,className:o?.item,children:(0,R.jsx)(`a`,{"data-hl-part":`link`,className:o?.link,href:`#${e.fieldId(t)}`,onClick:n=>{n.preventDefault(),e.focus(t)},children:n?.[t]?`${n[t]}: ${r}`:r})},t))})]})}function W({label:e,hint:t,error:n,required:r,disabled:i,readOnly:a,id:o,errorId:s,labelId:c,kind:l=`control`,inline:u,className:d,classNames:f,children:p}){let m=(0,v.useId)(),h=o??`${m}-control`,g=c??`${m}-label`,_=`${m}-hint`,y=s??`${m}-error`,b=n!=null&&n!==!1&&n!==``,x=z(t?_:void 0,b?y:void 0),S={id:h};x&&(S[`aria-describedby`]=x),b&&(S[`aria-invalid`]=!0),r&&(S.required=!0),i&&(S.disabled=!0),a&&(S.readOnly=!0);let C=r?(0,R.jsx)(`span`,{"data-hl-part":`required`,className:f?.required,"aria-hidden":`true`,children:` *`}):null,w=(0,R.jsx)(`p`,{id:y,"data-hl-part":`error`,className:f?.error,"aria-live":`polite`,children:b?n:null}),T=t?(0,R.jsx)(`p`,{id:_,"data-hl-part":`hint`,className:f?.hint,children:t}):null,E={"data-hl":`field`,"data-hl-kind":l,"data-hl-layout":u?`inline`:void 0,"data-invalid":b?``:void 0,"data-disabled":i?``:void 0,"data-required":r?``:void 0,"data-readonly":a?``:void 0,className:z(d,f?.root)};if(l===`group`)return(0,R.jsxs)(`fieldset`,{...E,"aria-describedby":x,disabled:i,children:[(0,R.jsxs)(`legend`,{"data-hl-part":`label`,className:f?.label,children:[e,C]}),(0,R.jsx)(`div`,{"data-hl-part":`control`,className:f?.control,children:p(S)}),T,w]});if(l===`radiogroup`)return(0,R.jsxs)(`div`,{...E,children:[(0,R.jsxs)(`span`,{id:g,"data-hl-part":`label`,className:f?.label,children:[e,C]}),(0,R.jsx)(`div`,{role:`radiogroup`,"data-hl-part":`control`,className:f?.control,"aria-labelledby":g,"aria-describedby":x,"aria-invalid":b?!0:void 0,"aria-required":r?!0:void 0,children:p(S)}),T,w]});let D=(0,R.jsxs)(`label`,{id:c,"data-hl-part":`label`,className:f?.label,htmlFor:h,children:[e,C]}),O=(0,R.jsx)(`div`,{"data-hl-part":`control`,className:f?.control,children:p(S)});return(0,R.jsxs)(`div`,{...E,children:[u?(0,R.jsxs)(R.Fragment,{children:[O,D]}):(0,R.jsxs)(R.Fragment,{children:[D,O]}),T,w]})}function Ae({props:e,role:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,indeterminate:l,...u}=e,d=c;return B({form:n,name:r},{type:`checkbox`},e=>(0,R.jsx)(W,{label:i,hint:a,error:e?e.error:o,id:e?.props.id??u.id,errorId:e?.errorProps.id,required:u.required,disabled:u.disabled,readOnly:u.readOnly,inline:!0,className:s,classNames:c,children:n=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,type:`checkbox`,role:t,...u,...e?.props,name:e?e.props.name:r,onChange:V(e?.props.onChange,u.onChange),onBlur:V(e?.props.onBlur,u.onBlur),ref:H(e?.props.ref,e=>{e&&(e.indeterminate=l===!0)}),...n,className:d?.input}),t===`switch`&&(0,R.jsx)(`span`,{"data-hl-part":`track`,className:d?.track,"aria-hidden":`true`,children:(0,R.jsx)(`span`,{"data-hl-part":`thumb`,className:d?.thumb})})]})}))}function je(e){return(0,R.jsx)(Ae,{props:e})}function G(e){return(0,R.jsx)(Ae,{props:e,role:`switch`})}function Me(e,t){let[n,r]=(0,v.useState)(t.defaultValue);return[e?typeof e.value==`string`?e.value:void 0:t.value??n,n=>{e?e.setValue(n):t.value===void 0&&r(n),t.onValueChange?.(n)}]}function Ne({options:e,name:t,value:n,onSelect:r,onBlur:i,disabled:a,required:o,firstRef:s,classNames:c}){return(0,R.jsx)(R.Fragment,{children:e.map((e,l)=>(0,R.jsxs)(`label`,{"data-hl-part":`option`,className:c?.option,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,className:c?.input,type:`radio`,name:t,value:e.value,checked:n===e.value,required:o,disabled:a||e.disabled,ref:l===0?s:void 0,onChange:()=>r(e.value),onBlur:i}),(0,R.jsx)(`span`,{"data-hl-part":`text`,className:c?.text,children:e.label})]},e.value))})}function Pe({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,required:c,disabled:l,readOnly:u,id:d}=e,f=(0,v.useId)(),[p,m]=Me(t,e);return(0,R.jsx)(W,{kind:`radiogroup`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??d,errorId:t?.errorProps.id,required:c,disabled:l,readOnly:u,className:a,classNames:o,children:()=>(0,R.jsx)(Ne,{options:s,name:t?t.props.name:e.name??f,value:p,onSelect:m,onBlur:t?t.blur:e.onBlur,disabled:l,required:c,firstRef:t?.props.ref,classNames:o})})}function Fe(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Pe,{props:e,field:t}))}function Ie({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,required:c,disabled:l,readOnly:u,id:d}=e,f=(0,v.useId)(),[p,m]=Me(t,e),h=s.findIndex(e=>e.value===p);return(0,R.jsx)(W,{kind:`radiogroup`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??d,errorId:t?.errorProps.id,required:c,disabled:l,readOnly:u,className:a,classNames:o,children:()=>(0,R.jsxs)(`span`,{"data-hl":`state-switch`,"data-count":s.length,"data-index":h>=0?h:void 0,className:o?.track,children:[(0,R.jsx)(`span`,{"data-hl-part":`thumb`,className:o?.thumb,"aria-hidden":`true`}),(0,R.jsx)(Ne,{options:s,name:t?t.props.name:e.name??f,value:p,onSelect:m,onBlur:t?t.blur:e.onBlur,disabled:l,required:c,firstRef:t?.props.ref,classNames:o})]})})}function K(e){let t=e.options.length;if(t<2||t>7)throw RangeError(`StateSwitch shows 2 to 7 states, and got ${t}. For more, use a Select or a RadioGroup.`);return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Ie,{props:e,field:t}))}function Le({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,disabled:c,readOnly:l,id:u}=e,[d,f]=(0,v.useState)(e.defaultValue??[]),p=t?Array.isArray(t.value)?t.value:[]:e.value??d,m=(n,r)=>{let i=r?[...p,n]:p.filter(e=>e!==n);t?t.setValue(i):e.value===void 0&&f(i),e.onValueChange?.(i)};return(0,R.jsx)(W,{kind:`group`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??u,errorId:t?.errorProps.id,disabled:c,readOnly:l,className:a,classNames:o,children:()=>s.map((n,r)=>(0,R.jsxs)(`label`,{"data-hl-part":`option`,className:o?.option,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,className:o?.input,type:`checkbox`,name:t?t.props.name:e.name,value:n.value,checked:p.includes(n.value),disabled:c||n.disabled,ref:r===0?t?.props.ref:void 0,onChange:e=>m(n.value,e.target.checked),onBlur:t?t.blur:e.onBlur}),(0,R.jsx)(`span`,{"data-hl-part":`text`,className:o?.text,children:n.label})]},n.value))})}function Re(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Le,{props:e,field:t}))}function ze(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,options:c,placeholder:l,...u}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(W,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??u.id,errorId:e?.errorProps.id,required:u.required,disabled:u.disabled,className:o,classNames:s,children:t=>(0,R.jsxs)(`select`,{"data-hl-part":`select`,...u,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,u.onChange),onBlur:V(e?.props.onBlur,u.onBlur),ref:e?.props.ref,...t,className:s?.select,children:[l!==void 0&&(0,R.jsx)(`option`,{value:``,children:l}),c.map(e=>(0,R.jsx)(`option`,{value:e.value,disabled:e.disabled,"data-hl-part":`option`,className:s?.option,children:typeof e.label==`string`?e.label:e.value},e.value))]})}))}function Be(e,t,n){return{...t,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,t.onChange),onBlur:V(e?.props.onBlur,t.onBlur),ref:e?e.props.ref:void 0}}function Ve(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,type:c,...l}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(W,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??l.id,errorId:e?.errorProps.id,required:l.required,disabled:l.disabled,readOnly:l.readOnly,className:o,classNames:s,children:t=>(0,R.jsx)(`input`,{"data-hl-part":`input`,type:c,...Be(e,l,n),...t,className:s?.input})}))}function q({type:e=`text`,...t}){return(0,R.jsx)(Ve,{...t,type:e})}function He({type:e=`date`,...t}){return(0,R.jsx)(Ve,{...t,type:e})}function Ue({showLabel:e=`Show password`,classNames:t,...n}){let[r,i]=(0,v.useState)(!1),{form:a,name:o,label:s,hint:c,error:l,className:u,...d}=n;return B({form:a,name:o},void 0,n=>(0,R.jsx)(W,{label:s,hint:c,error:n?n.error:l,id:n?.props.id??d.id,errorId:n?.errorProps.id,required:d.required,disabled:d.disabled,readOnly:d.readOnly,className:u,classNames:t,children:a=>(0,R.jsxs)(`span`,{"data-hl-part":`password`,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,type:r?`text`:`password`,autoComplete:`current-password`,...Be(n,d,o),...a,className:t?.input}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`toggle`,"aria-pressed":r,disabled:d.disabled,onClick:()=>i(!r),children:e})]})}))}function We(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,...c}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(W,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??c.id,errorId:e?.errorProps.id,required:c.required,disabled:c.disabled,readOnly:c.readOnly,className:o,classNames:s,children:t=>(0,R.jsx)(`textarea`,{"data-hl-part":`textarea`,...c,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,c.onChange),onBlur:V(e?.props.onBlur,c.onBlur),ref:H(e?.props.ref),...t,className:s?.textarea})}))}var Ge=e=>{let t=String(e),n=t.indexOf(`.`);return n<0?0:t.length-n-1},Ke=(e,t)=>Number(e.toFixed(Math.min(t,20))),qe=(e,t)=>t===`.`?e:e.replace(`.`,t),Je=(e,t)=>t===`.`?e:e.replace(t,`.`);function Ye(e,t,n=!1){let r=n&&e.startsWith(`-`),[i=``,a=``]=e.replace(`-`,``).split(`.`);if(!/\d/.test(i+a))return``;let o=i.replace(/^0+(?=\d)/,``)||`0`,s=a.padEnd(t,`0`).slice(0,t),c=t>0?`${o}.${s}`:o;return r&&/[1-9]/.test(c)?`-${c}`:c}function Xe({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,min:f,max:p,step:m=1,decimalSeparator:h=`.`,...g}=e,[_,y]=(0,v.useState)(u),[b,x]=(0,v.useState)(null),S=(0,v.useRef)(null),C=t?t.value:l===void 0?_:l,w=typeof C==`number`&&Number.isFinite(C)?C:void 0,T=RegExp(`^${f===void 0||f<0?`-?`:``}\\d*(\\${h}\\d*)?$`),E=e=>{let t=Je(e,h);return/\d/.test(t)?Number(t):void 0},D=b!==null&&E(b)===w?b:w===void 0?``:qe(String(w),h),O=e=>{t?t.setValue(e):l===void 0&&y(e),d?.(e)},k=e=>Math.min(p??1/0,Math.max(f??-1/0,e)),A=Math.max(Ge(m),f===void 0?0:Ge(f)),j=e=>{let t=w??f??0;x(null),O(k(Ke(t+e*m,Math.max(A,w===void 0?0:Ge(w)))))},M=Number.isInteger(m)&&(f??-1)>=0&&Number.isInteger(f??0);return(0,R.jsx)(W,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??g.id,errorId:t?.errorProps.id,required:g.required,disabled:g.disabled,readOnly:g.readOnly,className:s,classNames:c,children:e=>(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,...g,type:`text`,role:`spinbutton`,inputMode:M?`numeric`:`decimal`,name:t?t.props.name:r,value:D,"aria-valuenow":w,"aria-valuemin":f,"aria-valuemax":p,onChange:e=>{let t=e.target.value;T.test(t)&&(x(t),O(E(t)))},onBlur:V(()=>{x(null),w!==void 0&&k(w)!==w&&O(k(w))},t?()=>t.blur():void 0,g.onBlur),onKeyDown:e=>{if(g.onKeyDown?.(e),e.defaultPrevented||g.readOnly||g.disabled)return;let t={ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];t!==void 0&&(e.preventDefault(),j(t))},ref:H(S,t?.props.ref),...e,className:c?.input})})}function Ze(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Xe,{props:e,field:t}))}function Qe(e,t){if(!e)return{symbol:void 0,before:!0,digits:2};try{let n=new Intl.NumberFormat(t,{style:`currency`,currency:e,currencyDisplay:`narrowSymbol`}),r=n.formatToParts(1),i=r.findIndex(e=>e.type===`currency`),a=r.findIndex(e=>e.type===`integer`);return{symbol:r[i]?.value,before:i<a,digits:n.resolvedOptions().maximumFractionDigits??2}}catch{return{symbol:e,before:!0,digits:2}}}function $e({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,currency:f,locale:p=`en-US`,digits:m,allowNegative:h=!1,decimalSeparator:g=`.`,..._}=e,{symbol:y,before:b,digits:x}=Qe(f,p),S=m??x,[C,w]=(0,v.useState)(u??``),T=t?t.value:l===void 0?C:l,E=typeof T==`string`?T:``,D=RegExp(`^${h?`-?`:``}\\d*${S>0?`(\\${g}\\d{0,${S}})?`:``}$`),O=e=>{t?t.setValue(e):l===void 0&&w(e),d?.(e)};return(0,R.jsx)(W,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??_.id,errorId:t?.errorProps.id,required:_.required,disabled:_.disabled,readOnly:_.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`currency-box`,"data-position":y?b?`before`:`after`:void 0,className:c?.currency,children:[y&&b&&(0,R.jsx)(`span`,{"data-hl-part":`currency`,"aria-hidden":`true`,children:y}),(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,..._,type:`text`,inputMode:S>0?`decimal`:`numeric`,name:t?t.props.name:r,value:qe(E,g),onChange:e=>{let t=e.target.value;D.test(t)&&O(Je(t,g))},onBlur:V(()=>{let e=Ye(E,S,h);e!==E&&O(e)},t?()=>t.blur():void 0,_.onBlur),ref:t?.props.ref,...e,className:c?.input}),y&&!b&&(0,R.jsx)(`span`,{"data-hl-part":`currency`,"aria-hidden":`true`,children:y})]})})}function et(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)($e,{props:e,field:t}))}function tt(e,t){(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set)?.call(e,t),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function nt({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,clearLabel:l=`Clear search`,onSearch:u,...d}=e,f=(0,v.useRef)(null),[p,m]=(0,v.useState)(String(d.defaultValue??``)),h=t?String(t.props.value??``):d.value===void 0?p:String(d.value),g=!d.disabled&&!d.readOnly,_=()=>{f.current&&(tt(f.current,``),f.current.focus())};return(0,R.jsx)(W,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??d.id,errorId:t?.errorProps.id,required:d.required,disabled:d.disabled,readOnly:d.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`search`,className:c?.search,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,...d,...t?.props,type:`search`,name:t?t.props.name:r,value:h,onChange:V(t?.props.onChange,e=>m(e.target.value),d.onChange),onBlur:V(t?.props.onBlur,d.onBlur),onKeyDown:e=>{d.onKeyDown?.(e),e.defaultPrevented||(e.key===`Enter`&&u?.(e.currentTarget.value),e.key===`Escape`&&g&&h&&(e.preventDefault(),_()))},ref:H(f,t?.props.ref),...e,className:c?.input}),g&&h&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`clear`,className:c?.clear,"aria-label":l,onClick:_,children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]})})}function rt(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(nt,{props:e,field:t}))}function it({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,min:f=0,max:p=100,step:m=1,formatValue:h,showValue:g=!0,..._}=e,[y,b]=(0,v.useState)(u??f),x=t?Number(t.value):NaN,S=t?x:l??y,C=Number.isFinite(S)?Math.min(p,Math.max(f,S)):f,w=h?h(C):String(C);return(0,R.jsx)(W,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??_.id,errorId:t?.errorProps.id,required:_.required,disabled:_.disabled,readOnly:_.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`slider`,className:c?.slider,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,..._,type:`range`,name:t?t.props.name:r,min:f,max:p,step:m,value:C,"aria-valuetext":h?w:void 0,onChange:V(e=>{let n=e.target.valueAsNumber;t?t.setValue(n):l===void 0&&b(n),d?.(n)},_.onChange),onBlur:V(t?()=>t.blur():void 0,_.onBlur),ref:t?.props.ref,...e,required:void 0,className:c?.input}),g&&(0,R.jsx)(`output`,{"data-hl-part":`output`,htmlFor:e.id,"aria-hidden":`true`,className:c?.output,children:w})]})})}function at(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(it,{props:e,field:t}))}function ot({content:e,children:t,placement:n=`top`,delay:r=300,open:i,onOpenChange:a,className:o,classNames:s}){let l=(0,v.useId)(),[u,d]=(0,v.useState)(!1),f=i??u,p=(0,v.useRef)(!1),m=(0,v.useRef)(!1),h=(0,v.useRef)(void 0),g=c(e=>{clearTimeout(h.current),d(e),a?.(e)}),_=c((e,t)=>{clearTimeout(h.current),h.current=setTimeout(()=>{(p.current||m.current)===e&&g(e)},t)});(0,v.useEffect)(()=>()=>clearTimeout(h.current),[]),(0,v.useEffect)(()=>{if(!f)return;let e=e=>{e.key===`Escape`&&(p.current=!1,m.current=!1,g(!1))};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[f,g]);let y=c(()=>{p.current=!0,f?clearTimeout(h.current):_(!0,r)}),b=c(()=>{p.current=!1,_(!1,100)}),x={"aria-describedby":l,onMouseEnter:y,onMouseLeave:b,onFocus:c(()=>{m.current=!0,f||g(!0)}),onBlur:c(()=>{m.current=!1,p.current||g(!1)})};return(0,R.jsxs)(`span`,{"data-hl":`tooltip`,"data-placement":n,"data-open":f?``:void 0,className:z(o,s?.root),children:[t(x),(0,R.jsx)(`span`,{id:l,role:`tooltip`,hidden:!f,"data-hl-part":`popup`,className:s?.popup,onMouseEnter:y,onMouseLeave:b,children:e})]})}var st=(e,t)=>e.label.toLocaleLowerCase().includes(t.trim().toLocaleLowerCase()),ct=e=>e===1?`1 result`:`${e} results`;function lt({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,options:l,value:u,defaultValue:d,onValueChange:f,onInputChange:p,filter:m,allowCustom:h=!1,limit:g=100,emptyLabel:_=`No results`,resultsLabel:y=ct,...b}=e,x=(0,v.useId)(),S=`${x}-listbox`,C=`${x}-label`,w=e=>`${x}-option-${e}`,[T,E]=(0,v.useState)(d??``),[D,O]=(0,v.useState)(null),[k,A]=(0,v.useState)(!1),[j,M]=(0,v.useState)(-1),N=(0,v.useRef)(null),P=t?t.value:u===void 0?T:u,F=typeof P==`string`?P:``,I=l.find(e=>e.value===F),ee=D??I?.label??(h?F:``),L=m===!1?l:l.filter(e=>(m??st)(e,D??``)),te=L.slice(0,g),ne=k&&te.length>0,re=b.readOnly||b.disabled,ie=e=>{t?t.setValue(e):u===void 0&&E(e),f?.(e)},ae=e=>{e.disabled||(ie(e.value),O(null),A(!1),M(-1))},oe=(e,t)=>{for(let n=1;n<=te.length;n++){let r=((e+t*n)%te.length+te.length)%te.length;if(!te[r]?.disabled)return r}return-1};(0,v.useEffect)(()=>{ne&&j>=0&&document.getElementById(w(j))?.scrollIntoView?.({block:`nearest`})},[j,ne]);let se=e=>{if(b.onKeyDown?.(e),!(e.defaultPrevented||re)){if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault(),A(!0);let t=ne?j:e.key===`ArrowDown`?-1:0;M(oe(t,e.key===`ArrowDown`?1:-1))}else if(e.key===`Enter`&&ne&&j>=0){e.preventDefault();let t=te[j];t&&ae(t)}else e.key===`Escape`&&ne&&(e.preventDefault(),A(!1),M(-1))}},ce=e=>{if(b.onBlur?.(e),A(!1),M(-1),D!==null){let e=l.find(e=>!e.disabled&&e.label.toLocaleLowerCase()===D.trim().toLocaleLowerCase());e&&ie(e.value),O(null)}t?.blur()},le=k?L.length===0?_:y(Math.min(L.length,g)):``,ue=t?t.props.name:r;return(0,R.jsx)(W,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??b.id,errorId:t?.errorProps.id,labelId:C,required:b.required,disabled:b.disabled,readOnly:b.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`combobox`,className:c?.combobox,children:[ue&&(0,R.jsx)(`input`,{type:`hidden`,name:ue,value:F}),(0,R.jsx)(`input`,{"data-hl-part":`input`,spellCheck:!1,autoCapitalize:`off`,...b,type:`text`,role:`combobox`,autoComplete:`off`,"aria-autocomplete":`list`,"aria-expanded":ne,"aria-controls":S,"aria-activedescendant":ne&&j>=0?w(j):void 0,value:ee,onChange:e=>{let t=e.target.value;O(t),A(!0),M(-1),p?.(t),(h||t===``)&&ie(t)},onClick:e=>{b.onClick?.(e),re||A(!0)},onKeyDown:se,onBlur:ce,ref:H(N,t?.props.ref),...e,className:c?.input}),(0,R.jsxs)(`span`,{"data-hl-part":`popup`,hidden:!k,className:c?.popup,children:[(0,R.jsx)(`ul`,{id:S,role:`listbox`,"aria-labelledby":C,hidden:!ne,"data-hl-part":`listbox`,className:c?.listbox,children:ne&&te.map((e,t)=>(0,R.jsx)(`li`,{id:w(t),role:`option`,"aria-selected":t===j,"aria-disabled":e.disabled?!0:void 0,"data-hl-part":`option`,"data-active":t===j?``:void 0,"data-selected":e.value===F?``:void 0,className:c?.option,onMouseDown:e=>e.preventDefault(),onClick:()=>ae(e),children:e.label},e.value))}),L.length===0&&(0,R.jsx)(`span`,{"data-hl-part":`empty`,"aria-hidden":`true`,className:c?.empty,children:_})]}),(0,R.jsx)(`span`,{role:`status`,"data-hl-part":`status`,className:c?.status,children:le})]})})}function ut(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(lt,{props:e,field:t}))}function dt(e){if(e<1024)return`${e} B`;let t=[`KB`,`MB`,`GB`,`TB`],n=e/1024,r=0;for(;n>=1024&&r<t.length-1;)n/=1024,r++;return`${n>=10?Math.round(n):Math.round(n*10)/10} ${t[r]}`}function ft(e,t){let n=(t??``).split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);if(n.length===0)return!0;let r=e.name.toLowerCase(),i=e.type.toLowerCase();return n.some(e=>e.startsWith(`.`)?r.endsWith(e):e.endsWith(`/*`)?i.startsWith(e.slice(0,-1)):i===e)}var pt=(e,t)=>e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified,mt=e=>e===0?`No files selected`:e===1?`1 file selected`:`${e} files selected`;function ht(e,t){let n=e[0];if(!n)return``;let r=n.reason===`type`?`is not an accepted type of file`:n.reason===`size`?`is larger than ${dt(t.maxSize??0)}`:`was not added: ${t.maxFiles===void 0?`only one file is allowed`:`no more than ${t.maxFiles} files`}`,i=e.length-1;return`${n.file.name} ${r}${i>0?`, and ${i} more ${i===1?`file was`:`files were`} not added`:``}.`}function gt({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,files:s,defaultFiles:c,onFilesChange:l,accept:u,multiple:d=!1,maxSize:f,maxFiles:p,required:m,disabled:h,readOnly:g,id:_,onReject:y,buttonLabel:b=d?`Choose files`:`Choose a file`,dropLabel:x=d?`or drop files here`:`or drop a file here`,removeLabel:S=e=>`Remove ${e.name}`,filesLabel:C=mt,formatReject:w=ht}=e,[T,E]=(0,v.useState)(c??[]),[D,O]=(0,v.useState)(!1),[k,A]=(0,v.useState)(``),j=(0,v.useRef)(null),M=(0,v.useRef)(null),N=t?Array.isArray(t.value)?t.value:[]:s??T,P=h||g,F=e=>{t?t.setValue(e):s===void 0&&E(e),l?.(e)},I=e=>{if(P||e.length===0)return;let t=[],n=[];for(let r of e)ft(r,u)?f!==void 0&&r.size>f?t.push({file:r,reason:`size`}):n.push(r):t.push({file:r,reason:`type`});let r=d?p??1/0:1,i=[...d?N.filter(e=>!n.some(t=>pt(t,e))):[],...n],a=d?i.slice(0,r):n.slice(0,1);for(let e of d?i.slice(r):n.slice(1))t.push({file:e,reason:`count`});n.length>0&&F(a),A(t.length>0?w(t,{accept:u,maxSize:f,maxFiles:p}):``),t.length>0&&y?.(t)},ee=e=>{F(N.filter((t,n)=>n!==e)),A(``),M.current?.focus()},L=e=>[...e.dataTransfer?.types??[]].includes(`Files`),te=t?t.error??k:i??k;return(0,R.jsx)(W,{kind:`group`,label:n,hint:r,error:te||void 0,id:t?.props.id??_,errorId:t?.errorProps.id,required:m,disabled:h,readOnly:g,className:a,classNames:o,children:n=>(0,R.jsxs)(`div`,{"data-hl-part":`dropzone`,"data-dragging":D?``:void 0,className:o?.dropzone,onDragEnter:e=>{!P&&L(e)&&(e.preventDefault(),O(!0))},onDragOver:e=>{!P&&L(e)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)},onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||O(!1)},onDrop:e=>{!P&&L(e)&&(e.preventDefault(),O(!1),I([...e.dataTransfer.files]))},children:[(0,R.jsx)(`input`,{ref:j,type:`file`,hidden:!0,multiple:d,accept:u,tabIndex:-1,onChange:e=>{I([...e.target.files??[]]),e.target.value=``}}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,id:n.id,"aria-invalid":n[`aria-invalid`],"aria-describedby":n[`aria-describedby`],disabled:h,"aria-disabled":g?!0:void 0,className:o?.button,ref:H(M,t?.props.ref),onClick:()=>!g&&j.current?.click(),onBlur:t?()=>t.blur():e.onBlur,children:b}),(0,R.jsx)(`span`,{"data-hl-part":`drop`,"aria-hidden":`true`,className:o?.drop,children:x}),N.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`files`,className:o?.files,children:N.map((e,t)=>(0,R.jsxs)(`li`,{"data-hl-part":`file`,className:o?.file,children:[(0,R.jsx)(`span`,{"data-hl-part":`name`,className:o?.name,children:e.name}),(0,R.jsx)(`span`,{"data-hl-part":`size`,className:o?.size,children:dt(e.size)}),!P&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`remove`,"aria-label":S(e),className:o?.remove,onClick:()=>ee(t),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]},`${e.name}-${e.size}-${e.lastModified}`))}),(0,R.jsx)(`span`,{role:`status`,"data-hl-part":`status`,className:o?.status,children:N.length>0?C(N.length):``})]})})}function _t(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(gt,{props:e,field:t}))}var vt=_({AreaChart:()=>un,BarChart:()=>an,CandlestickChart:()=>mn,DonutChart:()=>on,Histogram:()=>fn,LineChart:()=>ln,ScatterChart:()=>pn,Sparkline:()=>hn,StatCard:()=>gn,defaultChartLabels:()=>yt,useLinkedQuery:()=>wt}),yt={viewAsTable:`View as table`,viewAsChart:`View as chart`,loading:`Loading the chart…`,empty:`There is nothing to chart.`,error:`The chart could not be drawn.`,sampled:(e,t)=>`Showing ${e.toLocaleString(`en-US`)} of ${t.toLocaleString(`en-US`)} points.`,truncated:e=>`${e.toLocaleString(`en-US`)} ${e===1?`group is`:`groups are`} not shown.`,tableLimited:(e,t)=>`Showing the first ${e.toLocaleString(`en-US`)} of ${t.toLocaleString(`en-US`)} rows.`,instructions:`Use the left and right arrow keys to move between points, Enter to choose one, Escape to leave.`,rangeLegend:e=>`Choose a range of ${e}`,rangeFrom:`From`,rangeTo:`To`,apply:`Apply`,clear:`Clear`,rangeSet:(e,t)=>`Showing ${e} to ${t}`,rangeCleared:`Range cleared`,rangeStart:e=>`Range starts at ${e}. Choose where it ends.`,selected:e=>`Showing ${e}`,cleared:`Selection cleared`,other:`Other`,missingValues:e=>`${e.toLocaleString(`en-US`)} ${e===1?`row has`:`rows have`} no value and ${e===1?`is`:`are`} not drawn.`,invalidRows:e=>`${e.toLocaleString(`en-US`)} ${e===1?`record was`:`records were`} left out because the high is below the low.`,skippedRows:e=>`${e.toLocaleString(`en-US`)} ${e===1?`row`:`rows`} without a usable value left out.`},bt=1e3;function xt({kind:e,label:t,height:n=280,labels:r,className:i,classNames:a,summary:o,table:s,status:c,notes:l=[],legend:u,points:d,controls:f,children:p,onPlotClick:h,onPlotMove:g}){let _={...yt,...r},y=m(),b=(0,v.useId)(),[x,S]=(0,v.useState)(!1),[C,w]=(0,v.useState)(0),[T,E]=(0,v.useState)(null),D=(0,v.useRef)(null),O=(0,v.useRef)(null);(0,v.useEffect)(()=>{let e=D.current;if(!e)return;let t=()=>w(Math.max(240,Math.round(e.clientWidth)));if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[x,c.ready]);let k=d?.count??0,A=T!==null&&T<k?T:null,j=e=>{if(!d||k===0)return;let t=Math.min(k-1,Math.max(0,e));E(t),y(d.describe(t))},M=e=>{if(!d)return;let t=A??-1,n=getComputedStyle(e.currentTarget).direction===`rtl`,r=e.key;if(r===(n?`ArrowLeft`:`ArrowRight`)||r===`ArrowDown`)j(t+1);else if(r===(n?`ArrowRight`:`ArrowLeft`)||r===`ArrowUp`)j(t<0?0:t-1);else if(r===`Home`)j(0);else if(r===`End`)j(k-1);else if(r===`PageDown`)j(t+Math.max(1,Math.round(k/10)));else if(r===`PageUp`)j(t-Math.max(1,Math.round(k/10)));else if((r===`Enter`||r===` `)&&A!==null&&d.select)d.select(A,e.shiftKey);else if(r===`Escape`&&A!==null)E(null);else return;e.preventDefault()},N={width:C||600,height:n,active:A,hover:e=>E(e),select:(e,t)=>{E(e),d?.select?.(e,t)}},P=c.ready&&!x?p(N):null,F=P?.tip,I=c.loading,ee=s!==null&&c.ready;return(0,R.jsxs)(`figure`,{"data-hl":`chart`,"data-kind":e,"data-busy":I?``:void 0,className:z(i,a?.root),"aria-busy":I||void 0,children:[(0,R.jsxs)(`figcaption`,{"data-hl-part":`caption`,className:a?.caption,children:[(0,R.jsx)(`span`,{"data-hl-part":`title`,children:t}),ee&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`toggle`,className:a?.toggle,"aria-pressed":x,onClick:()=>S(!x),children:x?_.viewAsChart:_.viewAsTable})]}),u&&u.length>1&&!x&&(0,R.jsx)(`ul`,{"data-hl-part":`legend`,className:a?.legend,"aria-label":`${t}: legend`,children:u.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`span`,{"data-hl-part":`swatch`,"data-s":e.series,"aria-hidden":`true`}),e.name]},e.name))}),(0,R.jsx)(`p`,{id:`${b}-summary`,"data-hl-part":`summary`,children:o}),c.error&&(0,R.jsxs)(`p`,{role:`alert`,"data-hl-part":`status`,"data-kind":`error`,className:a?.status,children:[_.error,` `,c.error.message]}),!c.error&&I&&!c.ready&&(0,R.jsx)(`p`,{"data-hl-part":`status`,className:a?.status,children:_.loading}),!c.error&&!I&&c.empty&&(0,R.jsx)(`p`,{"data-hl-part":`status`,className:a?.status,children:_.empty}),x&&s?(0,R.jsxs)(`div`,{"data-hl-part":`table-wrap`,className:a?.table,role:`region`,"aria-label":`${t}: table view`,tabIndex:0,children:[(0,R.jsxs)(`table`,{"aria-label":`${t}: data`,children:[(0,R.jsx)(`thead`,{children:(0,R.jsx)(`tr`,{children:s.head.map(e=>(0,R.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,R.jsx)(`tbody`,{children:s.rows.slice(0,bt).map((e,t)=>(0,R.jsx)(`tr`,{children:e.map((e,t)=>t===0?(0,R.jsx)(`th`,{scope:`row`,children:e},t):(0,R.jsx)(`td`,{children:e},t))},t))})]}),(s.total??s.rows.length)>bt&&(0,R.jsx)(`p`,{"data-hl-part":`notes`,children:_.tableLimited(bt,s.total??s.rows.length)})]}):c.ready&&(0,R.jsx)(`div`,{ref:D,"data-hl-part":`plot`,className:a?.plot,role:`group`,"aria-roledescription":`chart`,"aria-label":t,"aria-describedby":`${b}-summary`,tabIndex:d?0:void 0,onKeyDown:M,onBlur:()=>E(null),children:C>0&&(0,R.jsxs)(`svg`,{ref:O,width:C,height:n,viewBox:`0 0 ${C} ${n}`,"aria-hidden":`true`,focusable:`false`,onPointerMove:g?e=>{if(e.pointerType===`touch`)return;let t=O.current.getBoundingClientRect();g((e.clientX-t.left)/(t.width||1)*C,E,C)}:void 0,onPointerLeave:g?()=>E(null):void 0,onClick:h?e=>{let t=O.current.getBoundingClientRect();h((e.clientX-t.left)/(t.width||1)*C,e,C)}:void 0,children:[P?.content,F&&(0,R.jsx)(St,{tip:F,width:C,height:n})]})}),d&&c.ready&&!x&&(0,R.jsx)(`p`,{"data-hl-part":`hint`,id:`${b}-hint`,children:_.instructions}),l.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`notes`,className:a?.notes,children:l.map(e=>(0,R.jsx)(`li`,{children:e},e))}),f]})}function St({tip:e,width:t,height:n}){let r=Math.max(...e.lines.map(e=>e.length))*6.6+16,i=e.lines.length*16+10,a=Math.min(Math.max(4,e.x+10+r>t?e.x-r-10:e.x+10),Math.max(4,t-r-4)),o=Math.min(Math.max(4,e.y-i/2),Math.max(4,n-i-4));return(0,R.jsxs)(`g`,{"data-hl-part":`tooltip`,transform:`translate(${Math.round(a)} ${Math.round(o)})`,pointerEvents:`none`,children:[(0,R.jsx)(`rect`,{width:r,height:i,rx:`4`}),e.lines.map((e,t)=>(0,R.jsx)(`text`,{x:`8`,y:18+t*16,"data-bold":t===0?``:void 0,children:e},t))]})}function Ct({column:e,value:t,onApply:n,labels:r,className:i}){let[a,o]=(0,v.useState)(null),s=a??t??{from:``,to:``},c=s.from.trim()!==``&&s.to.trim()!==``;return(0,R.jsx)(`form`,{"data-hl-part":`range`,className:i,onSubmit:e=>{e.preventDefault(),c&&(n({from:s.from.trim(),to:s.to.trim()}),o(null))},children:(0,R.jsxs)(`fieldset`,{children:[(0,R.jsx)(`legend`,{children:r.rangeLegend(e)}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`span`,{children:r.rangeFrom}),(0,R.jsx)(`input`,{value:s.from,onChange:e=>o({...s,from:e.target.value}),autoComplete:`off`})]}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`span`,{children:r.rangeTo}),(0,R.jsx)(`input`,{value:s.to,onChange:e=>o({...s,to:e.target.value}),autoComplete:`off`})]}),(0,R.jsx)(`button`,{type:`submit`,disabled:!c,children:r.apply}),(0,R.jsx)(`button`,{type:`button`,disabled:!t&&!a,onClick:()=>{o(null),n(null)},children:r.clear})]})})}function wt(e,t){let n=t.join(`\0`),r=e?.filters,i=e?.search??``;return(0,v.useMemo)(()=>{if(!e)return{};let t=new Set(n?n.split(`\0`):[]),a=(r??[]).filter(e=>!t.has(e.column));return{...a.length>0?{filters:a}:{},...i?{search:i}:{}}},[r,i,n])}function Tt(e,t){let n=[];for(let r of e?.filters??[])r.column!==t||r.not||(r.op===`equals`||r.op===`eq`?r.value!==void 0&&n.push(r.value):r.op===`in`&&n.push(...r.values??[]));return n}function Et(e,t,n,r){let i=Tt(e,t),a=r?i.includes(n)?i.filter(e=>e!==n):[...i,n]:i.length===1&&i[0]===n?[]:[n],o=e.filters.filter(e=>e.column!==t),s=a.length===0?null:a.length===1?{column:t,op:`equals`,value:a[0],caseSensitive:!0}:{column:t,op:`in`,values:a,caseSensitive:!0};return e.setFilters(s?[...o,s]:o),a}function Dt(e,t){let n,r,i=!1;for(let a of e?.filters??[])if(!(a.column!==t||a.not)){if(a.op===`between`&&a.value!==void 0&&a.value2!==void 0)return{from:a.value,to:a.value2};a.op===`gte`&&a.value!==void 0&&(n=a.value),(a.op===`lt`||a.op===`lte`)&&a.value!==void 0&&(r=a.value,i=a.op===`lt`)}return n!==void 0&&r!==void 0?{from:n,to:r,...i?{open:!0}:{}}:null}function Ot(e,t,n,r=!0){let i=e.filters.filter(e=>e.column!==t);if(!n)return e.setFilters(i);e.setFilters(r?[...i,{column:t,op:`between`,value:n.from,value2:n.to}]:[...i,{column:t,op:`gte`,value:n.from},{column:t,op:`lt`,value:n.to}])}function J(e,t,n,r){let i=Number.isFinite(t-e)?1:.5,a=i*t-i*e||1,o=(t=>n+(i*t-i*e)/a*(r-n));return o.invert=t=>(i*e+(t-n)/(r-n||1)*a)/i,o.domain=[e,t],o}function kt(e,t,n=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[];if(!(t>e))return[e];let r=(t-e)/Math.max(1,n);if(!Number.isFinite(r)||!(r>0))return[e,t];let i=Math.floor(Math.log10(r)),a=10**i,o=[1,2,5,10].find(e=>e*a>=r)??10;o===10&&(o=1,i++);let s=o*10**i,c=Math.ceil(e/s-1e-9),l=Math.floor(t/s+1e-9),u=i>=0?2**53:1e15;if(!(s>0)||!Number.isFinite(s)||Math.max(Math.abs(c),Math.abs(l))*o>=u||l-c>100)return[e,t];let d=[],f=(t-e)*1e-9;for(let n=c;n<=l;n++){let r=Number(`${n*o}e${i}`);r>=e-f&&r<=t+f&&r>(d[d.length-1]??-1/0)&&d.push(r)}return d}function At(e,t,n,r=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[0,1];if(n&&(e=Math.min(0,e),t=Math.max(0,t)),!(t>e))return[e-1,t+1];let i=kt(e,t,r),a=i.length>1?i[1]-i[0]:1;return!(a>0)||!Number.isFinite(a)?[e,t]:[Math.max(Math.floor(e/a)*a,-Number.MAX_VALUE),Math.min(Math.ceil(t/a)*a,Number.MAX_VALUE)]}var jt=6e4,Mt=36e5,Y=864e5,Nt=[jt,5*jt,15*jt,30*jt,Mt,3*Mt,6*Mt,12*Mt,Y,2*Y,7*Y,14*Y,30*Y,91*Y,182*Y,365*Y,730*Y,1825*Y];function Pt(e,t,n=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[];if(!(t>e))return[e];let r=(t-e)/Math.max(1,n),i=Nt.find(e=>e>=r)??Nt[Nt.length-1],a=[];if(i>=30*Y){let n=i>=365*Y?Math.round(i/(365*Y))*12:Math.round(i/(30*Y))*(91*Y,1),r=new Date(e),o=r.getUTCFullYear(),s=i>=365*Y?0:Math.floor(r.getUTCMonth()/n)*n;for(let r=0;r<200;r++){let r=Date.UTC(o,s,1);if(r>t)break;r>=e&&a.push(r),s+=n,o+=Math.floor(s/12),s%=12}return a}for(let n=Math.ceil(e/i)*i;n<=t&&!(n<=a[a.length-1]);n+=i)a.push(n);return a}var Ft=new Intl.NumberFormat(`en-US`,{notation:`compact`,maximumFractionDigits:2}),It=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:6});function Lt(e,t=!1){return Number.isFinite(e)?t||Math.abs(e)<1e4?It.format(e):Ft.format(e):``}var Rt=new Map;function zt(e){let t=Rt.get(e);return t||(t=new Intl.DateTimeFormat(`en-US`,{...{year:{year:`numeric`},month:{year:`numeric`,month:`short`},day:{year:`numeric`,month:`short`,day:`numeric`},minute:{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`},second:{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}}[e],timeZone:`UTC`}),Rt.set(e,t)),t}function Bt(e,t,n=!1){return Number.isFinite(e)?n?zt(t<Y*2?`minute`:`day`).format(e):t>=1095*Y?zt(`year`).format(e):t>=120*Y?zt(`month`).format(e):t>=2*Y?new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,timeZone:`UTC`}).format(e):new Intl.DateTimeFormat(`en-US`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:`UTC`}).format(e):``}var Vt=e=>new Date(e).toISOString().replace(/\.000Z$/,`Z`).replace(/T00:00:00Z$/,``),Ht=(e,t)=>e.length>t?`${e.slice(0,Math.max(1,t-1))}\u2026`:e;function Ut(e,t,n){let r=``,i=!1;for(let a of e)a.y===null?i=!1:(r+=`${i?`L`:`M`}${Gt(t(a.x))} ${Gt(n(a.y))}`,i=!0);return r}function Wt(e,t,n,r){let i=``,a=[],o=()=>{a.length!==0&&(i+=`M${Gt(t(a[0].x))} ${Gt(r)}`+a.map(e=>`L${Gt(t(e.x))} ${Gt(n(e.y))}`).join(``)+`L${Gt(t(a[a.length-1].x))} ${Gt(r)}Z`,a=[])};for(let t of e)t.y===null?o():a.push({x:t.x,y:t.y});return o(),i}var Gt=e=>Math.round(e*100)/100;function Kt(e,t,n,r,i,a){let o=a-i>=Math.PI*2-1e-6?i+Math.PI*2-1e-4:a,s=(n,r)=>`${Gt(e+n*Math.sin(r))} ${Gt(t-n*Math.cos(r))}`,c=+(o-i>Math.PI);return`M${s(n,i)}A${n} ${n} 0 ${c} 1 ${s(n,o)}L${s(r,o)}A${r} ${r} 0 ${c} 0 ${s(r,i)}Z`}var X={top:12,right:16,bottom:30,left:52},qt=(e,t)=>e.snapshot.columns.find(e=>e.key===t),Z=(e,t)=>qt(e,t)?.header??t;function Jt(e,t,n){let r=`${e.snapshot.revision}|${JSON.stringify([t,n])}`,[i,a]=(0,v.useState)(null),o=i!==null&&i.scope===r&&i.source===e.source;return i!==null&&!o&&a(null),[o?i.value:null,t=>a(t===null?null:{scope:r,source:e.source,value:t})]}var Yt=(e,t)=>qt(e,t)?.type===`date`;function Xt(e,t,n){let r=e?.type;if(r===`date`)return Vt(Math.round(t));if(r===`integer`)return String(Math.abs(t-Math.round(t))<=Math.abs(t)*45e-17+1e-9?Math.round(t):n===`from`?Math.ceil(t):Math.floor(t));if(r===`decimal`){let r=e?.scale??2,i=10**r,a=t*i,o=Math.round(a);return((Math.abs(a-o)<=Math.abs(a)*45e-17+1e-9?o:n===`from`?Math.ceil(a):Math.floor(a))/i).toFixed(r)}let i=Number(t.toPrecision(12));return String(n===`from`?i<=t?i:t:i>=t?i:t)}function Zt({scale:e,width:t,format:n=e=>Lt(e),ticks:r}){let i=r??kt(e.domain[0],e.domain[1],5);return(0,R.jsx)(`g`,{"data-hl-part":`axis`,children:i.map(r=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`grid`,x1:X.left,x2:t-X.right,y1:e(r),y2:e(r)}),(0,R.jsx)(`text`,{x:X.left-8,y:e(r),dy:`0.32em`,textAnchor:`end`,children:n(r)})]},r))})}function Qt({scale:e,width:t,y:n,time:r}){let[i,a]=e.domain,o=r?Pt(i,a,Math.max(2,Math.floor(t/110))):kt(i,a,Math.max(2,Math.floor(t/90)));return(0,R.jsxs)(`g`,{"data-hl-part":`axis`,children:[(0,R.jsx)(`line`,{"data-hl-part":`baseline`,x1:X.left,x2:t-X.right,y1:n,y2:n}),o.map(t=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`tick`,x1:e(t),x2:e(t),y1:n,y2:n+4}),(0,R.jsx)(`text`,{x:e(t),y:n+18,textAnchor:`middle`,children:r?Bt(t,a-i):Lt(t)})]},t))]})}var $t=e=>e%8+1,Q=e=>e==null?`–`:Lt(e,!0),en=e=>({...yt,...e}),tn=(...e)=>e.find(e=>!!e)??null,nn=(e,t,n,r=!1)=>e?Bt(t,n,r):Lt(t,r),rn=(e,t,n)=>{let r=e.map(e=>({key:e.key===``?n:e.key,raw:e.key,rows:e.count,values:e.values.map(e=>e===null?0:Number(e))}));return t===`value`?r.sort((e,t)=>(t.values[0]??0)-(e.values[0]??0)):t===`key`&&r.sort((e,t)=>e.key.localeCompare(t.key)),r};function an({data:e,state:t,groupBy:n,measures:r,stacked:i=!1,limit:a=20,sort:o=`value`,...s}){let c=en(s.labels),l=m(),u=(0,v.useMemo)(()=>r??[{column:n,fn:`count`}],[r,n]),d=se(e,(0,v.useMemo)(()=>({groupBy:n,measures:u.map(({column:e,fn:t})=>({column:e,fn:t})),limit:a}),[n,u,a]),wt(t,[n])),f=(0,v.useMemo)(()=>d.groups?rn(d.groups,o,`(empty)`):[],[d.groups,o]),p=u.map(t=>t.label??(t.fn===`count`?`Rows`:`${t.fn===`mean`?`Average`:t.fn[0].toUpperCase()+t.fn.slice(1)} of ${Z(e,t.column)}`)),h=Tt(t,n),g=i||u.length===1?28:u.length*14+12,_=X.top+f.length*g+34,y=Math.max(0,...f.map(e=>i?e.values.reduce((e,t)=>e+t,0):Math.max(...e.values))),b=Math.min(0,...f.flatMap(e=>e.values)),x=(e,r)=>{let i=f[e];if(!t||!i||i.raw===``)return;let a=Et(t,n,i.raw,r);l(a.length?c.selected(a.join(`, `)):c.cleared)},S=e=>`${e.key}: ${e.values.map((e,t)=>`${p[t]} ${Q(e)}`).join(`, `)}`,C=f[0];return(0,R.jsx)(xt,{...s,kind:`bar`,height:_,summary:`Bar chart of ${p.join(` and `)} by ${Z(e,n)}, ${f.length} ${f.length===1?`bar`:`bars`}${C?`. The first is ${S(C)}`:``}.`,table:d.groups?{head:[Z(e,n),...p,`Rows`],rows:f.map(e=>[e.key,...e.values.map(e=>Q(e)),String(e.rows)])}:null,status:{loading:d.loading,error:tn(d.error),empty:!!d.groups&&f.length===0,ready:!!d.groups&&f.length>0},notes:d.truncated?[c.truncated(0).replace(`0 groups are`,`Some groups are`)]:[],legend:u.length>1?p.map((e,t)=>({name:e,series:$t(t)})):[],points:{count:f.length,describe:e=>S(f[e]),...t?{select:x}:{}},children:({width:e,active:t,hover:n,select:r})=>{let a=Math.min(170,Math.round(e*.34)),o=At(b,y,!0),s=J(o[0],o[1],a,e-X.right);return{content:(0,R.jsxs)(R.Fragment,{children:[kt(o[0],o[1],5).map(e=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`grid`,x1:s(e),x2:s(e),y1:X.top,y2:_-34}),(0,R.jsx)(`text`,{x:s(e),y:_-16,textAnchor:`middle`,children:Lt(e)})]},e)),f.map((o,c)=>{let l=X.top+c*g,d=h.includes(o.raw),f=s(0);return(0,R.jsxs)(`g`,{"data-hl-part":`row`,"data-active":t===c?``:void 0,"data-selected":d?``:void 0,"data-dim":h.length>0&&!d?``:void 0,children:[(0,R.jsx)(`text`,{x:a-8,y:l+g/2,dy:`0.32em`,textAnchor:`end`,children:Ht(o.key,Math.max(8,Math.floor(a/7)))}),o.values.map((e,t)=>{let n=i||u.length===1?g-8:12,r=i||u.length===1?l+4:l+6+t*14,a=i?f:s(Math.min(0,e)),o=Math.max(e===0?0:1,Math.abs(s(e)-s(0)));return i&&(f+=o),(0,R.jsx)(`rect`,{"data-hl-part":`mark`,"data-s":$t(i||u.length>1?t:0),x:a,y:r,width:o,height:n,rx:`3`},t)}),(0,R.jsx)(`rect`,{"data-hl-part":`hit`,x:0,y:l,width:e,height:g,fill:`transparent`,onPointerEnter:()=>n(c),onPointerLeave:()=>n(null),onClick:e=>r(c,e.shiftKey||e.ctrlKey||e.metaKey)})]},o.raw+c)})]}),tip:t!==null&&f[t]?{x:s(Math.max(0,...f[t].values)),y:X.top+t*g+g/2,lines:[f[t].key,...f[t].values.map((e,t)=>`${p[t]}: ${Q(e)}`)]}:null}}})}function on({data:e,state:t,groupBy:n,measure:r,slices:i=6,...a}){let o=en(a.labels),s=m(),c=r??{column:n,fn:`count`},l=se(e,(0,v.useMemo)(()=>({groupBy:n,measures:[{column:c.column,fn:c.fn}],limit:1e3}),[n,c.column,c.fn]),wt(t,[n])),u=(0,v.useMemo)(()=>l.groups?rn(l.groups,`value`,`(empty)`).filter(e=>(e.values[0]??0)>0):[],[l.groups]),d=u.slice(0,Math.max(1,i-+(u.length>i))),f=u.slice(d.length),p=[...d,...f.length?[{key:o.other,raw:``,rows:f.reduce((e,t)=>e+t.rows,0),values:[f.reduce((e,t)=>e+(t.values[0]??0),0)],other:!0}]:[]],h=p.reduce((e,t)=>e+(t.values[0]??0),0),g=c.label??(c.fn===`count`?`Rows`:`Sum of ${Z(e,c.column)}`),_=Tt(t,n),y=e=>h>0?`${(e.values[0]/h*100).toFixed(1)}%`:`0%`,b=e=>`${e.key}: ${Q(e.values[0])}, ${y(e)}`,x=(e,r)=>{let i=p[e];if(!t||!i||i.raw===``||i.other)return;let a=Et(t,n,i.raw,r);s(a.length?o.selected(a.join(`, `)):o.cleared)};return(0,R.jsx)(xt,{...a,kind:`donut`,height:a.height??260,summary:`Donut chart of ${g} by ${Z(e,n)}, ${p.length} ${p.length===1?`slice`:`slices`}, total ${Q(h)}${p[0]?`. Largest: ${b(p[0])}`:``}.`,table:l.groups?{head:[Z(e,n),g,`Share`],rows:p.map(e=>[e.key,Q(e.values[0]),y(e)])}:null,status:{loading:l.loading,error:tn(l.error),empty:!!l.groups&&p.length===0,ready:!!l.groups&&p.length>0},legend:p.map((e,t)=>({name:e.key,series:$t(t)})),points:{count:p.length,describe:e=>b(p[e]),...t?{select:x}:{}},children:({width:e,height:t,active:n,hover:r,select:i})=>{let a=e/2,o=t/2,s=Math.min(e/2-10,t/2-10),c=s*.6,l=0;return{content:(0,R.jsxs)(R.Fragment,{children:[p.map((e,t)=>{let u=l;l+=h>0?(e.values[0]??0)/h*Math.PI*2:0;let d=_.includes(e.raw);return(0,R.jsx)(`path`,{"data-hl-part":`slice`,"data-s":$t(t),"data-active":n===t?``:void 0,"data-selected":d?``:void 0,"data-dim":_.length>0&&!d?``:void 0,d:Kt(a,o,s,c,u,l),onPointerEnter:()=>r(t),onPointerLeave:()=>r(null),onClick:e=>i(t,e.shiftKey||e.ctrlKey||e.metaKey)},e.key)}),(0,R.jsx)(`text`,{"data-hl-part":`center`,x:a,y:o,textAnchor:`middle`,dy:`0.1em`,children:Lt(h)}),(0,R.jsx)(`text`,{"data-hl-part":`center-note`,x:a,y:o+18,textAnchor:`middle`,children:g})]}),tip:n!==null&&p[n]?{x:a+s*.6,y:o-s*.6,lines:[p[n].key,`${g}: ${Q(p[n].values[0])}`,y(p[n])]}:null}}})}var sn=e=>(e??[]).filter(e=>e.kind===`series`);function cn(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].x<t?n=i:r=i}return Math.abs(e[n].x-t)<=Math.abs(e[r].x-t)?n:r}function ln({data:e,state:t,x:n,y:r,buckets:i=600,area:a=!1,...o}){let s=en(o.labels),c=m(),l=(0,v.useMemo)(()=>(Array.isArray(r)?r:[r]).slice(0,8),[r]),u=(0,v.useMemo)(()=>l.map(e=>({kind:`series`,x:n,y:e,buckets:i})),[l,n,i]),d=wt(t,[n]),f=oe(e,u,d),[p,h]=Jt(e,u,d),g=Yt(e,n),_=qt(e,n),y=sn(f.charts),b=y[0],x=y.reduce((e,t)=>e+t.rows,0),S=Dt(t,n),C=e=>g?Date.parse(e.length<=10?`${e}T00:00:00Z`:e):Number(e),w=y.flatMap(e=>e.points.filter(e=>e.y!==null).map(e=>e.y)),T=y.flatMap(e=>e.points.length?[e.points[0].x,e.points[e.points.length-1].x]:[]),E=T.length?Math.max(...T)-Math.min(...T):1,D=l.map(t=>Z(e,t)),O=(e,t=0)=>{let n=y[t],r=n?.points[e];if(!n||!r)return``;let i=n.buckets[r.bucket];return`${i.count>1?`${nn(g,i.from,E,!0)} to ${nn(g,i.to,E,!0)}, ${i.count.toLocaleString(`en-US`)} rows`:nn(g,r.x,E,!0)}: ${D[t]} ${r.y===null?`no value`:Q(r.y)}${i.count>1?`, from ${Q(i.min)} to ${Q(i.max)}`:``}`},k=e=>{t&&(Ot(t,n,e,!0),c(e?s.rangeSet(e.from,e.to):s.rangeCleared))};return(0,R.jsx)(xt,{...o,kind:a?`area`:`line`,summary:`${a?`Area`:`Line`} chart of ${D.join(` and `)} over ${Z(e,n)}${b&&b.points.length?`, ${x.toLocaleString(`en-US`)} rows drawn as ${b.points.length.toLocaleString(`en-US`)} points from ${nn(g,Math.min(...T),E,!0)} to ${nn(g,Math.max(...T),E,!0)}, lowest ${Q(Math.min(...w))}, highest ${Q(Math.max(...w))}`:``}.`,table:b?{head:[Z(e,n),...D,`Rows in this point`],rows:b.points.map((e,t)=>[nn(g,e.x,E,!0),...y.map(e=>Q(e.points[t]?.y??null)),String(b.buckets[e.bucket].count)]),total:b.points.length}:null,status:{loading:f.loading,error:tn(f.error),empty:!!f.charts&&w.length===0,ready:!!f.charts&&w.length>0},notes:y.some(e=>e.skipped>0)?[s.skippedRows(Math.max(...y.map(e=>e.skipped)))]:[],legend:D.map((e,t)=>({name:e,series:$t(t)})),points:b?{count:b.points.length,describe:e=>O(e)}:null,controls:t?(0,R.jsx)(Ct,{column:Z(e,n),value:S,onApply:k,labels:s,className:o.classNames?.range}):void 0,onPlotClick:t&&b?(e,t,n)=>{let r=Math.min(...T),i=Math.max(...T),a=J(r,i>r?i:r+1,X.left,n-X.right).invert(e);p===null?(h(a),c(s.rangeStart(nn(g,a,E,!0)))):(h(null),k({from:Xt(_,Math.min(p,a),`from`),to:Xt(_,Math.max(p,a),`to`)}))}:void 0,onPlotMove:(e,t,n)=>{if(!b||b.points.length===0)return;let r=Math.min(...T),i=Math.max(...T);t(cn(b.points,J(r,i>r?i:r+1,X.left,n-X.right).invert(e)))},children:({width:e,height:t,active:n})=>{let r=Math.min(...T),i=Math.max(...T),[o,s]=At(Math.min(...w),Math.max(...w),a),c=J(r,i>r?i:r+1,X.left,e-X.right),l=J(o,s,t-X.bottom,X.top),u=n!==null&&b?b.points[n]:null,d=S?C(S.from):NaN,f=S?C(S.to):NaN;return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Zt,{scale:l,width:e}),(0,R.jsx)(Qt,{scale:c,width:e,y:t-X.bottom,time:g}),S&&Number.isFinite(d)&&(0,R.jsx)(`rect`,{"data-hl-part":`range-mark`,x:c(Math.max(r,d)),y:X.top,width:Math.max(2,c(Math.min(i,f))-c(Math.max(r,d))),height:t-X.bottom-X.top}),y.map((e,t)=>(0,R.jsxs)(`g`,{"data-s":$t(t),children:[a&&(0,R.jsx)(`path`,{"data-hl-part":`area`,d:Wt(e.points,c,l,l(Math.max(o,Math.min(0,s))))}),(0,R.jsx)(`path`,{"data-hl-part":`line`,d:Ut(e.points,c,l),fill:`none`}),e.points.length===1&&e.points[0].y!==null&&(0,R.jsx)(`circle`,{"data-hl-part":`dot`,cx:c(e.points[0].x),cy:l(e.points[0].y),r:`3.5`})]},t)),p!==null&&(0,R.jsx)(`line`,{"data-hl-part":`anchor`,x1:c(p),x2:c(p),y1:X.top,y2:t-X.bottom}),u&&(0,R.jsx)(`line`,{"data-hl-part":`crosshair`,x1:c(u.x),x2:c(u.x),y1:X.top,y2:t-X.bottom}),u&&y.map((e,t)=>{let n=e.points[cn(e.points,u.x)];return n&&n.y!==null?(0,R.jsx)(`circle`,{"data-hl-part":`dot`,"data-s":$t(t),cx:c(n.x),cy:l(n.y),r:`4`},t):null})]}),tip:u?{x:c(u.x),y:X.top+30,lines:[nn(g,u.x,E,!0),...y.map((e,t)=>{let n=e.points[cn(e.points,u.x)];return`${D[t]}: ${n&&n.y!==null?Q(n.y):`no value`}`})]}:null}}})}function un(e){return(0,R.jsx)(ln,{...e,area:!0})}var dn=e=>({...yt,...e});function fn({data:e,state:t,column:n,bins:r=20,...i}){let a=dn(i.labels),o=m(),s=ie(e,(0,v.useMemo)(()=>({kind:`histogram`,column:n,bins:r}),[n,r]),wt(t,[n])),c=s.chart?.kind===`histogram`?s.chart:null,l=c&&c.min!==null&&c.max!==null?{...c,min:c.min,max:c.max}:null,u=qt(e,n),d=Yt(e,n),f=Dt(t,n),p=c?c.counts.reduce((e,t)=>e+t,0):0,h=e=>d?Bt(e,l?l.max-l.min:1,!0):Lt(e,!0),g=!!l&&!!c?.bounds&&l.edges.some((e,t)=>t>0&&e<=l.edges[t-1]),_=e=>{let t=c?.exact?c.bounds?.[e]:void 0;return t!==void 0&&t.replace(/\D/g,``).length>=16?t:void 0},y=(e,t)=>{let n=c?.exact?c.extent?.[e]:void 0;return n!==void 0&&n.replace(/\D/g,``).length>=16?n:h(t)},b=e=>g?c.bounds[e]:_(e)??h(l.edges[e]),x=e=>l?`${b(e)} to ${b(e+1)}: ${l.counts[e].toLocaleString(`en-US`)} rows`:``,S=e=>{t&&(Ot(t,n,e,!0),o(e?a.rangeSet(e.from,e.to):a.rangeCleared))},C=(e,t)=>c?.bounds?.[e]??Xt(u,c.edges[e],t),w=c?.lastClosed!==!1,T=(e,r)=>{if(!t||!l)return;let i=e===l.counts.length-1&&w,s=Dt(t,n),c=r&&s?s.from:C(e,`from`);i?S({from:c,to:C(e+1,`to`)}):(Ot(t,n,{from:c,to:C(e+1,`from`)},!1),o(a.rangeSet(b(e),b(e+1))))};return(0,R.jsx)(xt,{...i,kind:`histogram`,summary:`Histogram of ${Z(e,n)}: ${p.toLocaleString(`en-US`)} rows in ${l?.counts.length??0} bins from ${l?y(0,l.min):``} to ${l?y(1,l.max):``}.`,table:l?{head:[`From`,`To`,`Rows`],rows:l.counts.map((e,t)=>[b(t),b(t+1),e.toLocaleString(`en-US`)])}:null,status:{loading:s.loading,error:s.error,empty:!!l&&p===0,ready:!!l&&p>0},notes:l&&(l.missing>0||l.invalid>0)?[a.missingValues(l.missing+l.invalid)]:[],points:l?{count:l.counts.length,describe:x,...t?{select:T}:{}}:null,controls:t?(0,R.jsx)(Ct,{column:Z(e,n),value:f,onApply:S,labels:a,className:i.classNames?.range}):void 0,children:({width:e,height:t,active:n,hover:r,select:i})=>{let a=l.counts.length,o=J(...At(0,Math.max(...l.counts),!0),t-X.bottom,X.top),s=l.edges[0],u=l.edges[a],p=J(s,u>s?u:s+1,X.left,e-X.right),m=t=>g?X.left+(e-X.left-X.right)*t/a:p(l.edges[t]),h=e=>Number(d?Date.parse(e.length<=10?`${e}T00:00:00Z`:e):e),_=f?h(f.from):NaN,v=f?h(f.to):NaN,y=e=>{if(!f)return!0;if(g){let t=c.bounds.indexOf(f.from),n=c.bounds.indexOf(f.to);if(t>=0&&n>=0)return e>=t&&(f.open?e<n:e<=n)}let t=e===a-1&&w,n=h(C(e,`from`)),r=h(C(e+1,t?`to`:`from`));return Number.isFinite(_)&&(f.open?n<v:n<=v)&&(t?r>=_:r>_)};return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Zt,{scale:o,width:e}),!g&&(0,R.jsx)(Qt,{scale:p,width:e,y:t-X.bottom,time:d}),l.counts.map((e,s)=>{let c=m(s),l=m(s+1),u=y(s);return(0,R.jsxs)(`g`,{"data-active":n===s?``:void 0,children:[(0,R.jsx)(`rect`,{"data-hl-part":`mark`,"data-s":`1`,"data-dim":u?void 0:``,x:c+.5,y:o(e),width:Math.max(1,l-c-1),height:Math.max(0,t-X.bottom-o(e)),rx:a>60?0:2}),(0,R.jsx)(`rect`,{"data-hl-part":`hit`,x:c,y:X.top,width:Math.max(1,l-c),height:t-X.bottom-X.top,fill:`transparent`,onPointerEnter:()=>r(s),onPointerLeave:()=>r(null),onClick:e=>i(s,e.shiftKey)})]},s)})]}),tip:n!==null&&l.counts[n]!==void 0?{x:(m(n)+m(n+1))/2,y:o(l.counts[n]),lines:[`${b(n)} to ${b(n+1)}`,`${l.counts[n].toLocaleString(`en-US`)} rows`]}:null}}})}function pn({data:e,state:t,x:n,y:r,limit:i=2e3,...a}){let o=dn(a.labels),s=m(),c=(0,v.useMemo)(()=>({kind:`scatter`,x:n,y:r,limit:i}),[n,r,i]),l=wt(t,[n]),u=ie(e,c,l),d=u.chart?.kind===`scatter`?u.chart:null,f=Yt(e,n),p=Dt(t,n),h=e=>{t&&(Ot(t,n,e,!0),s(e?o.rangeSet(e.from,e.to):o.rangeCleared))},[g,_]=Jt(e,c,l),y=(0,v.useMemo)(()=>d?[...d.points].sort((e,t)=>e[0]-t[0]):[],[d]),b=y.length?y[y.length-1][0]-y[0][0]:1,x=(e,t=!0)=>f?Bt(e,b,t):Lt(e,t),S=d?[...d.sampled?[o.sampled(d.points.length,d.rows)]:[],...d.skipped>0?[o.skippedRows(d.skipped)]:[]]:[];return(0,R.jsx)(xt,{...a,kind:`scatter`,summary:`Scatter chart of ${Z(e,r)} against ${Z(e,n)}, ${d?d.points.length.toLocaleString(`en-US`):0} points${d?.sampled?` sampled from ${d.rows.toLocaleString(`en-US`)} rows`:``}.`,table:d?{head:[Z(e,n),Z(e,r)],rows:y.map(([e,t])=>[x(e),Q(t)]),total:y.length}:null,status:{loading:u.loading,error:u.error,empty:!!d&&d.points.length===0,ready:!!d&&d.points.length>0},notes:S,points:d?{count:y.length,describe:t=>`${Z(e,n)} ${x(y[t][0])}, ${Z(e,r)} ${Q(y[t][1])}`}:null,controls:t?(0,R.jsx)(Ct,{column:Z(e,n),value:p,onApply:h,labels:o,className:a.classNames?.range}):void 0,onPlotClick:t&&y.length?(t,r,i)=>{let a=J(y[0][0],y[y.length-1][0]||1,X.left,i-X.right).invert(t);g===null?(_(a),s(o.rangeStart(x(a)))):(_(null),h({from:Xt(qt(e,n),Math.min(g,a),`from`),to:Xt(qt(e,n),Math.max(g,a),`to`)}))}:void 0,onPlotMove:(e,t,n)=>{if(y.length===0)return;let r=J(y[0][0],y[y.length-1][0]||1,X.left,n-X.right).invert(e),i=0,a=y.length-1;for(;a-i>1;){let e=i+a>>1;y[e][0]<r?i=e:a=e}t(Math.abs(y[i][0]-r)<=Math.abs(y[a][0]-r)?i:a)},children:({width:t,height:i,active:a})=>{let o=y[0][0],s=y[y.length-1][0],c=y.map(e=>e[1]),[l,u]=At(Math.min(...c),Math.max(...c),!1),d=J(o,s>o?s:o+1,X.left,t-X.right),p=J(l,u,i-X.bottom,X.top),m=a===null?null:y[a];return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Zt,{scale:p,width:t}),(0,R.jsx)(Qt,{scale:d,width:t,y:i-X.bottom,time:f}),(0,R.jsx)(`g`,{"data-hl-part":`points`,"data-s":`1`,children:y.map((e,t)=>(0,R.jsx)(`circle`,{cx:d(e[0]),cy:p(e[1]),r:y.length>800?2:3},t))}),g!==null&&(0,R.jsx)(`line`,{"data-hl-part":`anchor`,x1:d(g),x2:d(g),y1:X.top,y2:i-X.bottom}),m&&(0,R.jsx)(`circle`,{"data-hl-part":`dot`,"data-s":`1`,cx:d(m[0]),cy:p(m[1]),r:`5`})]}),tip:m?{x:d(m[0]),y:p(m[1]),lines:[`${Z(e,n)}: ${x(m[0])}`,`${Z(e,r)}: ${Q(m[1])}`]}:null}}})}function mn({data:e,state:t,time:n,open:r,high:i,low:a,close:o,volume:s,bucket:c=`day`,timeZone:l=`UTC`,...u}){let d=dn(u.labels),f=m(),p=(0,v.useMemo)(()=>({kind:`ohlc`,time:n,open:r,high:i,low:a,close:o,...s?{volume:s}:{},bucket:c,timeZone:l}),[n,r,i,a,o,s,c,l]),h=wt(t,[n]),g=ie(e,p,h),_=g.chart?.kind===`ohlc`?g.chart:null,y=Dt(t,n),[b,x]=Jt(e,p,h),S=_?.candles??[],C=b!==null&&b<S.length?b:null,w=S.length?S[S.length-1].start-S[0].start:1,T=e=>Bt(e,c===`minute`||c===`hour`?36e5:864e5,!0),E=e=>{let t=S[e];return`${T(t.start)}: open ${Q(t.open)}, high ${Q(t.high)}, low ${Q(t.low)}, close ${Q(t.close)}${t.volume===null?``:`, volume ${Q(t.volume)}`}, ${t.close>=t.open?`up`:`down`}`},D=e=>{t&&(Ot(t,n,e,!0),f(e?d.rangeSet(e.from,e.to):d.rangeCleared))},O=_?[..._.invalid>0?[d.invalidRows(_.invalid)]:[],..._.missing>0?[d.skippedRows(_.missing)]:[]]:[];return(0,R.jsx)(xt,{...u,kind:`candlestick`,height:u.height??300,summary:`Candlestick chart, one candle per ${c}${l===`UTC`?``:` in ${l}`}, ${S.length.toLocaleString(`en-US`)} candles${S.length?` from ${T(S[0].start)} to ${T(S[S.length-1].start)}`:``}.`,table:_?{head:[`Period`,`Open`,`High`,`Low`,`Close`,...s?[`Volume`]:[],`Records`],rows:S.map(e=>[T(e.start),Q(e.open),Q(e.high),Q(e.low),Q(e.close),...s?[Q(e.volume)]:[],String(e.count)]),total:S.length}:null,status:{loading:g.loading,error:g.error,empty:!!_&&S.length===0,ready:!!_&&S.length>0},notes:O,points:_?{count:S.length,describe:E}:null,controls:t?(0,R.jsx)(Ct,{column:Z(e,n),value:y,onApply:D,labels:d,className:u.classNames?.range}):void 0,onPlotClick:t&&S.length?(e,r,i)=>{let a=Math.min(S.length-1,Math.max(0,Math.floor((e-X.left)/((i-X.right-X.left)/S.length))));if(C===null)x(a),f(d.rangeStart(T(S[a].start)));else{let[e,r]=[Math.min(C,a),Math.max(C,a)];x(null),Ot(t,n,{from:Vt(S[e].from),to:Vt(S[r].to)},!1),f(d.rangeSet(T(S[e].start),T(S[r].start)))}}:void 0,onPlotMove:(e,t,n)=>{if(S.length===0)return;let r=(n-X.left-X.right)/S.length;t(Math.min(S.length-1,Math.max(0,Math.floor((e-X.left)/r))))},children:({width:e,height:t,active:n})=>{let r=s?t-X.bottom-56:t-X.bottom,[i,a]=At(Math.min(...S.map(e=>e.low)),Math.max(...S.map(e=>e.high)),!1),o=J(i,a,r,X.top),c=(e-X.left-X.right)/S.length,l=Math.max(1,Math.min(18,c*.62)),u=J(0,Math.max(0,...S.map(e=>e.volume??0))||1,t-X.bottom,t-X.bottom-48),d=J(0,S.length,X.left,e-X.right),f=Math.max(1,Math.ceil(S.length/Math.max(2,Math.floor((e-X.left-X.right)/90))));return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Zt,{scale:o,width:e}),(0,R.jsx)(`line`,{"data-hl-part":`baseline`,x1:X.left,x2:e-X.right,y1:t-X.bottom,y2:t-X.bottom}),S.map((e,r)=>{let i=d(r+.5),a=e.close>=e.open,p=o(Math.max(e.open,e.close)),m=o(Math.min(e.open,e.close));return(0,R.jsxs)(`g`,{"data-hl-part":`candle`,"data-dir":a?`up`:`down`,"data-active":n===r?``:void 0,children:[C===r&&(0,R.jsx)(`rect`,{"data-hl-part":`range-mark`,x:i-c/2,y:X.top,width:c,height:t-X.bottom-X.top}),(0,R.jsx)(`line`,{"data-hl-part":`wick`,x1:i,x2:i,y1:o(e.high),y2:o(e.low)}),(0,R.jsx)(`rect`,{"data-hl-part":`body`,x:i-l/2,y:p,width:l,height:Math.max(1.5,m-p)}),s&&e.volume!==null&&(0,R.jsx)(`rect`,{"data-hl-part":`volume`,x:i-l/2,y:u(e.volume),width:l,height:Math.max(0,t-X.bottom-u(e.volume))}),r%f===0&&(0,R.jsx)(`text`,{x:i,y:t-X.bottom+18,textAnchor:`middle`,children:Bt(e.start,w)})]},e.start)})]}),tip:n!==null&&S[n]?{x:d(n+.5),y:o(S[n].close),lines:[T(S[n].start),`Open ${Q(S[n].open)}`,`High ${Q(S[n].high)}`,`Low ${Q(S[n].low)}`,`Close ${Q(S[n].close)}`,...S[n].volume===null?[]:[`Volume ${Q(S[n].volume)}`]]}:null}}})}function hn({data:e,state:t,x:n,y:r,label:i,width:a=120,height:o=28,className:s}){let c=ie(e,(0,v.useMemo)(()=>({kind:`series`,x:n,y:r,buckets:Math.max(20,Math.min(200,a))}),[n,r,a]),wt(t,[])),l=c.chart?.kind===`series`?c.chart:null,u=l?.points.filter(e=>e.y!==null)??[];if(!l||u.length===0)return(0,R.jsx)(`span`,{"data-hl":`sparkline`,role:`img`,"aria-label":`${i}: ${c.loading?`loading`:`no data`}`,className:s});let d=u.map(e=>e.x),f=u.map(e=>e.y),p=J(Math.min(...d),Math.max(...d)>Math.min(...d)?Math.max(...d):Math.min(...d)+1,2,a-2),[m,h]=[Math.min(...f),Math.max(...f)],g=J(m===h?m-1:m,m===h?h+1:h,o-3,3),_=u[u.length-1];return(0,R.jsxs)(`svg`,{"data-hl":`sparkline`,role:`img`,"aria-label":`${i}: from ${Q(u[0].y)} to ${Q(_.y)}, lowest ${Q(m)}, highest ${Q(h)}`,width:a,height:o,viewBox:`0 0 ${a} ${o}`,className:s,children:[(0,R.jsx)(`path`,{"data-hl-part":`line`,d:Ut(l.points,p,g),fill:`none`}),(0,R.jsx)(`circle`,{"data-hl-part":`dot`,cx:p(_.x),cy:g(_.y),r:`2.5`})]})}function gn({data:e,state:t,column:n,fn:r=`sum`,title:i,unit:a,trend:o,...s}){let c=dn(s.labels),l=re(e,n,wt(t,[])),u=l.stats,d=u?r===`count`?String(u.count):r===`min`?u.min:r===`max`?u.max:r===`mean`?u.mean:u.sum:null,f=i??Z(e,n),p=d===null?`–`:Number.isFinite(Number(d))?Lt(Number(d),!0):d;return(0,R.jsxs)(`figure`,{"data-hl":`stat-card`,"aria-busy":l.loading||void 0,className:s.className,children:[(0,R.jsx)(`figcaption`,{"data-hl-part":`title`,children:f}),(0,R.jsxs)(`p`,{"data-hl-part":`value`,"aria-label":`${f}: ${p}${a?` ${a}`:``}`,children:[(0,R.jsx)(`span`,{children:l.error?c.error:p}),a&&d!==null&&(0,R.jsxs)(`span`,{"data-hl-part":`unit`,children:[` `,Ht(a,12)]})]}),u&&(u.missing>0||u.invalid>0)&&(0,R.jsx)(`p`,{"data-hl-part":`note`,children:c.missingValues(u.missing+u.invalid)}),o&&(0,R.jsx)(hn,{data:e,state:t,x:o.x,y:n,label:`${f} trend`,width:160,height:32})]})}var _n=_({ColumnFilter:()=>jn,DEFAULT_WIDTH:()=>160,DataFilters:()=>Mn,DataTable:()=>Xn,MAX_PINNED:()=>6,MAX_SPACER:()=>Fn,MAX_WIDTH:()=>800,MIN_WIDTH:()=>64,checkValue:()=>Sn,defaultLabels:()=>wn,isScaled:()=>In,operatorsFor:()=>On,resolveColumns:()=>yn,rowAt:()=>Bn,scrollTopFor:()=>Vn}),vn=new Set([`number`,`integer`,`decimal`]);function yn(e,t,n={}){let r=new Set(t.hidden??e.filter(e=>n[e.key]?.hidden).map(e=>e.key)),i=new Set(t.pinned??e.filter(e=>n[e.key]?.pinned).map(e=>e.key)),a=e.filter(e=>!r.has(e.key)),o=a.filter(e=>i.has(e.key)).slice(0,6),s=a.filter(e=>!o.includes(e));return[...o,...s].map(e=>{let r=n[e.key]??{},i=t.widths?.[e.key]??r.width??160;return{column:e,config:r,header:r.header??e.header,width:Math.min(800,Math.max(64,Math.round(i))),pin:o.indexOf(e),align:r.align??(vn.has(e.type)?`end`:`start`)}})}var bn=/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/,xn=new Set([`true`,`false`,`yes`,`no`,`1`,`0`]);function Sn(e,t){let n=t.trim();if(n!==``)switch(e.type){case`integer`:return/^[+-]?\d+$/.test(n)?void 0:`Enter a whole number`;case`number`:return Number.isFinite(Number(n))&&!/^[+-]?(inf|nan)/i.test(n)?void 0:`Enter a number`;case`decimal`:{let t=e.scale??2;return RegExp(`^[+-]?\\d+${t>0?`(\\.\\d{1,${t}})?`:``}$`).test(n)?void 0:t>0?`Enter a number with at most ${t} decimal places`:`Enter a whole number`}case`boolean`:return xn.has(n.toLowerCase())?void 0:`Enter true or false`;case`date`:{let e=bn.exec(n);if(!e)return`Enter a date like 2026-01-31`;let[t,r,i]=[Number(e[1]),Number(e[2]),Number(e[3])],a=new Date(Date.UTC(t,r-1,i));return a.getUTCFullYear()===t&&a.getUTCMonth()===r-1&&a.getUTCDate()===i?void 0:`That date does not exist`}default:return}}var Cn=e=>e.toLocaleString(),wn={search:`Search`,filters:`Filters`,hideFilters:`Hide filters`,columns:`Columns`,undo:`Undo`,redo:`Redo`,exportCsv:`Export CSV`,noFile:`Choose a file to see its rows.`,reading:e=>`Reading the file, ${Math.round(e)}%`,partial:`Showing the start of the file while the rest is read.`,incomplete:e=>`${Cn(e)} ${e===1?`record was`:`records were`} left out because they could not be read.`,empty:`This file has no rows.`,noMatches:`No rows match.`,clearFilters:`Clear filters`,rowCount:(e,t)=>e===t?`${Cn(t)} rows`:`${Cn(e)} of ${Cn(t)} rows`,selected:e=>`${Cn(e)} ${e===1?`row`:`rows`} selected`,selectPage:`Select all rows on this page`,selectRow:e=>`Select row ${Cn(e)}`,selectAll:e=>`Select all ${Cn(e)} rows`,clearSelection:`Clear selection`,copy:`Copy selected rows`,copied:e=>`Copied ${Cn(e)} ${e===1?`row`:`rows`}`,sortBy:e=>`Sort by ${e}`,sortedBy:(e,t)=>`Sorted by ${e}, ${t}`,resize:e=>`Resize ${e}`,narrower:`Narrower`,wider:`Wider`,show:`Show`,pin:`Pin`,rowsPerPage:`Rows per page`,page:(e,t)=>`Page ${Cn(e)} of ${Cn(t)}`,edited:`edited`,edit:e=>`Edit ${e}`,cantEdit:`This cell cannot be edited.`,filterOperator:e=>`${e}: filter`,filterValue:e=>`${e}: value`,filterValueTo:e=>`${e}: upper value`,clearFilter:e=>`Clear the ${e} filter`,settled:(e,t,n)=>`${n?`${n}. `:``}${e===t?`${Cn(e)} rows`:`${Cn(e)} of ${Cn(t)} rows`}`,error:`The table could not be shown.`,loadingRows:`Loading rows`},Tn=[[`contains`,`contains`],[`equals`,`equals`],[`startsWith`,`starts with`],[`endsWith`,`ends with`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`]],En=[[`eq`,`equals`],[`ne`,`is not`],[`gt`,`greater than`],[`gte`,`at least`],[`lt`,`less than`],[`lte`,`at most`],[`between`,`between`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`],[`isInvalid`,`is not valid`]],Dn=[[`isTrue`,`is true`],[`isFalse`,`is false`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`]],On=e=>e===`text`?Tn:e===`boolean`?Dn:En,kn=new Set([`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),An=300;function jn({column:e,header:t=e.header,filter:n,onChange:r,labels:i,className:a,classNames:o}){let s={...wn,...i},c=On(e.type),[l,u]=(0,v.useState)(n?.op??c[0][0]),[d,f]=(0,v.useState)(n?.value??``),[p,m]=(0,v.useState)(n?.value2??``),h=(0,v.useRef)(void 0);(0,v.useEffect)(()=>()=>clearTimeout(h.current),[]);let g=(e,t,n)=>kn.has(e)?{op:e}:t.trim()===``?null:e===`between`?n.trim()===``?null:{op:e,value:t,value2:n}:{op:e,value:t},_=(e,t,n,i)=>{clearTimeout(h.current);let a=()=>r(g(e,t,n));i===0?a():h.current=setTimeout(a,i)},y=()=>{clearTimeout(h.current),f(``),m(``),r(null)},b=n!==void 0||d!==``||p!==``,x=!kn.has(l);return(0,R.jsxs)(`div`,{"data-hl-part":`filter`,className:z(a,o?.root),children:[(0,R.jsx)(`select`,{"data-hl-part":`filter-operator`,className:o?.operator,"aria-label":s.filterOperator(t),value:l,onChange:e=>{let t=e.target.value;u(t),_(t,d,p,kn.has(t)||d!==``?0:An)},children:c.map(([e,t])=>(0,R.jsx)(`option`,{value:e,children:t},e))}),x&&(0,R.jsx)(`input`,{"data-hl-part":`filter-value`,className:o?.value,type:`text`,inputMode:e.type===`text`||e.type===`date`?`text`:`decimal`,autoComplete:`off`,"aria-label":s.filterValue(t),placeholder:e.type===`date`?`2026-01-31`:void 0,value:d,onChange:e=>{f(e.target.value),_(l,e.target.value,p,An)}}),x&&l===`between`&&(0,R.jsx)(`input`,{"data-hl-part":`filter-value`,className:o?.value,type:`text`,inputMode:e.type===`date`?`text`:`decimal`,autoComplete:`off`,"aria-label":s.filterValueTo(t),placeholder:e.type===`date`?`2026-12-31`:void 0,value:p,onChange:e=>{m(e.target.value),_(l,d,e.target.value,An)}}),b&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`filter-clear`,className:o?.clear,"aria-label":s.clearFilter(t),onClick:y,children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]})}function Mn({data:e,state:t,columns:n,label:r,labels:i,className:a,classNames:o}){let s={...wn,...i},[c,l]=(0,v.useState)(0),u=e.snapshot.columns.filter(e=>!n||n.includes(e.key));return(0,R.jsxs)(`fieldset`,{"data-hl":`data-filters`,className:z(a,o?.root),children:[(0,R.jsx)(`legend`,{"data-hl-part":`legend`,className:o?.legend,children:r??s.filters}),u.map(e=>(0,R.jsxs)(`div`,{"data-hl-part":`item`,className:o?.item,children:[(0,R.jsx)(`span`,{"data-hl-part":`label`,className:o?.label,children:e.header}),(0,R.jsx)(jn,{column:e,filter:t.filters.find(t=>t.column===e.key),onChange:n=>t.setColumnFilter(e.key,n),labels:i})]},`${e.key}:${c}`)),t.filters.length>0&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`clear-all`,onClick:()=>{t.setFilters([]),l(e=>e+1)},children:s.clearFilters})]})}var Nn=20;function Pn({columns:e,state:t,configs:n,onChange:r,labels:i,className:a}){let[o,s]=(0,v.useState)(!1),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useId)(),d=yn(e,{...t,hidden:[]},n),f=new Set(t.hidden??e.filter(e=>n[e.key]?.hidden).map(e=>e.key)),p=new Set(t.pinned??e.filter(e=>n[e.key]?.pinned).map(e=>e.key)),m=e.length-f.size;(0,v.useEffect)(()=>{if(!o)return;let e=e=>{c.current&&!c.current.contains(e.target)&&s(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[o]);let h=e=>r({hidden:[...f],pinned:[...p],...t.widths?{widths:t.widths}:{},...e}),g=(e,t,n)=>{let r=new Set(e);return n?r.add(t):r.delete(t),[...r]},_=(e,n,r)=>h({widths:{...t.widths,[e]:Math.min(800,Math.max(64,n+r))}});return(0,R.jsxs)(`div`,{"data-hl-part":`columns-menu`,className:z(a),ref:c,onKeyDown:e=>{e.key===`Escape`&&o&&(e.stopPropagation(),s(!1),l.current?.focus())},children:[(0,R.jsx)(`button`,{ref:l,type:`button`,"data-hl-part":`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>s(!o),children:i.columns}),(0,R.jsx)(`div`,{id:u,role:`group`,"aria-label":i.columns,"data-hl-part":`menu`,hidden:!o,children:(0,R.jsx)(`ul`,{"data-hl-part":`menu-list`,children:d.map(e=>{let t=e.column.key,n=f.has(t);return(0,R.jsxs)(`li`,{"data-hl-part":`menu-item`,children:[(0,R.jsxs)(`label`,{"data-hl-part":`menu-show`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,"aria-label":`${i.show} ${e.header}`,checked:!n,disabled:!n&&m===1,onChange:e=>h({hidden:g(f,t,!e.target.checked)})}),(0,R.jsx)(`span`,{children:e.header})]}),!n&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`label`,{"data-hl-part":`menu-pin`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,"aria-label":`${i.pin} ${e.header}`,checked:p.has(t),disabled:!p.has(t)&&p.size>=6,onChange:e=>h({pinned:g(p,t,e.target.checked)})}),(0,R.jsx)(`span`,{children:i.pin})]}),(0,R.jsxs)(`span`,{"data-hl-part":`menu-width`,children:[(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,disabled:e.width<=64,"aria-label":`${i.narrower}: ${e.header}`,onClick:()=>_(t,e.width,-Nn),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`−`})}),(0,R.jsxs)(`output`,{"aria-label":e.header,children:[e.width,`px`]}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,disabled:e.width>=800,"aria-label":`${i.wider}: ${e.header}`,onClick:()=>_(t,e.width,Nn),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`+`})})]})]})]},t)})})})]})}var Fn=1e7,In=({total:e,rowHeight:t})=>e*t>Fn;function Ln(e){let t=Math.min(e.total*e.rowHeight,Fn);return Math.max(t+e.header,e.body+e.header)}var Rn=e=>Math.max(0,Ln(e)-e.body-e.header),zn=e=>e.body/e.rowHeight;function Bn(e,t){if(t.total<=0)return{first:0,offset:0};let n=Math.max(0,t.total-zn(t));if(!In(t)){let r=Math.min(Math.max(0,e),Rn(t)),i=Math.min(Math.floor(r/t.rowHeight),t.total-1);return{first:i,offset:i===Math.floor(n)&&r>=Rn(t)?Math.max(0,(n-i)*t.rowHeight):r-i*t.rowHeight}}let r=Rn(t),i=r===0?0:Math.min(1,Math.max(0,e/r));return{first:Math.min(t.total-1,Math.floor(i*n)),offset:0}}function Vn(e,t){let n=Math.max(0,t.total-zn(t)),r=Math.min(Math.max(0,e),n);return In(t)?n===0?0:Math.round(r/n*Rn(t)):Math.min(r*t.rowHeight,Rn(t))}function Hn(e,t,n){let{first:r}=Bn(t,n),i=Math.max(1,Math.floor(zn(n)));return e>=r&&e<r+i?null:Vn(e<r?e:e-i+1,n)}var Un=typeof window>`u`?v.useEffect:v.useLayoutEffect,Wn=44,Gn=25,Kn=1e3,qn=500,Jn=e=>e.length>Kn?`${e.slice(0,Kn)}\u2026`:e;function Yn(e,t,n){let r=e.sort[0];return r?n.sortedBy(t.get(r.column)??r.column,r.direction===`desc`?`descending`:`ascending`):``}function Xn({data:e,label:t,state:n,initialState:r,columns:i={},columnState:a,defaultColumnState:o,onColumnStateChange:s,mode:c=`pages`,pageSizes:l=[25,50,100,200],rowHeight:u=40,editable:d=!1,selectable:f=!1,toolbar:p=!0,exportName:h=`export.csv`,labels:g,className:_,classNames:y}){let b={...wn,...g},x=xe({pageSize:l[1]??l[0]??50,...r}),S=n??x,C=ge(e),w=m(),{snapshot:T}=e,E=c===`scroll`,D=p===!0?{search:!0,filters:!0,columns:!0,export:!0}:p===!1?{}:p,[O,k]=(0,v.useState)(o??{}),A=a??O,j=e=>{a===void 0&&k(e),s?.(e)},M=yn(T.columns,A,i),N=M.map(e=>e.column.key),P=new Map(M.map(e=>[e.column.key,e.header])),F=M.filter(e=>e.pin>=0).length,I=(0,v.useRef)(null),ee=(0,v.useRef)(null),L=(0,v.useRef)(null),te=(0,v.useRef)(null),re=(0,v.useRef)(null),ie=(0,v.useRef)(null),ae=(0,v.useRef)(null),[oe,se]=(0,v.useState)({client:0,header:0}),[ce,le]=(0,v.useState)(0),[ue,de]=(0,v.useState)(0),[fe,pe]=(0,v.useState)(!1),[me,he]=(0,v.useState)(0),_e=Math.max(u,(oe.client||400)-oe.header),ve={total:ue||T.rowCount,rowHeight:u,body:_e,header:oe.header},{first:ye,offset:be}=E?Bn(ce,ve):{first:S.offset,offset:0},Se=Math.ceil(zn(ve))+1,B;if(E){let e=Math.max(0,Math.floor(ye/Gn)*Gn-Gn),t=Math.max(e+Gn*4,(Math.floor((ye+Se)/Gn)+2)*Gn);B={offset:e,limit:Math.min(1e4,t-e),columns:N}}else B={offset:S.offset,limit:S.pageSize,columns:N};let V=ne(e,S.query,B);V.result&&V.total!==ue&&de(V.total);let H=V.result?V.total:T.rowCount,we=new Map(V.columns.map((e,t)=>[e,t])),Te=[];if(V.result){if(E)for(let e=ye;e<Math.min(H,ye+Se);e++)Te.push({index:e,row:V.rows[e-V.result.offset]});else V.rows.forEach((e,t)=>Te.push({index:V.result.offset+t,row:e}))}let[De,Oe]=(0,v.useState)(null),[U,ke]=(0,v.useState)(null),W=(0,v.useRef)(null),Ae=(0,v.useRef)(0),je=(0,v.useRef)(null),G=d,Me=f?-1:0,Ne=De&&Te.some(e=>e.index===De.row)?De.row:Te[0]?.index,Pe=De?.col??Me,Fe=(0,v.useRef)(ve),Ie=(0,v.useRef)(ce);(0,v.useEffect)(()=>{Fe.current=ve,Ie.current=ce});let K=(e,t)=>{let n=Math.min(Math.max(0,e),Math.max(0,H-1)),r=Math.min(Math.max(Me,t),M.length-1);if(Oe({row:n,col:r}),je.current={row:n,col:r},E){let e=Hn(n,Ie.current,Fe.current);e!==null&&ee.current&&(ee.current.scrollTop=e)}else{let e=Math.floor(n/S.pageSize);e!==S.page&&S.setPage(e)}};(0,v.useEffect)(()=>{let e=je.current;if(!e||!I.current)return;let t=I.current.querySelector(`[data-cell="${e.row}:${e.col}"]`);t&&(je.current=null,(e.col===-1?t.querySelector(`input`):t)?.focus())}),(0,v.useEffect)(()=>{let e=ee.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>se({client:e.clientHeight,header:ie.current?.offsetHeight??0}));return t.observe(e),ie.current&&t.observe(ie.current),()=>t.disconnect()},[fe,E]),Un(()=>{let e=re.current,t=I.current;if(!e||!t)return;let n=f?Wn:0,r=[];M.forEach((t,i)=>{let a=e.querySelector(`col[data-w="${i}"]`);a&&(a.style.width=`${t.width}px`),t.pin>=0&&(r[t.pin]=n),n+=t.width}),e.style.width=`${n}px`,r.forEach((e,n)=>t.style.setProperty(`--hl-pin-${n}`,`${e}px`)),t.style.setProperty(`--hl-row-height`,`${u}px`)},[M.map(e=>e.width).join(`,`),f,u,fe]),Un(()=>{E&&(te.current&&(te.current.style.height=`${Ln(ve)}px`),L.current&&(L.current.style.height=`${oe.client||400}px`),ae.current&&(ae.current.style.transform=be>0?`translateY(${-be}px)`:``))});let Le=(0,v.useRef)(e.source);Un(()=>{let t=Le.current;Le.current=e.source,t&&t!==e.source&&(Oe(null),ke(null),de(0),le(0),je.current=null,ee.current&&(ee.current.scrollTop=0),n?n.clearSelection():x.reset())},[e.source]);let Re=JSON.stringify(S.query),ze=(0,v.useRef)(Re);(0,v.useEffect)(()=>{ze.current!==Re&&(ze.current=Re,ee.current&&E&&(ee.current.scrollTop=0))},[Re,E]);let Be=(0,v.useRef)(Re);(0,v.useEffect)(()=>{if(V.loading||V.stale||T.status!==`ready`)return;let e=`${Re}:${V.total}`;if(Be.current===e||Be.current===Re){Be.current=e;return}let t=setTimeout(()=>{Be.current=e,w(b.settled(V.total,T.rowCount,Yn(S,P,b)))},qn);return()=>clearTimeout(t)},[Re,V.total,V.loading,V.stale,T.status]);let Ve=(0,v.useRef)({start:!1,half:!1,done:!1});(0,v.useEffect)(()=>{let e=Ve.current;T.status===`opening`&&e.done&&Object.assign(e,{start:!1,half:!1,done:!1}),T.status===`opening`&&!e.start?(e.start=!0,w(b.reading(0))):T.status===`opening`&&T.progress>=.5&&!e.half?(e.half=!0,w(b.reading(50))):T.status===`ready`&&e.start&&!e.done&&(e.done=!0,w(b.settled(T.rowCount,T.rowCount,``)))},[T.status,T.progress>=.5]);let q=Te.flatMap(e=>e.row?[e.row.id]:[]),He=q.length>0&&q.every(e=>S.selection.isSelected(e)),Ue=q.some(e=>S.selection.isSelected(e)),We=S.selection.count(H),Ge=(0,v.useRef)(null);(0,v.useEffect)(()=>{Ge.current&&(Ge.current.indeterminate=Ue&&!He)},[Ue,He]);let Ke=(0,v.useRef)(0);(0,v.useEffect)(()=>{Ke.current!==We&&(Ke.current=We,w(We===0?b.clearSelection:b.selected(We)))},[We]);let qe=async()=>{let e=Te.flatMap(e=>e.row&&S.selection.isSelected(e.row.id)?[e.row]:[]),t=[M.map(e=>e.header).join(`	`),...e.map(e=>M.map(t=>(e.cells[we.get(t.column.key)??-1]??``).replace(/[\t\r\n]+/g,` `)).join(`	`))];await navigator.clipboard?.writeText(t.join(`
`)),w(b.copied(e.length))},Je=U&&U.source===e.source&&U.query===S.query?U:null,Ye=e=>M.findIndex(t=>t.column.key===e.key);Un(()=>{if(W.current=U,!U)return;let t=V.result&&!V.loading&&!V.stale;(U.source!==e.source||U.query!==S.query||Ye(U)<0||t&&!U.saving&&!Te.some(e=>e.row?.id===U.row.id))&&ke(null)});let Xe=e=>d&&e.config.editable!==!1,Ze=(t,n)=>{let r=M[n];if(!r||!t.row||!Xe(r)||Je?.saving||Je&&Je.row.id===t.row.id&&Je.key===r.column.key)return;let i=t.row.cells[we.get(r.column.key)??-1]??``;Oe({row:t.index,col:n}),ke({id:++Ae.current,source:e.source,query:S.query,row:t.row,index:t.index,key:r.column.key,draft:i,original:i})},Qe=e=>{Je&&e&&(je.current={row:Je.index,col:Ye(Je)}),ke(null)},$e=async t=>{let n=Ye(t),r=M[n],i=e=>e?.id===t.id;if(!r||t.source!==e.source||t.query!==S.query)return ke(e=>i(e)?null:e);if(t.draft===t.original)return Qe(!0);let a=Sn(r.column,t.draft)??r.config.validate?.(t.draft,t.row);if(a)return ke(e=>i(e)?{...t,error:a}:e);ke({...t,saving:!0,error:void 0});try{await C.apply([{row:t.row.row,column:r.column.key,value:t.draft,expected:t.original}]),w(`${b.edit(r.header)}: ${t.draft===``?``:t.draft}`),i(W.current)&&(je.current={row:t.index,col:n}),ke(e=>i(e)?null:e)}catch(e){let n=e.code,r=e.message;ke(e=>i(e)?{...t,saving:!1,error:n===`stale`?`${r}`:r}:e)}},et=e=>{let t=e.target,n=t.closest(`[data-cell]`);if(!n||t.dataset.hlPart===`editor`)return;let[r,i]=n.dataset.cell.split(`:`),a=Number(r),o=Number(i),s=E?Math.max(1,Math.floor(zn(ve))):Math.max(1,Te.length),c=e.key,l=e.ctrlKey||e.metaKey,u=Te.find(e=>e.index===a),d=!0;l&&(c===`z`||c===`Z`)?e.shiftKey?C.redo().then(()=>w(b.redo)):C.undo().then(()=>w(b.undo)):l&&c===`y`?C.redo().then(()=>w(b.redo)):c===`ArrowDown`?K(a+1,o):c===`ArrowUp`?K(a-1,o):c===`ArrowRight`?K(a,o+(getComputedStyle(n).direction===`rtl`?-1:1)):c===`ArrowLeft`?K(a,o+(getComputedStyle(n).direction===`rtl`?1:-1)):c===`PageDown`?K(a+s,o):c===`PageUp`?K(a-s,o):c===`Home`?K(l?0:a,Me):c===`End`?K(l?H-1:a,M.length-1):(c===`Enter`||c===`F2`)&&u&&o>=0?M[o]&&Xe(M[o])?Ze(u,o):w(b.cantEdit):d=!1,d&&e.preventDefault()},tt=(e,t)=>{e.preventDefault();let n=e.currentTarget;n.setPointerCapture(e.pointerId);let r=e.clientX,i=t.width,a=I.current&&getComputedStyle(I.current).direction===`rtl`?-1:1,o=e=>j({...A,widths:{...A.widths,[t.column.key]:Math.min(800,Math.max(64,Math.round(i+a*(e.clientX-r))))}}),s=()=>{n.removeEventListener(`pointermove`,o),n.removeEventListener(`pointerup`,s),n.removeEventListener(`pointercancel`,s)};n.addEventListener(`pointermove`,o),n.addEventListener(`pointerup`,s),n.addEventListener(`pointercancel`,s)},nt=e=>{let t={...A.widths};delete t[e.column.key],j({...A,widths:t})},[rt,it]=(0,v.useState)(0),at=(0,v.useRef)(void 0);(0,v.useEffect)(()=>()=>clearTimeout(at.current),[]);let ot=()=>{S.setFilters([]),S.setSearch(``),he(e=>e+1),it(e=>e+1)},st=async()=>{let t=e.source?.export?.(S.query,{format:`csv`,columns:N});if(!t)return;let n=await new Response(t).blob(),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=h,r.click(),URL.revokeObjectURL(r.href)},ct=(0,v.useId)(),lt=fe?2:1,ut=V.error??(T.status===`error`?Error(T.error?.message??b.error):null),dt=e.source!==null,ft=dt&&!V.result&&!ut,pt=S.filters.length>0||S.search!==``,mt=T.issues.counts,ht=T.incomplete?Object.values(mt).reduce((e,t)=>e+(t??0),0):0,gt=Math.max(1,Math.ceil(H/S.pageSize)),_t=(e,t)=>({"data-cell":`${t}:${e}`,...G?{tabIndex:Ne===t&&Pe===e?0:-1}:{}}),vt=e=>e.pin>=0?{"data-pin":e.pin,...e.pin===F-1?{"data-pin-last":``}:{}}:{},yt=F>0?{"data-pin":`select`}:{},bt=e=>{let t=e.row,n=e.index+1;return(0,R.jsxs)(`tr`,{"data-hl-part":`row`,className:y?.row,"aria-rowindex":lt+n,"aria-selected":f&&t?S.selection.isSelected(t.id):void 0,"data-placeholder":t?void 0:``,children:[f&&(0,R.jsx)(`td`,{"data-hl-part":`cell`,"data-kind":`select`,...yt,...G?_t(-1,e.index):{},children:t&&(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,tabIndex:G?-1:void 0,"aria-label":b.selectRow(n),checked:S.selection.isSelected(t.id),onChange:()=>S.toggleSelected(t.id)})}),M.map((r,i)=>{let a=t?t.cells[we.get(r.column.key)??-1]??``:``,o=t?.edited?.includes(we.get(r.column.key)??-1),s=Je&&t&&Je.row.id===t.id&&Je.key===r.column.key?Je:null;return(0,R.jsx)(`td`,{"data-hl-part":`cell`,className:y?.cell,"data-align":r.align===`start`?void 0:r.align,"data-edited":o?``:void 0,"data-editing":s?``:void 0,"data-editable":G&&Xe(r)?``:void 0,...vt(r),...G?_t(i,e.index):{},onDoubleClick:G&&t?()=>Ze(e,i):void 0,onClick:G?()=>Oe({row:e.index,col:i}):void 0,children:s?(0,R.jsx)(Zn,{edit:s,label:`${b.edit(r.header)}, ${b.selectRow(n).replace(/^\D+/,`row `)}`,onChange:e=>ke({...s,draft:e,error:void 0}),onCommit:()=>void $e(s),onCancel:()=>Qe(!0)}):t?(0,R.jsxs)(R.Fragment,{children:[r.config.render?r.config.render(a,t):Jn(a),o&&(0,R.jsxs)(`span`,{"data-hl-part":`visually-hidden`,children:[` (`,b.edited,`)`]})]}):null},r.column.key)})]},t?.id??`gap-${e.index}`)},xt=D.search||D.filters||D.columns||D.export||d;return(0,R.jsxs)(`div`,{"data-hl":`table`,ref:I,className:z(_,y?.root),"data-mode":c,"data-busy":V.loading||V.stale||T.status===`opening`?``:void 0,children:[xt&&(0,R.jsxs)(`div`,{role:`toolbar`,"aria-label":`${t}: tools`,"data-hl-part":`toolbar`,className:y?.toolbar,children:[D.search&&(0,R.jsx)(`input`,{type:`search`,"data-hl-part":`search`,className:y?.search,"aria-label":b.search,placeholder:`${b.search}\u2026`,autoComplete:`off`,defaultValue:S.search,disabled:!dt,onChange:e=>{let t=e.target.value;clearTimeout(at.current),at.current=setTimeout(()=>S.setSearch(t),300)}},rt),D.filters&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,"aria-pressed":fe,disabled:!dt,onClick:()=>pe(!fe),children:fe?b.hideFilters:b.filters}),D.columns&&dt&&(0,R.jsx)(Pn,{columns:T.columns,state:A,configs:i,onChange:j,labels:b,className:y?.button}),d&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!C.canUndo||C.busy,onClick:()=>void C.undo().then(()=>w(b.undo)),children:b.undo}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!C.canRedo||C.busy,onClick:()=>void C.redo().then(()=>w(b.redo)),children:b.redo})]}),D.export&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!dt||T.status!==`ready`||!e.source?.export,onClick:()=>void st(),children:b.exportCsv}),dt&&(0,R.jsx)(`p`,{"data-hl-part":`count`,className:y?.count,children:b.rowCount(H,T.rowCount)})]}),T.status===`opening`&&dt&&(0,R.jsxs)(`div`,{"data-hl-part":`notice`,className:y?.notice,children:[(0,R.jsx)(Ce,{label:b.reading(T.progress*100),value:T.progress*100,showValue:!1}),V.partial&&(0,R.jsx)(`p`,{children:b.partial})]}),ht>0&&T.status===`ready`&&(0,R.jsx)(`p`,{"data-hl-part":`notice`,className:y?.notice,children:b.incomplete(ht)}),ut&&(0,R.jsxs)(`div`,{role:`alert`,"data-hl-part":`notice`,"data-kind":`error`,className:y?.notice,children:[b.error,` `,ut.message]}),f&&We>0&&(0,R.jsxs)(`div`,{"data-hl-part":`selection`,className:y?.selection,children:[(0,R.jsx)(`span`,{children:b.selected(We)}),He&&!S.selection.all&&H>q.length&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>S.selectAll(),children:b.selectAll(H)}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>void qe(),children:b.copy}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>S.clearSelection(),children:b.clearSelection})]}),(0,R.jsx)(`div`,{ref:ee,"data-hl-part":`scroller`,className:y?.scroller,onScroll:E?e=>le(e.currentTarget.scrollTop):void 0,tabIndex:E&&!G?0:void 0,role:E&&!G?`region`:void 0,"aria-label":E&&!G?t:void 0,children:(0,R.jsx)(`div`,{ref:te,"data-hl-part":`spacer`,hidden:!E&&void 0,"data-off":E?void 0:``,children:(0,R.jsx)(`div`,{ref:L,"data-hl-part":`layer`,"data-off":E?void 0:``,children:(0,R.jsxs)(`table`,{ref:re,"data-hl-part":`table`,className:y?.table,role:G?`grid`:void 0,"aria-label":t,"aria-rowcount":lt+H,"aria-colcount":M.length+ +!!f,"aria-busy":V.loading||V.stale||T.status===`opening`?!0:void 0,"aria-multiselectable":G&&f?!0:void 0,children:[(0,R.jsxs)(`colgroup`,{children:[f&&(0,R.jsx)(`col`,{"data-w":`select`}),M.map((e,t)=>(0,R.jsx)(`col`,{"data-w":t},e.column.key))]}),(0,R.jsxs)(`thead`,{ref:ie,"data-hl-part":`head`,className:y?.head,children:[(0,R.jsxs)(`tr`,{"aria-rowindex":1,children:[f&&(0,R.jsx)(`th`,{scope:`col`,"data-hl-part":`header-cell`,"data-kind":`select`,...yt,children:(0,R.jsx)(`input`,{ref:Ge,type:`checkbox`,"data-hl-part":`check`,"aria-label":b.selectPage,checked:He,disabled:q.length===0,onChange:()=>S.setSelected(q,!He)})}),M.map(e=>{let t=S.sort.findIndex(t=>t.column===e.column.key),n=t>=0?S.sort[t].direction:void 0,r=e.config.sortable!==!1;return(0,R.jsxs)(`th`,{scope:`col`,"data-hl-part":`header-cell`,className:y?.headerCell,"data-align":e.align===`start`?void 0:e.align,"aria-sort":t<0?void 0:n===`desc`?`descending`:`ascending`,...vt(e),children:[r?(0,R.jsxs)(`button`,{type:`button`,"data-hl-part":`sort`,className:y?.sort,"aria-label":void 0,onClick:t=>S.toggleSort(e.column.key,{additive:t.shiftKey}),title:b.sortBy(e.header),children:[(0,R.jsx)(`span`,{"data-hl-part":`header-text`,children:e.header}),(0,R.jsxs)(`span`,{"data-hl-part":`sort-mark`,"aria-hidden":`true`,children:[t<0?``:n===`desc`?`▼`:`▲`,S.sort.length>1&&t>=0?t+1:``]})]}):(0,R.jsx)(`span`,{"data-hl-part":`header-text`,children:e.header}),(0,R.jsx)(`span`,{"data-hl-part":`resize`,"aria-hidden":`true`,onPointerDown:t=>tt(t,e),onDoubleClick:()=>nt(e)})]},e.column.key)})]}),fe&&(0,R.jsxs)(`tr`,{"aria-rowindex":2,"data-hl-part":`filter-row`,children:[f&&(0,R.jsx)(`td`,{"data-kind":`select`,...yt}),M.map(e=>e.config.filterable===!1?(0,R.jsx)(`td`,{...vt(e)},e.column.key):(0,R.jsx)(`td`,{...vt(e),children:(0,R.jsx)(jn,{column:e.column,header:e.header,filter:S.filters.find(t=>t.column===e.column.key),onChange:t=>S.setColumnFilter(e.column.key,t),labels:g})},`${e.column.key}:${me}`))]})]}),(0,R.jsxs)(`tbody`,{ref:ae,onKeyDown:G?et:void 0,children:[ft&&Array.from({length:6},(e,t)=>(0,R.jsx)(`tr`,{"data-hl-part":`row`,"data-placeholder":``,"aria-hidden":`true`,children:(0,R.jsx)(`td`,{colSpan:M.length+ +!!f})},t)),Te.map(bt),dt&&V.result&&H===0&&T.status===`ready`&&!ut&&(0,R.jsx)(`tr`,{"aria-rowindex":lt+1,children:(0,R.jsx)(`td`,{colSpan:M.length+ +!!f,"data-hl-part":`empty`,className:y?.empty,children:pt?(0,R.jsxs)(R.Fragment,{children:[b.noMatches,` `,(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:ot,children:b.clearFilters})]}):b.empty})}),!dt&&(0,R.jsx)(`tr`,{children:(0,R.jsx)(`td`,{colSpan:Math.max(1,M.length),"data-hl-part":`empty`,className:y?.empty,children:b.noFile})})]})]})})})}),!E&&dt&&H>0&&(0,R.jsxs)(`div`,{"data-hl-part":`footer`,className:y?.footer,children:[(0,R.jsxs)(`label`,{"data-hl-part":`page-size`,children:[(0,R.jsx)(`span`,{children:b.rowsPerPage}),(0,R.jsx)(`select`,{value:S.pageSize,onChange:e=>S.setPageSize(Number(e.target.value)),children:(l.includes(S.pageSize)?l:[...l,S.pageSize].sort((e,t)=>e-t)).map(e=>(0,R.jsx)(`option`,{value:e,children:e},e))})]}),(0,R.jsx)(Ee,{page:S.page+1,pageCount:gt,label:`${t}: pages`,onPageChange:e=>{S.setPage(e-1),w(b.page(e,gt))}})]}),(0,R.jsx)(`span`,{id:ct,hidden:!0})]})}function Zn({edit:e,label:t,onChange:n,onCommit:r,onCancel:i}){let a=(0,v.useRef)(null),o=(0,v.useId)();return(0,v.useEffect)(()=>{a.current?.focus(),a.current?.select()},[]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`input`,{ref:a,"data-hl-part":`editor`,type:`text`,autoComplete:`off`,"aria-label":t,"aria-invalid":e.error?!0:void 0,"aria-describedby":e.error?o:void 0,"aria-busy":e.saving?!0:void 0,readOnly:e.saving,value:e.draft,onChange:e=>n(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),r()):e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key===`Tab`&&r()},onBlur:()=>{!e.error&&!e.saving&&r()}}),e.error&&(0,R.jsx)(`span`,{id:o,role:`alert`,"data-hl-part":`editor-error`,children:e.error})]})}var Qn=[{value:`small`,label:`5,000 rows`,rows:5e3},{value:`medium`,label:`100,000 rows`,rows:1e5},{value:`large`,label:`500,000 rows`,rows:5e5}],$n=[`Austin`,`Berlin`,`Cairo`,`Delhi`,`Lagos`,`Lima`,`Lisbon`,`Osaka`,`Paris`,`Seoul`,`Sydney`,`Toronto`],er=[`Books`,`Games`,`Garden`,`Home`,`Music`,`Outdoors`,`Toys`,`Wellness`],tr=[`Web`,`Store`,`App`],nr=[`Paid`,`Paid`,`Paid`,`Shipped`,`Shipped`,`Pending`,`Returned`],rr={id:`integer`,date:`date`,quantity:`integer`,unit_price:{type:`decimal`,scale:2},discount:`number`,amount:`number`,rating:`integer`,express:`boolean`};function ir(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ar=864e5,or=Date.UTC(2025,0,1),sr=718,cr=(e,t)=>t[Math.floor(e()*t.length)];function lr(e,t){let n=Math.floor(t()*sr),r=new Date(or+n*ar).getUTCMonth(),i=1+.35*Math.sin((r-2)/12*Math.PI*2)+(r===11?.35:0),a=cr(t,er),o=1+Math.floor(t()**2*11),s=Math.round((4+t()**1.6*96+er.indexOf(a)*3)*100),c=t()<.35?Math.round(t()*30)/100:0,l=Math.round(s/100*o*(1-c)*(.85+n/sr*.4)*i*100)/100,u=cr(t,nr);return{id:e+1,date:new Date(or+n*ar).toISOString().slice(0,10),city:cr(t,$n),category:a,channel:cr(t,tr),customer:`Customer ${1+Math.floor(t()*9e3)}`,status:u,quantity:o,unit_price:(s/100).toFixed(2),discount:c,amount:l,rating:u===`Returned`||t()<.2?``:1+Math.floor(t()*5),express:t()<.18}}var ur=[`id`,`date`,`city`,`category`,`channel`,`customer`,`status`,`quantity`,`unit_price`,`discount`,`amount`,`rating`,`express`],dr=e=>ur.map(t=>e[t]).join(`,`)+`
`,fr=()=>new Promise(e=>setTimeout(e,0));async function pr(e,t,n){let r=ir(7),i=[],a=2e4;t===`json`?i.push(`[`):t===`csv`&&i.push(ur.join(`,`)+`
`);for(let o=0;o<e;o+=a){if(n?.aborted)throw new DOMException(`Cancelled`,`AbortError`);let s=``;for(let n=o;n<Math.min(e,o+a);n++){let e=lr(n,r);s+=t===`csv`?dr(e):t===`ndjson`?JSON.stringify(e)+`
`:(n?`,`:``)+JSON.stringify(e)}i.push(s),await fr()}t===`json`&&i.push(`]`);let o=t===`csv`?`text/csv`:t===`json`?`application/json`:`application/x-ndjson`;return new File(i,`orders.${t}`,{type:o})}var mr={time:`date`,open:`number`,high:`number`,low:`number`,close:`number`,volume:`integer`};function hr(){let e=ir(11),t=100,n=[`time,open,high,low,close,volume
`];for(let r=0;r<sr;r++){let i=new Date(or+r*ar),a=i.getUTCDay();if(a===0||a===6)continue;let o=e()<.03?(e()-.5)*8:0;for(let r=0;r<13;r++){let a=870+r*30,s=t,c=Math.max(5,s+(e()-.485)*1.1+(r===0?o:0)),l=Math.max(s,c)+e()*.6,u=Math.min(s,c)-e()*.6,d=`${i.toISOString().slice(0,10)}T${String(Math.floor(a/60)).padStart(2,`0`)}:${String(a%60).padStart(2,`0`)}:00Z`;n.push(`${d},${s.toFixed(2)},${l.toFixed(2)},${u.toFixed(2)},${c.toFixed(2)},${Math.floor(2e4+e()*9e4*(1+Math.abs(c-s)))}\n`),t=c}}return new File(n,`prices.csv`,{type:`text/csv`})}var[gr,_r]=t(`Showcase`),vr=Qn.map(({value:e,label:t})=>({value:e,label:t})),yr=e=>Qn.some(t=>t.value===e);function br({children:e,allowOwn:t=!1}){let[r,i]=l(`hooklink-sample-size`,`small`),[a,o]=(0,v.useState)([]),s=(Qn.find(e=>e.value===r)??Qn[0]).rows,c=t&&a.length>0,u=n(e=>c?Promise.resolve(null):pr(s,`csv`,e),[s,c]),d=N(c?a:u.data?[u.data]:null,c?{idColumn:void 0}:{columns:rr,idColumn:`id`});return(0,R.jsx)(gr,{value:{data:d,size:r,setSize:i,isSample:!c,building:!c&&u.loading,ownFiles:a,setOwnFiles:o,allowOwn:t},children:e})}function xr(){let{data:e,size:t,setSize:n,building:r,isSample:i,ownFiles:a,setOwnFiles:o,allowOwn:s}=_r(),{status:c,progress:l,rowCount:u,columns:d}=e.snapshot,f=r||c===`opening`,p=r?0:Math.round(l*100);return(0,R.jsxs)(`section`,{className:`source-panel lib`,"data-hl-theme":`dark`,"aria-label":`Data source`,children:[(0,R.jsxs)(`div`,{className:`source-controls`,children:[(0,R.jsx)(K,{label:`Sample size`,hint:`Built in your browser and read by a worker. Nothing is uploaded.`,options:vr,value:t,disabled:!i,onValueChange:e=>yr(e)&&n(e)}),s&&(0,R.jsx)(_t,{label:`Or open your own file`,hint:`CSV, TSV, NDJSON or JSON. It stays on your computer.`,accept:`.csv,.tsv,.json,.ndjson,.jsonl`,multiple:!0,files:a,onFilesChange:o})]}),(0,R.jsx)(`div`,{className:`source-status`,role:`status`,children:f?(0,R.jsx)(Ce,{label:r?`Building the sample`:`Reading the file`,value:p}):c===`error`?(0,R.jsx)(`p`,{className:`error`,children:e.snapshot.error?.message??`The file could not be opened.`}):(0,R.jsxs)(`p`,{children:[(0,R.jsx)(`strong`,{children:u.toLocaleString()}),` rows, `,(0,R.jsx)(`strong`,{children:d.length}),` columns,`,` `,i?`built-in sample`:`${a.length} file${a.length===1?``:`s`} of yours`]})})]})}var Sr=_({AbortError:()=>b,DataError:()=>y,MemoryBudgetError:()=>x,WorkerSource:()=>E,WorkerTerminatedError:()=>S,createDataSource:()=>O,createWorkerTransport:()=>D}),Cr=[{from:`@koiwu/react-hooklink`,values:Object.keys(d),types:[`Form`]},{from:`@koiwu/react-hooklink-ui/forms`,values:Object.keys(Oe),types:[`ComboboxOption`,`StepItem`]},{from:`@koiwu/react-hooklink-ui/table`,values:Object.keys(_n),types:[`ColumnConfig`,`ColumnState`]},{from:`@koiwu/react-hooklink-ui/charts`,values:Object.keys(vt),types:[]},{from:`@koiwu/react-hooklink-data/react`,values:Object.keys(k),types:[`UseDataSource`,`UseDataViewState`,`DataRow`,`Filter`,`Patch`,`Query`,`SortSpec`,`ChartSpec`]},{from:`@koiwu/react-hooklink-data`,values:Object.keys(Sr),types:[`Column`,`DataSource`]}],wr=[`CSSProperties`,`Fragment`,`memo`,`useCallback`,`useEffect`,`useId`,`useMemo`,`useRef`,`useState`,`FormEvent`,`ReactNode`],Tr=new Set([`CSSProperties`,`FormEvent`,`ReactNode`]);function Er(e){let t={};for(let n of e)for(let[,e,r]of n.matchAll(/\/\/ #region (.+)\n([\s\S]*?)\n\/\/ #endregion/g))for(let n of e.split(` `))(t[n]??=[]).push(r.trim());let n={};for(let[e,r]of Object.entries(t)){let t=r.join(`

`).replace(/^function (\w+)\(/m,`export function $1(`),i=e=>e.filter(e=>RegExp(`\\b${e}\\b`).test(t)),a=new Set,o=[],s=i(wr);s.length&&o.push(`import { ${s.map(e=>Tr.has(e)?`type ${e}`:e).join(`, `)} } from 'react';`);for(let e of Cr){let t=[...i(e.values).filter(e=>!a.has(e)),...i(e.types).filter(e=>!a.has(e)).map(e=>`type ${e}`)];t.forEach(e=>a.add(e.replace(`type `,``))),t.length&&o.push(`import { ${t.join(`, `)} } from '${e.from}';`)}n[e]=`${o.join(`
`)}\n\n${t}\n`}return n}var Dr=Er([`import { type CSSProperties, useEffect, useState } from 'react';
import { useForm, useInterval, useMultiStepForm, useWatch } from '@koiwu/react-hooklink';
import {
  Checkbox,
  CheckboxGroup,
  Combobox,
  CurrencyField,
  DateField,
  ErrorSummary,
  Field,
  FileDrop,
  NumberField,
  PasswordField,
  Pagination,
  ProgressBar,
  RadioGroup,
  SearchField,
  Select,
  Skeleton,
  Slider,
  StateSwitch,
  Steps,
  SubmitButton,
  Switch,
  TextArea,
  TextField,
  Tooltip,
  type ComboboxOption,
} from '@koiwu/react-hooklink-ui/forms';
import { Lab } from './Lab';

// #region signup
function SignUp() {
  const [done, setDone] = useState('');
  const form = useForm({
    initialValues: { name: '', email: '', password: '', plan: '', terms: false },
    fields: {
      name: { validate: (value) => (String(value).trim() ? undefined : 'Enter your name') },
      email: { validate: (value) => (/^\\S+@\\S+\\.\\S+$/.test(String(value)) ? undefined : 'Enter an email address like you@example.com') },
      password: { validate: (value) => (String(value).length >= 8 ? undefined : 'Use at least 8 characters') },
      plan: { validate: (value) => (value ? undefined : 'Choose a plan') },
      terms: { validate: (value) => (value ? undefined : 'Accept the terms to continue') },
    },
    onSubmit: async (values) => {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setDone(\`Welcome, \${values.name}. Your \${values.plan} plan is ready.\`);
    },
  });

  return (
    <form {...form.formProps} className="stack">
      <ErrorSummary form={form} title="Fix these to continue" labels={{ terms: 'Terms' }} />
      <TextField form={form} name="name" label="Full name" autoComplete="name" required />
      <TextField form={form} name="email" type="email" label="Email" hint="We only write about your account." autoComplete="email" required />
      <PasswordField form={form} name="password" label="Password" hint="8 characters or more." autoComplete="new-password" required />
      <Select
        form={form}
        name="plan"
        label="Plan"
        placeholder="Choose a plan"
        options={[
          { value: 'free', label: 'Free' },
          { value: 'team', label: 'Team, $12 a month' },
          { value: 'business', label: 'Business, $40 a month' },
        ]}
        required
      />
      <Checkbox form={form} name="terms" label="I accept the terms of use" />
      <SubmitButton form={form}>{form.submitting ? 'Creating account…' : 'Create account'}</SubmitButton>
      <p role="status">{done}</p>
    </form>
  );
}
// #endregion

// #region text
function TextFields() {
  const [bio, setBio] = useState('');
  const [query, setQuery] = useState('');
  const [found, setFound] = useState('');

  return (
    <div className="grid">
      <TextField label="Website" type="url" placeholder="https://example.com" hint="type=url asks phones for a URL keyboard." />
      <TextField label="Phone" type="tel" autoComplete="tel" inputMode="tel" />
      <DateField label="Date of birth" max="2012-12-31" hint="The browser's own picker." />
      <DateField label="Meeting" type="datetime-local" />
      <TextArea
        label="Bio"
        rows={3}
        maxLength={140}
        value={bio}
        onChange={(event) => setBio(event.target.value)}
        hint={\`\${140 - bio.length} characters left\`}
      />
      <div>
        <SearchField label="Search the docs" value={query} onChange={(event) => setQuery(event.target.value)} onSearch={setFound} />
        <p role="status" className="lnote">{found ? \`You pressed Enter on “\${found}”.\` : 'Press Enter to search, Escape to clear.'}</p>
      </div>
    </div>
  );
}
// #endregion

// #region numbers
function Numbers() {
  const [quantity, setQuantity] = useState<number | null>(2);
  const [euros, setEuros] = useState('1234.5');
  const [yen, setYen] = useState('980');
  const [volume, setVolume] = useState(40);

  return (
    <div className="grid">
      <NumberField label="Quantity" value={quantity} onValueChange={(value) => setQuantity(value ?? null)} min={0} max={99} hint="Arrow keys step, Page Up and Down step ten." />
      <CurrencyField label="Price in euros" currency="EUR" locale="fr-FR" decimalSeparator="," value={euros} onValueChange={setEuros} hint="Held as the text “1234.50”, never a float." />
      <CurrencyField label="Price in yen" currency="JPY" locale="ja-JP" value={yen} onValueChange={setYen} hint="Yen has no decimal places." />
      <Slider label="Volume" min={0} max={100} step={5} value={volume} onValueChange={setVolume} formatValue={(value) => \`\${value}%\`} />
      <p role="status" className="lnote wide-note">
        quantity {String(quantity)}, price <code>{euros}</code>, yen <code>{yen}</code>, volume {volume}
      </p>
    </div>
  );
}
// #endregion

// #region choices
function Choices() {
  const form = useForm({
    initialValues: { news: true, dark: false, heating: 'auto', size: 'm', toppings: ['cheese'] as string[], country: 'de' },
  });
  const values = useWatch(form);

  return (
    <div className="grid">
      <Checkbox form={form} name="news" label="Send me the newsletter" hint="A checkbox is for one yes or no." />
      <Switch form={form} name="dark" label="Dark mode" hint="A switch applies as soon as you flip it." />
      <StateSwitch
        form={form}
        name="heating"
        label="Heating"
        hint="Three states: a labelled group of radio buttons."
        options={[
          { value: 'off', label: 'Off' },
          { value: 'auto', label: 'Auto' },
          { value: 'on', label: 'On' },
        ]}
      />
      <RadioGroup
        form={form}
        name="size"
        label="Size"
        options={[
          { value: 's', label: 'Small' },
          { value: 'm', label: 'Medium' },
          { value: 'l', label: 'Large' },
          { value: 'xl', label: 'Extra large', disabled: true },
        ]}
      />
      <CheckboxGroup
        form={form}
        name="toppings"
        label="Toppings"
        options={[
          { value: 'cheese', label: 'Cheese' },
          { value: 'mushroom', label: 'Mushroom' },
          { value: 'olive', label: 'Olives' },
        ]}
      />
      <Select
        form={form}
        name="country"
        label="Country"
        options={[
          { value: 'de', label: 'Germany' },
          { value: 'fr', label: 'France' },
          { value: 'jp', label: 'Japan' },
        ]}
      />
      <p role="status" className="lnote wide-note"><code>{JSON.stringify(values)}</code></p>
    </div>
  );
}
// #endregion

// #region combobox
const countries: ComboboxOption[] = [
  'Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'Denmark', 'Egypt', 'Finland', 'France', 'Germany',
  'Ghana', 'Greece', 'India', 'Ireland', 'Italy', 'Japan', 'Kenya', 'Mexico', 'Nigeria', 'Norway', 'Peru', 'Poland', 'Portugal',
  'Spain', 'Sweden', 'Switzerland', 'Turkey', 'Uruguay',
].map((name) => ({ value: name.toLowerCase(), label: name }));

function Countries() {
  const [country, setCountry] = useState('');
  const [tag, setTag] = useState('');

  return (
    <div className="grid">
      <Combobox
        label="Country"
        options={countries}
        value={country}
        onValueChange={setCountry}
        limit={8}
        hint="Type “ger”, then use the arrow keys. Enter chooses without submitting."
      />
      <Combobox
        label="Tag"
        options={[{ value: 'bug', label: 'bug' }, { value: 'feature', label: 'feature' }, { value: 'docs', label: 'docs' }]}
        value={tag}
        onValueChange={setTag}
        allowCustom
        hint="allowCustom keeps text that is not in the list."
      />
      <p role="status" className="lnote wide-note">country: <code>{country || 'none'}</code>, tag: <code>{tag || 'none'}</code></p>
    </div>
  );
}
// #endregion

// #region files
function Upload() {
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState('');

  return (
    <div className="stack">
      <FileDrop
        label="Receipts"
        hint="Images or PDF, up to 1 MB each, at most 3."
        accept="image/*,.pdf"
        multiple
        maxSize={1_000_000}
        maxFiles={3}
        files={files}
        onFilesChange={setFiles}
        onReject={(rejections) => setMessage(\`\${rejections.length} file\${rejections.length === 1 ? ' was' : 's were'} not added.\`)}
      />
      <p role="status" className="lnote">{message || 'Drop files here, or press the button. Nothing is uploaded.'}</p>
    </div>
  );
}
// #endregion

// #region feedback
function Feedback() {
  const [percent, setPercent] = useState(0);
  const [loading, setLoading] = useState(true);
  useInterval(() => setPercent((value) => (value >= 100 ? 0 : value + 4)), 200);
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="grid">
      <ProgressBar label="Uploading report.pdf" value={percent} />
      <ProgressBar label="Indeterminate work" />
      {loading ? (
        <Skeleton label="Loading profile" lines={3} />
      ) : (
        <p>Loaded. Restart the demo to see the skeleton again.</p>
      )}
      <div className="row">
        <Skeleton shape="circle" label="Loading avatar" />
        <Skeleton shape="rect" label="Loading chart" />
      </div>
    </div>
  );
}
// #endregion

// #region navigation
function Navigation() {
  const [page, setPage] = useState(7);
  const [step, setStep] = useState(1);
  const steps = [
    { label: 'Account', description: 'Your details' },
    { label: 'Payment', description: 'Card or invoice' },
    { label: 'Review' },
    { label: 'Done' },
  ];

  return (
    <div className="stack">
      <Pagination page={page} pageCount={42} onPageChange={setPage} />
      <p role="status" className="lnote">Page {page} of 42</p>
      <Steps steps={steps} current={step} onStepChange={setStep} />
      <div className="row">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Next</button>
        <Tooltip content="Tooltips open on hover and on focus, and Escape closes them." placement="top">
          {(trigger) => <button {...trigger}>What is this?</button>}
        </Tooltip>
      </div>
    </div>
  );
}
// #endregion

// #region wizard
const stepNames = ['account', 'plan', 'review'] as const;
const fieldsOfStep = { account: ['email'], plan: ['plan'], review: [] } as const;

function Wizard() {
  const [sent, setSent] = useState(false);
  const form = useForm({
    initialValues: { email: '', plan: 'team' },
    fields: { email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') } },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSent(true);
    },
  });
  const wizard = useMultiStepForm(stepNames, { validateStep: (step) => form.validate([...fieldsOfStep[step]]) });
  const values = useWatch(form);

  if (sent) return <p role="status">Thank you. Your {values.plan} plan is on its way to {values.email}.</p>;

  return (
    <form {...form.formProps} className="stack">
      <Steps
        steps={[{ label: 'Account' }, { label: 'Plan' }, { label: 'Review' }]}
        current={wizard.index}
        onStepChange={(index) => void wizard.goTo(stepNames[index]!)}
      />
      {wizard.step === 'account' && <TextField form={form} name="email" type="email" label="Email" required />}
      {wizard.step === 'plan' && (
        <RadioGroup
          form={form}
          name="plan"
          label="Plan"
          options={[
            { value: 'team', label: 'Team' },
            { value: 'business', label: 'Business' },
          ]}
        />
      )}
      {wizard.step === 'review' && <p>Send <b>{values.plan}</b> to <b>{values.email}</b>?</p>}
      <div className="row">
        <button type="button" disabled={wizard.isFirst} onClick={wizard.back}>Back</button>
        {wizard.isLast ? (
          <SubmitButton form={form}>{form.submitting ? 'Sending…' : 'Finish'}</SubmitButton>
        ) : (
          <button type="button" disabled={wizard.checking} onClick={() => void wizard.next()}>Next</button>
        )}
      </div>
    </form>
  );
}
// #endregion

// #region custom-field
const swatches = [
  { value: '#b49aff', name: 'Violet' },
  { value: '#5ce6bb', name: 'Mint' },
  { value: '#ffb347', name: 'Amber' },
];

function Swatches() {
  const [colour, setColour] = useState('#b49aff');

  // Field gives a label, hint, error and the ids that connect them; the control inside is yours.
  return (
    <Field label="Brand colour" hint="Field wires the label, hint and error to any control you draw." kind="radiogroup">
      {(control) => (
        <div className="row" role="radiogroup" aria-labelledby={control.id + '-label'} id={control.id}>
          {swatches.map((swatch) => (
            <button
              key={swatch.value}
              type="button"
              role="radio"
              aria-checked={colour === swatch.value}
              aria-label={swatch.name}
              className="swatch"
              style={{ background: swatch.value }}
              onClick={() => setColour(swatch.value)}
            />
          ))}
        </div>
      )}
    </Field>
  );
}
// #endregion

// #region theming
const accents = [
  { value: '#8ab4ff', label: 'Blue' },
  { value: '#b49aff', label: 'Violet' },
  { value: '#5ce6bb', label: 'Mint' },
  { value: '#ffb347', label: 'Amber' },
];

function Theming() {
  const [accent, setAccent] = useState('#b49aff');
  const [radius, setRadius] = useState(8);

  // Every part reads CSS custom properties, so a theme is a few variables on any wrapper.
  return (
    <div className="stack" style={{ '--hl-color-accent': accent, '--hl-color-focus': accent, '--hl-radius': \`\${radius}px\` } as CSSProperties}>
      <Select label="Accent" options={accents} value={accent} onChange={(event) => setAccent(event.target.value)} />
      <Slider label="Corner radius" min={0} max={24} value={radius} onValueChange={setRadius} formatValue={(value) => \`\${value}px\`} />
      <div className="row">
        <Checkbox label="A checkbox" defaultChecked />
        <Switch label="A switch" defaultChecked />
        <button className="primary">A button</button>
      </div>
    </div>
  );
}
// #endregion

export function FormsLab() {
  return (
    <>
      <Lab id="signup" title="A complete form" hint="Press Create account empty. The error summary appears, focus goes to the first problem, and each message is tied to its field.">
        <SignUp />
      </Lab>
      <Lab id="text" title="Text, dates and search" hint="Text-like fields keep the browser's own keyboard and picker. The search field clears on Escape.">
        <TextFields />
      </Lab>
      <Lab id="numbers" title="Numbers, money and sliders" hint="Money is held as a decimal string. Try 1.234,56 in euros, and the arrow keys in the quantity.">
        <Numbers />
      </Lab>
      <Lab id="choices" title="Choices" hint="One checkbox, one switch, a three-state switch, radios, a checkbox group and a select, all bound to one form. The values update as you click.">
        <Choices />
      </Lab>
      <Lab id="combobox" title="Combobox" hint="Follows the ARIA combobox pattern. The number of results is announced to screen readers.">
        <Countries />
      </Lab>
      <Lab id="files" title="File drop" hint="Drag files from your desktop or press the button. Wrong types and sizes are refused with a message.">
        <Upload />
      </Lab>
      <Lab id="feedback" title="Progress and loading" hint="A progress bar with a name and a value, an indeterminate one, and skeletons that announce themselves.">
        <Feedback />
      </Lab>
      <Lab id="navigation" title="Pagination, steps and tooltips" hint="Page links collapse with a gap, steps are a list with the current one marked, and the tooltip opens on focus too.">
        <Navigation />
      </Lab>
      <Lab id="wizard" title="A multi-step form" hint="Next checks only the current step. Go back and what you typed is still there.">
        <Wizard />
      </Lab>
      <Lab id="custom-field" title="Your own control inside a Field" hint="Field is the part under every component: use it to give a custom control the same label, hint and error wiring.">
        <Swatches />
      </Lab>
      <Lab id="theming" title="Theming with variables" hint="Change the accent and the corner radius. No stylesheet is edited: three custom properties are set on a wrapper.">
        <Theming />
      </Lab>
    </>
  );
}
`,`import { useState } from 'react';
import { useDataViewState, type UseDataSource } from '@koiwu/react-hooklink-data/react';
import { Switch } from '@koiwu/react-hooklink-ui/forms';
import { DataFilters, DataTable, type ColumnConfig, type ColumnState } from '@koiwu/react-hooklink-ui/table';
import { DataLab } from './Lab';

// #region table-pages table-scroll table-edit table-columns table-filters table-selection
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** Each column can be given a header, width, alignment, pinning and a render function. The value is always the file's text. */
const columns: Record<string, ColumnConfig> = {
  id: { header: 'Order', width: 90, align: 'end', pinned: true },
  date: { header: 'Date', width: 120 },
  city: { header: 'City', width: 110 },
  category: { header: 'Category', width: 120 },
  channel: { header: 'Channel', width: 100 },
  customer: { header: 'Customer', width: 150 },
  quantity: { header: 'Qty', width: 80, align: 'end' },
  amount: { header: 'Amount', width: 130, align: 'end', render: (text) => (text ? money.format(Number(text)) : '') },
  unit_price: { header: 'Unit price', width: 120, align: 'end' },
  discount: { header: 'Discount', width: 110, align: 'end', render: (text) => (Number(text) ? \`\${Math.round(Number(text) * 100)}%\` : '–') },
  rating: { header: 'Rating', width: 120, render: (text) => (text ? '★'.repeat(Number(text)) : '–') },
  express: { header: 'Express', width: 110, render: (text) => (text === 'true' ? '⚡ Express' : '') },
  status: {
    header: 'Status',
    width: 120,
    render: (text) => <span className={\`badge \${text.toLowerCase()}\`}>{text}</span>,
  },
};
// #endregion

// #region table-pages
function PagedTable({ data }: { data: UseDataSource }) {
  return (
    <DataTable
      data={data}
      label="Orders"
      columns={columns}
      initialState={{ pageSize: 10, sort: [{ column: 'date', direction: 'desc' }] }}
      pageSizes={[10, 25, 50, 100]}
      exportName="orders"
    />
  );
}
// #endregion

// #region table-scroll
function ScrollingTable({ data }: { data: UseDataSource }) {
  // Only the rows in view are drawn, and only those are asked of the worker.
  return <DataTable data={data} label="All orders" mode="scroll" rowHeight={40} columns={columns} toolbar={{ search: true, columns: true }} />;
}
// #endregion

// #region table-edit
function EditableTable({ data }: { data: UseDataSource }) {
  // Edits live in the engine, not in the file. Undo and redo are in the toolbar, and Ctrl+Z works too.
  return (
    <DataTable
      data={data}
      label="Editable orders"
      editable
      initialState={{ pageSize: 8 }}
      columns={{
        ...columns,
        id: { ...columns.id, editable: false },
        city: { ...columns.city, validate: (value) => (value.trim() ? undefined : 'A city is required') },
        quantity: { ...columns.quantity, validate: (value) => (Number(value) >= 1 ? undefined : 'At least 1') },
        amount: { ...columns.amount, editable: false },
      }}
    />
  );
}
// #endregion

// #region table-columns
function ColumnControls({ data }: { data: UseDataSource }) {
  const [columnState, setColumnState] = useState<ColumnState>({ pinned: ['id'], hidden: ['customer', 'channel'] });

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => setColumnState({ pinned: ['id', 'date'], hidden: [] })}>Pin order and date</button>
        <button onClick={() => setColumnState({ hidden: ['customer', 'channel', 'discount', 'unit_price', 'rating', 'express'] })}>Compact</button>
        <button onClick={() => setColumnState({})}>Reset</button>
      </div>
      <DataTable
        data={data}
        label="Orders with controlled columns"
        columns={columns}
        columnState={columnState}
        onColumnStateChange={setColumnState}
        initialState={{ pageSize: 6 }}
        toolbar={{ search: false, filters: false, columns: true, export: false }}
      />
      <p className="lnote"><code>{JSON.stringify(columnState)}</code></p>
    </div>
  );
}
// #endregion

// #region table-filters
function OutsideFilters({ data }: { data: UseDataSource }) {
  // The page owns the view state, so its own controls, a table and a pager all read the same query.
  const state = useDataViewState({ pageSize: 8 });

  return (
    <div className="stack">
      <DataFilters data={data} state={state} columns={['city', 'category', 'status', 'amount']} label="Filter the orders" />
      <DataTable data={data} label="Filtered orders" state={state} columns={columns} toolbar={{ search: true, filters: false, columns: false, export: true }} />
      <p className="lnote">{state.filters.length} filter{state.filters.length === 1 ? '' : 's'} on. <button onClick={state.reset}>Clear everything</button></p>
    </div>
  );
}
// #endregion

// #region table-selection
function Selection({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 8 });
  const [rowActions, setRowActions] = useState(true);

  return (
    <div className="stack">
      <Switch label="Show the selection bar" checked={rowActions} onChange={(event) => setRowActions(event.target.checked)} />
      <DataTable data={data} label="Orders you can pick" state={state} selectable={rowActions} columns={columns} toolbar={{ search: true, columns: false, filters: false, export: true }} />
      <p role="status" className="lnote">
        {state.selection.all ? 'Every matching row is selected.' : \`\${state.selection.ids.size} row\${state.selection.ids.size === 1 ? '' : 's'} picked.\`}{' '}
        <button onClick={state.clearSelection}>Clear</button> <button onClick={state.selectAll}>Select all matching</button>
      </p>
    </div>
  );
}
// #endregion

export function TableLab() {
  return (
    <>
      <DataLab id="table-pages" wide title="Pages, sorting, search and filters" hint="Click a header to sort, shift-click to add a second sort. Use Filters for per-column conditions, Columns to hide or pin, and Export for a CSV of what you see.">
        {(data) => <PagedTable data={data} />}
      </DataLab>
      <DataLab id="table-scroll" wide title="Scroll through every row" hint="Switch the sample to 500,000 rows and drag the scrollbar to the end. The table keeps 20 or so rows in the page; the worker sends only what is in view.">
        {(data) => <ScrollingTable data={data} />}
      </DataLab>
      <DataLab id="table-edit" wide title="Editing with undo and redo" hint="Press Enter or double-click a cell to edit it. Try an empty city or a quantity of 0. Then use Undo and Redo in the toolbar.">
        {(data) => <EditableTable data={data} />}
      </DataLab>
      <DataLab id="table-columns" wide title="Pin, hide and resize columns" hint="Drag a header edge, or use its narrower and wider buttons. The state is yours to keep, in a URL or in storage.">
        {(data) => <ColumnControls data={data} />}
      </DataLab>
      <DataLab id="table-filters" wide title="Filters outside the table" hint="DataFilters is a separate part that shares one view state with the table. Set a condition in the panel and the table narrows; ColumnFilter, the control inside each header filter, is exported too.">
        {(data) => <OutsideFilters data={data} />}
      </DataLab>
      <DataLab id="table-selection" wide title="Choosing rows" hint="Tick rows, or the page checkbox. “Select all matching” covers rows you have not scrolled to, and the engine counts them.">
        {(data) => <Selection data={data} />}
      </DataLab>
    </>
  );
}
`,`import { useMemo, useState } from 'react';
import { useDataSource, useDataViewState, type UseDataSource } from '@koiwu/react-hooklink-data/react';
import { Select, StateSwitch } from '@koiwu/react-hooklink-ui/forms';
import {
  AreaChart,
  BarChart,
  CandlestickChart,
  DonutChart,
  Histogram,
  LineChart,
  ScatterChart,
  Sparkline,
  StatCard,
} from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import { DataLab, Lab } from './Lab';
import { makeStocks, stockColumns } from './sample';

// #region chart-bar
function Bars({ data }: { data: UseDataSource }) {
  const [by, setBy] = useState('city');
  const [measure, setMeasure] = useState<'sum' | 'mean' | 'count'>('sum');

  return (
    <div className="stack">
      <div className="row">
        <Select label="Group by" options={['city', 'category', 'channel', 'status'].map((value) => ({ value, label: value }))} value={by} onChange={(event) => setBy(event.target.value)} />
        <StateSwitch
          label="Measure"
          options={[{ value: 'sum', label: 'Total' }, { value: 'mean', label: 'Average' }, { value: 'count', label: 'Orders' }]}
          value={measure}
          onValueChange={(value) => setMeasure(value as typeof measure)}
        />
      </div>
      <BarChart
        data={data}
        label={\`Order amount by \${by}\`}
        groupBy={by}
        measures={[{ column: 'amount', fn: measure, label: measure === 'count' ? 'Orders' : 'Amount' }]}
        limit={12}
        height={300}
      />
    </div>
  );
}
// #endregion

// #region chart-donut
function Donuts({ data }: { data: UseDataSource }) {
  return (
    <div className="grid">
      <DonutChart data={data} label="Orders by status" groupBy="status" height={260} />
      <DonutChart data={data} label="Revenue by channel" groupBy="channel" measure={{ column: 'amount', fn: 'sum', label: 'Revenue' }} height={260} />
    </div>
  );
}
// #endregion

// #region chart-line
function Trends({ data }: { data: UseDataSource }) {
  const [buckets, setBuckets] = useState(48);

  return (
    <div className="stack">
      <StateSwitch
        label="Detail"
        options={[{ value: '12', label: 'Coarse' }, { value: '48', label: 'Medium' }, { value: '120', label: 'Fine' }]}
        value={String(buckets)}
        onValueChange={(value) => setBuckets(Number(value))}
      />
      <LineChart data={data} label="Revenue over time" x="date" y="amount" buckets={buckets} height={280} />
      <AreaChart data={data} label="Items sold over time" x="date" y="quantity" buckets={buckets} height={220} />
    </div>
  );
}
// #endregion

// #region chart-histogram
function Distributions({ data }: { data: UseDataSource }) {
  return (
    <div className="grid">
      <Histogram data={data} label="How big are orders?" column="amount" bins={30} height={240} />
      <Histogram data={data} label="Unit prices" column="unit_price" bins={20} height={240} />
    </div>
  );
}
// #endregion

// #region chart-scatter
function Scatter({ data }: { data: UseDataSource }) {
  return <ScatterChart data={data} label="Amount against unit price" x="unit_price" y="amount" limit={3000} height={320} />;
}
// #endregion

// #region chart-candles
function Candles() {
  // A second file with its own data source: half-hour prices as CSV. makeStocks() builds that File for this page; use yours.
  const file = useMemo(() => makeStocks(), []);
  const prices = useDataSource([file], { columns: stockColumns });
  const [bucket, setBucket] = useState<'day' | 'week' | 'month'>('week');

  return (
    <div className="stack">
      <StateSwitch
        label="One candle per"
        options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]}
        value={bucket}
        onValueChange={(value) => setBucket(value as typeof bucket)}
      />
      <CandlestickChart data={prices} label="Share price" time="time" open="open" high="high" low="low" close="close" volume="volume" bucket={bucket} timeZone="UTC" height={340} />
    </div>
  );
}
// #endregion

// #region chart-stats
function Stats({ data }: { data: UseDataSource }) {
  return (
    <div className="stats">
      <StatCard data={data} column="amount" fn="sum" title="Revenue" unit="$" trend={{ x: 'date' }} />
      <StatCard data={data} column="id" fn="count" title="Orders" trend={{ x: 'date' }} />
      <StatCard data={data} column="quantity" fn="max" title="Most items in one order" />
      <StatCard data={data} column="amount" fn="max" title="Biggest order" unit="$" />
    </div>
  );
}

function CategoryCard({ data, category }: { data: UseDataSource; category: string }) {
  // Each card has its own view state, filtered to one category, and a sparkline that follows it.
  const state = useDataViewState({ filters: [{ column: 'category', op: 'equals', value: category }] });
  return (
    <div className="mini">
      <b>{category}</b>
      <StatCard data={data} state={state} column="amount" fn="sum" title="Revenue" unit="$" />
      <Sparkline data={data} state={state} x="date" y="amount" label={\`\${category} revenue over time\`} width={150} height={36} />
    </div>
  );
}

function Categories({ data }: { data: UseDataSource }) {
  return (
    <div className="minis">
      {['Books', 'Games', 'Garden', 'Home', 'Music', 'Outdoors', 'Toys', 'Wellness'].map((category) => <CategoryCard key={category} data={data} category={category} />)}
    </div>
  );
}
// #endregion

// #region chart-linked
function Linked({ data }: { data: UseDataSource }) {
  // One view state is passed to everything. Click a bar or slice, or choose a range on a line,
  // and every other chart and the table narrow to it. Charts do not filter themselves with their own selection.
  const state = useDataViewState({ pageSize: 6 });

  return (
    <div className="stack">
      <div className="stats">
        <StatCard data={data} state={state} column="amount" fn="sum" title="Revenue" unit="$" />
        <StatCard data={data} state={state} column="id" fn="count" title="Orders" />
      </div>
      <div className="grid">
        <BarChart data={data} state={state} label="Revenue by city" groupBy="city" measures={[{ column: 'amount', fn: 'sum', label: 'Revenue' }]} height={260} />
        <DonutChart data={data} state={state} label="Orders by status" groupBy="status" height={260} />
      </div>
      <LineChart data={data} state={state} label="Revenue over time" x="date" y="amount" buckets={36} height={220} />
      <DataTable data={data} state={state} label="Matching orders" toolbar={{ search: false, filters: false, columns: false, export: false }} />
      <p className="lnote">{state.filters.length ? \`\${state.filters.length} selection\${state.filters.length === 1 ? '' : 's'} active. \` : 'No selection yet. '}<button onClick={state.reset}>Clear</button></p>
    </div>
  );
}
// #endregion

export function ChartsLab() {
  return (
    <>
      <DataLab id="chart-linked" wide title="Linked charts and table" hint="Click a bar or a slice, or choose a range on the line, and everything else narrows to match, the table included. Each chart also has a View as table button for screen readers.">
        {(data) => <Linked data={data} />}
      </DataLab>
      <DataLab id="chart-stats" wide title="Stat cards and sparklines" hint="A headline number with an optional trend, and a one-line chart that fits in a card or a table cell.">
        {(data) => (
          <div className="stack">
            <Stats data={data} />
            <Categories data={data} />
          </div>
        )}
      </DataLab>
      <DataLab id="chart-bar" wide title="Bar chart" hint="Group by any column and pick what to measure. The engine totals the file, so a million rows draw as quickly as a hundred.">
        {(data) => <Bars data={data} />}
      </DataLab>
      <DataLab id="chart-donut" wide title="Donut chart" hint="Slices past the limit fold into “Other”. Tab to a slice and press Enter to choose it.">
        {(data) => <Donuts data={data} />}
      </DataLab>
      <DataLab id="chart-line" wide title="Line and area charts" hint="Rows are grouped into time buckets, so the chart never draws more points than it has pixels. Click two points, or type a From and To, to choose a range.">
        {(data) => <Trends data={data} />}
      </DataLab>
      <DataLab id="chart-histogram" wide title="Histogram" hint="The engine counts values into bins in the worker. The spike on the left is small orders; the tail is large ones.">
        {(data) => <Distributions data={data} />}
      </DataLab>
      <DataLab id="chart-scatter" wide title="Scatter chart" hint="Large files are sampled, and the chart says so. Each point can be reached with the keyboard.">
        {(data) => <Scatter data={data} />}
      </DataLab>
      <Lab id="chart-candles" wide title="Candlestick chart" hint="Half-hour prices for two years, grouped into candles in the time zone you name. Volume is shown beneath.">
        <Candles />
      </Lab>
    </>
  );
}
`,`import { useMemo, useState } from 'react';
import {
  useChartData,
  useDataGroups,
  useDataHistory,
  useDataSummaries,
  useDataView,
  useDataViewState,
  useSavedView,
  type UseDataSource,
} from '@koiwu/react-hooklink-data/react';
import { Select, StateSwitch, TextField } from '@koiwu/react-hooklink-ui/forms';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import { DataLab } from './Lab';

// #region engine-source engine-export
const bytes = (n: number) => (n > 1e6 ? \`\${(n / 1e6).toFixed(1)} MB\` : n > 1e3 ? \`\${(n / 1e3).toFixed(0)} KB\` : \`\${n} B\`);
// #endregion

// #region engine-source
function Inspector({ data }: { data: UseDataSource }) {
  const { status, progress, rowCount, columns, files, issues, memory, revision, incomplete } = data.snapshot;

  return (
    <div className="stack">
      <dl className="facts">
        <div><dt>Status</dt><dd>{status}{status === 'opening' ? \`, \${Math.round(progress * 100)}%\` : ''}</dd></div>
        <div><dt>Rows</dt><dd>{rowCount.toLocaleString()}{incomplete ? ' so far' : ''}</dd></div>
        <div><dt>Files</dt><dd>{files.map((file) => \`\${file.name} (\${bytes(file.size)}, \${file.format})\`).join(', ') || 'none'}</dd></div>
        <div><dt>Memory</dt><dd>{bytes(memory.used)} of {bytes(memory.limit)}, peak {bytes(memory.peak)}</dd></div>
        <div><dt>Revision</dt><dd>{revision}</dd></div>
        <div><dt>Problems</dt><dd>{Object.entries(issues.counts).map(([kind, count]) => \`\${count} \${kind}\`).join(', ') || 'none found'}</dd></div>
      </dl>
      <div className="table-wrap" role="region" aria-label="Columns the engine found" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Column</th><th scope="col">Type</th><th scope="col">Suggestion</th></tr></thead>
          <tbody>
            {columns.map((column) => (
              <tr key={column.key}>
                <th scope="row">{column.key}</th>
                <td>{column.type}</td>
                <td>
                  {column.suggestion ? (
                    <>
                      <span>{column.suggestion.type}, {column.suggestion.reason} </span>
                      <button onClick={() => void data.source?.setColumnType?.(column.key, column.suggestion!.type)}>Apply</button>
                    </>
                  ) : (
                    '–'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
// #endregion

// #region engine-view
function RawRows({ data }: { data: UseDataSource }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('amount');
  const [offset, setOffset] = useState(0);
  const query = useMemo(() => ({ search, sort: [{ column: sort, direction: 'desc' as const }] }), [search, sort]);
  const view = useDataView(data, query, { offset, limit: 6, columns: ['id', 'city', 'category', 'amount'] });

  return (
    <div className="stack">
      <div className="row">
        <TextField label="Search" type="search" value={search} onChange={(event) => { setSearch(event.target.value); setOffset(0); }} />
        <Select label="Sort by (largest first)" options={['amount', 'quantity', 'date', 'unit_price'].map((value) => ({ value, label: value }))} value={sort} onChange={(event) => setSort(event.target.value)} />
      </div>
      <div className="table-wrap" role="region" aria-label="Rows from useDataView" tabIndex={0}>
        <table>
          <thead><tr>{view.columns.map((key) => <th key={key} scope="col">{key}</th>)}</tr></thead>
          <tbody>{view.rows.map((row) => <tr key={row.id}>{row.cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p role="status" className="lnote">
        {view.loading ? 'Reading… ' : ''}{view.total.toLocaleString()} matching rows, showing {offset + 1} to {offset + view.rows.length}.{' '}
        <button disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - 6))}>Previous</button>{' '}
        <button disabled={offset + 6 >= view.total} onClick={() => setOffset(offset + 6)}>Next</button>
      </p>
    </div>
  );
}
// #endregion

// #region engine-summaries
function Summaries({ data }: { data: UseDataSource }) {
  const [city, setCity] = useState('');
  const query = useMemo(() => (city ? { filters: [{ column: 'city', op: 'equals' as const, value: city }] } : {}), [city]);
  const { stats, loading } = useDataSummaries(data, ['amount', 'quantity', 'rating', 'unit_price'], query, { unique: true });

  return (
    <div className="stack">
      <Select
        label="Only orders from"
        placeholder="All cities"
        options={['Austin', 'Berlin', 'Cairo', 'Lagos', 'Osaka', 'Paris'].map((value) => ({ value, label: value }))}
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <div className="table-wrap" role="region" aria-label="Column statistics" tabIndex={0}>
        <table aria-busy={loading}>
          <thead><tr>{['Column', 'Count', 'Missing', 'Min', 'Max', 'Mean', 'Sum', 'Unique'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {Object.entries(stats ?? {}).map(([key, s]) => (
              <tr key={key}>
                <th scope="row">{key}</th>
                <td>{s.count.toLocaleString()}</td><td>{s.missing}</td><td>{s.min}</td><td>{s.max}</td>
                <td>{s.mean ? Number(s.mean).toFixed(2) : '–'}</td><td>{s.sum ? Number(s.sum).toLocaleString() : '–'}</td><td>{s.unique ?? '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
// #endregion

// #region engine-groups
function Groups({ data }: { data: UseDataSource }) {
  const [by, setBy] = useState('category');
  const spec = useMemo(() => ({ groupBy: by, measures: [{ column: 'amount', fn: 'sum' as const }], limit: 12 }), [by]);
  const { groups, truncated, loading } = useDataGroups(data, spec);
  const top = Math.max(1, ...(groups ?? []).map((group) => Number(group.values[0] ?? 0)));

  return (
    <div className="stack">
      <StateSwitch
        label="Group orders by"
        options={['category', 'channel', 'status', 'city'].slice(0, 4).map((value) => ({ value, label: value }))}
        value={by}
        onValueChange={setBy}
      />
      <ul className="bars" aria-busy={loading}>
        {(groups ?? []).map((group) => (
          <li key={group.key}>
            <span>{group.key}</span>
            <meter min={0} max={top} value={Number(group.values[0] ?? 0)} aria-label={\`\${group.key}: total amount\`} />
            <output>\${Math.round(Number(group.values[0] ?? 0)).toLocaleString()} from {group.count.toLocaleString()} orders</output>
          </li>
        ))}
      </ul>
      {truncated && <p className="lnote">More groups exist than the limit.</p>}
    </div>
  );
}
// #endregion

// #region engine-history
function History({ data }: { data: UseDataSource }) {
  const history = useDataHistory(data);
  const view = useDataView(data, {}, { offset: 0, limit: 5, columns: ['id', 'city', 'quantity'] });

  return (
    <div className="stack">
      <div className="table-wrap" role="region" aria-label="First five rows" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Order</th><th scope="col">City</th><th scope="col">Quantity</th><th scope="col">Change</th></tr></thead>
          <tbody>
            {view.rows.map((row) => (
              <tr key={row.id}>
                <td>{row.cells[0]}</td><td>{row.cells[1]}</td><td>{row.cells[2]}</td>
                <td>
                  <button
                    disabled={history.busy}
                    onClick={() => void history.apply([{ row: row.row, column: 'quantity', value: String(Number(row.cells[2]) + 1), expected: row.cells[2] }])}
                  >
                    +1
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="row">
        <button disabled={!history.canUndo || history.busy} onClick={() => void history.undo()}>Undo</button>
        <button disabled={!history.canRedo || history.busy} onClick={() => void history.redo()}>Redo</button>
        <span role="status" className="lnote">{history.count} edit{history.count === 1 ? '' : 's'} so far. The file on disk is never changed.</span>
      </div>
    </div>
  );
}
// #endregion

// #region engine-saved
function SavedViews({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 6 });
  const saved = useSavedView(state, { key: 'hooklink-docs-orders-view', filterColumns: ['city', 'category', 'status'], search: true });

  return (
    <div className="stack">
      <p className="lnote">Sort, filter or search, then Save. Reload the page and Restore: the view comes back. It is kept in this browser only.</p>
      <div className="row">
        <button onClick={saved.save}>Save this view</button>
        <button onClick={() => saved.restore()} disabled={!saved.saved}>Restore</button>
        <button onClick={saved.clear} disabled={!saved.saved}>Forget it</button>
        <span role="status" className="lnote">{saved.saved ? 'A view is saved.' : 'Nothing saved yet.'}</span>
      </div>
      <DataTable data={data} label="Orders with a saved view" state={state} toolbar={{ search: true, filters: true, columns: false, export: false }} />
    </div>
  );
}
// #endregion

// #region engine-chart-data
function SeriesData({ data }: { data: UseDataSource }) {
  const spec = useMemo(() => ({ kind: 'series' as const, x: 'date', y: 'amount', buckets: 8 }), []);
  const { chart, loading } = useChartData(data, spec);

  return (
    <div className="stack">
      <p className="lnote">Eight time buckets of revenue, computed in the worker. Nothing here draws: you could feed these numbers to any chart library.</p>
      {chart?.kind === 'series' && (
        <div className="table-wrap" role="region" aria-label="Series data" tabIndex={0}>
          <table aria-busy={loading}>
            <thead><tr><th scope="col">Bucket</th><th scope="col">From</th><th scope="col">Revenue</th></tr></thead>
            <tbody>
              {chart.points.map((point, i) => (
                <tr key={i}>
                  <th scope="row">{i + 1}</th>
                  <td>{new Date(point.x).toISOString().slice(0, 10)}</td>
                  <td>{point.y === null ? '–' : Math.round(point.y).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
// #endregion

// #region engine-export
function Export({ data }: { data: UseDataSource }) {
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);

  async function run() {
    if (!data.source?.export) return;
    setBusy(true);
    // The export is a stream: it is built as it is read, so a huge file never sits in memory.
    const stream = data.source.export({ filters: [{ column: 'status', op: 'equals', value: 'Returned' }] }, { format: 'csv', columns: ['id', 'date', 'city', 'amount'] });
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (text.split('\\n').length < 7) text += decoder.decode(value, { stream: true });
    }
    setPreview(\`\${text.split('\\n').slice(0, 6).join('\\n')}\\n…\\n(\${bytes(size)} in all)\`);
    setBusy(false);
  }

  return (
    <div className="stack">
      <button disabled={busy || data.snapshot.status !== 'ready'} onClick={() => void run()}>{busy ? 'Exporting…' : 'Export returned orders as CSV'}</button>
      <pre aria-live="polite" className="plain">{preview || 'The first lines appear here. The table’s Export button saves a real file.'}</pre>
    </div>
  );
}
// #endregion

export function EngineLab() {
  return (
    <>
      <DataLab id="engine-source" wide title="useDataSource: what the engine knows" hint="The snapshot updates while a file is read. Columns start as text; the engine suggests types and you decide. Press Apply on a suggestion.">
        {(data) => <Inspector data={data} />}
      </DataLab>
      <DataLab id="engine-view" wide title="useDataView: rows on demand" hint="Ask for a window of rows with a query. Only these six are copied out of the worker; the file stays where it is.">
        {(data) => <RawRows data={data} />}
      </DataLab>
      <DataLab id="engine-summaries" wide title="useDataSummaries: statistics for columns" hint="Count, missing values, min, max, mean, sum and distinct values, for the whole file or for a filtered part of it.">
        {(data) => <Summaries data={data} />}
      </DataLab>
      <DataLab id="engine-groups" wide title="useDataGroups: group and total" hint="A group-by with measures, run in the worker. The meter bars are drawn from the result.">
        {(data) => <Groups data={data} />}
      </DataLab>
      <DataLab id="engine-chart-data" wide title="useChartData: numbers for any chart" hint="The charts in the UI package are built on this hook. Use it to draw with your own library.">
        {(data) => <SeriesData data={data} />}
      </DataLab>
      <DataLab id="engine-history" wide title="useDataHistory: edits with undo and redo" hint="Edits are patches kept by the engine, checked against the value you expected, and never written to the file.">
        {(data) => <History data={data} />}
      </DataLab>
      <DataLab id="engine-saved" wide title="useSavedView: remember a view" hint="Sort, filters, search and page size are saved under a key, and restored on request or automatically.">
        {(data) => <SavedViews data={data} />}
      </DataLab>
      <DataLab id="engine-export" wide title="Exporting a filtered view as a stream" hint="Rows are written as they are read. Here the stream is read into a preview instead of a file.">
        {(data) => <Export data={data} />}
      </DataLab>
    </>
  );
}
`,`import { useEffect, useRef } from 'react';
import { useDataViewState, type UseDataSource } from '@koiwu/react-hooklink-data/react';
import { BarChart, DonutChart, Histogram, LineChart, StatCard } from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import { DataLab } from './Lab';

// #region dashboard
/** "unit_price" becomes "Unit price" for a chart title. */
const nice = (key: string) => key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

const numeric = ['number', 'integer', 'decimal'];
const measureNames = ['amount', 'total', 'price', 'revenue', 'sales', 'value', 'cost', 'score'];
const groupNames = ['category', 'type', 'status', 'region', 'country', 'city', 'channel'];

/** Picks columns by name first, then by type, so the same dashboard fits files it has never seen. */
function Dashboard({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 8 });
  const columns = data.snapshot.columns;
  const measure = columns.find((c) => measureNames.includes(c.key.toLowerCase())) ?? columns.find((c) => numeric.includes(c.type) && !/id$/i.test(c.key));
  const group = columns.find((c) => groupNames.includes(c.key.toLowerCase())) ?? columns.find((c) => c.type === 'text' && !/id|name/i.test(c.key));
  const second = columns.find((c) => c.type === 'text' && c !== group && !/id|name/i.test(c.key));
  const when = columns.find((c) => c.type === 'date');
  const untyped = columns.filter((c) => c.suggestion);

  // A file you open has only text columns until a type is chosen. Take the engine's suggestions.
  const applied = useRef(new Set<string>());
  useEffect(() => {
    if (data.snapshot.status !== 'ready') return;
    for (const column of untyped) {
      if (applied.current.has(column.key)) continue;
      applied.current.add(column.key);
      const { type, scale } = column.suggestion!;
      void data.source?.setColumnType?.(column.key, { type, scale });
    }
  }, [data.snapshot.status, data.snapshot.revision]); // eslint-disable-line react-hooks/exhaustive-deps

  if (data.snapshot.status !== 'ready') return <p role="status">Waiting for the file…</p>;

  return (
    <div className="stack">
      <div className="stats">
        {measure && <StatCard data={data} state={state} column={measure.key} fn="sum" title={\`Total \${nice(measure.key).toLowerCase()}\`} trend={when ? { x: when.key } : undefined} />}
        {measure && <StatCard data={data} state={state} column={measure.key} fn="min" title={\`Smallest \${nice(measure.key).toLowerCase()}\`} />}
        {measure && <StatCard data={data} state={state} column={measure.key} fn="max" title={\`Largest \${nice(measure.key).toLowerCase()}\`} />}
        {columns[0] && <StatCard data={data} state={state} column={columns[0].key} fn="count" title="Rows" />}
      </div>
      <div className="grid">
        {group && measure && (
          <BarChart data={data} state={state} label={\`\${nice(measure.key)} by \${nice(group.key).toLowerCase()}\`} groupBy={group.key} measures={[{ column: measure.key, fn: 'sum' }]} limit={10} height={280} />
        )}
        {second && <DonutChart data={data} state={state} label={\`Rows by \${nice(second.key).toLowerCase()}\`} groupBy={second.key} height={280} />}
      </div>
      {when && measure && <LineChart data={data} state={state} label={\`\${nice(measure.key)} over time\`} x={when.key} y={measure.key} buckets={60} height={240} />}
      {measure && <Histogram data={data} state={state} label={\`Spread of \${nice(measure.key).toLowerCase()}\`} column={measure.key} bins={30} height={220} />}
      <DataTable data={data} state={state} label="Rows that match" selectable />
    </div>
  );
}
// #endregion

export function DashboardLab() {
  return (
    <DataLab
      id="dashboard"
      wide
      title="A dashboard for any file"
      hint="Click a bar or a slice, choose a range on a chart, or filter the table: everything narrows together. Open your own CSV above and the same code picks columns for it."
    >
      {(data) => <Dashboard data={data} />}
    </DataLab>
  );
}
`,`import { type ComponentType, useMemo, useState } from 'react';
import { useForm, useInterval } from '@koiwu/react-hooklink';
import {
  useChartData,
  useChartDataSet,
  useDataGroups,
  useDataHistory,
  useDataSummaries,
  useDataSource,
  useDataSummary,
  useDataView,
  useDataViewState,
  useSavedView,
  type UseDataSource,
} from '@koiwu/react-hooklink-data/react';
import {
  Checkbox,
  CheckboxGroup,
  Combobox,
  CurrencyField,
  DateField,
  ErrorSummary,
  Field,
  FileDrop,
  NumberField,
  PasswordField,
  Pagination,
  ProgressBar,
  RadioGroup,
  SearchField,
  Select,
  Skeleton,
  Slider,
  StateSwitch,
  Steps,
  SubmitButton,
  Switch,
  TextArea,
  TextField,
  Tooltip,
} from '@koiwu/react-hooklink-ui/forms';
import { ColumnFilter, DataFilters, DataTable } from '@koiwu/react-hooklink-ui/table';
import {
  AreaChart,
  BarChart,
  CandlestickChart,
  DonutChart,
  Histogram,
  LineChart,
  ScatterChart,
  Sparkline,
  StatCard,
} from '@koiwu/react-hooklink-ui/charts';
import type { ComponentName } from '../components';
import { makeStocks, stockColumns } from './sample';

// ---------- Form fields ----------

// #region c-TextField
function TextFieldDemo() {
  const [name, setName] = useState('');
  return (
    <div className="stack">
      <TextField label="Full name" hint="As on your passport." autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
      <TextField label="Email" type="email" autoComplete="email" error={name.length > 0 && name.length < 3 ? 'Enter at least 3 characters in the name first' : undefined} />
      <p role="status" className="lnote">Typed so far: <code>{name || 'nothing'}</code></p>
    </div>
  );
}
// #endregion

// #region c-PasswordField
function PasswordFieldDemo() {
  return <PasswordField label="Password" hint="8 characters or more." autoComplete="new-password" />;
}
// #endregion

// #region c-TextArea
function TextAreaDemo() {
  const [text, setText] = useState('');
  return <TextArea label="Message" rows={4} maxLength={200} value={text} onChange={(event) => setText(event.target.value)} hint={\`\${200 - text.length} characters left\`} />;
}
// #endregion

// #region c-SearchField
function SearchFieldDemo() {
  const [query, setQuery] = useState('');
  const [last, setLast] = useState('');
  return (
    <div className="stack">
      <SearchField label="Search" value={query} onChange={(event) => setQuery(event.target.value)} onSearch={setLast} />
      <p role="status" className="lnote">{last ? \`Searched for “\${last}”.\` : 'Type, press Enter to search, Escape to clear.'}</p>
    </div>
  );
}
// #endregion

// #region c-DateField
function DateFieldDemo() {
  const [day, setDay] = useState('2026-12-24');
  return (
    <div className="stack">
      <DateField label="Delivery day" min="2026-12-19" max="2027-03-31" value={day} onChange={(event) => setDay(event.target.value)} />
      <p className="lnote">The value is the text <code>{day || '(empty)'}</code>, not a Date.</p>
    </div>
  );
}
// #endregion

// #region c-NumberField
function NumberFieldDemo() {
  const [guests, setGuests] = useState<number | null>(2);
  return (
    <div className="stack">
      <NumberField label="Guests" min={1} max={12} value={guests} onValueChange={(value) => setGuests(value ?? null)} hint="Arrow keys step. Page Up and Down step ten." />
      <p className="lnote">Value: <code>{String(guests)}</code></p>
    </div>
  );
}
// #endregion

// #region c-CurrencyField
function CurrencyFieldDemo() {
  const [price, setPrice] = useState('19.9');
  return (
    <div className="stack">
      <CurrencyField label="Price" currency="USD" value={price} onValueChange={setPrice} />
      <p className="lnote">Held as the text <code>{price}</code>. Leave the field and it becomes <code>19.90</code>.</p>
    </div>
  );
}
// #endregion

// #region c-Select
function SelectDemo() {
  const [plan, setPlan] = useState('');
  return (
    <Select
      label="Plan"
      placeholder="Choose a plan"
      options={[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'business', label: 'Business' }]}
      value={plan}
      onChange={(event) => setPlan(event.target.value)}
      hint={plan ? \`You chose \${plan}.\` : 'Nothing chosen yet.'}
    />
  );
}
// #endregion

// #region c-Combobox
const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango', 'Orange', 'Papaya', 'Peach', 'Pear', 'Plum'].map((name) => ({ value: name.toLowerCase(), label: name }));

function ComboboxDemo() {
  const [fruit, setFruit] = useState('');
  return <Combobox label="Fruit" options={fruits} value={fruit} onValueChange={setFruit} limit={6} hint="Type “p”, then use the arrow keys." />;
}
// #endregion

// #region c-Slider
function SliderDemo() {
  const [volume, setVolume] = useState(40);
  return <Slider label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} step={5} formatValue={(value) => \`\${value} percent\`} />;
}
// #endregion

// #region c-FileDrop
function FileDropDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return <FileDrop label="Attachments" hint="PNG or PDF, up to 1 MB." accept=".png,.pdf" multiple maxSize={1_000_000} files={files} onFilesChange={setFiles} />;
}
// #endregion

// ---------- Choices ----------

// #region c-Checkbox
function CheckboxDemo() {
  const [agree, setAgree] = useState(false);
  return <Checkbox label="I accept the terms of use" checked={agree} onChange={(event) => setAgree(event.target.checked)} hint={agree ? 'Thank you.' : 'Required to continue.'} />;
}
// #endregion

// #region c-Switch
function SwitchDemo() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" checked={on} onChange={(event) => setOn(event.target.checked)} hint={on ? 'On: you will get an email.' : 'Off.'} />;
}
// #endregion

// #region c-RadioGroup
function RadioGroupDemo() {
  const [size, setSize] = useState('m');
  return (
    <RadioGroup
      label="Size"
      options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }]}
      value={size}
      onValueChange={setSize}
    />
  );
}
// #endregion

// #region c-StateSwitch
function StateSwitchDemo() {
  const [mode, setMode] = useState('auto');
  return (
    <StateSwitch
      label="Heating"
      hint={\`Mode: \${mode}\`}
      options={[{ value: 'off', label: 'Off' }, { value: 'auto', label: 'Auto' }, { value: 'on', label: 'On' }]}
      value={mode}
      onValueChange={setMode}
    />
  );
}
// #endregion

// #region c-CheckboxGroup
function CheckboxGroupDemo() {
  const [toppings, setToppings] = useState<string[]>(['cheese']);
  return (
    <div className="stack">
      <CheckboxGroup
        label="Toppings"
        options={[{ value: 'cheese', label: 'Cheese' }, { value: 'mushroom', label: 'Mushroom' }, { value: 'olive', label: 'Olives' }]}
        value={toppings}
        onValueChange={setToppings}
      />
      <p className="lnote">Value: <code>{JSON.stringify(toppings)}</code></p>
    </div>
  );
}
// #endregion

// ---------- Form parts ----------

// #region c-Field
function FieldDemo() {
  const [colour, setColour] = useState('#b49aff');
  return (
    <Field label="Accent colour" hint="Any control can sit inside a Field.">
      {(control) => <input {...control} type="color" value={colour} onChange={(event) => setColour(event.target.value)} />}
    </Field>
  );
}
// #endregion

// #region c-SubmitButton
function SubmitButtonDemo() {
  const [done, setDone] = useState(0);
  const form = useForm({
    initialValues: { note: 'Hello' },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setDone((n) => n + 1);
    },
  });
  return (
    <form {...form.formProps} className="stack">
      <TextField form={form} name="note" label="Note" />
      <SubmitButton form={form}>{form.submitting ? 'Saving…' : 'Save'}</SubmitButton>
      <p role="status" className="lnote">Saved {done} time{done === 1 ? '' : 's'}. Press it twice quickly: the second press is ignored.</p>
    </form>
  );
}
// #endregion

// #region c-ErrorSummary
function ErrorSummaryDemo() {
  const form = useForm({
    initialValues: { name: '', email: '' },
    fields: {
      name: { validate: (value) => (String(value).trim() ? undefined : 'Enter your name') },
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
  });
  return (
    <form {...form.formProps} className="stack">
      <ErrorSummary form={form} headingLevel={3} title="There is a problem" labels={{ name: 'Name', email: 'Email' }} />
      <TextField form={form} name="name" label="Name" />
      <TextField form={form} name="email" label="Email" type="email" />
      <SubmitButton form={form}>Send</SubmitButton>
    </form>
  );
}
// #endregion

// ---------- Feedback and navigation ----------

// #region c-ProgressBar
function ProgressBarDemo() {
  const [value, setValue] = useState(10);
  useInterval(() => setValue((n) => (n >= 100 ? 0 : n + 5)), 250);
  return (
    <div className="stack">
      <ProgressBar label="Uploading report.pdf" value={value} />
      <ProgressBar label="Preparing" />
      <ProgressBar label="Files" value={3} max={12} formatValue={(n, max) => \`\${n} of \${max} files\`} />
    </div>
  );
}
// #endregion

// #region c-Skeleton
function SkeletonDemo() {
  return (
    <div className="stack">
      <Skeleton label="Loading comments" lines={3} />
      <div className="row">
        <Skeleton shape="circle" label="Loading avatar" />
        <Skeleton shape="rect" label="Loading image" />
      </div>
    </div>
  );
}
// #endregion

// #region c-Pagination
function PaginationDemo() {
  const [page, setPage] = useState(5);
  return (
    <div className="stack">
      <Pagination page={page} pageCount={30} onPageChange={setPage} />
      <p role="status" className="lnote">Page {page} of 30</p>
    </div>
  );
}
// #endregion

// #region c-Steps
function StepsDemo() {
  const [step, setStep] = useState(1);
  const steps = [{ label: 'Account', description: 'Your details' }, { label: 'Payment' }, { label: 'Review' }];
  return (
    <div className="stack">
      <Steps steps={steps} current={step} onStepChange={setStep} />
      <div className="row">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Next</button>
      </div>
    </div>
  );
}
// #endregion

// #region c-Tooltip
function TooltipDemo() {
  return (
    <Tooltip content="Saves the form without sending it" placement="bottom">
      {(trigger) => <button type="button" {...trigger}>Save draft</button>}
    </Tooltip>
  );
}
// #endregion

// ---------- Table ----------

// #region c-DataTable
function DataTableDemo({ data }: { data: UseDataSource }) {
  return <DataTable data={data} label="Orders" initialState={{ pageSize: 8 }} />;
}
// #endregion

// #region c-DataFilters
function DataFiltersDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 5 });
  return (
    <div className="stack">
      <DataFilters data={data} state={state} columns={['city', 'status']} label="Filter orders" />
      <DataTable data={data} state={state} label="Filtered orders" toolbar={false} />
    </div>
  );
}
// #endregion

// #region c-ColumnFilter
function ColumnFilterDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState();
  const amount = data.snapshot.columns.find((column) => column.key === 'quantity');
  if (!amount) return <p>Waiting for the file…</p>;
  return (
    <div className="stack">
      <ColumnFilter column={amount} header="Quantity" filter={state.filters.find((f) => f.column === 'quantity')} onChange={(filter) => state.setColumnFilter('quantity', filter)} />
      <pre className="plain">{JSON.stringify(state.filters, null, 1) || '[]'}</pre>
    </div>
  );
}
// #endregion

// ---------- Charts ----------

// #region c-BarChart
function BarChartDemo({ data }: { data: UseDataSource }) {
  return <BarChart data={data} label="Revenue by category" groupBy="category" measures={[{ column: 'amount', fn: 'sum', label: 'Revenue' }]} height={280} />;
}
// #endregion

// #region c-DonutChart
function DonutChartDemo({ data }: { data: UseDataSource }) {
  return <DonutChart data={data} label="Orders by channel" groupBy="channel" height={260} />;
}
// #endregion

// #region c-LineChart
function LineChartDemo({ data }: { data: UseDataSource }) {
  return <LineChart data={data} label="Revenue over time" x="date" y="amount" buckets={48} height={260} />;
}
// #endregion

// #region c-AreaChart
function AreaChartDemo({ data }: { data: UseDataSource }) {
  return <AreaChart data={data} label="Items sold over time" x="date" y="quantity" buckets={48} height={240} />;
}
// #endregion

// #region c-Histogram
function HistogramDemo({ data }: { data: UseDataSource }) {
  return <Histogram data={data} label="Order sizes" column="amount" bins={30} height={240} />;
}
// #endregion

// #region c-ScatterChart
function ScatterChartDemo({ data }: { data: UseDataSource }) {
  return <ScatterChart data={data} label="Amount against unit price" x="unit_price" y="amount" limit={2000} height={300} />;
}
// #endregion

// #region c-CandlestickChart
function CandlestickChartDemo() {
  // makeStocks() builds a CSV File of prices for this page. Use your own file here.
  const file = useMemo(() => makeStocks(), []);
  const prices = useDataSource([file], { columns: stockColumns });
  return <CandlestickChart data={prices} label="Share price" time="time" open="open" high="high" low="low" close="close" volume="volume" bucket="week" timeZone="UTC" height={320} />;
}
// #endregion

// #region c-Sparkline
function SparklineDemo({ data }: { data: UseDataSource }) {
  return (
    <p className="row">
      Revenue this year <Sparkline data={data} x="date" y="amount" label="Revenue over time" width={160} height={32} />
    </p>
  );
}
// #endregion

// #region c-StatCard
function StatCardDemo({ data }: { data: UseDataSource }) {
  return (
    <div className="stats">
      <StatCard data={data} column="amount" fn="sum" title="Revenue" unit="$" trend={{ x: 'date' }} />
      <StatCard data={data} column="quantity" fn="max" title="Most items in one order" />
    </div>
  );
}
// #endregion

// ---------- Data hooks ----------

// #region c-useDataSource
function UseDataSourceDemo({ data }: { data: UseDataSource }) {
  const { status, progress, rowCount, columns, revision } = data.snapshot;
  return (
    <dl className="facts">
      <div><dt>status</dt><dd>{status}</dd></div>
      <div><dt>progress</dt><dd>{Math.round(progress * 100)}%</dd></div>
      <div><dt>rowCount</dt><dd>{rowCount.toLocaleString()}</dd></div>
      <div><dt>revision</dt><dd>{revision}</dd></div>
      <div><dt>columns</dt><dd>{columns.map((column) => \`\${column.key}:\${column.type}\`).join(', ')}</dd></div>
    </dl>
  );
}
// #endregion

// #region c-useDataViewState
function UseDataViewStateDemo() {
  const state = useDataViewState({ pageSize: 10 });
  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => state.toggleSort('amount')}>Sort by amount</button>
        <button onClick={() => state.setColumnFilter('city', { op: 'equals', value: 'Paris' })}>Only Paris</button>
        <button onClick={() => state.setSearch('Customer 1')}>Search “Customer 1”</button>
        <button onClick={state.reset}>Reset</button>
      </div>
      <pre className="plain">{JSON.stringify(state.query, null, 1)}</pre>
    </div>
  );
}
// #endregion

// #region c-useDataView
function UseDataViewDemo({ data }: { data: UseDataSource }) {
  const query = useMemo(() => ({ sort: [{ column: 'amount', direction: 'desc' as const }] }), []);
  const view = useDataView(data, query, { offset: 0, limit: 5, columns: ['id', 'city', 'amount'] });
  return (
    <ol className="rows">
      {view.rows.map((row) => <li key={row.id}>{row.cells.join(' · ')}</li>)}
      <li className="lnote">{view.total.toLocaleString()} rows in all{view.loading ? ', loading…' : ''}</li>
    </ol>
  );
}
// #endregion

// #region c-useDataSummary
function UseDataSummaryDemo({ data }: { data: UseDataSource }) {
  const { stats } = useDataSummary(data, 'amount');
  if (!stats) return <p>Reading…</p>;
  return <p>{stats.count.toLocaleString()} orders, from {stats.min} to {stats.max}, mean {Number(stats.mean).toFixed(2)}, total {Number(stats.sum).toLocaleString()}.</p>;
}
// #endregion

// #region c-useDataSummaries
function UseDataSummariesDemo({ data }: { data: UseDataSource }) {
  const { stats } = useDataSummaries(data, ['amount', 'quantity', 'rating']);
  return (
    <ul className="rows">
      {Object.entries(stats ?? {}).map(([key, s]) => <li key={key}><b>{key}</b>: {s.count.toLocaleString()} values, {s.missing} missing, mean {Number(s.mean).toFixed(2)}</li>)}
    </ul>
  );
}
// #endregion

// #region c-useDataGroups
function UseDataGroupsDemo({ data }: { data: UseDataSource }) {
  const spec = useMemo(() => ({ groupBy: 'city', measures: [{ column: 'amount', fn: 'sum' as const }], limit: 5 }), []);
  const { groups } = useDataGroups(data, spec);
  return (
    <ol className="rows">
      {(groups ?? []).map((group) => <li key={group.key}>{group.key}: \${Math.round(Number(group.values[0])).toLocaleString()} from {group.count.toLocaleString()} orders</li>)}
    </ol>
  );
}
// #endregion

// #region c-useChartData
function UseChartDataDemo({ data }: { data: UseDataSource }) {
  const spec = useMemo(() => ({ kind: 'histogram' as const, column: 'amount', bins: 8 }), []);
  const { chart } = useChartData(data, spec);
  if (chart?.kind !== 'histogram') return <p>Reading…</p>;
  return (
    <ol className="rows">
      {chart.counts.map((count, i) => <li key={i}>{Math.round(chart.edges[i]!)} to {Math.round(chart.edges[i + 1]!)}: {count.toLocaleString()} orders</li>)}
    </ol>
  );
}
// #endregion

// #region c-useChartDataSet
function UseChartDataSetDemo({ data }: { data: UseDataSource }) {
  const specs = useMemo(
    () => [
      { kind: 'histogram' as const, column: 'amount', bins: 10 },
      { kind: 'series' as const, x: 'date', y: 'amount', buckets: 12 },
    ],
    [],
  );
  const { charts } = useChartDataSet(data, specs);
  return <p>{charts ? charts.map((chart) => chart.kind).join(' and ') + ' were computed in one pass.' : 'Reading…'}</p>;
}
// #endregion

// #region c-useSavedView
function UseSavedViewDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 5 });
  const saved = useSavedView(state, { key: 'docs-saved-view-demo', search: true });
  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => state.toggleSort('amount')}>Sort by amount</button>
        <button onClick={saved.save}>Save</button>
        <button onClick={() => saved.restore()} disabled={!saved.saved}>Restore</button>
        <button onClick={saved.clear} disabled={!saved.saved}>Forget</button>
      </div>
      <p role="status" className="lnote">{saved.saved ? 'A view is saved in this browser.' : 'Nothing saved.'} Sort: <code>{JSON.stringify(state.sort)}</code></p>
      <DataTable data={data} state={state} label="Orders" toolbar={false} />
    </div>
  );
}
// #endregion

// #region c-useDataHistory
function UseDataHistoryDemo({ data }: { data: UseDataSource }) {
  const history = useDataHistory(data);
  const view = useDataView(data, {}, { offset: 0, limit: 1, columns: ['id', 'quantity'] });
  const row = view.rows[0];
  return (
    <div className="row">
      <span>Order {row?.cells[0]}: quantity <b>{row?.cells[1]}</b></span>
      <button disabled={!row || history.busy} onClick={() => row && void history.apply([{ row: row.row, column: 'quantity', value: String(Number(row.cells[1]) + 1), expected: row.cells[1] }])}>+1</button>
      <button disabled={!history.canUndo} onClick={() => void history.undo()}>Undo</button>
      <button disabled={!history.canRedo} onClick={() => void history.redo()}>Redo</button>
    </div>
  );
}
// #endregion

/** Demos that need no data, and demos that are given the page's data source. */
export const plainDemos: Partial<Record<ComponentName, ComponentType>> = {
  TextField: TextFieldDemo, PasswordField: PasswordFieldDemo, TextArea: TextAreaDemo, SearchField: SearchFieldDemo,
  DateField: DateFieldDemo, NumberField: NumberFieldDemo, CurrencyField: CurrencyFieldDemo, Select: SelectDemo,
  Combobox: ComboboxDemo, Slider: SliderDemo, FileDrop: FileDropDemo, Checkbox: CheckboxDemo, Switch: SwitchDemo,
  RadioGroup: RadioGroupDemo, StateSwitch: StateSwitchDemo, CheckboxGroup: CheckboxGroupDemo, Field: FieldDemo,
  SubmitButton: SubmitButtonDemo, ErrorSummary: ErrorSummaryDemo, ProgressBar: ProgressBarDemo, Skeleton: SkeletonDemo,
  Pagination: PaginationDemo, Steps: StepsDemo, Tooltip: TooltipDemo, CandlestickChart: CandlestickChartDemo,
  useDataViewState: UseDataViewStateDemo,
};

export const dataDemos: Partial<Record<ComponentName, ComponentType<{ data: UseDataSource }>>> = {
  DataTable: DataTableDemo, DataFilters: DataFiltersDemo, ColumnFilter: ColumnFilterDemo, BarChart: BarChartDemo,
  DonutChart: DonutChartDemo, LineChart: LineChartDemo, AreaChart: AreaChartDemo, Histogram: HistogramDemo,
  ScatterChart: ScatterChartDemo, Sparkline: SparklineDemo, StatCard: StatCardDemo, useDataSource: UseDataSourceDemo,
  useDataView: UseDataViewDemo, useDataSummary: UseDataSummaryDemo, useDataSummaries: UseDataSummariesDemo,
  useDataGroups: UseDataGroupsDemo, useChartData: UseChartDataDemo, useChartDataSet: UseChartDataSetDemo,
  useSavedView: UseSavedViewDemo, useDataHistory: UseDataHistoryDemo,
};
`]);function Or({id:e,title:t,hint:n,wide:r,children:i}){let[a,o]=(0,v.useState)(!1),[s,c]=(0,v.useState)(0),l=(0,v.useId)(),d=Dr[e];return(0,R.jsxs)(`section`,{className:`lab`,id:e,"aria-labelledby":l,children:[(0,R.jsxs)(`div`,{className:`lab-head`,children:[(0,R.jsx)(`h3`,{id:l,children:t}),(0,R.jsxs)(`div`,{className:`lab-tools`,role:`group`,"aria-label":`${t}: view`,children:[(0,R.jsxs)(`button`,{"aria-pressed":!a,onClick:()=>o(!1),children:[(0,R.jsx)(`i`,{}),`Live`]}),d&&(0,R.jsxs)(`button`,{"aria-pressed":a,onClick:()=>o(!0),children:[(0,R.jsx)(u,{id:`code`}),`Code`]})]}),a&&d?(0,R.jsx)(h,{label:`Copy`,value:d}):(0,R.jsx)(`button`,{className:`reset`,"aria-label":`Restart ${t}`,title:`Restart this demo`,onClick:()=>c(e=>e+1),children:(0,R.jsx)(u,{id:`reset`})})]}),(0,R.jsx)(`p`,{className:`lab-hint`,children:n}),(0,R.jsx)(`div`,{className:`lab-live lib`+(r?` wide`:``),"data-hl-theme":`dark`,hidden:a,children:(0,R.jsx)(`div`,{className:`lab-run`,children:i},s)}),a&&d&&(0,R.jsx)(p,{code:d})]})}function kr({children:e,...t}){return(0,R.jsx)(Or,{...t,children:e})}function $({children:e,...t}){let{data:n}=_r();return(0,R.jsx)(Or,{...t,children:e(n)})}function Ar({data:e}){let[t,n]=(0,v.useState)(`city`),[r,i]=(0,v.useState)(`sum`);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(ze,{label:`Group by`,options:[`city`,`category`,`channel`,`status`].map(e=>({value:e,label:e})),value:t,onChange:e=>n(e.target.value)}),(0,R.jsx)(K,{label:`Measure`,options:[{value:`sum`,label:`Total`},{value:`mean`,label:`Average`},{value:`count`,label:`Orders`}],value:r,onValueChange:e=>i(e)})]}),(0,R.jsx)(an,{data:e,label:`Order amount by ${t}`,groupBy:t,measures:[{column:`amount`,fn:r,label:r===`count`?`Orders`:`Amount`}],limit:12,height:300})]})}function jr({data:e}){return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(on,{data:e,label:`Orders by status`,groupBy:`status`,height:260}),(0,R.jsx)(on,{data:e,label:`Revenue by channel`,groupBy:`channel`,measure:{column:`amount`,fn:`sum`,label:`Revenue`},height:260})]})}function Mr({data:e}){let[t,n]=(0,v.useState)(48);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(K,{label:`Detail`,options:[{value:`12`,label:`Coarse`},{value:`48`,label:`Medium`},{value:`120`,label:`Fine`}],value:String(t),onValueChange:e=>n(Number(e))}),(0,R.jsx)(ln,{data:e,label:`Revenue over time`,x:`date`,y:`amount`,buckets:t,height:280}),(0,R.jsx)(un,{data:e,label:`Items sold over time`,x:`date`,y:`quantity`,buckets:t,height:220})]})}function Nr({data:e}){return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(fn,{data:e,label:`How big are orders?`,column:`amount`,bins:30,height:240}),(0,R.jsx)(fn,{data:e,label:`Unit prices`,column:`unit_price`,bins:20,height:240})]})}function Pr({data:e}){return(0,R.jsx)(pn,{data:e,label:`Amount against unit price`,x:`unit_price`,y:`amount`,limit:3e3,height:320})}function Fr(){let e=N([(0,v.useMemo)(()=>hr(),[])],{columns:mr}),[t,n]=(0,v.useState)(`week`);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(K,{label:`One candle per`,options:[{value:`day`,label:`Day`},{value:`week`,label:`Week`},{value:`month`,label:`Month`}],value:t,onValueChange:e=>n(e)}),(0,R.jsx)(mn,{data:e,label:`Share price`,time:`time`,open:`open`,high:`high`,low:`low`,close:`close`,volume:`volume`,bucket:t,timeZone:`UTC`,height:340})]})}function Ir({data:e}){return(0,R.jsxs)(`div`,{className:`stats`,children:[(0,R.jsx)(gn,{data:e,column:`amount`,fn:`sum`,title:`Revenue`,unit:`$`,trend:{x:`date`}}),(0,R.jsx)(gn,{data:e,column:`id`,fn:`count`,title:`Orders`,trend:{x:`date`}}),(0,R.jsx)(gn,{data:e,column:`quantity`,fn:`max`,title:`Most items in one order`}),(0,R.jsx)(gn,{data:e,column:`amount`,fn:`max`,title:`Biggest order`,unit:`$`})]})}function Lr({data:e,category:t}){let n=xe({filters:[{column:`category`,op:`equals`,value:t}]});return(0,R.jsxs)(`div`,{className:`mini`,children:[(0,R.jsx)(`b`,{children:t}),(0,R.jsx)(gn,{data:e,state:n,column:`amount`,fn:`sum`,title:`Revenue`,unit:`$`}),(0,R.jsx)(hn,{data:e,state:n,x:`date`,y:`amount`,label:`${t} revenue over time`,width:150,height:36})]})}function Rr({data:e}){return(0,R.jsx)(`div`,{className:`minis`,children:[`Books`,`Games`,`Garden`,`Home`,`Music`,`Outdoors`,`Toys`,`Wellness`].map(t=>(0,R.jsx)(Lr,{data:e,category:t},t))})}function zr({data:e}){let t=xe({pageSize:6});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`stats`,children:[(0,R.jsx)(gn,{data:e,state:t,column:`amount`,fn:`sum`,title:`Revenue`,unit:`$`}),(0,R.jsx)(gn,{data:e,state:t,column:`id`,fn:`count`,title:`Orders`})]}),(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(an,{data:e,state:t,label:`Revenue by city`,groupBy:`city`,measures:[{column:`amount`,fn:`sum`,label:`Revenue`}],height:260}),(0,R.jsx)(on,{data:e,state:t,label:`Orders by status`,groupBy:`status`,height:260})]}),(0,R.jsx)(ln,{data:e,state:t,label:`Revenue over time`,x:`date`,y:`amount`,buckets:36,height:220}),(0,R.jsx)(Xn,{data:e,state:t,label:`Matching orders`,toolbar:{search:!1,filters:!1,columns:!1,export:!1}}),(0,R.jsxs)(`p`,{className:`lnote`,children:[t.filters.length?`${t.filters.length} selection${t.filters.length===1?``:`s`} active. `:`No selection yet. `,(0,R.jsx)(`button`,{onClick:t.reset,children:`Clear`})]})]})}function Br(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)($,{id:`chart-linked`,wide:!0,title:`Linked charts and table`,hint:`Click a bar or a slice, or choose a range on the line, and everything else narrows to match, the table included. Each chart also has a View as table button for screen readers.`,children:e=>(0,R.jsx)(zr,{data:e})}),(0,R.jsx)($,{id:`chart-stats`,wide:!0,title:`Stat cards and sparklines`,hint:`A headline number with an optional trend, and a one-line chart that fits in a card or a table cell.`,children:e=>(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Ir,{data:e}),(0,R.jsx)(Rr,{data:e})]})}),(0,R.jsx)($,{id:`chart-bar`,wide:!0,title:`Bar chart`,hint:`Group by any column and pick what to measure. The engine totals the file, so a million rows draw as quickly as a hundred.`,children:e=>(0,R.jsx)(Ar,{data:e})}),(0,R.jsx)($,{id:`chart-donut`,wide:!0,title:`Donut chart`,hint:`Slices past the limit fold into “Other”. Tab to a slice and press Enter to choose it.`,children:e=>(0,R.jsx)(jr,{data:e})}),(0,R.jsx)($,{id:`chart-line`,wide:!0,title:`Line and area charts`,hint:`Rows are grouped into time buckets, so the chart never draws more points than it has pixels. Click two points, or type a From and To, to choose a range.`,children:e=>(0,R.jsx)(Mr,{data:e})}),(0,R.jsx)($,{id:`chart-histogram`,wide:!0,title:`Histogram`,hint:`The engine counts values into bins in the worker. The spike on the left is small orders; the tail is large ones.`,children:e=>(0,R.jsx)(Nr,{data:e})}),(0,R.jsx)($,{id:`chart-scatter`,wide:!0,title:`Scatter chart`,hint:`Large files are sampled, and the chart says so. Each point can be reached with the keyboard.`,children:e=>(0,R.jsx)(Pr,{data:e})}),(0,R.jsx)(kr,{id:`chart-candles`,wide:!0,title:`Candlestick chart`,hint:`Half-hour prices for two years, grouped into candles in the time zone you name. Volume is shown beneath.`,children:(0,R.jsx)(Fr,{})})]})}var Vr=e=>e.replace(/_/g,` `).replace(/^./,e=>e.toUpperCase()),Hr=[`number`,`integer`,`decimal`],Ur=[`amount`,`total`,`price`,`revenue`,`sales`,`value`,`cost`,`score`],Wr=[`category`,`type`,`status`,`region`,`country`,`city`,`channel`];function Gr({data:e}){let t=xe({pageSize:8}),n=e.snapshot.columns,r=n.find(e=>Ur.includes(e.key.toLowerCase()))??n.find(e=>Hr.includes(e.type)&&!/id$/i.test(e.key)),i=n.find(e=>Wr.includes(e.key.toLowerCase()))??n.find(e=>e.type===`text`&&!/id|name/i.test(e.key)),a=n.find(e=>e.type===`text`&&e!==i&&!/id|name/i.test(e.key)),o=n.find(e=>e.type===`date`),s=n.filter(e=>e.suggestion),c=(0,v.useRef)(new Set);return(0,v.useEffect)(()=>{if(e.snapshot.status===`ready`)for(let t of s){if(c.current.has(t.key))continue;c.current.add(t.key);let{type:n,scale:r}=t.suggestion;e.source?.setColumnType?.(t.key,{type:n,scale:r})}},[e.snapshot.status,e.snapshot.revision]),e.snapshot.status===`ready`?(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`stats`,children:[r&&(0,R.jsx)(gn,{data:e,state:t,column:r.key,fn:`sum`,title:`Total ${Vr(r.key).toLowerCase()}`,trend:o?{x:o.key}:void 0}),r&&(0,R.jsx)(gn,{data:e,state:t,column:r.key,fn:`min`,title:`Smallest ${Vr(r.key).toLowerCase()}`}),r&&(0,R.jsx)(gn,{data:e,state:t,column:r.key,fn:`max`,title:`Largest ${Vr(r.key).toLowerCase()}`}),n[0]&&(0,R.jsx)(gn,{data:e,state:t,column:n[0].key,fn:`count`,title:`Rows`})]}),(0,R.jsxs)(`div`,{className:`grid`,children:[i&&r&&(0,R.jsx)(an,{data:e,state:t,label:`${Vr(r.key)} by ${Vr(i.key).toLowerCase()}`,groupBy:i.key,measures:[{column:r.key,fn:`sum`}],limit:10,height:280}),a&&(0,R.jsx)(on,{data:e,state:t,label:`Rows by ${Vr(a.key).toLowerCase()}`,groupBy:a.key,height:280})]}),o&&r&&(0,R.jsx)(ln,{data:e,state:t,label:`${Vr(r.key)} over time`,x:o.key,y:r.key,buckets:60,height:240}),r&&(0,R.jsx)(fn,{data:e,state:t,label:`Spread of ${Vr(r.key).toLowerCase()}`,column:r.key,bins:30,height:220}),(0,R.jsx)(Xn,{data:e,state:t,label:`Rows that match`,selectable:!0})]}):(0,R.jsx)(`p`,{role:`status`,children:`Waiting for the file…`})}function Kr(){return(0,R.jsx)($,{id:`dashboard`,wide:!0,title:`A dashboard for any file`,hint:`Click a bar or a slice, choose a range on a chart, or filter the table: everything narrows together. Open your own CSV above and the same code picks columns for it.`,children:e=>(0,R.jsx)(Gr,{data:e})})}function qr(){let[e,t]=(0,v.useState)(``);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(q,{label:`Full name`,hint:`As on your passport.`,autoComplete:`name`,value:e,onChange:e=>t(e.target.value),required:!0}),(0,R.jsx)(q,{label:`Email`,type:`email`,autoComplete:`email`,error:e.length>0&&e.length<3?`Enter at least 3 characters in the name first`:void 0}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[`Typed so far: `,(0,R.jsx)(`code`,{children:e||`nothing`})]})]})}function Jr(){return(0,R.jsx)(Ue,{label:`Password`,hint:`8 characters or more.`,autoComplete:`new-password`})}function Yr(){let[e,t]=(0,v.useState)(``);return(0,R.jsx)(We,{label:`Message`,rows:4,maxLength:200,value:e,onChange:e=>t(e.target.value),hint:`${200-e.length} characters left`})}function Xr(){let[e,t]=(0,v.useState)(``),[n,r]=(0,v.useState)(``);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(rt,{label:`Search`,value:e,onChange:e=>t(e.target.value),onSearch:r}),(0,R.jsx)(`p`,{role:`status`,className:`lnote`,children:n?`Searched for “${n}”.`:`Type, press Enter to search, Escape to clear.`})]})}function Zr(){let[e,t]=(0,v.useState)(`2026-12-24`);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(He,{label:`Delivery day`,min:`2026-12-19`,max:`2027-03-31`,value:e,onChange:e=>t(e.target.value)}),(0,R.jsxs)(`p`,{className:`lnote`,children:[`The value is the text `,(0,R.jsx)(`code`,{children:e||`(empty)`}),`, not a Date.`]})]})}function Qr(){let[e,t]=(0,v.useState)(2);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Ze,{label:`Guests`,min:1,max:12,value:e,onValueChange:e=>t(e??null),hint:`Arrow keys step. Page Up and Down step ten.`}),(0,R.jsxs)(`p`,{className:`lnote`,children:[`Value: `,(0,R.jsx)(`code`,{children:String(e)})]})]})}function $r(){let[e,t]=(0,v.useState)(`19.9`);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(et,{label:`Price`,currency:`USD`,value:e,onValueChange:t}),(0,R.jsxs)(`p`,{className:`lnote`,children:[`Held as the text `,(0,R.jsx)(`code`,{children:e}),`. Leave the field and it becomes `,(0,R.jsx)(`code`,{children:`19.90`}),`.`]})]})}function ei(){let[e,t]=(0,v.useState)(``);return(0,R.jsx)(ze,{label:`Plan`,placeholder:`Choose a plan`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team`},{value:`business`,label:`Business`}],value:e,onChange:e=>t(e.target.value),hint:e?`You chose ${e}.`:`Nothing chosen yet.`})}var ti=[`Apple`,`Apricot`,`Banana`,`Blueberry`,`Cherry`,`Fig`,`Grape`,`Kiwi`,`Lemon`,`Mango`,`Orange`,`Papaya`,`Peach`,`Pear`,`Plum`].map(e=>({value:e.toLowerCase(),label:e}));function ni(){let[e,t]=(0,v.useState)(``);return(0,R.jsx)(ut,{label:`Fruit`,options:ti,value:e,onValueChange:t,limit:6,hint:`Type “p”, then use the arrow keys.`})}function ri(){let[e,t]=(0,v.useState)(40);return(0,R.jsx)(at,{label:`Volume`,value:e,onValueChange:t,min:0,max:100,step:5,formatValue:e=>`${e} percent`})}function ii(){let[e,t]=(0,v.useState)([]);return(0,R.jsx)(_t,{label:`Attachments`,hint:`PNG or PDF, up to 1 MB.`,accept:`.png,.pdf`,multiple:!0,maxSize:1e6,files:e,onFilesChange:t})}function ai(){let[e,t]=(0,v.useState)(!1);return(0,R.jsx)(je,{label:`I accept the terms of use`,checked:e,onChange:e=>t(e.target.checked),hint:e?`Thank you.`:`Required to continue.`})}function oi(){let[e,t]=(0,v.useState)(!0);return(0,R.jsx)(G,{label:`Notifications`,checked:e,onChange:e=>t(e.target.checked),hint:e?`On: you will get an email.`:`Off.`})}function si(){let[e,t]=(0,v.useState)(`m`);return(0,R.jsx)(Fe,{label:`Size`,options:[{value:`s`,label:`Small`},{value:`m`,label:`Medium`},{value:`l`,label:`Large`}],value:e,onValueChange:t})}function ci(){let[e,t]=(0,v.useState)(`auto`);return(0,R.jsx)(K,{label:`Heating`,hint:`Mode: ${e}`,options:[{value:`off`,label:`Off`},{value:`auto`,label:`Auto`},{value:`on`,label:`On`}],value:e,onValueChange:t})}function li(){let[e,t]=(0,v.useState)([`cheese`]);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Re,{label:`Toppings`,options:[{value:`cheese`,label:`Cheese`},{value:`mushroom`,label:`Mushroom`},{value:`olive`,label:`Olives`}],value:e,onValueChange:t}),(0,R.jsxs)(`p`,{className:`lnote`,children:[`Value: `,(0,R.jsx)(`code`,{children:JSON.stringify(e)})]})]})}function ui(){let[e,t]=(0,v.useState)(`#b49aff`);return(0,R.jsx)(W,{label:`Accent colour`,hint:`Any control can sit inside a Field.`,children:n=>(0,R.jsx)(`input`,{...n,type:`color`,value:e,onChange:e=>t(e.target.value)})})}function di(){let[e,t]=(0,v.useState)(0),n=r({initialValues:{note:`Hello`},onSubmit:async()=>{await new Promise(e=>setTimeout(e,1200)),t(e=>e+1)}});return(0,R.jsxs)(`form`,{...n.formProps,className:`stack`,children:[(0,R.jsx)(q,{form:n,name:`note`,label:`Note`}),(0,R.jsx)(U,{form:n,children:n.submitting?`Saving…`:`Save`}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[`Saved `,e,` time`,e===1?``:`s`,`. Press it twice quickly: the second press is ignored.`]})]})}function fi(){let e=r({initialValues:{name:``,email:``},fields:{name:{validate:e=>String(e).trim()?void 0:`Enter your name`},email:{validate:e=>String(e).includes(`@`)?void 0:`Enter an email address`}}});return(0,R.jsxs)(`form`,{...e.formProps,className:`stack`,children:[(0,R.jsx)(ke,{form:e,headingLevel:3,title:`There is a problem`,labels:{name:`Name`,email:`Email`}}),(0,R.jsx)(q,{form:e,name:`name`,label:`Name`}),(0,R.jsx)(q,{form:e,name:`email`,label:`Email`,type:`email`}),(0,R.jsx)(U,{form:e,children:`Send`})]})}function pi(){let[e,t]=(0,v.useState)(10);return f(()=>t(e=>e>=100?0:e+5),250),(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Ce,{label:`Uploading report.pdf`,value:e}),(0,R.jsx)(Ce,{label:`Preparing`}),(0,R.jsx)(Ce,{label:`Files`,value:3,max:12,formatValue:(e,t)=>`${e} of ${t} files`})]})}function mi(){return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(we,{label:`Loading comments`,lines:3}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(we,{shape:`circle`,label:`Loading avatar`}),(0,R.jsx)(we,{shape:`rect`,label:`Loading image`})]})]})}function hi(){let[e,t]=(0,v.useState)(5);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Ee,{page:e,pageCount:30,onPageChange:t}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[`Page `,e,` of 30`]})]})}function gi(){let[e,t]=(0,v.useState)(1),n=[{label:`Account`,description:`Your details`},{label:`Payment`},{label:`Review`}];return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(De,{steps:n,current:e,onStepChange:t}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{disabled:e===0,onClick:()=>t(e-1),children:`Back`}),(0,R.jsx)(`button`,{disabled:e===n.length-1,onClick:()=>t(e+1),children:`Next`})]})]})}function _i(){return(0,R.jsx)(ot,{content:`Saves the form without sending it`,placement:`bottom`,children:e=>(0,R.jsx)(`button`,{type:`button`,...e,children:`Save draft`})})}function vi({data:e}){return(0,R.jsx)(Xn,{data:e,label:`Orders`,initialState:{pageSize:8}})}function yi({data:e}){let t=xe({pageSize:5});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Mn,{data:e,state:t,columns:[`city`,`status`],label:`Filter orders`}),(0,R.jsx)(Xn,{data:e,state:t,label:`Filtered orders`,toolbar:!1})]})}function bi({data:e}){let t=xe(),n=e.snapshot.columns.find(e=>e.key===`quantity`);return n?(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(jn,{column:n,header:`Quantity`,filter:t.filters.find(e=>e.column===`quantity`),onChange:e=>t.setColumnFilter(`quantity`,e)}),(0,R.jsx)(`pre`,{className:`plain`,children:JSON.stringify(t.filters,null,1)||`[]`})]}):(0,R.jsx)(`p`,{children:`Waiting for the file…`})}function xi({data:e}){return(0,R.jsx)(an,{data:e,label:`Revenue by category`,groupBy:`category`,measures:[{column:`amount`,fn:`sum`,label:`Revenue`}],height:280})}function Si({data:e}){return(0,R.jsx)(on,{data:e,label:`Orders by channel`,groupBy:`channel`,height:260})}function Ci({data:e}){return(0,R.jsx)(ln,{data:e,label:`Revenue over time`,x:`date`,y:`amount`,buckets:48,height:260})}function wi({data:e}){return(0,R.jsx)(un,{data:e,label:`Items sold over time`,x:`date`,y:`quantity`,buckets:48,height:240})}function Ti({data:e}){return(0,R.jsx)(fn,{data:e,label:`Order sizes`,column:`amount`,bins:30,height:240})}function Ei({data:e}){return(0,R.jsx)(pn,{data:e,label:`Amount against unit price`,x:`unit_price`,y:`amount`,limit:2e3,height:300})}function Di(){let e=N([(0,v.useMemo)(()=>hr(),[])],{columns:mr});return(0,R.jsx)(mn,{data:e,label:`Share price`,time:`time`,open:`open`,high:`high`,low:`low`,close:`close`,volume:`volume`,bucket:`week`,timeZone:`UTC`,height:320})}function Oi({data:e}){return(0,R.jsxs)(`p`,{className:`row`,children:[`Revenue this year `,(0,R.jsx)(hn,{data:e,x:`date`,y:`amount`,label:`Revenue over time`,width:160,height:32})]})}function ki({data:e}){return(0,R.jsxs)(`div`,{className:`stats`,children:[(0,R.jsx)(gn,{data:e,column:`amount`,fn:`sum`,title:`Revenue`,unit:`$`,trend:{x:`date`}}),(0,R.jsx)(gn,{data:e,column:`quantity`,fn:`max`,title:`Most items in one order`})]})}function Ai({data:e}){let{status:t,progress:n,rowCount:r,columns:i,revision:a}=e.snapshot;return(0,R.jsxs)(`dl`,{className:`facts`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`status`}),(0,R.jsx)(`dd`,{children:t})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`progress`}),(0,R.jsxs)(`dd`,{children:[Math.round(n*100),`%`]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`rowCount`}),(0,R.jsx)(`dd`,{children:r.toLocaleString()})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`revision`}),(0,R.jsx)(`dd`,{children:a})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`columns`}),(0,R.jsx)(`dd`,{children:i.map(e=>`${e.key}:${e.type}`).join(`, `)})]})]})}function ji(){let e=xe({pageSize:10});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{onClick:()=>e.toggleSort(`amount`),children:`Sort by amount`}),(0,R.jsx)(`button`,{onClick:()=>e.setColumnFilter(`city`,{op:`equals`,value:`Paris`}),children:`Only Paris`}),(0,R.jsx)(`button`,{onClick:()=>e.setSearch(`Customer 1`),children:`Search “Customer 1”`}),(0,R.jsx)(`button`,{onClick:e.reset,children:`Reset`})]}),(0,R.jsx)(`pre`,{className:`plain`,children:JSON.stringify(e.query,null,1)})]})}function Mi({data:e}){let t=ne(e,(0,v.useMemo)(()=>({sort:[{column:`amount`,direction:`desc`}]}),[]),{offset:0,limit:5,columns:[`id`,`city`,`amount`]});return(0,R.jsxs)(`ol`,{className:`rows`,children:[t.rows.map(e=>(0,R.jsx)(`li`,{children:e.cells.join(` · `)},e.id)),(0,R.jsxs)(`li`,{className:`lnote`,children:[t.total.toLocaleString(),` rows in all`,t.loading?`, loading…`:``]})]})}function Ni({data:e}){let{stats:t}=re(e,`amount`);return t?(0,R.jsxs)(`p`,{children:[t.count.toLocaleString(),` orders, from `,t.min,` to `,t.max,`, mean `,Number(t.mean).toFixed(2),`, total `,Number(t.sum).toLocaleString(),`.`]}):(0,R.jsx)(`p`,{children:`Reading…`})}function Pi({data:e}){let{stats:t}=ae(e,[`amount`,`quantity`,`rating`]);return(0,R.jsx)(`ul`,{className:`rows`,children:Object.entries(t??{}).map(([e,t])=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`b`,{children:e}),`: `,t.count.toLocaleString(),` values, `,t.missing,` missing, mean `,Number(t.mean).toFixed(2)]},e))})}function Fi({data:e}){let{groups:t}=se(e,(0,v.useMemo)(()=>({groupBy:`city`,measures:[{column:`amount`,fn:`sum`}],limit:5}),[]));return(0,R.jsx)(`ol`,{className:`rows`,children:(t??[]).map(e=>(0,R.jsxs)(`li`,{children:[e.key,`: $`,Math.round(Number(e.values[0])).toLocaleString(),` from `,e.count.toLocaleString(),` orders`]},e.key))})}function Ii({data:e}){let{chart:t}=ie(e,(0,v.useMemo)(()=>({kind:`histogram`,column:`amount`,bins:8}),[]));return t?.kind===`histogram`?(0,R.jsx)(`ol`,{className:`rows`,children:t.counts.map((e,n)=>(0,R.jsxs)(`li`,{children:[Math.round(t.edges[n]),` to `,Math.round(t.edges[n+1]),`: `,e.toLocaleString(),` orders`]},n))}):(0,R.jsx)(`p`,{children:`Reading…`})}function Li({data:e}){let{charts:t}=oe(e,(0,v.useMemo)(()=>[{kind:`histogram`,column:`amount`,bins:10},{kind:`series`,x:`date`,y:`amount`,buckets:12}],[]));return(0,R.jsx)(`p`,{children:t?t.map(e=>e.kind).join(` and `)+` were computed in one pass.`:`Reading…`})}function Ri({data:e}){let t=xe({pageSize:5}),n=he(t,{key:`docs-saved-view-demo`,search:!0});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{onClick:()=>t.toggleSort(`amount`),children:`Sort by amount`}),(0,R.jsx)(`button`,{onClick:n.save,children:`Save`}),(0,R.jsx)(`button`,{onClick:()=>n.restore(),disabled:!n.saved,children:`Restore`}),(0,R.jsx)(`button`,{onClick:n.clear,disabled:!n.saved,children:`Forget`})]}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[n.saved?`A view is saved in this browser.`:`Nothing saved.`,` Sort: `,(0,R.jsx)(`code`,{children:JSON.stringify(t.sort)})]}),(0,R.jsx)(Xn,{data:e,state:t,label:`Orders`,toolbar:!1})]})}function zi({data:e}){let t=ge(e),n=ne(e,{},{offset:0,limit:1,columns:[`id`,`quantity`]}).rows[0];return(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsxs)(`span`,{children:[`Order `,n?.cells[0],`: quantity `,(0,R.jsx)(`b`,{children:n?.cells[1]})]}),(0,R.jsx)(`button`,{disabled:!n||t.busy,onClick:()=>n&&void t.apply([{row:n.row,column:`quantity`,value:String(Number(n.cells[1])+1),expected:n.cells[1]}]),children:`+1`}),(0,R.jsx)(`button`,{disabled:!t.canUndo,onClick:()=>void t.undo(),children:`Undo`}),(0,R.jsx)(`button`,{disabled:!t.canRedo,onClick:()=>void t.redo(),children:`Redo`})]})}var Bi={TextField:qr,PasswordField:Jr,TextArea:Yr,SearchField:Xr,DateField:Zr,NumberField:Qr,CurrencyField:$r,Select:ei,Combobox:ni,Slider:ri,FileDrop:ii,Checkbox:ai,Switch:oi,RadioGroup:si,StateSwitch:ci,CheckboxGroup:li,Field:ui,SubmitButton:di,ErrorSummary:fi,ProgressBar:pi,Skeleton:mi,Pagination:hi,Steps:gi,Tooltip:_i,CandlestickChart:Di,useDataViewState:ji},Vi={DataTable:vi,DataFilters:yi,ColumnFilter:bi,BarChart:xi,DonutChart:Si,LineChart:Ci,AreaChart:wi,Histogram:Ti,ScatterChart:Ei,Sparkline:Oi,StatCard:ki,useDataSource:Ai,useDataView:Mi,useDataSummary:Ni,useDataSummaries:Pi,useDataGroups:Fi,useChartData:Ii,useChartDataSet:Li,useSavedView:Ri,useDataHistory:zi},Hi=e=>e>1e6?`${(e/1e6).toFixed(1)} MB`:e>1e3?`${(e/1e3).toFixed(0)} KB`:`${e} B`;function Ui({data:e}){let{status:t,progress:n,rowCount:r,columns:i,files:a,issues:o,memory:s,revision:c,incomplete:l}=e.snapshot;return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`dl`,{className:`facts`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Status`}),(0,R.jsxs)(`dd`,{children:[t,t===`opening`?`, ${Math.round(n*100)}%`:``]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Rows`}),(0,R.jsxs)(`dd`,{children:[r.toLocaleString(),l?` so far`:``]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Files`}),(0,R.jsx)(`dd`,{children:a.map(e=>`${e.name} (${Hi(e.size)}, ${e.format})`).join(`, `)||`none`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Memory`}),(0,R.jsxs)(`dd`,{children:[Hi(s.used),` of `,Hi(s.limit),`, peak `,Hi(s.peak)]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Revision`}),(0,R.jsx)(`dd`,{children:c})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Problems`}),(0,R.jsx)(`dd`,{children:Object.entries(o.counts).map(([e,t])=>`${t} ${e}`).join(`, `)||`none found`})]})]}),(0,R.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`Columns the engine found`,tabIndex:0,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`col`,children:`Column`}),(0,R.jsx)(`th`,{scope:`col`,children:`Type`}),(0,R.jsx)(`th`,{scope:`col`,children:`Suggestion`})]})}),(0,R.jsx)(`tbody`,{children:i.map(t=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`row`,children:t.key}),(0,R.jsx)(`td`,{children:t.type}),(0,R.jsx)(`td`,{children:t.suggestion?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`span`,{children:[t.suggestion.type,`, `,t.suggestion.reason,` `]}),(0,R.jsx)(`button`,{onClick:()=>void e.source?.setColumnType?.(t.key,t.suggestion.type),children:`Apply`})]}):`–`})]},t.key))})]})})]})}function Wi({data:e}){let[t,n]=(0,v.useState)(``),[r,i]=(0,v.useState)(`amount`),[a,o]=(0,v.useState)(0),s=ne(e,(0,v.useMemo)(()=>({search:t,sort:[{column:r,direction:`desc`}]}),[t,r]),{offset:a,limit:6,columns:[`id`,`city`,`category`,`amount`]});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(q,{label:`Search`,type:`search`,value:t,onChange:e=>{n(e.target.value),o(0)}}),(0,R.jsx)(ze,{label:`Sort by (largest first)`,options:[`amount`,`quantity`,`date`,`unit_price`].map(e=>({value:e,label:e})),value:r,onChange:e=>i(e.target.value)})]}),(0,R.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`Rows from useDataView`,tabIndex:0,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsx)(`tr`,{children:s.columns.map(e=>(0,R.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,R.jsx)(`tbody`,{children:s.rows.map(e=>(0,R.jsx)(`tr`,{children:e.cells.map((e,t)=>(0,R.jsx)(`td`,{children:e},t))},e.id))})]})}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[s.loading?`Reading… `:``,s.total.toLocaleString(),` matching rows, showing `,a+1,` to `,a+s.rows.length,`.`,` `,(0,R.jsx)(`button`,{disabled:a===0,onClick:()=>o(Math.max(0,a-6)),children:`Previous`}),` `,(0,R.jsx)(`button`,{disabled:a+6>=s.total,onClick:()=>o(a+6),children:`Next`})]})]})}function Gi({data:e}){let[t,n]=(0,v.useState)(``),{stats:r,loading:i}=ae(e,[`amount`,`quantity`,`rating`,`unit_price`],(0,v.useMemo)(()=>t?{filters:[{column:`city`,op:`equals`,value:t}]}:{},[t]),{unique:!0});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(ze,{label:`Only orders from`,placeholder:`All cities`,options:[`Austin`,`Berlin`,`Cairo`,`Lagos`,`Osaka`,`Paris`].map(e=>({value:e,label:e})),value:t,onChange:e=>n(e.target.value)}),(0,R.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`Column statistics`,tabIndex:0,children:(0,R.jsxs)(`table`,{"aria-busy":i,children:[(0,R.jsx)(`thead`,{children:(0,R.jsx)(`tr`,{children:[`Column`,`Count`,`Missing`,`Min`,`Max`,`Mean`,`Sum`,`Unique`].map(e=>(0,R.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,R.jsx)(`tbody`,{children:Object.entries(r??{}).map(([e,t])=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`row`,children:e}),(0,R.jsx)(`td`,{children:t.count.toLocaleString()}),(0,R.jsx)(`td`,{children:t.missing}),(0,R.jsx)(`td`,{children:t.min}),(0,R.jsx)(`td`,{children:t.max}),(0,R.jsx)(`td`,{children:t.mean?Number(t.mean).toFixed(2):`–`}),(0,R.jsx)(`td`,{children:t.sum?Number(t.sum).toLocaleString():`–`}),(0,R.jsx)(`td`,{children:t.unique??`–`})]},e))})]})})]})}function Ki({data:e}){let[t,n]=(0,v.useState)(`category`),{groups:r,truncated:i,loading:a}=se(e,(0,v.useMemo)(()=>({groupBy:t,measures:[{column:`amount`,fn:`sum`}],limit:12}),[t])),o=Math.max(1,...(r??[]).map(e=>Number(e.values[0]??0)));return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(K,{label:`Group orders by`,options:[`category`,`channel`,`status`,`city`].slice(0,4).map(e=>({value:e,label:e})),value:t,onValueChange:n}),(0,R.jsx)(`ul`,{className:`bars`,"aria-busy":a,children:(r??[]).map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`span`,{children:e.key}),(0,R.jsx)(`meter`,{min:0,max:o,value:Number(e.values[0]??0),"aria-label":`${e.key}: total amount`}),(0,R.jsxs)(`output`,{children:[`$`,Math.round(Number(e.values[0]??0)).toLocaleString(),` from `,e.count.toLocaleString(),` orders`]})]},e.key))}),i&&(0,R.jsx)(`p`,{className:`lnote`,children:`More groups exist than the limit.`})]})}function qi({data:e}){let t=ge(e),n=ne(e,{},{offset:0,limit:5,columns:[`id`,`city`,`quantity`]});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`First five rows`,tabIndex:0,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`col`,children:`Order`}),(0,R.jsx)(`th`,{scope:`col`,children:`City`}),(0,R.jsx)(`th`,{scope:`col`,children:`Quantity`}),(0,R.jsx)(`th`,{scope:`col`,children:`Change`})]})}),(0,R.jsx)(`tbody`,{children:n.rows.map(e=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{children:e.cells[0]}),(0,R.jsx)(`td`,{children:e.cells[1]}),(0,R.jsx)(`td`,{children:e.cells[2]}),(0,R.jsx)(`td`,{children:(0,R.jsx)(`button`,{disabled:t.busy,onClick:()=>void t.apply([{row:e.row,column:`quantity`,value:String(Number(e.cells[2])+1),expected:e.cells[2]}]),children:`+1`})})]},e.id))})]})}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{disabled:!t.canUndo||t.busy,onClick:()=>void t.undo(),children:`Undo`}),(0,R.jsx)(`button`,{disabled:!t.canRedo||t.busy,onClick:()=>void t.redo(),children:`Redo`}),(0,R.jsxs)(`span`,{role:`status`,className:`lnote`,children:[t.count,` edit`,t.count===1?``:`s`,` so far. The file on disk is never changed.`]})]})]})}function Ji({data:e}){let t=xe({pageSize:6}),n=he(t,{key:`hooklink-docs-orders-view`,filterColumns:[`city`,`category`,`status`],search:!0});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(`p`,{className:`lnote`,children:`Sort, filter or search, then Save. Reload the page and Restore: the view comes back. It is kept in this browser only.`}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{onClick:n.save,children:`Save this view`}),(0,R.jsx)(`button`,{onClick:()=>n.restore(),disabled:!n.saved,children:`Restore`}),(0,R.jsx)(`button`,{onClick:n.clear,disabled:!n.saved,children:`Forget it`}),(0,R.jsx)(`span`,{role:`status`,className:`lnote`,children:n.saved?`A view is saved.`:`Nothing saved yet.`})]}),(0,R.jsx)(Xn,{data:e,label:`Orders with a saved view`,state:t,toolbar:{search:!0,filters:!0,columns:!1,export:!1}})]})}function Yi({data:e}){let{chart:t,loading:n}=ie(e,(0,v.useMemo)(()=>({kind:`series`,x:`date`,y:`amount`,buckets:8}),[]));return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(`p`,{className:`lnote`,children:`Eight time buckets of revenue, computed in the worker. Nothing here draws: you could feed these numbers to any chart library.`}),t?.kind===`series`&&(0,R.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`Series data`,tabIndex:0,children:(0,R.jsxs)(`table`,{"aria-busy":n,children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`col`,children:`Bucket`}),(0,R.jsx)(`th`,{scope:`col`,children:`From`}),(0,R.jsx)(`th`,{scope:`col`,children:`Revenue`})]})}),(0,R.jsx)(`tbody`,{children:t.points.map((e,t)=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`row`,children:t+1}),(0,R.jsx)(`td`,{children:new Date(e.x).toISOString().slice(0,10)}),(0,R.jsx)(`td`,{children:e.y===null?`–`:Math.round(e.y).toLocaleString()})]},t))})]})})]})}function Xi({data:e}){let[t,n]=(0,v.useState)(``),[r,i]=(0,v.useState)(!1);async function a(){if(!e.source?.export)return;i(!0);let t=e.source.export({filters:[{column:`status`,op:`equals`,value:`Returned`}]},{format:`csv`,columns:[`id`,`date`,`city`,`amount`]}).getReader(),r=new TextDecoder,a=``,o=0;for(;;){let{done:e,value:n}=await t.read();if(e)break;o+=n.byteLength,a.split(`
`).length<7&&(a+=r.decode(n,{stream:!0}))}n(`${a.split(`
`).slice(0,6).join(`
`)}\n…\n(${Hi(o)} in all)`),i(!1)}return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(`button`,{disabled:r||e.snapshot.status!==`ready`,onClick:()=>void a(),children:r?`Exporting…`:`Export returned orders as CSV`}),(0,R.jsx)(`pre`,{"aria-live":`polite`,className:`plain`,children:t||`The first lines appear here. The table’s Export button saves a real file.`})]})}function Zi(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)($,{id:`engine-source`,wide:!0,title:`useDataSource: what the engine knows`,hint:`The snapshot updates while a file is read. Columns start as text; the engine suggests types and you decide. Press Apply on a suggestion.`,children:e=>(0,R.jsx)(Ui,{data:e})}),(0,R.jsx)($,{id:`engine-view`,wide:!0,title:`useDataView: rows on demand`,hint:`Ask for a window of rows with a query. Only these six are copied out of the worker; the file stays where it is.`,children:e=>(0,R.jsx)(Wi,{data:e})}),(0,R.jsx)($,{id:`engine-summaries`,wide:!0,title:`useDataSummaries: statistics for columns`,hint:`Count, missing values, min, max, mean, sum and distinct values, for the whole file or for a filtered part of it.`,children:e=>(0,R.jsx)(Gi,{data:e})}),(0,R.jsx)($,{id:`engine-groups`,wide:!0,title:`useDataGroups: group and total`,hint:`A group-by with measures, run in the worker. The meter bars are drawn from the result.`,children:e=>(0,R.jsx)(Ki,{data:e})}),(0,R.jsx)($,{id:`engine-chart-data`,wide:!0,title:`useChartData: numbers for any chart`,hint:`The charts in the UI package are built on this hook. Use it to draw with your own library.`,children:e=>(0,R.jsx)(Yi,{data:e})}),(0,R.jsx)($,{id:`engine-history`,wide:!0,title:`useDataHistory: edits with undo and redo`,hint:`Edits are patches kept by the engine, checked against the value you expected, and never written to the file.`,children:e=>(0,R.jsx)(qi,{data:e})}),(0,R.jsx)($,{id:`engine-saved`,wide:!0,title:`useSavedView: remember a view`,hint:`Sort, filters, search and page size are saved under a key, and restored on request or automatically.`,children:e=>(0,R.jsx)(Ji,{data:e})}),(0,R.jsx)($,{id:`engine-export`,wide:!0,title:`Exporting a filtered view as a stream`,hint:`Rows are written as they are read. Here the stream is read into a preview instead of a file.`,children:e=>(0,R.jsx)(Xi,{data:e})})]})}function Qi(){let[e,t]=(0,v.useState)(``),n=r({initialValues:{name:``,email:``,password:``,plan:``,terms:!1},fields:{name:{validate:e=>String(e).trim()?void 0:`Enter your name`},email:{validate:e=>/^\S+@\S+\.\S+$/.test(String(e))?void 0:`Enter an email address like you@example.com`},password:{validate:e=>String(e).length>=8?void 0:`Use at least 8 characters`},plan:{validate:e=>e?void 0:`Choose a plan`},terms:{validate:e=>e?void 0:`Accept the terms to continue`}},onSubmit:async e=>{await new Promise(e=>setTimeout(e,700)),t(`Welcome, ${e.name}. Your ${e.plan} plan is ready.`)}});return(0,R.jsxs)(`form`,{...n.formProps,className:`stack`,children:[(0,R.jsx)(ke,{form:n,title:`Fix these to continue`,labels:{terms:`Terms`}}),(0,R.jsx)(q,{form:n,name:`name`,label:`Full name`,autoComplete:`name`,required:!0}),(0,R.jsx)(q,{form:n,name:`email`,type:`email`,label:`Email`,hint:`We only write about your account.`,autoComplete:`email`,required:!0}),(0,R.jsx)(Ue,{form:n,name:`password`,label:`Password`,hint:`8 characters or more.`,autoComplete:`new-password`,required:!0}),(0,R.jsx)(ze,{form:n,name:`plan`,label:`Plan`,placeholder:`Choose a plan`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team, $12 a month`},{value:`business`,label:`Business, $40 a month`}],required:!0}),(0,R.jsx)(je,{form:n,name:`terms`,label:`I accept the terms of use`}),(0,R.jsx)(U,{form:n,children:n.submitting?`Creating account…`:`Create account`}),(0,R.jsx)(`p`,{role:`status`,children:e})]})}function $i(){let[e,t]=(0,v.useState)(``),[n,r]=(0,v.useState)(``),[i,a]=(0,v.useState)(``);return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(q,{label:`Website`,type:`url`,placeholder:`https://example.com`,hint:`type=url asks phones for a URL keyboard.`}),(0,R.jsx)(q,{label:`Phone`,type:`tel`,autoComplete:`tel`,inputMode:`tel`}),(0,R.jsx)(He,{label:`Date of birth`,max:`2012-12-31`,hint:`The browser's own picker.`}),(0,R.jsx)(He,{label:`Meeting`,type:`datetime-local`}),(0,R.jsx)(We,{label:`Bio`,rows:3,maxLength:140,value:e,onChange:e=>t(e.target.value),hint:`${140-e.length} characters left`}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(rt,{label:`Search the docs`,value:n,onChange:e=>r(e.target.value),onSearch:a}),(0,R.jsx)(`p`,{role:`status`,className:`lnote`,children:i?`You pressed Enter on “${i}”.`:`Press Enter to search, Escape to clear.`})]})]})}function ea(){let[e,t]=(0,v.useState)(2),[n,r]=(0,v.useState)(`1234.5`),[i,a]=(0,v.useState)(`980`),[o,s]=(0,v.useState)(40);return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(Ze,{label:`Quantity`,value:e,onValueChange:e=>t(e??null),min:0,max:99,hint:`Arrow keys step, Page Up and Down step ten.`}),(0,R.jsx)(et,{label:`Price in euros`,currency:`EUR`,locale:`fr-FR`,decimalSeparator:`,`,value:n,onValueChange:r,hint:`Held as the text “1234.50”, never a float.`}),(0,R.jsx)(et,{label:`Price in yen`,currency:`JPY`,locale:`ja-JP`,value:i,onValueChange:a,hint:`Yen has no decimal places.`}),(0,R.jsx)(at,{label:`Volume`,min:0,max:100,step:5,value:o,onValueChange:s,formatValue:e=>`${e}%`}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote wide-note`,children:[`quantity `,String(e),`, price `,(0,R.jsx)(`code`,{children:n}),`, yen `,(0,R.jsx)(`code`,{children:i}),`, volume `,o]})]})}function ta(){let e=r({initialValues:{news:!0,dark:!1,heating:`auto`,size:`m`,toppings:[`cheese`],country:`de`}}),t=a(e);return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(je,{form:e,name:`news`,label:`Send me the newsletter`,hint:`A checkbox is for one yes or no.`}),(0,R.jsx)(G,{form:e,name:`dark`,label:`Dark mode`,hint:`A switch applies as soon as you flip it.`}),(0,R.jsx)(K,{form:e,name:`heating`,label:`Heating`,hint:`Three states: a labelled group of radio buttons.`,options:[{value:`off`,label:`Off`},{value:`auto`,label:`Auto`},{value:`on`,label:`On`}]}),(0,R.jsx)(Fe,{form:e,name:`size`,label:`Size`,options:[{value:`s`,label:`Small`},{value:`m`,label:`Medium`},{value:`l`,label:`Large`},{value:`xl`,label:`Extra large`,disabled:!0}]}),(0,R.jsx)(Re,{form:e,name:`toppings`,label:`Toppings`,options:[{value:`cheese`,label:`Cheese`},{value:`mushroom`,label:`Mushroom`},{value:`olive`,label:`Olives`}]}),(0,R.jsx)(ze,{form:e,name:`country`,label:`Country`,options:[{value:`de`,label:`Germany`},{value:`fr`,label:`France`},{value:`jp`,label:`Japan`}]}),(0,R.jsx)(`p`,{role:`status`,className:`lnote wide-note`,children:(0,R.jsx)(`code`,{children:JSON.stringify(t)})})]})}var na=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.Denmark.Egypt.Finland.France.Germany.Ghana.Greece.India.Ireland.Italy.Japan.Kenya.Mexico.Nigeria.Norway.Peru.Poland.Portugal.Spain.Sweden.Switzerland.Turkey.Uruguay`.split(`.`).map(e=>({value:e.toLowerCase(),label:e}));function ra(){let[e,t]=(0,v.useState)(``),[n,r]=(0,v.useState)(``);return(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(ut,{label:`Country`,options:na,value:e,onValueChange:t,limit:8,hint:`Type “ger”, then use the arrow keys. Enter chooses without submitting.`}),(0,R.jsx)(ut,{label:`Tag`,options:[{value:`bug`,label:`bug`},{value:`feature`,label:`feature`},{value:`docs`,label:`docs`}],value:n,onValueChange:r,allowCustom:!0,hint:`allowCustom keeps text that is not in the list.`}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote wide-note`,children:[`country: `,(0,R.jsx)(`code`,{children:e||`none`}),`, tag: `,(0,R.jsx)(`code`,{children:n||`none`})]})]})}function ia(){let[e,t]=(0,v.useState)([]),[n,r]=(0,v.useState)(``);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(_t,{label:`Receipts`,hint:`Images or PDF, up to 1 MB each, at most 3.`,accept:`image/*,.pdf`,multiple:!0,maxSize:1e6,maxFiles:3,files:e,onFilesChange:t,onReject:e=>r(`${e.length} file${e.length===1?` was`:`s were`} not added.`)}),(0,R.jsx)(`p`,{role:`status`,className:`lnote`,children:n||`Drop files here, or press the button. Nothing is uploaded.`})]})}function aa(){let[e,t]=(0,v.useState)(0),[n,r]=(0,v.useState)(!0);return f(()=>t(e=>e>=100?0:e+4),200),(0,v.useEffect)(()=>{let e=setTimeout(()=>r(!1),2200);return()=>clearTimeout(e)},[]),(0,R.jsxs)(`div`,{className:`grid`,children:[(0,R.jsx)(Ce,{label:`Uploading report.pdf`,value:e}),(0,R.jsx)(Ce,{label:`Indeterminate work`}),n?(0,R.jsx)(we,{label:`Loading profile`,lines:3}):(0,R.jsx)(`p`,{children:`Loaded. Restart the demo to see the skeleton again.`}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(we,{shape:`circle`,label:`Loading avatar`}),(0,R.jsx)(we,{shape:`rect`,label:`Loading chart`})]})]})}function oa(){let[e,t]=(0,v.useState)(7),[n,r]=(0,v.useState)(1),i=[{label:`Account`,description:`Your details`},{label:`Payment`,description:`Card or invoice`},{label:`Review`},{label:`Done`}];return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Ee,{page:e,pageCount:42,onPageChange:t}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[`Page `,e,` of 42`]}),(0,R.jsx)(De,{steps:i,current:n,onStepChange:r}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{disabled:n===0,onClick:()=>r(n-1),children:`Back`}),(0,R.jsx)(`button`,{disabled:n===i.length-1,onClick:()=>r(n+1),children:`Next`}),(0,R.jsx)(ot,{content:`Tooltips open on hover and on focus, and Escape closes them.`,placement:`top`,children:e=>(0,R.jsx)(`button`,{...e,children:`What is this?`})})]})]})}var sa=[`account`,`plan`,`review`],ca={account:[`email`],plan:[`plan`],review:[]};function la(){let[e,t]=(0,v.useState)(!1),n=r({initialValues:{email:``,plan:`team`},fields:{email:{validate:e=>String(e).includes(`@`)?void 0:`Enter an email address`}},onSubmit:async()=>{await new Promise(e=>setTimeout(e,500)),t(!0)}}),i=o(sa,{validateStep:e=>n.validate([...ca[e]])}),s=a(n);return e?(0,R.jsxs)(`p`,{role:`status`,children:[`Thank you. Your `,s.plan,` plan is on its way to `,s.email,`.`]}):(0,R.jsxs)(`form`,{...n.formProps,className:`stack`,children:[(0,R.jsx)(De,{steps:[{label:`Account`},{label:`Plan`},{label:`Review`}],current:i.index,onStepChange:e=>void i.goTo(sa[e])}),i.step===`account`&&(0,R.jsx)(q,{form:n,name:`email`,type:`email`,label:`Email`,required:!0}),i.step===`plan`&&(0,R.jsx)(Fe,{form:n,name:`plan`,label:`Plan`,options:[{value:`team`,label:`Team`},{value:`business`,label:`Business`}]}),i.step===`review`&&(0,R.jsxs)(`p`,{children:[`Send `,(0,R.jsx)(`b`,{children:s.plan}),` to `,(0,R.jsx)(`b`,{children:s.email}),`?`]}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{type:`button`,disabled:i.isFirst,onClick:i.back,children:`Back`}),i.isLast?(0,R.jsx)(U,{form:n,children:n.submitting?`Sending…`:`Finish`}):(0,R.jsx)(`button`,{type:`button`,disabled:i.checking,onClick:()=>void i.next(),children:`Next`})]})]})}var ua=[{value:`#b49aff`,name:`Violet`},{value:`#5ce6bb`,name:`Mint`},{value:`#ffb347`,name:`Amber`}];function da(){let[e,t]=(0,v.useState)(`#b49aff`);return(0,R.jsx)(W,{label:`Brand colour`,hint:`Field wires the label, hint and error to any control you draw.`,kind:`radiogroup`,children:n=>(0,R.jsx)(`div`,{className:`row`,role:`radiogroup`,"aria-labelledby":n.id+`-label`,id:n.id,children:ua.map(n=>(0,R.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e===n.value,"aria-label":n.name,className:`swatch`,style:{background:n.value},onClick:()=>t(n.value)},n.value))})})}var fa=[{value:`#8ab4ff`,label:`Blue`},{value:`#b49aff`,label:`Violet`},{value:`#5ce6bb`,label:`Mint`},{value:`#ffb347`,label:`Amber`}];function pa(){let[e,t]=(0,v.useState)(`#b49aff`),[n,r]=(0,v.useState)(8);return(0,R.jsxs)(`div`,{className:`stack`,style:{"--hl-color-accent":e,"--hl-color-focus":e,"--hl-radius":`${n}px`},children:[(0,R.jsx)(ze,{label:`Accent`,options:fa,value:e,onChange:e=>t(e.target.value)}),(0,R.jsx)(at,{label:`Corner radius`,min:0,max:24,value:n,onValueChange:r,formatValue:e=>`${e}px`}),(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(je,{label:`A checkbox`,defaultChecked:!0}),(0,R.jsx)(G,{label:`A switch`,defaultChecked:!0}),(0,R.jsx)(`button`,{className:`primary`,children:`A button`})]})]})}function ma(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(kr,{id:`signup`,title:`A complete form`,hint:`Press Create account empty. The error summary appears, focus goes to the first problem, and each message is tied to its field.`,children:(0,R.jsx)(Qi,{})}),(0,R.jsx)(kr,{id:`text`,title:`Text, dates and search`,hint:`Text-like fields keep the browser's own keyboard and picker. The search field clears on Escape.`,children:(0,R.jsx)($i,{})}),(0,R.jsx)(kr,{id:`numbers`,title:`Numbers, money and sliders`,hint:`Money is held as a decimal string. Try 1.234,56 in euros, and the arrow keys in the quantity.`,children:(0,R.jsx)(ea,{})}),(0,R.jsx)(kr,{id:`choices`,title:`Choices`,hint:`One checkbox, one switch, a three-state switch, radios, a checkbox group and a select, all bound to one form. The values update as you click.`,children:(0,R.jsx)(ta,{})}),(0,R.jsx)(kr,{id:`combobox`,title:`Combobox`,hint:`Follows the ARIA combobox pattern. The number of results is announced to screen readers.`,children:(0,R.jsx)(ra,{})}),(0,R.jsx)(kr,{id:`files`,title:`File drop`,hint:`Drag files from your desktop or press the button. Wrong types and sizes are refused with a message.`,children:(0,R.jsx)(ia,{})}),(0,R.jsx)(kr,{id:`feedback`,title:`Progress and loading`,hint:`A progress bar with a name and a value, an indeterminate one, and skeletons that announce themselves.`,children:(0,R.jsx)(aa,{})}),(0,R.jsx)(kr,{id:`navigation`,title:`Pagination, steps and tooltips`,hint:`Page links collapse with a gap, steps are a list with the current one marked, and the tooltip opens on focus too.`,children:(0,R.jsx)(oa,{})}),(0,R.jsx)(kr,{id:`wizard`,title:`A multi-step form`,hint:`Next checks only the current step. Go back and what you typed is still there.`,children:(0,R.jsx)(la,{})}),(0,R.jsx)(kr,{id:`custom-field`,title:`Your own control inside a Field`,hint:`Field is the part under every component: use it to give a custom control the same label, hint and error wiring.`,children:(0,R.jsx)(da,{})}),(0,R.jsx)(kr,{id:`theming`,title:`Theming with variables`,hint:`Change the accent and the corner radius. No stylesheet is edited: three custom properties are set on a wrapper.`,children:(0,R.jsx)(pa,{})})]})}var ha=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),ga={id:{header:`Order`,width:90,align:`end`,pinned:!0},date:{header:`Date`,width:120},city:{header:`City`,width:110},category:{header:`Category`,width:120},channel:{header:`Channel`,width:100},customer:{header:`Customer`,width:150},quantity:{header:`Qty`,width:80,align:`end`},amount:{header:`Amount`,width:130,align:`end`,render:e=>e?ha.format(Number(e)):``},unit_price:{header:`Unit price`,width:120,align:`end`},discount:{header:`Discount`,width:110,align:`end`,render:e=>Number(e)?`${Math.round(Number(e)*100)}%`:`–`},rating:{header:`Rating`,width:120,render:e=>e?`★`.repeat(Number(e)):`–`},express:{header:`Express`,width:110,render:e=>e===`true`?`⚡ Express`:``},status:{header:`Status`,width:120,render:e=>(0,R.jsx)(`span`,{className:`badge ${e.toLowerCase()}`,children:e})}};function _a({data:e}){return(0,R.jsx)(Xn,{data:e,label:`Orders`,columns:ga,initialState:{pageSize:10,sort:[{column:`date`,direction:`desc`}]},pageSizes:[10,25,50,100],exportName:`orders`})}function va({data:e}){return(0,R.jsx)(Xn,{data:e,label:`All orders`,mode:`scroll`,rowHeight:40,columns:ga,toolbar:{search:!0,columns:!0}})}function ya({data:e}){return(0,R.jsx)(Xn,{data:e,label:`Editable orders`,editable:!0,initialState:{pageSize:8},columns:{...ga,id:{...ga.id,editable:!1},city:{...ga.city,validate:e=>e.trim()?void 0:`A city is required`},quantity:{...ga.quantity,validate:e=>Number(e)>=1?void 0:`At least 1`},amount:{...ga.amount,editable:!1}}})}function ba({data:e}){let[t,n]=(0,v.useState)({pinned:[`id`],hidden:[`customer`,`channel`]});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsxs)(`div`,{className:`row`,children:[(0,R.jsx)(`button`,{onClick:()=>n({pinned:[`id`,`date`],hidden:[]}),children:`Pin order and date`}),(0,R.jsx)(`button`,{onClick:()=>n({hidden:[`customer`,`channel`,`discount`,`unit_price`,`rating`,`express`]}),children:`Compact`}),(0,R.jsx)(`button`,{onClick:()=>n({}),children:`Reset`})]}),(0,R.jsx)(Xn,{data:e,label:`Orders with controlled columns`,columns:ga,columnState:t,onColumnStateChange:n,initialState:{pageSize:6},toolbar:{search:!1,filters:!1,columns:!0,export:!1}}),(0,R.jsx)(`p`,{className:`lnote`,children:(0,R.jsx)(`code`,{children:JSON.stringify(t)})})]})}function xa({data:e}){let t=xe({pageSize:8});return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(Mn,{data:e,state:t,columns:[`city`,`category`,`status`,`amount`],label:`Filter the orders`}),(0,R.jsx)(Xn,{data:e,label:`Filtered orders`,state:t,columns:ga,toolbar:{search:!0,filters:!1,columns:!1,export:!0}}),(0,R.jsxs)(`p`,{className:`lnote`,children:[t.filters.length,` filter`,t.filters.length===1?``:`s`,` on. `,(0,R.jsx)(`button`,{onClick:t.reset,children:`Clear everything`})]})]})}function Sa({data:e}){let t=xe({pageSize:8}),[n,r]=(0,v.useState)(!0);return(0,R.jsxs)(`div`,{className:`stack`,children:[(0,R.jsx)(G,{label:`Show the selection bar`,checked:n,onChange:e=>r(e.target.checked)}),(0,R.jsx)(Xn,{data:e,label:`Orders you can pick`,state:t,selectable:n,columns:ga,toolbar:{search:!0,columns:!1,filters:!1,export:!0}}),(0,R.jsxs)(`p`,{role:`status`,className:`lnote`,children:[t.selection.all?`Every matching row is selected.`:`${t.selection.ids.size} row${t.selection.ids.size===1?``:`s`} picked.`,` `,(0,R.jsx)(`button`,{onClick:t.clearSelection,children:`Clear`}),` `,(0,R.jsx)(`button`,{onClick:t.selectAll,children:`Select all matching`})]})]})}function Ca(){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)($,{id:`table-pages`,wide:!0,title:`Pages, sorting, search and filters`,hint:`Click a header to sort, shift-click to add a second sort. Use Filters for per-column conditions, Columns to hide or pin, and Export for a CSV of what you see.`,children:e=>(0,R.jsx)(_a,{data:e})}),(0,R.jsx)($,{id:`table-scroll`,wide:!0,title:`Scroll through every row`,hint:`Switch the sample to 500,000 rows and drag the scrollbar to the end. The table keeps 20 or so rows in the page; the worker sends only what is in view.`,children:e=>(0,R.jsx)(va,{data:e})}),(0,R.jsx)($,{id:`table-edit`,wide:!0,title:`Editing with undo and redo`,hint:`Press Enter or double-click a cell to edit it. Try an empty city or a quantity of 0. Then use Undo and Redo in the toolbar.`,children:e=>(0,R.jsx)(ya,{data:e})}),(0,R.jsx)($,{id:`table-columns`,wide:!0,title:`Pin, hide and resize columns`,hint:`Drag a header edge, or use its narrower and wider buttons. The state is yours to keep, in a URL or in storage.`,children:e=>(0,R.jsx)(ba,{data:e})}),(0,R.jsx)($,{id:`table-filters`,wide:!0,title:`Filters outside the table`,hint:`DataFilters is a separate part that shares one view state with the table. Set a condition in the panel and the table narrows; ColumnFilter, the control inside each header filter, is exported too.`,children:e=>(0,R.jsx)(xa,{data:e})}),(0,R.jsx)($,{id:`table-selection`,wide:!0,title:`Choosing rows`,hint:`Tick rows, or the page checkbox. “Select all matching” covers rows you have not scrolled to, and the engine counts them.`,children:e=>(0,R.jsx)(Sa,{data:e})})]})}function wa(){return(0,R.jsx)(`div`,{className:`labs lib`,"data-hl-theme":`dark`,children:(0,R.jsx)(ma,{})})}function Ta({children:e,own:t=!1}){return(0,R.jsxs)(br,{allowOwn:t,children:[(0,R.jsx)(xr,{}),(0,R.jsx)(`div`,{className:`labs`,children:e})]})}var Ea=()=>(0,R.jsx)(Ta,{own:!0,children:(0,R.jsx)(Ca,{})}),Da=()=>(0,R.jsx)(Ta,{children:(0,R.jsx)(Br,{})}),Oa=()=>(0,R.jsx)(Ta,{own:!0,children:(0,R.jsx)(Zi,{})}),ka=()=>(0,R.jsx)(Ta,{own:!0,children:(0,R.jsx)(Kr,{})});function Aa({name:e}){let t=Bi[e],n=Vi[e],r=`Use it, then open Code to see exactly what is running.`;return t?(0,R.jsx)(`div`,{className:`labs lib`,"data-hl-theme":`dark`,children:(0,R.jsx)(kr,{id:`c-${e}`,title:e,hint:r,children:(0,R.jsx)(t,{})})}):n?(0,R.jsxs)(br,{children:[(0,R.jsx)(xr,{}),(0,R.jsx)(`div`,{className:`labs`,children:(0,R.jsx)($,{id:`c-${e}`,wide:!0,title:e,hint:r,children:e=>(0,R.jsx)(n,{data:e})})})]}):null}export{Da as ChartsPage,Aa as ComponentDemo,wa as Components,ka as DashboardPage,Ea as DataTablePage,Oa as EnginePage};