# FileDrop

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/FileDrop/)

A file picker that also takes drops. It checks type, size and count, and tells the person what was refused and why.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { FileDrop } from '@koiwu/react-hooklink-ui/forms';

export function FileDropDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return <FileDrop label="Attachments" hint="PNG or PDF, up to 1 MB." accept=".png,.pdf" multiple maxSize={1_000_000} files={files} onFilesChange={setFiles} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| form, name | Form<T>, Path<T> | Pass both to bind this control to a field managed by `useForm`. Omit both for a standalone control. |
| label | ReactNode | The visible label. Required: every field has one, and it is tied to the control. |
| hint | ReactNode | Help text below the control, linked with `aria-describedby`. |
| error | ReactNode | A message to show. When the field is bound to a form, its error shows here by itself. |
| files, onFilesChange | File[], (files: File[]) => void | The chosen files when not bound. |
| accept | string | Types, as for `<input accept>`: `image/*,.pdf`. |
| multiple | boolean | Allow more than one file. |
| maxSize, maxFiles | number | Limits, in bytes and in files. |
| onReject | (rejections: FileRejection[]) => void | Called with the files that were refused and the reason: `type`, `size` or `count`. |
| formatReject | (rejections, limits) => string | The message shown. Replace it to translate. |

- There is always a real button, so the picker works with a keyboard and a screen reader. Dropping is an extra, never the only way.
- Nothing is uploaded. You get `File` objects: read them, or send them wherever you like.
- `accept`, `maxSize` and `maxFiles` are checked for dropped files as well as chosen ones, and each refusal is reported through `onReject`.
- The data engine takes `File[]` directly: pass the chosen files to `useDataSource`.

- [useDataSource](https://wuuster.github.io/hooklink-demo/useDataSource/)
- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [ProgressBar](https://wuuster.github.io/hooklink-demo/ProgressBar/)
