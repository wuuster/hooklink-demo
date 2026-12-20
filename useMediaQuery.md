# useMediaQuery

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useMediaQuery/)

Reading any CSS media query in JavaScript, such as a dark preference or a narrow screen.

Since 0.1.0

Whether a CSS media query matches. The optional second argument is the answer to use during server rendering.

## API

```ts
function useMediaQuery(query: string, serverValue?: boolean): boolean;
```

## Example

```tsx
import { useMediaQuery } from '@koiwu/react-hooklink';

export default function MediaQueryDemo() {
  const wide = useMediaQuery('(min-width: 768px)');
  const dark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <>
      <p>Screen: {wide ? 'wide' : 'narrow'}</p>
      <p>Theme: {dark ? 'dark' : 'light'}</p>
    </>
  );
}
```

- The second argument is the answer used during server rendering.
- For layout, plain CSS media queries are better; use this when the answer changes what you render.

- [useReducedMotion](https://wuuster.github.io/hooklink-demo/useReducedMotion/)
- [useWindowSize](https://wuuster.github.io/hooklink-demo/useWindowSize/)
