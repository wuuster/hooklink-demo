# useStateMachine

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useStateMachine/)

A flow with a few named states, such as idle, loading, success and failed, where some moves must be impossible.

Since 0.1.0

State that changes only along the transitions you list. Returns `state`, `send`, `can` and `reset`. An event the current state does not handle is ignored. The definition is read once; if you declare it outside the component, add `as const`.

## API

```ts
function useStateMachine<const T extends States<T>>(definition: {
    readonly initial: keyof T & string;
    readonly states: T;
}, options?: HookOptions): StateMachine<T>;
```

```ts
type States<T> = Record<keyof T, Partial<Record<string, keyof T & string>>>;

interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

interface StateMachine<T> {
    state: keyof T & string;
    /** Moves on, if the current state handles `event`. Otherwise does nothing. */
    send: (event: EventName<T>) => void;
    /** Whether the current state handles `event`. */
    can: (event: EventName<T>) => boolean;
    /** Returns to the initial state. */
    reset: () => void;
}

type EventName<T> = {
    [K in keyof T]: keyof T[K] & string;
}[keyof T];
```

## Example

```tsx
import { useStateMachine } from '@koiwu/react-hooklink';

const player = {
  initial: 'stopped',
  states: {
    stopped: { play: 'playing' },
    playing: { pause: 'paused', stop: 'stopped' },
    paused: { play: 'playing', stop: 'stopped' },
  },
} as const;

export default function StateMachineDemo() {
  const { state, send, can } = useStateMachine(player);

  return (
    <>
      <button onClick={() => send('play')} disabled={!can('play')}>Play</button>
      <button onClick={() => send('pause')} disabled={!can('pause')}>Pause</button>
      <button onClick={() => send('stop')} disabled={!can('stop')}>Stop</button>
      <p>State: {state}</p>
    </>
  );
}
```

- An event the current state does not handle is ignored, which is the point.
- The definition is read once. Declare it outside the component, with `as const`.

- [useBoolean](https://wuuster.github.io/hooklink-demo/useBoolean/)
- [useAsync](https://wuuster.github.io/hooklink-demo/useAsync/)
