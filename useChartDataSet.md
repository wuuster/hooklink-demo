# useChartDataSet

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useChartDataSet/)

Like `useChartData`, but for a list of charts, read together in one pass.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useMemo } from 'react';
import { useChartDataSet, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseChartDataSetDemo({ data }: { data: UseDataSource }) {
  const specs = useMemo(
    () => [
      { kind: 'histogram' as const, column: 'amount', bins: 10 },
      { kind: 'series' as const, x: 'date', y: 'amount', buckets: 12 },
    ],
    [],
  );
  const { charts } = useChartDataSet(data, specs);
  return <p>{charts ? charts.map((chart) => chart.kind).join(' and ') + ' were computed in one pass.' : 'Reading…'}</p>;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| specs | ChartSpec[] | The charts. Memoise the array. |
| query | Query | Only these rows. |
| returns | { charts, loading, stale, error } | `charts` is in the order of `specs`. |

- A dashboard of eight charts over a large file reads it once, not eight times.

- [useChartData](https://wuuster.github.io/hooklink-demo/useChartData/)
- [useDataGroups](https://wuuster.github.io/hooklink-demo/useDataGroups/)
