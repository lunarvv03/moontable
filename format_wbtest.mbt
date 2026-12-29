// Whitebox tests for output formatting.

///|
test "format: csv_field quoting" {
  assert_eq(csv_field("plain"), "plain")
  assert_eq(csv_field("a,b"), "\"a,b\"")
  assert_eq(csv_field("he said \"hi\""), "\"he said \"\"hi\"\"\"")
  assert_eq(csv_field("line1\nline2"), "\"line1\nline2\"")
}

///|
test "format: csv and tsv output" {
  let t = parse_csv("name,note\nAda,\"hello, world\"\nGrace,plain\n")
  let csv = format_csv(t)
  assert_eq(csv.contains("name,note"), true)
  assert_eq(csv.contains("\"hello, world\""), true)
  // round trip
  let back = parse_csv(csv)
  assert_eq(back.row_count(), 2)
  assert_eq(back.rows[0][1].to_string(), "hello, world")
  let tsv = format_tsv(t)
  assert_eq(tsv.contains("\t"), true)
}

///|
test "format: table renders header and rows" {
  let t = parse_csv("name,salary\nAda,120000\nGrace,130000\n")
  let plain = format_table(t, false)
  assert_eq(plain.contains("name"), true)
  assert_eq(plain.contains("Ada"), true)
  assert_eq(plain.contains("130000"), true)
  let colored = format_table(t, true)
  assert_eq(colored.length() > plain.length(), true)
}

///|
test "format: bar and line chart svg" {
  let t = parse_csv("name,total\nA,10\nB,20\nC,30\n")
  let bar = bar_chart_svg(t, "name", "total", "Sales")
  assert_eq(bar.has_prefix("<svg"), true)
  assert_eq(bar.has_suffix("</svg>"), true)
  assert_eq(bar.contains("Sales"), true)
  assert_eq(bar.contains("fill=\"#4f8cff\""), true)
  let line = line_chart_svg(t, "name", "total", "Trend")
  assert_eq(line.contains("<polyline"), true)
  assert_eq(line.has_prefix("<svg"), true)
}
