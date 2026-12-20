# Slider

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Slider/)

A range input with the current value shown beside it. Use it where a rough value is fine, not where an exact number must be typed.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Slider } from '@koiwu/react-hooklink-ui/forms';

export function SliderDemo() {
  const [volume, setVolume] = useState(40);
  return <Slider label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} step={5} formatValue={(value) => `${value} percent`} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| min, max, step | number | The range and step. |
| value, onValueChange | number, (value: number) => void | The value when not bound. |
| formatValue | (value: number) => string | How the readout looks, for example `${value}%`. |
| showValue | boolean | Hide the readout. |

- It is a native `<input type="range">`: arrow keys, Home, End and Page Up and Down work, and touch dragging is the browser's.
- `formatValue` sets `aria-valuetext` too, so a screen reader says “40 percent” rather than “40”.
- If people need an exact number, pair it with a `NumberField`.

- [NumberField](https://wuuster.github.io/hooklink-demo/NumberField/)
- [ProgressBar](https://wuuster.github.io/hooklink-demo/ProgressBar/)
