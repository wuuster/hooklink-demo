# useScroll

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useScroll/)

Showing a "back to top" button, a progress bar or a sticky header that reacts to scrolling.

Since 0.1.0

The scroll position of the page, or of an element. Updates at most every 100 ms; change that with the second argument.

## API

```ts
function useScroll(target?: Element | null, throttleMs?: number): ScrollPosition;
```

```ts
interface ScrollPosition {
    x: number;
    y: number;
}
```

## Example

```tsx
import { useElement, useScroll } from '@koiwu/react-hooklink';

export default function ScrollDemo() {
  const page = useScroll();
  const [panel, panelRef] = useElement<HTMLDivElement>();
  const inside = useScroll(panel);

  return (
    <>
      <p>
        Page: {Math.round(page.y)}px. Box: {Math.round(inside.y)}px.
      </p>
      <div ref={panelRef} className="pad scroller" role="region" aria-label="Scrolling box" tabIndex={0}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i}>Row {i + 1}</div>
        ))}
      </div>
    </>
  );
}
```

- It updates at most every 100 ms by default; change that with the second argument.

- [useThrottle](https://wuuster.github.io/hooklink-demo/useThrottle/)
- [useIntersectionObserver](https://wuuster.github.io/hooklink-demo/useIntersectionObserver/)
