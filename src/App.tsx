import { useEffect, useState } from 'react';
import { useBoolean, useEventListener, useKeyStroke } from '@koiwu/react-hooklink';
import { catalog, isHookName, names } from './catalog';
import { Copy, Icon } from './Controls';
import { Home } from './Home';
import { HookPage } from './HookPage';
import { version } from './library';
import { Sidebar } from './Sidebar';

const fromHash = () => location.hash.slice(1);

export function App() {
  const [hash, setHash] = useState(fromHash);
  const menu = useBoolean();
  const current = isHookName(hash) ? hash : undefined;

  useEffect(() => {
    document.title = current ? `${current} · Hooklink` : 'Hooklink · React hooks';
  }, [current]);
  useEventListener('hashchange', () => {
    setHash(fromHash());
    menu.setFalse();
    window.scrollTo(0, 0);
  });
  useKeyStroke('esc', menu.setFalse);

  // Left and right move between hooks, unless something else wants the keys.
  useEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    if ((e.target as HTMLElement).closest('input,textarea,select,[contenteditable=true],pre')) {
      if (e.key === 'Escape') (e.target as HTMLElement).blur();
      return;
    }
    if (current && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      location.hash = names[(names.indexOf(current) + step + names.length) % names.length]!;
    }
  });

  return (
    <>
      <header>
        <button className="menu-button" aria-expanded={menu.value} aria-controls="hooks" onClick={menu.toggle}>
          <Icon id="menu" />
          <span className="sr">Hooks</span>
        </button>
        <a className="brand" href="#"><Icon id="link" /><span>Hooklink <sup>{version}</sup></span></a>
        <Copy label="npm i @koiwu/react-hooklink" value="npm i @koiwu/react-hooklink" />
        <a className="link" href="https://github.com/wuuster/koiwu/tree/master/react-hooklink">GitHub</a>
        <a className="link" href="https://www.npmjs.com/package/@koiwu/react-hooklink">npm</a>
      </header>
      <div className="layout">
        <Sidebar current={current} open={menu.value} />
        <main>
          {current ? <HookPage key={current} name={current} group={catalog[current].group} /> : <Home />}
        </main>
      </div>
    </>
  );
}
