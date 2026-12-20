# CurrencyField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/CurrencyField/)

An amount of money. It is held as text such as `"12.50"`, so no cent is lost to rounding.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { CurrencyField } from '@koiwu/react-hooklink-ui/forms';

export function CurrencyFieldDemo() {
  const [price, setPrice] = useState('19.9');
  return (
    <div className="stack">
      <CurrencyField label="Price" currency="USD" value={price} onValueChange={setPrice} />
      <p className="lnote">Held as the text <code>{price}</code>. Leave the field to format the amount in USD.</p>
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
| currency | string | An ISO code such as `EUR` or `JPY`. Sets the symbol and the decimal places. |
| locale | string | Where the symbol goes and how it looks, for example `fr-FR`. |
| digits | number | Override the decimal places. |
| allowNegative | boolean | Accept a minus sign. Default off. |
| decimalSeparator | '.' \| ',' | Which character the person types. |
| value, onValueChange | string, (value: string) => void | The amount when not bound. |

- Send the string to your server as it is, or read it with a decimal library. Do not turn it into a number first.
- The decimal places are written in when the field is left: `12.5` becomes `12.50`. Yen has none.
- Only digits and the separator can be typed, so the value is always one that can be parsed.

- [NumberField](https://wuuster.github.io/hooklink-demo/NumberField/)
- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
