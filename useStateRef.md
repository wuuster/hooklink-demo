# useStateRef

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useStateRef/)

A handler or timer that must read the value you just set, before React has rendered again.

Since 0.1.0

Like `useState`, plus a read-only ref that has the new value as soon as you set it. Returns `[state, setState, ref]`.

## API

```ts
function useStateRef<T>(initialValue: T | (() => T), options?: HookOptions): StateRef<T>;
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

type StateRef<T> = readonly [T, (action: SetStateAction<T>) => void, {
    readonly current: T;
}];
```

## Example

```tsx
import { useState } from 'react';
import { useStateRef } from '@koiwu/react-hooklink';

export default function StateRefDemo() {
  const [count, setCount, countRef] = useStateRef(0);
  const [log, setLog] = useState('Not clicked yet.');

  return (
    <>
      <button
        onClick={() => {
          setCount(countRef.current + 1);
          // The ref is already new. `count` still holds the value from this render.
          setLog(`Ref is ${countRef.current}, this render still says ${count}.`);
        }}
      >
        Count: {count}
      </button>
      <p>{log}</p>
    </>
  );
}
```

- `ref.current` is read-only: set the value through `setState`.
- Reading the ref during render is not what it is for; read the state there.

- [useEventCallback](https://wuuster.github.io/hooklink-demo/useEventCallback/)
- [usePrevious](https://wuuster.github.io/hooklink-demo/usePrevious/)
