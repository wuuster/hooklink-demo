# useThrottle

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useThrottle/)

A value that changes very fast, such as a scroll position or a slider, where you want updates now and then, not only at the end.

Since 1.0.0

Follows a value, but changes at most once per interval. The latest value always arrives. Pass a primitive or memoized value.

## API

```ts
function useThrottle<T>(value: T, interval: number): T;
```

## Example

```tsx
import { useState } from 'react';
import { useThrottle } from '@koiwu/react-hooklink';

export default function ThrottleDemo() {
  const [value, setValue] = useState(20);
  const slow = useThrottle(value, 500);

  return (
    <>
      <input
        type="range"
        aria-label="value"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <p>Now: {value}</p>
      <p>Throttled: {slow}</p>
    </>
  );
}
```

- The latest value always arrives, even if it falls between two intervals.

- [useDebounce](https://wuuster.github.io/hooklink-demo/useDebounce/)
- [useScroll](https://wuuster.github.io/hooklink-demo/useScroll/)
