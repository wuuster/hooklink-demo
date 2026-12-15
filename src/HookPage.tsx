import { useState } from 'react';
import { ApiReference } from './ApiReference';
import { catalog, names, type HookName } from './catalog';
import { Icon } from './Controls';
import { Inline } from './Inline';
import { introOf, noteOf } from './library';
import { RestartProvider } from './restart';
import { Link } from './router';

/**
 * What the README says to everyone who uses a group of hooks: the advice that opens it, in bold,
 * and the note that closes it. Only the accessibility group has either today.
 */
function GroupNote({ group }: { group: string }) {
  const paragraphs = [...introOf(group).filter((paragraph) => paragraph.startsWith('**')), ...noteOf(group)];
  if (!paragraphs.length) return null;

  return (
    <section className="note">
      <h2>{group} hooks</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}><Inline text={paragraph} /></p>
      ))}
    </section>
  );
}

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
      <GroupNote group={group} />
      <ApiReference name={name} />
      <nav className="pager" aria-label="Previous and next hook">
        <Link to={previous}><Icon id="arrow" />{previous}</Link>
        <Link to={next}>{next}<Icon id="arrow" /></Link>
      </nav>
    </div>
  );
}
