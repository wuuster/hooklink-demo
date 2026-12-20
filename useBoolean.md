# useBoolean

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useBoolean/)

Open and closed, on and off, shown and hidden: any two-state value, such as a menu, a dialog or a checkbox.

Since 0.1.0

A true/false value. Returns `value`, `setValue`, `setTrue`, `setFalse` and `toggle`.

## API

```ts
function useBoolean(initialValue?: boolean | (() => boolean), options?: HookOptions): {
    value: boolean;
    setValue: Dispatch<SetStateAction<boolean>>;
    setTrue: () => void;
    setFalse: () => void;
    toggle: () => void;
};
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}
```

## Example

```tsx
import { useBoolean } from '@koiwu/react-hooklink';

export default function BooleanDemo() {
  const active = useBoolean(true);

  return (
    <>
      <button className="switch" role="switch" aria-label="Toggle value"
        aria-checked={active.value} onClick={active.toggle}>
        <span>{active.value ? 'ON' : 'OFF'}</span>
      </button>
      <output>value <span>=</span> <b>{String(active.value)}</b></output>
    </>
  );
}
```

- The start can be `true`, `false` or a function that returns one.
- For more than two states, `useStateMachine` keeps impossible moves out.

- [useResettableState](https://wuuster.github.io/hooklink-demo/useResettableState/)
- [useStateMachine](https://wuuster.github.io/hooklink-demo/useStateMachine/)
