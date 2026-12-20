# useDebounce

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDebounce/)

Waiting for typing to stop before searching or saving.

Since 0.1.0

Returns a value once it has stopped changing for the given time. Pass a primitive or memoized value: a new object on every render never settles.

## API

```ts
function useDebounce<T>(value: T, delay: number): T;
```

## Example

```tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

export default function DebounceDemo() {
  const [text, setText] = useState('');
  const settled = useDebounce(text, 300);

  return (
    <>
      <input
        aria-label="debounce"
        placeholder="Type here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Settled value: {settled || '(empty)'}</p>
    </>
  );
}
```

- Pass a primitive or memoized value: a new object on every render never settles.
- To limit how often something changes instead of waiting for quiet, use `useThrottle`.

- [useThrottle](https://wuuster.github.io/hooklink-demo/useThrottle/)
- [useAsync](https://wuuster.github.io/hooklink-demo/useAsync/)
- [useAutoSave](https://wuuster.github.io/hooklink-demo/useAutoSave/)
