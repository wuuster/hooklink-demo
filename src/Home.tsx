import { useSyncExternalStore } from 'react';
import { catalog, groups, names } from './catalog';
import { Code } from './Code';
import { Copy, Icon } from './Controls';
import linkling from './assets/linkling.webp';
import sleeping from './assets/linkling-sleeping.webp';
import { Inline } from './Inline';
import { descriptionOf, introOf } from './library';
import { Link } from './router';
import { PACKAGE, REPOSITORY } from './seo';

const firstSentence = (text = '') => text.split(/(?<=\.) /)[0]!;

const taste = `import {
  useBoolean,
  useDebounce,
  useLocalStorage,
} from '${PACKAGE}';

// True/false state, with a toggle
const { value: open, toggle } = useBoolean();
// A value that settles once typing stops
const search = useDebounce(query, 300);
// State saved across reloads and tabs
const [theme, setTheme] = useLocalStorage('theme', 'dark');`;

const facts = [
  'TypeScript types included',
  'React 18 and 19',
  'No dependencies',
  'Tree-shakable',
  'Safe to render on the server',
  'Most hooks under 1 KB gzipped',
  'MIT licensed',
];

function Hero() {
  return (
    <section className="hero">
      <p className="eyebrow"><i />React hooks library for TypeScript</p>
      <h1>Ship React features faster with <em>small, typed hooks</em></h1>
      <p className="lede">
        Hooklink is {names.length} helper hooks for state, storage, timers, browser APIs, accessibility, async work and context.
        Drop them in, skip the boilerplate, and see each one running live before you install it.
      </p>
      <div className="actions">
        <Copy label={`npm install ${PACKAGE}`} value={`npm install ${PACKAGE}`} />
        <a className="cta" href="#catalog">Browse the hooks<Icon id="arrow" /></a>
        <a className="cta ghost" href={REPOSITORY}>View on GitHub</a>
      </div>
      <ul className="facts">
        {facts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
      <div className="sample">
        <div className="taste" aria-label="Example">
          <Code code={taste} />
        </div>
        {/* The mascot is decoration, so it has no text alternative. */}
        <img className="linkling" src={linkling} alt="" width={440} height={635} decoding="async" />
      </div>
    </section>
  );
}

function Catalog() {
  return (
    <div className="catalog" id="catalog">
      {groups.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          {introOf(group)[0] && <p className="lead"><Inline text={introOf(group)[0]!} /></p>}
          <ul>
            {names
              .filter((name) => catalog[name].group === group)
              .map((name) => (
                <li key={name}>
                  <Link to={name}>
                    {name}
                    <span><Inline text={firstSentence(descriptionOf(name)[0])} /></span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const noSubscription = () => () => {};
const emailAddress = () => ['koiwu.beyan', 'gmail.com'].join('@');

/**
 * The way to reach the developer. The address is put together in the browser, so it is not
 * in the HTML that scrapers read. Without JavaScript the link goes to koiwu.com instead.
 */
function Contact() {
  const email = useSyncExternalStore(noSubscription, emailAddress, () => '');
  return email ? <a href={'mailto:' + email}>{email}</a> : <a href="https://koiwu.com">Contact</a>;
}

function About() {
  return (
    <footer className="about" id="about">
      <div className="who">
        <h2>About the developer</h2>
        <p>
          <strong>Koiwu Beyan</strong>
          Senior Front-End / Full-Stack Engineer
        </p>
        <p className="links">
          <a href="https://koiwu.com">koiwu.com</a>
          <a href="https://github.com/wuuster">GitHub</a>
          <a href="https://www.linkedin.com/in/koiwubeyan">LinkedIn</a>
          <Contact />
        </p>
      </div>
      {/* Decoration: the pencil rests on the bottom edge of the page. */}
      <img className="sleeper" src={sleeping} alt="" width={920} height={297} loading="lazy" decoding="async" />
    </footer>
  );
}

export function Home() {
  return (
    <div className="page home">
      <Hero />
      <Catalog />
      <About />
    </div>
  );
}

/** Shown for an address that is not a page of the site. It stays out of search results. */
export function NotFound() {
  return (
    <div className="page home">
      <div className="category">404</div>
      <h1>Page not found</h1>
      <p className="hint">There is no page at this address. Pick a hook below, or <Link to="">start from the home page</Link>.</p>
      <Catalog />
      <About />
    </div>
  );
}
