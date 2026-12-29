// moontable — JSON / JSONL reader and JSON writer

///|
#derive(Eq, Debug)
pub(all) enum Json {
  JNull
  JBool(Bool)
  JNum(Double)
  JStr(String)
  JArr(Array[Json])
  JObj(Array[(String, Json)])
}

///|
fn is_ws_unit(u : Int32) -> Bool {
  u == 32 || u == 9 || u == 10 || u == 13
}

///|
fn skip_ws(s : String, i : Int32) -> Int32 {
  let n = s.length()
  let mut p = i
  while p < n && is_ws_unit(s[p].to_int()) {
    p = p + 1
  }
  p
}

///|
fn parse_hex4(s : String, i : Int32) -> (Int32, Int32)? {
  let n = s.length()
  if i + 4 > n {
    return None
  }
  let mut v = 0
  let mut k = 0
  while k < 4 {
    let u = s[i + k].to_int()
    let d = if u >= 48 && u <= 57 {
      u - 48
    } else if u >= 97 && u <= 102 {
      u - 97 + 10
    } else if u >= 65 && u <= 70 {
      u - 65 + 10
    } else {
      return None
    }
    v = v * 16 + d
    k = k + 1
  }
  Some((v, i + 4))
}

///|
fn parse_string_at(s : String, i : Int32) -> (String, Int32)? {
  let n = s.length()
  if i >= n || s[i].to_int() != 34 {
    return None
  }
  let out : Array[Char] = []
  let mut p = i + 1
  while p < n {
    let u = s[p].to_int()
    if u == 34 {
      return Some((String::from_iter(out.iter()), p + 1))
    }
    if u == 92 {
      p = p + 1
      if p >= n {
        return None
      }
      let e = s[p].to_int()
      if e == 34 {
        out.push('"')
      } else if e == 92 {
        out.push('\\')
      } else if e == 47 {
        out.push('/')
      } else if e == 98 {
        out.push(Int32::unsafe_to_char(8))
      } else if e == 102 {
        out.push(Int32::unsafe_to_char(12))
      } else if e == 110 {
        out.push('\n')
      } else if e == 114 {
        out.push('\r')
      } else if e == 116 {
        out.push('\t')
      } else if e == 117 {
        match parse_hex4(s, p + 1) {
          Some((code, next)) => {
            out.push(Int32::unsafe_to_char(code))
            p = next - 1
          }
          None => return None
        }
      } else {
        return None
      }
    } else {
      out.push(Int32::unsafe_to_char(u))
    }
    p = p + 1
  }
  None
}

///|
fn parse_literal(
  s : String,
  i : Int32,
  lit : String,
  value : Json,
) -> (Json, Int32)? {
  let n = s.length()
  let l = lit.length()
  if i + l > n {
    return None
  }
  let mut k = 0
  while k < l {
    if s[i + k] != lit[k] {
      return None
    }
    k = k + 1
  }
  Some((value, i + l))
}

///|
fn parse_number_at(s : String, i : Int32) -> (Json, Int32)? {
  let n = s.length()
  let mut p = i
  while p < n {
    let u = s[p].to_int()
    let is_num = (u >= 48 && u <= 57) ||
      u == 45 ||
      u == 43 ||
      u == 46 ||
      u == 101 ||
      u == 69
    if !is_num {
      break
    }
    p = p + 1
  }
  if p == i {
    return None
  }
  let text = s.clamped_view(start=i, end=p).to_owned()
  match parse_double_text(text) {
    Some(d) => Some((JNum(d), p))
    None => None
  }
}

///|
fn parse_object(s : String, i : Int32) -> (Json, Int32)? {
  let n = s.length()
  let mut p = skip_ws(s, i + 1)
  let fields : Array[(String, Json)] = []
  if p < n && s[p].to_int() == 125 {
    return Some((JObj(fields), p + 1))
  }
  while p < n {
    p = skip_ws(s, p)
    let key = match parse_string_at(s, p) {
      Some((k, np)) => {
        p = np
        k
      }
      None => return None
    }
    p = skip_ws(s, p)
    if p >= n || s[p].to_int() != 58 {
      return None
    }
    p = p + 1
    let value = match parse_json_at(s, p) {
      Some((v, np)) => {
        p = np
        v
      }
      None => return None
    }
    fields.push((key, value))
    p = skip_ws(s, p)
    if p >= n {
      return None
    }
    let c = s[p].to_int()
    if c == 44 {
      p = p + 1
      continue
    }
    if c == 125 {
      return Some((JObj(fields), p + 1))
    }
    return None
  }
  None
}

///|
fn parse_array(s : String, i : Int32) -> (Json, Int32)? {
  let n = s.length()
  let mut p = skip_ws(s, i + 1)
  let items : Array[Json] = []
  if p < n && s[p].to_int() == 93 {
    return Some((JArr(items), p + 1))
  }
  while p < n {
    let value = match parse_json_at(s, p) {
      Some((v, np)) => {
        p = np
        v
      }
      None => return None
    }
    items.push(value)
    p = skip_ws(s, p)
    if p >= n {
      return None
    }
    let c = s[p].to_int()
    if c == 44 {
      p = p + 1
      continue
    }
    if c == 93 {
      return Some((JArr(items), p + 1))
    }
    return None
  }
  None
}

///|
fn parse_json_at(s : String, i : Int32) -> (Json, Int32)? {
  let p = skip_ws(s, i)
  let n = s.length()
  if p >= n {
    return None
  }
  let c = s[p].to_int()
  if c == 123 {
    return parse_object(s, p)
  }
  if c == 91 {
    return parse_array(s, p)
  }
  if c == 34 {
    return match parse_string_at(s, p) {
      Some((str, np)) => Some((JStr(str), np))
      None => None
    }
  }
  if c == 116 {
    return parse_literal(s, p, "true", JBool(true))
  }
  if c == 102 {
    return parse_literal(s, p, "false", JBool(false))
  }
  if c == 110 {
    return parse_literal(s, p, "null", JNull)
  }
  parse_number_at(s, p)
}

///|
/// Parse a complete JSON document. Returns None on malformed input.
pub fn parse_json(text : String) -> Json? {
  match parse_json_at(text, 0) {
    Some((j, pos)) =>
      if skip_ws(text, pos) == text.length() {
        Some(j)
      } else {
        None
      }
    None => None
  }
}

///|
/// Serialize a Json value back to compact JSON text.
pub fn json_stringify(j : Json) -> String {
  match j {
    JNull => "null"
    JBool(b) => b.to_string()
    JNum(d) =>
      if d == d.to_int().to_double() {
        d.to_int().to_string()
      } else {
        d.to_string()
      }
    JStr(s) => "\"" + json_escape(s) + "\""
    JArr(items) => {
      let mut out = "["
      let mut i = 0
      while i < items.length() {
        if i > 0 {
          out = out + ","
        }
        out = out + json_stringify(items[i])
        i = i + 1
      }
      out + "]"
    }
    JObj(fields) => {
      let mut out = "{"
      let mut i = 0
      while i < fields.length() {
        if i > 0 {
          out = out + ","
        }
        let (k, v) = fields[i]
        out = out + "\"" + json_escape(k) + "\":" + json_stringify(v)
        i = i + 1
      }
      out + "}"
    }
  }
}

///|
fn json_escape(s : String) -> String {
  let out : Array[Char] = []
  for c in s.iter() {
    if c == '"' {
      out.push('\\')
      out.push('"')
    } else if c == '\\' {
      out.push('\\')
      out.push('\\')
    } else if c == '\n' {
      out.push('\\')
      out.push('n')
    } else if c == '\r' {
      out.push('\\')
      out.push('r')
    } else if c == '\t' {
      out.push('\\')
      out.push('t')
    } else {
      out.push(c)
    }
  }
  String::from_iter(out.iter())
}

///|
/// Convert a JSON scalar to a typed table Value. Nested arrays/objects become
/// compact JSON strings so no information is lost.
fn json_to_value(j : Json) -> Value {
  match j {
    JNull => Null
    JBool(b) => Bool(b)
    JNum(d) =>
      if d == d.to_int().to_double() {
        Int(d.to_int())
      } else {
        Double(d)
      }
    JStr(s) => Str(s)
    JArr(_) | JObj(_) => Str(json_stringify(j))
  }
}

///|
/// Convert parsed JSON (array of objects, a single object, or a JSONL-style
/// sequence) into a Table. Column order = order of first appearance.
pub fn json_to_table(j : Json) -> Table {
  let objs : Array[Json] = match j {
    JArr(items) => items
    JObj(_) => [j]
    _ => []
  }
  let cols : Array[String] = []
  let mut i = 0
  while i < objs.length() {
    match objs[i] {
      JObj(fields) => {
        let mut k = 0
        while k < fields.length() {
          let (name, _) = fields[k]
          let mut exists = false
          let mut c = 0
          while c < cols.length() {
            if cols[c] == name {
              exists = true
            }
            c = c + 1
          }
          if !exists {
            cols.push(name)
          }
          k = k + 1
        }
      }
      _ => ()
    }
    i = i + 1
  }
  let t = Table::new(cols)
  i = 0
  while i < objs.length() {
    match objs[i] {
      JObj(fields) => {
        let row : Array[Value] = []
        let mut c = 0
        while c < cols.length() {
          let mut v : Value = Null
          let mut k = 0
          while k < fields.length() {
            let (name, value) = fields[k]
            if name == cols[c] {
              v = json_to_value(value)
            }
            k = k + 1
          }
          row.push(v)
          c = c + 1
        }
        t.rows.push(row)
      }
      _ => ()
    }
    i = i + 1
  }
  t
}

///|
/// Parse JSON Lines (one JSON object per line) into a Table.
pub fn parse_jsonl(text : String) -> Table {
  let items : Array[Json] = []
  for line in text.split("\n") {
    let s = line.trim().to_owned()
    if s.length() > 0 {
      match parse_json(s) {
        Some(j) => items.push(j)
        None => ()
      }
    }
  }
  json_to_table(JArr(items))
}

///|
/// Render the table as a JSON array of objects.
pub fn format_json(t : Table) -> String {
  let mut out = "["
  let mut r = 0
  while r < t.row_count() {
    if r > 0 {
      out = out + ","
    }
    let row = t.rows[r]
    out = out + "{"
    let mut c = 0
    while c < t.column_count() {
      if c > 0 {
        out = out + ","
      }
      out = out + "\"" + json_escape(t.columns[c]) + "\":"
      out = out + json_value_text(row[c])
      c = c + 1
    }
    out = out + "}"
    r = r + 1
  }
  out + "]"
}

///|
fn json_value_text(v : Value) -> String {
  match v {
    Null => "null"
    Bool(b) => b.to_string()
    Int(i) => i.to_string()
    Double(d) => d.to_string()
    Str(s) => "\"" + json_escape(s) + "\""
  }
}
