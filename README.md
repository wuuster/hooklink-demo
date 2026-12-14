# hooklink-demo

A small React app that tries out [`@koiwu/react-hooklink`](https://www.npmjs.com/package/@koiwu/react-hooklink): one working example for every hook and helper.

**Live demo:** https://wuuster.github.io/hooklink-demo/

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open the address it prints.

## Code samples

Each card has a **Show code** toggle. The sample is read from the demo's own source in `src/demos/`, between `// #region` and `// #endregion` comments, so it matches what is running. The imports are added for you by `src/buildSamples.ts`.

## Which copy of the library it uses

The one published on npm. To move to a newer release:

```bash
npm install @koiwu/react-hooklink@latest
```

## Other commands

- `npm run typecheck`: check types
- `npm run build`: typecheck and build into `dist/`
- `npm run preview`: serve the built app
- `npm run deploy`: build and publish the live demo
