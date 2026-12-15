import { catalog, groups, names } from './catalog';
import { Inline } from './Inline';
import { descriptionOf } from './library';

const firstSentence = (text = '') => text.split(/(?<=\.) /)[0]!;

export function Home() {
  return (
    <div className="page home">
      <div className="category">React hooks</div>
      <h1>Hooklink</h1>
      <p className="hint">
        {names.length} small, typed hooks and helpers for state, timers, browser APIs, async work and context.
        Each one has a live example.
      </p>
      {groups.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul>
            {names
              .filter((name) => catalog[name].group === group)
              .map((name) => (
                <li key={name}>
                  <a href={'#' + name}>
                    {name}
                    <span><Inline text={firstSentence(descriptionOf(name)[0])} /></span>
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <footer className="about">
        <h2>About the developer</h2>
        <p>
          <strong>Koiwu Beyan</strong>
          Senior Front-End / Full-Stack Engineer
        </p>
        <p className="links">
          <a href="https://koiwu.com">koiwu.com</a>
          <a href="https://github.com/wuuster">GitHub</a>
          <a href="https://www.linkedin.com/in/koiwubeyan">LinkedIn</a>
        </p>
      </footer>
    </div>
  );
}
