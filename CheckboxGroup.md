# CheckboxGroup

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/CheckboxGroup/)

Several choices from a list, held together as one array of values.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { CheckboxGroup } from '@koiwu/react-hooklink-ui/forms';

export function CheckboxGroupDemo() {
  const [toppings, setToppings] = useState<string[]>(['cheese']);
  return (
    <div className="stack">
      <CheckboxGroup
        label="Toppings"
        options={[{ value: 'cheese', label: 'Cheese' }, { value: 'mushroom', label: 'Mushroom' }, { value: 'olive', label: 'Olives' }]}
        value={toppings}
        onValueChange={setToppings}
      />
      <p className="lnote">Value: <code>{JSON.stringify(toppings)}</code></p>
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
| options | { value: string; label: ReactNode; disabled?: boolean }[] | The choices. |
| value, defaultValue, onValueChange | string[] | The chosen values when not bound. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- A `<fieldset>` and `<legend>`, like `RadioGroup`, so the question is announced with each option.
- The form value is an array of the chosen option values. An empty array means none.
- Validate “at least one” in the form's rules and the error is tied to the whole group.

- [Checkbox](https://wuuster.github.io/hooklink-demo/Checkbox/)
- [RadioGroup](https://wuuster.github.io/hooklink-demo/RadioGroup/)
