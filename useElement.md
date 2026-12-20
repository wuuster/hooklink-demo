# useElement

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useElement/)

You need the DOM node itself in state, so a hook or an effect runs when it appears.

Since 0.1.0

A callback ref that keeps the DOM node in state, so your component knows when the node appears. Use it wherever another hook asks for an element.

## API

```ts
function useElement<T extends Element = HTMLElement>(): readonly [
    T | null,
    (node: T | null) => void
];
```

## Example

```tsx
import { useEffect } from 'react';
import { useBoolean, useElement } from '@koiwu/react-hooklink';

export default function ElementDemo() {
  const editing = useBoolean();
  const [input, inputRef] = useElement<HTMLInputElement>();

  useEffect(() => input?.focus(), [input]);

  return (
    <>
      {editing.value ? (
        <>
          <input aria-label="rename" ref={inputRef} />
          <button onClick={editing.setFalse}>Done</button>
        </>
      ) : (
        <button onClick={editing.setTrue}>Rename</button>
      )}
    </>
  );
}
```

- It is a callback ref: pass it as the `ref` of an element.
- A `null` node means "not there yet", and hooks that take an element wait for it.

- [useEventListener](https://wuuster.github.io/hooklink-demo/useEventListener/)
- [useElementSize](https://wuuster.github.io/hooklink-demo/useElementSize/)
- [useClickOutside](https://wuuster.github.io/hooklink-demo/useClickOutside/)
