# FormPathError

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/FormPathError/)

Catching the error a form throws for an unsafe path, such as one built from user input.

Since 1.2.0

## API

```ts
class FormPathError extends Error {
    constructor(message: string);
}
```

## Example

```tsx
import { useState } from 'react';
import { FormPathError, useForm } from '@koiwu/react-hooklink';

export default function PathErrorDemo() {
  const form = useForm({ initialValues: { name: 'Ada' } });
  const [path, setPath] = useState('name');
  let result: string;
  try {
    result = `Read "${String(form.getValue(path as 'name'))}"`;
  } catch (error) {
    result = error instanceof FormPathError ? `Refused: ${error.message}` : 'Something else went wrong';
  }

  return (
    <>
      <div className="row">
        <label>
          Path <input value={path} onChange={(event) => setPath(event.target.value)} />
        </label>
      </div>
      <p aria-live="polite">{result}</p>
    </>
  );
}
```

- A path that is empty, too long or too deep, or that names `__proto__`, `constructor` or `prototype`, throws instead of writing anywhere.

- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
- [useField](https://wuuster.github.io/hooklink-demo/useField/)
