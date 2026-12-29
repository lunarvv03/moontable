function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB12MutArrayViewGRPB5ArrayGRP29lunarvv039moontable5ValueEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0DTP29lunarvv039moontable5Value4Null() {}
_M0DTP29lunarvv039moontable5Value4Null.prototype.$tag = 0;
var _M0DTP29lunarvv039moontable5Value4Null__ = new _M0DTP29lunarvv039moontable5Value4Null();
function _M0DTP29lunarvv039moontable5Value4Bool(param0) {
  this._0 = param0;
}
_M0DTP29lunarvv039moontable5Value4Bool.prototype.$tag = 1;
function _M0DTP29lunarvv039moontable5Value3Int(param0) {
  this._0 = param0;
}
_M0DTP29lunarvv039moontable5Value3Int.prototype.$tag = 2;
function _M0DTP29lunarvv039moontable5Value6Double(param0) {
  this._0 = param0;
}
_M0DTP29lunarvv039moontable5Value6Double.prototype.$tag = 3;
function _M0DTP29lunarvv039moontable5Value3Str(param0) {
  this._0 = param0;
}
_M0DTP29lunarvv039moontable5Value3Str.prototype.$tag = 4;
function _M0TP29lunarvv039moontable5Table(param0, param1) {
  this.columns = param0;
  this.rows = param1;
}
function _M0TPB5ArrayGRPB5ArrayGRP29lunarvv039moontable5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP29lunarvv039moontable9Condition(param0, param1, param2) {
  this.column = param0;
  this.op = param1;
  this.value = param2;
}
function _M0TP29lunarvv039moontable3Agg(param0, param1) {
  this.column = param0;
  this.kind = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP29lunarvv039moontable5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP29lunarvv039moontable3AggE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP29lunarvv039moontable9ConditionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS295GcE = 0;
var _M0MPB4Iter4nextN6constrS296GcE = 0;
var _M0MPB4Iter4IterN6constrS305GcE = 0;
var _M0FP29lunarvv039moontable15find__substringN6constrS1170 = 0;
var _M0MPC16string6String4trimN6recordS728 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4trimN6recordS721 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP29lunarvv039moontable15parse__agg__oneN6recordS1236 = new _M0TPC16string10StringView(")", 0, 1);
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1188 = { _0: ">=", _1: 3 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1189 = { _0: "<=", _1: 5 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1190 = { _0: "!=", _1: 1 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1191 = { _0: "=", _1: 0 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1192 = { _0: ">", _1: 2 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1193 = { _0: "<", _1: 4 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1194 = { _0: "~", _1: 6 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1195 = { _0: "^", _1: 7 };
var _M0FP29lunarvv039moontable16parse__conditionN5tupleS1196 = { _0: "$", _1: 8 };
var _M0MPC16string10StringView4findN6constrS461 = 0;
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP29lunarvv039moontable5ValueEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP29lunarvv039moontable5ValueEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP29lunarvv039moontable5ValueEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP29lunarvv039moontable5ValueEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP29lunarvv039moontable5ValueEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS296GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS295GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS305GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String10from__iter(iter) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, _c);
      continue;
    }
  }
  return buf.val;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS461;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP29lunarvv039moontable5ValueEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS721;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS728;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String11code__units(self) {
  const _p = self.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  return new _M0TPB9ArrayViewGkE(_bind, 0, _bind.length);
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGcE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGcE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return -1;
    }
  }, len);
}
function _M0MPC15array5Array4iterGcE(self) {
  return _M0MPC15array9ArrayView4iterGcE(new _M0TPB9ArrayViewGcE(self.buf, 0, self.len));
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S809GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S810GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S809GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S809GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S809GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S810GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S810GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S810GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S810GRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(_M0MPC15array12MutArrayView5sliceGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRPB5ArrayGRP29lunarvv039moontable5ValueEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(new _M0TPB12MutArrayViewGRPB5ArrayGRP29lunarvv039moontable5ValueEE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGsE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array5clearGcE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MP29lunarvv039moontable5Value10to__string(self) {
  switch (self.$tag) {
    case 0: {
      return "";
    }
    case 1: {
      const _Bool = self;
      const _b = _Bool._0;
      return _b ? "true" : "false";
    }
    case 2: {
      const _Int = self;
      const _i = _Int._0;
      return _M0MPC13int3Int18to__string_2einner(_i, 10);
    }
    case 3: {
      const _Double = self;
      const _d = _Double._0;
      return String(_d);
    }
    default: {
      const _Str = self;
      return _Str._0;
    }
  }
}
function _M0FP29lunarvv039moontable5pow10(n) {
  let r = 1;
  let i = 0;
  while (true) {
    if (i < n) {
      r = r * 10;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return r;
}
function _M0FP29lunarvv039moontable19parse__double__text(raw) {
  const units = _M0MPC16string6String11code__units(raw);
  const n = units.end - units.start | 0;
  if (n === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let i = 0;
  let neg = false;
  if (0 >= (units.end - units.start | 0)) {
    $panic();
  }
  const first = units.buf[units.start];
  if (first === 45 || first === 43) {
    neg = first === 45;
    i = 1;
    if (i >= n) {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
  let int_part = 0;
  let int_digits = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= (units.end - units.start | 0)) {
        $panic();
      }
      const u = units.buf[units.start + _bind | 0];
      if (u < 48 || u > 57) {
        break;
      }
      int_part = int_part * 10 + ((u - 48 | 0) + 0);
      int_digits = int_digits + 1 | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let frac_part = 0;
  let frac_digits = 0;
  let saw_dot = false;
  let _tmp;
  if (i < n) {
    const _bind = i;
    if (_bind < 0 || _bind >= (units.end - units.start | 0)) {
      $panic();
    }
    _tmp = units.buf[units.start + _bind | 0] === 46;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    saw_dot = true;
    i = i + 1 | 0;
    while (true) {
      if (i < n) {
        const _bind = i;
        if (_bind < 0 || _bind >= (units.end - units.start | 0)) {
          $panic();
        }
        const u = units.buf[units.start + _bind | 0];
        if (u < 48 || u > 57) {
          break;
        }
        frac_part = frac_part * 10 + ((u - 48 | 0) + 0);
        frac_digits = frac_digits + 1 | 0;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (int_digits === 0 && frac_digits === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let exp = 0;
  if (i < n) {
    const _bind = i;
    if (_bind < 0 || _bind >= (units.end - units.start | 0)) {
      $panic();
    }
    const e = units.buf[units.start + _bind | 0];
    if (e === 101 || e === 69) {
      i = i + 1 | 0;
      let exp_neg = false;
      if (i < n) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= (units.end - units.start | 0)) {
          $panic();
        }
        const s = units.buf[units.start + _bind$2 | 0];
        if (s === 45 || s === 43) {
          exp_neg = s === 45;
          i = i + 1 | 0;
        }
      }
      let exp_digits = 0;
      while (true) {
        if (i < n) {
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= (units.end - units.start | 0)) {
            $panic();
          }
          const u = units.buf[units.start + _bind$2 | 0];
          if (u < 48 || u > 57) {
            return _M0DTPC16option6OptionGdE4None__;
          }
          exp = (Math.imul(exp, 10) | 0) + (u - 48 | 0) | 0;
          exp_digits = exp_digits + 1 | 0;
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (exp_digits === 0) {
        return _M0DTPC16option6OptionGdE4None__;
      }
      if (exp_neg) {
        exp = -exp | 0;
      }
    } else {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
  if (i < n) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let value = int_part + frac_part / _M0FP29lunarvv039moontable5pow10(frac_digits);
  if (exp !== 0) {
    if (exp > 0) {
      value = value * _M0FP29lunarvv039moontable5pow10(exp);
    } else {
      value = value / _M0FP29lunarvv039moontable5pow10(-exp | 0);
    }
  }
  return saw_dot || exp !== 0 ? (neg ? new _M0DTPC16option6OptionGdE4Some(-value) : new _M0DTPC16option6OptionGdE4Some(value)) : neg ? new _M0DTPC16option6OptionGdE4Some(-value) : new _M0DTPC16option6OptionGdE4Some(value);
}
function _M0FP29lunarvv039moontable16parse__int__text(raw) {
  const units = _M0MPC16string6String11code__units(raw);
  const n = units.end - units.start | 0;
  if (n === 0) {
    return undefined;
  }
  let i = 0;
  let neg = false;
  if (0 >= (units.end - units.start | 0)) {
    $panic();
  }
  const first = units.buf[units.start];
  if (first === 45 || first === 43) {
    neg = first === 45;
    i = 1;
    if (i >= n) {
      return undefined;
    }
  }
  let acc = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= (units.end - units.start | 0)) {
        $panic();
      }
      const u = units.buf[units.start + _bind | 0];
      if (u < 48 || u > 57) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (u - 48 | 0) | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return neg ? -acc | 0 : acc;
}
function _M0FP29lunarvv039moontable12infer__value(raw) {
  if (raw === "") {
    return _M0DTP29lunarvv039moontable5Value4Null__;
  } else {
    if (raw === "true" || raw === "false") {
      return new _M0DTP29lunarvv039moontable5Value4Bool(raw === "true");
    } else {
      const _bind = _M0FP29lunarvv039moontable16parse__int__text(raw);
      if (_bind === undefined) {
        const _bind$2 = _M0FP29lunarvv039moontable19parse__double__text(raw);
        if (_bind$2.$tag === 1) {
          const _Some = _bind$2;
          const _d = _Some._0;
          return new _M0DTP29lunarvv039moontable5Value6Double(_d);
        } else {
          return new _M0DTP29lunarvv039moontable5Value3Str(raw);
        }
      } else {
        const _Some = _bind;
        const _i = _Some;
        return new _M0DTP29lunarvv039moontable5Value3Int(_i);
      }
    }
  }
}
function _M0MP29lunarvv039moontable5Table3new(columns) {
  return new _M0TP29lunarvv039moontable5Table(columns, new _M0TPB5ArrayGRPB5ArrayGRP29lunarvv039moontable5ValueEE([], 0));
}
function _M0MP29lunarvv039moontable9Condition3new(column, op, value) {
  return new _M0TP29lunarvv039moontable9Condition(column, op, value);
}
function _M0MP29lunarvv039moontable3Agg3new(column, kind) {
  return new _M0TP29lunarvv039moontable3Agg(column, kind);
}
function _M0FP29lunarvv039moontable11cmp__string(a, b) {
  const _p = _M0IPC16string6StringPB7Compare7compare(a, b);
  return _p < 0 ? -1 : _p > 0 ? 1 : 0;
}
function _M0FP29lunarvv039moontable15compare__values(a, b) {
  if (a.$tag === 0) {
    if (b.$tag === 0) {
      return 0;
    } else {
      return -1;
    }
  } else {
    if (b.$tag === 0) {
      return 1;
    } else {
      switch (a.$tag) {
        case 1: {
          const _Bool = a;
          const _x = _Bool._0;
          if (b.$tag === 1) {
            const _Bool$2 = b;
            const _y = _Bool$2._0;
            return _x === _y ? 0 : !_x ? -1 : 1;
          } else {
            return -1;
          }
        }
        case 2: {
          const _Int = a;
          const _x$2 = _Int._0;
          switch (b.$tag) {
            case 2: {
              const _Int$2 = b;
              const _y = _Int$2._0;
              return _x$2 < _y ? -1 : _x$2 > _y ? 1 : 0;
            }
            case 3: {
              const _Double = b;
              const _y$2 = _Double._0;
              const _p = _x$2 + 0;
              return _p < _y$2 ? -1 : _p > _y$2 ? 1 : 0;
            }
            case 1: {
              return 1;
            }
            default: {
              return -1;
            }
          }
        }
        case 3: {
          const _Double$2 = a;
          const _x$3 = _Double$2._0;
          switch (b.$tag) {
            case 3: {
              const _Double$3 = b;
              const _y$3 = _Double$3._0;
              return _x$3 < _y$3 ? -1 : _x$3 > _y$3 ? 1 : 0;
            }
            case 2: {
              const _Int$3 = b;
              const _y$4 = _Int$3._0;
              const _p$2 = _y$4 + 0;
              return _x$3 < _p$2 ? -1 : _x$3 > _p$2 ? 1 : 0;
            }
            case 1: {
              return 1;
            }
            default: {
              return -1;
            }
          }
        }
        default: {
          const _Str = a;
          const _x$4 = _Str._0;
          switch (b.$tag) {
            case 4: {
              const _Str$2 = b;
              const _y$5 = _Str$2._0;
              return _M0FP29lunarvv039moontable11cmp__string(_x$4, _y$5);
            }
            case 1: {
              return 1;
            }
            default: {
              return 1;
            }
          }
        }
      }
    }
  }
}
function _M0FP29lunarvv039moontable10as__double(v) {
  switch (v.$tag) {
    case 2: {
      const _Int = v;
      const _i = _Int._0;
      return new _M0DTPC16option6OptionGdE4Some(_i + 0);
    }
    case 3: {
      const _Double = v;
      const _d = _Double._0;
      return new _M0DTPC16option6OptionGdE4Some(_d);
    }
    default: {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
}
function _M0FP29lunarvv039moontable16string__contains(haystack, needle) {
  if (needle === "") {
    return true;
  }
  const h = _M0MPC16string6String9to__lower(haystack);
  const n = _M0MPC16string6String9to__lower(needle);
  return _M0MPC16string6String8contains(h, new _M0TPC16string10StringView(n, 0, n.length));
}
function _M0FP29lunarvv039moontable20string__starts__with(s, prefix) {
  if (prefix.length > s.length) {
    return false;
  }
  let i = 0;
  const plen = prefix.length;
  while (true) {
    if (i < plen) {
      const _tmp = i;
      const _tmp$2 = _tmp >>> 0 < s.length ? s.charCodeAt(_tmp) : $oob();
      const _tmp$3 = i;
      if (_tmp$2 !== (_tmp$3 >>> 0 < prefix.length ? prefix.charCodeAt(_tmp$3) : $oob())) {
        return false;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP29lunarvv039moontable18string__ends__with(s, suffix) {
  const slen = s.length;
  const suflen = suffix.length;
  if (suflen > slen) {
    return false;
  }
  let i = 0;
  while (true) {
    if (i < suflen) {
      const _tmp = (slen - suflen | 0) + i | 0;
      const _tmp$2 = _tmp >>> 0 < s.length ? s.charCodeAt(_tmp) : $oob();
      const _tmp$3 = i;
      if (_tmp$2 !== (_tmp$3 >>> 0 < suffix.length ? suffix.charCodeAt(_tmp$3) : $oob())) {
        return false;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP29lunarvv039moontable18matches__condition(value, op, target) {
  switch (op) {
    case 0: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) === 0;
    }
    case 1: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) !== 0;
    }
    case 2: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) > 0;
    }
    case 3: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) >= 0;
    }
    case 4: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) < 0;
    }
    case 5: {
      return _M0FP29lunarvv039moontable15compare__values(value, _M0FP29lunarvv039moontable12infer__value(target)) <= 0;
    }
    case 6: {
      if (value.$tag === 4) {
        const _Str = value;
        const _s = _Str._0;
        return _M0FP29lunarvv039moontable16string__contains(_s, target);
      } else {
        const _tmp = _M0MPC16string6String9to__lower(_M0MP29lunarvv039moontable5Value10to__string(value));
        const _bind = _M0MPC16string6String9to__lower(target);
        return _M0MPC16string6String8contains(_tmp, new _M0TPC16string10StringView(_bind, 0, _bind.length));
      }
    }
    case 7: {
      return _M0FP29lunarvv039moontable20string__starts__with(_M0MPC16string6String9to__lower(_M0MP29lunarvv039moontable5Value10to__string(value)), _M0MPC16string6String9to__lower(target));
    }
    default: {
      return _M0FP29lunarvv039moontable18string__ends__with(_M0MPC16string6String9to__lower(_M0MP29lunarvv039moontable5Value10to__string(value)), _M0MPC16string6String9to__lower(target));
    }
  }
}
function _M0MP29lunarvv039moontable5Table9index__of(self, name) {
  let i = 0;
  while (true) {
    if (i < self.columns.len) {
      const _bind = self.columns;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      if (_bind.buf[_bind$2] === name) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP29lunarvv039moontable5Table12filter__rows(self, conditions) {
  const out = _M0MP29lunarvv039moontable5Table3new(_M0MPC15array5Array4copyGsE(self.columns));
  let ri = 0;
  while (true) {
    if (ri < self.rows.len) {
      const _bind = self.rows;
      const _bind$2 = ri;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      let keep = true;
      let ci = 0;
      while (true) {
        if (ci < conditions.len) {
          const _bind$3 = ci;
          if (_bind$3 < 0 || _bind$3 >= conditions.len) {
            $panic();
          }
          const cond = conditions.buf[_bind$3];
          const _bind$4 = _M0MP29lunarvv039moontable5Table9index__of(self, cond.column);
          if (_bind$4 === undefined) {
            keep = false;
          } else {
            const _Some = _bind$4;
            const _idx = _Some;
            if (_idx < 0 || _idx >= row.len) {
              $panic();
            }
            if (!_M0FP29lunarvv039moontable18matches__condition(row.buf[_idx], cond.op, cond.value)) {
              keep = false;
            }
          }
          ci = ci + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (keep) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out.rows, _M0MPC15array5Array4copyGsE(row));
      }
      ri = ri + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP29lunarvv039moontable5Table16sort__by__column(self, column, ascending) {
  const out = _M0MP29lunarvv039moontable5Table3new(_M0MPC15array5Array4copyGsE(self.columns));
  let i = 0;
  while (true) {
    if (i < self.rows.len) {
      const _tmp = out.rows;
      const _bind = self.rows;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(_tmp, _M0MPC15array5Array4copyGsE(_bind.buf[_bind$2]));
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MP29lunarvv039moontable5Table9index__of(self, column);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _idx = _Some;
    if (ascending) {
      _M0MPC15array5Array8sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out.rows, (a, b) => {
        if (_idx < 0 || _idx >= a.len) {
          $panic();
        }
        const _tmp = a.buf[_idx];
        if (_idx < 0 || _idx >= b.len) {
          $panic();
        }
        return _M0FP29lunarvv039moontable15compare__values(_tmp, b.buf[_idx]);
      });
    } else {
      _M0MPC15array5Array8sort__byGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out.rows, (a, b) => {
        if (_idx < 0 || _idx >= b.len) {
          $panic();
        }
        const _tmp = b.buf[_idx];
        if (_idx < 0 || _idx >= a.len) {
          $panic();
        }
        return _M0FP29lunarvv039moontable15compare__values(_tmp, a.buf[_idx]);
      });
    }
  }
  return out;
}
function _M0MP29lunarvv039moontable5Table4head(self, n) {
  const out = _M0MP29lunarvv039moontable5Table3new(_M0MPC15array5Array4copyGsE(self.columns));
  let i = 0;
  while (true) {
    if (i < n && i < self.rows.len) {
      const _tmp = out.rows;
      const _bind = self.rows;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(_tmp, _M0MPC15array5Array4copyGsE(_bind.buf[_bind$2]));
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP29lunarvv039moontable16aggregate__value(rows, row_group, group, idx, kind) {
  let count = 0;
  let sum = 0;
  let min_v = undefined;
  let max_v = undefined;
  let ri = 0;
  while (true) {
    if (ri < rows.len) {
      const _bind = ri;
      if (_bind < 0 || _bind >= row_group.len) {
        $panic();
      }
      if (row_group.buf[_bind] === group) {
        if (idx >= 0) {
          const _bind$2 = ri;
          if (_bind$2 < 0 || _bind$2 >= rows.len) {
            $panic();
          }
          const _bind$3 = rows.buf[_bind$2];
          if (idx < 0 || idx >= _bind$3.len) {
            $panic();
          }
          const v = _bind$3.buf[idx];
          _L: {
            _L$2: {
              switch (kind) {
                case 0: {
                  if (v.$tag === 0) {
                  } else {
                    count = count + 1 | 0;
                  }
                  break;
                }
                case 1: {
                  break _L$2;
                }
                case 2: {
                  break _L$2;
                }
                case 3: {
                  const _bind$4 = min_v;
                  if (_bind$4 === undefined) {
                    min_v = v;
                  } else {
                    const _Some = _bind$4;
                    const _cur = _Some;
                    if (_M0FP29lunarvv039moontable15compare__values(v, _cur) < 0) {
                      min_v = v;
                    }
                  }
                  break;
                }
                default: {
                  const _bind$5 = max_v;
                  if (_bind$5 === undefined) {
                    max_v = v;
                  } else {
                    const _Some = _bind$5;
                    const _cur = _Some;
                    if (_M0FP29lunarvv039moontable15compare__values(v, _cur) > 0) {
                      max_v = v;
                    }
                  }
                }
              }
              break _L;
            }
            const _bind$4 = _M0FP29lunarvv039moontable10as__double(v);
            if (_bind$4.$tag === 1) {
              const _Some = _bind$4;
              const _d = _Some._0;
              sum = sum + _d;
              count = count + 1 | 0;
            }
          }
        } else {
          if (kind === 0) {
            count = count + 1 | 0;
          }
        }
      }
      ri = ri + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  switch (kind) {
    case 0: {
      return new _M0DTP29lunarvv039moontable5Value3Int(count);
    }
    case 1: {
      return new _M0DTP29lunarvv039moontable5Value6Double(sum);
    }
    case 2: {
      return count === 0 ? _M0DTP29lunarvv039moontable5Value4Null__ : new _M0DTP29lunarvv039moontable5Value6Double(sum / (count + 0));
    }
    case 3: {
      const _bind = min_v;
      if (_bind === undefined) {
        return _M0DTP29lunarvv039moontable5Value4Null__;
      } else {
        const _Some = _bind;
        return _Some;
      }
    }
    default: {
      const _bind$2 = max_v;
      if (_bind$2 === undefined) {
        return _M0DTP29lunarvv039moontable5Value4Null__;
      } else {
        const _Some = _bind$2;
        return _Some;
      }
    }
  }
}
function _M0MP29lunarvv039moontable5Table16group__aggregate(self, group_cols, aggs) {
  const group_idxs = new _M0TPB5ArrayGiE([], 0);
  const out_cols = new _M0TPB5ArrayGsE([], 0);
  let gi = 0;
  while (true) {
    if (gi < group_cols.len) {
      const _bind = gi;
      if (_bind < 0 || _bind >= group_cols.len) {
        $panic();
      }
      const _bind$2 = _M0MP29lunarvv039moontable5Table9index__of(self, group_cols.buf[_bind]);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _idx = _Some;
        _M0MPC15array5Array4pushGiE(group_idxs, _idx);
        const _bind$3 = gi;
        if (_bind$3 < 0 || _bind$3 >= group_cols.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out_cols, group_cols.buf[_bind$3]);
      }
      gi = gi + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const agg_idxs = new _M0TPB5ArrayGiE([], 0);
  let ai = 0;
  while (true) {
    if (ai < aggs.len) {
      const _bind = ai;
      if (_bind < 0 || _bind >= aggs.len) {
        $panic();
      }
      const agg = aggs.buf[_bind];
      const _bind$2 = agg.kind;
      let suffix;
      switch (_bind$2) {
        case 0: {
          suffix = "count";
          break;
        }
        case 1: {
          suffix = "sum";
          break;
        }
        case 2: {
          suffix = "avg";
          break;
        }
        case 3: {
          suffix = "min";
          break;
        }
        default: {
          suffix = "max";
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out_cols, agg.column === "_" ? suffix : `${agg.column}_${suffix}`);
      let idx;
      if (agg.column === "_") {
        idx = -1;
      } else {
        const _bind$3 = _M0MP29lunarvv039moontable5Table9index__of(self, agg.column);
        if (_bind$3 === undefined) {
          idx = -2;
        } else {
          const _Some = _bind$3;
          idx = _Some;
        }
      }
      _M0MPC15array5Array4pushGiE(agg_idxs, idx);
      ai = ai + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MP29lunarvv039moontable5Table3new(out_cols);
  const group_keys = new _M0TPB5ArrayGRPB5ArrayGRP29lunarvv039moontable5ValueEE([], 0);
  const row_group = new _M0TPB5ArrayGiE([], 0);
  let ri = 0;
  while (true) {
    if (ri < self.rows.len) {
      const _bind = self.rows;
      const _bind$2 = ri;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      const key = new _M0TPB5ArrayGRP29lunarvv039moontable5ValueE([], 0);
      let k = 0;
      while (true) {
        if (k < group_idxs.len) {
          const _bind$3 = k;
          if (_bind$3 < 0 || _bind$3 >= group_idxs.len) {
            $panic();
          }
          const _bind$4 = group_idxs.buf[_bind$3];
          if (_bind$4 < 0 || _bind$4 >= row.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(key, row.buf[_bind$4]);
          k = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let found = -1;
      let g = 0;
      while (true) {
        if (g < group_keys.len && found === -1) {
          const _bind$3 = g;
          if (_bind$3 < 0 || _bind$3 >= group_keys.len) {
            $panic();
          }
          const existing = group_keys.buf[_bind$3];
          let same = existing.len === key.len;
          let j = 0;
          while (true) {
            if (same && j < key.len) {
              const _bind$4 = j;
              if (_bind$4 < 0 || _bind$4 >= existing.len) {
                $panic();
              }
              const _tmp = existing.buf[_bind$4];
              const _bind$5 = j;
              if (_bind$5 < 0 || _bind$5 >= key.len) {
                $panic();
              }
              if (_M0FP29lunarvv039moontable15compare__values(_tmp, key.buf[_bind$5]) !== 0) {
                same = false;
              }
              j = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (same) {
            found = g;
          }
          g = g + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (found === -1) {
        found = group_keys.len;
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(group_keys, key);
      }
      _M0MPC15array5Array4pushGiE(row_group, found);
      ri = ri + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let g = 0;
  while (true) {
    if (g < group_keys.len) {
      const out_row = new _M0TPB5ArrayGRP29lunarvv039moontable5ValueE([], 0);
      const _bind = g;
      if (_bind < 0 || _bind >= group_keys.len) {
        $panic();
      }
      const key = group_keys.buf[_bind];
      let k = 0;
      while (true) {
        if (k < key.len) {
          const _bind$2 = k;
          if (_bind$2 < 0 || _bind$2 >= key.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out_row, key.buf[_bind$2]);
          k = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let ai$2 = 0;
      while (true) {
        if (ai$2 < aggs.len) {
          const _bind$2 = ai$2;
          if (_bind$2 < 0 || _bind$2 >= aggs.len) {
            $panic();
          }
          const agg = aggs.buf[_bind$2];
          const _bind$3 = ai$2;
          if (_bind$3 < 0 || _bind$3 >= agg_idxs.len) {
            $panic();
          }
          const idx = agg_idxs.buf[_bind$3];
          _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out_row, _M0FP29lunarvv039moontable16aggregate__value(self.rows, row_group, g, idx, agg.kind));
          ai$2 = ai$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out.rows, out_row);
      g = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP29lunarvv039moontable15find__substring(s, needle) {
  const slen = s.length;
  const nlen = needle.length;
  if (nlen === 0) {
    return _M0FP29lunarvv039moontable15find__substringN6constrS1170;
  }
  if (nlen > slen) {
    return undefined;
  }
  let i = 0;
  while (true) {
    if ((i + nlen | 0) <= slen) {
      let j = 0;
      let ok = true;
      while (true) {
        if (ok && j < nlen) {
          const _tmp = i + j | 0;
          const _tmp$2 = _tmp >>> 0 < s.length ? s.charCodeAt(_tmp) : $oob();
          const _tmp$3 = j;
          if (_tmp$2 !== (_tmp$3 >>> 0 < needle.length ? needle.charCodeAt(_tmp$3) : $oob())) {
            ok = false;
          }
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (ok) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP29lunarvv039moontable13split__commas(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const cur = new _M0TPB5ArrayGcE([], 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 44) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(cur)), undefined)));
        _M0MPC15array5Array5clearGcE(cur);
      } else {
        _M0MPC15array5Array4pushGcE(cur, _c);
      }
      continue;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(cur)), undefined)));
  return out;
}
function _M0FP29lunarvv039moontable16parse__condition(expr) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(expr, undefined));
  let ops2_buf = [_M0FP29lunarvv039moontable16parse__conditionN5tupleS1188, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1189, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1190];
  let ops2_len = 3;
  let i = 0;
  while (true) {
    if (i < ops2_len) {
      const _bind = i;
      if (_bind < 0 || _bind >= ops2_len) {
        $panic();
      }
      const _bind$2 = ops2_buf[_bind];
      const _token = _bind$2._0;
      const _op = _bind$2._1;
      const _bind$3 = _M0FP29lunarvv039moontable15find__substring(s, _token);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _pos = _Some;
        const _bind$4 = s.length;
        const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$4, 0);
        const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$5, _bind$4, _pos);
        const _tmp = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(s, _bind$5, _bind$6));
        const _bind$7 = _pos + 2 | 0;
        const _bind$8 = s.length;
        const _bind$9 = s.length;
        const _bind$10 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$9, _bind$7);
        const _bind$11 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$10, _bind$9, _bind$8);
        return _M0MP29lunarvv039moontable9Condition3new(_tmp, _op, _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(s, _bind$10, _bind$11)));
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let ops1_buf = [_M0FP29lunarvv039moontable16parse__conditionN5tupleS1191, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1192, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1193, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1194, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1195, _M0FP29lunarvv039moontable16parse__conditionN5tupleS1196];
  let ops1_len = 6;
  i = 0;
  while (true) {
    if (i < ops1_len) {
      const _bind = i;
      if (_bind < 0 || _bind >= ops1_len) {
        $panic();
      }
      const _bind$2 = ops1_buf[_bind];
      const _token = _bind$2._0;
      const _op = _bind$2._1;
      const _bind$3 = _M0FP29lunarvv039moontable15find__substring(s, _token);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _pos = _Some;
        const _bind$4 = s.length;
        const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$4, 0);
        const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$5, _bind$4, _pos);
        const _tmp = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(s, _bind$5, _bind$6));
        const _bind$7 = _pos + 1 | 0;
        const _bind$8 = s.length;
        const _bind$9 = s.length;
        const _bind$10 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$9, _bind$7);
        const _bind$11 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$10, _bind$9, _bind$8);
        return _M0MP29lunarvv039moontable9Condition3new(_tmp, _op, _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(s, _bind$10, _bind$11)));
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP29lunarvv039moontable15parse__agg__one(p) {
  if (!_M0MPC16string6String11has__suffix(p, _M0FP29lunarvv039moontable15parse__agg__oneN6recordS1236)) {
    return undefined;
  }
  const _bind = _M0FP29lunarvv039moontable15find__substring(p, "(");
  let lparen;
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    lparen = _Some;
  }
  const _bind$2 = p.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(p, 0, _bind$2, 0);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(p, 0, _bind$3, _bind$2, lparen);
  const fname = _M0MPC16string6String9to__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(p, _bind$3, _bind$4), undefined)));
  const _bind$5 = lparen + 1 | 0;
  const _bind$6 = p.length - 1 | 0;
  const _bind$7 = p.length;
  const _bind$8 = _M0MPC16string6String28unsafe__clamp__start__offset(p, 0, _bind$7, _bind$5);
  const _bind$9 = _M0MPC16string6String26unsafe__clamp__end__offset(p, 0, _bind$8, _bind$7, _bind$6);
  const col = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(p, _bind$8, _bind$9), undefined));
  let kind;
  _L: {
    _L$2: {
      switch (fname) {
        case "count": {
          kind = 0;
          break;
        }
        case "sum": {
          kind = 1;
          break;
        }
        case "avg": {
          break _L$2;
        }
        case "mean": {
          break _L$2;
        }
        case "min": {
          kind = 3;
          break;
        }
        case "max": {
          kind = 4;
          break;
        }
        default: {
          return undefined;
        }
      }
      break _L;
    }
    kind = 2;
  }
  return _M0MP29lunarvv039moontable3Agg3new(col, kind);
}
function _M0FP29lunarvv039moontable16parse__agg__spec(spec) {
  const out = new _M0TPB5ArrayGRP29lunarvv039moontable3AggE([], 0);
  const parts = _M0FP29lunarvv039moontable13split__commas(spec);
  let i = 0;
  while (true) {
    if (i < parts.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= parts.len) {
        $panic();
      }
      const p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(parts.buf[_bind], undefined));
      if (p.length > 0) {
        const _bind$2 = _M0FP29lunarvv039moontable15parse__agg__one(p);
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _a = _Some;
          _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, _a);
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP29lunarvv039moontable12json__escape(s) {
  const out = new _M0TPB5ArrayGcE([], 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 34) {
        _M0MPC15array5Array4pushGcE(out, 92);
        _M0MPC15array5Array4pushGcE(out, 34);
      } else {
        if (_c === 92) {
          _M0MPC15array5Array4pushGcE(out, 92);
          _M0MPC15array5Array4pushGcE(out, 92);
        } else {
          if (_c === 10) {
            _M0MPC15array5Array4pushGcE(out, 92);
            _M0MPC15array5Array4pushGcE(out, 110);
          } else {
            if (_c === 13) {
              _M0MPC15array5Array4pushGcE(out, 92);
              _M0MPC15array5Array4pushGcE(out, 114);
            } else {
              if (_c === 9) {
                _M0MPC15array5Array4pushGcE(out, 92);
                _M0MPC15array5Array4pushGcE(out, 116);
              } else {
                _M0MPC15array5Array4pushGcE(out, _c);
              }
            }
          }
        }
      }
      continue;
    }
  }
  return _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(out));
}
function _M0FP29lunarvv039moontable17json__value__text(v) {
  switch (v.$tag) {
    case 0: {
      return "null";
    }
    case 1: {
      const _Bool = v;
      const _b = _Bool._0;
      return _b ? "true" : "false";
    }
    case 2: {
      const _Int = v;
      const _i = _Int._0;
      return _M0MPC13int3Int18to__string_2einner(_i, 10);
    }
    case 3: {
      const _Double = v;
      const _d = _Double._0;
      return String(_d);
    }
    default: {
      const _Str = v;
      const _s = _Str._0;
      return `\"${_M0FP29lunarvv039moontable12json__escape(_s)}\"`;
    }
  }
}
function _M0FP29lunarvv039moontable12format__json(t) {
  let out = "[";
  let r = 0;
  while (true) {
    if (r < t.rows.len) {
      if (r > 0) {
        out = `${out},`;
      }
      const _bind = t.rows;
      const _bind$2 = r;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      out = `${out}{`;
      let c = 0;
      while (true) {
        if (c < t.columns.len) {
          if (c > 0) {
            out = `${out},`;
          }
          const _tmp = out;
          const _bind$3 = t.columns;
          const _bind$4 = c;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          out = `${_tmp}\"${_M0FP29lunarvv039moontable12json__escape(_bind$3.buf[_bind$4])}\":`;
          const _tmp$2 = out;
          const _bind$5 = c;
          if (_bind$5 < 0 || _bind$5 >= row.len) {
            $panic();
          }
          out = `${_tmp$2}${_M0FP29lunarvv039moontable17json__value__text(row.buf[_bind$5])}`;
          c = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      out = `${out}}`;
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `${out}]`;
}
function _M0FP29lunarvv039moontable3esc(code) {
  return `${_M0IPC14char4CharPB4Show10to__string(27)}${code}`;
}
function _M0FP29lunarvv039moontable11ansi__reset() {
  return _M0FP29lunarvv039moontable3esc("[0m");
}
function _M0FP29lunarvv039moontable16ansi__bold__cyan() {
  return _M0FP29lunarvv039moontable3esc("[1;36m");
}
function _M0FP29lunarvv039moontable9ansi__dim() {
  return _M0FP29lunarvv039moontable3esc("[2m");
}
function _M0FP29lunarvv039moontable11svg__escape(s) {
  const out = new _M0TPB5ArrayGcE([], 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 38) {
        _M0MPC15array5Array4pushGcE(out, 38);
        _M0MPC15array5Array4pushGcE(out, 97);
        _M0MPC15array5Array4pushGcE(out, 109);
        _M0MPC15array5Array4pushGcE(out, 112);
        _M0MPC15array5Array4pushGcE(out, 59);
      } else {
        if (_c === 60) {
          _M0MPC15array5Array4pushGcE(out, 38);
          _M0MPC15array5Array4pushGcE(out, 108);
          _M0MPC15array5Array4pushGcE(out, 116);
          _M0MPC15array5Array4pushGcE(out, 59);
        } else {
          if (_c === 62) {
            _M0MPC15array5Array4pushGcE(out, 38);
            _M0MPC15array5Array4pushGcE(out, 103);
            _M0MPC15array5Array4pushGcE(out, 116);
            _M0MPC15array5Array4pushGcE(out, 59);
          } else {
            if (_c === 34) {
              _M0MPC15array5Array4pushGcE(out, 38);
              _M0MPC15array5Array4pushGcE(out, 113);
              _M0MPC15array5Array4pushGcE(out, 117);
              _M0MPC15array5Array4pushGcE(out, 111);
              _M0MPC15array5Array4pushGcE(out, 116);
              _M0MPC15array5Array4pushGcE(out, 59);
            } else {
              _M0MPC15array5Array4pushGcE(out, _c);
            }
          }
        }
      }
      continue;
    }
  }
  return _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(out));
}
function _M0FP29lunarvv039moontable10csv__field(s) {
  let needs_quote = false;
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 44 || (_c === 34 || (_c === 10 || _c === 13))) {
        needs_quote = true;
      }
      continue;
    }
  }
  if (!needs_quote) {
    return s;
  }
  const out = new _M0TPB5ArrayGcE([], 0);
  _M0MPC15array5Array4pushGcE(out, 34);
  const _it$2 = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it$2);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 34) {
        _M0MPC15array5Array4pushGcE(out, 34);
        _M0MPC15array5Array4pushGcE(out, 34);
      } else {
        _M0MPC15array5Array4pushGcE(out, _c);
      }
      continue;
    }
  }
  _M0MPC15array5Array4pushGcE(out, 34);
  return _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(out));
}
function _M0FP29lunarvv039moontable12repeat__char(c, n) {
  const out = new _M0TPB5ArrayGcE([], 0);
  let i = 0;
  while (true) {
    if (i < n) {
      _M0MPC15array5Array4pushGcE(out, c);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(out));
}
function _M0FP29lunarvv039moontable10pad__right(s, width) {
  return `${s}${_M0FP29lunarvv039moontable12repeat__char(32, width - s.length | 0)}`;
}
function _M0FP29lunarvv039moontable9pad__left(s, width) {
  return `${_M0FP29lunarvv039moontable12repeat__char(32, width - s.length | 0)}${s}`;
}
function _M0FP29lunarvv039moontable18is__numeric__value(v) {
  switch (v.$tag) {
    case 2: {
      return true;
    }
    case 3: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP29lunarvv039moontable13format__table(t, use_color) {
  const ncols = t.columns.len;
  if (ncols === 0) {
    return "(empty table)";
  }
  const widths = new _M0TPB5ArrayGiE([], 0);
  let c = 0;
  while (true) {
    if (c < ncols) {
      const _bind = t.columns;
      const _bind$2 = c;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(widths, _bind.buf[_bind$2].length);
      c = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let r = 0;
  while (true) {
    if (r < t.rows.len) {
      const _bind = t.rows;
      const _bind$2 = r;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      let c$2 = 0;
      while (true) {
        if (c$2 < ncols) {
          const _bind$3 = c$2;
          if (_bind$3 < 0 || _bind$3 >= row.len) {
            $panic();
          }
          const cell = _M0MP29lunarvv039moontable5Value10to__string(row.buf[_bind$3]);
          const l = cell.length;
          const _bind$4 = c$2;
          if (_bind$4 < 0 || _bind$4 >= widths.len) {
            $panic();
          }
          if (l > widths.buf[_bind$4]) {
            const _bind$5 = c$2;
            if (_bind$5 < 0 || _bind$5 >= widths.len) {
              $panic();
            }
            widths.buf[_bind$5] = l;
          }
          c$2 = c$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  let header = "";
  let c$2 = 0;
  while (true) {
    if (c$2 < ncols) {
      const _bind = t.columns;
      const _bind$2 = c$2;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const _tmp = _bind.buf[_bind$2];
      const _bind$3 = c$2;
      if (_bind$3 < 0 || _bind$3 >= widths.len) {
        $panic();
      }
      const cell = _M0FP29lunarvv039moontable10pad__right(_tmp, widths.buf[_bind$3]);
      header = `${header} ${cell} `;
      if ((c$2 + 1 | 0) < ncols) {
        header = `${header}|`;
      }
      c$2 = c$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (use_color) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, `${_M0FP29lunarvv039moontable16ansi__bold__cyan()}${header}${_M0FP29lunarvv039moontable11ansi__reset()}`);
  } else {
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, header);
  }
  let sep = "";
  let c$3 = 0;
  while (true) {
    if (c$3 < ncols) {
      const _tmp = sep;
      const _bind = c$3;
      if (_bind < 0 || _bind >= widths.len) {
        $panic();
      }
      sep = `${_tmp}${_M0FP29lunarvv039moontable12repeat__char(45, widths.buf[_bind] + 2 | 0)}`;
      if ((c$3 + 1 | 0) < ncols) {
        sep = `${sep}+`;
      }
      c$3 = c$3 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (use_color) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, `${_M0FP29lunarvv039moontable9ansi__dim()}${sep}${_M0FP29lunarvv039moontable11ansi__reset()}`);
  } else {
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, sep);
  }
  let r$2 = 0;
  while (true) {
    if (r$2 < t.rows.len) {
      const _bind = t.rows;
      const _bind$2 = r$2;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      let line = "";
      let c$4 = 0;
      while (true) {
        if (c$4 < ncols) {
          const _bind$3 = c$4;
          if (_bind$3 < 0 || _bind$3 >= row.len) {
            $panic();
          }
          const cell = _M0MP29lunarvv039moontable5Value10to__string(row.buf[_bind$3]);
          let padded;
          const _bind$4 = c$4;
          if (_bind$4 < 0 || _bind$4 >= row.len) {
            $panic();
          }
          if (_M0FP29lunarvv039moontable18is__numeric__value(row.buf[_bind$4])) {
            const _bind$5 = c$4;
            if (_bind$5 < 0 || _bind$5 >= widths.len) {
              $panic();
            }
            padded = _M0FP29lunarvv039moontable9pad__left(cell, widths.buf[_bind$5]);
          } else {
            const _bind$5 = c$4;
            if (_bind$5 < 0 || _bind$5 >= widths.len) {
              $panic();
            }
            padded = _M0FP29lunarvv039moontable10pad__right(cell, widths.buf[_bind$5]);
          }
          line = `${line} ${padded} `;
          if ((c$4 + 1 | 0) < ncols) {
            line = `${line}|`;
          }
          c$4 = c$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, line);
      r$2 = r$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let i = 0;
  let result = "";
  while (true) {
    if (i < out.len) {
      if (i > 0) {
        result = `${result}\n`;
      }
      const _tmp = result;
      const _bind = i;
      if (_bind < 0 || _bind >= out.len) {
        $panic();
      }
      result = `${_tmp}${out.buf[_bind]}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP29lunarvv039moontable11format__csv(t) {
  const out = new _M0TPB5ArrayGsE([], 0);
  let header = "";
  let c = 0;
  while (true) {
    if (c < t.columns.len) {
      if (c > 0) {
        header = `${header},`;
      }
      const _tmp = header;
      const _bind = t.columns;
      const _bind$2 = c;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      header = `${_tmp}${_M0FP29lunarvv039moontable10csv__field(_bind.buf[_bind$2])}`;
      c = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, header);
  let r = 0;
  while (true) {
    if (r < t.rows.len) {
      const _bind = t.rows;
      const _bind$2 = r;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      let line = "";
      let c$2 = 0;
      while (true) {
        if (c$2 < t.columns.len) {
          if (c$2 > 0) {
            line = `${line},`;
          }
          const _tmp = line;
          const _bind$3 = c$2;
          if (_bind$3 < 0 || _bind$3 >= row.len) {
            $panic();
          }
          line = `${_tmp}${_M0FP29lunarvv039moontable10csv__field(_M0MP29lunarvv039moontable5Value10to__string(row.buf[_bind$3]))}`;
          c$2 = c$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, line);
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let i = 0;
  let acc = "";
  while (true) {
    if (i < out.len) {
      if (i > 0) {
        acc = `${acc}\n`;
      }
      const _tmp = acc;
      const _bind = i;
      if (_bind < 0 || _bind >= out.len) {
        $panic();
      }
      acc = `${_tmp}${out.buf[_bind]}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP29lunarvv039moontable11format__tsv(t) {
  const out = new _M0TPB5ArrayGsE([], 0);
  let header = "";
  let c = 0;
  while (true) {
    if (c < t.columns.len) {
      if (c > 0) {
        header = `${header}\t`;
      }
      const _tmp = header;
      const _bind = t.columns;
      const _bind$2 = c;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      header = `${_tmp}${_bind.buf[_bind$2]}`;
      c = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, header);
  let r = 0;
  while (true) {
    if (r < t.rows.len) {
      const _bind = t.rows;
      const _bind$2 = r;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const row = _bind.buf[_bind$2];
      let line = "";
      let c$2 = 0;
      while (true) {
        if (c$2 < t.columns.len) {
          if (c$2 > 0) {
            line = `${line}\t`;
          }
          const _tmp = line;
          const _bind$3 = c$2;
          if (_bind$3 < 0 || _bind$3 >= row.len) {
            $panic();
          }
          line = `${_tmp}${_M0MP29lunarvv039moontable5Value10to__string(row.buf[_bind$3])}`;
          c$2 = c$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, line);
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let acc = "";
  let i = 0;
  while (true) {
    if (i < out.len) {
      if (i > 0) {
        acc = `${acc}\n`;
      }
      const _tmp = acc;
      const _bind = i;
      if (_bind < 0 || _bind >= out.len) {
        $panic();
      }
      acc = `${_tmp}${out.buf[_bind]}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP29lunarvv039moontable8fmt__num(d) {
  const neg = d < 0;
  const ad = neg ? -d : d;
  const scaled = _M0MPC16double6Double7to__int(ad * 100 + 0.5);
  const whole = scaled / 100 | 0;
  const frac = scaled % 100 | 0;
  const sign = neg ? "-" : "";
  return frac === 0 ? `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}` : (frac % 10 | 0) === 0 ? `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${_M0MPC13int3Int18to__string_2einner(frac / 10 | 0, 10)}` : frac < 10 ? `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}.0${_M0MPC13int3Int18to__string_2einner(frac, 10)}` : `${sign}${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${_M0MPC13int3Int18to__string_2einner(frac, 10)}`;
}
function _M0FP29lunarvv039moontable13chart__values(t, y) {
  const vals = new _M0TPB5ArrayGdE([], 0);
  const _bind = _M0MP29lunarvv039moontable5Table9index__of(t, y);
  let idx;
  if (_bind === undefined) {
    idx = -1;
  } else {
    const _Some = _bind;
    idx = _Some;
  }
  if (idx >= 0) {
    let r = 0;
    while (true) {
      if (r < t.rows.len) {
        const _bind$2 = t.rows;
        const _bind$3 = r;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        const _bind$4 = _bind$2.buf[_bind$3];
        if (idx < 0 || idx >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[idx];
        switch (_bind$5.$tag) {
          case 2: {
            const _Int = _bind$5;
            const _i = _Int._0;
            _M0MPC15array5Array4pushGdE(vals, _i + 0);
            break;
          }
          case 3: {
            const _Double = _bind$5;
            const _d = _Double._0;
            _M0MPC15array5Array4pushGdE(vals, _d);
            break;
          }
          default: {
            _M0MPC15array5Array4pushGdE(vals, 0);
          }
        }
        r = r + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return vals;
}
function _M0FP29lunarvv039moontable15bar__chart__svg(t, x, y, title) {
  const vals = _M0FP29lunarvv039moontable13chart__values(t, y);
  const n = vals.len;
  let max_v = 0;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= vals.len) {
        $panic();
      }
      if (vals.buf[_bind] > max_v) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= vals.len) {
          $panic();
        }
        max_v = vals.buf[_bind$2];
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (max_v <= 0) {
    max_v = 1;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$2 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$3 = "\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$4 = " ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$5 = "\">";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  let svg = _string_builder.val;
  svg = `${svg}<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>`;
  const _tmp = svg;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "<text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, 360);
  const _p$7 = "\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable11svg__escape(title));
  const _p$8 = "</text>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  svg = `${_tmp}${_string_builder$2.val}`;
  const _tmp$2 = svg;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "<line x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 56);
  const _p$10 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 344);
  const _p$11 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 700);
  const _p$12 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 344);
  const _p$13 = "\" stroke=\"#3a4048\"/>";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  svg = `${_tmp$2}${_string_builder$3.val}`;
  const _tmp$3 = svg;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "<line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 56);
  const _p$15 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 344);
  const _p$16 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 56);
  const _p$17 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 46);
  const _p$18 = "\" stroke=\"#3a4048\"/>";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  svg = `${_tmp$3}${_string_builder$4.val}`;
  const bar_w = n > 0 ? 644 / (n + 0) * 0.7 : 0;
  const step = n > 0 ? 644 / (n + 0) : 0;
  const _bind = _M0MP29lunarvv039moontable5Table9index__of(t, x);
  let x_idx;
  if (_bind === undefined) {
    x_idx = -1;
  } else {
    const _Some = _bind;
    x_idx = _Some;
  }
  let i$2 = 0;
  while (true) {
    if (i$2 < n) {
      const _bind$2 = i$2;
      if (_bind$2 < 0 || _bind$2 >= vals.len) {
        $panic();
      }
      const v = vals.buf[_bind$2];
      const h = v / max_v * 298;
      const bx = 56 + step * (i$2 + 0) + (step - bar_w) / 2;
      const by = 344 - h;
      const _tmp$4 = svg;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "<rect x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, bx);
      const _p$20 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, by);
      const _p$21 = "\" width=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, bar_w);
      const _p$22 = "\" height=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, h);
      const _p$23 = "\" fill=\"#4f8cff\"/>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      svg = `${_tmp$4}${_string_builder$5.val}`;
      const _tmp$5 = svg;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$24 = "<text x=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, bx + bar_w / 2);
      const _p$25 = "\" y=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, by - 4);
      const _p$26 = "\" fill=\"#9aa3af\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">";
      _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(v));
      const _p$27 = "</text>";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      svg = `${_tmp$5}${_string_builder$6.val}`;
      let label;
      if (x_idx >= 0 && i$2 < t.rows.len) {
        const _bind$3 = t.rows;
        const _bind$4 = i$2;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        const _bind$5 = _bind$3.buf[_bind$4];
        if (x_idx < 0 || x_idx >= _bind$5.len) {
          $panic();
        }
        label = _M0MP29lunarvv039moontable5Value10to__string(_bind$5.buf[x_idx]);
      } else {
        label = _M0MPC13int3Int18to__string_2einner(i$2, 10);
      }
      const _tmp$6 = svg;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$28 = "<text x=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$7, bx + bar_w / 2);
      const _p$29 = "\" y=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$7, 362);
      const _p$30 = "\" fill=\"#9aa3af\" font-size=\"11\" text-anchor=\"middle\" font-family=\"sans-serif\">";
      _string_builder$7.val = `${_string_builder$7.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP29lunarvv039moontable11svg__escape(label));
      const _p$31 = "</text>";
      _string_builder$7.val = `${_string_builder$7.val}${_p$31}`;
      svg = `${_tmp$6}${_string_builder$7.val}`;
      i$2 = i$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$4 = svg;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$19 = "<line x1=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 56);
  const _p$20 = "\" y1=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 344);
  const _p$21 = "\" x2=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 700);
  const _p$22 = "\" y2=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 344);
  const _p$23 = "\" stroke=\"#9aa3af\" stroke-width=\"1\"/>";
  _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
  svg = `${_tmp$4}${_string_builder$5.val}`;
  svg = `${svg}</svg>`;
  return svg;
}
function _M0FP29lunarvv039moontable16line__chart__svg(t, x, y, title) {
  const vals = _M0FP29lunarvv039moontable13chart__values(t, y);
  const n = vals.len;
  let max_v = 0;
  let min_v = 0;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= vals.len) {
        $panic();
      }
      if (vals.buf[_bind] > max_v) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= vals.len) {
          $panic();
        }
        max_v = vals.buf[_bind$2];
      }
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= vals.len) {
        $panic();
      }
      if (vals.buf[_bind$2] < min_v) {
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= vals.len) {
          $panic();
        }
        min_v = vals.buf[_bind$3];
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (max_v - min_v < 1e-06) {
    max_v = min_v + 1;
  }
  const span = max_v - min_v;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$2 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$3 = "\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$4 = " ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$5 = "\">";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  let svg = _string_builder.val;
  svg = `${svg}<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>`;
  const _tmp = svg;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "<text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, 360);
  const _p$7 = "\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable11svg__escape(title));
  const _p$8 = "</text>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  svg = `${_tmp}${_string_builder$2.val}`;
  const _tmp$2 = svg;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "<line x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 56);
  const _p$10 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 344);
  const _p$11 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 700);
  const _p$12 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, 344);
  const _p$13 = "\" stroke=\"#3a4048\"/>";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  svg = `${_tmp$2}${_string_builder$3.val}`;
  const _tmp$3 = svg;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "<line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 56);
  const _p$15 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 344);
  const _p$16 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 56);
  const _p$17 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, 46);
  const _p$18 = "\" stroke=\"#3a4048\"/>";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  svg = `${_tmp$3}${_string_builder$4.val}`;
  if (n >= 2) {
    const step = 644 / ((n - 1 | 0) + 0);
    let pts = "";
    let i$2 = 0;
    while (true) {
      if (i$2 < n) {
        const px = 56 + step * (i$2 + 0);
        const _bind = i$2;
        if (_bind < 0 || _bind >= vals.len) {
          $panic();
        }
        const py = 344 - (vals.buf[_bind] - min_v) / span * 298;
        const _tmp$4 = pts;
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, px);
        const _p$19 = ",";
        _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, py);
        pts = `${_tmp$4}${_string_builder$5.val}`;
        if ((i$2 + 1 | 0) < n) {
          pts = `${pts} `;
        }
        const _tmp$5 = svg;
        const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$20 = "<circle cx=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, px);
        const _p$21 = "\" cy=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, py);
        const _p$22 = "\" r=\"3\" fill=\"#38c172\"/>";
        _string_builder$6.val = `${_string_builder$6.val}${_p$22}`;
        svg = `${_tmp$5}${_string_builder$6.val}`;
        i$2 = i$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = svg;
    const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$19 = "<polyline points=\"";
    _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, pts);
    const _p$20 = "\" fill=\"none\" stroke=\"#38c172\" stroke-width=\"2\"/>";
    _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
    svg = `${_tmp$4}${_string_builder$5.val}`;
  } else {
    if (n === 1) {
      const _tmp$4 = svg;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "<circle cx=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 378);
      const _p$20 = "\" cy=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 195);
      const _p$21 = "\" r=\"4\" fill=\"#38c172\"/>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      svg = `${_tmp$4}${_string_builder$5.val}`;
    }
  }
  let i$2 = 0;
  while (true) {
    if (i$2 < n) {
      const px = n >= 2 ? 56 + 644 / ((n - 1 | 0) + 0) * (i$2 + 0) : 378;
      const _bind = _M0MP29lunarvv039moontable5Table9index__of(t, x);
      let label;
      if (_bind === undefined) {
        label = _M0MPC13int3Int18to__string_2einner(i$2, 10);
      } else {
        const _Some = _bind;
        const _xi = _Some;
        if (i$2 < t.rows.len) {
          const _bind$2 = t.rows;
          const _bind$3 = i$2;
          if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
            $panic();
          }
          const _bind$4 = _bind$2.buf[_bind$3];
          if (_xi < 0 || _xi >= _bind$4.len) {
            $panic();
          }
          label = _M0MP29lunarvv039moontable5Value10to__string(_bind$4.buf[_xi]);
        } else {
          label = _M0MPC13int3Int18to__string_2einner(i$2, 10);
        }
      }
      const _tmp$4 = svg;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "<text x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, px);
      const _p$20 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, 362);
      const _p$21 = "\" fill=\"#9aa3af\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable11svg__escape(label));
      const _p$22 = "</text>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      svg = `${_tmp$4}${_string_builder$5.val}`;
      i$2 = i$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  svg = `${svg}</svg>`;
  return svg;
}
function _M0FP29lunarvv039moontable14histogram__svg(t, column, bins, title) {
  const vals = _M0FP29lunarvv039moontable13chart__values(t, column);
  const n = vals.len;
  let min_v = 0;
  let max_v = 0;
  let i = 0;
  while (true) {
    if (i < n) {
      let _tmp;
      if (i === 0) {
        _tmp = true;
      } else {
        const _bind = i;
        if (_bind < 0 || _bind >= vals.len) {
          $panic();
        }
        _tmp = vals.buf[_bind] < min_v;
      }
      if (_tmp) {
        const _bind = i;
        if (_bind < 0 || _bind >= vals.len) {
          $panic();
        }
        min_v = vals.buf[_bind];
      }
      let _tmp$2;
      if (i === 0) {
        _tmp$2 = true;
      } else {
        const _bind = i;
        if (_bind < 0 || _bind >= vals.len) {
          $panic();
        }
        _tmp$2 = vals.buf[_bind] > max_v;
      }
      if (_tmp$2) {
        const _bind = i;
        if (_bind < 0 || _bind >= vals.len) {
          $panic();
        }
        max_v = vals.buf[_bind];
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (max_v - min_v < 1e-06) {
    max_v = min_v + 1;
  }
  const nbins = bins < 1 ? 1 : bins;
  const counts = new _M0TPB5ArrayGiE([], 0);
  let b = 0;
  while (true) {
    if (b < nbins) {
      _M0MPC15array5Array4pushGiE(counts, 0);
      b = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const span = max_v - min_v;
  i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= vals.len) {
        $panic();
      }
      let idx = _M0MPC16double6Double7to__int((vals.buf[_bind] - min_v) / span * (nbins + 0));
      if (idx >= nbins) {
        idx = nbins - 1 | 0;
      }
      if (idx < 0) {
        idx = 0;
      }
      const _bind$2 = idx;
      const _bind$3 = idx;
      if (_bind$3 < 0 || _bind$3 >= counts.len) {
        $panic();
      }
      const _bind$4 = counts.buf[_bind$3] + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= counts.len) {
        $panic();
      }
      counts.buf[_bind$2] = _bind$4;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let max_c = 1;
  b = 0;
  while (true) {
    if (b < nbins) {
      const _bind = b;
      if (_bind < 0 || _bind >= counts.len) {
        $panic();
      }
      if (counts.buf[_bind] > max_c) {
        const _bind$2 = b;
        if (_bind$2 < 0 || _bind$2 >= counts.len) {
          $panic();
        }
        max_c = counts.buf[_bind$2];
      }
      b = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$2 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$3 = "\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$4 = " ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$5 = "\">";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  let svg = _string_builder.val;
  svg = `${svg}<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>`;
  const _tmp = svg;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "<text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable8fmt__num(360));
  const _p$7 = "\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable11svg__escape(title));
  const _p$8 = "</text>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  svg = `${_tmp}${_string_builder$2.val}`;
  const _tmp$2 = svg;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "<line x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$10 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$11 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(700));
  const _p$12 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$13 = "\" stroke=\"#3a4048\"/>";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  svg = `${_tmp$2}${_string_builder$3.val}`;
  const _tmp$3 = svg;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "<line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$15 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$16 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$17 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(46));
  const _p$18 = "\" stroke=\"#3a4048\"/>";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  svg = `${_tmp$3}${_string_builder$4.val}`;
  const step = 644 / (nbins + 0);
  const bar_w = step * 0.8;
  b = 0;
  while (true) {
    if (b < nbins) {
      const _bind = b;
      if (_bind < 0 || _bind >= counts.len) {
        $panic();
      }
      const c = counts.buf[_bind] + 0;
      const h = c / (max_c + 0) * 298;
      const bx = 56 + step * (b + 0) + (step - bar_w) / 2;
      const by = 344 - h;
      const _tmp$4 = svg;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "<rect x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(bx));
      const _p$20 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(by));
      const _p$21 = "\" width=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(bar_w));
      const _p$22 = "\" height=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(h));
      const _p$23 = "\" fill=\"#38c172\"/>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      svg = `${_tmp$4}${_string_builder$5.val}`;
      const _bind$2 = b;
      if (_bind$2 < 0 || _bind$2 >= counts.len) {
        $panic();
      }
      if (counts.buf[_bind$2] > 0) {
        const _tmp$5 = svg;
        const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$24 = "<text x=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(bx + bar_w / 2));
        const _p$25 = "\" y=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(by - 4));
        const _p$26 = "\" fill=\"#9aa3af\" font-size=\"10\" text-anchor=\"middle\" font-family=\"sans-serif\">";
        _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
        const _bind$3 = b;
        if (_bind$3 < 0 || _bind$3 >= counts.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, counts.buf[_bind$3]);
        const _p$27 = "</text>";
        _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
        svg = `${_tmp$5}${_string_builder$6.val}`;
      }
      const lo = min_v + span * (b + 0) / (nbins + 0);
      if ((b % 2 | 0) === 0 || nbins <= 6) {
        const _tmp$5 = svg;
        const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$24 = "<text x=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(bx + bar_w / 2));
        const _p$25 = "\" y=\"";
        _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(362));
        const _p$26 = "\" fill=\"#9aa3af\" font-size=\"9\" text-anchor=\"middle\" font-family=\"sans-serif\">";
        _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(lo));
        const _p$27 = "</text>";
        _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
        svg = `${_tmp$5}${_string_builder$6.val}`;
      }
      b = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  svg = `${svg}</svg>`;
  return svg;
}
function _M0FP29lunarvv039moontable19scatter__chart__svg(t, x, y, title) {
  const ys = _M0FP29lunarvv039moontable13chart__values(t, y);
  const n = ys.len;
  const xs = new _M0TPB5ArrayGdE([], 0);
  const _bind = _M0MP29lunarvv039moontable5Table9index__of(t, x);
  let xidx;
  if (_bind === undefined) {
    xidx = -1;
  } else {
    const _Some = _bind;
    xidx = _Some;
  }
  let i = 0;
  while (true) {
    if (i < n) {
      let xv;
      if (xidx >= 0) {
        const _bind$2 = t.rows;
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        const _bind$4 = _bind$2.buf[_bind$3];
        if (xidx < 0 || xidx >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[xidx];
        switch (_bind$5.$tag) {
          case 2: {
            const _Int = _bind$5;
            const _a = _Int._0;
            xv = _a + 0;
            break;
          }
          case 3: {
            const _Double = _bind$5;
            xv = _Double._0;
            break;
          }
          default: {
            xv = i + 0;
          }
        }
      } else {
        xv = i + 0;
      }
      _M0MPC15array5Array4pushGdE(xs, xv);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let min_x = 0;
  let max_x = 0;
  let min_y = 0;
  let max_y = 0;
  i = 0;
  while (true) {
    if (i < n) {
      let _tmp;
      if (i === 0) {
        _tmp = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= xs.len) {
          $panic();
        }
        _tmp = xs.buf[_bind$2] < min_x;
      }
      if (_tmp) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= xs.len) {
          $panic();
        }
        min_x = xs.buf[_bind$2];
      }
      let _tmp$2;
      if (i === 0) {
        _tmp$2 = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= xs.len) {
          $panic();
        }
        _tmp$2 = xs.buf[_bind$2] > max_x;
      }
      if (_tmp$2) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= xs.len) {
          $panic();
        }
        max_x = xs.buf[_bind$2];
      }
      let _tmp$3;
      if (i === 0) {
        _tmp$3 = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= ys.len) {
          $panic();
        }
        _tmp$3 = ys.buf[_bind$2] < min_y;
      }
      if (_tmp$3) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= ys.len) {
          $panic();
        }
        min_y = ys.buf[_bind$2];
      }
      let _tmp$4;
      if (i === 0) {
        _tmp$4 = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= ys.len) {
          $panic();
        }
        _tmp$4 = ys.buf[_bind$2] > max_y;
      }
      if (_tmp$4) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= ys.len) {
          $panic();
        }
        max_y = ys.buf[_bind$2];
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (max_x - min_x < 1e-06) {
    max_x = min_x + 1;
  }
  if (max_y - min_y < 1e-06) {
    max_y = min_y + 1;
  }
  const span_x = max_x - min_x;
  const span_y = max_y - min_y;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$2 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$3 = "\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(720));
  const _p$4 = " ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(400));
  const _p$5 = "\">";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  let svg = _string_builder.val;
  svg = `${svg}<rect width=\"100%\" height=\"100%\" fill=\"#0f1115\"/>`;
  const _tmp = svg;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "<text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable8fmt__num(360));
  const _p$7 = "\" y=\"26\" fill=\"#e8eaed\" font-size=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP29lunarvv039moontable11svg__escape(title));
  const _p$8 = "</text>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  svg = `${_tmp}${_string_builder$2.val}`;
  const _tmp$2 = svg;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "<line x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$10 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$11 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(700));
  const _p$12 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$13 = "\" stroke=\"#3a4048\"/>";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  svg = `${_tmp$2}${_string_builder$3.val}`;
  const _tmp$3 = svg;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "<line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$15 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(344));
  const _p$16 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(56));
  const _p$17 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP29lunarvv039moontable8fmt__num(46));
  const _p$18 = "\" stroke=\"#3a4048\"/>";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  svg = `${_tmp$3}${_string_builder$4.val}`;
  i = 0;
  while (true) {
    if (i < n) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= xs.len) {
        $panic();
      }
      const px = 56 + (xs.buf[_bind$2] - min_x) / span_x * 644;
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= ys.len) {
        $panic();
      }
      const py = 344 - (ys.buf[_bind$3] - min_y) / span_y * 298;
      const _tmp$4 = svg;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "<circle cx=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(px));
      const _p$20 = "\" cy=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(py));
      const _p$21 = "\" r=\"4\" fill=\"#f2b134\"/>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      svg = `${_tmp$4}${_string_builder$5.val}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$4 = svg;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$19 = "<text x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(700));
  const _p$20 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(362));
  const _p$21 = "\" fill=\"#9aa3af\" font-size=\"10\" text-anchor=\"end\" font-family=\"sans-serif\">";
  _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable11svg__escape(x));
  const _p$22 = ": ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(min_x));
  const _p$23 = " .. ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP29lunarvv039moontable8fmt__num(max_x));
  const _p$24 = "</text>";
  _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
  svg = `${_tmp$4}${_string_builder$5.val}`;
  const _tmp$5 = svg;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$25 = "<text x=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(52));
  const _p$26 = "\" y=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(40));
  const _p$27 = "\" fill=\"#9aa3af\" font-size=\"10\" text-anchor=\"start\" font-family=\"sans-serif\">";
  _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable11svg__escape(y));
  const _p$28 = ": ";
  _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(min_y));
  const _p$29 = " .. ";
  _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP29lunarvv039moontable8fmt__num(max_y));
  const _p$30 = "</text>";
  _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
  svg = `${_tmp$5}${_string_builder$6.val}`;
  svg = `${svg}</svg>`;
  return svg;
}
function _M0FP29lunarvv039moontable16parse__delimited(text, delim) {
  const raw_rows = new _M0TPB5ArrayGRPB5ArrayGsEE([], 0);
  let row = new _M0TPB5ArrayGsE([], 0);
  const cell = new _M0TPB5ArrayGcE([], 0);
  let in_quotes = false;
  let pending_quote = false;
  let skip_lf = false;
  let row_pending = false;
  const _it = _M0MPC16string6String4iter(text);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (skip_lf) {
        skip_lf = false;
        if (_c === 10) {
          continue;
        }
      }
      if (in_quotes) {
        if (pending_quote) {
          if (_c === 34) {
            _M0MPC15array5Array4pushGcE(cell, 34);
            pending_quote = false;
            continue;
          } else {
            in_quotes = false;
            pending_quote = false;
          }
        } else {
          if (_c === 34) {
            pending_quote = true;
            continue;
          } else {
            _M0MPC15array5Array4pushGcE(cell, _c);
            continue;
          }
        }
      }
      if (_c === 34 && cell.len === 0) {
        in_quotes = true;
        row_pending = true;
        continue;
      }
      if (_c === delim) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(row, _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(cell)));
        _M0MPC15array5Array5clearGcE(cell);
        row_pending = true;
        continue;
      }
      if (_c === 10 || _c === 13) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(row, _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(cell)));
        _M0MPC15array5Array5clearGcE(cell);
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(raw_rows, row);
        row = new _M0TPB5ArrayGsE([], 0);
        row_pending = false;
        if (_c === 13) {
          skip_lf = true;
        }
        continue;
      }
      _M0MPC15array5Array4pushGcE(cell, _c);
      row_pending = true;
      continue;
    }
  }
  if (pending_quote) {
    in_quotes = false;
    pending_quote = false;
  }
  if (row_pending || (row.len > 0 || cell.len > 0)) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(row, _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(cell)));
    _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(raw_rows, row);
  }
  const records = new _M0TPB5ArrayGRPB5ArrayGsEE([], 0);
  const _bind = raw_rows.len;
  const _bind$2 = raw_rows.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      let _tmp$2;
      if (r.len === 1) {
        if (0 >= r.len) {
          $panic();
        }
        _tmp$2 = r.buf[0] === "";
      } else {
        _tmp$2 = false;
      }
      if (!_tmp$2) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(records, r);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let columns;
  if (records.len > 0) {
    if (0 >= records.len) {
      $panic();
    }
    columns = records.buf[0];
  } else {
    columns = new _M0TPB5ArrayGsE([], 0);
  }
  const table = _M0MP29lunarvv039moontable5Table3new(columns);
  let ri = 1;
  while (true) {
    if (ri < records.len) {
      const _bind$3 = ri;
      if (_bind$3 < 0 || _bind$3 >= records.len) {
        $panic();
      }
      const r = records.buf[_bind$3];
      const values = new _M0TPB5ArrayGRP29lunarvv039moontable5ValueE([], 0);
      let ci = 0;
      while (true) {
        if (ci < table.columns.len) {
          let raw;
          if (ci < r.len) {
            const _bind$4 = ci;
            if (_bind$4 < 0 || _bind$4 >= r.len) {
              $panic();
            }
            raw = r.buf[_bind$4];
          } else {
            raw = "";
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(values, _M0FP29lunarvv039moontable12infer__value(raw));
          ci = ci + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(table.rows, values);
      ri = ri + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FP29lunarvv039moontable10parse__csv(text) {
  return _M0FP29lunarvv039moontable16parse__delimited(text, 44);
}
function _M0FP39lunarvv039moontable7webdemo12html__escape(s) {
  const out = new _M0TPB5ArrayGcE([], 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === 38) {
        _M0MPC15array5Array4pushGcE(out, 38);
        _M0MPC15array5Array4pushGcE(out, 97);
        _M0MPC15array5Array4pushGcE(out, 109);
        _M0MPC15array5Array4pushGcE(out, 112);
        _M0MPC15array5Array4pushGcE(out, 59);
      } else {
        if (_c === 60) {
          _M0MPC15array5Array4pushGcE(out, 38);
          _M0MPC15array5Array4pushGcE(out, 108);
          _M0MPC15array5Array4pushGcE(out, 116);
          _M0MPC15array5Array4pushGcE(out, 59);
        } else {
          if (_c === 62) {
            _M0MPC15array5Array4pushGcE(out, 38);
            _M0MPC15array5Array4pushGcE(out, 103);
            _M0MPC15array5Array4pushGcE(out, 116);
            _M0MPC15array5Array4pushGcE(out, 59);
          } else {
            if (_c === 34) {
              _M0MPC15array5Array4pushGcE(out, 38);
              _M0MPC15array5Array4pushGcE(out, 113);
              _M0MPC15array5Array4pushGcE(out, 117);
              _M0MPC15array5Array4pushGcE(out, 111);
              _M0MPC15array5Array4pushGcE(out, 116);
              _M0MPC15array5Array4pushGcE(out, 59);
            } else {
              _M0MPC15array5Array4pushGcE(out, _c);
            }
          }
        }
      }
      continue;
    }
  }
  return _M0MPC16string6String10from__iter(_M0MPC15array5Array4iterGcE(out));
}
function _M0FP39lunarvv039moontable7webdemo15nonempty__parts(s) {
  const parts = _M0FP29lunarvv039moontable13split__commas(s);
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = parts.len;
  const _bind$2 = parts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p.length > 0) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP29lunarvv039moontable5ValueEE(out, p);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP39lunarvv039moontable7webdemo12build__table(csv, cond, sort, head, group, agg) {
  let t = _M0FP29lunarvv039moontable10parse__csv(csv);
  const w = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(cond, undefined));
  if (w.length > 0) {
    const _bind = _M0FP29lunarvv039moontable16parse__condition(w);
    if (_bind === undefined) {
      return { _0: _M0MP29lunarvv039moontable5Table3new(new _M0TPB5ArrayGsE([], 0)), _1: `Invalid filter condition: ${w}` };
    } else {
      const _Some = _bind;
      const _c = _Some;
      t = _M0MP29lunarvv039moontable5Table12filter__rows(t, new _M0TPB5ArrayGRP29lunarvv039moontable9ConditionE([_c], 1));
    }
  }
  const gcols = _M0FP39lunarvv039moontable7webdemo15nonempty__parts(group);
  const aggs = _M0FP29lunarvv039moontable16parse__agg__spec(agg);
  if (gcols.len > 0 || aggs.len > 0) {
    t = _M0MP29lunarvv039moontable5Table16group__aggregate(t, gcols, aggs);
  }
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(sort, undefined));
  if (s.length > 0) {
    let col;
    let desc;
    _L: {
      const _bind = _M0FP29lunarvv039moontable15find__substring(s, ":");
      if (_bind === undefined) {
        col = s;
        desc = false;
        break _L;
      } else {
        const _Some = _bind;
        const _pos = _Some;
        const _bind$2 = _pos + 1 | 0;
        const _bind$3 = s.length;
        const _bind$4 = s.length;
        const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$4, _bind$2);
        const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$5, _bind$4, _bind$3);
        const d = _M0MPC16string6String9to__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(s, _bind$5, _bind$6), undefined))) === "desc";
        const _bind$7 = s.length;
        const _bind$8 = _M0MPC16string6String28unsafe__clamp__start__offset(s, 0, _bind$7, 0);
        const _bind$9 = _M0MPC16string6String26unsafe__clamp__end__offset(s, 0, _bind$8, _bind$7, _pos);
        col = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(s, _bind$8, _bind$9), undefined));
        desc = d;
        break _L;
      }
    }
    t = _M0MP29lunarvv039moontable5Table16sort__by__column(t, col, !desc);
  }
  const h = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(head, undefined));
  if (h.length > 0) {
    const _bind = _M0FP29lunarvv039moontable16parse__int__text(h);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      if (_n >= 0) {
        t = _M0MP29lunarvv039moontable5Table4head(t, _n);
      }
    }
  }
  return { _0: t, _1: "" };
}
function _M0FP39lunarvv039moontable7webdemo11html__table(t) {
  let sb = "<table><thead><tr>";
  let c = 0;
  while (true) {
    if (c < t.columns.len) {
      const _tmp = sb;
      const _bind = t.columns;
      const _bind$2 = c;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      sb = `${_tmp}<th>${_M0FP39lunarvv039moontable7webdemo12html__escape(_bind.buf[_bind$2])}</th>`;
      c = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  sb = `${sb}</tr></thead><tbody>`;
  let r = 0;
  while (true) {
    if (r < t.rows.len) {
      sb = `${sb}<tr>`;
      c = 0;
      while (true) {
        const _tmp = c;
        const _bind = t.rows;
        const _bind$2 = r;
        if (_bind$2 < 0 || _bind$2 >= _bind.len) {
          $panic();
        }
        if (_tmp < _bind.buf[_bind$2].len) {
          const _tmp$2 = sb;
          const _bind$3 = t.rows;
          const _bind$4 = r;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const _bind$5 = _bind$3.buf[_bind$4];
          const _bind$6 = c;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          sb = `${_tmp$2}<td>${_M0FP39lunarvv039moontable7webdemo12html__escape(_M0MP29lunarvv039moontable5Value10to__string(_bind$5.buf[_bind$6]))}</td>`;
          c = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      sb = `${sb}</tr>`;
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `${sb}</tbody></table>`;
}
function _M0FP39lunarvv039moontable7webdemo9mt__query(csv, cond, sort, head, group, agg) {
  const _bind = _M0FP39lunarvv039moontable7webdemo12build__table(csv, cond, sort, head, group, agg);
  const _t = _bind._0;
  const _err = _bind._1;
  if (_err.length > 0) {
    return `<div class=\"error\">${_M0FP39lunarvv039moontable7webdemo12html__escape(_err)}</div>`;
  }
  return _M0FP39lunarvv039moontable7webdemo11html__table(_t);
}
function _M0FP39lunarvv039moontable7webdemo10mt__export(csv, cond, sort, head, group, agg, fmt) {
  const _bind = _M0FP39lunarvv039moontable7webdemo12build__table(csv, cond, sort, head, group, agg);
  const _t = _bind._0;
  const _err = _bind._1;
  if (_err.length > 0) {
    return `ERROR: ${_err}`;
  }
  const _bind$2 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(fmt, undefined));
  switch (_bind$2) {
    case "csv": {
      return _M0FP29lunarvv039moontable11format__csv(_t);
    }
    case "tsv": {
      return _M0FP29lunarvv039moontable11format__tsv(_t);
    }
    case "json": {
      return _M0FP29lunarvv039moontable12format__json(_t);
    }
    default: {
      return _M0FP29lunarvv039moontable13format__table(_t, false);
    }
  }
}
function _M0FP39lunarvv039moontable7webdemo9mt__chart(csv, cond, kind, x, y) {
  let t = _M0FP29lunarvv039moontable10parse__csv(csv);
  const w = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(cond, undefined));
  if (w.length > 0) {
    const _bind = _M0FP29lunarvv039moontable16parse__condition(w);
    if (_bind === undefined) {
      return `Invalid filter condition: ${w}`;
    } else {
      const _Some = _bind;
      const _c = _Some;
      t = _M0MP29lunarvv039moontable5Table12filter__rows(t, new _M0TPB5ArrayGRP29lunarvv039moontable9ConditionE([_c], 1));
    }
  }
  const xc = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(x, undefined));
  const yc = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(y, undefined));
  const title = `${kind} chart`;
  switch (kind) {
    case "line": {
      return _M0FP29lunarvv039moontable16line__chart__svg(t, xc, yc, title);
    }
    case "scatter": {
      return _M0FP29lunarvv039moontable19scatter__chart__svg(t, xc, yc, title);
    }
    case "histogram": {
      return _M0FP29lunarvv039moontable14histogram__svg(t, yc, 10, title);
    }
    default: {
      return _M0FP29lunarvv039moontable15bar__chart__svg(t, xc, yc, title);
    }
  }
}
function _M0FP39lunarvv039moontable7webdemo8mt__info(csv) {
  const t = _M0FP29lunarvv039moontable10parse__csv(csv);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "rows: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, t.rows.len);
  const _p$2 = "\ncolumns: ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, t.columns.len);
  const _p$3 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  let out = _string_builder.val;
  let c = 0;
  while (true) {
    if (c < t.columns.len) {
      let kind = "empty";
      let has_str = false;
      let has_number = false;
      let has_bool = false;
      let r = 0;
      while (true) {
        if (r < t.rows.len) {
          _L: {
            _L$2: {
              const _bind = t.rows;
              const _bind$2 = r;
              if (_bind$2 < 0 || _bind$2 >= _bind.len) {
                $panic();
              }
              const _bind$3 = _bind.buf[_bind$2];
              const _bind$4 = c;
              if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
                $panic();
              }
              const _bind$5 = _bind$3.buf[_bind$4];
              switch (_bind$5.$tag) {
                case 4: {
                  has_str = true;
                  break;
                }
                case 2: {
                  break _L$2;
                }
                case 3: {
                  break _L$2;
                }
                case 1: {
                  has_bool = true;
                  break;
                }
              }
              break _L;
            }
            has_number = true;
          }
          r = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (has_str) {
        kind = "text";
      } else {
        if (has_number) {
          kind = "number";
        } else {
          if (has_bool) {
            kind = "bool";
          }
        }
      }
      const _tmp = out;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "  ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      const _bind = t.columns;
      const _bind$2 = c;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _bind.buf[_bind$2]);
      const _p$5 = ": ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, kind);
      const _p$6 = "\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      out = `${_tmp}${_string_builder$2.val}`;
      c = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
export { _M0FP39lunarvv039moontable7webdemo9mt__query as mt_query, _M0FP39lunarvv039moontable7webdemo10mt__export as mt_export, _M0FP39lunarvv039moontable7webdemo9mt__chart as mt_chart, _M0FP39lunarvv039moontable7webdemo8mt__info as mt_info }
