# useDataView

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataView/)

Rows on demand. Ask for a window (offset and limit) and a query, and get those rows and the total.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useMemo } from 'react';
import { useDataView, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataViewDemo({ data }: { data: UseDataSource }) {
  const query = useMemo(() => ({ sort: [{ column: 'amount', direction: 'desc' as const }] }), []);
  const view = useDataView(data, query, { offset: 0, limit: 5, columns: ['id', 'city', 'amount'] });
  return (
    <ol className="rows">
      {view.rows.map((row) => <li key={row.id}>{row.cells.join(' · ')}</li>)}
      <li className="lnote">{view.total.toLocaleString()} rows in all{view.loading ? ', loading…' : ''}</li>
    </ol>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| query | Query | `{ sort, filters, search }`. Keep it stable (memoise it) or the hook will ask again. |
| page | { offset, limit, columns? } | Which rows, and optionally only some columns. |
| returns | UseDataView | `rows`, `total`, `columns`, `loading`, `stale`, `partial`, `error`. |

- Each row is `{ id, row, cells }`: `cells` is text, in the order of `columns`. Nothing is rounded or reformatted.
- `loading` and `stale` tell you a new answer is on its way, so you can dim the old rows instead of flashing empty.
- `partial` is true while the file is still being read: the rows come from its beginning only.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [useDataViewState](https://wuuster.github.io/hooklink-demo/useDataViewState/)
- [useDataSource](https://wuuster.github.io/hooklink-demo/useDataSource/)
