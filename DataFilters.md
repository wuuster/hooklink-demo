# DataFilters

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/DataFilters/)

The table's filter controls as a separate part, so you can place them in a sidebar or above a chart.

Import from @koiwu/react-hooklink-ui/table with @koiwu/react-hooklink-ui/table.css

```tsx
import { DataFilters, DataTable } from '@koiwu/react-hooklink-ui/table';
import { useDataViewState, type UseDataSource, type Filter } from '@koiwu/react-hooklink-data/react';

export function DataFiltersDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 5 });
  return (
    <div className="stack">
      <DataFilters data={data} state={state} columns={['city', 'status']} label="Filter orders" />
      <DataTable data={data} state={state} label="Filtered orders" toolbar={false} />
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | Where the columns come from. |
| state | UseDataViewState | The shared view state, from `useDataViewState`. |
| columns | string[] | Which columns to offer. Default all. |
| label | string | The group's legend. |
| labels | Partial<TableLabels> | Texts to translate. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- It reads and writes `state.filters`, so the table, the charts and anything else that takes the same `state` narrow together.
- Operators follow the column's type: a number is “at least” or “between”, a boolean is “is true”, and so on. Set the types in `useDataSource` so they fit.
- It is a `<fieldset>` with a `<legend>`, and every operator and value has its own label.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [ColumnFilter](https://wuuster.github.io/hooklink-demo/ColumnFilter/)
- [useDataViewState](https://wuuster.github.io/hooklink-demo/useDataViewState/)
