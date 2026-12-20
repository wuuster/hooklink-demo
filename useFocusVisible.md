# useFocusVisible

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useFocusVisible/)

Showing a hint or drawing your own ring only when the browser would show a focus indicator.

Since 1.1.0

Whether the browser would show a focus indicator on an element right now, for what CSS `:focus-visible` cannot do, such as showing a hint or drawing your own ring. Put the returned `ref` on the element. It reads the browser's own answer when the element gains focus and when a key is pressed, so a click on a button gives `false`, a text field `true`, and a key press while the button has focus `true`. If the browser cannot evaluate `:focus-visible`, it returns `true`. Only the element itself counts, not what is inside it.

## API

```ts
function useFocusVisible<T extends HTMLElement = HTMLElement>(): {
    ref: (node: T | null) => void;
    focusVisible: boolean;
};
```

## Example

```tsx
import { useFocusVisible } from '@koiwu/react-hooklink';

export default function FocusVisibleDemo() {
  const { ref: buttonRef, focusVisible: buttonRing } = useFocusVisible<HTMLButtonElement>();
  const { ref: fieldRef, focusVisible: fieldRing } = useFocusVisible<HTMLInputElement>();

  return (
    <>
      <button ref={buttonRef}>{buttonRing ? 'Save (press Enter)' : 'Save'}</button>
      <input ref={fieldRef} aria-label="Name" placeholder="Name" />
      <p>
        Button ring: {buttonRing ? 'shown' : 'hidden'}. Field ring: {fieldRing ? 'shown' : 'hidden'}.
      </p>
    </>
  );
}
```

- It reads the browser's own answer, so a click on a button gives `false` and a text field gives `true`.
- When the browser cannot tell, it answers `true`: in doubt, show the ring.

- [useRovingTabIndex](https://wuuster.github.io/hooklink-demo/useRovingTabIndex/)
- [useRestoreFocus](https://wuuster.github.io/hooklink-demo/useRestoreFocus/)
