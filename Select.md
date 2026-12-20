# Select

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Select/)

The browser's own `<select>`, which is the best dropdown for short lists on every device.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Select } from '@koiwu/react-hooklink-ui/forms';

export function SelectDemo() {
  const [plan, setPlan] = useState('');
  return (
    <Select
      label="Plan"
      placeholder="Choose a plan"
      options={[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'business', label: 'Business' }]}
      value={plan}
      onChange={(event) => setPlan(event.target.value)}
      hint={plan ? `You chose ${plan}.` : 'Nothing chosen yet.'}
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
| placeholder | string | A first, empty option such as “Choose a plan”. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- A native select opens the platform's own list, with full keyboard and screen reader support and a good phone picker. Prefer it for up to about fifteen options.
- For a long list the person searches, use `Combobox`.
- With a `placeholder` and `required`, the empty option fails validation until something is chosen.

- [Combobox](https://wuuster.github.io/hooklink-demo/Combobox/)
- [RadioGroup](https://wuuster.github.io/hooklink-demo/RadioGroup/)
- [StateSwitch](https://wuuster.github.io/hooklink-demo/StateSwitch/)
