# StatCard

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/StatCard/)

One number that matters, with an optional trend beneath it.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { StatCard } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function StatCardDemo({ data }: { data: UseDataSource }) {
  return (
    <div className="stats">
      <StatCard data={data} column="amount" fn="sum" title="Revenue" unit="$" trend={{ x: 'date' }} />
      <StatCard data={data} column="quantity" fn="max" title="Most items in one order" />
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| column | string | The column to summarise. |
| fn | 'sum' \| 'mean' \| 'count' \| 'min' \| 'max' | How. Default `sum`. |
| title, unit | string | The heading and a unit shown after the number. |
| trend | { x: string } | A date column. Draws a sparkline of the column over it. |
| state | UseDataViewState | Follow a shared view. |

- `mean` is shown exactly as the engine computes it, with as many decimals as the data gives. For a rounded average, read it with `useDataSummary` and format it yourself.
- The number is computed from the matching rows, so with a shared `state` it changes as filters change.
- Missing values are not drawn as zeroes. A note says how many rows had no value.

- [Sparkline](https://wuuster.github.io/hooklink-demo/Sparkline/)
- [useDataSummary](https://wuuster.github.io/hooklink-demo/useDataSummary/)
