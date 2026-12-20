# usePersistedState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/usePersistedState/)

Saved state in a place of your choice, such as a test double, an in-memory store or a storage you wrap.

Since 1.0.0

Like `useLocalStorage`, with a storage of your choice: anything with `getItem`, `setItem` and `removeItem` that works without waiting. Declare it outside the component, or keep it in `useMemo` if it depends on props. A new key or a new storage starts from the initial value passed with it. `window.localStorage` and `window.sessionStorage` passed in are treated as the very ones `useLocalStorage` and `useSessionStorage` use. Keep the provider, and an initial value that is an object, outside the component: written inline, each render makes a new one, so until something is saved the value is a new object on every render.

## API

```ts
function usePersistedState<T>(key: string, initialValue: T, options?: PersistedStateOptions): StoredState<T>;
```

```ts
interface PersistedStateOptions {
    /**
     * Where to keep the value. Defaults to `localStorage`. Declare your own
     * provider outside the component, so it stays the same object.
     */
    storage?: StorageProvider;
}

/** Anywhere text can be kept by key. `localStorage` and `sessionStorage` fit. */
interface StorageProvider {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}

type StoredState<T> = readonly [T, (action: SetStateAction<T>) => void, () => void];
```

## Example

```tsx
import { usePersistedState, type StorageProvider } from '@koiwu/react-hooklink';

/** Any object with these three methods works. This one lives in memory. */
const memory = new Map<string, string>();
const memoryStorage: StorageProvider = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key),
};

export default function PersistedStateDemo() {
  const [draft, setDraft, discard] = usePersistedState('draft', '', { storage: memoryStorage });

  return (
    <>
      <input
        aria-label="draft"
        placeholder="Write a draft"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button onClick={discard}>Discard</button>
      <p>Saved: {draft || '(nothing)'}</p>
    </>
  );
}
```

- The storage needs `getItem`, `setItem` and `removeItem`, and must work without waiting.
- Declare the storage outside the component, or memoize it.

- [useLocalStorage](https://wuuster.github.io/hooklink-demo/useLocalStorage/)
- [useSessionStorage](https://wuuster.github.io/hooklink-demo/useSessionStorage/)
