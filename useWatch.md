# useWatch

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useWatch/)

Showing something that depends on a form value, such as a live preview or a total.

Since 1.2.0

Reads values from a form and renders again when they change. Give it a path to watch one field, and it renders again for that field alone.

## API

```ts
function useWatch<Input extends object>(form: Form<Input>): Input;
function useWatch<Input extends object, P extends Path<Input>>(form: Form<Input>, path: P): PathValue<Input, P>;
```

```ts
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
import { useForm, useWatch } from '@koiwu/react-hooklink';

export default function WatchDemo() {
  const form = useForm({ initialValues: { name: '' } });
  const name = useWatch(form, 'name');

  return (
    <>
      <div className="row">
        <label>
          Name <input {...form.field('name')} />
        </label>
      </div>
      <p aria-live="polite">{name ? `Hello, ${name}` : 'Type your name'}</p>
    </>
  );
}
```

- Give it a path to render again for that field alone; leave the path out to follow every value.

- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
- [useField](https://wuuster.github.io/hooklink-demo/useField/)
