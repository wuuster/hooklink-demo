# useFieldArray

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useFieldArray/)

A list of items inside a form, such as payments or addresses, that can be added, removed and reordered.

Since 1.2.0

A list of items, such as payments. Each item has a `key` that stays with it when the list is reordered, so use that as the React `key`. Messages follow their items: remove the first payment and the message for the second stays with the second.

It also has `prepend`, `insert`, `move`, `swap` and `replace`. Replacing a list gives its items new keys and new messages.

## API

```ts
function useFieldArray<Input extends object, P extends ListPaths<Input>>(form: Form<Input>, path: P): FieldArray<ItemOf<PathValue<Input, P>>>;
```

```ts
type ListPaths<Input> = {
    [P in Path<Input>]: PathValue<Input, P> extends readonly unknown[] | undefined ? P : never;
}[Path<Input>];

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

/** The type of the value at `P` in `T`. `unknown` when `P` is only known to be a string. */
type PathValue<T, P extends string> = string extends P ? unknown : P extends `${infer Head}.${infer Rest}` ? PathValue<Step<NonNullable<T>, Head>, Rest> : Step<NonNullable<T>, P>;

type Step<T, Key extends string> = T extends readonly (infer Item)[] ? Key extends `${number}` ? Item : never : Key extends keyof T ? T[Key] : never;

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

type FormStore<Values extends object = object> = ReturnType<typeof createFormStore<Values>>;

interface FieldArray<Item> {
    items: readonly FieldArrayItem[];
    length: number;
    append: (item: Item) => void;
    prepend: (item: Item) => void;
    insert: (index: number, item: Item) => void;
    remove: (index: number) => void;
    move: (from: number, to: number) => void;
    swap: (a: number, b: number) => void;
    /** Replaces the whole list. The new items are new items: their messages and keys start over. */
    replace: (items: readonly Item[]) => void;
}

interface FieldArrayItem {
    /** Stays with the item when the list is reordered. Use it as the React `key`. */
    key: string;
    index: number;
}

type ItemOf<List> = NonNullable<List> extends readonly (infer Item)[] ? Item : never;
```

## Example

```tsx
import { useFieldArray, useForm } from '@koiwu/react-hooklink';

export default function FieldArrayDemo() {
  const form = useForm({ initialValues: { payments: [{ amount: '20' }] } });
  const payments = useFieldArray(form, 'payments');

  return (
    <>
      <form {...form.formProps}>
        {payments.items.map((item) => (
          <div className="row" key={item.key}>
            <input aria-label={`Payment ${item.index + 1}`} {...form.field(`payments.${item.index}.amount`)} />
            <button type="button" onClick={() => payments.remove(item.index)}>
              Remove payment {item.index + 1}
            </button>
          </div>
        ))}
        <div className="row">
          <button type="button" onClick={() => payments.append({ amount: '' })}>
            Add a payment
          </button>
        </div>
      </form>
    </>
  );
}
```

- Use `item.key` as the React `key`: it stays with the item when the list is reordered.
- Replacing the whole list gives its items new keys and new messages.

- [useForm](https://wuuster.github.io/hooklink-demo/useForm/)
- [useArray](https://wuuster.github.io/hooklink-demo/useArray/)
