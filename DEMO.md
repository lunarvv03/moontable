# Reproducible Demo (acceptance walkthrough)

[简体中文](DEMO.zh.md) | **English**

Everything below runs from the repository root with the MoonBit toolchain installed
(`curl -fsSL https://cli.moonbitlang.com/install/unix.sh | bash`).

## 1. Run the test suite

```bash
moon test
# Total tests: 49, passed: 49, failed: 0.
```

## 2. Build the CLI (native) and the library for other backends

```bash
moon build --target native     # -> _build/native/debug/build/cmd/main/main.exe
moon build --target wasm-gc    # -> _build/wasm-gc/debug/build/cmd/main/main.wasm
moon build --target wasm
moon build --target js
```

## 3. Query a CSV file

`examples/sample.csv`:

```csv
name,dept,salary,score
Ada,eng,120000,95.5
Grace,eng,130000,88.0
Linus,eng,110000,91.5
Margaret,ops,90000,99.0
Alan,research,105000,85.0
```

```bash
moon run cmd/main -- examples/sample.csv
```

Expected output:

```
 name     | dept     | salary | score
----------+----------+--------+-------
 Ada      | eng      | 120000 |  95.5
 Grace    | eng      | 130000 |    88
 Linus    | eng      | 110000 |  91.5
 Margaret | ops      |  90000 |    99
 Alan     | research | 105000 |    85
```

## 4. Filter, sort, aggregate, join

```bash
# where + sort desc + head
moon run cmd/main -- examples/sample.csv --where "dept=eng" --sort salary:desc --head 2

# group by dept with count and average salary
moon run cmd/main -- examples/sample.csv --group dept --agg "count(_),avg(salary)"

# inner join on dept with the lookup table
moon run cmd/main -- examples/sample.csv --join examples/dept.csv --on dept --select name,dept,floor

# CSV / TSV / JSON output
moon run cmd/main -- examples/sample.csv --where "salary>=110000" --format csv
moon run cmd/main -- examples/sample.jsonl --format json
```

## 5. Read JSONL / JSON, write JSON

```bash
moon run cmd/main -- examples/sample.jsonl          # parsed as table
moon run cmd/main -- examples/sample.json           # JSON array of objects
moon run cmd/main -- examples/sample.jsonl --format json   # -> [{"name":"Ada",...}]
```

## 6. Charts (SVG)

```bash
moon run cmd/main -- examples/sample.csv --chart bar       --x name --y salary --out examples/salary-chart.svg
moon run cmd/main -- examples/sample.csv --chart line      --x name --y score  --out line.svg
moon run cmd/main -- examples/sample.csv --chart scatter   --x score --y salary --out examples/scatter.svg
moon run cmd/main -- examples/sample.csv --chart histogram --y salary            --out examples/histogram.svg
```

## 7. Table overview

```bash
moon run cmd/main -- info examples/sample.csv
# rows: 5
# columns: 4
#   name: text
#   dept: text
#   salary: number
#   score: number
```

## 8. What to look at

- `README.md` — full feature list and usage
- `types.mbt`, `csv.mbt`, `json.mbt`, `query.mbt`, `format.mbt` — pure-function core
- `cmd/main/main.mbt` — thin CLI layer
- `*_wbtest.mbt` — 49 whitebox tests covering values, CSV/TSV, JSON, query, formatting
- `CHANGELOG.md` — version history (v0.1.0 → v0.3.0)
