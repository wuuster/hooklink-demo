# useFocusTrap

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useFocusTrap/)

A custom modal or drawer where Tab must not leave. Prefer a native `<dialog>` when you can: it does this for you.

Since 1.1.0

Keeps Tab and Shift+Tab inside an element while `active` is `true`. Put the returned ref on the container. Focus moves in when it turns on, unless it is already inside (an `autoFocus` field stays focused), and goes back when it turns off. Set `initialFocus` to `'container'` or `false` to start somewhere else, `restoreFocus: false` to leave focus where it ends up, and `returnTo` to name where it goes back to.

It copes with radio groups (only buttons with the same, non-empty `name` are a group), with the focused element being removed or disabled (focus moves to its neighbour), and with traps inside traps: only the newest one acts. Content that a modal opens into another part of the page, such as a select menu, counts as outside unless you mark it `data-hooklink-keep` or name it with `keep`. It does not enter shadow DOM or cross-origin frames, and it treats a positive `tabindex` as `0`. It does not close anything on Escape: use `useKeyStroke`.

## API

```ts
function useFocusTrap<T extends HTMLElement = HTMLElement>(active?: boolean, { initialFocus, restoreFocus, returnTo, keep }?: FocusTrapOptions): (node: T | null) => void;
```

```ts
interface FocusTrapOptions {
    /**
     * Where focus goes when the trap turns on: the first element Tab stops on
     * (the default), the container itself, or nowhere (`false`). Focus that is
     * already inside, such as an `autoFocus` element, is left where it is.
     */
    initialFocus?: 'first' | 'container' | false;
    /** Return focus to where it was when the trap turns off. On by default. */
    restoreFocus?: boolean;
    /** Return focus here instead. See `useRestoreFocus`. */
    returnTo?: HTMLElement | null;
    /**
     * A CSS selector for elements outside the container that still count as
     * inside, such as a menu rendered into `body`. Anything marked
     * `data-hooklink-keep` always does.
     */
    keep?: string;
}
```

## Example

```tsx
import { useCallback, useId } from 'react';
import { useBoolean, useFocusTrap, useInert, useKeyStroke, useScrollLock } from '@koiwu/react-hooklink';

export default function FocusTrapDemo() {
  const open = useBoolean();
  const title = useId();
  useScrollLock(open.value);
  useKeyStroke('esc', open.setFalse);
  const trap = useFocusTrap<HTMLDivElement>(open.value);
  const inert = useInert<HTMLDivElement>(open.value);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      trap(node);
      inert(node);
    },
    [trap, inert],
  );

  return (
    <>
      <button onClick={open.setTrue}>Delete file</button>
      {open.value && (
        <div ref={ref} className="backdrop">
          <div role="dialog" aria-modal="true" aria-labelledby={title} className="modal">
            <h2 id={title}>Delete this file?</h2>
            <p>This cannot be undone.</p>
            <div className="row">
              <button onClick={open.setFalse}>Cancel</button>
              <button className="danger" onClick={open.setFalse}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

- Focus moves in when it turns on, unless it is already inside, so an `autoFocus` field stays focused.
- It adds no ARIA of its own: label the dialog and set `aria-modal` yourself.
- Content portaled out of the container counts as outside.

- [useInert](https://wuuster.github.io/hooklink-demo/useInert/)
- [useRestoreFocus](https://wuuster.github.io/hooklink-demo/useRestoreFocus/)
- [useScrollLock](https://wuuster.github.io/hooklink-demo/useScrollLock/)
