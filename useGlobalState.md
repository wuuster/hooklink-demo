# useGlobalState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useGlobalState/)

A small value several distant components share, with no provider to set up: a theme, a signed-in name, a cart count.

Since 0.1.0

Like `useState`, shared by every component that uses the same key. The first initial value to reach the screen wins, so give each key one initial value and one type. The value lasts until the page reloads.

## API

```ts
function useGlobalState<T>(key: string, initialValue: T | (() => T)): readonly [T, (action: SetStateAction<T>) => void];
```

## Example

```tsx
import { useGlobalState } from '@koiwu/react-hooklink';

function CartButton() {
  const [, setCart] = useGlobalState('cart', 0);
  return <button onClick={() => setCart((n) => n + 1)}>Add to cart</button>;
}

function CartBadge() {
  const [cart] = useGlobalState('cart', 0);
  return <p>Items in cart: {cart}</p>;
}

export default function GlobalStateDemo() {
  return (
    <>
      <CartButton />
      <CartBadge />
    </>
  );
}
```

- The first initial value to reach the screen wins, so give each key one initial value and one type.
- It lasts until the page reloads. To keep it, use `useLocalStorage`.

- [useDerivedState](https://wuuster.github.io/hooklink-demo/useDerivedState/)
- [useLocalStorage](https://wuuster.github.io/hooklink-demo/useLocalStorage/)
- [createSelectableContext](https://wuuster.github.io/hooklink-demo/createSelectableContext/)
