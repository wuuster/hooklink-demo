# Skeleton

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/Skeleton/)

A grey shape that holds the place of content while it loads, so the page does not jump.

Import from @koiwu/react-hooklink-ui/forms with @koiwu/react-hooklink-ui/forms.css

```tsx
import { Skeleton } from '@koiwu/react-hooklink-ui/forms';

export function SkeletonDemo() {
  return (
    <div className="stack">
      <Skeleton label="Loading comments" lines={3} />
      <div className="row">
        <Skeleton shape="circle" label="Loading avatar" />
        <Skeleton shape="rect" label="Loading image" />
      </div>
    </div>
  );
}
```

| Name | Type | Description |
| --- | --- | --- |
| shape | 'text' \| 'rect' \| 'circle' | The form. Default `text`. |
| lines | number | How many lines of text. |
| label | string | What is loading: “Loading profile”. With a label the skeleton is a `role="status"` that says so; the blocks themselves are hidden from assistive technology. |
| classNames | Partial<Record<Part, string>> | A class for each named part, for Tailwind or your own CSS. |

- The blocks are hidden from assistive technology and the one label is read, so a screen reader does not read twelve empty boxes.
- The pulse stops under reduced motion.
- Make the skeleton the size of the content that replaces it, or it will cause the layout shift it is meant to prevent.

- [ProgressBar](https://wuuster.github.io/hooklink-demo/ProgressBar/)
