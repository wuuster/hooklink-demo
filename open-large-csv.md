# Open a large CSV in the browser

[Hooklink 1.2.0](https://wuuster.github.io/koiwu/open-large-csv/)

The data package reads the file in a Web Worker, so the page stays responsive and the data stays on the device.

```sh
npm install @koiwu/react-hooklink-data @koiwu/react-hooklink
```

- Rows are read in a worker; the page asks only for the rows it shows.
- Decimal columns are summed exactly, not as floating point.
- Try it with your own file on the data engine page, which also has the code.

- [Data engine](https://wuuster.github.io/koiwu/data-engine/)
- [Data table](https://wuuster.github.io/koiwu/data-table/)
- [Benchmarks](https://wuuster.github.io/koiwu/benchmarks/)
