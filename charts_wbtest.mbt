// Whitebox tests for TSV input, new chart types and number formatting.

///|
test "tsv: basic parse" {
  let t = parse_tsv("name\tage\tok\nAda\t36\ttrue\n")
  assert_eq(t.column_count(), 3)
  assert_eq(t.columns[0], "name")
  assert_eq(t.rows[0][0], Str("Ada"))
  assert_eq(t.rows[0][1], Int(36))
  assert_eq(t.rows[0][2], Bool(true))
}

///|
test "tsv: quoted fields keep tabs and newlines" {
  let t = parse_tsv("a\tb\n\"x\ty\"\t1\n\"l1\nl2\"\t2\n")
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[0][0], Str("x\ty"))
  assert_eq(t.rows[1][0], Str("l1\nl2"))
}

///|
test "histogram: svg structure" {
  let t = parse_csv("x\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n")
  let svg = histogram_svg(t, "x", 5, "Dist")
  assert_eq(svg.has_prefix("<svg"), true)
  assert_eq(svg.has_suffix("</svg>"), true)
  assert_eq(svg.contains("Dist"), true)
  assert_eq(svg.contains("#38c172"), true)
}

///|
test "scatter: svg structure" {
  let t = parse_csv("x,y\n1,2\n2,4\n3,6\n")
  let svg = scatter_chart_svg(t, "x", "y", "XY")
  assert_eq(svg.has_prefix("<svg"), true)
  assert_eq(svg.contains("<circle"), true)
  assert_eq(svg.contains("#f2b134"), true)
  assert_eq(svg.contains("XY"), true)
}

///|
test "format: fmt_num rounds to at most two decimals" {
  assert_eq(fmt_num(120000.0), "120000")
  assert_eq(fmt_num(1.5), "1.5")
  assert_eq(fmt_num(0.07), "0.07")
  assert_eq(fmt_num(-3.25), "-3.25")
  assert_eq(fmt_num(0.004), "0")
}

///|
test "histogram: single value column edge" {
  let t = parse_csv("x\n5\n5\n5\n")
  let svg = histogram_svg(t, "x", 10, "Const")
  assert_eq(svg.contains("#38c172"), true)
}

///|
test "scatter: non-numeric x falls back to row index" {
  let t = parse_csv("name,score\nA,1\nB,2\nC,3\n")
  let svg = scatter_chart_svg(t, "name", "score", "Idx")
  assert_eq(svg.contains("<circle"), true)
}
