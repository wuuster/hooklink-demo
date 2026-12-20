# NumberField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/NumberField/)

A number typed as text, with steppers on the arrow keys. It does not use `type="number"`, and that is deliberate.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { NumberField } from '@koiwu/react-hooklink-ui/forms';

export function NumberFieldDemo() {
  const [guests, setGuests] = useState<number | null>(2);
  return (
    <div className="stack">
      <NumberField label="Guests" min={1} max={12} value={guests} onValueChange={(value) => setGuests(value ?? null)} hint="Arrow keys step. Page Up and Down step ten." />
      <p className="lnote">Value: <code>{String(guests)}</code></p>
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
| value | number \| null | The value when not bound. `null` is empty. |
| onValueChange | (value: number \| undefined) => void | Called with the number, or `undefined` when the field is empty. |
| min, max, step | number | Limits and step. Arrow Up and Down step; Page Up and Down step ten at a time. |
| decimalSeparator | '.' \| ',' | Which character the person types for decimals. |

- Browsers disagree about what `type="number"` accepts and reports while the text is half-typed, and the mouse wheel can change its value by accident. This field uses `role="spinbutton"` and an ordinary text input instead.
- Only characters that can make a number are accepted. The value is pulled into `min` and `max` when the field is left, not while typing.
- For money use `CurrencyField`: floating-point numbers lose cents.

- [CurrencyField](https://wuuster.github.io/hooklink-demo/CurrencyField/)
- [Slider](https://wuuster.github.io/hooklink-demo/Slider/)
- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
