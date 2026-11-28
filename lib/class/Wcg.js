(function () {
  const _0xbbcf2 = {
    PgGCH: "init",
    Ihuda: "chain",
    dlUoP: "input",
    oMnbb: function (_0x25030d, _0x35aa27) {
      return _0x25030d(_0x35aa27);
    },
    WTIEb: function (_0xea25ba, _0x2b9625, _0x355fcd) {
      return _0xea25ba(_0x2b9625, _0x355fcd);
    }
  };
})();
const _0x5d82a6 = 36;
function _0x5b950e(_0x424d4c) {
  const _0xc6cd89 = {
    YziUk: function (_0x11363b, _0x64e7d3) {
      return _0x11363b < _0x64e7d3;
    }
  };
  const _0x17fe04 = _0xc6cd89;
  let _0x1f2e21 = 0;
  for (let _0x8d104f = 1, _0x1d5599 = _0x5d82a6; _0x17fe04.YziUk(_0x8d104f, _0x424d4c.length); _0x1f2e21 += _0x1d5599, _0x8d104f++, _0x1d5599 *= _0x5d82a6) {}
  for (let _0x582c76 = _0x424d4c.length - 1, _0x4475ea = 1; _0x582c76 >= 0; _0x582c76--, _0x4475ea *= _0x5d82a6) {
    let _0x541515 = _0x424d4c.charCodeAt(_0x582c76) - 48;
    if (_0x541515 > 10) {
      _0x541515 -= 7;
    }
    _0x1f2e21 += _0x541515 * _0x4475ea;
  }
  return _0x1f2e21;
}
function _0x56569c(_0x2d6ca2) {
  const _0x3bee3e = {
    ymqDf: function (_0x33bcc2, _0x402e91) {
      return _0x33bcc2 >= _0x402e91;
    },
    ZXsog: function (_0x197201, _0x40adc4) {
      return _0x197201 % _0x40adc4;
    },
    iGVhf: function (_0xb8f02d, _0x2cfdbb) {
      return _0xb8f02d - _0x2cfdbb;
    }
  };
  const _0x215eed = _0x3bee3e;
  let _0x592d5c = "";
  let _0x1ed397 = 1;
  for (let _0x517bdb = _0x5d82a6; _0x215eed.ymqDf(_0x2d6ca2, _0x517bdb); _0x2d6ca2 -= _0x517bdb, _0x1ed397++, _0x517bdb *= _0x5d82a6) {}
  while (_0x1ed397--) {
    let _0x2183ad = _0x215eed.ZXsog(_0x2d6ca2, _0x5d82a6);
    _0x592d5c = String.fromCharCode((_0x2183ad < 10 ? 48 : 55) + _0x2183ad) + _0x592d5c;
    _0x2d6ca2 = _0x215eed.iGVhf(_0x2d6ca2, _0x2183ad) / _0x5d82a6;
  }
  return _0x592d5c;
}
const _0x1eacf1 = ";";
const _0x502256 = ",";
const _0x2b9f71 = "!";
const _0x383e41 = "a";
const _0xabfda9 = "z";
const _0x3a85fd = new Array(10).join(_0xabfda9);
const _0x5c7f4d = new RegExp("([" + _0x383e41 + "-" + _0xabfda9 + "]+)(" + _0x502256 + "|[0-9A-Z]+|$)", "g");
const _0x241bfe = new RegExp("([0-9A-Z]+):([0-9A-Z]+)");
class _0x41025d {
  nodes;
  syms = [];
  symCount;
  constructor(_0x4c38f5) {
    const _0x1b8b16 = {
      AakgX: "2|0|1|3|4",
      BSEvz: function (_0x3b98d7, _0x4dfc71) {
        return _0x3b98d7 !== _0x4dfc71;
      },
      Qkwni: function (_0x54324e, _0x480ece) {
        return _0x54324e(_0x480ece);
      },
      tIFBF: function (_0x23588c, _0x471e60) {
        return _0x23588c + _0x471e60;
      },
      dtDGx: " when expecting "
    };
    const _0x1483e4 = _0x1b8b16.AakgX.split("|");
    let _0x286c3e = 0;
    while (true) {
      switch (_0x1483e4[_0x286c3e++]) {
        case "0":
          this.syms = [];
          continue;
        case "1":
          this.symCount = 0;
          continue;
        case "2":
          this.nodes = _0x4c38f5.split(_0x1eacf1);
          continue;
        case "3":
          while (true) {
            let _0x3ac88c = _0x241bfe.exec(this.nodes[this.symCount]);
            if (!_0x3ac88c) {
              break;
            }
            if (_0x1b8b16.BSEvz(_0x1b8b16.Qkwni(_0x5b950e, _0x3ac88c[1]), this.symCount)) {
              throw new Error(_0x1b8b16.tIFBF(_0x1b8b16.tIFBF("Invalid Symbol name - found ", _0x3ac88c[1]) + _0x1b8b16.dtDGx, _0x56569c(this.symCount)));
            }
            this.syms[this.symCount] = _0x5b950e(_0x3ac88c[2]);
            this.symCount++;
          }
          continue;
        case "4":
          this.nodes.splice(0, this.symCount);
          continue;
      }
      break;
    }
  }
  isWord(_0x526b04) {
    const _0x4248aa = {
      Bkhcf: function (_0x2965c2, _0x5a4048) {
        return _0x2965c2 === _0x5a4048;
      }
    };
    const _0x2b9e06 = _0x4248aa;
    if (_0x526b04 === "") {
      return false;
    }
    return _0x2b9e06.Bkhcf(this.match(_0x526b04), _0x526b04);
  }
  match(_0x1b6ac7) {
    let _0x12509f = this.matches(_0x1b6ac7);
    if (_0x12509f.length === 0) {
      return "";
    }
    return _0x12509f[_0x12509f.length - 1];
  }
  matches(_0x4a2b7f) {
    return this.words(_0x4a2b7f, _0x4a2b7f + _0x383e41);
  }
  completions(_0xc1682e, _0x4b61b8) {
    return this.words(_0xc1682e, _0x1a9c78(_0xc1682e), _0x4b61b8);
  }
  words(_0x4dfc91, _0x1e8bb9, _0x41c5d8) {
    const _0x4ff550 = {
      AQUzk: function (_0x57654a, _0x51e56b) {
        return _0x57654a >= _0x51e56b;
      },
      lPXZp: function (_0x245784, _0x5f5772) {
        return _0x245784 + _0x5f5772;
      }
    };
    const _0x43ed1b = _0x4ff550;
    let _0x47cb34 = [];
    function _0xddec80(_0x2a423b, _0x5056b6) {
      if (_0x41c5d8 !== undefined && _0x43ed1b.AQUzk(_0x47cb34.length, _0x41c5d8)) {
        _0x5056b6.abort = true;
        return;
      }
      _0x47cb34.push(_0x2a423b);
    }
    this.enumerate(0, "", {
      from: _0x4dfc91,
      beyond: _0x1e8bb9,
      fn: _0xddec80,
      prefixes: _0x43ed1b.lPXZp(_0x4dfc91, _0x383e41) === _0x1e8bb9
    });
    return _0x47cb34;
  }
  enumerate(_0x59bb09, _0x59b1c0, _0x227dd2) {
    const _0x55b772 = {
      JvoTv: function (_0x56fb49, _0x490218) {
        return _0x56fb49 === _0x490218;
      },
      OueIZ: function (_0x4c29e3, _0x5b2550) {
        return _0x4c29e3 <= _0x5b2550;
      },
      loYBq: function (_0x23014a, _0x5643f1) {
        return _0x23014a < _0x5643f1;
      },
      xtmmA: function (_0x5349c9, _0x65bb70) {
        return _0x5349c9(_0x65bb70);
      }
    };
    let _0x48ea38 = this.nodes[_0x59bb09];
    let _0x42cffc = true;
    function _0x1d4d89(_0x5e2249) {
      if (_0x227dd2.prefixes) {
        if (_0x55b772.JvoTv(_0x5e2249, _0x227dd2.from.slice(0, _0x5e2249.length))) {
          _0x227dd2.fn(_0x5e2249, _0x227dd2);
        }
        return;
      }
      if (_0x55b772.OueIZ(_0x227dd2.from, _0x5e2249) && _0x5e2249 < _0x227dd2.beyond) {
        _0x227dd2.fn(_0x5e2249, _0x227dd2);
      }
    }
    if (_0x55b772.JvoTv(_0x48ea38[0], _0x2b9f71)) {
      _0x55b772.xtmmA(_0x1d4d89, _0x59b1c0);
      if (_0x227dd2.abort) {
        return;
      }
      _0x48ea38 = _0x48ea38.slice(1);
    }
    _0x48ea38.replace(_0x5c7f4d, (_0x53850e, _0x1c7f10, _0x3a6c51) => {
      let _0x6e1c99 = _0x59b1c0 + _0x1c7f10;
      if (_0x227dd2.abort || _0x6e1c99 >= _0x227dd2.beyond || _0x55b772.loYBq(_0x6e1c99, _0x227dd2.from.slice(0, _0x6e1c99.length))) {
        return "";
      }
      let _0x190778 = _0x55b772.JvoTv(_0x3a6c51, _0x502256) || _0x3a6c51 === "";
      if (_0x190778) {
        _0x1d4d89(_0x6e1c99);
        return "";
      }
      this.enumerate(this.inodeFromRef(_0x3a6c51, _0x59bb09), _0x6e1c99, _0x227dd2);
      return "";
    });
  }
  inodeFromRef(_0x19d7a3, _0x10945b) {
    const _0x5b2270 = {
      dAYti: function (_0x5a6c56, _0x26baac) {
        return _0x5a6c56 < _0x26baac;
      }
    };
    const _0x45f451 = _0x5b2270;
    let _0x418f99 = _0x5b950e(_0x19d7a3);
    if (_0x45f451.dAYti(_0x418f99, this.symCount)) {
      return this.syms[_0x418f99];
    }
    _0x418f99 -= this.symCount;
    return _0x10945b + _0x418f99 + 1;
  }
}
function _0x1a9c78(_0x282258) {
  const _0x27f7da = {
    woDUc: function (_0x16833b, _0x3eaa34) {
      return _0x16833b - _0x3eaa34;
    },
    ucPvh: function (_0x2cd300, _0xd18616) {
      return _0x2cd300 + _0xd18616;
    }
  };
  const _0x3cf2f3 = _0x27f7da;
  if (_0x282258.length === 0) {
    return _0x3a85fd;
  }
  let _0x4b7fdc = _0x282258.charCodeAt(_0x3cf2f3.woDUc(_0x282258.length, 1));
  return _0x3cf2f3.ucPvh(_0x282258.slice(0, -1), String.fromCharCode(_0x4b7fdc + 1));
}
module.exports = _0x41025d;
function _0x214d82(_0x42cd54) {
  const _0x321a7b = {
    ALkCz: function (_0x2ee555, _0x33ee43) {
      return _0x2ee555 === _0x33ee43;
    },
    bArte: "string",
    OjgSv: "while (true) {}",
    wHSIw: "counter",
    XWnpa: function (_0x5e84bf, _0x3bc68a) {
      return _0x5e84bf !== _0x3bc68a;
    },
    tmwEK: function (_0x51afd5, _0x23d4bd) {
      return _0x51afd5 / _0x23d4bd;
    },
    JWtIX: "length",
    SpWrt: function (_0x2fd7f5, _0x3814be) {
      return _0x2fd7f5 % _0x3814be;
    },
    KXwgR: function (_0x3d9cb6, _0x31ae11) {
      return _0x3d9cb6 + _0x31ae11;
    },
    wlMVS: "debu",
    dYFVB: "action",
    QRhbh: "stateObject",
    oYmRt: function (_0x2ef35b, _0x4ec31a) {
      return _0x2ef35b(_0x4ec31a);
    }
  };
  function _0xa04bd9(_0x1d3b03) {
    if (_0x321a7b.ALkCz(typeof _0x1d3b03, _0x321a7b.bArte)) {
      return function (_0x2277e3) {}.constructor(_0x321a7b.OjgSv).apply(_0x321a7b.wHSIw);
    } else if (_0x321a7b.XWnpa(("" + _0x321a7b.tmwEK(_0x1d3b03, _0x1d3b03))[_0x321a7b.JWtIX], 1) || _0x321a7b.ALkCz(_0x321a7b.SpWrt(_0x1d3b03, 20), 0)) {
      (function () {
        return true;
      }).constructor(_0x321a7b.KXwgR(_0x321a7b.wlMVS, "gger")).call(_0x321a7b.dYFVB);
    } else {
      (function () {
        return false;
      }).constructor(_0x321a7b.KXwgR(_0x321a7b.wlMVS, "gger")).apply(_0x321a7b.QRhbh);
    }
    _0xa04bd9(++_0x1d3b03);
  }
  try {
    if (_0x42cd54) {
      return _0xa04bd9;
    } else {
      _0x321a7b.oYmRt(_0xa04bd9, 0);
    }
  } catch (_0x4de5b8) {}
}
