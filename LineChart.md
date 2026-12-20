# LineChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/LineChart/)

A measure over time. Rows are grouped into buckets, so the chart never draws more points than it has pixels.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { LineChart } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function LineChartDemo({ data }: { data: UseDataSource }) {
  return <LineChart data={data} label="Revenue over time" x="date" y="amount" buckets={48} height={260} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| label | string | The chart's name. Required. |
| x | string | The date or number column for the axis. |
| y | string \| string[] | The column or columns to plot, up to eight series. They share one scale, so use columns that do. |
| buckets | number | How many points. More is finer. |
| area | boolean | Fill under the line. `AreaChart` is the same with this on. |
| state | UseDataViewState | Choosing a range filters the shared view. |

- Choose a range by clicking its two ends, or by typing them in the From and To fields beneath the chart. The range becomes a filter on the shared view. There is no zoom by drag.
- Two lines on one axis only work if they are the same kind of number. For different scales use two charts.
- The x column must be typed `date` or a number type: say so in the options of `useDataSource`.

- [AreaChart](https://wuuster.github.io/hooklink-demo/AreaChart/)
- [Sparkline](https://wuuster.github.io/hooklink-demo/Sparkline/)
- [CandlestickChart](https://wuuster.github.io/hooklink-demo/CandlestickChart/)
