# useDirtyState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDirtyState/)

Enabling a Save button, or warning before the page closes, while there are unsaved changes.

Since 1.2.0

Whether a value has changed since it was saved. It compares by content for plain objects, lists and dates (or use `isEqual`). `warnOnLeave: true` asks the browser to confirm before the page is closed, only while there are unsaved changes.

Pass the value you actually sent to `markClean`. Anything typed while the save was running then stays dirty.

Call `markClean()` yourself rather than passing it straight to `onClick`, which would hand it the event.

## API

```ts
function useDirtyState<T>(value: T, options?: DirtyStateOptions<T>): DirtyState<T>;
```

```ts
interface DirtyStateOptions<T> {
    /** What counts as unchanged. Default: the first value this hook sees. */
    initialValue?: T;
    /** Ask the browser to confirm before the page is closed or reloaded while there are unsaved changes. Default `false`. */
    warnOnLeave?: boolean;
    /** How to compare two values. Default: by content for plain objects, lists and dates. */
    isEqual?: (a: T, b: T) => boolean;
}

interface DirtyState<T> {
    /** The value differs from the saved one. */
    dirty: boolean;
    /** The value that counts as saved. */
    baseline: T;
    /**
     * Counts a value as saved. Pass the value that was actually sent: edits made while the
     * save was running then stay dirty. Without one, the current value counts as saved.
     * Call it as `markClean()`; do not pass it straight to `onClick`, which would hand it the event.
     */
    markClean: (savedValue?: T) => void;
}
```

## Example

```tsx
import { useState } from 'react';
import { useDirtyState } from '@koiwu/react-hooklink';

export default function DirtyStateDemo() {
  const [text, setText] = useState('');
  const { dirty, markClean } = useDirtyState(text);

  async function save() {
    const sent = text;
    await new Promise((resolve) => setTimeout(resolve, 500));
    markClean(sent);
  }

  return (
    <>
      <div className="row">
        <label>
          Notes <textarea value={text} onChange={(event) => setText(event.target.value)} />
        </label>
      </div>
      <div className="row">
        <button onClick={() => void save()} disabled={!dirty}>
          Save
        </button>
        <small>{dirty ? 'Unsaved changes' : 'All changes saved'}</small>
      </div>
    </>
  );
}
```

- Pass the value you actually sent to `markClean`, so anything typed while it saved stays dirty.
- Call `markClean()` yourself rather than passing it straight to `onClick`, which would hand it the event.

- [useAutoSave](https://wuuster.github.io/hooklink-demo/useAutoSave/)
- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
