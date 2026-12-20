# useSavedView

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useSavedView/)

Remembers how someone had the table set up, so it is the same when they come back.

Import from @koiwu/react-hooklink-data/react

```tsx
import { DataTable } from '@koiwu/react-hooklink-ui/table';
import { useDataViewState, useSavedView, type UseDataSource } from '@koiwu/react-hooklink-data/react';

export function UseSavedViewDemo({ data }: { data: UseDataSource }) {
  const state = useDataViewState({ pageSize: 5 });
  const saved = useSavedView(state, { key: 'docs-saved-view-demo', search: true });
  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => state.toggleSort('amount')}>Sort by amount</button>
        <button onClick={saved.save}>Save</button>
        <button onClick={() => saved.restore()} disabled={!saved.saved}>Restore</button>
        <button onClick={saved.clear} disabled={!saved.saved}>Forget</button>
      </div>
      <p role="status" className="lnote">{saved.saved ? 'A view is saved in this browser.' : 'Nothing saved.'} Sort: <code>{JSON.stringify(state.sort)}</code></p>
      <DataTable data={data} state={state} label="Orders" toolbar={false} />
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| state | UseDataViewState | The view to save. |
| options.key | string | Where to keep it. |
| options.storage | ViewStorage \| null | Default `localStorage`. Pass your own, or `null` to disable. |
| options.filterColumns | string[] | Only keep filters on these columns. |
| options.search | boolean | Keep the search text. |
| options.autoSave | number \| false | Save this many milliseconds after each change. |
| returns | { saved, save, restore, clear } | Call them from buttons. |

- Restore only after the file has been opened, so the filters refer to columns that exist.
- Do not save a search or filter that holds private data unless the storage is private to the person.

- [useDataViewState](https://wuuster.github.io/hooklink-demo/useDataViewState/)
- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
