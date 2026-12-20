# createSelectableContext

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/createSelectableContext/)

A context with a lot of state, where each consumer should render only when the part it uses changes.

Since 0.1.0

A context whose consumers re-render only when the part they select changes. Give the provider a new value instead of mutating the old one. If your selector builds a new object or array, pass a second function that says when two results are equal.

A consumer still re-renders when its parent does, so wrap it in `memo` or pass it to the provider as `children`.

React can pause a transition partway. If the value is changing, it then redoes the whole update without pausing, so that every component sees the same data, as happens with Redux and Zustand. So:

- A value built while rendering, such as `value={{ user, count }}`, is new every time. Build it with `useMemo`, so that transitions which do not change it can still pause.
- Write selectors that cope with data that is not there yet, such as `state.people[id]?.name`. One that throws here can make React log an error and recover by putting the waiting update on screen at once, loading fallbacks included.

## API

```ts
function createSelectableContext<T>(name: string): readonly [(props: ContextProviderProps<T>) => ReactElement, UseContextSelector<T>];
```

```ts
interface ContextProviderProps<T> {
    value: T;
    children?: ReactNode;
}

type UseContextSelector<T> = <R>(selector: (value: T) => R, isEqual?: (previous: R, next: R) => boolean) => R;
```

## Example

```tsx
import { memo, useEffect, useRef } from 'react';
import { createSelectableContext, useObjectState } from '@koiwu/react-hooklink';

interface Store {
  user: string;
  count: number;
}

const [StoreProvider, useStore] = createSelectableContext<Store>('Store');

function useRenderStamp() {
  const ref = useRef<HTMLElement>(null);
  const renders = useRef(0);
  useEffect(() => {
    renders.current++;
    if (ref.current) ref.current.textContent = `Renders: ${renders.current}`;
  });
  return ref;
}

const UserName = memo(function UserName() {
  const user = useStore((store) => store.user);
  const stamp = useRenderStamp();

  return (
    <p>
      User: {user} <small ref={stamp} />
    </p>
  );
});

const Count = memo(function Count() {
  const count = useStore((store) => store.count);
  const stamp = useRenderStamp();

  return (
    <p>
      Count: {count} <small ref={stamp} />
    </p>
  );
});

export default function SelectableContextDemo() {
  const [store, update] = useObjectState<Store>({ user: 'Koi', count: 0 });

  return (
    <>
      <StoreProvider value={store}>
        <button onClick={() => update((s) => ({ count: s.count + 1 }))}>
          Count up
        </button>
        <button onClick={() => update((s) => ({ user: s.user === 'Koi' ? 'Lofa' : 'Koi' }))}>
          Switch user
        </button>
        <UserName />
        <Count />
      </StoreProvider>
    </>
  );
}
```

- Give the provider a new value instead of mutating the old one.
- A consumer still renders when its parent does: wrap it in `memo`, or pass it as `children`.

- [createStrictContext](https://wuuster.github.io/hooklink-demo/createStrictContext/)
- [useGlobalState](https://wuuster.github.io/hooklink-demo/useGlobalState/)
