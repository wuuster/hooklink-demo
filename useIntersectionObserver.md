# useIntersectionObserver

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useIntersectionObserver/)

Lazy loading, "load more" at the end of a list, or knowing which section is on screen.

Since 1.0.0

Whether an element is in view. Returns `ref`, `isIntersecting` and the latest `entry`. Options are `root`, `rootMargin` and `threshold`.

## API

```ts
function useIntersectionObserver<T extends Element = HTMLElement>(options?: IntersectionOptions): {
    ref: (node: T | null) => void;
    isIntersecting: boolean;
    entry: IntersectionObserverEntry | undefined;
};
```

```ts
interface IntersectionOptions {
    /** The scrolling box to measure against. The screen by default. */
    root?: Element | Document | null;
    rootMargin?: string;
    threshold?: number | number[];
}
```

## Example

```tsx
import { useElement, useIntersectionObserver } from '@koiwu/react-hooklink';

export default function IntersectionObserverDemo() {
  const [box, boxRef] = useElement<HTMLDivElement>();
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ root: box, threshold: 0.6 });

  return (
    <>
      <p>Marked row: {isIntersecting ? 'in view' : 'out of view'}</p>
      <div ref={boxRef} className="pad scroller" role="region" aria-label="Rows to scroll" tabIndex={0}>
        {Array.from({ length: 16 }, (_, i) =>
          i === 11 ? (
            <div key={i} ref={ref} className="marked">The marked row</div>
          ) : (
            <div key={i}>Row {i + 1}</div>
          ),
        )}
      </div>
    </>
  );
}
```

- Set `rootMargin` to start a moment before the element is really visible.

- [useScroll](https://wuuster.github.io/hooklink-demo/useScroll/)
- [useElement](https://wuuster.github.io/hooklink-demo/useElement/)
