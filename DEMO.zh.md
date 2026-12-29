# 可复现演示（验收走查）

以下命令均在仓库根目录执行，需先安装 MoonBit 工具链
（`curl -fsSL https://cli.moonbitlang.com/install/unix.sh | bash`）。

## 1. 运行测试套件

```bash
moon test
# Total tests: 52, passed: 52, failed: 0.
```

## 2. 构建 CLI（native）与多后端核心库

```bash
moon build --target native     # -> _build/native/debug/build/cmd/main/main.exe
moon build --target wasm-gc    # -> _build/wasm-gc/debug/build/cmd/main/main.wasm
moon build --target wasm
moon build --target js
```

## 3. 查询 CSV

`examples/sample.csv`：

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

预期输出：

```
 name     | dept     | salary | score
----------+----------+--------+-------
 Ada      | eng      | 120000 |  95.5
 Grace    | eng      | 130000 |    88
 Linus    | eng      | 110000 |  91.5
 Margaret | ops      |  90000 |    99
 Alan     | research | 105000 |    85
```

## 4. 过滤、排序、聚合、连接

```bash
# where + 降序排序 + head
moon run cmd/main -- examples/sample.csv --where "dept=eng" --sort salary:desc --head 2

# 按 dept 分组，统计人数与平均工资
moon run cmd/main -- examples/sample.csv --group dept --agg "count(_),avg(salary)"

# 与查找表按 dept 内连接
moon run cmd/main -- examples/sample.csv --join examples/dept.csv --on dept --select name,dept,floor

# CSV / TSV / JSON 输出
moon run cmd/main -- examples/sample.csv --where "salary>=110000" --format csv
moon run cmd/main -- examples/sample.jsonl --format json
```

## 5. 读 JSONL / JSON，写 JSON

```bash
moon run cmd/main -- examples/sample.jsonl          # 解析为表格
moon run cmd/main -- examples/sample.json           # JSON 对象数组
moon run cmd/main -- examples/sample.jsonl --format json   # -> [{"name":"Ada",...}]
```

## 6. 图表（SVG）

```bash
moon run cmd/main -- examples/sample.csv --chart bar       --x name --y salary --out examples/salary-chart.svg
moon run cmd/main -- examples/sample.csv --chart line      --x name --y score  --out line.svg
moon run cmd/main -- examples/sample.csv --chart scatter   --x score --y salary --out examples/scatter.svg
moon run cmd/main -- examples/sample.csv --chart histogram --y salary            --out examples/histogram.svg
```

## 7. 表概览

```bash
moon run cmd/main -- info examples/sample.csv
# rows: 5
# columns: 4
#   name: text
#   dept: text
#   salary: number
#   score: number
```

## 8. 一键冒烟测试

```bash
./scripts/smoke.sh
# 覆盖：单元测试 + 4 后端构建 + CLI 全功能 + 网页演示 JS 导出
```

## 9. 浏览器演示

打开 https://lunarvv03.github.io/moontable/ （或本地 `python3 -m http.server` 后访问 `docs/`）。

## 10. 重点文件

- `README.md`（中文版：`README.zh.md`）—— 完整特性与用法
- `types.mbt`、`csv.mbt`、`json.mbt`、`query.mbt`、`format.mbt` —— 纯函数核心
- `cmd/main/main.mbt` —— 薄 CLI 层
- `*_wbtest.mbt` —— 52 个白盒测试
- `CHANGELOG.md` —— 版本历史（v0.1.0 → v0.4.x）
