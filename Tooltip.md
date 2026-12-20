# Tooltip

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Tooltip/)

A short hint on a control. It opens on hover and on focus, and Escape closes it.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { Tooltip } from '@koiwu/react-hooklink-ui/forms';

export function TooltipDemo() {
  return (
    <Tooltip content="Saves the form without sending it" placement="bottom">
      {(trigger) => <button type="button" {...trigger}>Save draft</button>}
    </Tooltip>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| content | ReactNode | The text. Keep it short and never put anything essential or interactive in it. |
| children | (trigger) => ReactNode | A function that receives props to spread on your trigger element. |
| placement | 'top' \| 'bottom' \| 'start' \| 'end' | Where it appears. |
| delay | number | Milliseconds before it opens on hover. |
| open, onOpenChange | boolean, (open: boolean) => void | Control it yourself. |

- Spread the trigger props on the element: `<button {...trigger}>`. They add `aria-describedby` and the hover and focus handlers.
- It stays open while the pointer is over it (WCAG 1.4.13), and Escape dismisses it without moving focus.
- A tooltip is for supplementary text. A control's name must not live only in a tooltip, and touch users cannot hover.

- [Field](https://wuuster.github.io/hooklink-demo/Field/)
- [ProgressBar](https://wuuster.github.io/hooklink-demo/ProgressBar/)
