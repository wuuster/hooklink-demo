# DonutChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/DonutChart/)

How a whole divides: rows by status, revenue by channel.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { DonutChart } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function DonutChartDemo({ data }: { data: UseDataSource }) {
  return <DonutChart data={data} label="Orders by channel" groupBy="channel" height={260} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| label | string | The chart's name. Required. |
| groupBy | string | The column to divide by. |
| measure | { column; fn: 'count' \| 'sum'; label? } | What to add up. Default a count of rows. |
| slices | number | How many slices before the rest fold into “Other”. |
| state | UseDataViewState | Share a view. |

- A donut is best for up to five slices. Past the limit the rest fold into “Other”, which keeps small slices from becoming unreadable.
- The centre shows the total. Choosing a slice (click, or Enter on the focused one; Shift or Ctrl adds more) filters a shared `state`.

- [BarChart](https://wuuster.github.io/hooklink-demo/BarChart/)
- [StatCard](https://wuuster.github.io/hooklink-demo/StatCard/)
