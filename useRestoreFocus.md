# useRestoreFocus

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useRestoreFocus/)

Putting focus back on the button that opened a dialog, menu or drawer when it closes.

Since 1.1.0

Returns focus to where it was when `active` turned on, once it turns off or the component unmounts, if that element is still on the page. The element is the one the user pressed or that had focus as `active` turned on: a press counts first, because Safari does not focus a button when it is clicked, and that only works if the hook is already mounted when the press happens. Pass `returnTo` when neither is right, such as for a menu opened with a shortcut. `preventScroll` stops the browser scrolling to the element, and `keepMovedFocus` leaves focus alone when the user has already moved it somewhere visible.

## API

```ts
function useRestoreFocus(active?: boolean, options?: RestoreFocusOptions): void;
```

```ts
interface RestoreFocusOptions {
    /** Do not scroll the page when focus returns. */
    preventScroll?: boolean;
    /** Return focus here, whatever had it. For when the opener is not the focused element. */
    returnTo?: HTMLElement | null;
    /**
     * Leave focus alone if the user already moved it somewhere else that is
     * still on the page, for example by clicking another field to close a menu.
     */
    keepMovedFocus?: boolean;
}
```

## Example

```tsx
import { useState } from 'react';
import { useBoolean, useEventListener, useKeyStroke, useRestoreFocus } from '@koiwu/react-hooklink';

export default function RestoreFocusDemo() {
  const open = useBoolean();
  const [focused, setFocused] = useState('nothing yet');
  useRestoreFocus(open.value);
  useKeyStroke('esc', open.setFalse);
  useEventListener('focusin', (event) => {
    const element = event.target as HTMLElement;
    setFocused(element.getAttribute('aria-label') ?? element.textContent ?? element.tagName);
  });

  return (
    <>
      <button onClick={open.setTrue}>Rename</button>
      {open.value && (
        <div role="dialog" aria-label="Rename" className="popover">
          <input aria-label="New name" autoFocus />
          <button onClick={open.setFalse}>Done</button>
        </div>
      )}
      <p>Focus is on: {focused}</p>
    </>
  );
}
```

- A press counts first, because Safari does not focus a button when it is clicked, so the hook must already be mounted when the press happens.
- Pass `returnTo` when neither the pressed nor the focused element is the right place.

- [useFocusTrap](https://wuuster.github.io/hooklink-demo/useFocusTrap/)
- [useInert](https://wuuster.github.io/hooklink-demo/useInert/)
