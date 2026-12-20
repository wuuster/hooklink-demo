# useScrollLock

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useScrollLock/)

Stopping the page scrolling behind a modal or a full-screen menu.

Since 1.1.0

Stops the page scrolling while `locked` is `true` (the default), and keeps it from jumping sideways when the scrollbar goes. Scrolling inside the modal still works. Locks can overlap, and the page unlocks when the last one lets go. It does not support vertical writing modes, and has not been checked on iOS Safari, which handles page scrolling differently.

## API

```ts
function useScrollLock(locked?: boolean): void;
```

## Example

```tsx
import { useBoolean, useScrollLock } from '@koiwu/react-hooklink';

export default function ScrollLockDemo() {
  const locked = useBoolean();
  useScrollLock(locked.value);

  return (
    <>
      <button aria-pressed={locked.value} onClick={locked.toggle}>
        Lock page scrolling
      </button>
      <p>Page scrolling is {locked.value ? 'locked' : 'free'}.</p>
      <div className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </>
  );
}
```

- Locks can overlap, and the page unlocks when the last one lets go.
- It has not been checked on iOS Safari, which handles page scrolling differently, and it does not support vertical writing modes.

- [useFocusTrap](https://wuuster.github.io/hooklink-demo/useFocusTrap/)
- [useInert](https://wuuster.github.io/hooklink-demo/useInert/)
- [useRestoreFocus](https://wuuster.github.io/hooklink-demo/useRestoreFocus/)
