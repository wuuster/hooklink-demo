import {useState} from 'react';
import {useEventListener} from '@koiwu/react-hooklink';
import {slides} from './catalog';

import {Copy,Icon} from './Controls';
const total=slides.length;
const fromHash=()=>Math.max(0,slides.findIndex(s=>s.name===location.hash.slice(1)));
export function App(){
  const [index,setIndex]=useState(fromHash);
  const [full,setFull]=useState(false);
  const [run,restart]=useState(0);
  const {Demo,name,group}=slides[index];
  function go(i:number){
    const next=(i+total)%total;
    setIndex(next);
    location.replace('#'+slides[next].name);
  }
  useEventListener('hashchange',()=>setIndex(fromHash()));
  useEventListener('fullscreenchange',()=>setFull(!!document.fullscreenElement),document);
  useEventListener('keydown',e=>{
    if (e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented) return;
    if ((e.target as HTMLElement).closest('input,textarea,select,[contenteditable=true],pre')){
      if(e.key==='Escape') (e.target as HTMLElement).blur();
      return;
    }
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      go(index+(e.key==='ArrowRight'?1:-1));
    }
  });
  return <main>
    <header>
      <div className="brand"><Icon id="link"/>Hooklink</div>
      <Copy label="npm i @koiwu/react-hooklink" value="npm i @koiwu/react-hooklink"/>
      <a href="https://github.com/wuuster/koiwu/tree/master/react-hooklink">GitHub</a>
      <a href="https://www.npmjs.com/package/@koiwu/react-hooklink">npm</a>
      {document.fullscreenEnabled&&<button title={full?'Exit fullscreen':'Fullscreen'} onClick={()=>full?document.exitFullscreen():document.documentElement.requestFullscreen()}><Icon id={full?'exit':'full'}/></button>}
    </header>
    <section key={name}>
      <div className="intro" aria-live="polite">
        <div className="category">{group}</div>
        <h1>{name}<span>()</span></h1>
      </div>
      <Demo key={run}/>
      <button className="reset" title="Remount demo" aria-label="Restart demo" onClick={()=>restart(run+1)}><Icon id="reset"/></button>
    </section>
    <nav aria-label="Hook navigation">
      <button title={slides[(index+total-1)%total].name} onClick={()=>go(index-1)}><Icon id="arrow"/>Previous</button>
      <div className="progress">
        <div className="ticks">{slides.map((s,i)=><button key={s.name} aria-label={s.name} title={s.name} aria-current={index===i?'step':undefined} onClick={()=>go(i)}/>)}</div>
        <div><strong>{String(index+1).padStart(2,'0')}</strong> / {total}</div>
      </div>
      <button title={slides[(index+1)%total].name} onClick={()=>go(index+1)}>Next<Icon id="arrow"/></button>
    </nav>
  </main>
}
