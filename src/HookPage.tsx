import { useState } from 'react';
import { ApiReference } from './ApiReference';
import { catalog, names, type HookName } from './catalog';
import { Icon } from './Controls';
import { RestartProvider } from './restart';
import { Link } from './router';

export function HookPage({ name, group }: { name: HookName; group: string }) {
  const [run, setRun] = useState(0);
  const { Demo } = catalog[name];
  const index = names.indexOf(name);
  const previous = names[(index + names.length - 1) % names.length]!;
  const next = names[(index + 1) % names.length]!;

  return (
    <div className="page">
      <div className="category">{group}</div>
      <h1>{name}<span>()</span></h1>
      <RestartProvider value={() => setRun((n) => n + 1)}>
        <Demo key={run} />
      </RestartProvider>
      <ApiReference name={name} />
      <nav className="pager" aria-label="Previous and next hook">
        <Link to={previous}><Icon id="arrow" />{previous}</Link>
        <Link to={next}>{next}<Icon id="arrow" /></Link>
      </nav>
    </div>
  );
}
