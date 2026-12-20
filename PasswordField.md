# PasswordField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/PasswordField/)

A password input with a button that shows the characters, so people can check what they typed instead of typing twice.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { PasswordField } from '@koiwu/react-hooklink-ui/forms';

export function PasswordFieldDemo() {
  return <PasswordField label="Password" hint="8 characters or more." autoComplete="new-password" />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| showLabel | string | The accessible name of the button. Default “Show password”; it switches to hide while the text is visible. |
| autoComplete | string | `current-password` to sign in, `new-password` to choose one. Password managers rely on it. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- The show button is a real `<button type="button">`, so it is in the tab order and works with Enter and Space.
- Do not block paste. Password managers paste, and blocking it makes passwords weaker.
- Put the rules in `hint` (“8 characters or more”) rather than only in the error, so nobody has to fail to learn them.

- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [ErrorSummary](https://wuuster.github.io/hooklink-demo/ErrorSummary/)
- [SubmitButton](https://wuuster.github.io/hooklink-demo/SubmitButton/)
