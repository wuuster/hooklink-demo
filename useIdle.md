# useIdle

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useIdle/)

Signing someone out after inactivity, or pausing a slideshow.

Since 1.0.0

`true` once the user has done nothing for the given time (one minute by default).

## API

```ts
function useIdle(timeout?: number): boolean;
```

## Example

```tsx
import { useIdle } from '@koiwu/react-hooklink';

export default function IdleDemo() {
  const idle = useIdle(3000);

  return (
    <>
      <p>{idle ? 'You are idle.' : 'You are active.'}</p>
    </>
  );
}
```

- The default is one minute; pass another time to change it.

- [usePageVisibility](https://wuuster.github.io/hooklink-demo/usePageVisibility/)
- [useTimeout](https://wuuster.github.io/hooklink-demo/useTimeout/)
