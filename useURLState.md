# useURLState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useURLState/)

A view the user may want to share or bookmark: a selected tab, a search term, a page number.

Since 1.0.0

State kept in a query parameter such as `?tab=billing`, so it can be shared as a link. Returns `[value, setValue, remove]`. Values are strings. Pass `{ push: true }` to make each change a history entry. Changes a router makes itself show up on its next render.

## API

```ts
function useURLState(key: string, initialValue?: string, options?: URLStateOptions): readonly [string, (action: SetStateAction<string>) => void, () => void];
```

```ts
interface URLStateOptions {
    /** Add a history entry for each change, so Back undoes it. */
    push?: boolean;
}
```

## Example

```tsx
import { useState } from 'react';
import { useURLState } from '@koiwu/react-hooklink';

export default function URLStateDemo() {
  const [plan, setPlan, removePlan] = useURLState('plan', 'free');
  const [address, setAddress] = useState('');

  return (
    <>
      <button onClick={() => setPlan('free')} aria-pressed={plan === 'free'}>Free</button>
      <button onClick={() => setPlan('pro')} aria-pressed={plan === 'pro'}>Pro</button>
      <button onClick={removePlan}>Remove</button>
      <p>Plan: {plan}</p>
      <button onClick={() => setAddress(window.location.search || '(no query)')}>Read the address</button>
      <p>{address}</p>
    </>
  );
}
```

- Values are strings, so parse numbers and lists yourself.
- Pass `{ push: true }` so each change is a history entry and Back undoes it.

- [useLocalStorage](https://wuuster.github.io/hooklink-demo/useLocalStorage/)
- [useDebounce](https://wuuster.github.io/hooklink-demo/useDebounce/)
