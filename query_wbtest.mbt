// Whitebox tests for the query engine.

///|
fn qsample() -> Table {
  parse_csv(
    "name,dept,salary,score\nAda,eng,120000,95.5\nGrace,eng,130000,88.0\nLinus,eng,110000,91.5\nMargaret,ops,90000,99.0\nAlan,research,105000,85.0\n",
  )
}

///|
test "query: filter equals, greater than, contains" {
  let t = qsample()
  let eng = t.filter_rows([Condition::new("dept", Eq, "eng")])
  assert_eq(eng.row_count(), 3)
  let rich = t.filter_rows([Condition::new("salary", Gt, "100000")])
  assert_eq(rich.row_count(), 4)
  // numeric equality across Int/Double inference
  let exact = t.filter_rows([Condition::new("salary", Eq, "120000")])
  assert_eq(exact.row_count(), 1)
  let names = t.filter_rows([Condition::new("name", Contains, "lin")])
  // contains is case-insensitive
  assert_eq(names.row_count(), 1)
  assert_eq(names.rows[0][0].to_string(), "Linus")
  // AND of two conditions
  let both = t.filter_rows([
    Condition::new("dept", Eq, "eng"),
    Condition::new("score", Ge, "92"),
  ])
  assert_eq(both.row_count(), 1)
  assert_eq(both.rows[0][0].to_string(), "Ada")
  // unknown column rejects everything
  let bad = t.filter_rows([Condition::new("nope", Eq, "x")])
  assert_eq(bad.row_count(), 0)
}

///|
test "query: select reorders and skips unknown columns" {
  let t = qsample()
  let s = t.select_columns(["name", "salary", "missing"])
  assert_eq(s.column_count(), 2)
  assert_eq(s.columns[0], "name")
  assert_eq(s.columns[1], "salary")
  assert_eq(s.row_count(), 5)
  assert_eq(s.rows[1][0].to_string(), "Grace")
}

///|
test "query: sort by numeric and string columns" {
  let t = qsample()
  let by_salary = t.sort_by_column("salary", true)
  assert_eq(by_salary.rows[0][0].to_string(), "Margaret")
  assert_eq(by_salary.rows[4][0].to_string(), "Grace")
  let desc = t.sort_by_column("salary", false)
  assert_eq(desc.rows[0][0].to_string(), "Grace")
  let by_name = t.sort_by_column("name", true)
  assert_eq(by_name.rows[0][0].to_string(), "Ada")
  // unknown column returns unchanged
  let same = t.sort_by_column("missing", true)
  assert_eq(same.rows[0][0].to_string(), "Ada")
}

///|
test "query: head and tail" {
  let t = qsample()
  assert_eq(t.head(2).row_count(), 2)
  assert_eq(t.head(99).row_count(), 5)
  assert_eq(t.head(0).row_count(), 0)
  assert_eq(t.tail(2).row_count(), 2)
  assert_eq(t.tail(2).rows[0][0].to_string(), "Margaret")
  assert_eq(t.tail(99).row_count(), 5)
}

///|
test "query: group aggregate" {
  let t = qsample()
  let g = t.group_aggregate(["dept"], [
    Agg::new("_", Count),
    Agg::new("salary", Sum),
    Agg::new("salary", Avg),
    Agg::new("salary", Max),
    Agg::new("salary", Min),
  ])
  assert_eq(g.column_count(), 6)
  assert_eq(g.columns[0], "dept")
  assert_eq(g.columns[1], "count")
  assert_eq(g.columns[2], "salary_sum")
  assert_eq(g.columns[3], "salary_avg")
  assert_eq(g.columns[4], "salary_max")
  assert_eq(g.columns[5], "salary_min")
  assert_eq(g.row_count(), 3)
  // eng group: count 3, sum 360000, avg 120000, max 130000, min 110000
  let mut eng_row = -1
  let mut i = 0
  while i < g.rows.length() {
    if g.rows[i][0].to_string() == "eng" {
      eng_row = i
    }
    i = i + 1
  }
  assert_eq(eng_row >= 0, true)
  assert_eq(g.rows[eng_row][1].to_string(), "3")
  assert_eq(g.rows[eng_row][2].to_string(), "360000")
  assert_eq(g.rows[eng_row][3].to_string(), "120000")
  assert_eq(g.rows[eng_row][4].to_string(), "130000")
  assert_eq(g.rows[eng_row][5].to_string(), "110000")
}

///|
test "query: inner join on key" {
  let left = parse_csv("name,dept\nAda,eng\nGrace,eng\nAlan,research\n")
  let right = parse_csv("dept,floor\neng,3\nresearch,5\n")
  let j = left.join_inner(right, "dept", "dept")
  assert_eq(j.column_count(), 4)
  assert_eq(j.row_count(), 3)
  // output columns: name, dept, dept, floor
  assert_eq(j.columns[0], "name")
  assert_eq(j.columns[3], "floor")
  assert_eq(j.rows[0][3].to_string(), "3")
  let no_match = left.join_inner(right, "dept", "nope")
  assert_eq(no_match.row_count(), 0)
}

///|
test "query: comparison operators" {
  let v = Int(5)
  assert_eq(matches_condition(v, Eq, "5"), true)
  assert_eq(matches_condition(Str("abc"), Eq, "abc"), true)
  assert_eq(matches_condition(Str("abc"), StartsWith, "ab"), true)
  assert_eq(matches_condition(Str("abc"), EndsWith, "bc"), true)
  assert_eq(matches_condition(Str("abc"), Contains, "B"), true)
  assert_eq(matches_condition(v, Ne, "6"), true)
  assert_eq(matches_condition(v, Lt, "6"), true)
  assert_eq(matches_condition(v, Le, "5"), true)
  assert_eq(matches_condition(Double(5.0), Eq, "5"), true)
  assert_eq(matches_condition(Null, Eq, ""), true)
  assert_eq(compare_values(Null, Int(1)), -1)
  assert_eq(compare_values(Int(2), Double(2.5)), -1)
  assert_eq(compare_values(Str("a"), Int(1)), 1)
}
