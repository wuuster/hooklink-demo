# useDerivedState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDerivedState/)

A component that needs only part of a global value, such as a count of the items in a cart, and should render only when that part changes.

Since 0.1.0

Reads something computed from a `useGlobalState` value and re-renders only when that result changes. Returns `[result, setValue]`, where `setValue` replaces the whole value. If the selector builds a new object or array, pass a fourth argument that says when two results are equal.

## API

```ts
function useDerivedState<E, R>(key: string, initialValue: [], selector: (value: E[]) => R, isEqual?: (previous: R, next: R) => boolean): readonly [R, (action: SetStateAction<E[]>) => void];
function useDerivedState<T, R>(key: string, initialValue: T | (() => T), selector: (value: T) => R, isEqual?: (previous: R, next: R) => boolean): readonly [R, (action: SetStateAction<T>) => void];
```

## Example

```tsx
import { useEffect, useRef } from 'react';
import { useDerivedState, useGlobalState } from '@koiwu/react-hooklink';

function useRenderStamp() {
  const ref = useRef<HTMLElement>(null);
  const renders = useRef(0);
  useEffect(() => {
    renders.current++;
    if (ref.current) ref.current.textContent = `Renders: ${renders.current}`;
  });
  return ref;
}

function AddFruit() {
  // Selects nothing, so changing the basket never renders this button again.
  const [, setBasket] = useDerivedState('basket', [], (_items: string[]) => null);
  const stamp = useRenderStamp();

  return (
    <div className="row">
      <button onClick={() => setBasket((items) => [...items, 'fig'])}>Add a fig</button>
      <button onClick={() => setBasket([])}>Empty</button> <small ref={stamp} />
    </div>
  );
}

function BasketLight() {
  // Renders only when the basket turns empty or stops being empty.
  const [hasItems] = useDerivedState('basket', [], (items: string[]) => items.length > 0);
  const stamp = useRenderStamp();

  return (
    <p>
      Basket: {hasItems ? 'has items' : 'empty'} <small ref={stamp} />
    </p>
  );
}

function BasketCount() {
  const [items] = useGlobalState<string[]>('basket', []);
  const stamp = useRenderStamp();

  return (
    <p>
      Items: {items.length} <small ref={stamp} />
    </p>
  );
}

export default function DerivedStateDemo() {
  return (
    <>
      <AddFruit />
      <BasketLight />
      <BasketCount />
    </>
  );
}
```

- If the selector builds a new object or array, pass the fourth argument that says when two results are equal.

- [useGlobalState](https://wuuster.github.io/hooklink-demo/useGlobalState/)
- [createSelectableContext](https://wuuster.github.io/hooklink-demo/createSelectableContext/)
