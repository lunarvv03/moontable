// moontable — core data model

///|
/// A scalar value in a table cell. Typed, with inference helpers.
#derive(Eq, Debug)
pub(all) enum Value {
  Null
  Bool(Bool)
  Int(Int32)
  Double(Double)
  Str(String)
}

///|
/// Human-readable rendering of a value.
pub fn Value::to_string(self : Value) -> String {
  match self {
    Null => ""
    Bool(b) => b.to_string()
    Int(i) => i.to_string()
    Double(d) => d.to_string()
    Str(s) => s
  }
}

///|
/// Try to infer a typed value from a raw string.
/// Returns Null for empty strings, Int/Double for numeric text, Bool for true/false, else Str.
pub fn infer_value(raw : String) -> Value {
  if raw == "" {
    Null
  } else if raw == "true" || raw == "false" {
    Bool(raw == "true")
  } else {
    match parse_int_text(raw) {
      Some(i) => Int(i)
      None =>
        match parse_double_text(raw) {
          Some(d) => Double(d)
          None => Str(raw)
        }
    }
  }
}

///|
/// Parse an optional-sign decimal integer from a string. Returns None if invalid.
pub fn parse_int_text(raw : String) -> Int32? {
  let units = raw.code_units()
  let n = units.length()
  if n == 0 {
    return None
  }
  let mut i = 0
  let mut neg = false
  let first = units[0].to_int()
  if first == 45 || first == 43 {
    neg = first == 45
    i = 1
    if i >= n {
      return None
    }
  }
  let mut acc = 0
  while i < n {
    let u = units[i].to_int()
    if u < 48 || u > 57 {
      return None
    }
    acc = acc * 10 + (u - 48)
    i = i + 1
  }
  if neg {
    Some(-acc)
  } else {
    Some(acc)
  }
}

///|
/// Parse a decimal floating-point number (optional sign, fraction, exponent).
/// Returns None if the text is not a valid number.
pub fn parse_double_text(raw : String) -> Double? {
  let units = raw.code_units()
  let n = units.length()
  if n == 0 {
    return None
  }
  let mut i = 0
  let mut neg = false
  let first = units[0].to_int()
  if first == 45 || first == 43 {
    neg = first == 45
    i = 1
    if i >= n {
      return None
    }
  }
  // integer part
  let mut int_part = 0.0
  let mut int_digits = 0
  while i < n {
    let u = units[i].to_int()
    if u < 48 || u > 57 {
      break
    }
    int_part = int_part * 10.0 + (u - 48).to_double()
    int_digits = int_digits + 1
    i = i + 1
  }
  // fraction part
  let mut frac_part = 0.0
  let mut frac_digits = 0
  let mut saw_dot = false
  if i < n && units[i].to_int() == 46 {
    saw_dot = true
    i = i + 1
    while i < n {
      let u = units[i].to_int()
      if u < 48 || u > 57 {
        break
      }
      frac_part = frac_part * 10.0 + (u - 48).to_double()
      frac_digits = frac_digits + 1
      i = i + 1
    }
  }
  if int_digits == 0 && frac_digits == 0 {
    return None
  }
  // exponent part
  let mut exp = 0
  if i < n {
    let e = units[i].to_int()
    if e == 101 || e == 69 {
      i = i + 1
      let mut exp_neg = false
      if i < n {
        let s = units[i].to_int()
        if s == 45 || s == 43 {
          exp_neg = s == 45
          i = i + 1
        }
      }
      let mut exp_digits = 0
      while i < n {
        let u = units[i].to_int()
        if u < 48 || u > 57 {
          return None
        }
        exp = exp * 10 + (u - 48)
        exp_digits = exp_digits + 1
        i = i + 1
      }
      if exp_digits == 0 {
        return None
      }
      if exp_neg {
        exp = -exp
      }
    } else {
      return None
    }
  }
  if i < n {
    return None
  }
  let mut value = int_part + frac_part / pow10(frac_digits)
  if exp != 0 {
    if exp > 0 {
      value = value * pow10(exp)
    } else {
      value = value / pow10(-exp)
    }
  }
  // Normalize so that Exxx notation or a plain dot is reflected by Double::to_string
  if saw_dot || exp != 0 {
    if neg {
      Some(-value)
    } else {
      Some(value)
    }
  } else if neg {
    Some(-value)
  } else {
    Some(value)
  }
}

///|
fn pow10(n : Int32) -> Double {
  let mut r = 1.0
  let mut i = 0
  while i < n {
    r = r * 10.0
    i = i + 1
  }
  r
}

///|
/// A table: named columns plus rows of values.
pub struct Table {
  columns : Array[String]
  rows : Array[Array[Value]]
}

///|
/// Create an empty table with the given column names.
pub fn Table::new(columns : Array[String]) -> Table {
  { columns, rows: [], }
}

///|
/// Number of data rows in the table.
pub fn Table::row_count(self : Table) -> Int32 {
  self.rows.length()
}

///|
/// Number of columns in the table.
pub fn Table::column_count(self : Table) -> Int32 {
  self.columns.length()
}
