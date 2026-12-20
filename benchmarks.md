# Benchmarks

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/benchmarks/)

Measure rendering and file processing on this device. Compare those results with build-time bundle sizes.

## JavaScript per import

Each row is a separate production Vite build with React external, minification enabled and gzip level 9. Each includes a small assignment to keep the import. Shared helpers make these numbers non-additive.

| Core export | Gzipped JavaScript |
| --- | --- |
| useBoolean | 317 B |
| useDebounce | 144 B |
| createSelectableContext | 690 B |
| useFocusTrap | 1,663 B |
| useForm | 5,653 B |
| useAutoSave | 1,038 B |
| All core exports | 16,093 B |
