# useClickOutside

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useClickOutside/)

Closing a menu, popover or dropdown when the user presses elsewhere.

Since 0.1.0

Calls a function when the user presses outside an element. Put the returned ref on that element, and include the button that opens a menu inside it. Content rendered through a portal counts as outside.

## API

```ts
function useClickOutside<T extends Element = HTMLElement>(handler: (event: PointerEvent) => void): (node: T | null) => void;
```

## Example

```tsx
import { useBoolean, useClickOutside } from '@koiwu/react-hooklink';

export default function ClickOutsideDemo() {
  const menu = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(menu.setFalse);

  return (
    <>
      <div ref={ref} className="menu">
        <button onClick={menu.toggle}>Menu</button>
        {menu.value && (
          <ul>
            <li>Profile</li>
            <li>Settings</li>
          </ul>
        )}
      </div>
    </>
  );
}
```

- Include the button that opens it inside the same element, or the opening press closes it again.
- Content rendered through a portal counts as outside.

- [useKeyStroke](https://wuuster.github.io/hooklink-demo/useKeyStroke/)
- [useFocusTrap](https://wuuster.github.io/hooklink-demo/useFocusTrap/)
