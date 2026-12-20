# SubmitButton

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/SubmitButton/)

A submit button that reads the form: it marks itself busy while the form submits, and ignores presses until it is done.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { useForm } from '@koiwu/react-hooklink';
import { SubmitButton, TextField } from '@koiwu/react-hooklink-ui/forms';

export function SubmitButtonDemo() {
  const [done, setDone] = useState(0);
  const form = useForm({
    initialValues: { note: 'Hello' },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setDone((n) => n + 1);
    },
  });
  return (
    <form {...form.formProps} className="stack">
      <TextField form={form} name="note" label="Note" />
      <SubmitButton form={form}>{form.submitting ? 'Saving…' : 'Save'}</SubmitButton>
      <p role="status" className="lnote">Saved {done} time{done === 1 ? '' : 's'}. Press it twice quickly: the second press is ignored.</p>
    </form>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| form | Form<T> | The form to submit. |
| children | ReactNode | The label. Change it while submitting: “Saving…”. |
| onClick, disabled |  | As on a `<button>`. |

- It sets `aria-busy` while the form is submitting and ignores presses, but stays focusable: a `disabled` button would drop the focus the person had.
- Put it inside the `<form {...form.formProps}>` element so Enter in a field submits too.

- [ErrorSummary](https://wuuster.github.io/hooklink-demo/ErrorSummary/)
- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
