# Histogram

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Histogram/)

How values spread: many small orders and a few large ones, or an even spread.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { Histogram } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function HistogramDemo({ data }: { data: UseDataSource }) {
  return <Histogram data={data} label="Order sizes" column="amount" bins={30} height={240} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| label | string | The chart's name. Required. |
| column | string | A number column. |
| bins | number | How many bars. Default is chosen for you. |
| state | UseDataViewState | Drag a range to filter the shared view. |

- Missing and invalid values are counted and reported beneath the chart, not silently dropped.
- Choose a bin, or a range of values, to filter everything else to it.

- [ScatterChart](https://wuuster.github.io/hooklink-demo/ScatterChart/)
- [BarChart](https://wuuster.github.io/hooklink-demo/BarChart/)
- [useChartData](https://wuuster.github.io/hooklink-demo/useChartData/)
