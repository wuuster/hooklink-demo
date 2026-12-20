# useDataSummaries

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataSummaries/)

Statistics for many columns at once, from a single pass over the file.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useDataSummaries, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataSummariesDemo({ data }: { data: UseDataSource }) {
  const { stats } = useDataSummaries(data, ['amount', 'quantity', 'rating']);
  return (
    <ul className="rows">
      {Object.entries(stats ?? {}).map(([key, s]) => <li key={key}><b>{key}</b>: {s.count.toLocaleString()} values, {s.missing} missing, mean {Number(s.mean).toFixed(2)}</li>)}
    </ul>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| columns | string[] | Up to 100 columns. Default the first 100. |
| query | Query | Only these rows. |
| options.unique | boolean | Count distinct values too. |
| returns | { stats, loading, stale, error } | `stats` is a record from column key to its numbers. |

- Use it for a profile of a file: show a row of numbers for each column the moment a file opens.
- Narrowing the `query` recomputes the numbers for just those rows.

- [useDataSummary](https://wuuster.github.io/hooklink-demo/useDataSummary/)
- [useDataGroups](https://wuuster.github.io/hooklink-demo/useDataGroups/)
