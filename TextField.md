# TextField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/TextField/)

The everyday input. It draws a label, the input, a hint and an error message, and connects them so a screen reader reads all four.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { TextField } from '@koiwu/react-hooklink-ui/forms';

export function TextFieldDemo() {
  const [name, setName] = useState('');
  return (
    <div className="stack">
      <TextField label="Full name" hint="Enter at least three characters." error={name.length > 0 && name.length < 3 ? 'Enter at least three characters.' : undefined} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
      <TextField label="Email" type="email" autoComplete="email" />
      <p role="status" className="lnote">Typed so far: <code>{name || 'nothing'}</code></p>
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
| type | 'text' \| 'email' \| 'tel' \| 'url' \| 'search' \| 'password' | The input type. Default `text`. Use `PasswordField` for passwords and `NumberField` for numbers. |
| required | boolean | Marks the label with an asterisk and sets `aria-required`. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- Every other `<input>` attribute works: `autoComplete`, `inputMode`, `maxLength`, `placeholder`.
- Bound to a form, it renders only itself when you type, so a big form stays fast. Your own `onChange` and `onBlur` still run, after the form's.
- Set `autoComplete` for names, emails and addresses. It helps password managers and is required to meet WCAG 1.3.5 on such fields.
- The error appears under the field and is announced when it changes. Focus moves to the first invalid field after a failed submit.

- [PasswordField](https://wuuster.github.io/hooklink-demo/PasswordField/)
- [TextArea](https://wuuster.github.io/hooklink-demo/TextArea/)
- [Field](https://wuuster.github.io/hooklink-demo/Field/)
- [ErrorSummary](https://wuuster.github.io/hooklink-demo/ErrorSummary/)
