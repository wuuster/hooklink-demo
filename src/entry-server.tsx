// Used only when the site is built: draws a page to HTML so it can be read without running any script.
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { names } from './catalog';
import { escapeHtml, headTags, metaFor, SITE_URL, type Route } from './seo';

/** Every page of the site, the home page first and the page for wrong addresses last. */
export const routes: Route[] = ['', ...names, '404'];
export const site = SITE_URL;

export function render(route: Route) {
  const { title, description } = metaFor(route);
  return {
    title: escapeHtml(title),
    description,
    head: headTags(route),
    body: renderToString(<App route={route} />),
  };
}
