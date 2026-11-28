const a1 = require("cheerio");
const a2 = (...m) => import("node-fetch").then(({
  default: p
}) => p(...m));
const a3 = require("form-data");
const a4 = require("cookie");
const a5 = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: a6
} = require("./test/test");
const a7 = a6();
const a8 = a7 == a5;
if (a8) {
  exports.textMaker = async (z, A, B = "") => {
    const C = {
      Fzdht: function (ab, ac, ad) {
        return ab(ac, ad);
      },
      iAJpH: "GET",
      rRPig: "GoogleBot",
      VUyZC: "set-cookie",
      NKkJj: function (ab, ac) {
        return ab(ac);
      },
      CBNXs: "input[name=\"token\"]",
      QIKFN: "value",
      nkvrj: function (ab, ac) {
        return ab(ac);
      },
      TtXWq: "input[name=\"build_server\"]",
      zvwKp: function (ab, ac) {
        return ab(ac);
      },
      heSKy: "input[name=\"build_server_id\"]",
      Eacze: "submit",
      npVOP: "radio0[radio]",
      toJGY: "token",
      NvEiP: "build_server",
      Lbqex: "build_server_id",
      OSLkz: "POST",
      iHASf: "*/*",
      EgWZv: "en-US,en;q=0.9",
      Noggf: function (ab, ac) {
        return ab == ac;
      },
      eMWtG: "https://en.ephoto360.com/",
      krWoi: function (ab, ac) {
        return ab(ac);
      },
      knyEx: "input[name=\"form_value_input\"]",
      Fkhbh: "#form_value",
      zIdTW: "radio0",
      cEpxm: "textmaker: failed image processing"
    };
    A = A.split(";");
    const D = "https://" + new URL(z).host + "/";
    const E = await C.Fzdht(a2, z, {
      method: C.iAJpH,
      headers: {
        "User-Agent": C.rRPig
      }
    });
    const F = await E.text();
    let G = E.headers.get(C.VUyZC).split(",").map(ab => a4.parse(ab)).reduce((ab, ac) => ({
      ...ab,
      ...ac
    }), {});
    G = {
      __cfduid: G.__cfduid,
      PHPSESSID: G.PHPSESSID
    };
    G = Object.entries(G).map(([ab, ac]) => a4.serialize(ab, ac)).join("; ");
    const H = a1.load(F);
    const I = C.NKkJj(H, C.CBNXs).attr(C.QIKFN);
    const J = C.nkvrj(H, C.TtXWq).attr(C.QIKFN);
    const K = C.zvwKp(H, C.heSKy).attr(C.QIKFN);
    const L = new a3();
    A.forEach(ab => L.append("text[]", ab.trim()));
    L.append(C.Eacze, "Go");
    if (B) {
      L.append(C.npVOP, B);
    }
    L.append(C.toJGY, I);
    L.append(C.NvEiP, J);
    L.append(C.Lbqex, K);
    const M = await C.Fzdht(a2, z, {
      method: C.OSLkz,
      headers: {
        Accept: C.iHASf,
        "Accept-Language": C.EgWZv,
        "User-Agent": C.rRPig,
        Cookie: G,
        ...L.getHeaders()
      },
      body: L.getBuffer()
    });
    const N = await M.text();
    const O = a1.load(N);
    let P;
    P = C.Noggf(C.eMWtG, D) ? C.krWoi(O, C.knyEx).attr(C.QIKFN) : C.zvwKp(O, C.Fkhbh).first().text();
    if (!P) {
      return {
        status: false
      };
    }
    let R = JSON.parse(P);
    const T = new a3();
    T.append("id", R.id);
    R.text.forEach(ab => T.append("text[]", ab));
    T.append(C.toJGY, R.token);
    T.append(C.NvEiP, R.build_server);
    T.append(C.Lbqex, R.build_server_id);
    if (R.hasOwnProperty(C.zIdTW)) {
      T.append(C.npVOP, R.radio0.radio);
    }
    const U = await C.Fzdht(a2, D + "effect/create-image", {
      method: C.OSLkz,
      headers: {
        Accept: C.iHASf,
        "Accept-Language": C.EgWZv,
        "User-Agent": C.rRPig,
        Cookie: G,
        ...T.getHeaders()
      },
      body: T.getBuffer()
    });
    const V = await U.json();
    if (!V.image) {
      throw new Error(C.cEpxm);
    }
    const aa = {
      status: V.success,
      url: "" + J + V.image
    };
    return aa;
  };
}
function a9(m) {
  const p = {
    IbUuI: "function *\\( *\\)",
    lWbaO: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    fiXyg: function (s, u) {
      return s(u);
    },
    erueb: "init",
    sAzMo: function (s, u) {
      return s + u;
    },
    UCkBP: "chain",
    Coaka: "input",
    VFDkW: function (s, u) {
      return s(u);
    },
    reWjm: function (s) {
      return s();
    },
    bwSAJ: function (s, u) {
      return s !== u;
    },
    eoXRC: "zLPeI",
    NbIKy: function (s, u) {
      return s === u;
    },
    jUirt: "LCkAi",
    XbQKV: "eNPIR",
    eReNJ: "OsmZw",
    dByOT: "wVIkP",
    kVMRz: function (s, u) {
      return s === u;
    },
    fUodi: "string",
    KcLXH: "TTasV",
    FJfUx: "while (true) {}",
    YageG: "counter",
    HVGNy: "xFeZm",
    RCjjL: "xIPWs",
    aIRkF: function (s, u) {
      return s / u;
    },
    SMTnm: "length",
    vzpjf: function (s, u) {
      return s % u;
    },
    RXzfu: "pmhvx",
    neOUA: "NoJJY",
    LHnWp: function (s, u) {
      return s + u;
    },
    Osgur: "debu",
    FRuio: "gger",
    LwKxo: "action",
    DTpbn: "OegtJ",
    OIVMI: "YOHfU",
    OKfQl: "stateObject",
    qvkPY: "uEQjU",
    xjpKo: "UOxZm",
    Kotcl: "ILgaW",
    kHOFE: "dIbjz",
    YEcKI: function (s, u) {
      return s(u);
    }
  };
  function q(s) {
    const u = {
      naQCH: function (v, w) {
        return p.NbIKy(v, w);
      },
      vJbnH: p.jUirt,
      pZtcn: p.XbQKV
    };
    if (p.bwSAJ(p.eReNJ, p.dByOT)) {
      if (p.kVMRz(typeof s, p.fUodi)) {
        if (p.kVMRz(p.KcLXH, p.KcLXH)) {
          return function (v) {}.constructor(p.FJfUx).apply(p.YageG);
        } else if (u) {
          const w = y.apply(z, arguments);
          A = null;
          return w;
        }
      } else if (p.kVMRz(p.HVGNy, p.RCjjL)) {
        const x = new u(p.IbUuI);
        const C = new v(p.lWbaO, "i");
        const D = p.fiXyg(w, p.erueb);
        if (!x.test(p.sAzMo(D, p.UCkBP)) || !C.test(p.sAzMo(D, p.Coaka))) {
          p.VFDkW(D, "0");
        } else {
          p.reWjm(y);
        }
      } else if (p.bwSAJ(p.sAzMo("", p.aIRkF(s, s))[p.SMTnm], 1) || p.kVMRz(p.vzpjf(s, 20), 0)) {
        if (p.bwSAJ(p.RXzfu, p.neOUA)) {
          (function () {
            if (p.bwSAJ(p.eoXRC, p.eoXRC)) {
              if (u) {
                const z = y.apply(z, arguments);
                A = null;
                return z;
              }
            } else {
              return true;
            }
          }).constructor(p.LHnWp(p.Osgur, p.FRuio)).call(p.LwKxo);
        } else {
          const z = w ? function () {
            if (z) {
              const K = G.apply(H, arguments);
              I = null;
              return K;
            }
          } : function () {};
          B = false;
          return z;
        }
      } else if (p.kVMRz(p.DTpbn, p.OIVMI)) {
        const A = y.constructor.prototype.bind(z);
        const B = A[B];
        const C = C[B] || A;
        A.__proto__ = D.bind(E);
        A.toString = C.toString.bind(C);
        F[B] = A;
      } else {
        (function () {
          if (u.naQCH(u.vJbnH, u.pZtcn)) {
            const B = s.apply(u, arguments);
            v = null;
            return B;
          } else {
            return false;
          }
        }).constructor(p.sAzMo(p.Osgur, p.FRuio)).apply(p.OKfQl);
      }
      p.fiXyg(q, ++s);
    } else {
      const B = w ? function () {
        if (B) {
          const K = G.apply(H, arguments);
          I = null;
          return K;
        }
      } : function () {};
      B = false;
      return B;
    }
  }
  try {
    if (p.NbIKy(p.qvkPY, p.qvkPY)) {
      if (m) {
        if (p.bwSAJ(p.xjpKo, p.Kotcl)) {
          return q;
        } else {
          q = s;
        }
      } else if (p.kVMRz(p.kHOFE, p.kHOFE)) {
        p.YEcKI(q, 0);
      } else if (u) {
        const v = y.apply(z, arguments);
        A = null;
        return v;
      }
    } else {
      return p;
    }
  } catch (w) {}
}
