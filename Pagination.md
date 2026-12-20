# Pagination

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Pagination/)

Links to pages, which collapse with a gap when there are many.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { useState } from 'react';
import { Pagination } from '@koiwu/react-hooklink-ui/forms';

export function PaginationDemo() {
  const [page, setPage] = useState(5);
  return (
    <div className="stack">
      <Pagination page={page} pageCount={30} onPageChange={setPage} />
      <p role="status" className="lnote">Page {page} of 30</p>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| page | number | The current page, from 1. |
| pageCount | number | How many pages. One page or fewer draws nothing. |
| onPageChange | (page: number) => void | For buttons. For real links, use `href`. |
| href | (page: number) => string | Make each page a link, for pages that have their own address. |
| siblings, boundaries | number | How many pages show around the current one and at each end. |
| label, pageLabel | string, (page: number) => string | The navigation's name and each link's name. |

- It is a `<nav>`. The current page has `aria-current="page"`. Previous on the first page and Next on the last use `aria-disabled` and stay focusable, so focus is not lost.
- Give it `href` when each page is a place a person might share or reload. Use `onPageChange` for in-page paging, as the table does.

- [DataTable](https://wuuster.github.io/hooklink-demo/DataTable/)
- [Steps](https://wuuster.github.io/hooklink-demo/Steps/)
