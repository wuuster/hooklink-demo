# usePageVisibility

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/usePageVisibility/)

Pausing animation, polling or video while the tab is hidden.

Since 1.0.0

`false` while the tab is hidden, for example to pause work.

## API

```ts
function usePageVisibility(serverValue?: boolean): boolean;
```

## Example

```tsx
import { useState } from 'react';
import { useInterval, usePageVisibility } from '@koiwu/react-hooklink';

export default function PageVisibilityDemo() {
  const visible = usePageVisibility();
  const [seconds, setSeconds] = useState(0);
  useInterval(() => setSeconds((s) => s + 1), visible ? 1000 : null);

  return (
    <>
      <p>Seconds watched: {seconds}</p>
    </>
  );
}
```

- It is `false` while the tab is hidden, for example to pause work.

- [useInterval](https://wuuster.github.io/hooklink-demo/useInterval/)
- [useIdle](https://wuuster.github.io/hooklink-demo/useIdle/)
