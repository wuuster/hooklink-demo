# useAsync

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useAsync/)

Loading data when a component appears or an input changes, with loading and error states.

Since 0.1.0

Runs an async task on mount and again when the dependencies change. An outdated run is aborted through its `signal` and its result ignored. Returns `data`, `error`, `loading` and `reload`.

`data` is cleared when the dependencies change and kept during `reload`. Dependencies must be primitives or memoized values.

To have the hooks lint rule check the dependencies of `useAsync`, add it to your ESLint config:

## API

```ts
function useAsync<T>(task: (signal: AbortSignal) => Promise<T>, deps?: DependencyList, options?: HookOptions): AsyncState<T>;
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

interface AsyncState<T> {
    data: T | undefined;
    error: unknown;
    loading: boolean;
    /** Runs the task again, keeping the current data until it finishes. */
    reload: () => void;
}
```

## Example

```tsx
import { useState } from 'react';
import { useAsync } from '@koiwu/react-hooklink';

/** Stands in for a server, so the demo needs no network. */
function fakeRequest<T>(value: T, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(value), 700);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

const users: Record<string, string> = { '1': 'Ada', '2': 'Grace' };

export default function AsyncDemo() {
  const [id, setId] = useState('1');
  const { data, error, loading, reload } = useAsync(
    async (signal) => {
      const name = await fakeRequest(users[id], signal);
      if (!name) throw new Error(`No user ${id}`);
      return name;
    },
    [id],
  );

  return (
    <>
      <select
        aria-label="user"
        value={id}
        onChange={(e) => setId(e.target.value)}
      >
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>
      <button onClick={reload}>Reload</button>
      {loading ? (
        <p>Loading…</p>
      ) : error ? (
        <p className="error">Error: {(error as Error).message}</p>
      ) : (
        <p>Name: {data}</p>
      )}
    </>
  );
}
```

- An outdated run is aborted through its `signal` and its result ignored.
- Dependencies must be primitives or memoized values.
- `data` is cleared when the dependencies change and kept during `reload`.

- [useAsyncReducer](https://wuuster.github.io/hooklink-demo/useAsyncReducer/)
- [useDebounce](https://wuuster.github.io/hooklink-demo/useDebounce/)
- [useValidation](https://wuuster.github.io/hooklink-demo/useValidation/)
