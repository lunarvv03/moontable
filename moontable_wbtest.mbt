// Whitebox tests for the core value model and CSV reader.

///|
fn sample_csv() -> Table {
  parse_csv("name,age,score,active\nAda,36,98.5,true\nGrace,85,100,false\n\n")
}

///|
test "csv: basic parse and typing" {
  let t = sample_csv()
  assert_eq(t.column_count(), 4)
  assert_eq(t.row_count(), 2)
  assert_eq(t.columns[0], "name")
  assert_eq(t.rows[0][0], Str("Ada"))
  assert_eq(t.rows[0][1], Int(36))
  assert_eq(t.rows[0][2], Double(98.5))
  assert_eq(t.rows[0][3], Bool(true))
  assert_eq(t.rows[1][1], Int(85))
  assert_eq(t.rows[1][3], Bool(false))
}

///|
test "csv: quoted fields with commas, quotes and newlines" {
  let t = parse_csv(
    "name,note\n\"Ada Lovelace\",\"hello, \"\"world\"\"\"\n\"line\nbreak\",plain\n",
  )
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[0][1], Str("hello, \"world\""))
  assert_eq(t.rows[1][0], Str("line\nbreak"))
  assert_eq(t.rows[1][1], Str("plain"))
}

///|
test "csv: CRLF record endings and trailing newline" {
  let t = parse_csv("a,b\r\n1,2\r\n3,4\r\n")
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[1][0], Int(3))
  assert_eq(t.rows[1][1], Int(4))
}

///|
test "csv: empty input and header-only input" {
  let empty = parse_csv("")
  assert_eq(empty.column_count(), 0)
  assert_eq(empty.row_count(), 0)
  let header_only = parse_csv("a,b,c\n")
  assert_eq(header_only.column_count(), 3)
  assert_eq(header_only.row_count(), 0)
}

///|
test "csv: short rows are padded with Null" {
  let t = parse_csv("a,b,c\n1,2\n")
  assert_eq(t.row_count(), 1)
  assert_eq(t.rows[0][2], Null)
}

///|
test "value: number parsing" {
  assert_eq(parse_int_text("42"), Some(42))
  assert_eq(parse_int_text("-17"), Some(-17))
  assert_eq(parse_int_text("+5"), Some(5))
  assert_eq(parse_int_text(""), None)
  assert_eq(parse_int_text("-"), None)
  assert_eq(parse_int_text("12a"), None)
  assert_eq(parse_double_text("1.5"), Some(1.5))
  assert_eq(parse_double_text("-0.25"), Some(-0.25))
  assert_eq(parse_double_text("2e3"), Some(2000.0))
  assert_eq(parse_double_text("1.5e-1"), Some(0.15))
  assert_eq(parse_double_text("abc"), None)
  assert_eq(parse_double_text("1.2.3"), None)
}

///|
test "value: to_string and inference" {
  assert_eq(infer_value("hello"), Str("hello"))
  assert_eq(infer_value(""), Null)
  assert_eq(infer_value("true"), Bool(true))
  assert_eq(infer_value("7"), Int(7))
  assert_eq(infer_value("7.5"), Double(7.5))
  assert_eq(Int(3).to_string(), "3")
  assert_eq(Double(1.5).to_string(), "1.5")
  assert_eq(Str("x").to_string(), "x")
  assert_eq(Null.to_string(), "")
}
