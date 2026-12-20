# useChartData

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useChartData/)

The numbers behind a chart, without drawing one. Feed them to any chart library.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useMemo } from 'react';
import { useChartData, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseChartDataDemo({ data }: { data: UseDataSource }) {
  const spec = useMemo(() => ({ kind: 'histogram' as const, column: 'amount', bins: 8 }), []);
  const { chart } = useChartData(data, spec);
  if (chart?.kind !== 'histogram') return <p>Reading…</p>;
  return (
    <ol className="rows">
      {chart.counts.map((count, i) => <li key={i}>{Math.round(chart.edges[i]!)} to {Math.round(chart.edges[i + 1]!)}: {count.toLocaleString()} orders</li>)}
    </ol>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| spec | ChartSpec \| null | One of `{ kind: 'series', x, y, buckets }`, `{ kind: 'histogram', column, bins }`, `{ kind: 'scatter', x, y, limit }` or `{ kind: 'ohlc', time, open, high, low, close, volume?, bucket, timeZone }`. Memoise it. |
| query | Query | Only these rows. |
| returns | { chart, loading, stale, error } | `chart` has a `kind` and the numbers for it. |

- The chart components of the UI package are built on this hook, so what they draw is exactly what you get.
- A series has `points` (`x`, `y`, `bucket`) and the `buckets` with their ranges.

- [useChartDataSet](https://wuuster.github.io/hooklink-demo/useChartDataSet/)
- [LineChart](https://wuuster.github.io/hooklink-demo/LineChart/)
- [Histogram](https://wuuster.github.io/hooklink-demo/Histogram/)
