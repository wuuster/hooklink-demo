# DateField

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/DateField/)

The browser's own picker, with the same label, hint and error as every other field.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { DateField } from '@koiwu/react-hooklink-ui/forms';

export function DateFieldDemo() {
  const [day, setDay] = useState('2026-12-24');
  return (
    <div className="stack">
      <DateField label="Delivery day" min="2026-12-19" max="2027-03-31" value={day} onChange={(event) => setDay(event.target.value)} />
      <p className="lnote">The value is the text <code>{day || '(empty)'}</code>, not a Date.</p>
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
| type | 'date' \| 'datetime-local' \| 'time' \| 'month' \| 'week' | Which picker. Default `date`. |
| min, max | string | Limits, written as the value is: `2026-12-31`. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- The value is the text the browser gives (`"2026-12-17"`), not a `Date`. A calendar day has no time zone, and a `Date` does.
- Phones show their date wheel and desktop browsers their calendar, with the keyboard support each has. The stylesheet cannot restyle the part that opens the calendar.
- Keep the date as text until you need to calculate with it, and convert in one place.

- [TextField](https://wuuster.github.io/hooklink-demo/TextField/)
- [ColumnFilter](https://wuuster.github.io/hooklink-demo/ColumnFilter/)
