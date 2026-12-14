import {useState} from 'react';
import {useTimeout} from '@koiwu/react-hooklink';
const paths = {
  link:'M9 15l6-6 M10 6l2-2a5.66 5.66 0 0 1 8 8l-3 3 M14 18l-2 2a5.66 5.66 0 0 1-8-8l3-3',
  full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  exit:'M9 4v5H4m11-5v5h5m0 6h-5v5M4 15h5v5',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  reset:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  copy:'M9 9h11v12H9zM15 6V3H4v12h2',
  check:'m4 12 5 5L20 6'
};
export function Icon({id}:{id:keyof typeof paths}){
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[id]}/></svg>
}
export function Copy({value, label}:{value:string;label:string}){
  const [status,set]=useState('');
  useTimeout(()=>set(''),status?1800:null);
  return <button className="copy" title="Copy to clipboard" onClick={async()=>{
    try {await navigator.clipboard.writeText(value);set('Copied')}
    catch {window.prompt('Copy this text',value)}
  }}>{status||label}<Icon id={status?'check':'copy'}/></button>
}
