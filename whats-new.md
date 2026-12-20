# What's new in 1.2

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/whats-new/)

Start with the core hooks for your own forms. Add UI for ready-made controls, or combine UI and data for interactive tables and charts.

## The three packages

| Package | Version | What it is for |
| --- | --- | --- |
| `@koiwu/react-hooklink` | 1.2.0 | Nine form hooks, including `useForm`, plus the `FormPathError` class. |
| `@koiwu/react-hooklink-ui` | 0.1.0 | Accessible form components, a data table, and charts. |
| `@koiwu/react-hooklink-data` | 0.1.0 | An engine that opens CSV, TSV, NDJSON and JSON files of 100 MB or more in a Web Worker. |

Core is stable at 1.2.0. The UI and data packages each start at 0.1.0 and their APIs may change. Install only the packages your app uses.

## Install for your use case

For hooks and custom form markup in a React 18 or 19 project, install core.

```tsx
npm install @koiwu/react-hooklink
```

For prebuilt fields, add UI and import the forms stylesheet once in your app.

```tsx
npm install @koiwu/react-hooklink-ui
```

```tsx
import { Combobox } from '@koiwu/react-hooklink-ui/forms';
import '@koiwu/react-hooklink-ui/forms.css';
```

For tables and charts, add `@koiwu/react-hooklink-data` alongside core and UI. The chart and table guides show the imports for each.

## Form hooks

Use `useForm` for values, validation and submission. Put `useField` in a child component to subscribe to a single typed path such as `address.city`. For schema validation, pass a Standard Schema library such as Zod, Valibot or ArkType.

- `useForm`, `useField`, `useFieldArray`, `useWatch` and `useFormState`
- `useValidation`, `useDirtyState`, `useAutoSave` and `useMultiStepForm`, which work without a form
- `FormPathError`, for paths that would write somewhere unsafe

Form state stays in memory. Hooklink 1.2 does not persist drafts automatically. For autosave, choose which fields to send, pass them to `useAutoSave` and supply your own save function.

## Accessibility testing

The components are checked with axe (including colour contrast and target size) in Chromium, Firefox and WebKit, in light and dark, and with automated keyboard tests. That is not a claim of conformance: automated checks find only some problems, and the page they sit in decides the rest.

## Where to go next

- [Form components](https://wuuster.github.io/hooklink-demo/components/)
- [Data table](https://wuuster.github.io/hooklink-demo/data-table/)
- [Charts](https://wuuster.github.io/hooklink-demo/charts/)
- [Dashboard](https://wuuster.github.io/hooklink-demo/dashboard/)
- [Data engine](https://wuuster.github.io/hooklink-demo/data-engine/)
- [Changelog](https://wuuster.github.io/hooklink-demo/changelog/)
