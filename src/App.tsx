import { AsyncDemos } from './demos/async';
import { BrowserDemos } from './demos/browser';
import { ContextDemos } from './demos/context';
import { StateDemos } from './demos/state';
import { TimingDemos } from './demos/timing';

const groups = [
  { id: 'state', title: 'State', Demos: StateDemos },
  { id: 'timing', title: 'Timing and callbacks', Demos: TimingDemos },
  { id: 'browser', title: 'Browser and DOM', Demos: BrowserDemos },
  { id: 'async', title: 'Async and reducers', Demos: AsyncDemos },
  { id: 'context', title: 'Context', Demos: ContextDemos },
];

export function App() {
  return (
    <main>
      <h1>@koiwu/react-hooklink</h1>
      <p>One working example for every hook and helper.</p>
      <p>
        <code>npm install @koiwu/react-hooklink</code>
      </p>
      <p>
        <a href="https://www.npmjs.com/package/@koiwu/react-hooklink">npm</a> ·{' '}
        <a href="https://github.com/wuuster/koiwu/tree/master/react-hooklink">Library source</a> ·{' '}
        <a href="https://github.com/wuuster/hooklink-demo">Demo source</a>
      </p>
      <nav>
        {groups.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>

      {groups.map(({ id, title, Demos }) => (
        <section key={id} id={id}>
          <h2>{title}</h2>
          <div className="grid">
            <Demos />
          </div>
        </section>
      ))}
    </main>
  );
}
