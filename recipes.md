# Recipes

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/recipes/)

Three editable examples for common interactions. Each one uses the core package alone.

## Filter a directory

Update the text immediately and debounce only the filter. Type “a”, then toggle Active only to hide Alex.

### Directory

```tsx
import { useState } from 'react';
import { useDebounce, useBoolean } from '@koiwu/react-hooklink';

export default function Directory() {
  const [text, setText] = useState('');
  const query = useDebounce(text, 300);
  const { value: active, toggle } = useBoolean();
  const people = ['Kai', 'Ana', 'Rosa', 'Alex'];
  const matches = people.filter(name =>
    (!active || name !== 'Alex') &&
    name.toLowerCase().includes(query.toLowerCase())
  );
  return <>
    <input type="search" aria-label="Filter names"
      value={text} onChange={e => setText(e.target.value)} />
    <button aria-pressed={active} onClick={toggle}>Active only</button>
    <p aria-live="polite">{matches.join(', ') || 'No matches'}</p>
  </>;
}
```

## Save one setting

Watch the city field and send only its value. This example simulates saving in memory. A manual flush still runs with automatic saves disabled.

### Preferences

```tsx
import { useForm, useWatch, useAutoSave } from '@koiwu/react-hooklink';

export default function Preferences() {
  const form = useForm({ initialValues: { city: 'Oakland' } });
  const city = useWatch(form, 'city');
  const { status, flush } = useAutoSave(city, async (value, signal) => {
    // Simulate a request. Replace with your API call and pass signal.
    await new Promise(resolve => setTimeout(resolve, 500));
    if (signal.aborted) return;
    console.log('Saved city', value);
  }, { delay: 700 });
  return <>
    <label>City <input {...form.field('city')} /></label>
    <button onClick={() => void flush()}>Save now</button>
    <p role="status">{status}</p>
  </>;
}
```

## Dismiss a filter panel

Keep the trigger and panel inside the same outside-click boundary. Press Escape to close the panel.

### Filters

```tsx
import { useBoolean, useClickOutside, useKeyStroke } from '@koiwu/react-hooklink';

export default function Filters() {
  const open = useBoolean();
  const ref = useClickOutside<HTMLDivElement>(open.setFalse);
  useKeyStroke('esc', open.setFalse);
  return <div ref={ref}>
    <button aria-expanded={open.value} onClick={open.toggle}>Filters</button>
    {open.value && <label><input type="checkbox" /> In stock</label>}
  </div>;
}
```
