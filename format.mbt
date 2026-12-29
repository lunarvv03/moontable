// moontable — output formatting: pretty tables, CSV/TSV export, SVG charts

///|
/// ANSI helper: prefix text with an SGR sequence built from code 27.
fn esc(code : String) -> String {
  Int32::unsafe_to_char(27).to_string() + code
}

///|
pub fn ansi_reset() -> String {
  esc("[0m")
}

///|
pub fn ansi_bold_cyan() -> String {
  esc("[1;36m")
}

///|
pub fn ansi_dim() -> String {
  esc("[2m")
}

///|
fn svg_escape(s : String) -> String {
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
/// Escape one CSV field (quotes fields containing comma, quote, CR or LF).
pub fn csv_field(s : String) -> String {
  let mut needs_quote = false
  for c in s.iter() {
    if c == ',' || c == '"' || c == '\n' || c == '\r' {
      needs_quote = true
    }
  }
  if !needs_quote {
    return s
  }
  let out : Array[Char] = []
  out.push('"')
  for c in s.iter() {
    if c == '"' {
      out.push('"')
      out.push('"')
    } else {
      out.push(c)
    }
  }
  out.push('"')
  String::from_iter(out.iter())
}

///|
fn repeat_char(c : Char, n : Int32) -> String {
  let out : Array[Char] = []
  let mut i = 0
  while i < n {
    out.push(c)
    i = i + 1
  }
  String::from_iter(out.iter())
}

///|
fn pad_right(s : String, width : Int32) -> String {
  s + repeat_char(' ', width - s.length())
}

///|
fn pad_left(s : String, width : Int32) -> String {
  repeat_char(' ', width - s.length()) + s
}

///|
fn is_numeric_value(v : Value) -> Bool {
  match v {
    Int(_) => true
    Double(_) => true
    _ => false
  }
}

///|
/// Render the table as an aligned terminal table.
pub fn format_table(t : Table, use_color : Bool) -> String {
  let ncols = t.column_count()
  if ncols == 0 {
    return "(empty table)"
  }
  let widths : Array[Int32] = []
  let mut c = 0
  while c < ncols {
    widths.push(t.columns[c].length())
    c = c + 1
  }
  // adjust widths by data cells
  let mut r = 0
  while r < t.row_count() {
    let row = t.rows[r]
    let mut c = 0
    while c < ncols {
      let cell = row[c].to_string()
      let l = cell.length()
      if l > widths[c] {
        widths.set(c, l)
      }
      c = c + 1
    }
    r = r + 1
  }
  let out : Array[String] = []
  // header
  let mut header = ""
  let mut c = 0
  while c < ncols {
    let cell = pad_right(t.columns[c], widths[c])
    header = header + " " + cell + " "
    if c + 1 < ncols {
      header = header + "|"
    }
    c = c + 1
  }
  if use_color {
    out.push(ansi_bold_cyan() + header + ansi_reset())
  } else {
    out.push(header)
  }
  // separator line
  let mut sep = ""
  let mut c = 0
  while c < ncols {
    sep = sep + repeat_char('-', widths[c] + 2)
    if c + 1 < ncols {
      sep = sep + "+"
    }
    c = c + 1
  }
  if use_color {
    out.push(ansi_dim() + sep + ansi_reset())
  } else {
    out.push(sep)
  }
  // rows
  let mut r = 0
  while r < t.row_count() {
    let row = t.rows[r]
    let mut line = ""
    let mut c = 0
    while c < ncols {
      let cell = row[c].to_string()
      let padded = if is_numeric_value(row[c]) {
        pad_left(cell, widths[c])
      } else {
        pad_right(cell, widths[c])
      }
      line = line + " " + padded + " "
      if c + 1 < ncols {
        line = line + "|"
      }
      c = c + 1
    }
    out.push(line)
    r = r + 1
  }
  // join with newlines
  let mut i = 0
  let mut result = ""
  while i < out.length() {
    if i > 0 {
      result = result + "\n"
    }
    result = result + out[i]
    i = i + 1
  }
  result
}

///|
/// Render as RFC 4180 CSV (header + rows, CRLF-free LF line endings).
pub fn format_csv(t : Table) -> String {
  let out : Array[String] = []
  let mut header = ""
  let mut c = 0
  while c < t.column_count() {
    if c > 0 {
      header = header + ","
    }
    header = header + csv_field(t.columns[c])
    c = c + 1
  }
  out.push(header)
  let mut r = 0
  while r < t.row_count() {
    let row = t.rows[r]
    let mut line = ""
    let mut c = 0
    while c < t.column_count() {
      if c > 0 {
        line = line + ","
      }
      line = line + csv_field(row[c].to_string())
      c = c + 1
    }
    out.push(line)
    r = r + 1
  }
  let mut i = 0
  let mut acc = ""
  while i < out.length() {
    if i > 0 {
      acc = acc + "\n"
    }
    acc = acc + out[i]
    i = i + 1
  }
  acc
}

///|
/// Render as TSV (values joined with tabs, embedded tabs/newlines replaced by spaces).
pub fn format_tsv(t : Table) -> String {
  let out : Array[String] = []
  let mut header = ""
  let mut c = 0
  while c < t.column_count() {
    if c > 0 {
      header = header + "\t"
    }
    header = header + t.columns[c]
    c = c + 1
  }
  out.push(header)
  let mut r = 0
  while r < t.row_count() {
    let row = t.rows[r]
    let mut line = ""
    let mut c = 0
    while c < t.column_count() {
      if c > 0 {
        line = line + "\t"
      }
      line = line + row[c].to_string()
      c = c + 1
    }
    out.push(line)
    r = r + 1
  }
  let mut acc = ""
  let mut i = 0
  while i < out.length() {
    if i > 0 {
      acc = acc + "\n"
    }
    acc = acc + out[i]
    i = i + 1
  }
  acc
}

///|
fn fmt_num(d : Double) -> String {
  // keep at most 2 decimals for chart labels
  let scaled = (d * 100.0 + 0.5).to_int()
  let whole = scaled / 100
  let frac = scaled % 100
  if frac == 0 {
    whole.to_string()
  } else {
    "\{whole}.\{frac}"
  }
}

///|
fn chart_values(t : Table, y : String) -> Array[Double] {
  let vals : Array[Double] = []
  let idx = match t.index_of(y) {
    Some(i) => i
    None => -1
  }
  if idx >= 0 {
    let mut r = 0
    while r < t.row_count() {
      match t.rows[r][idx] {
        Int(i) => vals.push(i.to_double())
        Double(d) => vals.push(d)
        _ => vals.push(0.0)
      }
      r = r + 1
    }
  }
  vals
}

///|
/// Bar chart as standalone SVG. x = category column, y = numeric column.
pub fn bar_chart_svg(
  t : Table,
  x : String,
  y : String,
  title : String,
) -> String {
  let vals = chart_values(t, y)
  let n = vals.length()
  let width = 720.0
  let height = 400.0
  let pad_l = 56.0
  let pad_r = 20.0
  let pad_t = 46.0
  let pad_b = 56.0
  let plot_w = width - pad_l - pad_r
  let plot_h = height - pad_t - pad_b
  let mut max_v = 0.0
  let mut i = 0
  while i < n {
    if vals[i] > max_v {
      max_v = vals[i]
    }
    i = i + 1
  }
  if max_v <= 0.0 {
    max_v = 1.0
  }
  let mut svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"\{width.to_int()}\" height=\"\{height.to_int()}\" viewBox=\"0 0 \{width.to_int()} \{height.to_int()}\">"
  svg = svg + "<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>"
  svg = svg +
    "<text x=\"\{width / 2.0}\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">\{svg_escape(title)}</text>"
  // axes
  let axis_x0 = pad_l
  let axis_x1 = width - pad_r
  let axis_y0 = height - pad_b
  let axis_y1 = pad_t
  svg = svg +
    "<line x1=\"\{axis_x0}\" y1=\"\{axis_y0}\" x2=\"\{axis_x1}\" y2=\"\{axis_y0}\" stroke=\"#3a4048\"/>"
  svg = svg +
    "<line x1=\"\{axis_x0}\" y1=\"\{axis_y0}\" x2=\"\{axis_x0}\" y2=\"\{axis_y1}\" stroke=\"#3a4048\"/>"
  // bars
  let bar_w = if n > 0 { plot_w / n.to_double() * 0.7 } else { 0.0 }
  let step = if n > 0 { plot_w / n.to_double() } else { 0.0 }
  let x_idx = match t.index_of(x) {
    Some(i) => i
    None => -1
  }
  let mut i = 0
  while i < n {
    let v = vals[i]
    let h = v / max_v * plot_h
    let bx = pad_l + step * i.to_double() + (step - bar_w) / 2.0
    let by = axis_y0 - h
    svg = svg +
      "<rect x=\"\{bx}\" y=\"\{by}\" width=\"\{bar_w}\" height=\"\{h}\" fill=\"#4f8cff\"/>"
    // y label above bar
    svg = svg +
      "<text x=\"\{bx + bar_w / 2.0}\" y=\"\{by - 4.0}\" fill=\"#9aa3af\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">\{fmt_num(v)}</text>"
    // x label
    let label = if x_idx >= 0 && i < t.row_count() {
      t.rows[i][x_idx].to_string()
    } else {
      i.to_string()
    }
    svg = svg +
      "<text x=\"\{bx + bar_w / 2.0}\" y=\"\{axis_y0 + 18.0}\" fill=\"#9aa3af\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">\{svg_escape(label)}</text>"
    i = i + 1
  }
  // zero line
  svg = svg +
    "<line x1=\"\{axis_x0}\" y1=\"\{axis_y0}\" x2=\"\{axis_x1}\" y2=\"\{axis_y0}\" stroke=\"#9aa3af\" stroke-width=\"1\"/>"
  svg = svg + "</svg>"
  svg
}

///|
/// Line chart as standalone SVG.
pub fn line_chart_svg(
  t : Table,
  x : String,
  y : String,
  title : String,
) -> String {
  let vals = chart_values(t, y)
  let n = vals.length()
  let width = 720.0
  let height = 400.0
  let pad_l = 56.0
  let pad_r = 20.0
  let pad_t = 46.0
  let pad_b = 56.0
  let plot_w = width - pad_l - pad_r
  let plot_h = height - pad_t - pad_b
  let mut max_v = 0.0
  let mut min_v = 0.0
  let mut i = 0
  while i < n {
    if vals[i] > max_v {
      max_v = vals[i]
    }
    if vals[i] < min_v {
      min_v = vals[i]
    }
    i = i + 1
  }
  if max_v - min_v < 0.000001 {
    max_v = min_v + 1.0
  }
  let span = max_v - min_v
  let axis_y0 = height - pad_b
  let mut svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"\{width.to_int()}\" height=\"\{height.to_int()}\" viewBox=\"0 0 \{width.to_int()} \{height.to_int()}\">"
  svg = svg + "<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>"
  svg = svg +
    "<text x=\"\{width / 2.0}\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">\{svg_escape(title)}</text>"
  svg = svg +
    "<line x1=\"\{pad_l}\" y1=\"\{axis_y0}\" x2=\"\{width - pad_r}\" y2=\"\{axis_y0}\" stroke=\"#3a4048\"/>"
  svg = svg +
    "<line x1=\"\{pad_l}\" y1=\"\{axis_y0}\" x2=\"\{pad_l}\" y2=\"\{pad_t}\" stroke=\"#3a4048\"/>"
  if n >= 2 {
    let step = plot_w / (n - 1).to_double()
    let mut pts = ""
    let mut i = 0
    while i < n {
      let px = pad_l + step * i.to_double()
      let py = axis_y0 - (vals[i] - min_v) / span * plot_h
      pts = pts + "\{px},\{py}"
      if i + 1 < n {
        pts = pts + " "
      }
      svg = svg + "<circle cx=\"\{px}\" cy=\"\{py}\" r=\"3\" fill=\"#38c172\"/>"
      i = i + 1
    }
    svg = svg +
      "<polyline points=\"\{pts}\" fill=\"none\" stroke=\"#38c172\" stroke-width=\"2\"/>"
  } else if n == 1 {
    svg = svg +
      "<circle cx=\"\{pad_l + plot_w / 2.0}\" cy=\"\{axis_y0 - plot_h / 2.0}\" r=\"4\" fill=\"#38c172\"/>"
  }
  let mut i = 0
  while i < n {
    let px = if n >= 2 {
      pad_l + plot_w / (n - 1).to_double() * i.to_double()
    } else {
      pad_l + plot_w / 2.0
    }
    let label = match t.index_of(x) {
      Some(xi) =>
        if i < t.row_count() {
          t.rows[i][xi].to_string()
        } else {
          i.to_string()
        }
      None => i.to_string()
    }
    svg = svg +
      "<text x=\"\{px}\" y=\"\{axis_y0 + 18.0}\" fill=\"#9aa3af\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">\{svg_escape(label)}</text>"
    i = i + 1
  }
  svg = svg + "</svg>"
  svg
}
