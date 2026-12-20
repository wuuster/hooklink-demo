import{c as e,d as t,f as n,l as r,m as i,o as a,x as o,y as s}from"./index-D8GwUXWm.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./chunk-VPCOZAJF-zphwXPhT.js";var g=o({AbortError:()=>u,DataError:()=>c,MemoryBudgetError:()=>f,WorkerSource:()=>h,WorkerTerminatedError:()=>m,createDataSource:()=>d,createWorkerTransport:()=>p}),_=o({MAX_SUMMARY_COLUMNS:()=>100,useChartData:()=>j,useChartDataSet:()=>N,useDataGroups:()=>P,useDataHistory:()=>ae,useDataSource:()=>S,useDataSummaries:()=>M,useDataSummary:()=>A,useDataView:()=>k,useDataViewState:()=>ue,useSavedView:()=>ie}),v=s(),y={status:`opening`,revision:0,columns:[],rowCount:0,progress:0,files:[],issues:{items:[],counts:{},capped:!1},incomplete:!1,error:null,memory:{used:0,peak:0,limit:0},edits:{count:0,canUndo:!1,canRedo:!1},warnings:{}},b=(e,t)=>e===t||!!e&&!!t&&e.length===t.length&&e.every((e,n)=>e===t[n]),x=()=>()=>{};function S(e,t={}){let{create:n,...r}=t,i=JSON.stringify(r),[a,o]=(0,v.useState)(e);b(a,e)||o(e);let[s,c]=(0,v.useState)(null),[l,u]=(0,v.useState)(!1),f=!a||a.length===0;f&&s!==null&&c(null),f&&l&&u(!1);let p=(0,v.useRef)(null),m=(0,v.useRef)(n);(0,v.useEffect)(()=>{m.current=n}),(0,v.useEffect)(()=>{if(!a||a.length===0){let e=p.current;p.current=null,e?.dispose();return}let e=(m.current??d)(a,JSON.parse(i)),t=!1,n,r=()=>{if(n?.(),n=void 0,t)return;let r=p.current;p.current=e,c(e),u(!1),r&&r!==e&&r.dispose()};if(!p.current)r();else{u(!0);let t=()=>{e.getSnapshot().status!==`opening`&&r()};n=e.subscribe(t),t()}return()=>{t=!0,n?.(),p.current!==e&&e.dispose()}},[a,i]),(0,v.useEffect)(()=>()=>{let e=p.current;p.current=null,e?.dispose()},[]);let h=(0,v.useCallback)(e=>s?s.subscribe(e):x(),[s]);return{source:s,snapshot:(0,v.useSyncExternalStore)(h,()=>s?s.getSnapshot():y,()=>y),switching:l}}function C(e,t,n,r=0){let[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(null),c=(0,v.useRef)(n);(0,v.useEffect)(()=>{c.current=n}),(0,v.useEffect)(()=>{if(!e)return;let n=new AbortController;return c.current(n.signal).then(e=>{n.signal.aborted||(a({key:t,scope:r,value:e}),s(null))},e=>{n.signal.aborted||e?.code===`aborted`||s({key:t,error:e instanceof Error?e:Error(String(e))})}),()=>n.abort()},[e,t,r]);let l=i!==null&&i.scope===r?i:null,u=o?.key===t;return{value:l?.value??null,loading:e&&l?.key!==t&&!u,stale:l!==null&&l.key!==t,error:u?o.error:null}}var w=(e,t)=>e!==null&&t.status!==`error`,T=new WeakMap,E=0,D=e=>{if(!e)return 0;let t=T.get(e);return t===void 0&&T.set(e,t=++E),t},O=e=>e.error?l(e.error):null;function k(e,t,n){let{source:r,snapshot:i}=e,a=C(w(r,i),JSON.stringify([D(r),i.status,i.revision,t,n]),e=>r.getRows(t,n,{signal:e}),D(r)),o=a.value;return{result:o,rows:o?.rows??[],total:o?.total??0,columns:o?.columns??[],partial:o?.partial??!1,loading:a.loading,stale:a.stale,error:a.error??O(i)}}function A(e,t,n={},r={}){let{source:i,snapshot:a}=e,o=C(w(i,a)&&a.status===`ready`&&t!==null&&!!i?.stats,JSON.stringify([D(i),a.revision,t,n,r]),e=>i.stats(t,n,{...r,signal:e}),D(i));return{stats:o.value,loading:o.loading,stale:o.stale,error:o.error}}function j(e,t,n={}){let{source:r,snapshot:i}=e,a=C(w(r,i)&&i.status===`ready`&&t!==null&&!!r?.chart,JSON.stringify([D(r),i.revision,t,n]),e=>r.chart(t,n,{signal:e}),D(r));return{chart:a.value,loading:a.loading,stale:a.stale,error:a.error}}function M(e,t,n={},r={}){let{source:i,snapshot:a}=e,o=t??a.columns.slice(0,100).map(e=>e.key),s=C(w(i,a)&&a.status===`ready`&&o.length>0&&!!i?.stats,JSON.stringify([D(i),a.revision,o,n,r]),async e=>{let t=await Promise.all(o.map(t=>i.stats(t,n,{...r,signal:e})));return Object.fromEntries(o.map((e,n)=>[e,t[n]]))},D(i));return{stats:s.value,loading:s.loading,stale:s.stale,error:s.error}}function N(e,t,n={}){let{source:r,snapshot:i}=e,a=t.slice(0,12),o=C(w(r,i)&&i.status===`ready`&&a.length>0&&!!r?.chart,JSON.stringify([D(r),i.revision,a,n]),e=>Promise.all(a.map(t=>r.chart(t,n,{signal:e}))),D(r));return{charts:o.value,loading:o.loading,stale:o.stale,error:o.error}}function P(e,t,n={}){let{source:r,snapshot:i}=e,a=C(w(r,i)&&i.status===`ready`&&t!==null&&!!r?.aggregate,JSON.stringify([D(r),i.revision,t,n]),e=>r.aggregate(t,n,{signal:e}),D(r));return{groups:a.value?.groups??null,truncated:a.value?.truncated??!1,loading:a.loading,stale:a.stale,error:a.error}}var ee=new Set([`asc`,`desc`]),te=new Set([`locale`,`natural`,`code`]),ne=new Set([`equals`,`eq`,`ne`,`gt`,`gte`,`lt`,`lte`,`between`,`contains`,`startsWith`,`endsWith`,`in`,`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),F=new Set([`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),I=()=>{try{return typeof localStorage>`u`?null:localStorage}catch{return null}},L=e=>typeof e==`string`;function re(e,t){if(!e)return null;let n;try{n=JSON.parse(e)}catch{return null}if(!n||typeof n!=`object`)return null;let r=n;if(r.version!==1)return null;let i=[];if(Array.isArray(r.sort))for(let e of r.sort.slice(0,20)){let t=e;t&&L(t.column)&&i.push({column:t.column,...L(t.direction)&&ee.has(t.direction)?{direction:t.direction}:{},...L(t.collation)&&te.has(t.collation)?{collation:t.collation}:{}})}let a=[];if(Array.isArray(r.filters))for(let e of r.filters.slice(0,50)){let n=e;if(!n||!L(n.column)||!t.has(n.column)||!L(n.op)||!ne.has(n.op))continue;let r=n.op,i=Array.isArray(n.values)&&n.values.every(L)?n.values.slice(0,1e3):null;(r===`in`?i===null:!F.has(r)&&!L(n.value))||(r!==`between`||L(n.value2))&&a.push({column:n.column,op:n.op,...L(n.value)?{value:n.value}:{},...L(n.value2)?{value2:n.value2}:{},...i?{values:i}:{},...n.caseSensitive===!0?{caseSensitive:!0}:{},...n.not===!0?{not:!0}:{}})}let o=Number(r.pageSize);return{version:1,sort:i,filters:a,pageSize:Number.isFinite(o)&&o>=1&&o<=1e4?Math.floor(o):0,search:L(r.search)?r.search.slice(0,1e3):``,...`extra`in r?{extra:r.extra}:{}}}function ie(e,t){let{key:n,filterColumns:r=[],search:i=!1,autoSave:a=!1}=t,o=t.storage===void 0?I():t.storage,[s,c]=(0,v.useState)(!1),l=(0,v.useRef)({state:e,options:t,storage:o});(0,v.useEffect)(()=>{l.current={state:e,options:t,storage:o}});let u=r.join(`\0`),d=(0,v.useCallback)(()=>{let{state:e,options:t}=l.current,n=new Set(t.filterColumns??[]);return{version:1,sort:e.sort,pageSize:e.pageSize,search:t.search?e.search:``,filters:e.filters.filter(e=>n.has(e.column)),...t.extra===void 0?{}:{extra:t.extra}}},[]),f=(0,v.useCallback)(()=>{let{storage:e}=l.current;if(e)try{e.setItem(n,JSON.stringify(d())),c(!0)}catch{}},[d,n]),p=(0,v.useCallback)(()=>{let{state:e,options:t,storage:r}=l.current;if(!r)return!1;let i;try{i=re(r.getItem(n),new Set(t.filterColumns??[]))}catch{return!1}return i?(e.setSort(i.sort),i.pageSize>0&&e.setPageSize(i.pageSize),e.setFilters(i.filters),t.search&&e.setSearch(i.search),`extra`in i&&t.onRestoreExtra?.(i.extra),c(!0),!0):!1},[n]),m=(0,v.useCallback)(()=>{try{l.current.storage?.removeItem(n)}catch{}c(!1)},[n]);(0,v.useEffect)(()=>{try{c(o?.getItem(n)!=null)}catch{c(!1)}},[n,o]);let h=JSON.stringify([e.sort,e.pageSize,i?e.search:``,e.filters,t.extra,u]),g=(0,v.useRef)(h);return(0,v.useEffect)(()=>{if(a===!1||g.current===h)return;g.current=h;let e=setTimeout(f,a);return()=>clearTimeout(e)},[h,a,f]),{saved:s,save:f,restore:p,clear:m}}function ae(e){let{source:t,snapshot:n}=e,[r,i]=(0,v.useState)(0),a=(0,v.useCallback)(async e=>{if(!t?.edit)throw new c(`unsupported`,`this data source cannot be edited`);i(e=>e+1);try{return await e(t.edit)}finally{i(e=>e-1)}},[t]),o=(0,v.useCallback)((e,t)=>a(n=>n.apply(e,t)),[a]),s=(0,v.useCallback)(()=>a(e=>e.undo()),[a]),l=(0,v.useCallback)(()=>a(e=>e.redo()),[a]);return{count:n.edits.count,canUndo:n.edits.canUndo,canRedo:n.edits.canRedo,busy:r>0,apply:o,undo:s,redo:l}}var oe=new Set,se=(e,t)=>({...e,...t,page:0,all:!1,ids:oe});function ce(e,t){switch(t.t){case`page`:return{...e,page:Math.max(0,Math.floor(t.page)||0)};case`size`:return{...e,pageSize:Math.max(1,Math.floor(t.size)||1),page:0};case`sort`:return{...e,sort:t.sort,page:0};case`toggleSort`:{let n=e.sort.find(e=>e.column===t.column),r=n?n.direction===`desc`?null:{...n,direction:`desc`}:{column:t.column,direction:`asc`},i=t.additive?e.sort.filter(e=>e.column!==t.column):[],a=t.additive&&n&&r?e.sort.map(e=>e.column===t.column?r:e):r?[...i,r]:i;return{...e,sort:a,page:0}}case`filters`:return se(e,{filters:t.filters});case`columnFilter`:{let n=e.filters.filter(e=>e.column!==t.column);return se(e,{filters:t.filter?[...n,{...t.filter,column:t.column}]:n})}case`search`:return se(e,{search:t.search});case`reset`:return t.to;case`toggle`:{let n=new Set(e.ids);return n.delete(t.id)||n.add(t.id),{...e,ids:n}}case`set`:{let n=new Set(e.ids),r=e.all?!t.selected:t.selected;for(let e of t.ids)r?n.add(e):n.delete(e);return{...e,ids:n}}case`all`:return{...e,all:!0,ids:oe};case`clear`:return{...e,all:!1,ids:oe}}}var le=e=>({page:0,pageSize:Math.max(1,e.pageSize??50),sort:e.sort??[],filters:e.filters??[],search:e.search??``,all:!1,ids:oe});function ue(e={}){let[t,n]=(0,v.useReducer)(ce,e,le),{page:r,pageSize:i,sort:a,filters:o,search:s,all:c,ids:l}=t,u=(0,v.useMemo)(()=>{let e={};return a.length&&(e.sort=a),o.length&&(e.filters=o),s&&(e.search=s),e},[a,o,s]),d=(0,v.useMemo)(()=>({all:c,ids:l,isSelected:e=>c?!l.has(e):l.has(e),count:e=>c?Math.max(0,e-l.size):l.size}),[c,l]),f=(0,v.useMemo)(()=>le(e),[e.pageSize,e.sort,e.filters,e.search]);return{query:u,page:r,pageSize:i,offset:r*i,pageCount:(0,v.useCallback)(e=>Math.max(1,Math.ceil(e/i)),[i]),setPage:(0,v.useCallback)(e=>n({t:`page`,page:e}),[]),setPageSize:(0,v.useCallback)(e=>n({t:`size`,size:e}),[]),sort:a,setSort:(0,v.useCallback)(e=>n({t:`sort`,sort:e}),[]),toggleSort:(0,v.useCallback)((e,t={})=>n({t:`toggleSort`,column:e,additive:!!t.additive}),[]),filters:o,setFilters:(0,v.useCallback)(e=>n({t:`filters`,filters:e}),[]),setColumnFilter:(0,v.useCallback)((e,t)=>n({t:`columnFilter`,column:e,filter:t}),[]),search:s,setSearch:(0,v.useCallback)(e=>n({t:`search`,search:e}),[]),reset:(0,v.useCallback)(()=>n({t:`reset`,to:f}),[f]),selection:d,toggleSelected:(0,v.useCallback)(e=>n({t:`toggle`,id:e}),[]),setSelected:(0,v.useCallback)((e,t)=>n({t:`set`,ids:e,selected:t}),[]),selectAll:(0,v.useCallback)(()=>n({t:`all`}),[]),clearSelection:(0,v.useCallback)(()=>n({t:`clear`}),[])}}var R=a(),z=(...e)=>e.filter(Boolean).join(` `)||void 0;function de({form:e,name:t,options:r,render:i}){let a=n(e,t,r);return(0,R.jsx)(R.Fragment,{children:i(a)})}function B(e,t,n){if(!e.form)return n(void 0);if(typeof e.name!=`string`)throw TypeError("A component bound to a form needs the `name` of a field.");return(0,R.jsx)(de,{form:e.form,name:e.name,options:t,render:n})}function V(...e){return(...t)=>{for(let n of e)n?.(...t)}}function H(...e){return t=>{for(let n of e)typeof n==`function`?n(t):n&&(n.current=t)}}function fe({label:e,value:t,max:n=100,formatValue:r,showValue:i=!0,className:a,classNames:o,...s}){let c=(0,v.useId)(),l=typeof t==`number`&&Number.isFinite(t),u=l?Math.min(n,Math.max(0,t)):void 0,d=u===void 0?void 0:r?r(u,n):`${Math.round(u/n*100)}%`;return(0,R.jsxs)(`div`,{...s,"data-hl":`progress`,"data-indeterminate":l?void 0:``,className:z(a,o?.root),children:[(0,R.jsxs)(`div`,{"data-hl-part":`header`,className:o?.header,children:[(0,R.jsx)(`label`,{htmlFor:c,"data-hl-part":`label`,className:o?.label,children:e}),i&&d!==void 0&&(0,R.jsx)(`span`,{"data-hl-part":`value`,"aria-hidden":`true`,className:o?.value,children:d})]}),(0,R.jsx)(`progress`,{id:c,"data-hl-part":`bar`,className:o?.bar,value:u,max:n,"aria-valuetext":r?d:void 0,children:d})]})}function pe({shape:e=`text`,lines:t=3,label:n,className:r,classNames:i,...a}){let o=e===`text`?Math.max(1,Math.floor(t)):1,s=Array.from({length:o},(e,t)=>(0,R.jsx)(`span`,{"data-hl-part":`block`,className:i?.block},t)),c=n!==void 0;return(0,R.jsxs)(`div`,{...a,"data-hl":`skeleton`,"data-shape":e,role:c?`status`:void 0,"aria-hidden":!c||void 0,className:z(r,i?.root),children:[c&&(0,R.jsx)(`span`,{"data-hl-part":`label`,className:i?.label,children:n}),(0,R.jsx)(`span`,{"aria-hidden":`true`,"data-hl-part":`blocks`,children:s})]})}function me(e,t,n=1,r=1){let i=new Set,a=(e,n)=>{for(let r=Math.max(1,e);r<=Math.min(t,n);r++)i.add(r)};a(1,r),a(t-r+1,t),a(e-n,e+n);let o=[...i].sort((e,t)=>e-t),s=[];return o.forEach((e,t)=>{let n=o[t-1];n!==void 0&&e-n===2?s.push(n+1):n!==void 0&&e-n>2&&s.push(`gap`),s.push(e)}),s}function he({page:e,pageCount:t,onPageChange:n,href:r,siblings:i=1,boundaries:a=1,label:o=`Pagination`,previousLabel:s=`Previous`,nextLabel:c=`Next`,pageLabel:l=e=>`Page ${e}`,className:u,classNames:d}){if(t<2)return null;let f=Math.min(t,Math.max(1,Math.floor(e))),p=(e,t,i,a,o=!1,s=!1)=>{let c={"data-hl-part":`link`,"data-kind":t,"aria-current":s?`page`:void 0,"aria-label":a,"aria-disabled":o?!0:void 0,className:z(d?.link,t!==`link`&&d?.[t])},l=t=>{if(o)return t.preventDefault();n&&(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),n(e)))};return r?(0,R.jsx)(`a`,{...c,href:o?void 0:r(e),onClick:l,children:i}):(0,R.jsx)(`button`,{...c,type:`button`,onClick:l,children:i})};return(0,R.jsx)(`nav`,{"aria-label":o,"data-hl":`pagination`,className:z(u,d?.root),children:(0,R.jsxs)(`ul`,{"data-hl-part":`list`,className:d?.list,children:[(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(f-1,`previous`,(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`‹`}),` `,s]}),void 0,f===1)}),me(f,t,i,a).map((e,t)=>e===`gap`?(0,R.jsx)(`li`,{"data-hl-part":`item`,"aria-hidden":`true`,className:d?.item,children:(0,R.jsx)(`span`,{"data-hl-part":`gap`,className:d?.gap,children:`…`})},`gap-${t}`):(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(e,`link`,e,l(e),!1,e===f)},e)),(0,R.jsx)(`li`,{"data-hl-part":`item`,className:d?.item,children:p(f+1,`next`,(0,R.jsxs)(R.Fragment,{children:[c,` `,(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`›`})]}),void 0,f===t)})]})})}function ge({steps:e,current:t,onStepChange:n,label:r=`Progress`,completedLabel:i=`completed`,orientation:a=`horizontal`,className:o,classNames:s}){return(0,R.jsx)(`nav`,{"aria-label":r,"data-hl":`steps`,"data-orientation":a,className:z(o,s?.root),children:(0,R.jsx)(`ol`,{"data-hl-part":`list`,className:s?.list,children:e.map((e,r)=>{let a=r<t?`complete`:r===t?`current`:`upcoming`,o=(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{"data-hl-part":`marker`,"aria-hidden":`true`,className:s?.marker,children:a===`complete`?`✓`:r+1}),(0,R.jsxs)(`span`,{"data-hl-part":`text`,className:s?.text,children:[(0,R.jsx)(`span`,{"data-hl-part":`label`,className:s?.label,children:e.label}),e.description&&(0,R.jsx)(`span`,{"data-hl-part":`description`,className:s?.description,children:e.description}),a===`complete`&&(0,R.jsx)(`span`,{"data-hl-part":`status`,className:s?.status,children:` (${i})`})]})]});return(0,R.jsx)(`li`,{"data-hl-part":`item`,"data-state":a,className:s?.item,children:a===`complete`&&n?(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,className:s?.step,onClick:()=>n(r),children:o}):(0,R.jsx)(`span`,{"data-hl-part":`step`,"aria-current":a===`current`?`step`:void 0,className:s?.step,children:o})},r)})})})}var _e=o({Checkbox:()=>xe,CheckboxGroup:()=>De,Combobox:()=>$e,CurrencyField:()=>Ue,DateField:()=>je,ErrorSummary:()=>ye,Field:()=>U,FileDrop:()=>ot,NumberField:()=>Be,Pagination:()=>he,PasswordField:()=>Me,ProgressBar:()=>fe,RadioGroup:()=>we,STATE_SWITCH_MAX:()=>7,SearchField:()=>Ke,Select:()=>Oe,Skeleton:()=>pe,Slider:()=>Je,StateSwitch:()=>K,Steps:()=>ge,SubmitButton:()=>ve,Switch:()=>W,TextArea:()=>Ne,TextField:()=>Ae,Tooltip:()=>Ye,cx:()=>z,formatSize:()=>et,matchesAccept:()=>tt,normalizeDecimal:()=>Re,pageItems:()=>me});function ve({form:e,onClick:t,className:n,children:r,...a}){let{submitting:o}=i(e);return(0,R.jsx)(`button`,{"data-hl":`submit-button`,type:`submit`,...a,className:z(n),"aria-busy":o?!0:void 0,"aria-disabled":o?!0:void 0,"data-busy":o?``:void 0,onClick:V(e=>{o&&e.preventDefault()},t),children:r})}function ye({form:e,title:t=`There is a problem`,labels:n,headingLevel:r=2,className:a,classNames:o}){let{errors:s,formError:c}=i(e),l=(0,v.useId)(),u=Object.entries(s);if(u.length===0&&!c)return null;let d=`h${r}`;return(0,R.jsxs)(`section`,{"data-hl":`error-summary`,"aria-labelledby":l,className:z(a,o?.root),children:[(0,R.jsx)(d,{id:l,"data-hl-part":`title`,className:o?.title,children:t}),c&&(0,R.jsx)(`p`,{"data-hl-part":`formError`,className:o?.formError,children:c}),u.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`list`,className:o?.list,children:u.map(([t,r])=>(0,R.jsx)(`li`,{"data-hl-part":`item`,className:o?.item,children:(0,R.jsx)(`a`,{"data-hl-part":`link`,className:o?.link,href:`#${e.fieldId(t)}`,onClick:n=>{n.preventDefault(),e.focus(t)},children:n?.[t]?`${n[t]}: ${r}`:r})},t))})]})}function U({label:e,hint:t,error:n,required:r,disabled:i,readOnly:a,id:o,errorId:s,labelId:c,kind:l=`control`,inline:u,className:d,classNames:f,children:p}){let m=(0,v.useId)(),h=o??`${m}-control`,g=c??`${m}-label`,_=`${m}-hint`,y=s??`${m}-error`,b=n!=null&&n!==!1&&n!==``,x=z(t?_:void 0,b?y:void 0),S={id:h};x&&(S[`aria-describedby`]=x),b&&(S[`aria-invalid`]=!0),r&&(S.required=!0),i&&(S.disabled=!0),a&&(S.readOnly=!0);let C=r?(0,R.jsx)(`span`,{"data-hl-part":`required`,className:f?.required,"aria-hidden":`true`,children:` *`}):null,w=(0,R.jsx)(`p`,{id:y,"data-hl-part":`error`,className:f?.error,"aria-live":`polite`,children:b?n:null}),T=t?(0,R.jsx)(`p`,{id:_,"data-hl-part":`hint`,className:f?.hint,children:t}):null,E={"data-hl":`field`,"data-hl-kind":l,"data-hl-layout":u?`inline`:void 0,"data-invalid":b?``:void 0,"data-disabled":i?``:void 0,"data-required":r?``:void 0,"data-readonly":a?``:void 0,className:z(d,f?.root)};if(l===`group`)return(0,R.jsxs)(`fieldset`,{...E,"aria-describedby":x,disabled:i,children:[(0,R.jsxs)(`legend`,{"data-hl-part":`label`,className:f?.label,children:[e,C]}),(0,R.jsx)(`div`,{"data-hl-part":`control`,className:f?.control,children:p(S)}),T,w]});if(l===`radiogroup`)return(0,R.jsxs)(`div`,{...E,children:[(0,R.jsxs)(`span`,{id:g,"data-hl-part":`label`,className:f?.label,children:[e,C]}),(0,R.jsx)(`div`,{role:`radiogroup`,"data-hl-part":`control`,className:f?.control,"aria-labelledby":g,"aria-describedby":x,"aria-invalid":b?!0:void 0,"aria-required":r?!0:void 0,children:p(S)}),T,w]});let D=(0,R.jsxs)(`label`,{id:c,"data-hl-part":`label`,className:f?.label,htmlFor:h,children:[e,C]}),O=(0,R.jsx)(`div`,{"data-hl-part":`control`,className:f?.control,children:p(S)});return(0,R.jsxs)(`div`,{...E,children:[u?(0,R.jsxs)(R.Fragment,{children:[O,D]}):(0,R.jsxs)(R.Fragment,{children:[D,O]}),T,w]})}function be({props:e,role:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,indeterminate:l,...u}=e,d=c;return B({form:n,name:r},{type:`checkbox`},e=>(0,R.jsx)(U,{label:i,hint:a,error:e?e.error:o,id:e?.props.id??u.id,errorId:e?.errorProps.id,required:u.required,disabled:u.disabled,readOnly:u.readOnly,inline:!0,className:s,classNames:c,children:n=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,type:`checkbox`,role:t,...u,...e?.props,name:e?e.props.name:r,onChange:V(e?.props.onChange,u.onChange),onBlur:V(e?.props.onBlur,u.onBlur),ref:H(e?.props.ref,e=>{e&&(e.indeterminate=l===!0)}),...n,className:d?.input}),t===`switch`&&(0,R.jsx)(`span`,{"data-hl-part":`track`,className:d?.track,"aria-hidden":`true`,children:(0,R.jsx)(`span`,{"data-hl-part":`thumb`,className:d?.thumb})})]})}))}function xe(e){return(0,R.jsx)(be,{props:e})}function W(e){return(0,R.jsx)(be,{props:e,role:`switch`})}function G(e,t){let[n,r]=(0,v.useState)(t.defaultValue);return[e?typeof e.value==`string`?e.value:void 0:t.value??n,n=>{e?e.setValue(n):t.value===void 0&&r(n),t.onValueChange?.(n)}]}function Se({options:e,name:t,value:n,onSelect:r,onBlur:i,disabled:a,required:o,firstRef:s,classNames:c}){return(0,R.jsx)(R.Fragment,{children:e.map((e,l)=>(0,R.jsxs)(`label`,{"data-hl-part":`option`,className:c?.option,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,className:c?.input,type:`radio`,name:t,value:e.value,checked:n===e.value,required:o,disabled:a||e.disabled,ref:l===0?s:void 0,onChange:()=>r(e.value),onBlur:i}),(0,R.jsx)(`span`,{"data-hl-part":`text`,className:c?.text,children:e.label})]},e.value))})}function Ce({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,required:c,disabled:l,readOnly:u,id:d}=e,f=(0,v.useId)(),[p,m]=G(t,e);return(0,R.jsx)(U,{kind:`radiogroup`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??d,errorId:t?.errorProps.id,required:c,disabled:l,readOnly:u,className:a,classNames:o,children:()=>(0,R.jsx)(Se,{options:s,name:t?t.props.name:e.name??f,value:p,onSelect:m,onBlur:t?t.blur:e.onBlur,disabled:l,required:c,firstRef:t?.props.ref,classNames:o})})}function we(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Ce,{props:e,field:t}))}function Te({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,required:c,disabled:l,readOnly:u,id:d}=e,f=(0,v.useId)(),[p,m]=G(t,e),h=s.findIndex(e=>e.value===p);return(0,R.jsx)(U,{kind:`radiogroup`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??d,errorId:t?.errorProps.id,required:c,disabled:l,readOnly:u,className:a,classNames:o,children:()=>(0,R.jsxs)(`span`,{"data-hl":`state-switch`,"data-count":s.length,"data-index":h>=0?h:void 0,className:o?.track,children:[(0,R.jsx)(`span`,{"data-hl-part":`thumb`,className:o?.thumb,"aria-hidden":`true`}),(0,R.jsx)(Se,{options:s,name:t?t.props.name:e.name??f,value:p,onSelect:m,onBlur:t?t.blur:e.onBlur,disabled:l,required:c,firstRef:t?.props.ref,classNames:o})]})})}function K(e){let t=e.options.length;if(t<2||t>7)throw RangeError(`StateSwitch shows 2 to 7 states, and got ${t}. For more, use a Select or a RadioGroup.`);return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Te,{props:e,field:t}))}function Ee({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,options:s,disabled:c,readOnly:l,id:u}=e,[d,f]=(0,v.useState)(e.defaultValue??[]),p=t?Array.isArray(t.value)?t.value:[]:e.value??d,m=(n,r)=>{let i=r?[...p,n]:p.filter(e=>e!==n);t?t.setValue(i):e.value===void 0&&f(i),e.onValueChange?.(i)};return(0,R.jsx)(U,{kind:`group`,label:n,hint:r,error:t?t.error:i,id:t?.props.id??u,errorId:t?.errorProps.id,disabled:c,readOnly:l,className:a,classNames:o,children:()=>s.map((n,r)=>(0,R.jsxs)(`label`,{"data-hl-part":`option`,className:o?.option,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,className:o?.input,type:`checkbox`,name:t?t.props.name:e.name,value:n.value,checked:p.includes(n.value),disabled:c||n.disabled,ref:r===0?t?.props.ref:void 0,onChange:e=>m(n.value,e.target.checked),onBlur:t?t.blur:e.onBlur}),(0,R.jsx)(`span`,{"data-hl-part":`text`,className:o?.text,children:n.label})]},n.value))})}function De(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Ee,{props:e,field:t}))}function Oe(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,options:c,placeholder:l,...u}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(U,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??u.id,errorId:e?.errorProps.id,required:u.required,disabled:u.disabled,className:o,classNames:s,children:t=>(0,R.jsxs)(`select`,{"data-hl-part":`select`,...u,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,u.onChange),onBlur:V(e?.props.onBlur,u.onBlur),ref:e?.props.ref,...t,className:s?.select,children:[l!==void 0&&(0,R.jsx)(`option`,{value:``,children:l}),c.map(e=>(0,R.jsx)(`option`,{value:e.value,disabled:e.disabled,"data-hl-part":`option`,className:s?.option,children:typeof e.label==`string`?e.label:e.value},e.value))]})}))}function ke(e,t,n){return{...t,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,t.onChange),onBlur:V(e?.props.onBlur,t.onBlur),ref:e?e.props.ref:void 0}}function q(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,type:c,...l}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(U,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??l.id,errorId:e?.errorProps.id,required:l.required,disabled:l.disabled,readOnly:l.readOnly,className:o,classNames:s,children:t=>(0,R.jsx)(`input`,{"data-hl-part":`input`,type:c,...ke(e,l,n),...t,className:s?.input})}))}function Ae({type:e=`text`,...t}){return(0,R.jsx)(q,{...t,type:e})}function je({type:e=`date`,...t}){return(0,R.jsx)(q,{...t,type:e})}function Me({showLabel:e=`Show password`,classNames:t,...n}){let[r,i]=(0,v.useState)(!1),{form:a,name:o,label:s,hint:c,error:l,className:u,...d}=n;return B({form:a,name:o},void 0,n=>(0,R.jsx)(U,{label:s,hint:c,error:n?n.error:l,id:n?.props.id??d.id,errorId:n?.errorProps.id,required:d.required,disabled:d.disabled,readOnly:d.readOnly,className:u,classNames:t,children:a=>(0,R.jsxs)(`span`,{"data-hl-part":`password`,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,type:r?`text`:`password`,autoComplete:`current-password`,...ke(n,d,o),...a,className:t?.input}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`toggle`,"aria-pressed":r,disabled:d.disabled,onClick:()=>i(!r),children:e})]})}))}function Ne(e){let{form:t,name:n,label:r,hint:i,error:a,className:o,classNames:s,...c}=e;return B({form:t,name:n},void 0,e=>(0,R.jsx)(U,{label:r,hint:i,error:e?e.error:a,id:e?.props.id??c.id,errorId:e?.errorProps.id,required:c.required,disabled:c.disabled,readOnly:c.readOnly,className:o,classNames:s,children:t=>(0,R.jsx)(`textarea`,{"data-hl-part":`textarea`,...c,...e?.props,name:e?e.props.name:n,onChange:V(e?.props.onChange,c.onChange),onBlur:V(e?.props.onBlur,c.onBlur),ref:H(e?.props.ref),...t,className:s?.textarea})}))}var Pe=e=>{let t=String(e),n=t.indexOf(`.`);return n<0?0:t.length-n-1},Fe=(e,t)=>Number(e.toFixed(Math.min(t,20))),Ie=(e,t)=>t===`.`?e:e.replace(`.`,t),Le=(e,t)=>t===`.`?e:e.replace(t,`.`);function Re(e,t,n=!1){let r=n&&e.startsWith(`-`),[i=``,a=``]=e.replace(`-`,``).split(`.`);if(!/\d/.test(i+a))return``;let o=i.replace(/^0+(?=\d)/,``)||`0`,s=a.padEnd(t,`0`).slice(0,t),c=t>0?`${o}.${s}`:o;return r&&/[1-9]/.test(c)?`-${c}`:c}function ze({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,min:f,max:p,step:m=1,decimalSeparator:h=`.`,...g}=e,[_,y]=(0,v.useState)(u),[b,x]=(0,v.useState)(null),S=(0,v.useRef)(null),C=t?t.value:l===void 0?_:l,w=typeof C==`number`&&Number.isFinite(C)?C:void 0,T=RegExp(`^${f===void 0||f<0?`-?`:``}\\d*(\\${h}\\d*)?$`),E=e=>{let t=Le(e,h);return/\d/.test(t)?Number(t):void 0},D=b!==null&&E(b)===w?b:w===void 0?``:Ie(String(w),h),O=e=>{t?t.setValue(e):l===void 0&&y(e),d?.(e)},k=e=>Math.min(p??1/0,Math.max(f??-1/0,e)),A=Math.max(Pe(m),f===void 0?0:Pe(f)),j=e=>{let t=w??f??0;x(null),O(k(Fe(t+e*m,Math.max(A,w===void 0?0:Pe(w)))))},M=Number.isInteger(m)&&(f??-1)>=0&&Number.isInteger(f??0);return(0,R.jsx)(U,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??g.id,errorId:t?.errorProps.id,required:g.required,disabled:g.disabled,readOnly:g.readOnly,className:s,classNames:c,children:e=>(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,...g,type:`text`,role:`spinbutton`,inputMode:M?`numeric`:`decimal`,name:t?t.props.name:r,value:D,"aria-valuenow":w,"aria-valuemin":f,"aria-valuemax":p,onChange:e=>{let t=e.target.value;T.test(t)&&(x(t),O(E(t)))},onBlur:V(()=>{x(null),w!==void 0&&k(w)!==w&&O(k(w))},t?()=>t.blur():void 0,g.onBlur),onKeyDown:e=>{if(g.onKeyDown?.(e),e.defaultPrevented||g.readOnly||g.disabled)return;let t={ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];t!==void 0&&(e.preventDefault(),j(t))},ref:H(S,t?.props.ref),...e,className:c?.input})})}function Be(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(ze,{props:e,field:t}))}function Ve(e,t){if(!e)return{symbol:void 0,before:!0,digits:2};try{let n=new Intl.NumberFormat(t,{style:`currency`,currency:e,currencyDisplay:`narrowSymbol`}),r=n.formatToParts(1),i=r.findIndex(e=>e.type===`currency`),a=r.findIndex(e=>e.type===`integer`);return{symbol:r[i]?.value,before:i<a,digits:n.resolvedOptions().maximumFractionDigits??2}}catch{return{symbol:e,before:!0,digits:2}}}function He({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,currency:f,locale:p=`en-US`,digits:m,allowNegative:h=!1,decimalSeparator:g=`.`,..._}=e,{symbol:y,before:b,digits:x}=Ve(f,p),S=m??x,[C,w]=(0,v.useState)(u??``),T=t?t.value:l===void 0?C:l,E=typeof T==`string`?T:``,D=RegExp(`^${h?`-?`:``}\\d*${S>0?`(\\${g}\\d{0,${S}})?`:``}$`),O=e=>{t?t.setValue(e):l===void 0&&w(e),d?.(e)};return(0,R.jsx)(U,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??_.id,errorId:t?.errorProps.id,required:_.required,disabled:_.disabled,readOnly:_.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`currency-box`,"data-position":y?b?`before`:`after`:void 0,className:c?.currency,children:[y&&b&&(0,R.jsx)(`span`,{"data-hl-part":`currency`,"aria-hidden":`true`,children:y}),(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,..._,type:`text`,inputMode:S>0?`decimal`:`numeric`,name:t?t.props.name:r,value:Ie(E,g),onChange:e=>{let t=e.target.value;D.test(t)&&O(Le(t,g))},onBlur:V(()=>{let e=Re(E,S,h);e!==E&&O(e)},t?()=>t.blur():void 0,_.onBlur),ref:t?.props.ref,...e,className:c?.input}),y&&!b&&(0,R.jsx)(`span`,{"data-hl-part":`currency`,"aria-hidden":`true`,children:y})]})})}function Ue(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(He,{props:e,field:t}))}function We(e,t){(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set)?.call(e,t),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function Ge({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,clearLabel:l=`Clear search`,onSearch:u,...d}=e,f=(0,v.useRef)(null),[p,m]=(0,v.useState)(String(d.defaultValue??``)),h=t?String(t.props.value??``):d.value===void 0?p:String(d.value),g=!d.disabled&&!d.readOnly,_=()=>{f.current&&(We(f.current,``),f.current.focus())};return(0,R.jsx)(U,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??d.id,errorId:t?.errorProps.id,required:d.required,disabled:d.disabled,readOnly:d.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`search`,className:c?.search,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,autoComplete:`off`,...d,...t?.props,type:`search`,name:t?t.props.name:r,value:h,onChange:V(t?.props.onChange,e=>m(e.target.value),d.onChange),onBlur:V(t?.props.onBlur,d.onBlur),onKeyDown:e=>{d.onKeyDown?.(e),e.defaultPrevented||(e.key===`Enter`&&u?.(e.currentTarget.value),e.key===`Escape`&&g&&h&&(e.preventDefault(),_()))},ref:H(f,t?.props.ref),...e,className:c?.input}),g&&h&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`clear`,className:c?.clear,"aria-label":l,onClick:_,children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]})})}function Ke(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Ge,{props:e,field:t}))}function qe({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,value:l,defaultValue:u,onValueChange:d,min:f=0,max:p=100,step:m=1,formatValue:h,showValue:g=!0,..._}=e,[y,b]=(0,v.useState)(u??f),x=t?Number(t.value):NaN,S=t?x:l??y,C=Number.isFinite(S)?Math.min(p,Math.max(f,S)):f,w=h?h(C):String(C);return(0,R.jsx)(U,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??_.id,errorId:t?.errorProps.id,required:_.required,disabled:_.disabled,readOnly:_.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`slider`,className:c?.slider,children:[(0,R.jsx)(`input`,{"data-hl-part":`input`,..._,type:`range`,name:t?t.props.name:r,min:f,max:p,step:m,value:C,"aria-valuetext":h?w:void 0,onChange:V(e=>{let n=e.target.valueAsNumber;t?t.setValue(n):l===void 0&&b(n),d?.(n)},_.onChange),onBlur:V(t?()=>t.blur():void 0,_.onBlur),ref:t?.props.ref,...e,required:void 0,className:c?.input}),g&&(0,R.jsx)(`output`,{"data-hl-part":`output`,htmlFor:e.id,"aria-hidden":`true`,className:c?.output,children:w})]})})}function Je(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(qe,{props:e,field:t}))}function Ye({content:e,children:n,placement:r=`top`,delay:i=300,open:a,onOpenChange:o,className:s,classNames:c}){let l=(0,v.useId)(),[u,d]=(0,v.useState)(!1),f=a??u,p=(0,v.useRef)(!1),m=(0,v.useRef)(!1),h=(0,v.useRef)(void 0),g=t(e=>{clearTimeout(h.current),d(e),o?.(e)}),_=t((e,t)=>{clearTimeout(h.current),h.current=setTimeout(()=>{(p.current||m.current)===e&&g(e)},t)});(0,v.useEffect)(()=>()=>clearTimeout(h.current),[]),(0,v.useEffect)(()=>{if(!f)return;let e=e=>{e.key===`Escape`&&(p.current=!1,m.current=!1,g(!1))};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[f,g]);let y=t(()=>{p.current=!0,f?clearTimeout(h.current):_(!0,i)}),b=t(()=>{p.current=!1,_(!1,100)}),x={"aria-describedby":l,onMouseEnter:y,onMouseLeave:b,onFocus:t(()=>{m.current=!0,f||g(!0)}),onBlur:t(()=>{m.current=!1,p.current||g(!1)})};return(0,R.jsxs)(`span`,{"data-hl":`tooltip`,"data-placement":r,"data-open":f?``:void 0,className:z(s,c?.root),children:[n(x),(0,R.jsx)(`span`,{id:l,role:`tooltip`,hidden:!f,"data-hl-part":`popup`,className:c?.popup,onMouseEnter:y,onMouseLeave:b,children:e})]})}var Xe=(e,t)=>e.label.toLocaleLowerCase().includes(t.trim().toLocaleLowerCase()),Ze=e=>e===1?`1 result`:`${e} results`;function Qe({props:e,field:t}){let{form:n,name:r,label:i,hint:a,error:o,className:s,classNames:c,options:l,value:u,defaultValue:d,onValueChange:f,onInputChange:p,filter:m,allowCustom:h=!1,limit:g=100,emptyLabel:_=`No results`,resultsLabel:y=Ze,...b}=e,x=(0,v.useId)(),S=`${x}-listbox`,C=`${x}-label`,w=e=>`${x}-option-${e}`,[T,E]=(0,v.useState)(d??``),[D,O]=(0,v.useState)(null),[k,A]=(0,v.useState)(!1),[j,M]=(0,v.useState)(-1),N=(0,v.useRef)(null),P=t?t.value:u===void 0?T:u,ee=typeof P==`string`?P:``,te=l.find(e=>e.value===ee),ne=D??te?.label??(h?ee:``),F=m===!1?l:l.filter(e=>(m??Xe)(e,D??``)),I=F.slice(0,g),L=k&&I.length>0,re=b.readOnly||b.disabled,ie=e=>{t?t.setValue(e):u===void 0&&E(e),f?.(e)},ae=e=>{e.disabled||(ie(e.value),O(null),A(!1),M(-1))},oe=(e,t)=>{for(let n=1;n<=I.length;n++){let r=((e+t*n)%I.length+I.length)%I.length;if(!I[r]?.disabled)return r}return-1};(0,v.useEffect)(()=>{L&&j>=0&&document.getElementById(w(j))?.scrollIntoView?.({block:`nearest`})},[j,L]);let se=e=>{if(b.onKeyDown?.(e),!(e.defaultPrevented||re)){if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault(),A(!0);let t=L?j:e.key===`ArrowDown`?-1:0;M(oe(t,e.key===`ArrowDown`?1:-1))}else if(e.key===`Enter`&&L&&j>=0){e.preventDefault();let t=I[j];t&&ae(t)}else e.key===`Escape`&&L&&(e.preventDefault(),A(!1),M(-1))}},ce=e=>{if(b.onBlur?.(e),A(!1),M(-1),D!==null){let e=l.find(e=>!e.disabled&&e.label.toLocaleLowerCase()===D.trim().toLocaleLowerCase());e&&ie(e.value),O(null)}t?.blur()},le=k?F.length===0?_:y(Math.min(F.length,g)):``,ue=t?t.props.name:r;return(0,R.jsx)(U,{label:i,hint:a,error:t?t.error:o,id:t?.props.id??b.id,errorId:t?.errorProps.id,labelId:C,required:b.required,disabled:b.disabled,readOnly:b.readOnly,className:s,classNames:c,children:e=>(0,R.jsxs)(`span`,{"data-hl-part":`combobox`,className:c?.combobox,children:[ue&&(0,R.jsx)(`input`,{type:`hidden`,name:ue,value:ee}),(0,R.jsx)(`input`,{"data-hl-part":`input`,spellCheck:!1,autoCapitalize:`off`,...b,type:`text`,role:`combobox`,autoComplete:`off`,"aria-autocomplete":`list`,"aria-expanded":L,"aria-controls":S,"aria-activedescendant":L&&j>=0?w(j):void 0,value:ne,onChange:e=>{let t=e.target.value;O(t),A(!0),M(-1),p?.(t),(h||t===``)&&ie(t)},onClick:e=>{b.onClick?.(e),re||A(!0)},onKeyDown:se,onBlur:ce,ref:H(N,t?.props.ref),...e,className:c?.input}),(0,R.jsxs)(`span`,{"data-hl-part":`popup`,hidden:!k,className:c?.popup,children:[(0,R.jsx)(`ul`,{id:S,role:`listbox`,"aria-labelledby":C,hidden:!L,"data-hl-part":`listbox`,className:c?.listbox,children:L&&I.map((e,t)=>(0,R.jsx)(`li`,{id:w(t),role:`option`,"aria-selected":t===j,"aria-disabled":e.disabled?!0:void 0,"data-hl-part":`option`,"data-active":t===j?``:void 0,"data-selected":e.value===ee?``:void 0,className:c?.option,onMouseDown:e=>e.preventDefault(),onClick:()=>ae(e),children:e.label},e.value))}),F.length===0&&(0,R.jsx)(`span`,{"data-hl-part":`empty`,"aria-hidden":`true`,className:c?.empty,children:_})]}),(0,R.jsx)(`span`,{role:`status`,"data-hl-part":`status`,className:c?.status,children:le})]})})}function $e(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(Qe,{props:e,field:t}))}function et(e){if(e<1024)return`${e} B`;let t=[`KB`,`MB`,`GB`,`TB`],n=e/1024,r=0;for(;n>=1024&&r<t.length-1;)n/=1024,r++;return`${n>=10?Math.round(n):Math.round(n*10)/10} ${t[r]}`}function tt(e,t){let n=(t??``).split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);if(n.length===0)return!0;let r=e.name.toLowerCase(),i=e.type.toLowerCase();return n.some(e=>e.startsWith(`.`)?r.endsWith(e):e.endsWith(`/*`)?i.startsWith(e.slice(0,-1)):i===e)}var nt=(e,t)=>e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified,rt=e=>e===0?`No files selected`:e===1?`1 file selected`:`${e} files selected`;function it(e,t){let n=e[0];if(!n)return``;let r=n.reason===`type`?`is not an accepted type of file`:n.reason===`size`?`is larger than ${et(t.maxSize??0)}`:`was not added: ${t.maxFiles===void 0?`only one file is allowed`:`no more than ${t.maxFiles} files`}`,i=e.length-1;return`${n.file.name} ${r}${i>0?`, and ${i} more ${i===1?`file was`:`files were`} not added`:``}.`}function at({props:e,field:t}){let{label:n,hint:r,error:i,className:a,classNames:o,files:s,defaultFiles:c,onFilesChange:l,accept:u,multiple:d=!1,maxSize:f,maxFiles:p,required:m,disabled:h,readOnly:g,id:_,onReject:y,buttonLabel:b=d?`Choose files`:`Choose a file`,dropLabel:x=d?`or drop files here`:`or drop a file here`,removeLabel:S=e=>`Remove ${e.name}`,filesLabel:C=rt,formatReject:w=it}=e,[T,E]=(0,v.useState)(c??[]),[D,O]=(0,v.useState)(!1),[k,A]=(0,v.useState)(``),j=(0,v.useRef)(null),M=(0,v.useRef)(null),N=t?Array.isArray(t.value)?t.value:[]:s??T,P=h||g,ee=e=>{t?t.setValue(e):s===void 0&&E(e),l?.(e)},te=e=>{if(P||e.length===0)return;let t=[],n=[];for(let r of e)tt(r,u)?f!==void 0&&r.size>f?t.push({file:r,reason:`size`}):n.push(r):t.push({file:r,reason:`type`});let r=d?p??1/0:1,i=[...d?N.filter(e=>!n.some(t=>nt(t,e))):[],...n],a=d?i.slice(0,r):n.slice(0,1);for(let e of d?i.slice(r):n.slice(1))t.push({file:e,reason:`count`});n.length>0&&ee(a),A(t.length>0?w(t,{accept:u,maxSize:f,maxFiles:p}):``),t.length>0&&y?.(t)},ne=e=>{ee(N.filter((t,n)=>n!==e)),A(``),M.current?.focus()},F=e=>[...e.dataTransfer?.types??[]].includes(`Files`),I=t?t.error??k:i??k;return(0,R.jsx)(U,{kind:`group`,label:n,hint:r,error:I||void 0,id:t?.props.id??_,errorId:t?.errorProps.id,required:m,disabled:h,readOnly:g,className:a,classNames:o,children:n=>(0,R.jsxs)(`div`,{"data-hl-part":`dropzone`,"data-dragging":D?``:void 0,className:o?.dropzone,onDragEnter:e=>{!P&&F(e)&&(e.preventDefault(),O(!0))},onDragOver:e=>{!P&&F(e)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)},onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||O(!1)},onDrop:e=>{!P&&F(e)&&(e.preventDefault(),O(!1),te([...e.dataTransfer.files]))},children:[(0,R.jsx)(`input`,{ref:j,type:`file`,hidden:!0,multiple:d,accept:u,tabIndex:-1,onChange:e=>{te([...e.target.files??[]]),e.target.value=``}}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,id:n.id,"aria-invalid":n[`aria-invalid`],"aria-describedby":n[`aria-describedby`],disabled:h,"aria-disabled":g?!0:void 0,className:o?.button,ref:H(M,t?.props.ref),onClick:()=>!g&&j.current?.click(),onBlur:t?()=>t.blur():e.onBlur,children:b}),(0,R.jsx)(`span`,{"data-hl-part":`drop`,"aria-hidden":`true`,className:o?.drop,children:x}),N.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`files`,className:o?.files,children:N.map((e,t)=>(0,R.jsxs)(`li`,{"data-hl-part":`file`,className:o?.file,children:[(0,R.jsx)(`span`,{"data-hl-part":`name`,className:o?.name,children:e.name}),(0,R.jsx)(`span`,{"data-hl-part":`size`,className:o?.size,children:et(e.size)}),!P&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`remove`,"aria-label":S(e),className:o?.remove,onClick:()=>ne(t),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]},`${e.name}-${e.size}-${e.lastModified}`))}),(0,R.jsx)(`span`,{role:`status`,"data-hl-part":`status`,className:o?.status,children:N.length>0?C(N.length):``})]})})}function ot(e){return B({form:e.form,name:e.name},void 0,t=>(0,R.jsx)(at,{props:e,field:t}))}var st=o({AreaChart:()=>Qt,BarChart:()=>qt,CandlestickChart:()=>nn,DonutChart:()=>Jt,Histogram:()=>en,LineChart:()=>Zt,ScatterChart:()=>tn,Sparkline:()=>rn,StatCard:()=>an,defaultChartLabels:()=>ct,useLinkedQuery:()=>pt}),ct={viewAsTable:`View as table`,viewAsChart:`View as chart`,loading:`Loading the chart…`,empty:`There is nothing to chart.`,error:`The chart could not be drawn.`,sampled:(e,t)=>`Showing ${e.toLocaleString(`en-US`)} of ${t.toLocaleString(`en-US`)} points.`,truncated:e=>`${e.toLocaleString(`en-US`)} ${e===1?`group is`:`groups are`} not shown.`,tableLimited:(e,t)=>`Showing the first ${e.toLocaleString(`en-US`)} of ${t.toLocaleString(`en-US`)} rows.`,instructions:`Use the left and right arrow keys to move between points, Enter to choose one, Escape to leave.`,rangeLegend:e=>`Choose a range of ${e}`,rangeFrom:`From`,rangeTo:`To`,apply:`Apply`,clear:`Clear`,rangeSet:(e,t)=>`Showing ${e} to ${t}`,rangeCleared:`Range cleared`,rangeStart:e=>`Range starts at ${e}. Choose where it ends.`,selected:e=>`Showing ${e}`,cleared:`Selection cleared`,other:`Other`,missingValues:e=>`${e.toLocaleString(`en-US`)} ${e===1?`row has`:`rows have`} no value and ${e===1?`is`:`are`} not drawn.`,invalidRows:e=>`${e.toLocaleString(`en-US`)} ${e===1?`record was`:`records were`} left out because the high is below the low.`,skippedRows:e=>`${e.toLocaleString(`en-US`)} ${e===1?`row`:`rows`} without a usable value left out.`},lt=1e3;function ut({kind:e,label:t,height:n=280,labels:i,className:a,classNames:o,summary:s,table:c,status:l,notes:u=[],legend:d,points:f,controls:p,children:m,onPlotClick:h,onPlotMove:g}){let _={...ct,...i},y=r(),b=(0,v.useId)(),[x,S]=(0,v.useState)(!1),[C,w]=(0,v.useState)(0),[T,E]=(0,v.useState)(null),D=(0,v.useRef)(null),O=(0,v.useRef)(null);(0,v.useEffect)(()=>{let e=D.current;if(!e)return;let t=()=>w(Math.max(240,Math.round(e.clientWidth)));if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[x,l.ready]);let k=f?.count??0,A=T!==null&&T<k?T:null,j=e=>{if(!f||k===0)return;let t=Math.min(k-1,Math.max(0,e));E(t),y(f.describe(t))},M=e=>{if(!f)return;let t=A??-1,n=getComputedStyle(e.currentTarget).direction===`rtl`,r=e.key;if(r===(n?`ArrowLeft`:`ArrowRight`)||r===`ArrowDown`)j(t+1);else if(r===(n?`ArrowRight`:`ArrowLeft`)||r===`ArrowUp`)j(t<0?0:t-1);else if(r===`Home`)j(0);else if(r===`End`)j(k-1);else if(r===`PageDown`)j(t+Math.max(1,Math.round(k/10)));else if(r===`PageUp`)j(t-Math.max(1,Math.round(k/10)));else if((r===`Enter`||r===` `)&&A!==null&&f.select)f.select(A,e.shiftKey);else if(r===`Escape`&&A!==null)E(null);else return;e.preventDefault()},N={width:C||600,height:n,active:A,hover:e=>E(e),select:(e,t)=>{E(e),f?.select?.(e,t)}},P=l.ready&&!x?m(N):null,ee=P?.tip,te=l.loading,ne=c!==null&&l.ready;return(0,R.jsxs)(`figure`,{"data-hl":`chart`,"data-kind":e,"data-busy":te?``:void 0,className:z(a,o?.root),"aria-busy":te||void 0,children:[(0,R.jsxs)(`figcaption`,{"data-hl-part":`caption`,className:o?.caption,children:[(0,R.jsx)(`span`,{"data-hl-part":`title`,children:t}),ne&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`toggle`,className:o?.toggle,"aria-pressed":x,onClick:()=>S(!x),children:x?_.viewAsChart:_.viewAsTable})]}),d&&d.length>1&&!x&&(0,R.jsx)(`ul`,{"data-hl-part":`legend`,className:o?.legend,"aria-label":`${t}: legend`,children:d.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(`span`,{"data-hl-part":`swatch`,"data-s":e.series,"aria-hidden":`true`}),e.name]},e.name))}),(0,R.jsx)(`p`,{id:`${b}-summary`,"data-hl-part":`summary`,children:s}),l.error&&(0,R.jsxs)(`p`,{role:`alert`,"data-hl-part":`status`,"data-kind":`error`,className:o?.status,children:[_.error,` `,l.error.message]}),!l.error&&te&&!l.ready&&(0,R.jsx)(`p`,{"data-hl-part":`status`,className:o?.status,children:_.loading}),!l.error&&!te&&l.empty&&(0,R.jsx)(`p`,{"data-hl-part":`status`,className:o?.status,children:_.empty}),x&&c?(0,R.jsxs)(`div`,{"data-hl-part":`table-wrap`,className:o?.table,role:`region`,"aria-label":`${t}: table view`,tabIndex:0,children:[(0,R.jsxs)(`table`,{"aria-label":`${t}: data`,children:[(0,R.jsx)(`thead`,{children:(0,R.jsx)(`tr`,{children:c.head.map(e=>(0,R.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,R.jsx)(`tbody`,{children:c.rows.slice(0,lt).map((e,t)=>(0,R.jsx)(`tr`,{children:e.map((e,t)=>t===0?(0,R.jsx)(`th`,{scope:`row`,children:e},t):(0,R.jsx)(`td`,{children:e},t))},t))})]}),(c.total??c.rows.length)>lt&&(0,R.jsx)(`p`,{"data-hl-part":`notes`,children:_.tableLimited(lt,c.total??c.rows.length)})]}):l.ready&&(0,R.jsx)(`div`,{ref:D,"data-hl-part":`plot`,className:o?.plot,role:`group`,"aria-roledescription":`chart`,"aria-label":t,"aria-describedby":`${b}-summary`,tabIndex:f?0:void 0,onKeyDown:M,onBlur:()=>E(null),children:C>0&&(0,R.jsxs)(`svg`,{ref:O,width:C,height:n,viewBox:`0 0 ${C} ${n}`,"aria-hidden":`true`,focusable:`false`,onPointerMove:g?e=>{if(e.pointerType===`touch`)return;let t=O.current.getBoundingClientRect();g((e.clientX-t.left)/(t.width||1)*C,E,C)}:void 0,onPointerLeave:g?()=>E(null):void 0,onClick:h?e=>{let t=O.current.getBoundingClientRect();h((e.clientX-t.left)/(t.width||1)*C,e,C)}:void 0,children:[P?.content,ee&&(0,R.jsx)(dt,{tip:ee,width:C,height:n})]})}),f&&l.ready&&!x&&(0,R.jsx)(`p`,{"data-hl-part":`hint`,id:`${b}-hint`,children:_.instructions}),u.length>0&&(0,R.jsx)(`ul`,{"data-hl-part":`notes`,className:o?.notes,children:u.map(e=>(0,R.jsx)(`li`,{children:e},e))}),p]})}function dt({tip:e,width:t,height:n}){let r=Math.max(...e.lines.map(e=>e.length))*6.6+16,i=e.lines.length*16+10,a=Math.min(Math.max(4,e.x+10+r>t?e.x-r-10:e.x+10),Math.max(4,t-r-4)),o=Math.min(Math.max(4,e.y-i/2),Math.max(4,n-i-4));return(0,R.jsxs)(`g`,{"data-hl-part":`tooltip`,transform:`translate(${Math.round(a)} ${Math.round(o)})`,pointerEvents:`none`,children:[(0,R.jsx)(`rect`,{width:r,height:i,rx:`4`}),e.lines.map((e,t)=>(0,R.jsx)(`text`,{x:`8`,y:18+t*16,"data-bold":t===0?``:void 0,children:e},t))]})}function ft({column:e,value:t,onApply:n,labels:r,className:i}){let[a,o]=(0,v.useState)(null),s=a??t??{from:``,to:``},c=s.from.trim()!==``&&s.to.trim()!==``;return(0,R.jsx)(`form`,{"data-hl-part":`range`,className:i,onSubmit:e=>{e.preventDefault(),c&&(n({from:s.from.trim(),to:s.to.trim()}),o(null))},children:(0,R.jsxs)(`fieldset`,{children:[(0,R.jsx)(`legend`,{children:r.rangeLegend(e)}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`span`,{children:r.rangeFrom}),(0,R.jsx)(`input`,{value:s.from,onChange:e=>o({...s,from:e.target.value}),autoComplete:`off`})]}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`span`,{children:r.rangeTo}),(0,R.jsx)(`input`,{value:s.to,onChange:e=>o({...s,to:e.target.value}),autoComplete:`off`})]}),(0,R.jsx)(`button`,{type:`submit`,disabled:!c,children:r.apply}),(0,R.jsx)(`button`,{type:`button`,disabled:!t&&!a,onClick:()=>{o(null),n(null)},children:r.clear})]})})}function pt(e,t){let n=t.join(`\0`),r=e?.filters,i=e?.search??``;return(0,v.useMemo)(()=>{if(!e)return{};let t=new Set(n?n.split(`\0`):[]),a=(r??[]).filter(e=>!t.has(e.column));return{...a.length>0?{filters:a}:{},...i?{search:i}:{}}},[r,i,n])}function mt(e,t){let n=[];for(let r of e?.filters??[])r.column!==t||r.not||(r.op===`equals`||r.op===`eq`?r.value!==void 0&&n.push(r.value):r.op===`in`&&n.push(...r.values??[]));return n}function ht(e,t,n,r){let i=mt(e,t),a=r?i.includes(n)?i.filter(e=>e!==n):[...i,n]:i.length===1&&i[0]===n?[]:[n],o=e.filters.filter(e=>e.column!==t),s=a.length===0?null:a.length===1?{column:t,op:`equals`,value:a[0],caseSensitive:!0}:{column:t,op:`in`,values:a,caseSensitive:!0};return e.setFilters(s?[...o,s]:o),a}function gt(e,t){let n,r,i=!1;for(let a of e?.filters??[])if(!(a.column!==t||a.not)){if(a.op===`between`&&a.value!==void 0&&a.value2!==void 0)return{from:a.value,to:a.value2};a.op===`gte`&&a.value!==void 0&&(n=a.value),(a.op===`lt`||a.op===`lte`)&&a.value!==void 0&&(r=a.value,i=a.op===`lt`)}return n!==void 0&&r!==void 0?{from:n,to:r,...i?{open:!0}:{}}:null}function _t(e,t,n,r=!0){let i=e.filters.filter(e=>e.column!==t);if(!n)return e.setFilters(i);e.setFilters(r?[...i,{column:t,op:`between`,value:n.from,value2:n.to}]:[...i,{column:t,op:`gte`,value:n.from},{column:t,op:`lt`,value:n.to}])}function J(e,t,n,r){let i=Number.isFinite(t-e)?1:.5,a=i*t-i*e||1,o=(t=>n+(i*t-i*e)/a*(r-n));return o.invert=t=>(i*e+(t-n)/(r-n||1)*a)/i,o.domain=[e,t],o}function vt(e,t,n=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[];if(!(t>e))return[e];let r=(t-e)/Math.max(1,n);if(!Number.isFinite(r)||!(r>0))return[e,t];let i=Math.floor(Math.log10(r)),a=10**i,o=[1,2,5,10].find(e=>e*a>=r)??10;o===10&&(o=1,i++);let s=o*10**i,c=Math.ceil(e/s-1e-9),l=Math.floor(t/s+1e-9),u=i>=0?2**53:1e15;if(!(s>0)||!Number.isFinite(s)||Math.max(Math.abs(c),Math.abs(l))*o>=u||l-c>100)return[e,t];let d=[],f=(t-e)*1e-9;for(let n=c;n<=l;n++){let r=Number(`${n*o}e${i}`);r>=e-f&&r<=t+f&&r>(d[d.length-1]??-1/0)&&d.push(r)}return d}function yt(e,t,n,r=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[0,1];if(n&&(e=Math.min(0,e),t=Math.max(0,t)),!(t>e))return[e-1,t+1];let i=vt(e,t,r),a=i.length>1?i[1]-i[0]:1;return!(a>0)||!Number.isFinite(a)?[e,t]:[Math.max(Math.floor(e/a)*a,-Number.MAX_VALUE),Math.min(Math.ceil(t/a)*a,Number.MAX_VALUE)]}var bt=6e4,xt=36e5,Y=864e5,St=[bt,5*bt,15*bt,30*bt,xt,3*xt,6*xt,12*xt,Y,2*Y,7*Y,14*Y,30*Y,91*Y,182*Y,365*Y,730*Y,1825*Y];function Ct(e,t,n=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[];if(!(t>e))return[e];let r=(t-e)/Math.max(1,n),i=St.find(e=>e>=r)??St[St.length-1],a=[];if(i>=30*Y){let n=i>=365*Y?Math.round(i/(365*Y))*12:Math.round(i/(30*Y))*(91*Y,1),r=new Date(e),o=r.getUTCFullYear(),s=i>=365*Y?0:Math.floor(r.getUTCMonth()/n)*n;for(let r=0;r<200;r++){let r=Date.UTC(o,s,1);if(r>t)break;r>=e&&a.push(r),s+=n,o+=Math.floor(s/12),s%=12}return a}for(let n=Math.ceil(e/i)*i;n<=t&&!(n<=a[a.length-1]);n+=i)a.push(n);return a}var wt=new Intl.NumberFormat(`en-US`,{notation:`compact`,maximumFractionDigits:2}),Tt=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:6});function Et(e,t=!1){return Number.isFinite(e)?t||Math.abs(e)<1e4?Tt.format(e):wt.format(e):``}var Dt=new Map;function Ot(e){let t=Dt.get(e);return t||(t=new Intl.DateTimeFormat(`en-US`,{...{year:{year:`numeric`},month:{year:`numeric`,month:`short`},day:{year:`numeric`,month:`short`,day:`numeric`},minute:{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`},second:{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}}[e],timeZone:`UTC`}),Dt.set(e,t)),t}function kt(e,t,n=!1){return Number.isFinite(e)?n?Ot(t<Y*2?`minute`:`day`).format(e):t>=1095*Y?Ot(`year`).format(e):t>=120*Y?Ot(`month`).format(e):t>=2*Y?new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,timeZone:`UTC`}).format(e):new Intl.DateTimeFormat(`en-US`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:`UTC`}).format(e):``}var At=e=>new Date(e).toISOString().replace(/\.000Z$/,`Z`).replace(/T00:00:00Z$/,``),jt=(e,t)=>e.length>t?`${e.slice(0,Math.max(1,t-1))}\u2026`:e;function Mt(e,t,n){let r=``,i=!1;for(let a of e)a.y===null?i=!1:(r+=`${i?`L`:`M`}${Pt(t(a.x))} ${Pt(n(a.y))}`,i=!0);return r}function Nt(e,t,n,r){let i=``,a=[],o=()=>{a.length!==0&&(i+=`M${Pt(t(a[0].x))} ${Pt(r)}`+a.map(e=>`L${Pt(t(e.x))} ${Pt(n(e.y))}`).join(``)+`L${Pt(t(a[a.length-1].x))} ${Pt(r)}Z`,a=[])};for(let t of e)t.y===null?o():a.push({x:t.x,y:t.y});return o(),i}var Pt=e=>Math.round(e*100)/100;function Ft(e,t,n,r,i,a){let o=a-i>=Math.PI*2-1e-6?i+Math.PI*2-1e-4:a,s=(n,r)=>`${Pt(e+n*Math.sin(r))} ${Pt(t-n*Math.cos(r))}`,c=+(o-i>Math.PI);return`M${s(n,i)}A${n} ${n} 0 ${c} 1 ${s(n,o)}L${s(r,o)}A${r} ${r} 0 ${c} 0 ${s(r,i)}Z`}var X={top:12,right:16,bottom:30,left:52},It=(e,t)=>e.snapshot.columns.find(e=>e.key===t),Z=(e,t)=>It(e,t)?.header??t;function Lt(e,t,n){let r=`${e.snapshot.revision}|${JSON.stringify([t,n])}`,[i,a]=(0,v.useState)(null),o=i!==null&&i.scope===r&&i.source===e.source;return i!==null&&!o&&a(null),[o?i.value:null,t=>a(t===null?null:{scope:r,source:e.source,value:t})]}var Rt=(e,t)=>It(e,t)?.type===`date`;function zt(e,t,n){let r=e?.type;if(r===`date`)return At(Math.round(t));if(r===`integer`)return String(Math.abs(t-Math.round(t))<=Math.abs(t)*45e-17+1e-9?Math.round(t):n===`from`?Math.ceil(t):Math.floor(t));if(r===`decimal`){let r=e?.scale??2,i=10**r,a=t*i,o=Math.round(a);return((Math.abs(a-o)<=Math.abs(a)*45e-17+1e-9?o:n===`from`?Math.ceil(a):Math.floor(a))/i).toFixed(r)}let i=Number(t.toPrecision(12));return String(n===`from`?i<=t?i:t:i>=t?i:t)}function Bt({scale:e,width:t,format:n=e=>Et(e),ticks:r}){let i=r??vt(e.domain[0],e.domain[1],5);return(0,R.jsx)(`g`,{"data-hl-part":`axis`,children:i.map(r=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`grid`,x1:X.left,x2:t-X.right,y1:e(r),y2:e(r)}),(0,R.jsx)(`text`,{x:X.left-8,y:e(r),dy:`0.32em`,textAnchor:`end`,children:n(r)})]},r))})}function Vt({scale:e,width:t,y:n,time:r}){let[i,a]=e.domain,o=r?Ct(i,a,Math.max(2,Math.floor(t/110))):vt(i,a,Math.max(2,Math.floor(t/90)));return(0,R.jsxs)(`g`,{"data-hl-part":`axis`,children:[(0,R.jsx)(`line`,{"data-hl-part":`baseline`,x1:X.left,x2:t-X.right,y1:n,y2:n}),o.map(t=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`tick`,x1:e(t),x2:e(t),y1:n,y2:n+4}),(0,R.jsx)(`text`,{x:e(t),y:n+18,textAnchor:`middle`,children:r?kt(t,a-i):Et(t)})]},t))]})}var Ht=e=>e%8+1,Q=e=>e==null?`–`:Et(e,!0),Ut=e=>({...ct,...e}),Wt=(...e)=>e.find(e=>!!e)??null,Gt=(e,t,n,r=!1)=>e?kt(t,n,r):Et(t,r),Kt=(e,t,n)=>{let r=e.map(e=>({key:e.key===``?n:e.key,raw:e.key,rows:e.count,values:e.values.map(e=>e===null?0:Number(e))}));return t===`value`?r.sort((e,t)=>(t.values[0]??0)-(e.values[0]??0)):t===`key`&&r.sort((e,t)=>e.key.localeCompare(t.key)),r};function qt({data:e,state:t,groupBy:n,measures:i,stacked:a=!1,limit:o=20,sort:s=`value`,...c}){let l=Ut(c.labels),u=r(),d=(0,v.useMemo)(()=>i??[{column:n,fn:`count`}],[i,n]),f=P(e,(0,v.useMemo)(()=>({groupBy:n,measures:d.map(({column:e,fn:t})=>({column:e,fn:t})),limit:o}),[n,d,o]),pt(t,[n])),p=(0,v.useMemo)(()=>f.groups?Kt(f.groups,s,`(empty)`):[],[f.groups,s]),m=d.map(t=>t.label??(t.fn===`count`?`Rows`:`${t.fn===`mean`?`Average`:t.fn[0].toUpperCase()+t.fn.slice(1)} of ${Z(e,t.column)}`)),h=mt(t,n),g=a||d.length===1?28:d.length*14+12,_=X.top+p.length*g+34,y=Math.max(0,...p.map(e=>a?e.values.reduce((e,t)=>e+t,0):Math.max(...e.values))),b=Math.min(0,...p.flatMap(e=>e.values)),x=(e,r)=>{let i=p[e];if(!t||!i||i.raw===``)return;let a=ht(t,n,i.raw,r);u(a.length?l.selected(a.join(`, `)):l.cleared)},S=e=>`${e.key}: ${e.values.map((e,t)=>`${m[t]} ${Q(e)}`).join(`, `)}`,C=p[0];return(0,R.jsx)(ut,{...c,kind:`bar`,height:_,summary:`Bar chart of ${m.join(` and `)} by ${Z(e,n)}, ${p.length} ${p.length===1?`bar`:`bars`}${C?`. The first is ${S(C)}`:``}.`,table:f.groups?{head:[Z(e,n),...m,`Rows`],rows:p.map(e=>[e.key,...e.values.map(e=>Q(e)),String(e.rows)])}:null,status:{loading:f.loading,error:Wt(f.error),empty:!!f.groups&&p.length===0,ready:!!f.groups&&p.length>0},notes:f.truncated?[l.truncated(0).replace(`0 groups are`,`Some groups are`)]:[],legend:d.length>1?m.map((e,t)=>({name:e,series:Ht(t)})):[],points:{count:p.length,describe:e=>S(p[e]),...t?{select:x}:{}},children:({width:e,active:t,hover:n,select:r})=>{let i=Math.min(170,Math.round(e*.34)),o=yt(b,y,!0),s=J(o[0],o[1],i,e-X.right);return{content:(0,R.jsxs)(R.Fragment,{children:[vt(o[0],o[1],5).map(e=>(0,R.jsxs)(`g`,{children:[(0,R.jsx)(`line`,{"data-hl-part":`grid`,x1:s(e),x2:s(e),y1:X.top,y2:_-34}),(0,R.jsx)(`text`,{x:s(e),y:_-16,textAnchor:`middle`,children:Et(e)})]},e)),p.map((o,c)=>{let l=X.top+c*g,u=h.includes(o.raw),f=s(0);return(0,R.jsxs)(`g`,{"data-hl-part":`row`,"data-active":t===c?``:void 0,"data-selected":u?``:void 0,"data-dim":h.length>0&&!u?``:void 0,children:[(0,R.jsx)(`text`,{x:i-8,y:l+g/2,dy:`0.32em`,textAnchor:`end`,children:jt(o.key,Math.max(8,Math.floor(i/7)))}),o.values.map((e,t)=>{let n=a||d.length===1?g-8:12,r=a||d.length===1?l+4:l+6+t*14,i=a?f:s(Math.min(0,e)),o=Math.max(e===0?0:1,Math.abs(s(e)-s(0)));return a&&(f+=o),(0,R.jsx)(`rect`,{"data-hl-part":`mark`,"data-s":Ht(a||d.length>1?t:0),x:i,y:r,width:o,height:n,rx:`3`},t)}),(0,R.jsx)(`rect`,{"data-hl-part":`hit`,x:0,y:l,width:e,height:g,fill:`transparent`,onPointerEnter:()=>n(c),onPointerLeave:()=>n(null),onClick:e=>r(c,e.shiftKey||e.ctrlKey||e.metaKey)})]},o.raw+c)})]}),tip:t!==null&&p[t]?{x:s(Math.max(0,...p[t].values)),y:X.top+t*g+g/2,lines:[p[t].key,...p[t].values.map((e,t)=>`${m[t]}: ${Q(e)}`)]}:null}}})}function Jt({data:e,state:t,groupBy:n,measure:i,slices:a=6,...o}){let s=Ut(o.labels),c=r(),l=i??{column:n,fn:`count`},u=P(e,(0,v.useMemo)(()=>({groupBy:n,measures:[{column:l.column,fn:l.fn}],limit:1e3}),[n,l.column,l.fn]),pt(t,[n])),d=(0,v.useMemo)(()=>u.groups?Kt(u.groups,`value`,`(empty)`).filter(e=>(e.values[0]??0)>0):[],[u.groups]),f=d.slice(0,Math.max(1,a-+(d.length>a))),p=d.slice(f.length),m=[...f,...p.length?[{key:s.other,raw:``,rows:p.reduce((e,t)=>e+t.rows,0),values:[p.reduce((e,t)=>e+(t.values[0]??0),0)],other:!0}]:[]],h=m.reduce((e,t)=>e+(t.values[0]??0),0),g=l.label??(l.fn===`count`?`Rows`:`Sum of ${Z(e,l.column)}`),_=mt(t,n),y=e=>h>0?`${(e.values[0]/h*100).toFixed(1)}%`:`0%`,b=e=>`${e.key}: ${Q(e.values[0])}, ${y(e)}`,x=(e,r)=>{let i=m[e];if(!t||!i||i.raw===``||i.other)return;let a=ht(t,n,i.raw,r);c(a.length?s.selected(a.join(`, `)):s.cleared)};return(0,R.jsx)(ut,{...o,kind:`donut`,height:o.height??260,summary:`Donut chart of ${g} by ${Z(e,n)}, ${m.length} ${m.length===1?`slice`:`slices`}, total ${Q(h)}${m[0]?`. Largest: ${b(m[0])}`:``}.`,table:u.groups?{head:[Z(e,n),g,`Share`],rows:m.map(e=>[e.key,Q(e.values[0]),y(e)])}:null,status:{loading:u.loading,error:Wt(u.error),empty:!!u.groups&&m.length===0,ready:!!u.groups&&m.length>0},legend:m.map((e,t)=>({name:e.key,series:Ht(t)})),points:{count:m.length,describe:e=>b(m[e]),...t?{select:x}:{}},children:({width:e,height:t,active:n,hover:r,select:i})=>{let a=e/2,o=t/2,s=Math.min(e/2-10,t/2-10),c=s*.6,l=0;return{content:(0,R.jsxs)(R.Fragment,{children:[m.map((e,t)=>{let u=l;l+=h>0?(e.values[0]??0)/h*Math.PI*2:0;let d=_.includes(e.raw);return(0,R.jsx)(`path`,{"data-hl-part":`slice`,"data-s":Ht(t),"data-active":n===t?``:void 0,"data-selected":d?``:void 0,"data-dim":_.length>0&&!d?``:void 0,d:Ft(a,o,s,c,u,l),onPointerEnter:()=>r(t),onPointerLeave:()=>r(null),onClick:e=>i(t,e.shiftKey||e.ctrlKey||e.metaKey)},e.key)}),(0,R.jsx)(`text`,{"data-hl-part":`center`,x:a,y:o,textAnchor:`middle`,dy:`0.1em`,children:Et(h)}),(0,R.jsx)(`text`,{"data-hl-part":`center-note`,x:a,y:o+18,textAnchor:`middle`,children:g})]}),tip:n!==null&&m[n]?{x:a+s*.6,y:o-s*.6,lines:[m[n].key,`${g}: ${Q(m[n].values[0])}`,y(m[n])]}:null}}})}var Yt=e=>(e??[]).filter(e=>e.kind===`series`);function Xt(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].x<t?n=i:r=i}return Math.abs(e[n].x-t)<=Math.abs(e[r].x-t)?n:r}function Zt({data:e,state:t,x:n,y:i,buckets:a=600,area:o=!1,...s}){let c=Ut(s.labels),l=r(),u=(0,v.useMemo)(()=>(Array.isArray(i)?i:[i]).slice(0,8),[i]),d=(0,v.useMemo)(()=>u.map(e=>({kind:`series`,x:n,y:e,buckets:a})),[u,n,a]),f=pt(t,[n]),p=N(e,d,f),[m,h]=Lt(e,d,f),g=Rt(e,n),_=It(e,n),y=Yt(p.charts),b=y[0],x=y.reduce((e,t)=>e+t.rows,0),S=gt(t,n),C=e=>g?Date.parse(e.length<=10?`${e}T00:00:00Z`:e):Number(e),w=y.flatMap(e=>e.points.filter(e=>e.y!==null).map(e=>e.y)),T=y.flatMap(e=>e.points.length?[e.points[0].x,e.points[e.points.length-1].x]:[]),E=T.length?Math.max(...T)-Math.min(...T):1,D=u.map(t=>Z(e,t)),O=(e,t=0)=>{let n=y[t],r=n?.points[e];if(!n||!r)return``;let i=n.buckets[r.bucket];return`${i.count>1?`${Gt(g,i.from,E,!0)} to ${Gt(g,i.to,E,!0)}, ${i.count.toLocaleString(`en-US`)} rows`:Gt(g,r.x,E,!0)}: ${D[t]} ${r.y===null?`no value`:Q(r.y)}${i.count>1?`, from ${Q(i.min)} to ${Q(i.max)}`:``}`},k=e=>{t&&(_t(t,n,e,!0),l(e?c.rangeSet(e.from,e.to):c.rangeCleared))};return(0,R.jsx)(ut,{...s,kind:o?`area`:`line`,summary:`${o?`Area`:`Line`} chart of ${D.join(` and `)} over ${Z(e,n)}${b&&b.points.length?`, ${x.toLocaleString(`en-US`)} rows drawn as ${b.points.length.toLocaleString(`en-US`)} points from ${Gt(g,Math.min(...T),E,!0)} to ${Gt(g,Math.max(...T),E,!0)}, lowest ${Q(Math.min(...w))}, highest ${Q(Math.max(...w))}`:``}.`,table:b?{head:[Z(e,n),...D,`Rows in this point`],rows:b.points.map((e,t)=>[Gt(g,e.x,E,!0),...y.map(e=>Q(e.points[t]?.y??null)),String(b.buckets[e.bucket].count)]),total:b.points.length}:null,status:{loading:p.loading,error:Wt(p.error),empty:!!p.charts&&w.length===0,ready:!!p.charts&&w.length>0},notes:y.some(e=>e.skipped>0)?[c.skippedRows(Math.max(...y.map(e=>e.skipped)))]:[],legend:D.map((e,t)=>({name:e,series:Ht(t)})),points:b?{count:b.points.length,describe:e=>O(e)}:null,controls:t?(0,R.jsx)(ft,{column:Z(e,n),value:S,onApply:k,labels:c,className:s.classNames?.range}):void 0,onPlotClick:t&&b?(e,t,n)=>{let r=Math.min(...T),i=Math.max(...T),a=J(r,i>r?i:r+1,X.left,n-X.right).invert(e);m===null?(h(a),l(c.rangeStart(Gt(g,a,E,!0)))):(h(null),k({from:zt(_,Math.min(m,a),`from`),to:zt(_,Math.max(m,a),`to`)}))}:void 0,onPlotMove:(e,t,n)=>{if(!b||b.points.length===0)return;let r=Math.min(...T),i=Math.max(...T);t(Xt(b.points,J(r,i>r?i:r+1,X.left,n-X.right).invert(e)))},children:({width:e,height:t,active:n})=>{let r=Math.min(...T),i=Math.max(...T),[a,s]=yt(Math.min(...w),Math.max(...w),o),c=J(r,i>r?i:r+1,X.left,e-X.right),l=J(a,s,t-X.bottom,X.top),u=n!==null&&b?b.points[n]:null,d=S?C(S.from):NaN,f=S?C(S.to):NaN;return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Bt,{scale:l,width:e}),(0,R.jsx)(Vt,{scale:c,width:e,y:t-X.bottom,time:g}),S&&Number.isFinite(d)&&(0,R.jsx)(`rect`,{"data-hl-part":`range-mark`,x:c(Math.max(r,d)),y:X.top,width:Math.max(2,c(Math.min(i,f))-c(Math.max(r,d))),height:t-X.bottom-X.top}),y.map((e,t)=>(0,R.jsxs)(`g`,{"data-s":Ht(t),children:[o&&(0,R.jsx)(`path`,{"data-hl-part":`area`,d:Nt(e.points,c,l,l(Math.max(a,Math.min(0,s))))}),(0,R.jsx)(`path`,{"data-hl-part":`line`,d:Mt(e.points,c,l),fill:`none`}),e.points.length===1&&e.points[0].y!==null&&(0,R.jsx)(`circle`,{"data-hl-part":`dot`,cx:c(e.points[0].x),cy:l(e.points[0].y),r:`3.5`})]},t)),m!==null&&(0,R.jsx)(`line`,{"data-hl-part":`anchor`,x1:c(m),x2:c(m),y1:X.top,y2:t-X.bottom}),u&&(0,R.jsx)(`line`,{"data-hl-part":`crosshair`,x1:c(u.x),x2:c(u.x),y1:X.top,y2:t-X.bottom}),u&&y.map((e,t)=>{let n=e.points[Xt(e.points,u.x)];return n&&n.y!==null?(0,R.jsx)(`circle`,{"data-hl-part":`dot`,"data-s":Ht(t),cx:c(n.x),cy:l(n.y),r:`4`},t):null})]}),tip:u?{x:c(u.x),y:X.top+30,lines:[Gt(g,u.x,E,!0),...y.map((e,t)=>{let n=e.points[Xt(e.points,u.x)];return`${D[t]}: ${n&&n.y!==null?Q(n.y):`no value`}`})]}:null}}})}function Qt(e){return(0,R.jsx)(Zt,{...e,area:!0})}var $t=e=>({...ct,...e});function en({data:e,state:t,column:n,bins:i=20,...a}){let o=$t(a.labels),s=r(),c=j(e,(0,v.useMemo)(()=>({kind:`histogram`,column:n,bins:i}),[n,i]),pt(t,[n])),l=c.chart?.kind===`histogram`?c.chart:null,u=l&&l.min!==null&&l.max!==null?{...l,min:l.min,max:l.max}:null,d=It(e,n),f=Rt(e,n),p=gt(t,n),m=l?l.counts.reduce((e,t)=>e+t,0):0,h=e=>f?kt(e,u?u.max-u.min:1,!0):Et(e,!0),g=!!u&&!!l?.bounds&&u.edges.some((e,t)=>t>0&&e<=u.edges[t-1]),_=e=>{let t=l?.exact?l.bounds?.[e]:void 0;return t!==void 0&&t.replace(/\D/g,``).length>=16?t:void 0},y=(e,t)=>{let n=l?.exact?l.extent?.[e]:void 0;return n!==void 0&&n.replace(/\D/g,``).length>=16?n:h(t)},b=e=>g?l.bounds[e]:_(e)??h(u.edges[e]),x=e=>u?`${b(e)} to ${b(e+1)}: ${u.counts[e].toLocaleString(`en-US`)} rows`:``,S=e=>{t&&(_t(t,n,e,!0),s(e?o.rangeSet(e.from,e.to):o.rangeCleared))},C=(e,t)=>l?.bounds?.[e]??zt(d,l.edges[e],t),w=l?.lastClosed!==!1,T=(e,r)=>{if(!t||!u)return;let i=e===u.counts.length-1&&w,a=gt(t,n),c=r&&a?a.from:C(e,`from`);i?S({from:c,to:C(e+1,`to`)}):(_t(t,n,{from:c,to:C(e+1,`from`)},!1),s(o.rangeSet(b(e),b(e+1))))};return(0,R.jsx)(ut,{...a,kind:`histogram`,summary:`Histogram of ${Z(e,n)}: ${m.toLocaleString(`en-US`)} rows in ${u?.counts.length??0} bins from ${u?y(0,u.min):``} to ${u?y(1,u.max):``}.`,table:u?{head:[`From`,`To`,`Rows`],rows:u.counts.map((e,t)=>[b(t),b(t+1),e.toLocaleString(`en-US`)])}:null,status:{loading:c.loading,error:c.error,empty:!!u&&m===0,ready:!!u&&m>0},notes:u&&(u.missing>0||u.invalid>0)?[o.missingValues(u.missing+u.invalid)]:[],points:u?{count:u.counts.length,describe:x,...t?{select:T}:{}}:null,controls:t?(0,R.jsx)(ft,{column:Z(e,n),value:p,onApply:S,labels:o,className:a.classNames?.range}):void 0,children:({width:e,height:t,active:n,hover:r,select:i})=>{let a=u.counts.length,o=J(...yt(0,Math.max(...u.counts),!0),t-X.bottom,X.top),s=u.edges[0],c=u.edges[a],d=J(s,c>s?c:s+1,X.left,e-X.right),m=t=>g?X.left+(e-X.left-X.right)*t/a:d(u.edges[t]),h=e=>Number(f?Date.parse(e.length<=10?`${e}T00:00:00Z`:e):e),_=p?h(p.from):NaN,v=p?h(p.to):NaN,y=e=>{if(!p)return!0;if(g){let t=l.bounds.indexOf(p.from),n=l.bounds.indexOf(p.to);if(t>=0&&n>=0)return e>=t&&(p.open?e<n:e<=n)}let t=e===a-1&&w,n=h(C(e,`from`)),r=h(C(e+1,t?`to`:`from`));return Number.isFinite(_)&&(p.open?n<v:n<=v)&&(t?r>=_:r>_)};return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Bt,{scale:o,width:e}),!g&&(0,R.jsx)(Vt,{scale:d,width:e,y:t-X.bottom,time:f}),u.counts.map((e,s)=>{let c=m(s),l=m(s+1),u=y(s);return(0,R.jsxs)(`g`,{"data-active":n===s?``:void 0,children:[(0,R.jsx)(`rect`,{"data-hl-part":`mark`,"data-s":`1`,"data-dim":u?void 0:``,x:c+.5,y:o(e),width:Math.max(1,l-c-1),height:Math.max(0,t-X.bottom-o(e)),rx:a>60?0:2}),(0,R.jsx)(`rect`,{"data-hl-part":`hit`,x:c,y:X.top,width:Math.max(1,l-c),height:t-X.bottom-X.top,fill:`transparent`,onPointerEnter:()=>r(s),onPointerLeave:()=>r(null),onClick:e=>i(s,e.shiftKey)})]},s)})]}),tip:n!==null&&u.counts[n]!==void 0?{x:(m(n)+m(n+1))/2,y:o(u.counts[n]),lines:[`${b(n)} to ${b(n+1)}`,`${u.counts[n].toLocaleString(`en-US`)} rows`]}:null}}})}function tn({data:e,state:t,x:n,y:i,limit:a=2e3,...o}){let s=$t(o.labels),c=r(),l=(0,v.useMemo)(()=>({kind:`scatter`,x:n,y:i,limit:a}),[n,i,a]),u=pt(t,[n]),d=j(e,l,u),f=d.chart?.kind===`scatter`?d.chart:null,p=Rt(e,n),m=gt(t,n),h=e=>{t&&(_t(t,n,e,!0),c(e?s.rangeSet(e.from,e.to):s.rangeCleared))},[g,_]=Lt(e,l,u),y=(0,v.useMemo)(()=>f?[...f.points].sort((e,t)=>e[0]-t[0]):[],[f]),b=y.length?y[y.length-1][0]-y[0][0]:1,x=(e,t=!0)=>p?kt(e,b,t):Et(e,t),S=f?[...f.sampled?[s.sampled(f.points.length,f.rows)]:[],...f.skipped>0?[s.skippedRows(f.skipped)]:[]]:[];return(0,R.jsx)(ut,{...o,kind:`scatter`,summary:`Scatter chart of ${Z(e,i)} against ${Z(e,n)}, ${f?f.points.length.toLocaleString(`en-US`):0} points${f?.sampled?` sampled from ${f.rows.toLocaleString(`en-US`)} rows`:``}.`,table:f?{head:[Z(e,n),Z(e,i)],rows:y.map(([e,t])=>[x(e),Q(t)]),total:y.length}:null,status:{loading:d.loading,error:d.error,empty:!!f&&f.points.length===0,ready:!!f&&f.points.length>0},notes:S,points:f?{count:y.length,describe:t=>`${Z(e,n)} ${x(y[t][0])}, ${Z(e,i)} ${Q(y[t][1])}`}:null,controls:t?(0,R.jsx)(ft,{column:Z(e,n),value:m,onApply:h,labels:s,className:o.classNames?.range}):void 0,onPlotClick:t&&y.length?(t,r,i)=>{let a=J(y[0][0],y[y.length-1][0]||1,X.left,i-X.right).invert(t);g===null?(_(a),c(s.rangeStart(x(a)))):(_(null),h({from:zt(It(e,n),Math.min(g,a),`from`),to:zt(It(e,n),Math.max(g,a),`to`)}))}:void 0,onPlotMove:(e,t,n)=>{if(y.length===0)return;let r=J(y[0][0],y[y.length-1][0]||1,X.left,n-X.right).invert(e),i=0,a=y.length-1;for(;a-i>1;){let e=i+a>>1;y[e][0]<r?i=e:a=e}t(Math.abs(y[i][0]-r)<=Math.abs(y[a][0]-r)?i:a)},children:({width:t,height:r,active:a})=>{let o=y[0][0],s=y[y.length-1][0],c=y.map(e=>e[1]),[l,u]=yt(Math.min(...c),Math.max(...c),!1),d=J(o,s>o?s:o+1,X.left,t-X.right),f=J(l,u,r-X.bottom,X.top),m=a===null?null:y[a];return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Bt,{scale:f,width:t}),(0,R.jsx)(Vt,{scale:d,width:t,y:r-X.bottom,time:p}),(0,R.jsx)(`g`,{"data-hl-part":`points`,"data-s":`1`,children:y.map((e,t)=>(0,R.jsx)(`circle`,{cx:d(e[0]),cy:f(e[1]),r:y.length>800?2:3},t))}),g!==null&&(0,R.jsx)(`line`,{"data-hl-part":`anchor`,x1:d(g),x2:d(g),y1:X.top,y2:r-X.bottom}),m&&(0,R.jsx)(`circle`,{"data-hl-part":`dot`,"data-s":`1`,cx:d(m[0]),cy:f(m[1]),r:`5`})]}),tip:m?{x:d(m[0]),y:f(m[1]),lines:[`${Z(e,n)}: ${x(m[0])}`,`${Z(e,i)}: ${Q(m[1])}`]}:null}}})}function nn({data:e,state:t,time:n,open:i,high:a,low:o,close:s,volume:c,bucket:l=`day`,timeZone:u=`UTC`,...d}){let f=$t(d.labels),p=r(),m=(0,v.useMemo)(()=>({kind:`ohlc`,time:n,open:i,high:a,low:o,close:s,...c?{volume:c}:{},bucket:l,timeZone:u}),[n,i,a,o,s,c,l,u]),h=pt(t,[n]),g=j(e,m,h),_=g.chart?.kind===`ohlc`?g.chart:null,y=gt(t,n),[b,x]=Lt(e,m,h),S=_?.candles??[],C=b!==null&&b<S.length?b:null,w=S.length?S[S.length-1].start-S[0].start:1,T=e=>kt(e,l===`minute`||l===`hour`?36e5:864e5,!0),E=e=>{let t=S[e];return`${T(t.start)}: open ${Q(t.open)}, high ${Q(t.high)}, low ${Q(t.low)}, close ${Q(t.close)}${t.volume===null?``:`, volume ${Q(t.volume)}`}, ${t.close>=t.open?`up`:`down`}`},D=e=>{t&&(_t(t,n,e,!0),p(e?f.rangeSet(e.from,e.to):f.rangeCleared))},O=_?[..._.invalid>0?[f.invalidRows(_.invalid)]:[],..._.missing>0?[f.skippedRows(_.missing)]:[]]:[];return(0,R.jsx)(ut,{...d,kind:`candlestick`,height:d.height??300,summary:`Candlestick chart, one candle per ${l}${u===`UTC`?``:` in ${u}`}, ${S.length.toLocaleString(`en-US`)} candles${S.length?` from ${T(S[0].start)} to ${T(S[S.length-1].start)}`:``}.`,table:_?{head:[`Period`,`Open`,`High`,`Low`,`Close`,...c?[`Volume`]:[],`Records`],rows:S.map(e=>[T(e.start),Q(e.open),Q(e.high),Q(e.low),Q(e.close),...c?[Q(e.volume)]:[],String(e.count)]),total:S.length}:null,status:{loading:g.loading,error:g.error,empty:!!_&&S.length===0,ready:!!_&&S.length>0},notes:O,points:_?{count:S.length,describe:E}:null,controls:t?(0,R.jsx)(ft,{column:Z(e,n),value:y,onApply:D,labels:f,className:d.classNames?.range}):void 0,onPlotClick:t&&S.length?(e,r,i)=>{let a=Math.min(S.length-1,Math.max(0,Math.floor((e-X.left)/((i-X.right-X.left)/S.length))));if(C===null)x(a),p(f.rangeStart(T(S[a].start)));else{let[e,r]=[Math.min(C,a),Math.max(C,a)];x(null),_t(t,n,{from:At(S[e].from),to:At(S[r].to)},!1),p(f.rangeSet(T(S[e].start),T(S[r].start)))}}:void 0,onPlotMove:(e,t,n)=>{if(S.length===0)return;let r=(n-X.left-X.right)/S.length;t(Math.min(S.length-1,Math.max(0,Math.floor((e-X.left)/r))))},children:({width:e,height:t,active:n})=>{let r=c?t-X.bottom-56:t-X.bottom,[i,a]=yt(Math.min(...S.map(e=>e.low)),Math.max(...S.map(e=>e.high)),!1),o=J(i,a,r,X.top),s=(e-X.left-X.right)/S.length,l=Math.max(1,Math.min(18,s*.62)),u=J(0,Math.max(0,...S.map(e=>e.volume??0))||1,t-X.bottom,t-X.bottom-48),d=J(0,S.length,X.left,e-X.right),f=Math.max(1,Math.ceil(S.length/Math.max(2,Math.floor((e-X.left-X.right)/90))));return{content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Bt,{scale:o,width:e}),(0,R.jsx)(`line`,{"data-hl-part":`baseline`,x1:X.left,x2:e-X.right,y1:t-X.bottom,y2:t-X.bottom}),S.map((e,r)=>{let i=d(r+.5),a=e.close>=e.open,p=o(Math.max(e.open,e.close)),m=o(Math.min(e.open,e.close));return(0,R.jsxs)(`g`,{"data-hl-part":`candle`,"data-dir":a?`up`:`down`,"data-active":n===r?``:void 0,children:[C===r&&(0,R.jsx)(`rect`,{"data-hl-part":`range-mark`,x:i-s/2,y:X.top,width:s,height:t-X.bottom-X.top}),(0,R.jsx)(`line`,{"data-hl-part":`wick`,x1:i,x2:i,y1:o(e.high),y2:o(e.low)}),(0,R.jsx)(`rect`,{"data-hl-part":`body`,x:i-l/2,y:p,width:l,height:Math.max(1.5,m-p)}),c&&e.volume!==null&&(0,R.jsx)(`rect`,{"data-hl-part":`volume`,x:i-l/2,y:u(e.volume),width:l,height:Math.max(0,t-X.bottom-u(e.volume))}),r%f===0&&(0,R.jsx)(`text`,{x:i,y:t-X.bottom+18,textAnchor:`middle`,children:kt(e.start,w)})]},e.start)})]}),tip:n!==null&&S[n]?{x:d(n+.5),y:o(S[n].close),lines:[T(S[n].start),`Open ${Q(S[n].open)}`,`High ${Q(S[n].high)}`,`Low ${Q(S[n].low)}`,`Close ${Q(S[n].close)}`,...S[n].volume===null?[]:[`Volume ${Q(S[n].volume)}`]]}:null}}})}function rn({data:e,state:t,x:n,y:r,label:i,width:a=120,height:o=28,className:s}){let c=j(e,(0,v.useMemo)(()=>({kind:`series`,x:n,y:r,buckets:Math.max(20,Math.min(200,a))}),[n,r,a]),pt(t,[])),l=c.chart?.kind===`series`?c.chart:null,u=l?.points.filter(e=>e.y!==null)??[];if(!l||u.length===0)return(0,R.jsx)(`span`,{"data-hl":`sparkline`,role:`img`,"aria-label":`${i}: ${c.loading?`loading`:`no data`}`,className:s});let d=u.map(e=>e.x),f=u.map(e=>e.y),p=J(Math.min(...d),Math.max(...d)>Math.min(...d)?Math.max(...d):Math.min(...d)+1,2,a-2),[m,h]=[Math.min(...f),Math.max(...f)],g=J(m===h?m-1:m,m===h?h+1:h,o-3,3),_=u[u.length-1];return(0,R.jsxs)(`svg`,{"data-hl":`sparkline`,role:`img`,"aria-label":`${i}: from ${Q(u[0].y)} to ${Q(_.y)}, lowest ${Q(m)}, highest ${Q(h)}`,width:a,height:o,viewBox:`0 0 ${a} ${o}`,className:s,children:[(0,R.jsx)(`path`,{"data-hl-part":`line`,d:Mt(l.points,p,g),fill:`none`}),(0,R.jsx)(`circle`,{"data-hl-part":`dot`,cx:p(_.x),cy:g(_.y),r:`2.5`})]})}function an({data:e,state:t,column:n,fn:r=`sum`,title:i,unit:a,trend:o,...s}){let c=$t(s.labels),l=A(e,n,pt(t,[])),u=l.stats,d=u?r===`count`?String(u.count):r===`min`?u.min:r===`max`?u.max:r===`mean`?u.mean:u.sum:null,f=i??Z(e,n),p=d===null?`–`:Number.isFinite(Number(d))?Et(Number(d),!0):d;return(0,R.jsxs)(`figure`,{"data-hl":`stat-card`,"aria-busy":l.loading||void 0,className:s.className,children:[(0,R.jsx)(`figcaption`,{"data-hl-part":`title`,children:f}),(0,R.jsxs)(`p`,{"data-hl-part":`value`,"aria-label":`${f}: ${p}${a?` ${a}`:``}`,children:[(0,R.jsx)(`span`,{children:l.error?c.error:p}),a&&d!==null&&(0,R.jsxs)(`span`,{"data-hl-part":`unit`,children:[` `,jt(a,12)]})]}),u&&(u.missing>0||u.invalid>0)&&(0,R.jsx)(`p`,{"data-hl-part":`note`,children:c.missingValues(u.missing+u.invalid)}),o&&(0,R.jsx)(rn,{data:e,state:t,x:o.x,y:n,label:`${f} trend`,width:160,height:32})]})}var on=o({ColumnFilter:()=>yn,DEFAULT_WIDTH:()=>160,DataFilters:()=>bn,DataTable:()=>Rn,MAX_PINNED:()=>6,MAX_SPACER:()=>Cn,MAX_WIDTH:()=>800,MIN_WIDTH:()=>64,checkValue:()=>dn,defaultLabels:()=>fn,isScaled:()=>wn,operatorsFor:()=>gn,resolveColumns:()=>cn,rowAt:()=>On,scrollTopFor:()=>kn}),sn=new Set([`number`,`integer`,`decimal`]);function cn(e,t,n={}){let r=new Set(t.hidden??e.filter(e=>n[e.key]?.hidden).map(e=>e.key)),i=new Set(t.pinned??e.filter(e=>n[e.key]?.pinned).map(e=>e.key)),a=e.filter(e=>!r.has(e.key)),o=a.filter(e=>i.has(e.key)).slice(0,6),s=a.filter(e=>!o.includes(e));return[...o,...s].map(e=>{let r=n[e.key]??{},i=t.widths?.[e.key]??r.width??160;return{column:e,config:r,header:r.header??e.header,width:Math.min(800,Math.max(64,Math.round(i))),pin:o.indexOf(e),align:r.align??(sn.has(e.type)?`end`:`start`)}})}var ln=/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/,un=new Set([`true`,`false`,`yes`,`no`,`1`,`0`]);function dn(e,t){let n=t.trim();if(n!==``)switch(e.type){case`integer`:return/^[+-]?\d+$/.test(n)?void 0:`Enter a whole number`;case`number`:return Number.isFinite(Number(n))&&!/^[+-]?(inf|nan)/i.test(n)?void 0:`Enter a number`;case`decimal`:{let t=e.scale??2;return RegExp(`^[+-]?\\d+${t>0?`(\\.\\d{1,${t}})?`:``}$`).test(n)?void 0:t>0?`Enter a number with at most ${t} decimal places`:`Enter a whole number`}case`boolean`:return un.has(n.toLowerCase())?void 0:`Enter true or false`;case`date`:{let e=ln.exec(n);if(!e)return`Enter a date like 2026-01-31`;let[t,r,i]=[Number(e[1]),Number(e[2]),Number(e[3])],a=new Date(Date.UTC(t,r-1,i));return a.getUTCFullYear()===t&&a.getUTCMonth()===r-1&&a.getUTCDate()===i?void 0:`That date does not exist`}default:return}}var $=e=>e.toLocaleString(),fn={search:`Search`,filters:`Filters`,hideFilters:`Hide filters`,columns:`Columns`,undo:`Undo`,redo:`Redo`,exportCsv:`Export CSV`,noFile:`Choose a file to see its rows.`,reading:e=>`Reading the file, ${Math.round(e)}%`,partial:`Showing the start of the file while the rest is read.`,incomplete:e=>`${$(e)} ${e===1?`record was`:`records were`} left out because they could not be read.`,empty:`This file has no rows.`,noMatches:`No rows match.`,clearFilters:`Clear filters`,rowCount:(e,t)=>e===t?`${$(t)} rows`:`${$(e)} of ${$(t)} rows`,selected:e=>`${$(e)} ${e===1?`row`:`rows`} selected`,selectPage:`Select all rows on this page`,selectRow:e=>`Select row ${$(e)}`,selectAll:e=>`Select all ${$(e)} rows`,clearSelection:`Clear selection`,copy:`Copy selected rows`,copied:e=>`Copied ${$(e)} ${e===1?`row`:`rows`}`,sortBy:e=>`Sort by ${e}`,sortedBy:(e,t)=>`Sorted by ${e}, ${t}`,resize:e=>`Resize ${e}`,narrower:`Narrower`,wider:`Wider`,show:`Show`,pin:`Pin`,rowsPerPage:`Rows per page`,page:(e,t)=>`Page ${$(e)} of ${$(t)}`,edited:`edited`,edit:e=>`Edit ${e}`,cantEdit:`This cell cannot be edited.`,filterOperator:e=>`${e}: filter`,filterValue:e=>`${e}: value`,filterValueTo:e=>`${e}: upper value`,clearFilter:e=>`Clear the ${e} filter`,settled:(e,t,n)=>`${n?`${n}. `:``}${e===t?`${$(e)} rows`:`${$(e)} of ${$(t)} rows`}`,error:`The table could not be shown.`,loadingRows:`Loading rows`},pn=[[`contains`,`contains`],[`equals`,`equals`],[`startsWith`,`starts with`],[`endsWith`,`ends with`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`]],mn=[[`eq`,`equals`],[`ne`,`is not`],[`gt`,`greater than`],[`gte`,`at least`],[`lt`,`less than`],[`lte`,`at most`],[`between`,`between`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`],[`isInvalid`,`is not valid`]],hn=[[`isTrue`,`is true`],[`isFalse`,`is false`],[`isMissing`,`is empty`],[`isPresent`,`is not empty`]],gn=e=>e===`text`?pn:e===`boolean`?hn:mn,_n=new Set([`isMissing`,`isPresent`,`isInvalid`,`isTrue`,`isFalse`]),vn=300;function yn({column:e,header:t=e.header,filter:n,onChange:r,labels:i,className:a,classNames:o}){let s={...fn,...i},c=gn(e.type),[l,u]=(0,v.useState)(n?.op??c[0][0]),[d,f]=(0,v.useState)(n?.value??``),[p,m]=(0,v.useState)(n?.value2??``),h=(0,v.useRef)(void 0);(0,v.useEffect)(()=>()=>clearTimeout(h.current),[]);let g=(e,t,n)=>_n.has(e)?{op:e}:t.trim()===``?null:e===`between`?n.trim()===``?null:{op:e,value:t,value2:n}:{op:e,value:t},_=(e,t,n,i)=>{clearTimeout(h.current);let a=()=>r(g(e,t,n));i===0?a():h.current=setTimeout(a,i)},y=()=>{clearTimeout(h.current),f(``),m(``),r(null)},b=n!==void 0||d!==``||p!==``,x=!_n.has(l);return(0,R.jsxs)(`div`,{"data-hl-part":`filter`,className:z(a,o?.root),children:[(0,R.jsx)(`select`,{"data-hl-part":`filter-operator`,className:o?.operator,"aria-label":s.filterOperator(t),value:l,onChange:e=>{let t=e.target.value;u(t),_(t,d,p,_n.has(t)||d!==``?0:vn)},children:c.map(([e,t])=>(0,R.jsx)(`option`,{value:e,children:t},e))}),x&&(0,R.jsx)(`input`,{"data-hl-part":`filter-value`,className:o?.value,type:`text`,inputMode:e.type===`text`||e.type===`date`?`text`:`decimal`,autoComplete:`off`,"aria-label":s.filterValue(t),placeholder:e.type===`date`?`2026-01-31`:void 0,value:d,onChange:e=>{f(e.target.value),_(l,e.target.value,p,vn)}}),x&&l===`between`&&(0,R.jsx)(`input`,{"data-hl-part":`filter-value`,className:o?.value,type:`text`,inputMode:e.type===`date`?`text`:`decimal`,autoComplete:`off`,"aria-label":s.filterValueTo(t),placeholder:e.type===`date`?`2026-12-31`:void 0,value:p,onChange:e=>{m(e.target.value),_(l,d,e.target.value,vn)}}),b&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`filter-clear`,className:o?.clear,"aria-label":s.clearFilter(t),onClick:y,children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]})}function bn({data:e,state:t,columns:n,label:r,labels:i,className:a,classNames:o}){let s={...fn,...i},[c,l]=(0,v.useState)(0),u=e.snapshot.columns.filter(e=>!n||n.includes(e.key));return(0,R.jsxs)(`fieldset`,{"data-hl":`data-filters`,className:z(a,o?.root),children:[(0,R.jsx)(`legend`,{"data-hl-part":`legend`,className:o?.legend,children:r??s.filters}),u.map(e=>(0,R.jsxs)(`div`,{"data-hl-part":`item`,className:o?.item,children:[(0,R.jsx)(`span`,{"data-hl-part":`label`,className:o?.label,children:e.header}),(0,R.jsx)(yn,{column:e,filter:t.filters.find(t=>t.column===e.key),onChange:n=>t.setColumnFilter(e.key,n),labels:i})]},`${e.key}:${c}`)),t.filters.length>0&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`clear-all`,onClick:()=>{t.setFilters([]),l(e=>e+1)},children:s.clearFilters})]})}var xn=20;function Sn({columns:e,state:t,configs:n,onChange:r,labels:i,className:a}){let[o,s]=(0,v.useState)(!1),c=(0,v.useRef)(null),l=(0,v.useRef)(null),u=(0,v.useId)(),d=cn(e,{...t,hidden:[]},n),f=new Set(t.hidden??e.filter(e=>n[e.key]?.hidden).map(e=>e.key)),p=new Set(t.pinned??e.filter(e=>n[e.key]?.pinned).map(e=>e.key)),m=e.length-f.size;(0,v.useEffect)(()=>{if(!o)return;let e=e=>{c.current&&!c.current.contains(e.target)&&s(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[o]);let h=e=>r({hidden:[...f],pinned:[...p],...t.widths?{widths:t.widths}:{},...e}),g=(e,t,n)=>{let r=new Set(e);return n?r.add(t):r.delete(t),[...r]},_=(e,n,r)=>h({widths:{...t.widths,[e]:Math.min(800,Math.max(64,n+r))}});return(0,R.jsxs)(`div`,{"data-hl-part":`columns-menu`,className:z(a),ref:c,onKeyDown:e=>{e.key===`Escape`&&o&&(e.stopPropagation(),s(!1),l.current?.focus())},children:[(0,R.jsx)(`button`,{ref:l,type:`button`,"data-hl-part":`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>s(!o),children:i.columns}),(0,R.jsx)(`div`,{id:u,role:`group`,"aria-label":i.columns,"data-hl-part":`menu`,hidden:!o,children:(0,R.jsx)(`ul`,{"data-hl-part":`menu-list`,children:d.map(e=>{let t=e.column.key,n=f.has(t);return(0,R.jsxs)(`li`,{"data-hl-part":`menu-item`,children:[(0,R.jsxs)(`label`,{"data-hl-part":`menu-show`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,"aria-label":`${i.show} ${e.header}`,checked:!n,disabled:!n&&m===1,onChange:e=>h({hidden:g(f,t,!e.target.checked)})}),(0,R.jsx)(`span`,{children:e.header})]}),!n&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`label`,{"data-hl-part":`menu-pin`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,"aria-label":`${i.pin} ${e.header}`,checked:p.has(t),disabled:!p.has(t)&&p.size>=6,onChange:e=>h({pinned:g(p,t,e.target.checked)})}),(0,R.jsx)(`span`,{children:i.pin})]}),(0,R.jsxs)(`span`,{"data-hl-part":`menu-width`,children:[(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,disabled:e.width<=64,"aria-label":`${i.narrower}: ${e.header}`,onClick:()=>_(t,e.width,-xn),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`−`})}),(0,R.jsxs)(`output`,{"aria-label":e.header,children:[e.width,`px`]}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`step`,disabled:e.width>=800,"aria-label":`${i.wider}: ${e.header}`,onClick:()=>_(t,e.width,xn),children:(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`+`})})]})]})]},t)})})})]})}var Cn=1e7,wn=({total:e,rowHeight:t})=>e*t>Cn;function Tn(e){let t=Math.min(e.total*e.rowHeight,Cn);return Math.max(t+e.header,e.body+e.header)}var En=e=>Math.max(0,Tn(e)-e.body-e.header),Dn=e=>e.body/e.rowHeight;function On(e,t){if(t.total<=0)return{first:0,offset:0};let n=Math.max(0,t.total-Dn(t));if(!wn(t)){let r=Math.min(Math.max(0,e),En(t)),i=Math.min(Math.floor(r/t.rowHeight),t.total-1);return{first:i,offset:i===Math.floor(n)&&r>=En(t)?Math.max(0,(n-i)*t.rowHeight):r-i*t.rowHeight}}let r=En(t),i=r===0?0:Math.min(1,Math.max(0,e/r));return{first:Math.min(t.total-1,Math.floor(i*n)),offset:0}}function kn(e,t){let n=Math.max(0,t.total-Dn(t)),r=Math.min(Math.max(0,e),n);return wn(t)?n===0?0:Math.round(r/n*En(t)):Math.min(r*t.rowHeight,En(t))}function An(e,t,n){let{first:r}=On(t,n),i=Math.max(1,Math.floor(Dn(n)));return e>=r&&e<r+i?null:kn(e<r?e:e-i+1,n)}var jn=typeof window>`u`?v.useEffect:v.useLayoutEffect,Mn=44,Nn=25,Pn=1e3,Fn=500,In=e=>e.length>Pn?`${e.slice(0,Pn)}\u2026`:e;function Ln(e,t,n){let r=e.sort[0];return r?n.sortedBy(t.get(r.column)??r.column,r.direction===`desc`?`descending`:`ascending`):``}function Rn({data:e,label:t,state:n,initialState:i,columns:a={},columnState:o,defaultColumnState:s,onColumnStateChange:c,mode:l=`pages`,pageSizes:u=[25,50,100,200],rowHeight:d=40,editable:f=!1,selectable:p=!1,toolbar:m=!0,exportName:h=`export.csv`,labels:g,className:_,classNames:y}){let b={...fn,...g},x=ue({pageSize:u[1]??u[0]??50,...i}),S=n??x,C=ae(e),w=r(),{snapshot:T}=e,E=l===`scroll`,D=m===!0?{search:!0,filters:!0,columns:!0,export:!0}:m===!1?{}:m,[O,A]=(0,v.useState)(s??{}),j=o??O,M=e=>{o===void 0&&A(e),c?.(e)},N=cn(T.columns,j,a),P=N.map(e=>e.column.key),ee=new Map(N.map(e=>[e.column.key,e.header])),te=N.filter(e=>e.pin>=0).length,ne=(0,v.useRef)(null),F=(0,v.useRef)(null),I=(0,v.useRef)(null),L=(0,v.useRef)(null),re=(0,v.useRef)(null),ie=(0,v.useRef)(null),oe=(0,v.useRef)(null),[se,ce]=(0,v.useState)({client:0,header:0}),[le,de]=(0,v.useState)(0),[B,V]=(0,v.useState)(0),[H,pe]=(0,v.useState)(!1),[me,ge]=(0,v.useState)(0),_e=Math.max(d,(se.client||400)-se.header),ve={total:B||T.rowCount,rowHeight:d,body:_e,header:se.header},{first:ye,offset:U}=E?On(le,ve):{first:S.offset,offset:0},be=Math.ceil(Dn(ve))+1,xe;if(E){let e=Math.max(0,Math.floor(ye/Nn)*Nn-Nn),t=Math.max(e+Nn*4,(Math.floor((ye+be)/Nn)+2)*Nn);xe={offset:e,limit:Math.min(1e4,t-e),columns:P}}else xe={offset:S.offset,limit:S.pageSize,columns:P};let W=k(e,S.query,xe);W.result&&W.total!==B&&V(W.total);let G=W.result?W.total:T.rowCount,Se=new Map(W.columns.map((e,t)=>[e,t])),Ce=[];if(W.result){if(E)for(let e=ye;e<Math.min(G,ye+be);e++)Ce.push({index:e,row:W.rows[e-W.result.offset]});else W.rows.forEach((e,t)=>Ce.push({index:W.result.offset+t,row:e}))}let[we,Te]=(0,v.useState)(null),[K,Ee]=(0,v.useState)(null),De=(0,v.useRef)(null),Oe=(0,v.useRef)(0),ke=(0,v.useRef)(null),q=f,Ae=p?-1:0,je=we&&Ce.some(e=>e.index===we.row)?we.row:Ce[0]?.index,Me=we?.col??Ae,Ne=(0,v.useRef)(ve),Pe=(0,v.useRef)(le);(0,v.useEffect)(()=>{Ne.current=ve,Pe.current=le});let Fe=(e,t)=>{let n=Math.min(Math.max(0,e),Math.max(0,G-1)),r=Math.min(Math.max(Ae,t),N.length-1);if(Te({row:n,col:r}),ke.current={row:n,col:r},E){let e=An(n,Pe.current,Ne.current);e!==null&&F.current&&(F.current.scrollTop=e)}else{let e=Math.floor(n/S.pageSize);e!==S.page&&S.setPage(e)}};(0,v.useEffect)(()=>{let e=ke.current;if(!e||!ne.current)return;let t=ne.current.querySelector(`[data-cell="${e.row}:${e.col}"]`);t&&(ke.current=null,(e.col===-1?t.querySelector(`input`):t)?.focus())}),(0,v.useEffect)(()=>{let e=F.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>ce({client:e.clientHeight,header:ie.current?.offsetHeight??0}));return t.observe(e),ie.current&&t.observe(ie.current),()=>t.disconnect()},[H,E]),jn(()=>{let e=re.current,t=ne.current;if(!e||!t)return;let n=p?Mn:0,r=[];N.forEach((t,i)=>{let a=e.querySelector(`col[data-w="${i}"]`);a&&(a.style.width=`${t.width}px`),t.pin>=0&&(r[t.pin]=n),n+=t.width}),e.style.width=`${n}px`,r.forEach((e,n)=>t.style.setProperty(`--hl-pin-${n}`,`${e}px`)),t.style.setProperty(`--hl-row-height`,`${d}px`)},[N.map(e=>e.width).join(`,`),p,d,H]),jn(()=>{E&&(L.current&&(L.current.style.height=`${Tn(ve)}px`),I.current&&(I.current.style.height=`${se.client||400}px`),oe.current&&(oe.current.style.transform=U>0?`translateY(${-U}px)`:``))});let Ie=(0,v.useRef)(e.source);jn(()=>{let t=Ie.current;Ie.current=e.source,t&&t!==e.source&&(Te(null),Ee(null),V(0),de(0),ke.current=null,F.current&&(F.current.scrollTop=0),n?n.clearSelection():x.reset())},[e.source]);let Le=JSON.stringify(S.query),Re=(0,v.useRef)(Le);(0,v.useEffect)(()=>{Re.current!==Le&&(Re.current=Le,F.current&&E&&(F.current.scrollTop=0))},[Le,E]);let ze=(0,v.useRef)(Le);(0,v.useEffect)(()=>{if(W.loading||W.stale||T.status!==`ready`)return;let e=`${Le}:${W.total}`;if(ze.current===e||ze.current===Le){ze.current=e;return}let t=setTimeout(()=>{ze.current=e,w(b.settled(W.total,T.rowCount,Ln(S,ee,b)))},Fn);return()=>clearTimeout(t)},[Le,W.total,W.loading,W.stale,T.status]);let Be=(0,v.useRef)({start:!1,half:!1,done:!1});(0,v.useEffect)(()=>{let e=Be.current;T.status===`opening`&&e.done&&Object.assign(e,{start:!1,half:!1,done:!1}),T.status===`opening`&&!e.start?(e.start=!0,w(b.reading(0))):T.status===`opening`&&T.progress>=.5&&!e.half?(e.half=!0,w(b.reading(50))):T.status===`ready`&&e.start&&!e.done&&(e.done=!0,w(b.settled(T.rowCount,T.rowCount,``)))},[T.status,T.progress>=.5]);let Ve=Ce.flatMap(e=>e.row?[e.row.id]:[]),He=Ve.length>0&&Ve.every(e=>S.selection.isSelected(e)),Ue=Ve.some(e=>S.selection.isSelected(e)),We=S.selection.count(G),Ge=(0,v.useRef)(null);(0,v.useEffect)(()=>{Ge.current&&(Ge.current.indeterminate=Ue&&!He)},[Ue,He]);let Ke=(0,v.useRef)(0);(0,v.useEffect)(()=>{Ke.current!==We&&(Ke.current=We,w(We===0?b.clearSelection:b.selected(We)))},[We]);let qe=async()=>{let e=Ce.flatMap(e=>e.row&&S.selection.isSelected(e.row.id)?[e.row]:[]),t=[N.map(e=>e.header).join(`	`),...e.map(e=>N.map(t=>(e.cells[Se.get(t.column.key)??-1]??``).replace(/[\t\r\n]+/g,` `)).join(`	`))];await navigator.clipboard?.writeText(t.join(`
`)),w(b.copied(e.length))},Je=K&&K.source===e.source&&K.query===S.query?K:null,Ye=e=>N.findIndex(t=>t.column.key===e.key);jn(()=>{if(De.current=K,!K)return;let t=W.result&&!W.loading&&!W.stale;(K.source!==e.source||K.query!==S.query||Ye(K)<0||t&&!K.saving&&!Ce.some(e=>e.row?.id===K.row.id))&&Ee(null)});let Xe=e=>f&&e.config.editable!==!1,Ze=(t,n)=>{let r=N[n];if(!r||!t.row||!Xe(r)||Je?.saving||Je&&Je.row.id===t.row.id&&Je.key===r.column.key)return;let i=t.row.cells[Se.get(r.column.key)??-1]??``;Te({row:t.index,col:n}),Ee({id:++Oe.current,source:e.source,query:S.query,row:t.row,index:t.index,key:r.column.key,draft:i,original:i})},Qe=e=>{Je&&e&&(ke.current={row:Je.index,col:Ye(Je)}),Ee(null)},$e=async t=>{let n=Ye(t),r=N[n],i=e=>e?.id===t.id;if(!r||t.source!==e.source||t.query!==S.query)return Ee(e=>i(e)?null:e);if(t.draft===t.original)return Qe(!0);let a=dn(r.column,t.draft)??r.config.validate?.(t.draft,t.row);if(a)return Ee(e=>i(e)?{...t,error:a}:e);Ee({...t,saving:!0,error:void 0});try{await C.apply([{row:t.row.row,column:r.column.key,value:t.draft,expected:t.original}]),w(`${b.edit(r.header)}: ${t.draft===``?``:t.draft}`),i(De.current)&&(ke.current={row:t.index,col:n}),Ee(e=>i(e)?null:e)}catch(e){let n=e.code,r=e.message;Ee(e=>i(e)?{...t,saving:!1,error:n===`stale`?`${r}`:r}:e)}},et=e=>{let t=e.target,n=t.closest(`[data-cell]`);if(!n||t.dataset.hlPart===`editor`)return;let[r,i]=n.dataset.cell.split(`:`),a=Number(r),o=Number(i),s=E?Math.max(1,Math.floor(Dn(ve))):Math.max(1,Ce.length),c=e.key,l=e.ctrlKey||e.metaKey,u=Ce.find(e=>e.index===a),d=!0;l&&(c===`z`||c===`Z`)?e.shiftKey?C.redo().then(()=>w(b.redo)):C.undo().then(()=>w(b.undo)):l&&c===`y`?C.redo().then(()=>w(b.redo)):c===`ArrowDown`?Fe(a+1,o):c===`ArrowUp`?Fe(a-1,o):c===`ArrowRight`?Fe(a,o+(getComputedStyle(n).direction===`rtl`?-1:1)):c===`ArrowLeft`?Fe(a,o+(getComputedStyle(n).direction===`rtl`?1:-1)):c===`PageDown`?Fe(a+s,o):c===`PageUp`?Fe(a-s,o):c===`Home`?Fe(l?0:a,Ae):c===`End`?Fe(l?G-1:a,N.length-1):(c===`Enter`||c===`F2`)&&u&&o>=0?N[o]&&Xe(N[o])?Ze(u,o):w(b.cantEdit):d=!1,d&&e.preventDefault()},tt=(e,t)=>{e.preventDefault();let n=e.currentTarget;n.setPointerCapture(e.pointerId);let r=e.clientX,i=t.width,a=ne.current&&getComputedStyle(ne.current).direction===`rtl`?-1:1,o=e=>M({...j,widths:{...j.widths,[t.column.key]:Math.min(800,Math.max(64,Math.round(i+a*(e.clientX-r))))}}),s=()=>{n.removeEventListener(`pointermove`,o),n.removeEventListener(`pointerup`,s),n.removeEventListener(`pointercancel`,s)};n.addEventListener(`pointermove`,o),n.addEventListener(`pointerup`,s),n.addEventListener(`pointercancel`,s)},nt=e=>{let t={...j.widths};delete t[e.column.key],M({...j,widths:t})},[rt,it]=(0,v.useState)(0),at=(0,v.useRef)(void 0);(0,v.useEffect)(()=>()=>clearTimeout(at.current),[]);let ot=()=>{S.setFilters([]),S.setSearch(``),ge(e=>e+1),it(e=>e+1)},st=async()=>{let t=e.source?.export?.(S.query,{format:`csv`,columns:P});if(!t)return;let n=await new Response(t).blob(),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=h,r.click(),URL.revokeObjectURL(r.href)},ct=(0,v.useId)(),lt=H?2:1,ut=W.error??(T.status===`error`?Error(T.error?.message??b.error):null),dt=e.source!==null,ft=dt&&!W.result&&!ut,pt=S.filters.length>0||S.search!==``,mt=T.issues.counts,ht=T.incomplete?Object.values(mt).reduce((e,t)=>e+(t??0),0):0,gt=Math.max(1,Math.ceil(G/S.pageSize)),_t=(e,t)=>({"data-cell":`${t}:${e}`,...q?{tabIndex:je===t&&Me===e?0:-1}:{}}),J=e=>e.pin>=0?{"data-pin":e.pin,...e.pin===te-1?{"data-pin-last":``}:{}}:{},vt=te>0?{"data-pin":`select`}:{},yt=e=>{let t=e.row,n=e.index+1;return(0,R.jsxs)(`tr`,{"data-hl-part":`row`,className:y?.row,"aria-rowindex":lt+n,"aria-selected":p&&t?S.selection.isSelected(t.id):void 0,"data-placeholder":t?void 0:``,children:[p&&(0,R.jsx)(`td`,{"data-hl-part":`cell`,"data-kind":`select`,...vt,...q?_t(-1,e.index):{},children:t&&(0,R.jsx)(`input`,{type:`checkbox`,"data-hl-part":`check`,tabIndex:q?-1:void 0,"aria-label":b.selectRow(n),checked:S.selection.isSelected(t.id),onChange:()=>S.toggleSelected(t.id)})}),N.map((r,i)=>{let a=t?t.cells[Se.get(r.column.key)??-1]??``:``,o=t?.edited?.includes(Se.get(r.column.key)??-1),s=Je&&t&&Je.row.id===t.id&&Je.key===r.column.key?Je:null;return(0,R.jsx)(`td`,{"data-hl-part":`cell`,className:y?.cell,"data-align":r.align===`start`?void 0:r.align,"data-edited":o?``:void 0,"data-editing":s?``:void 0,"data-editable":q&&Xe(r)?``:void 0,...J(r),...q?_t(i,e.index):{},onDoubleClick:q&&t?()=>Ze(e,i):void 0,onClick:q?()=>Te({row:e.index,col:i}):void 0,children:s?(0,R.jsx)(zn,{edit:s,label:`${b.edit(r.header)}, ${b.selectRow(n).replace(/^\D+/,`row `)}`,onChange:e=>Ee({...s,draft:e,error:void 0}),onCommit:()=>void $e(s),onCancel:()=>Qe(!0)}):t?(0,R.jsxs)(R.Fragment,{children:[r.config.render?r.config.render(a,t):In(a),o&&(0,R.jsxs)(`span`,{"data-hl-part":`visually-hidden`,children:[` (`,b.edited,`)`]})]}):null},r.column.key)})]},t?.id??`gap-${e.index}`)},bt=D.search||D.filters||D.columns||D.export||f;return(0,R.jsxs)(`div`,{"data-hl":`table`,ref:ne,className:z(_,y?.root),"data-mode":l,"data-busy":W.loading||W.stale||T.status===`opening`?``:void 0,children:[bt&&(0,R.jsxs)(`div`,{role:`toolbar`,"aria-label":`${t}: tools`,"data-hl-part":`toolbar`,className:y?.toolbar,children:[D.search&&(0,R.jsx)(`input`,{type:`search`,"data-hl-part":`search`,className:y?.search,"aria-label":b.search,placeholder:`${b.search}\u2026`,autoComplete:`off`,defaultValue:S.search,disabled:!dt,onChange:e=>{let t=e.target.value;clearTimeout(at.current),at.current=setTimeout(()=>S.setSearch(t),300)}},rt),D.filters&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,"aria-pressed":H,disabled:!dt,onClick:()=>pe(!H),children:H?b.hideFilters:b.filters}),D.columns&&dt&&(0,R.jsx)(Sn,{columns:T.columns,state:j,configs:a,onChange:M,labels:b,className:y?.button}),f&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!C.canUndo||C.busy,onClick:()=>void C.undo().then(()=>w(b.undo)),children:b.undo}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!C.canRedo||C.busy,onClick:()=>void C.redo().then(()=>w(b.redo)),children:b.redo})]}),D.export&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,className:y?.button,disabled:!dt||T.status!==`ready`||!e.source?.export,onClick:()=>void st(),children:b.exportCsv}),dt&&(0,R.jsx)(`p`,{"data-hl-part":`count`,className:y?.count,children:b.rowCount(G,T.rowCount)})]}),T.status===`opening`&&dt&&(0,R.jsxs)(`div`,{"data-hl-part":`notice`,className:y?.notice,children:[(0,R.jsx)(fe,{label:b.reading(T.progress*100),value:T.progress*100,showValue:!1}),W.partial&&(0,R.jsx)(`p`,{children:b.partial})]}),ht>0&&T.status===`ready`&&(0,R.jsx)(`p`,{"data-hl-part":`notice`,className:y?.notice,children:b.incomplete(ht)}),ut&&(0,R.jsxs)(`div`,{role:`alert`,"data-hl-part":`notice`,"data-kind":`error`,className:y?.notice,children:[b.error,` `,ut.message]}),p&&We>0&&(0,R.jsxs)(`div`,{"data-hl-part":`selection`,className:y?.selection,children:[(0,R.jsx)(`span`,{children:b.selected(We)}),He&&!S.selection.all&&G>Ve.length&&(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>S.selectAll(),children:b.selectAll(G)}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>void qe(),children:b.copy}),(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:()=>S.clearSelection(),children:b.clearSelection})]}),(0,R.jsx)(`div`,{ref:F,"data-hl-part":`scroller`,className:y?.scroller,onScroll:E?e=>de(e.currentTarget.scrollTop):void 0,tabIndex:E&&!q?0:void 0,role:E&&!q?`region`:void 0,"aria-label":E&&!q?t:void 0,children:(0,R.jsx)(`div`,{ref:L,"data-hl-part":`spacer`,hidden:!E&&void 0,"data-off":E?void 0:``,children:(0,R.jsx)(`div`,{ref:I,"data-hl-part":`layer`,"data-off":E?void 0:``,children:(0,R.jsxs)(`table`,{ref:re,"data-hl-part":`table`,className:y?.table,role:q?`grid`:void 0,"aria-label":t,"aria-rowcount":lt+G,"aria-colcount":N.length+ +!!p,"aria-busy":W.loading||W.stale||T.status===`opening`?!0:void 0,"aria-multiselectable":q&&p?!0:void 0,children:[(0,R.jsxs)(`colgroup`,{children:[p&&(0,R.jsx)(`col`,{"data-w":`select`}),N.map((e,t)=>(0,R.jsx)(`col`,{"data-w":t},e.column.key))]}),(0,R.jsxs)(`thead`,{ref:ie,"data-hl-part":`head`,className:y?.head,children:[(0,R.jsxs)(`tr`,{"aria-rowindex":1,children:[p&&(0,R.jsx)(`th`,{scope:`col`,"data-hl-part":`header-cell`,"data-kind":`select`,...vt,children:(0,R.jsx)(`input`,{ref:Ge,type:`checkbox`,"data-hl-part":`check`,"aria-label":b.selectPage,checked:He,disabled:Ve.length===0,onChange:()=>S.setSelected(Ve,!He)})}),N.map(e=>{let t=S.sort.findIndex(t=>t.column===e.column.key),n=t>=0?S.sort[t].direction:void 0,r=e.config.sortable!==!1;return(0,R.jsxs)(`th`,{scope:`col`,"data-hl-part":`header-cell`,className:y?.headerCell,"data-align":e.align===`start`?void 0:e.align,"aria-sort":t<0?void 0:n===`desc`?`descending`:`ascending`,...J(e),children:[r?(0,R.jsxs)(`button`,{type:`button`,"data-hl-part":`sort`,className:y?.sort,"aria-label":void 0,onClick:t=>S.toggleSort(e.column.key,{additive:t.shiftKey}),title:b.sortBy(e.header),children:[(0,R.jsx)(`span`,{"data-hl-part":`header-text`,children:e.header}),(0,R.jsxs)(`span`,{"data-hl-part":`sort-mark`,"aria-hidden":`true`,children:[t<0?``:n===`desc`?`▼`:`▲`,S.sort.length>1&&t>=0?t+1:``]})]}):(0,R.jsx)(`span`,{"data-hl-part":`header-text`,children:e.header}),(0,R.jsx)(`span`,{"data-hl-part":`resize`,"aria-hidden":`true`,onPointerDown:t=>tt(t,e),onDoubleClick:()=>nt(e)})]},e.column.key)})]}),H&&(0,R.jsxs)(`tr`,{"aria-rowindex":2,"data-hl-part":`filter-row`,children:[p&&(0,R.jsx)(`td`,{"data-kind":`select`,...vt}),N.map(e=>e.config.filterable===!1?(0,R.jsx)(`td`,{...J(e)},e.column.key):(0,R.jsx)(`td`,{...J(e),children:(0,R.jsx)(yn,{column:e.column,header:e.header,filter:S.filters.find(t=>t.column===e.column.key),onChange:t=>S.setColumnFilter(e.column.key,t),labels:g})},`${e.column.key}:${me}`))]})]}),(0,R.jsxs)(`tbody`,{ref:oe,onKeyDown:q?et:void 0,children:[ft&&Array.from({length:6},(e,t)=>(0,R.jsx)(`tr`,{"data-hl-part":`row`,"data-placeholder":``,"aria-hidden":`true`,children:(0,R.jsx)(`td`,{colSpan:N.length+ +!!p})},t)),Ce.map(yt),dt&&W.result&&G===0&&T.status===`ready`&&!ut&&(0,R.jsx)(`tr`,{"aria-rowindex":lt+1,children:(0,R.jsx)(`td`,{colSpan:N.length+ +!!p,"data-hl-part":`empty`,className:y?.empty,children:pt?(0,R.jsxs)(R.Fragment,{children:[b.noMatches,` `,(0,R.jsx)(`button`,{type:`button`,"data-hl-part":`button`,onClick:ot,children:b.clearFilters})]}):b.empty})}),!dt&&(0,R.jsx)(`tr`,{children:(0,R.jsx)(`td`,{colSpan:Math.max(1,N.length),"data-hl-part":`empty`,className:y?.empty,children:b.noFile})})]})]})})})}),!E&&dt&&G>0&&(0,R.jsxs)(`div`,{"data-hl-part":`footer`,className:y?.footer,children:[(0,R.jsxs)(`label`,{"data-hl-part":`page-size`,children:[(0,R.jsx)(`span`,{children:b.rowsPerPage}),(0,R.jsx)(`select`,{value:S.pageSize,onChange:e=>S.setPageSize(Number(e.target.value)),children:(u.includes(S.pageSize)?u:[...u,S.pageSize].sort((e,t)=>e-t)).map(e=>(0,R.jsx)(`option`,{value:e,children:e},e))})]}),(0,R.jsx)(he,{page:S.page+1,pageCount:gt,label:`${t}: pages`,onPageChange:e=>{S.setPage(e-1),w(b.page(e,gt))}})]}),(0,R.jsx)(`span`,{id:ct,hidden:!0})]})}function zn({edit:e,label:t,onChange:n,onCommit:r,onCancel:i}){let a=(0,v.useRef)(null),o=(0,v.useId)();return(0,v.useEffect)(()=>{a.current?.focus(),a.current?.select()},[]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`input`,{ref:a,"data-hl-part":`editor`,type:`text`,autoComplete:`off`,"aria-label":t,"aria-invalid":e.error?!0:void 0,"aria-describedby":e.error?o:void 0,"aria-busy":e.saving?!0:void 0,readOnly:e.saving,value:e.draft,onChange:e=>n(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),r()):e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key===`Tab`&&r()},onBlur:()=>{!e.error&&!e.saving&&r()}}),e.error&&(0,R.jsx)(`span`,{id:o,role:`alert`,"data-hl-part":`editor-error`,children:e.error})]})}var Bn=[{from:`@koiwu/react-hooklink`,values:Object.keys(e),types:[`Form`]},{from:`@koiwu/react-hooklink-ui/forms`,values:Object.keys(_e),types:[`ComboboxOption`,`StepItem`]},{from:`@koiwu/react-hooklink-ui/table`,values:Object.keys(on),types:[`ColumnConfig`,`ColumnState`]},{from:`@koiwu/react-hooklink-ui/charts`,values:Object.keys(st),types:[]},{from:`@koiwu/react-hooklink-data/react`,values:Object.keys(_),types:[`UseDataSource`,`UseDataViewState`,`DataRow`,`Filter`,`Patch`,`Query`,`SortSpec`,`ChartSpec`]},{from:`@koiwu/react-hooklink-data`,values:Object.keys(g),types:[`Column`,`DataSource`]}],Vn=[`CSSProperties`,`Fragment`,`memo`,`useCallback`,`useEffect`,`useId`,`useMemo`,`useRef`,`useState`,`FormEvent`,`ReactNode`],Hn=new Set([`CSSProperties`,`FormEvent`,`ReactNode`]);function Un(e){let t={};for(let n of e)for(let[,e,r]of n.matchAll(/\/\/ #region (.+)\n([\s\S]*?)\n\/\/ #endregion/g))for(let n of e.split(` `))(t[n]??=[]).push(r.trim());let n={};for(let[e,r]of Object.entries(t)){let t=r.join(`

`).replace(/^function (\w+)\(/m,`export function $1(`),i=e=>e.filter(e=>RegExp(`\\b${e}\\b`).test(t)),a=new Set,o=[],s=i(Vn);s.length&&o.push(`import { ${s.map(e=>Hn.has(e)?`type ${e}`:e).join(`, `)} } from 'react';`);for(let e of Bn){let t=[...i(e.values).filter(e=>!a.has(e)),...i(e.types).filter(e=>!a.has(e)).map(e=>`type ${e}`)];t.forEach(e=>a.add(e.replace(`type `,``))),t.length&&o.push(`import { ${t.join(`, `)} } from '${e.from}';`)}n[e]=`${o.join(`
`)}\n\n${t}\n`}return n}var Wn=`import { useMemo, useState } from 'react';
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
`,Gn=`import { useEffect, useRef } from 'react';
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
`,Kn=`import { type ComponentType, useMemo, useState } from 'react';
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
      <TextField label="Full name" hint="Enter at least three characters." error={name.length > 0 && name.length < 3 ? 'Enter at least three characters.' : undefined} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
      <TextField label="Email" type="email" autoComplete="email" />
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
      <p className="lnote">Held as the text <code>{price}</code>. Leave the field to format the amount in USD.</p>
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
  return <Combobox label="Fruit" options={fruits} value={fruit} onValueChange={setFruit} limit={6} hint={fruit ? \`Selected value: \${fruit}\` : 'Choose a fruit from the list.'} />;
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
`,qn=`import { useMemo, useState } from 'react';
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
`,Jn=`import { type CSSProperties, useEffect, useState } from 'react';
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
      <ErrorSummary form={form} headingLevel={3} title="Fix these to continue" labels={{ terms: 'Terms' }} />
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
`,Yn=`import { useState } from 'react';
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
`,Xn=o({samples:()=>Zn}),Zn=Un([Jn,Yn,Wn,qn,Gn,Kn]);export{ve as A,N as B,Be as C,Oe as D,Ke as E,he as F,A as G,ae as H,fe as I,ie as J,k as K,pe as L,Ne as M,Ae as N,Je as O,Ye as P,ge as R,ot as S,we as T,S as U,P as V,M as W,$e as _,Rn as a,ye as b,nn as c,Zt as d,tn as f,De as g,xe as h,bn as i,W as j,K as k,Jt as l,an as m,Xn as n,Qt as o,rn as p,ue as q,yn as r,qt as s,Zn as t,en as u,Ue as v,Me as w,U as x,je as y,j as z};