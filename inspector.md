# Developer tools: the inspector

[Hooklink 1.2.0](https://wuuster.github.io/koiwu/inspector/)

Hooks that hold a value can report it. Nothing is collected until something calls `inspector.enable()`.

`inspector.entries()` lists each one’s `hook`, `label` and `value`. It only reports: values are copies, so nothing done to them reaches your app.

While it is on, those copies hold whatever your hooks do, cookies and saved data included, so call `enable()` only in development.

```tsx
import { useBoolean } from '@koiwu/react-hooklink';

export function Menu() {
  const open = useBoolean(false, { label: 'menu open' });

  return <button onClick={open.toggle}>{open.value ? 'Close' : 'Menu'}</button>;
}
```

`inspector` and `InspectEntry` may change in any release.
