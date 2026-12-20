# useReducedMotion

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useReducedMotion/)

Turning off or shortening animation for people who asked their system for less motion.

Since 1.1.0

`true` when the user has asked their system for less motion (`prefers-reduced-motion: reduce`). On the server it returns its argument, which is `true` by default: the page starts calm, and a visitor with no preference sees motion begin once it loads.

## API

```ts
function useReducedMotion(serverValue?: boolean): boolean;
```

## Example

```tsx
import { useElement, useReducedMotion } from '@koiwu/react-hooklink';

export default function ReducedMotionDemo() {
  const reduced = useReducedMotion();
  const [box, boxRef] = useElement<HTMLDivElement>();

  const scrollTo = (top: number) => box?.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });

  return (
    <>
      <p>
        Reduced motion: <b>{reduced ? 'on, so it jumps' : 'off, so it glides'}</b>
      </p>
      <button onClick={() => scrollTo(box?.scrollHeight ?? 0)}>Go to the end</button>
      <button onClick={() => scrollTo(0)}>Back to the start</button>
      <div ref={boxRef} className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </>
  );
}
```

- It is `true` on the server, so a page starts calm and a visitor with no preference sees motion begin once it loads.
- CSS can do the same with `@media (prefers-reduced-motion)`; use the hook when JavaScript runs the motion.

- [useMediaQuery](https://wuuster.github.io/hooklink-demo/useMediaQuery/)
- [useScrollLock](https://wuuster.github.io/hooklink-demo/useScrollLock/)
