# Changelog

## 0.4.2

- Bilingual documentation: Chinese README (`README.zh.md`) and demo walkthrough (`DEMO.zh.md`)
- README: fix chart option description and binary path note

## 0.4.1

- Document all remaining public API functions

## 0.4.0

- Library: expose query-DSL parsing helpers (`parse_condition`, `parse_agg_spec`,
  `split_commas`, `find_substring`); the CLI now reuses them
- Browser demo: `webdemo` package exporting `mt_query` / `mt_export` / `mt_chart` /
  `mt_info` through the MoonBit JS backend, static page in `docs/`
- `scripts/smoke.sh`: end-to-end smoke test (unit tests, 4 backends, every CLI
  feature, JS demo exports)
- Test suite grown to 52 tests

## 0.3.0

- TSV input (`.tsv` / `.tab`) sharing the RFC 4180 parser
- New `--chart scatter` and `--chart histogram` SVG chart types
- Chart coordinates formatted to at most two decimals
- Test suite grown to 49 tests

## 0.2.0

- JSON / JSONL support: `parse_json`, `parse_jsonl`, `json_to_table`, `format_json`
- CLI: `.json` / `.jsonl` input auto-detection and `--format json`
- Multi-backend build: core library compiles to native, wasm, wasm-gc and js
  (the file-I/O CLI is native-only)
- Test suite grown from 18 to 42 whitebox tests (edge cases + JSON coverage)

## 0.1.0

- Value model with type inference and number parsing
- RFC 4180 CSV reader
- Query engine: filter, select, sort, head/tail, group-by aggregation, inner join
- Output: ANSI table, CSV/TSV export, SVG bar and line charts
- CLI with query, join, chart and info modes
