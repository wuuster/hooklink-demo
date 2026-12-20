# SearchField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/SearchField/)

A search box. The clear button appears only when there is something to clear, and Escape does the same.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { SearchField } from '@koiwu/react-hooklink-ui/forms';

export function SearchFieldDemo() {
  const [query, setQuery] = useState('');
  const [last, setLast] = useState('');
  return (
    <div className="stack">
      <SearchField label="Search" value={query} onChange={(event) => setQuery(event.target.value)} onSearch={setLast} />
      <p role="status" className="lnote">{last ? `Searched for “${last}”.` : 'Type, press Enter to search, Escape to clear.'}</p>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| onSearch | (value: string) => void | Called when Enter is pressed. Not called on every keystroke. |
| clearLabel | string | The accessible name of the clear button. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- It is an `<input type="search">`, so mobile keyboards offer a Search key.
- The clear button puts focus back in the field, so a keyboard user can keep typing.
- For filtering a table as the person types, bind `value` to state and pass it to the data table's search. The table already has its own search box.

- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [Combobox](https://wuuster.github.io/hooklink-demo/Combobox/)
- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
