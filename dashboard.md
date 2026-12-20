# Dashboard

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/dashboard/)

Stat cards, charts and a table that narrow together, on a sample you can grow to 500,000 rows or on a file of your own.

## How it is put together

- One `useDataSource` opens the file in a Web Worker. Nothing is uploaded, and the page stays responsive while it is read.
- One `useDataViewState` holds the sort, filters, search and page. It is passed to every chart and to the table, so a click on a bar becomes a filter that every other part reads.
- The charts and the table never hold rows. They ask the worker for totals, bins and a window of rows, so the cost does not grow with the file.
- The code above picks columns by name and then by type, so the same dashboard fits a file it has never seen. Open a CSV of your own at the top of the page to try it.

## Using it in your own app

```tsx
import { useDataSource, useDataViewState } from '@koiwu/react-hooklink-data/react';
import { BarChart } from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/charts.css';
import '@koiwu/react-hooklink-ui/table.css';

export function Report({ files }: { files: File[] }) {
  const data = useDataSource(files, { columns: { amount: 'number', date: 'date' } });
  const state = useDataViewState();
  return (
    <>
      <BarChart data={data} state={state} label="Amount by city" groupBy="city" measures={[{ column: 'amount', fn: 'sum' }]} />
      <DataTable data={data} state={state} label="Orders" />
    </>
  );
}
```
