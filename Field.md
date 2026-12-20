# Field

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Field/)

The part under every other component. Use it to give a control you drew yourself the same label, hint and error wiring.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Field } from '@koiwu/react-hooklink-ui/forms';

export function FieldDemo() {
  const [colour, setColour] = useState('#b49aff');
  return (
    <Field label="Accent colour" hint="Any control can sit inside a Field.">
      {(control) => <input {...control} type="color" value={colour} onChange={(event) => setColour(event.target.value)} />}
    </Field>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| children | (control: Control) => ReactNode | A function that receives `id`, `aria-describedby`, `aria-invalid` and the flags, and returns your control. |
| kind | 'control' \| 'radiogroup' \| 'group' | `control` for one input; the other two make a fieldset with a legend. |
| inline | boolean | Put the label beside the control, as for a checkbox. |
| required, disabled, readOnly | boolean | Passed on to the control. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- Spread what you receive onto your control: `<input {...control} />`. That one line connects the label, the hint and the error.
- Everything is plain markup with `data-hl-part` attributes, so you can style any part from your own CSS.

- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [ErrorSummary](https://wuuster.github.io/hooklink-demo/ErrorSummary/)
