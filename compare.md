# Choosing a hook

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/compare/)

Start with the behavior you need. Follow a hook name to test it with a live example.

| When you need to… | Choose | The difference |
| --- | --- | --- |
| Wait for typing to stop | useDebounce | Only the settled value moves forward. Useful for search. |
| Sample continuous motion | useThrottle | Get periodic updates while scroll or pointer events keep arriving. |
| Display a form value | useWatch | Subscribe to a value without binding an input. |
| Bind an input and its error | useField | Read one field and get the props that connect it to a control. |
| Detect unsaved edits | useDirtyState | Compare against a saved baseline. This does not send changes. |
| Schedule a save | useAutoSave | Provide your own save function and use flush for an explicit save. |
| Keep a setting across visits | useLocalStorage | Persists locally until removed. Avoid storing sensitive values. |
| Keep a setting in one tab | useSessionStorage | The session lasts across reloads within the tab. |
| Catch a missing provider | createStrictContext | Report a configuration error when the provider is absent. |
| Subscribe to part of a shared value | createSelectableContext | Select a stable slice so unrelated context updates can skip the consumer. |
| Keep Tab inside a custom modal | useFocusTrap | Contain keyboard focus. Prefer a native modal dialog when practical. |
| Return focus to the opener | useRestoreFocus | Restore focus when the panel closes. Pair with containment for custom modals. |

- [Recipes](https://wuuster.github.io/hooklink-demo/recipes/)
- [Benchmarks](https://wuuster.github.io/hooklink-demo/benchmarks/)
