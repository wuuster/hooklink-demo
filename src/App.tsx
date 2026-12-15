import { useEffect } from 'react';
import { useBoolean, useEventListener, useKeyStroke } from '@koiwu/react-hooklink';
import { catalog, isHookName, names } from './catalog';
import { Copy, Icon } from './Controls';
import { Home, NotFound } from './Home';
import { HookPage } from './HookPage';
import { version } from './library';
import { go, Link, openOldLink, useRoute } from './router';
import { NPM_URL, PACKAGE, REPOSITORY, showMeta, type Route } from './seo';
import { Sidebar } from './Sidebar';

/** `route` is the page to draw on a server, which has no address to read it from. */
export function App({ route: onServer }: { route?: Route }) {
  const route = useRoute(onServer);
  const menu = useBoolean();
  const current = isHookName(route) ? route : undefined;

  useEffect(() => {
    showMeta(route);
    menu.setFalse();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- setFalse never changes
  }, [route]);
  useEffect(openOldLink, []);
  useEventListener('hashchange', openOldLink);
  useKeyStroke('esc', menu.setFalse);

  // Left and right move between hooks, unless something else wants the keys.
  useEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    // An open modal owns the keyboard: its own arrow and Escape keys must not move the page.
    if ((e.target as HTMLElement).closest('[aria-modal="true"]')) return;
    if ((e.target as HTMLElement).closest('input,textarea,select,[contenteditable=true],pre')) {
      if (e.key === 'Escape') (e.target as HTMLElement).blur();
      return;
    }
    if (current && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      go(names[(names.indexOf(current) + step + names.length) % names.length]!);
    }
  });

  return (
    <>
      <header>
        <button className="menu-button" aria-expanded={menu.value} aria-controls="hooks" onClick={menu.toggle}>
          <Icon id="menu" />
          <span className="sr">Hooks</span>
        </button>
        <Link className="brand" to="" aria-label={`Hooklink ${version} home`}><Icon id="link" /><span>Hooklink <sup>{version}</sup></span></Link>
        <Copy label={`npm i ${PACKAGE}`} value={`npm i ${PACKAGE}`} />
        <a className="link" href={REPOSITORY}>GitHub</a>
        <a className="link" href={NPM_URL}>npm</a>
      </header>
      <div className="layout">
        <Sidebar current={current} open={menu.value} />
        <main>
          {current ? (
            <HookPage key={current} name={current} group={catalog[current].group} />
          ) : route === '404' ? (
            <NotFound />
          ) : (
            <Home />
          )}
        </main>
      </div>
    </>
  );
}
