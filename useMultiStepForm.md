# useMultiStepForm

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useMultiStepForm/)

A wizard, checkout or onboarding with steps, where each step is checked before the next.

Since 1.2.0

The position in a form with steps, with a check before a step is left. `next()` runs `validateStep` and moves on only if it says yes; a check that throws counts as no. `goTo` backwards is immediate, and forwards it checks every step on the way, in order, and stops at the first that says no. Going back (or `goTo` an earlier step) while a check is running ends that check: its answer is ignored, so a late "yes" cannot move you forward again, and a new `next()` is not held up by it.

The form's values stay in `useForm`, so going back keeps what was typed. `completed` lists the steps that passed.

## API

```ts
function useMultiStepForm<const Step extends string>(steps: readonly Step[], options?: MultiStepOptions<Step>): MultiStepForm<Step>;
```

```ts
type Step<T, Key extends string> = T extends readonly (infer Item)[] ? Key extends `${number}` ? Item : never : Key extends keyof T ? T[Key] : never;

interface MultiStepOptions<Step extends string> {
    /** Where to start. Default: the first step. */
    initialStep?: Step;
    /**
     * Called before moving forward from a step. Return `false`, or a promise of `false`, to stay.
     * Typically `(step) => form.validate(fieldsOf[step])`. A check that throws counts as `false`.
     */
    validateStep?: (step: Step, index: number) => boolean | Promise<boolean>;
}

interface MultiStepForm<Step extends string> {
    step: Step;
    index: number;
    count: number;
    isFirst: boolean;
    isLast: boolean;
    /** Steps that passed `validateStep` and were left behind, in order. */
    completed: readonly Step[];
    /** A step is being checked. Further `next` and `goTo` forwards are ignored until it finishes; going back ends the check, and its answer is ignored. */
    checking: boolean;
    /** Checks this step, then moves on. Resolves to whether it moved. On the last step it checks and stays. */
    next: () => Promise<boolean>;
    back: () => void;
    /** Backwards at once. Forwards, every step on the way is checked in order, and it stops at the first that says no. */
    goTo: (step: Step) => Promise<boolean>;
}
```

## Example

```tsx
import { useForm, useMultiStepForm } from '@koiwu/react-hooklink';

const steps = ['account', 'payment', 'review'] as const;
const fieldsOf = { account: ['email'], payment: ['card'], review: [] } as const;

export default function MultiStepDemo() {
  const form = useForm({
    initialValues: { email: '', card: '' },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
      card: { validate: (value) => (String(value).length >= 4 ? undefined : 'Enter at least 4 digits') },
    },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
    },
  });
  const wizard = useMultiStepForm(steps, {
    validateStep: (step) => form.validate([...fieldsOf[step]]),
  });

  return (
    <>
      <form {...form.formProps}>
        <p aria-live="polite">
          Step {wizard.index + 1} of {wizard.count}: {wizard.step}
        </p>
        {wizard.step === 'account' && (
          <div className="row">
            <label>
              Email <input type="email" {...form.field('email')} />
            </label>
            <span className="error" {...form.errorProps('email')}>{form.errors.email}</span>
          </div>
        )}
        {wizard.step === 'payment' && (
          <div className="row">
            <label>
              Card <input inputMode="numeric" {...form.field('card')} />
            </label>
            <span className="error" {...form.errorProps('card')}>{form.errors.card}</span>
          </div>
        )}
        {wizard.step === 'review' && <p>Ready to place the order.</p>}
        <div className="row">
          <button type="button" onClick={wizard.back} disabled={wizard.isFirst}>
            Back
          </button>
          {wizard.isLast ? (
            <button>Place order</button>
          ) : (
            <button type="button" onClick={() => void wizard.next()} disabled={wizard.checking}>
              Next
            </button>
          )}
        </div>
      </form>
    </>
  );
}
```

- The values stay in `useForm`, so going back keeps what was typed.
- Going back while a check runs ends that check, so a late "yes" cannot move you forward again.

- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
- [useValidation](https://wuuster.github.io/hooklink-demo/useValidation/)
