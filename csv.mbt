// moontable — CSV reader (RFC 4180)

///|
/// Parse RFC 4180 CSV text into a Table. The first record is the header row.
/// Supports quoted fields, embedded quotes ("") and commas/newlines inside quotes.
/// Fully empty records are skipped; short records are padded with Null cells.
fn parse_delimited(text : String, delim : Char) -> Table {
  let raw_rows : Array[Array[String]] = []
  let mut row : Array[String] = []
  let cell : Array[Char] = []
  let mut in_quotes = false
  let mut pending_quote = false
  let mut skip_lf = false
  let mut row_pending = false

  for c in text.iter() {
    if skip_lf {
      skip_lf = false
      if c == '\n' {
        continue
      }
    }
    if in_quotes {
      if pending_quote {
        if c == '"' {
          cell.push('"')
          pending_quote = false
          continue
        } else {
          in_quotes = false
          pending_quote = false
          // fall through: process `c` as an unquoted character
        }
      } else if c == '"' {
        pending_quote = true
        continue
      } else {
        cell.push(c)
        continue
      }
    }
    // outside quotes
    if c == '"' && cell.length() == 0 {
      in_quotes = true
      row_pending = true
      continue
    }
    if c == delim {
      row.push(String::from_iter(cell.iter()))
      cell.clear()
      row_pending = true
      continue
    }
    if c == '\n' || c == '\r' {
      row.push(String::from_iter(cell.iter()))
      cell.clear()
      raw_rows.push(row)
      row = []
      row_pending = false
      if c == '\r' {
        skip_lf = true
      }
      continue
    }
    cell.push(c)
    row_pending = true
  }
  // close a trailing quote
  if pending_quote {
    in_quotes = false
    pending_quote = false
  }
  if row_pending || row.length() > 0 || cell.length() > 0 {
    row.push(String::from_iter(cell.iter()))
    raw_rows.push(row)
  }

  // drop fully empty records (a single empty cell from blank lines)
  let records : Array[Array[String]] = []
  for r in raw_rows {
    if !(r.length() == 1 && r[0] == "") {
      records.push(r)
    }
  }

  let columns = if records.length() > 0 { records[0] } else { [] }
  let table = Table::new(columns)
  let mut ri = 1
  while ri < records.length() {
    let r = records[ri]
    let values : Array[Value] = []
    let mut ci = 0
    while ci < table.columns.length() {
      let raw = if ci < r.length() { r[ci] } else { "" }
      values.push(infer_value(raw))
      ci = ci + 1
    }
    table.rows.push(values)
    ri = ri + 1
  }
  table
}

///|
/// Parse RFC 4180 CSV text (comma separated).
pub fn parse_csv(text : String) -> Table {
  parse_delimited(text, ',')
}

///|
/// Parse tab-separated values. Quoting rules follow the same state machine
/// as CSV so quoted tabs/newlines keep working.
pub fn parse_tsv(text : String) -> Table {
  parse_delimited(text, '\t')
}
