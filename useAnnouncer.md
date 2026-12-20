# useAnnouncer

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useAnnouncer/)

Telling screen reader users about a change that moves no focus: "3 results", "Saved", "Item removed".

Since 1.1.0

Tells screen readers that something changed, such as "3 results" or "Saved", without moving focus. It returns a function that takes the message and, if it cannot wait, `'assertive'`. Messages that arrive close together are all added to the page, in order, and one sent twice is added twice, so a screen reader is offered each of them. What it speaks, and how, is up to the screen reader and its settings. Call it from an event handler or an ordinary effect. A message sent from a `useLayoutEffect` in a component below the hook is lost when React's `<Activity>` shows hidden content again, because that effect runs before the hook's own.

The hidden regions it speaks through are added to the page when the component mounts, so they exist before the first message. Inside a modal, the rest of the page is out of reach of a screen reader: pass the element as `container` (for a native `<dialog>`, the dialog itself), and give that element child elements, not only text. It does nothing on the server.

## API

```ts
function useAnnouncer({ container }?: AnnouncerOptions): (message: string, priority?: Priority) => void;
```

```ts
interface AnnouncerOptions {
    /**
     * Where to put the live regions. The page's `body` by default. Inside a modal
     * (a native `<dialog>` opened with `showModal()`, or a page made inert), the
     * rest of the page is out of reach of a screen reader, so pass the modal
     * element here. It should have other elements inside it, not only text, which
     * React replaces whole.
     */
    container?: HTMLElement | null;
}

type Priority = 'polite' | 'assertive';
```

## Example

```tsx
import { useState } from 'react';
import { useAnnouncer } from '@koiwu/react-hooklink';

export default function AnnouncerDemo() {
  const announce = useAnnouncer();
  const [message, setMessage] = useState('3 results');
  const [sent, setSent] = useState('nothing yet');

  const send = (priority?: 'assertive') => {
    announce(message, priority);
    setSent(`${message} (${priority ?? 'polite'})`);
  };

  return (
    <>
      <input aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={() => send()}>Announce</button>
      <button onClick={() => send('assertive')}>Announce as alert</button>
      <p>Sent: {sent}</p>
    </>
  );
}
```

- Inside a native `<dialog>` or an inert page, pass the dialog as `container` so announcements stay reachable.
- Messages that arrive close together are all kept, in order; what is spoken is up to the screen reader.
- Call it from an event handler or effect, not during render.

- [useClipboard](https://wuuster.github.io/hooklink-demo/useClipboard/)
- [useInert](https://wuuster.github.io/hooklink-demo/useInert/)
