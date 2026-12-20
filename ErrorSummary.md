# ErrorSummary

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/ErrorSummary/)

A list of what is wrong, at the top of the form, with a link to each field.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useForm } from '@koiwu/react-hooklink';
import { ErrorSummary, SubmitButton, TextField } from '@koiwu/react-hooklink-ui/forms';

export function ErrorSummaryDemo() {
  const form = useForm({
    initialValues: { name: '', email: '' },
    fields: {
      name: { validate: (value) => (String(value).trim() ? undefined : 'Enter your name') },
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
    },
  });
  return (
    <form {...form.formProps} className="stack">
      <ErrorSummary form={form} headingLevel={3} title="There is a problem" labels={{ name: 'Name', email: 'Email' }} />
      <TextField form={form} name="name" label="Name" />
      <TextField form={form} name="email" label="Email" type="email" />
      <SubmitButton form={form}>Send</SubmitButton>
    </form>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| form | Form<T> | The form to read. |
| title | ReactNode | The heading, for example “Fix these to continue”. |
| labels | Record<string, string> | Names to show instead of the field path. |
| headingLevel | 2 \| 3 \| 4 \| 5 \| 6 | Match the page's outline. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- Each message is a link to its field, which helps long forms and people using magnification.
- It lists nothing until there is something wrong. After a failed submit the form also moves focus to the first invalid field.
- A form-level error (one that belongs to no field, such as “The server is not reachable”) is shown here too.
- It does not replace the message under each field. Show both.

- [SubmitButton](https://wuuster.github.io/hooklink-demo/SubmitButton/)
- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [Field](https://wuuster.github.io/hooklink-demo/Field/)
