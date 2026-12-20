# AreaChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/AreaChart/)

The same as `LineChart` with the area filled, which suits totals and volumes.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { AreaChart } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function AreaChartDemo({ data }: { data: UseDataSource }) {
  return <AreaChart data={data} label="Items sold over time" x="date" y="quantity" buckets={48} height={240} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data, label, x, y |  | As for `LineChart`. |
| buckets | number | How many points. |
| state | UseDataViewState | Share a view. |

- Use an area when the amount under the line means something (items sold, load), and a line when only the shape matters.

- [LineChart](https://wuuster.github.io/hooklink-demo/LineChart/)
- [Sparkline](https://wuuster.github.io/hooklink-demo/Sparkline/)
