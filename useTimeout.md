# useTimeout

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useTimeout/)

Doing something once after a delay, such as hiding a message.

Since 0.1.0

Runs a function once after a delay. Pass `null` to cancel. A new function does not restart the timer.

## API

```ts
function useTimeout(callback: () => void, delay: number | null): void;
```

## Example

```tsx
import { useBoolean, useTimeout } from '@koiwu/react-hooklink';

export default function TimeoutDemo() {
  const toast = useBoolean();
  useTimeout(toast.setFalse, toast.value ? 2000 : null);

  return (
    <>
      <button onClick={toast.setTrue}>Save</button>
      <p>{toast.value ? 'Saved!' : 'Nothing to show.'}</p>
    </>
  );
}
```

- Pass `null` as the delay to cancel.
- A new function does not restart the timer; only a new delay does.

- [useInterval](https://wuuster.github.io/hooklink-demo/useInterval/)
- [useDebounce](https://wuuster.github.io/hooklink-demo/useDebounce/)
