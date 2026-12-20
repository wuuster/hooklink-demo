# useForm

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useForm/)

A form with validation and a submit, where you keep your own markup. It keeps state outside React, so typing in one field renders only the component that reads it.

Since 1.2.0

Takes the initial values and, if you like, a schema, checks for single fields and an `onSubmit`. `form.field(path)` gives the props for an input: `name`, `id`, `value`, `onChange` (it takes an event or a value), `onBlur`, a `ref` (so a failed submit can focus the first invalid field in page order) and, while the field shows a message, `aria-invalid` and `aria-describedby`. Spread `form.errorProps(path)` on the element that shows the message, and `form.formProps` on the `<form>`.

Details worth knowing:

- **Checking order.** A field's own `validate` runs first, then the schema's issues for that field, then `validateAsync`, and only if the others found nothing. `fields` keys may use `*` for each item of a list: `'payments.*.amount'`.
- **Late answers.** Each field's checks are numbered, and a late answer for an older value is dropped. A message you set by hand with `setError` while a check was running is kept: the check never replaces something newer than itself, whether it checks one field or the whole form, and while it stands the check (and so a submit) does not pass. A required-field message is shown for a field the values do not have yet, too. Submitting checks everything again and ignores earlier checks that are still running.
- **Submitting.** One submit runs at a time. If a field is invalid, `onSubmit` is not called and the first invalid field gets focus. `onSubmit` may return `{ errors, formError }` to show what the server said. A server message appears only on a field that has not changed since the submit; messages for fields that changed are dropped and counted in `form.droppedErrors`, with a message for the form. If `onSubmit` throws, `form.submitError` holds what it threw. `signal` aborts when the form unmounts or is reset.
- **Resetting.** `form.reset()` and `form.reset(values)` clear everything, and `form.resetField(path)` one field. New `initialValues` are ignored unless you pass `reinitialize: true`, which takes them in without overwriting fields that were edited.

## API

```ts
function useForm<Input extends object, Output = Input>(options: FormOptions<Input, Output>): Form<Input>;
```

```ts
interface FormOptions<Input extends object, Output = Input> {
    initialValues: Input;
    /** Any Standard Schema: Zod, Valibot, ArkType and others. Fields hold its input type; `onSubmit` gets its output type. */
    schema?: StandardSchema<Input, Output>;
    /**
     * Checks for single fields, by path. Use `*` for each item of a list, as in `'payments.*.amount'`.
     * A field's own checks run before the schema, and a sync message skips the async check.
     */
    fields?: Readonly<Record<string, FieldRules<Input>>>;
    /** When a field is checked: `'blur'` (default; then on every change once it shows an error), `'change'` or `'submit'`. */
    validateOn?: ValidateOn;
    onSubmit?: (values: Output, context: {
        signal: AbortSignal;
    }) => void | SubmitResult | Promise<void | SubmitResult>;
    /** Take new `initialValues` in when they change, keeping fields that were edited. Default: ignore them. */
    reinitialize?: boolean;
    messages?: FormMessages;
    /** A name for this form in developer tools. Only counts are reported, never values or messages. */
    label?: string;
}

interface StandardSchema<Input = unknown, Output = Input> {
    readonly '~standard': {
        readonly version: 1;
        readonly vendor: string;
        readonly validate: (value: unknown) => StandardResult<Output> | Promise<StandardResult<Output>>;
        readonly types?: {
            readonly input: Input;
            readonly output: Output;
        } | undefined;
    };
}

type StandardResult<Output> = {
    readonly value: Output;
    readonly issues?: undefined;
} | {
    readonly issues: readonly StandardIssue[];
};

interface StandardIssue {
    readonly message: string;
    readonly path?: readonly (PropertyKey | {
        readonly key: PropertyKey;
    })[] | undefined;
}

interface FieldRules<Values = unknown> {
    /** Checked first, and at once. Return a message when the value is not acceptable. */
    validate?: (value: unknown, values: Values) => string | undefined | void;
    /** Checked only when the other checks pass. Its `signal` is aborted when a newer check starts. */
    validateAsync?: (value: unknown, values: Values, signal: AbortSignal) => Promise<string | undefined | void>;
}

type ValidateOn = 'change' | 'blur' | 'submit';

interface SubmitResult {
    /** Messages from the server, by field path. They show only where the field has not changed since the submit. */
    errors?: Readonly<Record<string, string>>;
    /** A message about the form as a whole. */
    formError?: string;
}

interface FormMessages {
    /** Shown when a check throws or rejects: a check that could not run never counts as passing. */
    validationFailed?: string;
    /** Shown when some server errors no longer apply because their fields changed. */
    staleErrors?: (count: number) => string;
}

interface Form<Input extends object> {
    /** The messages by field path, such as `errors['payments.0.amount']`. */
    readonly errors: Readonly<Record<string, string>>;
    readonly submitting: boolean;
    readonly submitCount: number;
    /** A message about the form as a whole. */
    readonly formError: string | undefined;
    /** What `onSubmit` threw, if it threw. */
    readonly submitError: unknown;
    /** Server messages left out because their fields changed after the submit. */
    readonly droppedErrors: number;
    /** Spread on the `<form>`. */
    readonly formProps: {
        onSubmit: (event?: FormEvent) => void;
        noValidate: true;
    };
    /**
     * Props for an input. The component that calls this renders again when the fields it
     * reads change, so use `useField` in a small component for large forms.
     */
    field: <P extends Path<Input>>(path: P, options?: FieldOptions) => FieldProps;
    /** Spread on the element that shows the field's message. It is the target of the input's `aria-describedby`. */
    errorProps: (path: Path<Input>) => ErrorProps;
    getValues: () => Input;
    getValue: <P extends Path<Input>>(path: P) => PathValue<Input, P>;
    setValue: <P extends Path<Input>>(path: P, value: PathValue<Input, P>) => void;
    setError: (path: Path<Input>, message: string | undefined) => void;
    /** Checks the given fields, or all of them, and focuses the first invalid one. Resolves to whether all passed. */
    validate: (paths?: readonly Path<Input>[]) => Promise<boolean>;
    /** Checks everything, then calls `onSubmit`. One submit runs at a time. Resolves to whether it went through. */
    submit: () => Promise<boolean>;
    reset: (values?: Input) => void;
    resetField: (path: Path<Input>) => void;
    focus: (path: Path<Input>) => boolean;
    /** The `id` of the input that `field(path)` gives, for a label's `htmlFor` or a link to the field. */
    fieldId: (path: Path<Input>) => string;
    isDirty: (path?: Path<Input>) => boolean;
    /** @internal Shared with `useField`, `useWatch` and `useFieldArray`. */
    readonly store: FormStore<Input>;
    /** @internal */
    readonly idBase: string;
}

/**
 * Every path to a field of `T`, such as `'address.city'` or `'payments.0.amount'`.
 * Past `Depth` levels (default 8) it falls back to `string`, which keeps the
 * type checker fast for very large or recursive types.
 */
type Path<T, Depth extends number = 8> = [Depth] extends [never] ? string : 0 extends 1 & T ? string : T extends Leaf ? never : T extends readonly (infer Item)[] ? `${number}` | (Item extends Leaf ? never : `${number}.${Path<Item, Down[Depth]>}`) : {
    [Key in keyof T & string]: NonNullable<T[Key]> extends Leaf ? Key : Key | `${Key}.${Path<NonNullable<T[Key]>, Down[Depth]>}`;
}[keyof T & string];

/** A value that has no fields of its own to name in a path. */
type Leaf = string | number | boolean | bigint | symbol | null | undefined | Date | Blob | ((...args: never[]) => unknown);

type Down = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

interface FieldOptions {
    /** `'checkbox'` gives `checked` (a boolean); `'radio'` gives `checked` for the `value` below. */
    type?: 'checkbox' | 'radio';
    /** For a radio: the value this radio stands for. */
    value?: string;
    /** Keep a number instead of text. An empty field becomes `undefined`. Money should stay text. */
    valueAsNumber?: boolean;
}

interface FieldProps {
    id: string;
    name: string;
    value?: string | readonly string[];
    checked?: boolean;
    /** Takes an event from an input, or a value. */
    onChange: (eventOrValue: unknown) => void;
    onBlur: () => void;
    ref: (element: HTMLElement | null) => void;
    'aria-invalid'?: true;
    'aria-describedby'?: string;
}

interface ErrorProps {
    id: string;
    'aria-live': 'polite';
}

/** The type of the value at `P` in `T`. `unknown` when `P` is only known to be a string. */
type PathValue<T, P extends string> = string extends P ? unknown : P extends `${infer Head}.${infer Rest}` ? PathValue<Step<NonNullable<T>, Head>, Rest> : Step<NonNullable<T>, P>;

type Step<T, Key extends string> = T extends readonly (infer Item)[] ? Key extends `${number}` ? Item : never : Key extends keyof T ? T[Key] : never;

type FormStore<Values extends object = object> = ReturnType<typeof createFormStore<Values>>;
```

## Example

```tsx
import { useState } from 'react';
import { useForm } from '@koiwu/react-hooklink';

export default function FormDemo() {
  const [sent, setSent] = useState('');
  const form = useForm({
    initialValues: { email: '', agree: false },
    fields: {
      email: { validate: (value) => (String(value).includes('@') ? undefined : 'Enter an email address') },
      agree: { validate: (value) => (value ? undefined : 'Tick the box to continue') },
    },
    onSubmit: async (values) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSent(`Signed up ${values.email}`);
    },
  });

  return (
    <>
      <form {...form.formProps}>
        <div className="row">
          <label>
            Email <input type="email" {...form.field('email')} />
          </label>
        </div>
        <p className="error" {...form.errorProps('email')}>{form.errors.email}</p>
        <div className="row">
          <label>
            <input type="checkbox" {...form.field('agree', { type: 'checkbox' })} />I agree
          </label>
        </div>
        <p className="error" {...form.errorProps('agree')}>{form.errors.agree}</p>
        <div className="row">
          <button disabled={form.submitting}>{form.submitting ? 'Sending…' : 'Sign up'}</button>
        </div>
        <p role="status">{sent}</p>
      </form>
    </>
  );
}
```

- Form values live in memory. Reloading resets them to the initial values. For autosave, pass the fields you want to save and your own save function to `useAutoSave`.
- Paths and values are typed from your initial values; an invalid path is a compile error.
- A check that throws or rejects counts as a failure, never as a pass.
- Nothing about a value or a message is sent to the inspector.
- For ready-made inputs bound to a form, see the components in `@koiwu/react-hooklink-ui`.

- [useField](https://wuuster.github.io/hooklink-demo/useField/)
- [useFieldArray](https://wuuster.github.io/hooklink-demo/useFieldArray/)
- [useFormState](https://wuuster.github.io/hooklink-demo/useFormState/)
- [useMultiStepForm](https://wuuster.github.io/hooklink-demo/useMultiStepForm/)
- [useAutoSave](https://wuuster.github.io/hooklink-demo/useAutoSave/)
