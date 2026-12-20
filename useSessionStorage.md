# useSessionStorage

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useSessionStorage/)

The same as `useLocalStorage`, for a value that should be forgotten when the tab closes.

Since 1.0.0

Like `useLocalStorage`, but the value lasts only as long as the browser tab.

## API

```ts
function useSessionStorage<T>(key: string, initialValue: T): StoredState<T>;
```

```ts
type StoredState<T> = readonly [T, (action: SetStateAction<T>) => void, () => void];
```

## Example

```tsx
import { useSessionStorage } from '@koiwu/react-hooklink';

export default function SessionStorageDemo() {
  const [step, setStep, forgetStep] = useSessionStorage('hooklink-docs-step', 1);

  return (
    <>
      <button onClick={() => setStep((s) => s + 1)}>Next step</button>
      <button onClick={forgetStep}>Start over</button>
      <p>Step {step}</p>
    </>
  );
}
```

- Each tab has its own copy, so tabs do not stay in step.

- [useLocalStorage](https://wuuster.github.io/hooklink-demo/useLocalStorage/)
- [usePersistedState](https://wuuster.github.io/hooklink-demo/usePersistedState/)
