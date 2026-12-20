# useDataSummary

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataSummary/)

The numbers for one column: how many values, how many are missing, the smallest, the largest, the mean and the sum.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useDataSummary, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataSummaryDemo({ data }: { data: UseDataSource }) {
  const { stats } = useDataSummary(data, 'amount');
  if (!stats) return <p>Reading…</p>;
  return <p>{stats.count.toLocaleString()} orders, from {stats.min} to {stats.max}, mean {Number(stats.mean).toFixed(2)}, total {Number(stats.sum).toLocaleString()}.</p>;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| column | string \| null | Which column. `null` waits. |
| query | Query | Only these rows. Default all. |
| options.unique | boolean | Also count distinct values. It costs more. |
| returns | UseDataSummary | `stats`, `loading`, `stale`, `error`. |

- Sums are exact for integers and decimals, and compensated for floating-point numbers.
- Values come back as text (`"1090236.91"`), so large and precise numbers are not damaged on the way.
- For several columns at once use `useDataSummaries`: one pass over the file instead of many.

- [useDataSummaries](https://wuuster.github.io/hooklink-demo/useDataSummaries/)
- [StatCard](https://wuuster.github.io/hooklink-demo/StatCard/)
