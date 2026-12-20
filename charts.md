# Charts

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/charts/)

Eight charts, a stat card, and a shared view that links them to the table. Drawn as SVG from numbers the worker has already reduced, so a chart of a 100 MB file is as light as a chart of a small one.

```tsx
import { useDataSource, useDataViewState } from '@koiwu/react-hooklink-data/react';
import { BarChart, Histogram, LineChart, StatCard } from '@koiwu/react-hooklink-ui/charts';
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import '@koiwu/react-hooklink-ui/forms.css';
import '@koiwu/react-hooklink-ui/table.css';
import '@koiwu/react-hooklink-ui/charts.css';

export function Sales({ files }: { files: File[] }) {
  const data = useDataSource(files, { columns: { amount: 'number', day: 'date' } });
  const state = useDataViewState({ pageSize: 25 });
  return (
    <>
      <StatCard data={data} state={state} column="amount" title="Revenue" />
      <BarChart data={data} state={state} label="Revenue by city" groupBy="city" measures={[{ column: 'amount', fn: 'sum' }]} />
      <LineChart data={data} state={state} label="Revenue by day" x="day" y="amount" />
      <Histogram data={data} state={state} label="Order sizes" column="amount" />
      <DataTable data={data} state={state} label="Orders" />
    </>
  );
}
```

| Chart | For | Choosing filters by |
| --- | --- | --- |
| `BarChart` | one bar per value of a column: a count, sum, mean, minimum or maximum; grouped or stacked | the value |
| `DonutChart` | shares of a whole; the smallest are put together as "Other" | the value |
| `LineChart`, `AreaChart` | one to eight series over a date, time or number | a range of x |
| `Histogram` | how many rows fall in each bin | a bin, or a range of values |
| `ScatterChart` | one dot per row, up to a limit | a range of x |
| `CandlestickChart` | open, high, low, close and volume per minute, hour, day, week, month or year, in a time zone you name | a range of time |
| `Sparkline`, `StatCard` | a small trend; one exact number | display only |

## Linked views

Give charts and the table the same `useDataViewState`. Choosing something in a chart adds a filter to that state, and every other chart and the table follow. A chart applies every filter except the ones on the column it lets you choose, so a bar chart filtered to one city still shows all the cities and you can change your mind.

## Big data is reduced without losing the extremes

A line over a million rows is cut into slices along x. Each keeps its first and last point and its lowest and highest value, so a spike is never averaged away, and a slice with no value is a gap, not a zero. A scatter past its limit shows an even sample that keeps the extremes of both axes, and says how many points it shows.

## Accessible by default

- Every chart has "View as table", a real `<table>` with the same numbers.
- Points can be reached with the arrow keys, Home, End and Page Up and Down, and are read aloud.
- A range is chosen by clicking its two ends, or by typing them in the "From" and "To" fields under the chart.
- The eight series colours, `--hl-chart-1` to `--hl-chart-8`, are checked for colour-blind readers on light and dark surfaces. Marks also differ in outline and a legend names every series, so colour is never the only cue.

What the charts do not do: no second value axis (draw two charts), no zoom by drag (choose a range instead), no animation, no live data feed, and no more than eight series in one chart.
