# moontable

**English** | [简体中文](README.zh.md)

**moontable** — a terminal data toolkit for developers and analysts: read CSV, query, aggregate, join, and visualize — all in pure MoonBit.

Zero runtime dependencies, single native binary, and also compiles to WASM.

## Features

- **RFC 4180 CSV reader** — quoting, escaped quotes, embedded commas/newlines, CRLF/LF, empty records; automatic type inference (`Int`, `Double`, `Bool`, `String`, `Null`)
- **JSONL / JSON support** — read `.jsonl` (one JSON object per line) and `.json` documents into tables; export any result with `--format json`
- **Query pipeline** — `--where` (8 operators, case-insensitive text matching), `--select`, `--sort`, `--head`, `--tail`
- **Aggregation** — `group by` columns with `count`, `sum`, `avg`, `min`, `max`, multiple aggregates per group
- **Inner join** — merge two CSV tables on a key column
- **Output** — aligned ANSI-colored terminal table, CSV export (pipe-friendly), TSV export
- **TSV input** — tab-separated files parse through the same RFC 4180 state machine
- **Charts** — standalone SVG **bar**, **line**, **scatter** and **histogram** charts generated from your filtered/grouped data
- **Table info** — row/column counts and per-column type summary

## Live demo (browser, no install)

Open **https://lunarvv03.github.io/moontable/** — paste or load a CSV file, run
filters / aggregations, export CSV/TSV/JSON, and draw SVG charts. The demo is the
same pure-function core compiled to JavaScript (`moon build --target js`) with a
small DOM glue (`docs/demo.js`); the export API lives in `webdemo/`.

## Install from mooncakes

```bash
moon add lunarvv03/moontable
```

## Quick start

```bash
moon build --target native
moon run cmd/main -- sample.csv

# The core library also compiles to WebAssembly and JS backends
# (the file-I/O CLI is native-only; other backends link a stub entry)
moon build --target wasm-gc
```

After `moon build --target native`, the binary is at
`_build/native/debug/build/cmd/main/main.exe` (or just use `moon run cmd/main -- ...`).

## Usage

```
moontable <file> [query options]
moontable info <file.csv>
moontable --help | --version
```

Query options:

| Option | Description |
|---|---|
| `--where "col=value"` | Filter rows. Operators: `= != > >= < <= ~ ^ $` (`~` contains, `^` starts with, `$` ends with; case-insensitive) |
| `--select a,b,c` | Project columns in order |
| `--sort col[:desc]` | Sort ascending (default) or descending |
| `--head N` / `--tail N` | Keep first / last N rows |
| `--group a,b` | Group by columns |
| `--agg "sum(x),avg(x),count(_),min(x),max(x)"` | Aggregates (use with `--group`; `count(_)` counts rows) |
| `--join other.csv --on col [--right-on col]` | Inner join on a key column |
| `--format table\|csv\|tsv\|json` | Output format (default: table) |
| `--no-color` | Disable ANSI colors |
| `--chart bar\|line\|scatter\|histogram --x col --y col [--out file.svg]` | Render SVG chart of the result (histogram needs only `--y`) |
| `--where` can be repeated | Multiple conditions are ANDed |

Pipeline order: **join → where → group/agg → select → sort → tail → head**.

## Examples

```bash
# Top 3 engineering salaries as a table
moontable data.csv --where "dept=eng" --sort salary:desc --head 3

# Average salary per department
moontable data.csv --group dept --agg "count(_),avg(salary),max(salary)"

# Filter + CSV export via pipe
moontable data.csv --where "score>=90" --format csv > top.csv

# Join with a lookup table
moontable data.csv --join depts.csv --on dept --select name,dept,floor

# Bar chart of salaries
moontable data.csv --chart bar --x name --y salary --out salaries.svg

# Table overview
moontable info data.csv

# JSONL input and JSON output
moontable events.jsonl --where "status=active" --format json

# Scatter and histogram charts
moontable data.csv --chart scatter --x score --y salary --out scatter.svg
moontable data.csv --chart histogram --y salary --out hist.svg
```

Sample output:

```
 name     | dept     | salary | score
----------+----------+--------+-------
 Ada      | eng      | 120000 |  95.5
 Grace    | eng      | 130000 |    88
 Linus    | eng      | 110000 |  91.5
 Margaret | ops      |  90000 |    99
 Alan     | research | 105000 |    85
```

## Project structure

```
├── types.mbt      value model, number parsing, type inference, Table
├── csv.mbt        RFC 4180 CSV reader
├── query.mbt      filter / select / sort / group-aggregate / join
├── json.mbt       JSON parser/serializer, JSONL table reader, JSON output
├── format.mbt     table / CSV / TSV output + SVG bar, line, scatter, histogram charts
├── cmd/main/      command-line interface (native-only)
├── webdemo/       browser-demo exports (MoonBit JS backend, ES module)
├── docs/          static demo page (GitHub Pages)
├── scripts/       smoke.sh — end-to-end smoke test
└── *_wbtest.mbt   whitebox tests (value, csv/tsv, json, query, format, charts, parsing)
```

## Develop

```bash
moon check
moon test
moon fmt
moon info
```

## License

Apache-2.0
