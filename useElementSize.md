# useElementSize

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useElementSize/)

A chart or canvas that must fit the box it sits in.

Since 1.0.0

The size of an element, border included. Returns `ref`, `width` and `height`.

## API

```ts
function useElementSize<T extends Element = HTMLElement>(): Size & {
    ref: (node: T | null) => void;
};
```

```ts
interface Size {
    width: number;
    height: number;
}
```

## Example

```tsx
import { useElementSize } from '@koiwu/react-hooklink';

export default function ElementSizeDemo() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  return (
    <>
      <div ref={ref} className="pad resizable">
        {Math.round(width)} × {Math.round(height)}
      </div>
    </>
  );
}
```

- The size includes the border.
- Put the returned `ref` on the element you want to measure.

- [useWindowSize](https://wuuster.github.io/hooklink-demo/useWindowSize/)
- [useElement](https://wuuster.github.io/hooklink-demo/useElement/)
