# ProgressBar

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/ProgressBar/)

Shows how far something has got, with a name so it is not just a moving bar.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { useInterval } from '@koiwu/react-hooklink';
import { ProgressBar } from '@koiwu/react-hooklink-ui/forms';

export function ProgressBarDemo() {
  const [value, setValue] = useState(10);
  useInterval(() => setValue((n) => (n >= 100 ? 0 : n + 5)), 250);
  return (
    <div className="stack">
      <ProgressBar label="Uploading report.pdf" value={value} />
      <ProgressBar label="Preparing" />
      <ProgressBar label="Files" value={3} max={12} formatValue={(n, max) => `${n} of ${max} files`} />
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| label | ReactNode | What is progressing: “Uploading report.pdf”. |
| value, max | number | Omit `value` for an indeterminate bar. |
| formatValue | (value: number, max: number) => string | The readout. Default a percentage. |
| showValue | boolean | Hide the readout. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- It is a native `<progress>` with a visible `<label>`, so its name and value are exposed by the browser. Leave out `value` and it is indeterminate.
- Screen readers do not announce every change of a progress bar. For a long task, also announce milestones through `useAnnouncer`.
- With reduced motion, the indeterminate bar shows stripes instead of sliding.

- [Skeleton](https://wuuster.github.io/hooklink-demo/Skeleton/)
- [FileDrop](https://wuuster.github.io/hooklink-demo/FileDrop/)
