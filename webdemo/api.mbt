// moontable — browser demo exports (compiled to an ES module with the JS backend)
//
// The JS glue (docs/demo.js) calls these functions; all data logic stays here
// in MoonBit.

///|
fn html_escape(s : String) -> String {
  let out : Array[Char] = []
  for c in s.iter() {
    if c == '&' {
      out.push('&')
      out.push('a')
      out.push('m')
      out.push('p')
      out.push(';')
    } else if c == '<' {
      out.push('&')
      out.push('l')
      out.push('t')
      out.push(';')
    } else if c == '>' {
      out.push('&')
      out.push('g')
      out.push('t')
      out.push(';')
    } else if c == '"' {
      out.push('&')
      out.push('q')
      out.push('u')
      out.push('o')
      out.push('t')
      out.push(';')
    } else {
      out.push(c)
    }
  }
  String::from_iter(out.iter())
}

///|
fn nonempty_parts(s : String) -> Array[String] {
  let parts = @lib.split_commas(s)
  let out : Array[String] = []
  for p in parts {
    if p.length() > 0 {
      out.push(p)
    }
  }
  out
}

///|
fn build_table(
  csv : String,
  cond : String,
  sort : String,
  head : String,
  group : String,
  agg : String,
) -> (@lib.Table, String) {
  let mut t = @lib.parse_csv(csv)
  let w = cond.trim().to_owned()
  if w.length() > 0 {
    match @lib.parse_condition(w) {
      Some(c) => t = t.filter_rows([c])
      None => return (@lib.Table::new([]), "Invalid filter condition: " + w)
    }
  }
  let gcols = nonempty_parts(group)
  let aggs = @lib.parse_agg_spec(agg)
  if gcols.length() > 0 || aggs.length() > 0 {
    t = t.group_aggregate(gcols, aggs)
  }
  let s = sort.trim().to_owned()
  if s.length() > 0 {
    let (col, desc) = match @lib.find_substring(s, ":") {
      Some(pos) => {
        let d = s
          .clamped_view(start=pos + 1, end=s.length())
          .trim()
          .to_owned()
          .to_lower() ==
          "desc"
        (s.clamped_view(start=0, end=pos).trim().to_owned(), d)
      }
      None => (s, false)
    }
    t = t.sort_by_column(col, !desc)
  }
  let h = head.trim().to_owned()
  if h.length() > 0 {
    match @lib.parse_int_text(h) {
      Some(n) => if n >= 0 { t = t.head(n) }
      None => ()
    }
  }
  (t, "")
}

///|
fn html_table(t : @lib.Table) -> String {
  let mut sb = "<table><thead><tr>"
  let mut c = 0
  while c < t.columns.length() {
    sb = sb + "<th>" + html_escape(t.columns[c]) + "</th>"
    c = c + 1
  }
  sb = sb + "</tr></thead><tbody>"
  let mut r = 0
  while r < t.rows.length() {
    sb = sb + "<tr>"
    c = 0
    while c < t.rows[r].length() {
      sb = sb + "<td>" + html_escape(t.rows[r][c].to_string()) + "</td>"
      c = c + 1
    }
    sb = sb + "</tr>"
    r = r + 1
  }
  sb + "</tbody></table>"
}

///|
/// Run a query pipeline and return an HTML table (or an error block).
#export_name("mt_query")
pub fn mt_query(
  csv : String,
  cond : String,
  sort : String,
  head : String,
  group : String,
  agg : String,
) -> String {
  let (t, err) = build_table(csv, cond, sort, head, group, agg)
  if err.length() > 0 {
    return "<div class=\"error\">" + html_escape(err) + "</div>"
  }
  html_table(t)
}

///|
/// Run a query pipeline and export as csv / tsv / json / table text.
#export_name("mt_export")
pub fn mt_export(
  csv : String,
  cond : String,
  sort : String,
  head : String,
  group : String,
  agg : String,
  fmt : String,
) -> String {
  let (t, err) = build_table(csv, cond, sort, head, group, agg)
  if err.length() > 0 {
    return "ERROR: " + err
  }
  match fmt.trim().to_owned() {
    "csv" => @lib.format_csv(t)
    "tsv" => @lib.format_tsv(t)
    "json" => @lib.format_json(t)
    _ => @lib.format_table(t, false)
  }
}

///|
/// Render a chart (bar / line / scatter / histogram) as SVG text.
#export_name("mt_chart")
pub fn mt_chart(
  csv : String,
  cond : String,
  kind : String,
  x : String,
  y : String,
) -> String {
  let mut t = @lib.parse_csv(csv)
  let w = cond.trim().to_owned()
  if w.length() > 0 {
    match @lib.parse_condition(w) {
      Some(c) => t = t.filter_rows([c])
      None => return "Invalid filter condition: " + w
    }
  }
  let xc = x.trim().to_owned()
  let yc = y.trim().to_owned()
  let title = kind + " chart"
  match kind {
    "line" => @lib.line_chart_svg(t, xc, yc, title)
    "scatter" => @lib.scatter_chart_svg(t, xc, yc, title)
    "histogram" => @lib.histogram_svg(t, yc, 10, title)
    _ => @lib.bar_chart_svg(t, xc, yc, title)
  }
}

///|
/// Summarize a CSV: row/column counts and inferred column types.
#export_name("mt_info")
pub fn mt_info(csv : String) -> String {
  let t = @lib.parse_csv(csv)
  let mut out = "rows: \{t.row_count()}\ncolumns: \{t.column_count()}\n"
  let mut c = 0
  while c < t.column_count() {
    let mut kind = "empty"
    let mut has_str = false
    let mut has_number = false
    let mut has_bool = false
    let mut r = 0
    while r < t.row_count() {
      match t.rows[r][c] {
        @lib.Value::Str(_) => has_str = true
        @lib.Value::Int(_) | @lib.Value::Double(_) => has_number = true
        @lib.Value::Bool(_) => has_bool = true
        _ => ()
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
    out = out + "  \{t.columns[c]}: \{kind}\n"
    c = c + 1
  }
  out
}
