# useAsyncReducer

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useAsyncReducer/)

State that follows actions, some of them async, such as a cart that saves on the server.

Since 0.1.0

Like `useReducer`, but `dispatch` also accepts an async function that can dispatch more actions and read the latest state. The third value is `true` while any async action is running.

## API

```ts
function useAsyncReducer<S, A>(reducer: (state: S, action: A) => S, initialState: S | (() => S), options?: HookOptions): readonly [S, AsyncDispatch<S, A>, boolean];
```

```ts
interface HookOptions {
    /** A name for this value in developer tools. */
    label?: string;
}

interface AsyncDispatch<S, A> {
    <R>(action: AsyncAction<S, A, R>): Promise<R>;
    (action: A): void;
}

type AsyncAction<S, A, R = unknown> = (dispatch: AsyncDispatch<S, A>, getState: () => S) => Promise<R>;
```

## Example

```tsx
import { useAsyncReducer } from '@koiwu/react-hooklink';

/** Stands in for a server, so the demo needs no network. */
function fakeRequest<T>(value: T, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(value), 700);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

interface Inbox {
  messages: string[];
}

type InboxAction = { type: 'received'; text: string };

const inboxReducer = (state: Inbox, action: InboxAction): Inbox => ({
  messages: [...state.messages, action.text],
});

export default function AsyncReducerDemo() {
  const [inbox, dispatch, pending] = useAsyncReducer(inboxReducer, { messages: [] });

  const receive = () =>
    dispatch(async (dispatch, getState) => {
      const text = await fakeRequest(`Message ${getState().messages.length + 1}`);
      dispatch({ type: 'received', text });
    });

  return (
    <>
      <button onClick={receive} disabled={pending}>
        {pending ? 'Fetching…' : 'Fetch message'}
      </button>
      <p>{inbox.messages.join(', ') || 'No messages.'}</p>
    </>
  );
}
```

- `dispatch` also takes an async function that can dispatch more actions and read the latest state.
- The third value is `true` while any async action is running.

- [createReducerHook](https://wuuster.github.io/hooklink-demo/createReducerHook/)
- [useAsync](https://wuuster.github.io/hooklink-demo/useAsync/)
