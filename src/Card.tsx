import {type ReactNode,useState} from 'react';
import {samples} from './samples';
import {Copy,Icon} from './Controls';

function Source({code}:{code:string}){
  return <pre tabIndex={0}><code>{code.split(/(\/\/[^\n]*|'[^'\n]*'|\b(?:import|from|const|return|function|export|default|true|false|interface|type|async|await)\b|\b(?:use|create)[A-Z]\w*)/g).map((part,i)=>
    i%2?<span key={i} className={part.startsWith("'")?'str':/^(use|create)/.test(part)?'fn':part.startsWith('/')?'comment':'keyword'}>{part}</span>:part
  )}</code></pre>
}
export function Card({name,hint,children}:{name:string;hint:string;children:ReactNode}){
  const [code,set]=useState(false);
  return <>
    <p className="hint">{hint}</p>
    <article data-demo={name}>
      <div className="toolbar">
        <button aria-pressed={!code} onClick={()=>set(false)}><i/>Live demo</button>
        <button aria-pressed={code} onClick={()=>set(true)}><Icon id="code"/>Code</button>
        {code&&<Copy label="Copy" value={samples[name]}/>}
      </div>
      <div className="stage" hidden={code}><div className="demo">{children}</div></div>
      {code&&<Source code={samples[name]}/>}
    </article>
  </>
}
