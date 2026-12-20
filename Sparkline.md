# Sparkline

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Sparkline/)

A one-line chart with no axes, small enough for a card, a list item or a table cell.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { Sparkline } from '@koiwu/react-hooklink-ui/charts';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function SparklineDemo({ data }: { data: UseDataSource }) {
  return (
    <p className="row">
      Revenue this year <Sparkline data={data} x="date" y="amount" label="Revenue over time" width={160} height={32} />
    </p>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| x, y | string | The columns. |
| label | string | The accessible name. Required, since there is no heading. |
| width, height | number | In pixels. |
| state | UseDataViewState | Narrow it, for example to one category. |

- Give each sparkline its own `useDataViewState` with a filter to draw one line per category.
- It has no visible text, so its label says what it shows and its range: “Books revenue over time”.

- [StatCard](https://wuuster.github.io/hooklink-demo/StatCard/)
- [LineChart](https://wuuster.github.io/hooklink-demo/LineChart/)
