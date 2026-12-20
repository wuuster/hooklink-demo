# ScatterChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/ScatterChart/)

Two columns plotted against each other, to see whether they move together.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { ScatterChart } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function ScatterChartDemo({ data }: { data: UseDataSource }) {
  return <ScatterChart data={data} label="Amount against unit price" x="unit_price" y="amount" limit={2000} height={300} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| label | string | The chart's name. Required. |
| x, y | string | Two number columns. |
| limit | number | The most points to draw. Larger files are sampled, and the chart says so. |
| state | UseDataViewState | Share a view. |

- The sample is stated beneath the chart (“3,000 of 500,000 points”), so nobody reads a sample as the whole.
- Points can be reached from the keyboard, and the table view lists them.

- [Histogram](https://wuuster.github.io/hooklink-demo/Histogram/)
- [LineChart](https://wuuster.github.io/hooklink-demo/LineChart/)
