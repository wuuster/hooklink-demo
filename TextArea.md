# TextArea

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/TextArea/)

A multi-line text field with the same label, hint and error as the rest.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { TextArea } from '@koiwu/react-hooklink-ui/forms';

export function TextAreaDemo() {
  const [text, setText] = useState('');
  return <TextArea label="Message" rows={4} maxLength={200} value={text} onChange={(event) => setText(event.target.value)} hint={`${200 - text.length} characters left`} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| rows | number | The visible height in lines. |
| maxLength | number | A hard limit. Show the remaining count in `hint` if it matters. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- The browser's drag handle in the corner still resizes it, if the stylesheet you use leaves it.
- A live character counter is best as a polite `role="status"` line, not as part of the label, so it does not get re-read on every key.

- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [Field](https://wuuster.github.io/hooklink-demo/Field/)
