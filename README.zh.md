# moontable

[English](README.mbt.md) | **简体中文**

**moontable** —— 面向开发者与数据分析师的终端数据工具：读取 CSV / TSV / JSONL / JSON，完成过滤、投影、排序、分组聚合与表连接，并输出表格或 SVG 图表。全部用纯 MoonBit 实现。

零运行时依赖、单二进制；同时可编译到 WASM / JS 后端。

## 特性

- **RFC 4180 CSV 解析器** —— 引号字段、转义引号、字段内逗号/换行、CRLF/LF、空记录；自动类型推断（`Int` / `Double` / `Bool` / `String` / `Null`）
- **JSONL / JSON 支持** —— 读取 `.jsonl`（每行一个 JSON 对象）与 `.json` 文档为表格；`--format json` 导出任意结果为 JSON
- **查询管线** —— `--where`（8 种操作符，文本匹配大小写不敏感）、`--select`、`--sort`、`--head`、`--tail`
- **聚合** —— `group by` 分组 + `count` / `sum` / `avg` / `min` / `max`，支持多聚合
- **内连接** —— 按关键列合并两个表（`--join`）
- **输出** —— ANSI 对齐彩色表格、CSV / TSV 导出（管道友好）
- **TSV 输入** —— 制表符分隔文件复用同一套 RFC 4180 状态机
- **图表** —— 由过滤/分组结果生成独立的 SVG **柱状图 / 折线图 / 散点图 / 直方图**
- **表信息** —— `info` 子命令：行列数 + 每列类型概览

## 在线演示（浏览器，免安装）

打开 **https://lunarvv03.github.io/moontable/** —— 粘贴或加载 CSV 文件，执行过滤/聚合，导出 CSV/TSV/JSON，并绘制 SVG 图表。演示页与命令行共用同一个纯函数核心，由 MoonBit 编译为 JavaScript（`moon build --target js`）+ 一层 DOM 胶水（`docs/demo.js`）；导出接口在 `webdemo/`。

## 从 mooncakes 安装

```bash
moon add lunarvv03/moontable
```

## 快速开始

```bash
moon build --target native
moon run cmd/main -- examples/sample.csv

# 核心库还可编译到 WebAssembly / JS 后端
# （文件 I/O 的 CLI 仅支持 native；其他后端链接一个桩入口）
moon build --target wasm-gc
```

构建后二进制位于 `_build/native/debug/build/cmd/main/main.exe`。

## 用法

```
moontable <文件> [查询选项]
moontable info <文件>
moontable --help | --version
```

查询选项：

| 选项 | 说明 |
|---|---|
| `--where "col=value"` | 过滤行。操作符：`= != > >= < <= ~ ^ $`（`~` 包含、`^` 以…开头、`$` 以…结尾；大小写不敏感） |
| `--select a,b,c` | 按顺序选列 |
| `--sort col[:desc]` | 排序（默认升序，`:desc` 降序） |
| `--head N` / `--tail N` | 取前 / 后 N 行 |
| `--group a,b` | 分组列（可多列） |
| `--agg "sum(x),avg(x),count(_),min(x),max(x)"` | 聚合（配合 `--group`；`count(_)` 统计行数） |
| `--join other.csv --on col [--right-on col]` | 按关键列内连接 |
| `--format table\|csv\|tsv\|json` | 输出格式（默认 table） |
| `--no-color` | 关闭 ANSI 颜色 |
| `--chart bar\|line\|scatter\|histogram --x col --y col [--out file.svg]` | 用结果生成 SVG 图表（直方图只需 `--y`） |
| `--where` 可重复 | 多个条件为 AND 关系 |

管线顺序：**join → where → group/agg → select → sort → tail → head**。

## 示例

```bash
# 工程部门工资前 3 名（表格）
moontable data.csv --where "dept=eng" --sort salary:desc --head 3

# 每个部门的平均工资
moontable data.csv --group dept --agg "count(_),avg(salary),max(salary)"

# 过滤后导出 CSV（管道）
moontable data.csv --where "score>=90" --format csv > top.csv

# 与查找表 join
moontable data.csv --join depts.csv --on dept --select name,dept,floor

# 工资柱状图
moontable data.csv --chart bar --x name --y salary --out salaries.svg

# 表概览
moontable info data.csv

# JSONL 输入 + JSON 输出
moontable events.jsonl --where "status=active" --format json

# 散点图与直方图
moontable data.csv --chart scatter --x score --y salary --out scatter.svg
moontable data.csv --chart histogram --y salary --out hist.svg
```

输出示例：

```
 name     | dept     | salary | score
----------+----------+--------+-------
 Ada      | eng      | 120000 |  95.5
 Grace    | eng      | 130000 |    88
 Linus    | eng      | 110000 |  91.5
 Margaret | ops      |  90000 |    99
 Alan     | research | 105000 |    85
```

## 项目结构

```
├── types.mbt      值模型、数字解析、类型推断、Table
├── csv.mbt        RFC 4180 CSV 解析器（含 TSV）
├── query.mbt      过滤 / 选列 / 排序 / 分组聚合 / join / DSL 解析
├── json.mbt       JSON 解析与序列化、JSONL 读入、JSON 输出
├── format.mbt     表格 / CSV / TSV 输出 + SVG 柱状/折线/散点/直方图
├── cmd/main/      命令行界面（仅 native）
├── webdemo/       浏览器演示导出接口（JS 后端 ES module）
├── docs/          静态演示页面（GitHub Pages）
├── scripts/       smoke.sh 端到端冒烟测试
└── *_wbtest.mbt   白盒测试（值模型、CSV/TSV、JSON、查询、格式化、图表、语法解析）
```

## 开发

```bash
moon check
moon test    # 52 个测试
moon fmt
moon info
./scripts/smoke.sh
```

## 许可证

Apache-2.0
