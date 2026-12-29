// Whitebox tests for the query-DSL parsing helpers (also used by the web demo).

///|
test "parse: find_substring and split_commas" {
  assert_eq(find_substring("abcabc", "bc"), Some(1))
  assert_eq(find_substring("abc", "x"), None)
  assert_eq(find_substring("abc", ""), Some(0))
  let parts = split_commas(" a , b,c ")
  assert_eq(parts.length(), 3)
  assert_eq(parts[0], "a")
  assert_eq(parts[1], "b")
  assert_eq(parts[2], "c")
}

///|
test "parse: conditions with every operator" {
  let cases : Array[(String, Int32)] = [
    ("a>=1", 0),
    ("a<=2", 1),
    ("a!=3", 2),
    ("a=4", 3),
    ("a>5", 4),
    ("a<6", 5),
    ("a~x", 6),
    ("a^y", 7),
    ("a$z", 8),
  ]
  let mut i = 0
  while i < cases.length() {
    let (expr, expect) = cases[i]
    match parse_condition(expr) {
      Some(c) => {
        assert_eq(c.column, "a")
        match c.op {
          Op::Ge => assert_eq(expect, 0)
          Op::Le => assert_eq(expect, 1)
          Op::Ne => assert_eq(expect, 2)
          Op::Eq => assert_eq(expect, 3)
          Op::Gt => assert_eq(expect, 4)
          Op::Lt => assert_eq(expect, 5)
          Op::Contains => assert_eq(expect, 6)
          Op::StartsWith => assert_eq(expect, 7)
          Op::EndsWith => assert_eq(expect, 8)
        }
      }
      None => fail("unexpected parse failure for " + expr)
    }
    i = i + 1
  }
  assert_eq(parse_condition("nonsense") is None, true)
}

///|
test "parse: aggregate specs" {
  let aggs = parse_agg_spec(
    "sum(x),avg(x),count(_),min(x),max(x),bogus(x),oops",
  )
  assert_eq(aggs.length(), 5)
  match aggs[0].kind {
    AggKind::Sum => assert_eq(aggs[0].column, "x")
    _ => fail("expected sum")
  }
  match aggs[2].kind {
    AggKind::Count => assert_eq(aggs[2].column, "_")
    _ => fail("expected count")
  }
  match aggs[4].kind {
    AggKind::Max => assert_eq(aggs[4].column, "x")
    _ => fail("expected max")
  }
}
