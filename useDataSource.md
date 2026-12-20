# useDataSource

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataSource/)

The hook everything else starts from. Give it `File` objects and it reads them in a worker, so the page stays responsive on a file of 100 MB or more.

Import from @koiwu/react-hooklink-data/react

```tsx
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataSourceDemo({ data }: { data: UseDataSource }) {
  const { status, progress, rowCount, columns, revision } = data.snapshot;
  return (
    <dl className="facts">
      <div><dt>status</dt><dd>{status}</dd></div>
      <div><dt>progress</dt><dd>{Math.round(progress * 100)}%</dd></div>
      <div><dt>rowCount</dt><dd>{rowCount.toLocaleString()}</dd></div>
      <div><dt>revision</dt><dd>{revision}</dd></div>
      <div><dt>columns</dt><dd>{columns.map((column) => `${column.key}:${column.type}`).join(', ')}</dd></div>
    </dl>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| files | File[] \| null \| undefined | The files. `null` means none yet. |
| options.columns | Record<string, ColumnType \| ColumnSpec> | Types you know: `integer`, `number`, `decimal` (with `scale`), `boolean`, `date`, `text`. |
| options.idColumn | string | A column that identifies rows, so selections and edits survive sorting. |
| options.header, delimiter, format |  | Override what is detected. |
| options.memoryBudget | number | How much memory the engine may use. A promise about the engine, not the page. |
| returns | UseDataSource | `{ source, snapshot, switching }`. `snapshot` has `status`, `progress`, `rowCount`, `columns`, `files`, `issues`, `memory`, `revision`. |

- Every column starts as `text`. The engine looks at the first rows and puts a `suggestion` on a column, but never applies it: you decide, so a column of zip codes is not quietly turned into numbers.
- The snapshot changes while the file is read, so you can show progress and the first rows at once.
- Pass `null` or an empty list and nothing starts. Pass new files and the old source is disposed, with the new one reported as `switching`.
- The file never leaves the browser: nothing is uploaded.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [useDataView](https://wuuster.github.io/hooklink-demo/useDataView/)
- [FileDrop](https://wuuster.github.io/hooklink-demo/FileDrop/)
