# useOnlineStatus

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useOnlineStatus/)

Showing an "offline" notice, or holding back requests until the browser is back online.

Since 1.0.0

Whether the browser believes it is online. `true` can still mean the network leads nowhere.

## API

```ts
function useOnlineStatus(serverValue?: boolean): boolean;
```

## Example

```tsx
import { useOnlineStatus } from '@koiwu/react-hooklink';

export default function OnlineStatusDemo() {
  const online = useOnlineStatus();

  return (
    <>
      <p>{online ? 'You are online.' : 'You are offline.'}</p>
    </>
  );
}
```

- `true` can still mean the network leads nowhere; treat it as a hint, not proof.

- [usePageVisibility](https://wuuster.github.io/hooklink-demo/usePageVisibility/)
- [useAsync](https://wuuster.github.io/hooklink-demo/useAsync/)
