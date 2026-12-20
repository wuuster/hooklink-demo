# Steps

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Steps/)

Shows where someone is in a process of several steps.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Steps } from '@koiwu/react-hooklink-ui/forms';

export function StepsDemo() {
  const [step, setStep] = useState(1);
  const steps = [{ label: 'Account', description: 'Your details' }, { label: 'Payment' }, { label: 'Review' }];
  return (
    <div className="stack">
      <Steps steps={steps} current={step} onStepChange={setStep} />
      <div className="row">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Next</button>
      </div>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| steps | { label: ReactNode; description?: ReactNode }[] | The steps, in order. |
| current | number | The index of the current step, from 0. |
| onStepChange | (index: number) => void | Makes finished steps clickable, so people can go back. |
| orientation | 'horizontal' \| 'vertical' | Default horizontal. |
| label, completedLabel | string | The list's name, and the text read for a finished step. |

- A `<nav>` with an ordered list: `aria-current="step"` marks the current item, and a completed step says “completed” after its name, so state is never colour alone.
- With `onStepChange`, completed steps are buttons that go back. Going forward is for your `useMultiStepForm` to allow or refuse.
- Pair it with the `useMultiStepForm` hook, which holds the step and checks each one before moving on.

- [useMultiStepForm](https://wuuster.github.io/hooklink-demo/useMultiStepForm/)
- [Pagination](https://wuuster.github.io/hooklink-demo/Pagination/)
- [ProgressBar](https://wuuster.github.io/hooklink-demo/ProgressBar/)
