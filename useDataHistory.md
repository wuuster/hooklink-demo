# useDataHistory

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useDataHistory/)

Edit cells and undo them. The edits are kept by the engine as patches; the file on disk is never changed.

Import from @koiwu/react-hooklink-data/react

```tsx
import { useDataHistory, useDataView, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseDataHistoryDemo({ data }: { data: UseDataSource }) {
  const history = useDataHistory(data);
  const view = useDataView(data, {}, { offset: 0, limit: 1, columns: ['id', 'quantity'] });
  const row = view.rows[0];
  return (
    <div className="row">
      <span>Order {row?.cells[0]}: quantity <b>{row?.cells[1]}</b></span>
      <button disabled={!row || history.busy} onClick={() => row && void history.apply([{ row: row.row, column: 'quantity', value: String(Number(row.cells[1]) + 1), expected: row.cells[1] }])}>+1</button>
      <button disabled={!history.canUndo} onClick={() => void history.undo()}>Undo</button>
      <button disabled={!history.canRedo} onClick={() => void history.redo()}>Redo</button>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. |
| returns | { count, canUndo, canRedo, busy, apply, undo, redo } | `apply(patches)` takes `{ row, column, value, expected? }`. |

- `expected` makes an edit safe: if the cell is no longer what you thought, the patch is refused instead of overwriting someone else's change.
- Export the edited data with the table's Export button, or from `data.source.export`.
- `DataTable` with `editable` uses this hook for its undo and redo.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [useDataSource](https://wuuster.github.io/hooklink-demo/useDataSource/)
