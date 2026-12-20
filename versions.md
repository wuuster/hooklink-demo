# Versions & migration

[Hooklink 1.2.0](https://wuuster.github.io/hooklink-demo/versions/)

The live examples use core 1.2.0. Download a tagged README to check the API your project uses.

- [1.2.0](https://wuuster.github.io/hooklink-demo/versions/1.2.0.md)
- [1.1.0](https://wuuster.github.io/hooklink-demo/versions/1.1.0.md)
- [1.0.1](https://wuuster.github.io/hooklink-demo/versions/1.0.1.md)
- [1.0.0](https://wuuster.github.io/hooklink-demo/versions/1.0.0.md)

## Upgrade from 1.0 or 1.1

```sh
npm install @koiwu/react-hooklink@1.2.0
```

- Keep your current named imports. Core 1.1 added accessibility hooks and 1.2 added form hooks. Both support React 18 and 19.
- If you tested an early form preview, remove the `draft` option. Released `useForm` holds values in memory. Choose the fields and storage destination yourself if using `useAutoSave`.
- UI and Data are optional packages at 0.1.0. Pin those versions if you need the APIs shown here. Recheck imports, styles and bundler support for the worker before upgrading.

- [What's new in 1.2](https://wuuster.github.io/hooklink-demo/whats-new/)
- [Changelog](https://wuuster.github.io/hooklink-demo/changelog/)
- [Recipes](https://wuuster.github.io/hooklink-demo/recipes/)
