# Hooklink docs

The documentation site for [@koiwu/react-hooklink](https://github.com/wuuster/koiwu/tree/master/react-hooklink): a page for every hook, with a live example, its code and an API reference.

**Live:** https://wuuster.github.io/hooklink-demo/

## Run it

Use Node 22.13+ with npm.

    npm ci
    npm run dev

`npm run deploy` publishes the site. To get a single file that opens without a server, run `npm run build` and then `node standalone.mjs`.

## Where things come from

- **Examples:** `src/demos/`. The Code tab shows the `// #region` block that is running.
- **Descriptions, signatures and types:** read from the installed package's README and type file.
- **Parameters and return values:** `src/reference.ts`.
- **Page list:** `src/catalog.ts`.

The type check fails if the library exports a hook that has no page or no reference.
