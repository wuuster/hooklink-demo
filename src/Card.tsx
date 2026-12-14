import type { ReactNode } from 'react';
import { useBoolean } from '@koiwu/react-hooklink';
import { samples } from './samples';

export function Card({ name, hint, children }: { name: string; hint: string; children: ReactNode }) {
  const open = useBoolean();

  return (
    <article className="card" data-demo={name}>
      <h3>{name}</h3>
      <p className="hint">{hint}</p>
      {children}
      <details onToggle={(e) => open.setValue(e.currentTarget.open)}>
        <summary>{open.value ? 'Hide code' : 'Show code'}</summary>
        <pre>
          <code>{samples[name]}</code>
        </pre>
      </details>
    </article>
  );
}
