# BarChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/BarChart/)

Group a column and measure another: total, average, count, smallest or largest. The engine does the sums, so a million rows draw as fast as a hundred.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { BarChart } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function BarChartDemo({ data }: { data: UseDataSource }) {
  return <BarChart data={data} label="Revenue by category" groupBy="category" measures={[{ column: 'amount', fn: 'sum', label: 'Revenue' }]} height={280} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| label | string | The chart's name and heading. Required. |
| groupBy | string | The column to group on. |
| measures | { column; fn; label? }[] | `fn` is `count`, `sum`, `mean`, `min` or `max`. Default is a count. |
| stacked | boolean | Stack several measures instead of placing them side by side. |
| limit, sort | number, 'value' \| 'key' \| 'none' | How many bars, and the order. |
| state | UseDataViewState | Share a view with other charts and the table. |
| height | number | In pixels. |

- With a `state`, the chart shows rows that match that view, and choosing a bar (click, or Enter on the focused bar; Shift or Ctrl adds more) adds a filter to it, so everything else narrows.
- Every chart has a “View as table” button that swaps the drawing for a real table of the same numbers.
- Bars can be reached with Tab and arrow keys, and each says its name and value. Colour is never the only way to tell series apart.

- [DonutChart](https://wuuster.github.io/hooklink-demo/DonutChart/)
- [Histogram](https://wuuster.github.io/hooklink-demo/Histogram/)
- [useDataGroups](https://wuuster.github.io/hooklink-demo/useDataGroups/)
