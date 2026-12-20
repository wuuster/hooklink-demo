# Data table

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/data-table/)

Explore large files in a React table. Sort, filter, search and edit rows in a Web Worker, then export the result without changing the original file.

```tsx
import { useDataSource } from '@koiwu/react-hooklink-data/react';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/forms.css';
import '@koiwu/react-hooklink-ui/table.css';

export function Orders({ files }: { files: File[] }) {
  const data = useDataSource(files);
  return <DataTable data={data} label="Orders" />;
}
```

It is a plain `<table>` with `aria-rowcount` and `aria-rowindex`, so the whole file is described to a screen reader even though only a page of it is drawn. Pass `editable` and it becomes a grid with one tab stop and the arrow keys.

## What it does

- Pages, or scrolling through every row. The scroll bar is scaled above about 250,000 rows so it stays inside what browsers allow.
- Sorts by several columns, filters by column in the way its type allows, and searches.
- Shows, hides, resizes and pins columns.
- Chooses rows: a page, or everything a filter matches, kept as "all except these".
- Edits cells with checks for the column's type and your own rules, with undo and redo. The file is never changed.
- Copies and exports the rows a question matches.
- Has states for no file, reading, no rows, no matches, records left out and errors. Changes are announced once, after they settle.

## Filters outside the table

`DataFilters` shows the same filters somewhere else on the page. Give it and the table the same `useDataViewState` and they share one question.

It needs `@koiwu/react-hooklink-data`, as a separate import, so a site that only uses forms does not carry the table.
