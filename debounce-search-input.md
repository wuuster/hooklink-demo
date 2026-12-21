# Debounce a search input in React

[Hooklink 1.2.0](https://wuuster.github.io/koiwu/debounce-search-input/)

Keep the input immediate and delay only the work that follows it.

### CitySearch

```tsx
import { useState } from 'react';
import { useDebounce } from '@koiwu/react-hooklink';

const cities = ['Accra', 'Boston', 'Cairo', 'Denver', 'Lagos', 'Lima'];

export function CitySearch() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);
  const found = cities.filter((city) => city.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <label>
        Search cities
        <input type="search" value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <ul>
        {found.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </>
  );
}
```

The input holds `text`, so it never lags. The list reads `query`, which changes 300 ms after the last keystroke. Pass a primitive or memoized value: a new object on every render never settles.

To check what is typed against a server, use useValidation instead: it also aborts the old request and never shows an old answer.

- [Recipes](https://wuuster.github.io/koiwu/recipes/)
- [Choosing a hook](https://wuuster.github.io/koiwu/compare/)
