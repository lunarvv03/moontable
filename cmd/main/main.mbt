// moontable CLI (cmd/main)

///|
fn print_help() -> Unit {
  println(
    "moontable — terminal data toolkit for CSV / TSV / JSONL / JSON data\n\nUsage:\n  moontable <file> [query options]            Run a query pipeline (CSV / TSV / JSONL / JSON)\n  moontable info <file>                       Show table summary\n  moontable --help | --version\n\nQuery options:\n  --where \"col=value\"      Filter rows (ops: = != > >= < <= ~ ^ $)\n                           ~ contains, ^ starts with, $ ends with (case-insensitive)\n  --select a,b,c           Project columns, in order\n  --sort col[:desc]        Sort by a column (default ascending)\n  --head N | --tail N      Keep first / last N rows\n  --group a,b              Group by columns\n  --agg \"sum(x),avg(x),count(_),min(x),max(x)\"\n                           Aggregates (use with --group; count(_) counts rows)\n  --join other.csv --on col [--right-on col]\n                           Inner join another CSV on a key column\n  --format table|csv|tsv|json   Output format (default: table)\n  --no-color               Disable ANSI color in table output\n\nChart options:\n  --chart bar|line|scatter|histogram   Render an SVG chart of the (filtered) table\n  --x col --y col          Columns for the chart (histogram needs only --y)\n  --out file.svg           Write SVG to a file (default: stdout)\n\nPipeline order: join -> where -> group/agg -> select -> sort -> head/tail",
  )
}

///|
fn print_version() -> Unit {
  println("moontable 0.1.0")
}

///|
fn split_commas(s : String) -> Array[String] {
  let out : Array[String] = []
  let cur : Array[Char] = []
  for c in s.iter() {
    if c == ',' {
      out.push(String::from_iter(cur.iter()).trim().to_owned())
      cur.clear()
    } else {
      cur.push(c)
    }
  }
  out.push(String::from_iter(cur.iter()).trim().to_owned())
  out
}

///|
/// Parse a filter expression like "salary>=100000" or "name~lin".
fn parse_condition(expr : String) -> @lib.Condition? {
  let s = expr.trim().to_owned()
  // two-char operators first
  let ops2 : Array[(String, @lib.Op)] = [
    (">=", @lib.Op::Ge),
    ("<=", @lib.Op::Le),
    ("!=", @lib.Op::Ne),
  ]
  let mut i = 0
  while i < ops2.length() {
    let (token, op) = ops2[i]
    match find_sub(s, token) {
      Some(pos) =>
        return Some(
          @lib.Condition::new(
            s.clamped_view(start=0, end=pos).to_owned(),
            op,
            s.clamped_view(start=pos + 2, end=s.length()).to_owned(),
          ),
        )
      None => ()
    }
    i = i + 1
  }
  let ops1 : Array[(String, @lib.Op)] = [
    ("=", @lib.Op::Eq),
    (">", @lib.Op::Gt),
    ("<", @lib.Op::Lt),
    ("~", @lib.Op::Contains),
    ("^", @lib.Op::StartsWith),
    ("$", @lib.Op::EndsWith),
  ]
  i = 0
  while i < ops1.length() {
    let (token, op) = ops1[i]
    match find_sub(s, token) {
      Some(pos) =>
        return Some(
          @lib.Condition::new(
            s.clamped_view(start=0, end=pos).to_owned(),
            op,
            s.clamped_view(start=pos + 1, end=s.length()).to_owned(),
          ),
        )
      None => ()
    }
    i = i + 1
  }
  None
}

///|
fn parse_aggs(spec : String) -> Array[@lib.Agg] {
  let out : Array[@lib.Agg] = []
  let parts = split_commas(spec)
  let mut i = 0
  while i < parts.length() {
    let p = parts[i].trim().to_owned()
    if p.length() > 0 {
      match parse_agg_one(p) {
        Some(a) => out.push(a)
        None => println("warning: unknown aggregate: " + p)
      }
    }
    i = i + 1
  }
  out
}

///|
fn parse_agg_one(p : String) -> @lib.Agg? {
  if !p.has_suffix(")") {
    return None
  }
  let lparen = match find_sub(p, "(") {
    Some(i) => i
    None => return None
  }
  let fname = p.clamped_view(start=0, end=lparen).trim().to_owned().to_lower()
  let col = p
    .clamped_view(start=lparen + 1, end=p.length() - 1)
    .trim()
    .to_owned()
  let kind = match fname {
    "count" => @lib.AggKind::Count
    "sum" => @lib.AggKind::Sum
    "avg" | "mean" => @lib.AggKind::Avg
    "min" => @lib.AggKind::Min
    "max" => @lib.AggKind::Max
    _ => return None
  }
  Some(@lib.Agg::new(col, kind))
}

///|
async fn run(args : Array[String]) -> Unit {
  let files : Array[String] = []
  let wheres : Array[@lib.Condition] = []
  let mut selected : Array[String] = []
  let mut group_cols : Array[String] = []
  let mut aggs : Array[@lib.Agg] = []
  let mut sort_col = ""
  let mut sort_desc = false
  let mut head_n = -1
  let mut tail_n = -1
  let mut fmt = "table"
  let mut use_color = true
  let mut join_file = ""
  let mut on_col = ""
  let mut right_on = ""
  let mut chart_kind = ""
  let mut x_col = ""
  let mut y_col = ""
  let mut out_file = ""
  let mut info_mode = false
  let mut had_bad_arg = false
  let mut i = 1
  while i < args.length() {
    let a = args[i]
    if a == "--help" || a == "-h" {
      print_help()
      return
    } else if a == "--version" {
      print_version()
      return
    } else if a == "info" {
      info_mode = true
    } else if a == "--no-color" {
      use_color = false
    } else if a == "--where" && i + 1 < args.length() {
      i = i + 1
      match parse_condition(args[i]) {
        Some(c) => wheres.push(c)
        None => {
          println("error: cannot parse condition: " + args[i])
          had_bad_arg = true
        }
      }
    } else if a == "--select" && i + 1 < args.length() {
      i = i + 1
      selected = split_commas(args[i])
    } else if a == "--group" && i + 1 < args.length() {
      i = i + 1
      group_cols = split_commas(args[i])
    } else if a == "--agg" && i + 1 < args.length() {
      i = i + 1
      aggs = parse_aggs(args[i])
    } else if a == "--sort" && i + 1 < args.length() {
      i = i + 1
      let spec = args[i]
      match find_sub(spec, ":") {
        Some(pos) => {
          sort_col = spec.clamped_view(start=0, end=pos).trim().to_owned()
          let dir = spec
            .clamped_view(start=pos + 1, end=spec.length())
            .trim()
            .to_owned()
            .to_lower()
          sort_desc = dir == "desc"
        }
        None => sort_col = spec.trim().to_owned()
      }
    } else if a == "--head" && i + 1 < args.length() {
      i = i + 1
      head_n = match @lib.parse_int_text(args[i]) {
        Some(n) => n
        None => -1
      }
    } else if a == "--tail" && i + 1 < args.length() {
      i = i + 1
      tail_n = match @lib.parse_int_text(args[i]) {
        Some(n) => n
        None => -1
      }
    } else if a == "--format" && i + 1 < args.length() {
      i = i + 1
      fmt = args[i]
    } else if a == "--join" && i + 1 < args.length() {
      i = i + 1
      join_file = args[i]
    } else if a == "--on" && i + 1 < args.length() {
      i = i + 1
      on_col = args[i]
    } else if a == "--right-on" && i + 1 < args.length() {
      i = i + 1
      right_on = args[i]
    } else if a == "--chart" && i + 1 < args.length() {
      i = i + 1
      chart_kind = args[i]
    } else if a == "--x" && i + 1 < args.length() {
      i = i + 1
      x_col = args[i]
    } else if a == "--y" && i + 1 < args.length() {
      i = i + 1
      y_col = args[i]
    } else if a == "--out" && i + 1 < args.length() {
      i = i + 1
      out_file = args[i]
    } else if a.has_prefix("--") {
      println("error: unknown option: " + a)
      had_bad_arg = true
    } else {
      files.push(a)
    }
    i = i + 1
  }
  if had_bad_arg {
    @env.exit(2)
  }
  if files.length() == 0 {
    println("error: no input file (try --help)")
    @env.exit(2)
  }
  let file = files[0]
  let text = @fs.read_text(file)
  let mut t = parse_input(file, text)

  // join
  if join_file != "" {
    if on_col == "" {
      println("error: --join requires --on <column>")
      @env.exit(2)
    }
    let other = parse_input(join_file, @fs.read_text(join_file))
    let rkey = if right_on == "" { on_col } else { right_on }
    t = t.join_inner(other, on_col, rkey)
  }
  // filter
  if wheres.length() > 0 {
    t = t.filter_rows(wheres)
  }
  // group / aggregate
  if group_cols.length() > 0 || aggs.length() > 0 {
    t = t.group_aggregate(group_cols, aggs)
  }
  // projection
  if selected.length() > 0 {
    t = t.select_columns(selected)
  }
  // sort
  if sort_col != "" {
    t = t.sort_by_column(sort_col, !sort_desc)
  }
  if tail_n >= 0 {
    t = t.tail(tail_n)
  }
  if head_n >= 0 {
    t = t.head(head_n)
  }
  // info mode
  if info_mode {
    print_info(t)
    return
  }
  // chart mode
  if chart_kind != "" {
    let title = if files.length() > 0 { file } else { "chart" }
    let svg = match chart_kind {
      "line" => @lib.line_chart_svg(t, x_col, y_col, title)
      "scatter" => @lib.scatter_chart_svg(t, x_col, y_col, title)
      "histogram" => @lib.histogram_svg(t, y_col, 10, title)
      _ => @lib.bar_chart_svg(t, x_col, y_col, title)
    }
    if out_file != "" {
      @fs.write_text(out_file, svg)
      println("chart written to " + out_file)
    } else {
      println(svg)
    }
    return
  }
  // default output
  match fmt {
    "csv" => println(@lib.format_csv(t))
    "tsv" => println(@lib.format_tsv(t))
    "json" => println(@lib.format_json(t))
    _ => println(@lib.format_table(t, use_color))
  }
}

///|
fn print_info(t : @lib.Table) -> Unit {
  println("rows: \{t.row_count()}")
  println("columns: \{t.column_count()}")
  let mut c = 0
  while c < t.column_count() {
    let name = t.columns[c]
    let mut kind = "empty"
    let mut has_str = false
    let mut has_number = false
    let mut has_bool = false
    let mut r = 0
    while r < t.row_count() {
      match t.rows[r][c] {
        Str(_) => has_str = true
        Int(_) | Double(_) => has_number = true
        Bool(_) => has_bool = true
        Null => ()
      }
      r = r + 1
    }
    if has_str {
      kind = "text"
    } else if has_number {
      kind = "number"
    } else if has_bool {
      kind = "bool"
    }
    println("  \{name}: \{kind}")
    c = c + 1
  }
}

///|
fn find_sub(s : String, needle : String) -> Int32? {
  let slen = s.length()
  let nlen = needle.length()
  if nlen == 0 {
    return Some(0)
  }
  if nlen > slen {
    return None
  }
  let mut i = 0
  while i + nlen <= slen {
    let mut j = 0
    let mut ok = true
    while ok && j < nlen {
      if s[i + j] != needle[j] {
        ok = false
      }
      j = j + 1
    }
    if ok {
      return Some(i)
    }
    i = i + 1
  }
  None
}

///|
/// Pick the parser from the file extension: .jsonl/.ndjson -> JSON Lines,
/// .json -> JSON document, anything else -> CSV.
fn parse_input(path : String, text : String) -> @lib.Table {
  if path.has_suffix(".jsonl") || path.has_suffix(".ndjson") {
    @lib.parse_jsonl(text)
  } else if path.has_suffix(".json") {
    match @lib.parse_json(text) {
      Some(j) => @lib.json_to_table(j)
      None => @lib.parse_jsonl(text)
    }
  } else if path.has_suffix(".tsv") || path.has_suffix(".tab") {
    @lib.parse_tsv(text)
  } else {
    @lib.parse_csv(text)
  }
}

///|
async fn main {
  let args = @env.args()
  run(args)
}
