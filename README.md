# Hooklink docs

The documentation site for [@koiwu/react-hooklink](https://github.com/wuuster/koiwu/tree/master/react-hooklink): a page for every hook, with a live example, its code and an API reference.

**Live:** https://wuuster.github.io/hooklink-demo/

## Run it

Use Node 22.13+ with npm.

    npm ci
    npm run dev

`npm run build` builds the site and checks it. `npm run preview` serves the result at the address it will have online. `npm run deploy` publishes it. `npm run standalone` makes a single file, `Hooklink.html`, that opens without a server.

## Where things come from

- **Examples:** `src/demos/`. The Code tab shows the `// #region` block that is running.
- **Descriptions, signatures and types:** read from the installed package's README and type file.
- **Parameters and return values:** `src/reference.ts`.
- **Page list:** `src/catalog.ts`.
- **Group notes:** a group's intro and closing note are read from the README too. The Accessibility pages show its "use a native `<dialog>` first" advice and its WCAG caveat, so they say what the package says.
- **Mascot:** `src/assets/linkling.webp` is shown on the home page beside the code sample, and `src/assets/linkling-sleeping.webp` lies along the bottom edge of the page in its About footer (the footer cancels `main`'s bottom padding, `--end`, so the picture is flush with the browser's bottom edge). It is decoration (empty `alt`). The picture was cut out against a light background, so its edge was cleaned (alpha 200 to 245 stretched to 0 to 255), cropped and shrunk to 440 px wide.

The type check fails if the library exports a hook that has no page or no reference.

## Accessibility checks

The demos are meant to meet WCAG 2.2 AA, and axe-core finds only some problems, so they are also tried with a keyboard (and VoiceOver). Before a release, scan every page in the sitemap, in its demo and Code views, at a desktop and a phone width, with the WCAG 2 A, AA, 2.1 and 2.2 AA rules. `@axe-core/playwright` is not a dependency of this site: the scan can use the copy installed for `react-hooklink`'s own browser tests.

The accessibility demos each need a keyboard run as well: open and close the dialogs, Tab through them, press Escape, and check where focus goes.

## Search and sharing

Every hook has its own address (`/useDebounce/`), and `npm run build` draws each page to HTML, so search engines and link previews read the real content without running any script. The browser then takes over the page without redrawing it.

- **Titles and descriptions:** `src/seo.ts`. Every hook needs a `does` and a `description`, or the type check fails. The build fails if a title is over 70 characters, a description is outside 100–160, or two pages share either.
- **Address of the site:** `site.json`. Change it when the site moves to its own domain; the build, the sitemap, canonical links and share tags follow.
- **Share image:** `public/og.png`, drawn from `scripts/og-image.html` at 1200 × 630. Open that file in a browser at that size and save a screenshot.
- **Sitemap and robots.txt:** written into the build. Search engines only read `robots.txt` at the root of a domain, so submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- **Old links:** `/#useDebounce` still works and moves to `/useDebounce/`.
- **Credit and contact:** the About section on the home page names the developer and shows an email link. The address is put together in the browser, so it is in none of the generated pages (the build checks this). Without JavaScript the link goes to koiwu.com. The pages' search data names the developer and title, and the address is not in it.

## Analytics

Google Analytics 4 is loaded by `src/analytics.ts`, only on the published address, so local runs and previews are not counted. It is skipped for browsers that send Do Not Track or Global Privacy Control, and Google signals and ad personalisation are off. Clear `MEASUREMENT_ID` to switch it off. Moving between hooks is counted through "Page changes based on browser history events" under Enhanced measurement, which is on by default.
