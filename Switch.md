# Switch

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Switch/)

An on and off setting that applies as soon as it is flipped. For a choice that is confirmed with a button, use a checkbox.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Switch } from '@koiwu/react-hooklink-ui/forms';

export function SwitchDemo() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" checked={on} onChange={(event) => setOn(event.target.checked)} hint={on ? 'On: you will get an email.' : 'Off.'} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| checked, defaultChecked | boolean | The value when not bound. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- It is `<input type="checkbox" role="switch">`, so it works with a keyboard (Space) and screen readers say “switch, on”.
- The label should name the setting, not the action: “Dark mode”, not “Turn on dark mode”.
- For more than two states (Off, Auto, On) use `StateSwitch`.

- [StateSwitch](https://wuuster.github.io/hooklink-demo/StateSwitch/)
- [Checkbox](https://wuuster.github.io/hooklink-demo/Checkbox/)
