# DataTable

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/DataTable/)

Explore large files in a React table. Sort, filter, search and edit rows in a Web Worker, then export the result without changing the original file.

Import from @koiwu/react-hooklink-ui/table with @koiwu/react-hooklink-ui/table.css

```tsx
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import { type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function DataTableDemo({ data }: { data: UseDataSource }) {
  return <DataTable data={data} label="Orders" initialState={{ pageSize: 8 }} />;
}
```

| Name | Type | Description |
| --- | --- | --- |
| data | UseDataSource | From `useDataSource`. The table reads rows from it as they are needed. |
| label | string | The table's accessible name. Required. |
| mode | 'pages' \| 'scroll' | Pages with a pager (default), or one long scroll that draws only the rows in view. |
| columns | Record<string, ColumnConfig> | Per column: `header`, `width`, `align`, `render`, `editable`, `validate`, `sortable`, `filterable`, `hidden`, `pinned`. |
| state, initialState | UseDataViewState, options | Share the view with other parts, or set the first page size, sort, filters and search. |
| editable, selectable | boolean | Edit cells, with undo and redo; pick rows. |
| toolbar | boolean \| { search, filters, columns, export } | Which tools to show. |
| columnState, onColumnStateChange | ColumnState | Control which columns are hidden, pinned and how wide. |
| pageSizes, rowHeight, exportName, labels |  | Page sizes, row height for scroll mode, the export file name, and every text to translate. |

- Click a header to sort and shift-click to add a second sort. Each header has a sort state that is announced.
- `render` receives the cell's text and the row. Nothing is reformatted for you: a number in the file is the same text on screen, so you decide how money or dates look.
- Edits are kept by the engine as patches, not written to the file. Undo and redo are in the toolbar and on Ctrl or Command with Z (add Shift for redo).
- Scroll mode draws only the rows in view. Above about 250,000 rows the scroll bar is mapped to the rows in proportion, because browsers cap how tall a scroll area can be.
- `editable` turns it into a grid with one tab stop: arrow keys move between cells, Enter or F2 edits, Escape cancels, Home and End jump along a row. A table that is not editable is read with the usual table commands.
- One polite message is announced half a second after changes stop: “Sorted by amount, ascending. 1,240,000 rows”.

- [useDataSource](https://wuuster.github.io/hooklink-demo/useDataSource/)
- [DataFilters](https://wuuster.github.io/hooklink-demo/DataFilters/)
- [Pagination](https://wuuster.github.io/hooklink-demo/Pagination/)
- [useDataViewState](https://wuuster.github.io/hooklink-demo/useDataViewState/)
