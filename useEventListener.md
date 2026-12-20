# useEventListener

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useEventListener/)

Listening to `window`, `document` or an element without writing the add and remove yourself.

Since 0.1.0

Adds an event listener and removes it for you. Leave the target out to listen on `window`, or pass an element from `useElement`. A `null` target means "not there yet". A fourth argument takes the usual `addEventListener` options, `signal` included.

## API

```ts
function useEventListener<K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void, target?: Window | null, options?: AddEventListenerOptions): void;
function useEventListener<K extends keyof DocumentEventMap>(type: K, handler: (event: DocumentEventMap[K]) => void, target: Document | null, options?: AddEventListenerOptions): void;
function useEventListener<K extends keyof HTMLElementEventMap>(type: K, handler: (event: HTMLElementEventMap[K]) => void, target: HTMLElement | null, options?: AddEventListenerOptions): void;
function useEventListener(type: string, handler: (event: Event) => void, target: EventTarget | null | undefined, options?: AddEventListenerOptions): void;
```

## Example

```tsx
import { useEffect, useState } from 'react';
import { useElement, useEventListener } from '@koiwu/react-hooklink';

export default function EventListenerDemo() {
  const [width, setWidth] = useState<number>();
  useEffect(() => setWidth(window.innerWidth), []);
  useEventListener('resize', () => setWidth(window.innerWidth));

  const [pad, padRef] = useElement<HTMLDivElement>();
  const [point, setPoint] = useState('Move over the box.');
  useEventListener(
    'pointermove',
    (e) => setPoint(`${Math.round(e.offsetX)}, ${Math.round(e.offsetY)}`),
    pad,
  );

  return (
    <>
      <p>Window width: {width ?? '…'}px</p>
      <div ref={padRef} className="pad">
        {point}
      </div>
    </>
  );
}
```

- Leave the target out to listen on `window`.
- The `signal` option of `addEventListener` is supported.

- [useKeyStroke](https://wuuster.github.io/hooklink-demo/useKeyStroke/)
- [useElement](https://wuuster.github.io/hooklink-demo/useElement/)
