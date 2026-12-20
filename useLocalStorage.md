# useLocalStorage

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useLocalStorage/)

A choice that should survive a reload and show up in every open tab: a theme, a sidebar width, a dismissed banner.

Since 0.1.0

Like `useState`, saved in `localStorage` as JSON and kept in step across components and tabs. Returns `[value, setValue, remove]`. The initial value is used when nothing is saved or the saved text is not valid JSON. The shape of saved data is not checked. If the browser refuses a save or a removal, the change stays in memory until something newer is saved, and is lost when the page closes. A refused removal only hides the value on this page: it is still saved in the browser and comes back after a reload, so do not take a cleared screen as proof that something was deleted.

Values come back as JSON leaves them: a `Date` returns as a string, and a `Map` or `Set` as an empty object.

## API

```ts
function useLocalStorage<T>(key: string, initialValue: T): StoredState<T>;
```

```ts
type StoredState<T> = readonly [T, (action: SetStateAction<T>) => void, () => void];
```

## Example

```tsx
import { useLocalStorage } from '@koiwu/react-hooklink';

export default function LocalStorageDemo() {
  const [visits, setVisits, forgetVisits] = useLocalStorage('hooklink-tour-visits', 0);

  return (
    <>
      <button onClick={() => setVisits((n) => n + 1)}>Saved count: {visits}</button>
      <button onClick={forgetVisits}>Forget</button>
    </>
  );
}
```

- Values are saved as JSON, and their shape is not checked when read back.
- If the browser refuses to save, the change stays in memory until the page closes.
- Never keep secrets here: any script on the page can read `localStorage`.

- [useSessionStorage](https://wuuster.github.io/hooklink-demo/useSessionStorage/)
- [usePersistedState](https://wuuster.github.io/hooklink-demo/usePersistedState/)
- [useCookie](https://wuuster.github.io/hooklink-demo/useCookie/)
