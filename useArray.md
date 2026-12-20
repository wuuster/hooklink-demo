# useArray

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useArray/)

A list the user adds to and removes from, such as tags or a to-do list.

Since 0.1.0

State for a list. Returns `items`, `setItems`, `push`, `updateAt`, `removeAt`, `clear` and `reset`.

## API

```ts
function useArray<T>(initialValue?: T[] | (() => T[]), options?: HookOptions): {
    items: T[];
    setItems: Dispatch<SetStateAction<T[]>>;
    push: (...added: T[]) => void;
    updateAt: (index: number, item: T) => void;
    removeAt: (index: number) => void;
    clear: () => void;
    reset: () => void;
};
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}
```

## Example

```tsx
import { useState } from 'react';
import { useArray } from '@koiwu/react-hooklink';

export default function ArrayDemo() {
  const list = useArray(['apples', 'bread']);
  const [text, setText] = useState('');

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text) return;
          list.push(text);
          setText('');
        }}
      >
        <input
          aria-label="new item"
          placeholder="New item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button>Add</button>
      </form>
      <ul>
        {list.items.map((item, i) => (
          <li key={i}>
            {item}{' '}
            <button onClick={() => list.updateAt(i, item.toUpperCase())}>Shout</button>
            <button onClick={() => list.removeAt(i)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={list.clear}>Clear</button>
      <button onClick={list.reset}>Reset</button>
    </>
  );
}
```

- `updateAt` and `removeAt` take an index, so keep your own ids if rows can be reordered.
- For a list of form fields with messages that follow their rows, use `useFieldArray`.

- [useFieldArray](https://wuuster.github.io/hooklink-demo/useFieldArray/)
- [useObjectState](https://wuuster.github.io/hooklink-demo/useObjectState/)
