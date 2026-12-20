# createReducerHook

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/createReducerHook/)

A reducer written as plain functions, with typed actions, instead of a switch statement.

Since 0.1.0

Builds a reducer hook from plain functions, with typed actions. Each function takes the state first; anything after it becomes the action's arguments. Call it outside your components.

## API

```ts
function createReducerHook<S, H extends Handlers<S>>(initialState: S, handlers: H): (startWith?: S, options?: HookOptions) => readonly [S, ReducerActions<H>];
```

```ts
type Handlers<S> = Record<string, (state: S, ...args: never[]) => S>;

interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

/** One function per handler, taking the arguments that follow `state`. */
type ReducerActions<H> = {
    [K in keyof H]: H[K] extends (state: never, ...args: infer Args) => unknown ? (...args: Args) => void : never;
};
```

## Example

```tsx
import { createReducerHook } from '@koiwu/react-hooklink';

const useCounter = createReducerHook(0, {
  add: (count, amount: number) => count + amount,
  reset: () => 0,
});

export default function ReducerHookDemo() {
  const [count, actions] = useCounter();

  return (
    <>
      <button onClick={() => actions.add(1)}>+1</button>
      <button onClick={() => actions.add(10)}>+10</button>
      <button onClick={actions.reset}>Reset</button>
      <p>Total: {count}</p>
    </>
  );
}
```

- Call it outside your components.
- Each function takes the state first; anything after it becomes the action's arguments.

- [useAsyncReducer](https://wuuster.github.io/hooklink-demo/useAsyncReducer/)
- [useStateMachine](https://wuuster.github.io/hooklink-demo/useStateMachine/)
