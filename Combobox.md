# Combobox

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Combobox/)

Filter a list as you type and choose a match with the keyboard or pointer. Use a Select for short, fixed lists.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Combobox } from '@koiwu/react-hooklink-ui/forms';

const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango', 'Orange', 'Papaya', 'Peach', 'Pear', 'Plum'].map((name) => ({ value: name.toLowerCase(), label: name }));

export function ComboboxDemo() {
  const [fruit, setFruit] = useState('');
  return <Combobox label="Fruit" options={fruits} value={fruit} onValueChange={setFruit} limit={6} hint={fruit ? `Selected value: ${fruit}` : 'Choose a fruit from the list.'} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| options | readonly ComboboxOption[] | Give each option a `value` and a visible `label`. Set `disabled: true` to skip an option. |
| value, defaultValue | string | Pass `value` to control the selection or `defaultValue` for an initial choice. An empty string means no selection. |
| onValueChange | (value: string) => void | Receives the chosen value when the selection changes. |
| onInputChange | (text: string) => void | Receives the search text as the user types. |
| filter | false \| (option, text) => boolean | By default, labels match anywhere, ignoring case. Use `false` for results filtered on the server. |
| allowCustom | boolean | Accept text outside the options. Defaults to `false`. |
| limit | number | Maximum number of matches shown. Defaults to 100. This example shows six. |
| emptyLabel | string | Text shown and announced when no results match. |
| resultsLabel | (count: number) => string | Formats the result count for screen readers. |

- Down and Up open the list and move through it, skipping disabled options. Enter chooses without submitting the form. Escape closes.
- Store the selected option’s `value` with `onValueChange`. Use `onInputChange` for the search text, which can change before a selection is made.
- When the field is left, text equal to an option's label counts as choosing it. Other text goes back to the chosen option, unless `allowCustom` is set.

- [Select](https://wuuster.github.io/hooklink-demo/Select/)
- [SearchField](https://wuuster.github.io/hooklink-demo/SearchField/)
