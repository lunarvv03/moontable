// moontable — query engine: filtering, projection, sorting, aggregation, joins

///|
/// Comparison operators for filtering.
pub(all) enum Op {
  Eq
  Ne
  Gt
  Ge
  Lt
  Le
  Contains
  StartsWith
  EndsWith
}

///|
pub struct Condition {
  column : String
  op : Op
  value : String
}

///|
/// Build a filter condition on `column` with operator `op` and target `value`.
pub fn Condition::new(column : String, op : Op, value : String) -> Condition {
  { column, op, value, }
}

///|
/// Aggregate functions.
pub(all) enum AggKind {
  Count
  Sum
  Avg
  Min
  Max
}

///|
pub struct Agg {
  column : String
  kind : AggKind
}

///|
/// Build an aggregate over `column` using `kind` (use "_" for whole-row count).
pub fn Agg::new(column : String, kind : AggKind) -> Agg {
  { column, kind, }
}

///|
fn sign_i32(c : Int32) -> Int32 {
  if c < 0 {
    -1
  } else if c > 0 {
    1
  } else {
    0
  }
}

///|
fn cmp_int(a : Int32, b : Int32) -> Int32 {
  if a < b {
    -1
  } else if a > b {
    1
  } else {
    0
  }
}

///|
fn cmp_double(a : Double, b : Double) -> Int32 {
  if a < b {
    -1
  } else if a > b {
    1
  } else {
    0
  }
}

///|
fn cmp_string(a : String, b : String) -> Int32 {
  sign_i32(String::compare(a, b))
}

///|
/// Total ordering over Values: Null < Bool < Int ~ Double < Str.
/// Int and Double are compared numerically with each other.
pub fn compare_values(a : Value, b : Value) -> Int32 {
  match (a, b) {
    (Null, Null) => 0
    (Null, _) => -1
    (_, Null) => 1
    (Bool(x), Bool(y)) => if x == y { 0 } else if !x { -1 } else { 1 }
    (Int(x), Int(y)) => cmp_int(x, y)
    (Double(x), Double(y)) => cmp_double(x, y)
    (Int(x), Double(y)) => cmp_double(x.to_double(), y)
    (Double(x), Int(y)) => cmp_double(x, y.to_double())
    (Str(x), Str(y)) => cmp_string(x, y)
    (Bool(_), _) => -1
    (_, Bool(_)) => 1
    (Int(_), _) => -1
    (Double(_), _) => -1
    _ => 1
  }
}

///|
fn as_double(v : Value) -> Double? {
  match v {
    Int(i) => Some(i.to_double())
    Double(d) => Some(d)
    _ => None
  }
}

///|
fn string_contains(haystack : String, needle : String) -> Bool {
  if needle == "" {
    return true
  }
  let h = haystack.to_lower()
  let n = needle.to_lower()
  h.contains(n)
}

///|
fn string_starts_with(s : String, prefix : String) -> Bool {
  if prefix.length() > s.length() {
    return false
  }
  let mut i = 0
  let plen = prefix.length()
  while i < plen {
    if s[i] != prefix[i] {
      return false
    }
    i = i + 1
  }
  true
}

///|
fn string_ends_with(s : String, suffix : String) -> Bool {
  let slen = s.length()
  let suflen = suffix.length()
  if suflen > slen {
    return false
  }
  let mut i = 0
  while i < suflen {
    if s[slen - suflen + i] != suffix[i] {
      return false
    }
    i = i + 1
  }
  true
}

///|
/// Check whether a cell value matches a filter condition.
pub fn matches_condition(value : Value, op : Op, target : String) -> Bool {
  match op {
    Eq => compare_values(value, infer_value(target)) == 0
    Ne => compare_values(value, infer_value(target)) != 0
    Gt => compare_values(value, infer_value(target)) > 0
    Ge => compare_values(value, infer_value(target)) >= 0
    Lt => compare_values(value, infer_value(target)) < 0
    Le => compare_values(value, infer_value(target)) <= 0
    Contains =>
      match value {
        Str(s) => string_contains(s, target)
        _ => value.to_string().to_lower().contains(target.to_lower())
      }
    StartsWith =>
      string_starts_with(value.to_string().to_lower(), target.to_lower())
    EndsWith =>
      string_ends_with(value.to_string().to_lower(), target.to_lower())
  }
}

///|
/// Position of a column by name, or None.
pub fn Table::index_of(self : Table, name : String) -> Int32? {
  let mut i = 0
  while i < self.columns.length() {
    if self.columns[i] == name {
      return Some(i)
    }
    i = i + 1
  }
  None
}

///|
/// Keep only rows matching all conditions (AND). Unknown columns make the
/// condition reject every row, which keeps typos visible instead of silent.
pub fn Table::filter_rows(self : Table, conditions : Array[Condition]) -> Table {
  let out = Table::new(self.columns.copy())
  let mut ri = 0
  while ri < self.rows.length() {
    let row = self.rows[ri]
    let mut keep = true
    let mut ci = 0
    while ci < conditions.length() {
      let cond = conditions[ci]
      match self.index_of(cond.column) {
        Some(idx) =>
          if !matches_condition(row[idx], cond.op, cond.value) {
            keep = false
          }
        None => keep = false
      }
      ci = ci + 1
    }
    if keep {
      out.rows.push(row.copy())
    }
    ri = ri + 1
  }
  out
}

///|
/// Project the table onto the given columns, in the given order.
/// Unknown columns are skipped.
pub fn Table::select_columns(self : Table, names : Array[String]) -> Table {
  let idxs : Array[Int32] = []
  let cols : Array[String] = []
  let mut ni = 0
  while ni < names.length() {
    match self.index_of(names[ni]) {
      Some(idx) => {
        idxs.push(idx)
        cols.push(names[ni])
      }
      None => ()
    }
    ni = ni + 1
  }
  let out = Table::new(cols)
  let mut ri = 0
  while ri < self.rows.length() {
    let row = self.rows[ri]
    let new_row : Array[Value] = []
    let mut k = 0
    while k < idxs.length() {
      new_row.push(row[idxs[k]])
      k = k + 1
    }
    out.rows.push(new_row)
    ri = ri + 1
  }
  out
}

///|
/// Sort rows by a column. Unknown column returns the table unchanged.
pub fn Table::sort_by_column(
  self : Table,
  column : String,
  ascending : Bool,
) -> Table {
  let out = Table::new(self.columns.copy())
  let mut i = 0
  while i < self.rows.length() {
    out.rows.push(self.rows[i].copy())
    i = i + 1
  }
  match self.index_of(column) {
    Some(idx) =>
      if ascending {
        out.rows.sort_by(fn(a, b) -> Int32 { compare_values(a[idx], b[idx]) })
      } else {
        out.rows.sort_by(fn(a, b) -> Int32 { compare_values(b[idx], a[idx]) })
      }
    None => ()
  }
  out
}

///|
/// First n rows.
pub fn Table::head(self : Table, n : Int32) -> Table {
  let out = Table::new(self.columns.copy())
  let mut i = 0
  while i < n && i < self.rows.length() {
    out.rows.push(self.rows[i].copy())
    i = i + 1
  }
  out
}

///|
/// Last n rows.
pub fn Table::tail(self : Table, n : Int32) -> Table {
  let out = Table::new(self.columns.copy())
  let total = self.rows.length()
  let mut start = total - n
  if start < 0 {
    start = 0
  }
  let mut i = start
  while i < total {
    out.rows.push(self.rows[i].copy())
    i = i + 1
  }
  out
}

///|
/// Group rows by one or more columns and compute aggregates per group.
/// Output columns: group columns followed by one column per aggregate,
/// named `<column>_<agg>` (Count on the whole row uses column "_").
pub fn Table::group_aggregate(
  self : Table,
  group_cols : Array[String],
  aggs : Array[Agg],
) -> Table {
  let group_idxs : Array[Int32] = []
  let out_cols : Array[String] = []
  let mut gi = 0
  while gi < group_cols.length() {
    match self.index_of(group_cols[gi]) {
      Some(idx) => {
        group_idxs.push(idx)
        out_cols.push(group_cols[gi])
      }
      None => ()
    }
    gi = gi + 1
  }
  // aggregate output names + resolved column indexes
  let agg_idxs : Array[Int32] = []
  let mut ai = 0
  while ai < aggs.length() {
    let agg = aggs[ai]
    let suffix = match agg.kind {
      Count => "count"
      Sum => "sum"
      Avg => "avg"
      Min => "min"
      Max => "max"
    }
    out_cols.push(
      if agg.column == "_" {
        suffix
      } else {
        agg.column + "_" + suffix
      },
    )
    let idx = if agg.column == "_" {
      -1
    } else {
      match self.index_of(agg.column) {
        Some(i) => i
        None => -2
      }
    }
    agg_idxs.push(idx)
    ai = ai + 1
  }
  let out = Table::new(out_cols)

  let group_keys : Array[Array[Value]] = []
  let row_group : Array[Int32] = []
  let mut ri = 0
  while ri < self.rows.length() {
    let row = self.rows[ri]
    let key : Array[Value] = []
    let mut k = 0
    while k < group_idxs.length() {
      key.push(row[group_idxs[k]])
      k = k + 1
    }
    // linear scan for the group key (fine at CLI data sizes)
    let mut found = -1
    let mut g = 0
    while g < group_keys.length() && found == -1 {
      let existing = group_keys[g]
      let mut same = existing.length() == key.length()
      let mut j = 0
      while same && j < key.length() {
        if compare_values(existing[j], key[j]) != 0 {
          same = false
        }
        j = j + 1
      }
      if same {
        found = g
      }
      g = g + 1
    }
    if found == -1 {
      found = group_keys.length()
      group_keys.push(key)
    }
    row_group.push(found)
    ri = ri + 1
  }

  let mut g = 0
  while g < group_keys.length() {
    let out_row : Array[Value] = []
    let key = group_keys[g]
    let mut k = 0
    while k < key.length() {
      out_row.push(key[k])
      k = k + 1
    }
    let mut ai = 0
    while ai < aggs.length() {
      let agg = aggs[ai]
      let idx = agg_idxs[ai]
      out_row.push(aggregate_value(self.rows, row_group, g, idx, agg.kind))
      ai = ai + 1
    }
    out.rows.push(out_row)
    g = g + 1
  }
  out
}

///|
fn aggregate_value(
  rows : Array[Array[Value]],
  row_group : Array[Int32],
  group : Int32,
  idx : Int32,
  kind : AggKind,
) -> Value {
  // idx: -1 = whole row (for Count), -2 = missing column, >=0 = column
  let mut count = 0
  let mut sum = 0.0
  let mut min_v : Value? = None
  let mut max_v : Value? = None
  let mut ri = 0
  while ri < rows.length() {
    if row_group[ri] == group {
      if idx >= 0 {
        let v = rows[ri][idx]
        match kind {
          Count =>
            match v {
              Null => ()
              _ => count = count + 1
            }
          Sum | Avg =>
            match as_double(v) {
              Some(d) => {
                sum = sum + d
                count = count + 1
              }
              None => ()
            }
          Min =>
            match min_v {
              None => min_v = Some(v)
              Some(cur) => if compare_values(v, cur) < 0 { min_v = Some(v) }
            }
          Max =>
            match max_v {
              None => max_v = Some(v)
              Some(cur) => if compare_values(v, cur) > 0 { max_v = Some(v) }
            }
        }
      } else {
        match kind {
          Count => count = count + 1
          _ => ()
        }
      }
      if false {
        // missing column -> nothing to aggregate
      }
    }
    ri = ri + 1
  }
  match kind {
    Count => Int(count)
    Sum => Double(sum)
    Avg => if count == 0 { Null } else { Double(sum / count.to_double()) }
    Min =>
      match min_v {
        Some(v) => v
        None => Null
      }
    Max =>
      match max_v {
        Some(v) => v
        None => Null
      }
  }
}

///|
/// Inner join two tables on a key column. Output columns are the left columns
/// followed by the right columns (the right key column is kept as well).
pub fn Table::join_inner(
  self : Table,
  other : Table,
  on : String,
  other_on : String,
) -> Table {
  let left_idx = match self.index_of(on) {
    Some(i) => i
    None => -1
  }
  let right_idx = match other.index_of(other_on) {
    Some(i) => i
    None => -1
  }
  let out_cols : Array[String] = []
  let mut i = 0
  while i < self.columns.length() {
    out_cols.push(self.columns[i])
    i = i + 1
  }
  i = 0
  while i < other.columns.length() {
    out_cols.push(other.columns[i])
    i = i + 1
  }
  let out = Table::new(out_cols)
  if left_idx < 0 || right_idx < 0 {
    return out
  }
  let mut li = 0
  while li < self.rows.length() {
    let lrow = self.rows[li]
    let mut ri = 0
    while ri < other.rows.length() {
      let rrow = other.rows[ri]
      if compare_values(lrow[left_idx], rrow[right_idx]) == 0 {
        let new_row : Array[Value] = []
        let mut k = 0
        while k < lrow.length() {
          new_row.push(lrow[k])
          k = k + 1
        }
        k = 0
        while k < rrow.length() {
          new_row.push(rrow[k])
          k = k + 1
        }
        out.rows.push(new_row)
      }
      ri = ri + 1
    }
    li = li + 1
  }
  out
}

///|
/// Find the first occurrence of `needle` in `s` (plain substring search).
pub fn find_substring(s : String, needle : String) -> Int32? {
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
/// Split a comma-separated list, trimming whitespace around each item.
pub fn split_commas(s : String) -> Array[String] {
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
pub fn parse_condition(expr : String) -> Condition? {
  let s = expr.trim().to_owned()
  let ops2 : Array[(String, Op)] = [
    (">=", Op::Ge),
    ("<=", Op::Le),
    ("!=", Op::Ne),
  ]
  let mut i = 0
  while i < ops2.length() {
    let (token, op) = ops2[i]
    match find_substring(s, token) {
      Some(pos) =>
        return Some(
          Condition::new(
            s.clamped_view(start=0, end=pos).to_owned(),
            op,
            s.clamped_view(start=pos + 2, end=s.length()).to_owned(),
          ),
        )
      None => ()
    }
    i = i + 1
  }
  let ops1 : Array[(String, Op)] = [
    ("=", Op::Eq),
    (">", Op::Gt),
    ("<", Op::Lt),
    ("~", Op::Contains),
    ("^", Op::StartsWith),
    ("$", Op::EndsWith),
  ]
  i = 0
  while i < ops1.length() {
    let (token, op) = ops1[i]
    match find_substring(s, token) {
      Some(pos) =>
        return Some(
          Condition::new(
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
fn parse_agg_one(p : String) -> Agg? {
  if !p.has_suffix(")") {
    return None
  }
  let lparen = match find_substring(p, "(") {
    Some(i) => i
    None => return None
  }
  let fname = p.clamped_view(start=0, end=lparen).trim().to_owned().to_lower()
  let col = p
    .clamped_view(start=lparen + 1, end=p.length() - 1)
    .trim()
    .to_owned()
  let kind = match fname {
    "count" => AggKind::Count
    "sum" => AggKind::Sum
    "avg" | "mean" => AggKind::Avg
    "min" => AggKind::Min
    "max" => AggKind::Max
    _ => return None
  }
  Some(Agg::new(col, kind))
}

///|
/// Parse an aggregate spec like "sum(x),avg(x),count(_)".
pub fn parse_agg_spec(spec : String) -> Array[Agg] {
  let out : Array[Agg] = []
  let parts = split_commas(spec)
  let mut i = 0
  while i < parts.length() {
    let p = parts[i].trim().to_owned()
    if p.length() > 0 {
      match parse_agg_one(p) {
        Some(a) => out.push(a)
        None => ()
      }
    }
    i = i + 1
  }
  out
}
