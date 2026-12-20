# Getting started

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/getting-started/)

Start with one toggle in a React 18 or 19 app. Try the example here before adding it to your project.

## 1. Install the core package

```sh
npm install @koiwu/react-hooklink@1.2.0
```

## 2. Add a toggle

Save this as `Details.tsx` and render `<Details />` in your app. In a React Server Components project, add `"use client"` above the imports.

### Details

```tsx
import { useBoolean } from '@koiwu/react-hooklink';

export default function Details() {
  const { value: open, toggle } = useBoolean();
  return (
    <>
      <button aria-expanded={open} onClick={toggle}>
        {open ? 'Hide details' : 'Show details'}
      </button>
      {open && <p>Built with Hooklink 1.2</p>}
    </>
  );
}
```

## 3. Choose the next step

Use Core for your own markup. Add UI to use ready-made controls. Add Data to query files locally, with or without UI.

- [Recipes](https://wuuster.github.io/hooklink-demo/recipes/)
- [Choosing a hook](https://wuuster.github.io/hooklink-demo/compare/)
- [Form components](https://wuuster.github.io/hooklink-demo/components/)
- [Data table](https://wuuster.github.io/hooklink-demo/data-table/)
- [Charts](https://wuuster.github.io/hooklink-demo/charts/)
- [Data engine](https://wuuster.github.io/hooklink-demo/data-engine/)
