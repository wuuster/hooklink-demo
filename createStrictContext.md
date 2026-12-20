# createStrictContext

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/createStrictContext/)

A context that must always have a provider, so forgetting it fails loudly in development instead of giving `undefined`.

Since 0.1.0

A context whose hook throws a clear error when the provider is missing. Returns `[Provider, useValue]`.

## API

```ts
function createStrictContext<T>(name: string): readonly [(props: ContextProviderProps<T>) => ReactElement, () => T];
```

```ts
interface ContextProviderProps<T> {
    value: T;
    children?: ReactNode;
}
```

## Example

```tsx
import { Component, type ReactNode } from 'react';
import { createStrictContext, useBoolean } from '@koiwu/react-hooklink';

const [NameProvider, useName] = createStrictContext<string>('Name');

function Greeting() {
  return <p>Hello, {useName()}.</p>;
}

class ShowError extends Component<{ children: ReactNode }, { message: string }> {
  state = { message: '' };

  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }

  render() {
    const { message } = this.state;
    return message ? <p className="error">{message}</p> : this.props.children;
  }
}

export default function StrictContextDemo() {
  const broken = useBoolean();

  return (
    <>
      <NameProvider value="Koi">
        <Greeting />
      </NameProvider>
      <button onClick={broken.toggle}>{broken.value ? 'Hide' : 'Try it without a provider'}</button>
      {broken.value && (
        <ShowError>
          <Greeting />
        </ShowError>
      )}
    </>
  );
}
```

- It returns `[Provider, useValue]`, fully typed.

- [createSelectableContext](https://wuuster.github.io/hooklink-demo/createSelectableContext/)
