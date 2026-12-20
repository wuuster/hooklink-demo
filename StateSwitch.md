# StateSwitch

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/StateSwitch/)

A switch with more than two states, such as Off, Auto and On.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { StateSwitch } from '@koiwu/react-hooklink-ui/forms';

export function StateSwitchDemo() {
  const [mode, setMode] = useState('auto');
  return (
    <StateSwitch
      label="Heating"
      hint={`Mode: ${mode}`}
      options={[{ value: 'off', label: 'Off' }, { value: 'auto', label: 'Auto' }, { value: 'on', label: 'On' }]}
      value={mode}
      onValueChange={setMode}
    />
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| options | { value: string; label: ReactNode }[] | Two to seven states. Fewer or more throws a `RangeError`. |
| value, onValueChange | string | The value when not bound. |

- The `switch` role has only on and off, so this is a labelled group of radio buttons drawn as a track. Arrow keys move between states and Tab leaves the group in one step.
- The thumb is placed by CSS from `data-count` and `data-index`: no inline style and no measuring. With reduced motion it jumps instead of sliding.

- [Switch](https://wuuster.github.io/hooklink-demo/Switch/)
- [RadioGroup](https://wuuster.github.io/hooklink-demo/RadioGroup/)
