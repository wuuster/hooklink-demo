# useResettableState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useResettableState/)

A value with a way back to where it started, such as a filter with a "Clear" button.

Since 0.1.0

Like `useState`, plus a way back. Returns `[value, setValue, reset]`.

## API

```ts
function useResettableState<T>(initialValue: T | (() => T), options?: HookOptions): readonly [T, (action: SetStateAction<T>) => void, () => void];
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}
```

## Example

```tsx
import { useResettableState } from '@koiwu/react-hooklink';

export default function ResettableStateDemo() {
  const [size, setSize, resetSize] = useResettableState(18);

  return (
    <>
      <button onClick={() => setSize((s) => s + 2)}>Bigger</button>
      <button onClick={() => setSize((s) => s - 2)}>Smaller</button>
      <button onClick={resetSize}>Reset</button>
      <p style={{ fontSize: size }}>Size: {size}px</p>
    </>
  );
}
```

- `reset` returns to the initial value the hook was first given.
- For a whole form, `form.reset()` clears values, messages and touched state together.

- [useObjectState](https://wuuster.github.io/hooklink-demo/useObjectState/)
- [useDirtyState](https://wuuster.github.io/hooklink-demo/useDirtyState/)
