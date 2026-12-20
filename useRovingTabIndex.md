# useRovingTabIndex

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/useRovingTabIndex/)

A toolbar, tab list or menu: one Tab stop, with the arrow keys moving between the items.

Since 1.1.0

One Tab stop for a group, with the arrow keys moving between its items: a toolbar, a tab list or a menu. Spread `getContainerProps()` on the element around the items and `getItemProps(index)` on each item. It returns those two, and `activeIndex` and `setActiveIndex`.

Options are `orientation` (`'horizontal'` by default, `'vertical'` or `'both'`), `loop` (on), `initialIndex` and `skipDisabled`. Home and End jump to the ends, and in a right-to-left page the horizontal arrows swap. A native `disabled` item, and one that is hidden (with `hidden`, `inert` or CSS such as `display: none`), is always skipped. An item marked `aria-disabled="true"` stays reachable, as a menu needs, unless you set `skipDisabled`, as a toolbar usually wants. The arrow keys are left alone inside text fields, selects and editable elements. The active item is tracked by its index: if it is removed, disabled or hidden, the next usable one takes over, so one item always stays tabbable. Give items the indices you pass to `getItemProps`, and keep them in the order they appear.

## API

```ts
function useRovingTabIndex<T extends HTMLElement = HTMLElement>({ orientation, loop, initialIndex, skipDisabled, }?: RovingTabIndexOptions): RovingTabIndex<T>;
```

```ts
interface RovingTabIndexOptions {
    /** Which arrow keys move between items. Defaults to `'horizontal'`. */
    orientation?: 'horizontal' | 'vertical' | 'both';
    /** Go from the last item back to the first, and the reverse. On by default. */
    loop?: boolean;
    /** The item that Tab lands on first. Defaults to `0`. */
    initialIndex?: number;
    /**
     * Also skip items marked `aria-disabled="true"`. Off by default, because a
     * menu keeps them in reach so they can be read, while a toolbar usually skips
     * them. An item with the native `disabled` attribute is always skipped.
     */
    skipDisabled?: boolean;
}

interface RovingTabIndex<T extends HTMLElement> {
    /** The index of the item that Tab lands on. */
    activeIndex: number;
    /** Make another item the one Tab lands on. Does not move focus. */
    setActiveIndex: (index: number) => void;
    /** Props for the element around the items. */
    getContainerProps: () => {
        ref: (node: T | null) => void;
        onKeyDown: (event: KeyboardEvent$1<HTMLElement>) => void;
        'data-roving-container': '';
    };
    /** Props for the item at `index`. */
    getItemProps: (index: number) => {
        tabIndex: 0 | -1;
        'data-roving-item': number;
        onFocus: () => void;
    };
}
```

## Example

```tsx
import { useState } from 'react';
import { useRovingTabIndex } from '@koiwu/react-hooklink';

export default function RovingTabIndexDemo() {
  const [skip, setSkip] = useState(false);
  const { getContainerProps, getItemProps, activeIndex } = useRovingTabIndex<HTMLDivElement>({ skipDisabled: skip });
  const [pressed, setPressed] = useState('nothing yet');

  return (
    <>
      <div role="toolbar" aria-label="Text formatting" className="row" {...getContainerProps()}>
        <button {...getItemProps(0)} onClick={() => setPressed('Bold')}>
          Bold
        </button>
        <button {...getItemProps(1)} onClick={() => setPressed('Italic')}>
          Italic
        </button>
        <button {...getItemProps(2)} aria-disabled="true">
          Underline
        </button>
        <button {...getItemProps(3)} disabled>
          Strike
        </button>
        <button {...getItemProps(4)} onClick={() => setPressed('Link')}>
          Link
        </button>
      </div>
      <label>
        <input type="checkbox" checked={skip} onChange={(e) => setSkip(e.target.checked)} /> Skip Underline
        (aria-disabled)
      </label>
      <p>
        Tab stop: item {activeIndex}. Pressed: {pressed}.
      </p>
    </>
  );
}
```

- Natively `disabled` items are always skipped. `aria-disabled` items stay focusable unless you set `skipDisabled`.
- In a right-to-left page the horizontal arrows swap.
- It returns prop getters, a new shape for this library: spread `getContainerProps()` and `getItemProps(index)`.

- [useFocusVisible](https://wuuster.github.io/hooklink-demo/useFocusVisible/)
- [useKeyStroke](https://wuuster.github.io/hooklink-demo/useKeyStroke/)
