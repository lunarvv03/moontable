// moontable — non-native backend entry point.
// The full CLI (file I/O) is native-only; on wasm/js backends we still build a
// tiny executable that links the core library, proving it compiles everywhere.

///|
fn main {
  let t = @lib.parse_csv("a,b\n1,2\n")
  let _ = @lib.format_table(t, false)
  ()
}
