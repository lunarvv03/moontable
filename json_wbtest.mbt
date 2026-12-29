// Whitebox tests for JSON / JSONL support.

///|
test "json: parse scalars and escapes" {
  assert_eq(parse_json("42"), Some(JNum(42.0)))
  assert_eq(parse_json("\"hi\""), Some(JStr("hi")))
  assert_eq(parse_json("true"), Some(JBool(true)))
  assert_eq(parse_json("false"), Some(JBool(false)))
  assert_eq(parse_json("null"), Some(JNull))
  assert_eq(parse_json("2.5e1"), Some(JNum(25.0)))
  assert_eq(parse_json("\"a\\\"b\\\\c\""), Some(JStr("a\"b\\c")))
  assert_eq(parse_json("\"line\\nbreak\""), Some(JStr("line\nbreak")))
  assert_eq(parse_json("\"\\u4e2d\""), Some(JStr("中")))
}

///|
test "json: parse nested objects and arrays" {
  let doc = parse_json("{\"a\":[1,2,{\"b\":null}],\"c\":{\"d\":\"x\"}}")
  match doc {
    Some(JObj(fields)) => {
      assert_eq(fields.length(), 2)
      assert_eq(fields[0].0, "a")
      assert_eq(fields[1].0, "c")
    }
    _ => fail("expected object")
  }
}

///|
test "json: malformed input returns None" {
  assert_eq(parse_json("{"), None)
  assert_eq(parse_json("[1,]"), None)
  assert_eq(parse_json("{\"a\" 1}"), None)
  assert_eq(parse_json("nope"), None)
  assert_eq(parse_json("{\"a\":1} trailing"), None)
}

///|
test "json: table conversion from array of objects" {
  let t = json_to_table(
    parse_json("[{\"a\":1,\"b\":\"x\"},{\"a\":2,\"c\":true}]").unwrap(),
  )
  assert_eq(t.column_count(), 3)
  assert_eq(t.columns[0], "a")
  assert_eq(t.columns[1], "b")
  assert_eq(t.columns[2], "c")
  assert_eq(t.row_count(), 2)
  assert_eq(t.rows[0][1], Str("x"))
  assert_eq(t.rows[1][1], Null)
  assert_eq(t.rows[1][2], Bool(true))
}

///|
test "json: single object becomes one row" {
  let t = json_to_table(parse_json("{\"k\":\"v\"}").unwrap())
  assert_eq(t.row_count(), 1)
  assert_eq(t.columns[0], "k")
  assert_eq(t.rows[0][0].to_string(), "v")
}

///|
test "jsonl: parse lines and skip blanks" {
  let t = parse_jsonl("{\"x\":1}\n\n{\"x\":2,\"y\":\"z\"}\n")
  assert_eq(t.row_count(), 2)
  assert_eq(t.column_count(), 2)
  assert_eq(t.rows[0][0], Int(1))
  assert_eq(t.rows[1][1], Str("z"))
}

///|
test "json: nested values become stringified strings" {
  let t = parse_jsonl("{\"a\":[1,2],\"o\":{\"k\":true}}\n")
  assert_eq(t.rows[0][0], Str("[1,2]"))
  assert_eq(t.rows[0][1], Str("{\"k\":true}"))
}

///|
test "json: format output parses back" {
  let t = parse_jsonl(
    "{\"name\":\"Ada\",\"score\":95.5}\n{\"name\":\"Grace\",\"score\":88}\n",
  )
  let json = format_json(t)
  let back = json_to_table(parse_json(json).unwrap())
  assert_eq(back.row_count(), 2)
  assert_eq(back.columns[0], "name")
  assert_eq(back.rows[0][1], Double(95.5))
  assert_eq(back.rows[1][1], Int(88))
}

///|
test "json: stringify round trip" {
  let doc = "{\"a\":[true,null,\"x\"],\"b\":1.5}"
  assert_eq(json_stringify(parse_json(doc).unwrap()), doc)
}
