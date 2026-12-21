# Validate a React form with Zod

[Hooklink 1.2.0](https://wuuster.github.io/koiwu/validate-form-zod/)

Give useForm a schema. It accepts anything that follows Standard Schema, so Zod needs no adapter.

```sh
npm install @koiwu/react-hooklink zod
```

```tsx
import { useForm } from '@koiwu/react-hooklink';
import { z } from 'zod';

const schema = z.object({
  email: z.email('Enter an email address'),
  name: z.string().min(2, 'Use at least 2 characters'),
});

export function SignUp() {
  const form = useForm({
    initialValues: { email: '', name: '' },
    schema,
    onSubmit: (values) => console.log(values),
  });

  return (
    <form {...form.formProps}>
      <label>
        Name
        <input {...form.field('name')} />
      </label>
      <p {...form.errorProps('name')}>{form.errors.name}</p>
      <label>
        Email
        <input type="email" {...form.field('email')} />
      </label>
      <p {...form.errorProps('email')}>{form.errors.email}</p>
      <button type="submit">Sign up</button>
    </form>
  );
}
```

Spread `form.formProps` on the form. `form.field` ties each input to its message with `aria-describedby`, and a submit that fails focuses the first invalid field. `onSubmit` receives the schema output type.

- [Hooklink forms or React Hook Form?](https://wuuster.github.io/koiwu/vs-react-hook-form/)
- [Recipes](https://wuuster.github.io/koiwu/recipes/)
