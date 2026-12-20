# Checkbox

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Checkbox/)

One yes or no. For several choices from a list, use `CheckboxGroup`.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Checkbox } from '@koiwu/react-hooklink-ui/forms';

export function CheckboxDemo() {
  const [agree, setAgree] = useState(false);
  return <Checkbox label="I accept the terms of use" checked={agree} onChange={(event) => setAgree(event.target.checked)} hint={agree ? 'Thank you.' : 'Required to continue.'} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| indeterminate | boolean | The “some selected” state, set on the element for you. |
| checked, defaultChecked | boolean | The value when not bound. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- The label sits beside the box and both are clickable. The box is at least 24 pixels square.
- A terms box is the classic case: set `required` in the form's rules, and the error reads “Accept the terms to continue”.
- Use a `Switch` for something that takes effect at once.

- [CheckboxGroup](https://wuuster.github.io/hooklink-demo/CheckboxGroup/)
- [Switch](https://wuuster.github.io/hooklink-demo/Switch/)
