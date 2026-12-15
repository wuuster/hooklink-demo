import { useEffect, useState } from 'react';
import { useElement, useKeyStroke } from '@koiwu/react-hooklink';
import { catalog, groups, names, type HookName } from './catalog';
import { Link } from './router';

export function Sidebar({ current, open }: { current?: HookName; open: boolean }) {
  const [query, setQuery] = useState('');
  const [search, searchRef] = useElement<HTMLInputElement>();
  useKeyStroke('/', () => search?.focus(), { preventDefault: true, ignoreInputs: true });

  // Keep the current hook in view when arriving by the pager or the arrow keys.
  useEffect(() => {
    document.querySelector('#hooks [aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [current, open]);

  const matches = names.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <aside id="hooks" className={open ? 'open' : undefined}>
      <input
        ref={searchRef}
        type="search"
        aria-label="Find a hook"
        placeholder="Find a hook  /"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <nav aria-label="Hooks">
        {groups.map((group) => {
          const found = matches.filter((name) => catalog[name].group === group);
          if (!found.length) return null;

          return (
            <div key={group}>
              <h2>{group}</h2>
              {found.map((name) => (
                <Link key={name} to={name} aria-current={name === current ? 'page' : undefined}>
                  {name}
                </Link>
              ))}
            </div>
          );
        })}
        {!matches.length && <p>No hook matches.</p>}
      </nav>
    </aside>
  );
}
