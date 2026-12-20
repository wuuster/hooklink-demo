# useKeyStroke

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useKeyStroke/)

Keyboard shortcuts such as `Esc` to close, `/` to search or `mod+s` to save.

Since 0.1.0

Calls a function when a key or combination is pressed, such as `'esc'`, `'ctrl+k'` or `['mod+s', '?']`. `mod` means Ctrl or Cmd. Options are `target`, `preventDefault` and `ignoreInputs`.

## API

```ts
function useKeyStroke(keys: string | readonly string[], handler: (event: KeyboardEvent) => void, { target, preventDefault, ignoreInputs }?: KeyStrokeOptions): void;
```

```ts
interface KeyStrokeOptions {
    /** Where to listen. Defaults to `window`; `null` turns the shortcut off. */
    target?: EventTarget | null;
    /** Stop the browser's own action, such as Ctrl+S opening "Save page". */
    preventDefault?: boolean;
    /** Do nothing while the user is typing in a text field. */
    ignoreInputs?: boolean;
}
```

## Example

```tsx
import { useState } from 'react';
import { useKeyStroke } from '@koiwu/react-hooklink';

export default function KeyStrokeDemo() {
  const [last, setLast] = useState('none yet');
  useKeyStroke('mod+k', () => setLast('Ctrl/Cmd + K'), { preventDefault: true });
  useKeyStroke('?', () => setLast('?'), { ignoreInputs: true });
  useKeyStroke('esc', () => setLast('Escape'));

  return (
    <>
      <p>Last shortcut: {last}</p>
      <input aria-label="shortcut test" placeholder="Type ? here" />
    </>
  );
}
```

- `mod` is Ctrl on Windows and Linux and Cmd on a Mac.
- Use `ignoreInputs` so typing a letter in a field does not trigger a shortcut.

- [useEventListener](https://wuuster.github.io/hooklink-demo/useEventListener/)
- [useClickOutside](https://wuuster.github.io/hooklink-demo/useClickOutside/)
