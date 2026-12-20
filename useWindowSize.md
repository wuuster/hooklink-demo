# useWindowSize

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useWindowSize/)

Choosing between layouts in code, or sizing something to the whole window.

Since 1.0.0

The size of the window. Returns `width` and `height`.

## API

```ts
function useWindowSize(): Size;
```

```ts
interface Size {
    width: number;
    height: number;
}
```

## Example

```tsx
import { useWindowSize } from '@koiwu/react-hooklink';

export default function WindowSizeDemo() {
  const { width, height } = useWindowSize();

  return (
    <>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </>
  );
}
```

- Prefer CSS media queries for layout; use this when the size itself changes what you render.

- [useElementSize](https://wuuster.github.io/hooklink-demo/useElementSize/)
- [useMediaQuery](https://wuuster.github.io/hooklink-demo/useMediaQuery/)
