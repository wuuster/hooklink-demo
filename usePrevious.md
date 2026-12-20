# usePrevious

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/usePrevious/)

Comparing a value with the one before it: a number that went up or down, a tab that changed.

Since 0.1.0

The value from before the latest change, or `undefined` before any change. Pass a primitive or memoized value.

## API

```ts
function usePrevious<T>(value: T): T | undefined;
```

## Example

```tsx
import { useState } from 'react';
import { usePrevious } from '@koiwu/react-hooklink';

export default function PreviousDemo() {
  const [count, setCount] = useState(0);
  const before = usePrevious(count);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount(count + 10)}>Add ten</button>
      <p>Now: {count}. Before: {before ?? 'nothing yet'}.</p>
    </>
  );
}
```

- It is `undefined` until the value has changed once.
- Pass a primitive or a memoized value, or every render looks like a change.

- [useStateRef](https://wuuster.github.io/hooklink-demo/useStateRef/)
- [useDirtyState](https://wuuster.github.io/hooklink-demo/useDirtyState/)
