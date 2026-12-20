# RadioGroup

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/RadioGroup/)

One choice from a short list, with every option visible.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { RadioGroup } from '@koiwu/react-hooklink-ui/forms';

export function RadioGroupDemo() {
  const [size, setSize] = useState('m');
  return (
    <RadioGroup
      label="Size"
      options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }]}
      value={size}
      onValueChange={setSize}
    />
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
| value, defaultValue, onValueChange | string | The value when not bound. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- It is a `<fieldset>` with the label as its `<legend>`, so a screen reader announces the question with each option.
- Tab enters the group at the chosen option, and the arrow keys move between options. This is the browser's behaviour, not a script.
- Up to about five options. For more, use a `Select`.

- [Select](https://wuuster.github.io/hooklink-demo/Select/)
- [StateSwitch](https://wuuster.github.io/hooklink-demo/StateSwitch/)
- [CheckboxGroup](https://wuuster.github.io/hooklink-demo/CheckboxGroup/)
