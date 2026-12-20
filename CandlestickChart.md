# CandlestickChart

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/CandlestickChart/)

Open, high, low, close and volume, one candle for each day, week or month.

Import from @koiwu/react-hooklink-ui/charts with @koiwu/react-hooklink-ui/charts.css

```tsx
import { useMemo } from 'react';
import { CandlestickChart } from '@koiwu/react-hooklink-ui/charts';
import { useDataSource } from '@koiwu/react-hooklink-data/react';

export function CandlestickChartDemo() {
  // makeStocks() builds a CSV File of prices for this page. Use your own file here.
  const file = useMemo(() => makeStocks(), []);
  const prices = useDataSource([file], { columns: stockColumns });
  return <CandlestickChart data={prices} label="Share price" time="time" open="open" high="high" low="low" close="close" volume="volume" bucket="week" timeZone="UTC" height={320} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | A source of rows in time order. |
| label | string | The chart's name. Required. |
| time, open, high, low, close | string | The columns. `time` must be typed `date`. |
| volume | string | An optional column drawn as bars beneath. |
| bucket | 'minute' \| 'hour' \| 'day' \| 'week' \| 'month' \| 'year' | One candle per period. Weeks start on Monday. |
| timeZone | string | Where a day begins, for example `America/New_York`. |

- A candle's open is the earliest row's open and its close the latest row's close in the period, so rows must be in time order.
- A falling candle is hollow, so up and down differ by shape as well as colour.

- [LineChart](https://wuuster.github.io/hooklink-demo/LineChart/)
- [useChartData](https://wuuster.github.io/hooklink-demo/useChartData/)
