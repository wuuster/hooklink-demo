# useDataGroups

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataGroups/)

A group-by: one result per distinct value of a column, with totals of other columns.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useMemo } from 'react';
import { useDataGroups, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataGroupsDemo({ data }: { data: UseDataSource }) {
  const spec = useMemo(() => ({ groupBy: 'city', measures: [{ column: 'amount', fn: 'sum' as const }], limit: 5 }), []);
  const { groups } = useDataGroups(data, spec);
  return (
    <ol className="rows">
      {(groups ?? []).map((group) => <li key={group.key}>{group.key}: ${Math.round(Number(group.values[0])).toLocaleString()} from {group.count.toLocaleString()} orders</li>)}
    </ol>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| spec | { groupBy, measures?, limit? } | `measures` are `{ column, fn }` with `fn` of `count`, `sum`, `mean`, `min` or `max`. Memoise the object. |
| query | Query | Only these rows. |
| returns | { groups, truncated, loading, stale, error } | Each group has `key`, `count` and `values`, in the order of `measures`. |

- `BarChart` and `DonutChart` are built on this. Use it directly for a leaderboard, a pivot or a list of top customers.
- `truncated` says there were more groups than `limit`.

- [BarChart](https://wuuster.github.io/hooklink-demo/BarChart/)
- [useDataSummaries](https://wuuster.github.io/hooklink-demo/useDataSummaries/)
