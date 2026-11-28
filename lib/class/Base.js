// CLEAN-P2-REDOS: obfuscator self-defense/ReDoS header removed (regex "(((.+)+)+)+$" + .toString().search() at require time hung the module). No other logic changed.
var M = function () {
  var i = {
    GNqAa: function (l, m) {
      return l !== m;
    },
    XVWAs: "wOxgw"
  };
  var j = i;
  var k = true;
  return function (l, m) {
    if (j.GNqAa(j.XVWAs, j.XVWAs)) {
      return i;
    } else {
      var n = k ? function () {
        if (m) {
          var p = m.apply(l, arguments);
          m = null;
          return p;
        }
      } : function () {};
      k = false;
      return n;
    }
  };
}();
var N = M(this, function () {
  var h = {
    wfJVQ: "5|1|0|3|2|4",
    HCsth: function (s, u) {
      return s !== u;
    },
    XaKGE: "OTXwi",
    uqaTq: "soHtX",
    kMdqm: function (s, u) {
      return s(u);
    },
    tsTYs: function (s, u) {
      return s + u;
    },
    MvesF: function (s, u) {
      return s + u;
    },
    MAoEI: "return (function() ",
    gPRWw: "{}.constructor(\"return this\")( )",
    uwIvT: function (s) {
      return s();
    },
    ikJCg: function (s, u) {
      return s === u;
    },
    WWwUe: "rOjFL",
    gffGN: "log",
    kfdDI: "warn",
    TleYO: "info",
    gdUmn: "error",
    pmXpq: "exception",
    lSCky: "table",
    mkSRv: "trace",
    Oacqu: function (s, u) {
      return s < u;
    },
    vhaPk: "1|4|2|0|3|5"
  };
  var i;
  try {
    if (h.HCsth(h.XaKGE, h.uqaTq)) {
      var j = h.kMdqm(Function, h.tsTYs(h.MvesF(h.MAoEI, h.gPRWw), ");"));
      i = h.uwIvT(j);
    } else {
      j = k;
    }
  } catch (u) {
    if (h.ikJCg(h.WWwUe, h.WWwUe)) {
      i = window;
    } else {
      var w = h.wfJVQ.split("|");
      var x = 0;
      while (true) {
        switch (w[x++]) {
          case "0":
            var B = u[C] || D;
            continue;
          case "1":
            var C = r[s];
            continue;
          case "2":
            D.toString = B.toString.bind(B);
            continue;
          case "3":
            D.__proto__ = v.bind(w);
            continue;
          case "4":
            x[C] = D;
            continue;
          case "5":
            var D = p.constructor.prototype.bind(q);
            continue;
        }
        break;
      }
    }
  }
  var k = i.console = i.console || {};
  var l = [h.gffGN, h.kfdDI, h.TleYO, h.gdUmn, h.pmXpq, h.lSCky, h.mkSRv];
  for (var m = 0; h.Oacqu(m, l.length); m++) {
    var n = h.vhaPk.split("|");
    var o = 0;
    while (true) {
      switch (n[o++]) {
        case "0":
          p.__proto__ = M.bind(M);
          continue;
        case "1":
          var p = M.constructor.prototype.bind(M);
          continue;
        case "2":
          var q = k[r] || p;
          continue;
        case "3":
          p.toString = q.toString.bind(q);
          continue;
        case "4":
          var r = l[m];
          continue;
        case "5":
          k[r] = p;
          continue;
      }
      break;
    }
  }
});
N();
"use strict";
class O {
  constructor(j) {
    var l = {
      EpIRV: "client"
    };
    var m = {
      get: () => j
    };
    Object.defineProperty(this, l.EpIRV, m);
  }
  _clone() {
    return Object.assign(Object.create(this), this);
  }
  _patch(h) {
    return h;
  }
}
module.exports = O;
