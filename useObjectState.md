# useObjectState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useObjectState/)

A group of related fields that change on their own, such as a filter panel or a settings form that does not need validation.

Since 0.1.0

State for a plain object. Updates are merged in, one level deep. Returns `[state, update, reset]`.

## API

```ts
function useObjectState<T extends object>(initialValue: T | (() => T), options?: HookOptions): readonly [T, (changes: ObjectUpdate<T>) => void, () => void];
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

type ObjectUpdate<T> = Partial<T> | ((current: T) => Partial<T>);
```

## Example

```tsx
import { useObjectState } from '@koiwu/react-hooklink';

export default function ObjectStateDemo() {
  const [user, updateUser, resetUser] = useObjectState({ name: 'Koi', age: 30 });

  return (
    <>
      <input
        aria-label="name"
        placeholder="Name"
        value={user.name}
        onChange={(e) => updateUser({ name: e.target.value })}
      />
      <button onClick={() => updateUser((u) => ({ age: u.age + 1 }))}>Birthday</button>
      <button onClick={resetUser}>Reset</button>
      <p>{JSON.stringify(user)}</p>
    </>
  );
}
```

- Updates merge one level deep. A nested object is replaced, not merged, so spread it yourself.
- For validation, touched state and submit handling, use `useForm` instead.

- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
- [useResettableState](https://wuuster.github.io/hooklink-demo/useResettableState/)
