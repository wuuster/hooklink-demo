# useClipboard

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useClipboard/)

A "Copy" button for a code sample, a link or an invite code.

Since 1.0.0

Copies text. Returns `copy`, `copied` (true for two seconds by default) and `error`, which describe the latest copy. Browsers allow this only on secure pages, usually in response to a click.

## API

```ts
function useClipboard(resetAfter?: number): {
    copy: (text: string) => Promise<boolean>;
    copied: boolean;
    error: unknown;
};
```

## Example

```tsx
import { useState } from 'react';
import { useClipboard } from '@koiwu/react-hooklink';

export default function ClipboardDemo() {
  const { copy, copied, error } = useClipboard();
  const [text, setText] = useState('Hello from Hooklink');

  return (
    <>
      <input aria-label="text to copy" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => copy(text)}>{copied ? 'Copied' : 'Copy'}</button>
      {Boolean(error) && <p className="error">This browser did not allow copying.</p>}
    </>
  );
}
```

- Browsers allow this only on secure pages, usually in response to a click.
- `copied` turns back to `false` after two seconds by default; announce it for screen readers with `useAnnouncer`.

- [useAnnouncer](https://wuuster.github.io/hooklink-demo/useAnnouncer/)
- [useTimeout](https://wuuster.github.io/hooklink-demo/useTimeout/)
