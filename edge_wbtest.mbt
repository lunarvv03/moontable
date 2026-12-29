// Edge-case tests across the library.

///|
test "csv: CR-only line endings" {
  let t = parse_csv("a,b\r1,2\r3,4")
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[1][1], Int(4))
}

///|
test "csv: no trailing newline and trailing comma" {
  let t = parse_csv("a,b,\n1,2,")
  assert_eq(t.column_count(), 3)
  assert_eq(t.row_count(), 1)
  assert_eq(t.rows[0][2], Null)
}

///|
test "csv: unicode cells and single column" {
  let t = parse_csv("名称\n月兔\n用户")
  assert_eq(t.column_count(), 1)
  assert_eq(t.rows[0][0], Str("月兔"))
  assert_eq(t.rows[1][0], Str("用户"))
}

///|
test "csv: field of only quotes" {
  let t = parse_csv("a,b\n\"\",\"\"\"\"\n")
  assert_eq(t.rows[0][0], Null)
  assert_eq(t.rows[0][1], Str("\""))
}

///|
test "csv: multiline quoted field followed by more rows" {
  let t = parse_csv("a,b\n\"x\ny\",1\nz,2\n")
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[0][0].to_string(), "x\ny")
  assert_eq(t.rows[1][0], Str("z"))
}

///|
test "query: bool filter" {
  let t = parse_csv("name,active\nA,true\nB,false\nC,true\n")
  let act = t.filter_rows([Condition::new("active", Eq, "true")])
  assert_eq(act.row_count(), 2)
  let off = t.filter_rows([Condition::new("active", Ne, "true")])
  assert_eq(off.row_count(), 1)
}

///|
test "query: starts-with and ends-with filters" {
  let t = parse_csv("code\nab-01\nab-02\ncd-03\n")
  assert_eq(
    t.filter_rows([Condition::new("code", StartsWith, "ab")]).row_count(),
    2,
  )
  assert_eq(
    t.filter_rows([Condition::new("code", EndsWith, "03")]).row_count(),
    1,
  )
}

///|
test "query: sort string column descending" {
  let t = parse_csv("n\nb\na\nc\n")
  let s = t.sort_by_column("n", false)
  assert_eq(s.rows[0][0], Str("c"))
  assert_eq(s.rows[2][0], Str("a"))
}

///|
test "query: multi-column group by" {
  let t = parse_csv(
    "dept,level,pay\neng,1,100\neng,2,200\neng,1,120\nops,1,90\n",
  )
  let g = t.group_aggregate(["dept", "level"], [
    Agg::new("_", Count),
    Agg::new("pay", Sum),
  ])
  assert_eq(g.column_count(), 4)
  assert_eq(g.row_count(), 3)
  // find eng/1 row -> count 2 sum 220
  let mut i = 0
  let mut found = false
  while i < g.rows.length() {
    if g.rows[i][0].to_string() == "eng" && g.rows[i][1].to_string() == "1" {
      found = true
      assert_eq(g.rows[i][2].to_string(), "2")
      assert_eq(g.rows[i][3].to_string(), "220")
    }
    i = i + 1
  }
  assert_eq(found, true)
}

///|
test "query: count ignores nulls, aggregate on empty group" {
  let t = parse_csv("g,x\na,1\na,\nb,2\n")
  let g = t.group_aggregate(["g"], [Agg::new("x", Count)])
  let mut i = 0
  let mut a_count = -1
  while i < g.rows.length() {
    if g.rows[i][0].to_string() == "a" {
      a_count = if g.rows[i][1].to_string() == "1" { 1 } else { -1 }
    }
    i = i + 1
  }
  assert_eq(a_count, 1)
}

///|
test "query: join matches int and double keys" {
  let left = parse_csv("k,v\n1,a\n2,b\n")
  let right = parse_csv("k,w\n1.0,x\n")
  let j = left.join_inner(right, "k", "k")
  assert_eq(j.row_count(), 1)
  assert_eq(j.rows[0][3], Str("x"))
}

///|
test "query: select duplicated columns keeps order" {
  let t = parse_csv("a,b\n1,2\n")
  let s = t.select_columns(["b", "a", "b"])
  assert_eq(s.columns[0], "b")
  assert_eq(s.columns[1], "a")
  assert_eq(s.columns[2], "b")
  assert_eq(s.rows[0][0], Int(2))
}

///|
test "value: ordering across types" {
  assert_eq(compare_values(Bool(false), Bool(true)), -1)
  assert_eq(compare_values(Str("a"), Str("b")), -1)
  assert_eq(compare_values(Int(3), Double(3.0)), 0)
  assert_eq(compare_values(Int(4), Double(3.9)), 1)
  assert_eq(compare_values(Null, Null), 0)
  assert_eq(compare_values(Str("x"), Null), 1)
}

///|
test "format: empty table placeholder" {
  let t = Table::new([])
  assert_eq(format_table(t, false), "(empty table)")
  assert_eq(format_csv(t), "")
  assert_eq(format_json(t), "[]")
}

///|
test "format: csv field with CRLF needs quoting" {
  assert_eq(csv_field("a\r\nb"), "\"a\r\nb\"")
  assert_eq(csv_field("plain "), "plain ")
}
