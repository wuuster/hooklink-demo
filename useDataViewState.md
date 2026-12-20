# useDataViewState

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataViewState/)

The state of a view: what is sorted, filtered and searched, which page, and which rows are picked. Pass it to every part that should agree.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useDataViewState } from '@koiwu/react-hooklink-data/react';

export function UseDataViewStateDemo() {
  const state = useDataViewState({ pageSize: 10 });
  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => state.toggleSort('amount')}>Sort by amount</button>
        <button onClick={() => state.setColumnFilter('city', { op: 'equals', value: 'Paris' })}>Only Paris</button>
        <button onClick={() => state.setSearch('Customer 1')}>Search “Customer 1”</button>
        <button onClick={state.reset}>Reset</button>
      </div>
      <pre className="plain">{JSON.stringify(state.query, null, 1)}</pre>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| options | { pageSize?, sort?, filters?, search? } | The starting state. |
| query | Query | The current sort, filters and search, ready to pass to the engine. |
| page, setPage, pageSize, setPageSize |  | Paging. |
| sort, setSort, toggleSort |  | Sorting; `toggleSort(column, { additive })` for header clicks. |
| filters, setFilters, setColumnFilter |  | Filters. |
| search, setSearch, reset |  | Search, and a reset of everything. |
| selection, toggleSelected, selectAll, clearSelection |  | Picking rows, including “all matching”. |

- It is plain state with no data in it. Charts, the table and `DataFilters` read `state.query` and write filters, so one hook lets them all narrow together.
- `selection.all` means every row that matches is selected, even those never loaded: the engine counts them.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [DataFilters](https://wuuster.github.io/hooklink-demo/DataFilters/)
- [useSavedView](https://wuuster.github.io/hooklink-demo/useSavedView/)
