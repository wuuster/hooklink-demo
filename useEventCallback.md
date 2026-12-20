# useEventCallback

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useEventCallback/)

A handler you pass to an effect or a child that must keep its identity yet read the latest props and state.

Since 0.1.0

A function that keeps the same identity but always sees the latest values. Call it from event handlers and effects, not during render.

## API

```ts
function useEventCallback<Args extends unknown[], Result>(callback: (...args: Args) => Result): (...args: Args) => Result;
```

## Example

```tsx
import { memo, useEffect, useRef, useState } from 'react';
import { useEventCallback } from '@koiwu/react-hooklink';

const SendButton = memo(function SendButton({ onSend }: { onSend: () => void }) {
  // Counts the different `onSend` functions received. It should stay at 1.
  const seen = useRef(new Set<() => void>());
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    seen.current.add(onSend);
    if (label.current) label.current.textContent = String(seen.current.size);
  }, [onSend]);

  return (
    <>
      <button onClick={onSend}>Send</button>
      <p>
        Different functions this button has received: <span ref={label} />
      </p>
    </>
  );
});

export default function EventCallbackDemo() {
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  const send = useEventCallback(() => setSent(text));

  return (
    <>
      <input
        aria-label="message"
        placeholder="Message"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <SendButton onSend={send} />
      <p>Last sent: {sent || '(nothing)'}</p>
    </>
  );
}
```

- Call it from event handlers and effects, not during render.

- [useStateRef](https://wuuster.github.io/hooklink-demo/useStateRef/)
- [useEventListener](https://wuuster.github.io/hooklink-demo/useEventListener/)
