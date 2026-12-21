# Hooklink forms or React Hook Form?

[Hooklink 1.2.0](https://wuuster.github.io/koiwu/vs-react-hook-form/)

React Hook Form is mature, widely used and has a large ecosystem. If it already serves your app, keep it.

## Choose React Hook Form when

- You want a long track record, many examples and answers, and integrations from UI libraries.
- You prefer uncontrolled inputs registered on the DOM as the default.
- Your project already depends on it: switching forms libraries rarely pays for itself.

## Consider useForm when

- You already use Hooklink hooks and want forms from the same package.
- You want to pass a Standard Schema, such as Zod, straight to the hook.
- You want error messages tied to inputs and focus on the first invalid field without wiring it yourself.

- [Validate a React form with Zod](https://wuuster.github.io/koiwu/validate-form-zod/)
- [Choosing a hook](https://wuuster.github.io/koiwu/compare/)
