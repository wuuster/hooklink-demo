# useInterval

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useInterval/)

Doing something again and again, such as a clock or polling.

Since 0.1.0

Runs a function repeatedly. Pass `null` to pause.

## API

```ts
function useInterval(callback: () => void, delay: number | null): void;
```

## Example

```tsx
import { useState } from 'react';
import { useBoolean, useInterval } from '@koiwu/react-hooklink';

export default function IntervalDemo() {
  const [seconds, setSeconds] = useState(0);
  const running = useBoolean(true);
  useInterval(() => setSeconds((s) => s + 1), running.value ? 1000 : null);

  return (
    <>
      <button onClick={running.toggle}>{running.value ? 'Pause' : 'Resume'}</button>
      <button onClick={() => setSeconds(0)}>Reset</button>
      <p>{seconds} seconds</p>
    </>
  );
}
```

- Pass `null` as the delay to pause.
- Pause it while the tab is hidden with `usePageVisibility` if the work is not needed there.

- [useTimeout](https://wuuster.github.io/hooklink-demo/useTimeout/)
- [usePageVisibility](https://wuuster.github.io/hooklink-demo/usePageVisibility/)
