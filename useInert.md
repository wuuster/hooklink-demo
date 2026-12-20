# useInert

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useInert/)

Making the page behind a modal unreachable by pointer, keyboard and screen reader.

Since 1.1.0

Makes everything outside an element unreachable by pointer, keyboard and screen reader while `active` is `true`, using the browser's `inert` attribute. Put the returned ref on the modal. Only the content beside it is touched, never what it sits inside.

Elements added behind the modal while it is open are made inert too. A pop-up that the modal opens into another part of the page, such as a menu, needs `data-hooklink-keep` or the `keep` option (a CSS selector) to stay usable; `observe: false` turns the watching off. Live regions made by `useAnnouncer` are always left alone. In a browser without `inert` this does nothing, so pair it with `useFocusTrap`.

## API

```ts
function useInert<T extends HTMLElement = HTMLElement>(active?: boolean, { keep, observe }?: InertOptions): (node: T | null) => void;
```

```ts
interface InertOptions {
    /**
     * A CSS selector for elements to leave alone, such as a pop-up rendered into
     * `body` from inside the modal. Anything marked `data-hooklink-keep`, and the
     * live regions made by `useAnnouncer`, are always left alone.
     */
    keep?: string;
    /**
     * Also make elements that are added behind the container later inert. On by
     * default. Turn it off only if you cannot mark the pop-ups your modal opens.
     */
    observe?: boolean;
}
```

## Example

```tsx
import { useId } from 'react';
import { useBoolean, useInert, useKeyStroke, useRestoreFocus } from '@koiwu/react-hooklink';

export default function InertDemo() {
  const open = useBoolean();
  const title = useId();
  const ref = useInert<HTMLDivElement>(open.value);
  useRestoreFocus(open.value);
  useKeyStroke('esc', open.setFalse);

  return (
    <>
      <button onClick={open.setTrue}>Open the panel</button>
      {open.value && (
        <div ref={ref} className="backdrop">
          <div role="dialog" aria-modal="true" aria-labelledby={title} className="modal">
            <h2 id={title}>Notifications</h2>
            <p>You have no new notifications.</p>
            <div className="row">
              <button autoFocus onClick={open.setFalse}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

- Only the content beside the modal is touched, never what it sits inside.
- A pop-up that the modal opens elsewhere on the page needs `data-hooklink-keep`, or the `keep` option.
- It uses the browser's `inert` attribute; in a browser without it, pair it with `useFocusTrap`.

- [useFocusTrap](https://wuuster.github.io/hooklink-demo/useFocusTrap/)
- [useRestoreFocus](https://wuuster.github.io/hooklink-demo/useRestoreFocus/)
- [useAnnouncer](https://wuuster.github.io/hooklink-demo/useAnnouncer/)
