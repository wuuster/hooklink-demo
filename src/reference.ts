import type { HookName } from './catalog';

export interface Reference {
  params: [name: string, description: string][];
  returns: string;
}

const key: [string, string] = ['key', 'Name the value is kept under. Everything using the same key shares it.'];
const label = (name = 'options'): [string, string] => [name, '`{ label }`, a name for developer tools.'];
const initial: [string, string] = ['initialValue', 'Starting value, or a function that makes it.'];
const stored: [string, string] = ['initialValue', 'Used when nothing is saved.'];
const element = 'A ref to put on the element.';

// Typed by HookName, so a new hook without a reference fails the type check.
export const reference: Record<HookName, Reference> = {
  useBoolean: {
    params: [['initialValue', '`true`, `false` or a function that returns one. `false` by default.'], label()],
    returns: '`{ value, setValue, setTrue, setFalse, toggle }`',
  },
  useObjectState: {
    params: [initial, label()],
    returns: '`[state, update, reset]`. `update` takes the fields to change, or a function that returns them.',
  },
  useArray: {
    params: [['initialValue', 'Starting list. Empty by default.'], label()],
    returns: '`{ items, setItems, push, updateAt, removeAt, clear, reset }`',
  },
  useStateRef: {
    params: [initial, label()],
    returns: '`[state, setState, ref]`. `ref.current` holds the new value as soon as you set it.',
  },
  useResettableState: {
    params: [initial, label()],
    returns: '`[value, setValue, reset]`',
  },
  usePrevious: {
    params: [['value', 'The value to follow.']],
    returns: 'The earlier value, or `undefined` before the first change.',
  },
  useGlobalState: {
    params: [key, ['initialValue', 'The first one used for a key wins.']],
    returns: '`[value, setValue]`',
  },
  useDerivedState: {
    params: [
      ['key', 'The `useGlobalState` key to read from.'],
      ['initialValue', 'Used if the key has no value yet.'],
      ['selector', 'Computes what you want from the value.'],
      ['isEqual', 'Optional. Says when two results count as the same.'],
    ],
    returns: '`[result, setValue]`. `setValue` replaces the whole value, not the result.',
  },
  useStateMachine: {
    params: [['definition', '`{ initial, states }`, where each state lists its events and where they lead.'], label()],
    returns: '`{ state, send, can, reset }`',
  },
  useLocalStorage: {
    params: [['key', 'The `localStorage` key.'], stored],
    returns: '`[value, setValue, remove]`',
  },
  useSessionStorage: {
    params: [['key', 'The `sessionStorage` key.'], stored],
    returns: '`[value, setValue, remove]`',
  },
  usePersistedState: {
    params: [['key', 'The key in the storage.'], stored, ['options', '`{ storage }`. `localStorage` by default.']],
    returns: '`[value, setValue, remove]`',
  },
  useURLState: {
    params: [
      ['key', 'The query parameter.'],
      ['initialValue', 'Used when the parameter is missing. Empty by default.'],
      ['options', '`{ push }` adds a history entry for each change.'],
    ],
    returns: '`[value, setValue, remove]`',
  },
  useCookie: {
    params: [['name', 'The cookie name.'], ['serverValue', 'The value to use during server rendering.']],
    returns: '`[value, set, remove]`. `value` is `undefined` when there is no cookie.',
  },
  useDebounce: {
    params: [['value', 'The value to follow.'], ['delay', 'How long it must stay unchanged, in milliseconds.']],
    returns: 'The settled value.',
  },
  useThrottle: {
    params: [['value', 'The value to follow.'], ['interval', 'Shortest time between changes, in milliseconds.']],
    returns: 'The throttled value.',
  },
  useTimeout: {
    params: [['callback', 'Runs once.'], ['delay', 'Milliseconds, or `null` to cancel.']],
    returns: 'Nothing.',
  },
  useInterval: {
    params: [['callback', 'Runs repeatedly.'], ['delay', 'Milliseconds, or `null` to pause.']],
    returns: 'Nothing.',
  },
  useEventCallback: {
    params: [['callback', 'The function to wrap.']],
    returns: 'A function that never changes and always runs the latest `callback`.',
  },
  useElement: {
    params: [],
    returns: '`[element, ref]`. `element` is `null` until the node appears.',
  },
  useElementSize: {
    params: [],
    returns: `\`{ ref, width, height }\`. ${element}`,
  },
  useWindowSize: {
    params: [],
    returns: '`{ width, height }` in pixels.',
  },
  useEventListener: {
    params: [
      ['type', 'The event name.'],
      ['handler', 'Called with the event.'],
      ['target', 'Where to listen. `window` when left out; `null` while the target does not exist.'],
      ['options', 'The usual `addEventListener` options.'],
    ],
    returns: 'Nothing.',
  },
  useClickOutside: {
    params: [['handler', 'Called when a press lands outside the element.']],
    returns: element,
  },
  useKeyStroke: {
    params: [
      ['keys', 'A key or combination, or a list of them.'],
      ['handler', 'Called with the keyboard event.'],
      ['target', 'Option. Where to listen; `window` by default.'],
      ['preventDefault', 'Option. Stops the browser acting on the keys.'],
      ['ignoreInputs', 'Option. Does nothing while the user types in a field.'],
    ],
    returns: 'Nothing.',
  },
  useScroll: {
    params: [
      ['target', 'An element from `useElement`. The page when left out.'],
      ['throttleMs', 'Shortest time between updates. 100 by default.'],
    ],
    returns: '`{ x, y }`',
  },
  useIntersectionObserver: {
    params: [['options', '`{ root, rootMargin, threshold }`']],
    returns: '`{ ref, isIntersecting, entry }`',
  },
  useMediaQuery: {
    params: [['query', 'A CSS media query.'], ['serverValue', 'The answer during server rendering.']],
    returns: 'Whether the query matches.',
  },
  useClipboard: {
    params: [['resetAfter', 'How long `copied` stays `true`, in milliseconds. 2000 by default.']],
    returns: '`{ copy, copied, error }`. `copy` resolves to whether it worked.',
  },
  useIdle: {
    params: [['timeout', 'Milliseconds without activity. 60000 by default.']],
    returns: 'Whether the user is idle.',
  },
  useOnlineStatus: {
    params: [['serverValue', 'The answer during server rendering. `true` by default.']],
    returns: 'Whether the browser believes it is online.',
  },
  usePageVisibility: {
    params: [['serverValue', 'The answer during server rendering. `true` by default.']],
    returns: 'Whether the tab is visible.',
  },
  useAsync: {
    params: [
      ['task', 'The work. Receives an `AbortSignal`.'],
      ['deps', 'Runs again when these change. Empty by default.'],
      label(),
    ],
    returns: '`{ data, error, loading, reload }`',
  },
  useAsyncReducer: {
    params: [['reducer', 'A pure reducer, as for `useReducer`.'], ['initialState', 'Starting state.'], label()],
    returns: '`[state, dispatch, pending]`',
  },
  createReducerHook: {
    params: [['initialState', 'Starting state.'], ['handlers', 'One function per action, each taking the state first.']],
    returns: 'A hook that returns `[state, actions]`. It accepts its own starting state and `{ label }`.',
  },
  createStrictContext: {
    params: [['name', 'Used in the error message.']],
    returns: '`[Provider, useValue]`',
  },
  createSelectableContext: {
    params: [['name', 'Used in the error message.']],
    returns: '`[Provider, useSelector]`',
  },
};
