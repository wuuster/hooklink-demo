# ColumnFilter

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/ColumnFilter/)

The control for one column's filter. `DataTable` and `DataFilters` are built from it.

Import from @koiwu/react-hooklink-ui/table with @koiwu/react-hooklink-ui/table.css

```tsx
import { ColumnFilter } from '@koiwu/react-hooklink-ui/table';
import { useDataViewState, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function ColumnFilterDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState();
  const amount = data.snapshot.columns.find((column) => column.key === 'quantity');
  if (!amount) return <p>Waiting for the file…</p>;
  return (
    <div className="stack">
      <ColumnFilter column={amount} header="Quantity" filter={state.filters.find((f) => f.column === 'quantity')} onChange={(filter) => state.setColumnFilter('quantity', filter)} />
      <pre className="plain">{JSON.stringify(state.filters, null, 1) || '[]'}</pre>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| column | Column | The column, from `data.snapshot.columns`. Its type decides the operators. |
| filter | Filter \| undefined | The current filter on that column. |
| onChange | (filter: Omit<Filter, 'column'> \| null) => void | Called with the new filter, or `null` to clear. |
| header | string | The name shown in the labels. |
| labels, classNames |  | Texts and classes. |

- Use it to build your own filter UI: a row of selects, a drawer, a saved-filters menu.
- Passing `null` to `onChange` clears the filter. With `state.setColumnFilter(column, filter)` it is one line to wire up.

- [DataFilters](https://wuuster.github.io/hooklink-demo/DataFilters/)
- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
