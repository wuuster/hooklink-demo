# Form components

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/components/)

Plain HTML elements, one stylesheet you can override, and no dependencies besides React and the hooks package.

- The right elements. Labels are `<label>`, groups are `<fieldset>`, a switch is an `<input role="switch">`, and a multi-state switch is a set of radio buttons. Names, descriptions and errors are tied to the control by `id`.
- Styled by a stylesheet you can change. Every part has a `data-hl-part` attribute, every state a `data-*` attribute, and every colour and size is a CSS variable. The stylesheet is in `@layer hooklink` with zero specificity, so your own CSS wins without `!important`.
- Works with or without a form. Pass `form` and `name` and the component reads, writes and validates that field. Leave them out and it is an ordinary controlled or uncontrolled input.
- Safe to render on the server. Nothing touches `window` during render, and no component sets an inline `style`, so a strict Content-Security-Policy is fine.

## A sign-up form

```tsx
import { useForm } from '@koiwu/react-hooklink';
import { SubmitButton, TextField } from '@koiwu/react-hooklink-ui/forms';
import '@koiwu/react-hooklink-ui/forms.css';

export function SignUp() {
  const form = useForm({
    initialValues: { email: '' },
    fields: { email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') } },
    onSubmit: (values) => console.log(values),
  });
  return (
    <form {...form.formProps}>
      <TextField form={form} name="email" label="Email" type="email" autoComplete="email" required />
      <SubmitButton form={form}>Sign up</SubmitButton>
    </form>
  );
}
```

`name` is checked against your form's values by TypeScript: `name="emial"` is a compile error, and nested paths such as `"address.street"` and `"items.0.sku"` work.

## What is in the box

| Kind | Components |
| --- | --- |
| Text and numbers | `TextField`, `PasswordField`, `TextArea`, `SearchField`, `NumberField`, `CurrencyField`, `DateField` |
| Choices | `Select`, `Combobox`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `StateSwitch` (2 to 7 states), `Slider` |
| Files | `FileDrop`, with a button beside the drop area |
| Form chrome | `SubmitButton`, `ErrorSummary`, `Field` |
| Display and navigation | `Steps`, `ProgressBar`, `Pagination`, `Skeleton`, `Tooltip` |

`CurrencyField` holds the amount as a decimal string, never a floating-point number, and `DateField` holds the browser's own date text, not a `Date`, so a date is never shifted by a time zone.

## Accessibility

Built toward WCAG 2.2 AA and tested with axe in three browser engines, in light and dark. Right-to-left pages, forced colours and reduced motion are handled in the stylesheet. One known difference is left as the browser has it: in a right-to-left page, Chromium and Firefox turn the Left and Right arrow keys round on a `Slider` and WebKit does not.
