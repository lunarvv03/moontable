#!/usr/bin/env bash
# End-to-end smoke test: unit tests, 4 backend builds, every CLI feature and the JS demo exports.
set -euo pipefail
cd "$(dirname "$0")/.."

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

step() { printf '\n== %s ==\n' "$1"; }
fail() { echo "SMOKE FAIL: $1" >&2; exit 1; }
check_contains() { grep -q -- "$2" <<<"$1" || fail "expected to find: $2"; echo "  ok: found '$2'"; }

step "unit tests"
TEST_OUT="$(moon test 2>&1)"
echo "$TEST_OUT" | tail -1
echo "$TEST_OUT" | grep -q "failed: 0" || fail "unit tests failed"

step "backend builds"
moon build --target native 2>&1 | tail -1
moon build --target wasm-gc 2>&1 | tail -1
moon build --target wasm 2>&1 | tail -1
moon build --target js 2>&1 | tail -1

BIN="_build/native/debug/build/cmd/main/main.exe"
SAMPLE="examples/sample.csv"

step "CLI: table output"
OUT="$("$BIN" "$SAMPLE" 2>&1)"; check_contains "$OUT" "Ada"; check_contains "$OUT" "salary"

step "CLI: where + sort + head"
OUT="$("$BIN" "$SAMPLE" --where "dept=eng" --where "salary>=115000" --sort salary:desc --head 1 2>&1)"
check_contains "$OUT" "Grace"; check_contains "$OUT" "130000"

step "CLI: select"
OUT="$("$BIN" "$SAMPLE" --select name,salary 2>&1)"
check_contains "$OUT" "name"; check_contains "$OUT" "120000"

step "CLI: group aggregate"
OUT="$("$BIN" "$SAMPLE" --group dept --agg "count(_),avg(salary),max(salary)" 2>&1)"
check_contains "$OUT" "salary_avg"; check_contains "$OUT" "120000"

step "CLI: join"
OUT="$("$BIN" "$SAMPLE" --join examples/dept.csv --on dept --select name,dept,floor 2>&1)"
check_contains "$OUT" "floor"; check_contains "$OUT" "eng"

step "CLI: formats"
check_contains "$("$BIN" "$SAMPLE" --format csv 2>&1)" "name,dept,salary,score"
check_contains "$("$BIN" "$SAMPLE" --format tsv 2>&1)" "name"
check_contains "$("$BIN" "$SAMPLE" --format json 2>&1)" "Ada"
check_contains "$("$BIN" "$SAMPLE" --format table --no-color 2>&1)" "Ada"

step "CLI: jsonl / json / tsv input"
check_contains "$("$BIN" examples/sample.jsonl 2>&1)" "Ada"
check_contains "$("$BIN" examples/sample.json 2>&1)" "a"
check_contains "$("$BIN" examples/sample.tsv 2>&1)" "b"

step "CLI: info"
OUT="$("$BIN" info "$SAMPLE" 2>&1)"
check_contains "$OUT" "rows: 5"; check_contains "$OUT" "salary: number"

step "CLI: charts"
for k in bar line scatter histogram; do
  "$BIN" "$SAMPLE" --chart "$k" --x name --y salary --out "$TMP/$k.svg" >/dev/null 2>&1
  check_contains "$(cat "$TMP/$k.svg")" "<svg"
done

step "CLI: help"
check_contains "$("$BIN" --help 2>&1)" "--where"

step "JS demo exports (node)"
NODE_BIN="${NODE:-node}"
"$NODE_BIN" --input-type=module -e "
import { mt_query, mt_chart, mt_info, mt_export } from './docs/moonbit-demo.js';
const csv = 'name,dept,salary\nAda,eng,120000\nGrace,eng,130000\n';
const q = mt_query(csv, 'salary>=125000', 'salary:desc', '5', '', '');
if (!q.startsWith('<table>') || !q.includes('Grace')) { console.error('mt_query bad'); process.exit(1); }
const svg = mt_chart(csv, '', 'bar', 'name', 'salary');
if (!svg.startsWith('<svg') || !svg.includes('rect')) { console.error('mt_chart bad'); process.exit(1); }
if (!mt_info(csv).includes('rows: 2')) { console.error('mt_info bad'); process.exit(1); }
const j = mt_export(csv, '', '', '', '', '', 'json');
if (!j.includes('Ada')) { console.error('mt_export bad'); process.exit(1); }
if (!mt_query(csv, 'bogus', '', '', '', '').includes('error')) { console.error('error handling bad'); process.exit(1); }
console.log('  ok: mt_query/mt_chart/mt_info/mt_export');
"

step "ALL SMOKE CHECKS PASSED"
