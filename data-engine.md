# Data engine

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/data-engine/)

It reads a file in pieces in a Web Worker, and React hooks give you one page of rows at a time. It sits under the table and charts, and is useful without them.

- The default `memoryBudget` is 256 MB for indexes, columns and edits. This budget applies to working memory, so it is different from the file size. If a query raises `MemoryBudgetError`, request fewer columns or simplify the query.
- Big files stay on disk. The worker keeps only where each record starts, decodes the rows you ask for, and builds a typed column only when a sort, filter or sum needs one.
- Nothing is rounded. A `decimal` column sorts, filters and sums exactly, up to 38 digits, so `9007199254740993.0001` stays `9007199254740993.0001`.
- Your file is never changed. Edits are an overlay with undo and redo, and export writes a new file, streamed.
- It refuses instead of crashing. Everything the engine builds counts against a memory budget, and a request that would pass it is refused before anything is allocated.
- No dependencies. React is an optional peer (18 or 19); the engine does not use it.

## A file in a table

```tsx
import { useState } from 'react';
import { useDataSource, useDataView, useDataViewState } from '@koiwu/react-hooklink-data/react';

export function FileTable() {
  const [files, setFiles] = useState<File[]>([]);
  const data = useDataSource(files);
  const state = useDataViewState({ pageSize: 50 });
  const view = useDataView(data, state.query, { offset: state.offset, limit: state.pageSize });
  const { status, progress } = data.snapshot;

  return (
    <>
      <input type="file" multiple aria-label="Choose files" onChange={(event) => setFiles(Array.from(event.target.files ?? []))} />
      {status === 'opening' && <p role="status">Reading {Math.round(progress * 100)}%</p>}
      <p>{view.columns.join(', ')}</p>
    </>
  );
}
```

## Files and column types

CSV with quotes and embedded newlines, TSV, NDJSON and JSON arrays of objects. Several files can be separate sources or joined. Columns can be `text`, `number`, `integer`, `decimal`, `boolean` or `date`; a date alone is never shifted by a time zone. Records that cannot be read are left out and counted.

## Measured speed

On one laptop (Apple M4), in headless Chromium, Firefox and WebKit, for a 100 MB CSV of 872,000 rows with twelve columns. The slowest of the three is shown.

| What | Time |
| --- | --- |
| First rows on screen | 24 ms |
| Whole file indexed | 0.3 s |
| Change page | 1 ms |
| Sort 872,000 rows by a number | 0.8 s |
| Sort by a text column, locale order | 2.2 s |
| Filter by a range | 13 ms |
| Exact sum of a decimal column | 1.0 s |
| Cancel a running request | 13 ms |
| 10,000 edits in one call | 88 ms |

Not measured yet: real desktop Safari (WebKit here is Playwright's build), phones, and slower laptops. Do not read these numbers as a promise for those.

## Entry points

| Import | What it holds |
| --- | --- |
| `@koiwu/react-hooklink-data` | `createDataSource`, which starts the worker, plus the types and errors. About 2.8 KB gzipped. |
| `@koiwu/react-hooklink-data/react` | The hooks: `useDataSource`, `useDataView`, `useDataSummary`, `useDataHistory` and `useDataViewState`. |
| `@koiwu/react-hooklink-data/engine` | The same engine in the calling thread, for tests, Node scripts and small data. |
