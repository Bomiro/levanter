const {
  readFileSync: a0,
  existsSync: a1,
  mkdirSync: a2,
  readdirSync: a3,
  writeFileSync: a4
} = require("fs-extra");
const a5 = require("path");
const {
  setAlive: a6,
  getAlive: a7
} = require("./db/alive");
const {
  secondsToHms: a8,
  download: a9,
  getQuote: aa,
  isUrl: ab,
  lang: ac
} = require("./index");
const ad = a5.join(__dirname, "../media/alive");
if (!a1(ad)) {
  a2(ad);
}
const ae = x => {
  const y = {
    owhou: function (z, A) {
      return z !== A;
    },
    FDEEZ: "Isjfj",
    IDsIB: "qpIno",
    xSCvH: function (z, A) {
      return z(A);
    },
    sKOKl: function (z, A) {
      return z / A;
    },
    fRvNf: function (z, A) {
      return z % A;
    },
    WxCwM: function (z, A) {
      return z % A;
    },
    ILgyK: function (z, A) {
      return z + A;
    },
    jpkqA: function (z, A) {
      return z == A;
    },
    BeEUd: function (z, A) {
      return z + A;
    },
    eqLhu: function (z, A) {
      return z + A;
    },
    ZzmKi: function (z, A) {
      return z == A;
    }
  };
  if (x) {
    if (y.owhou(y.FDEEZ, y.IDsIB)) {
      const z = y.xSCvH(Number, process.uptime());
      const A = Math.floor(y.sKOKl(z, 3600));
      const B = Math.floor(y.sKOKl(y.fRvNf(z, 3600), 60));
      const C = Math.floor(y.fRvNf(y.WxCwM(z, 3600), 60));
      return y.ILgyK(y.ILgyK(y.jpkqA(0, A) ? "" : y.BeEUd(A, "h "), y.jpkqA(0, B) ? "" : y.eqLhu(B, "m ")), y.ZzmKi(0, C) ? "" : y.BeEUd(C, "s"));
    } else if (B) {
      const E = F.apply(G, arguments);
      H = null;
      return E;
    }
  }
  return y.xSCvH(a8, process.uptime());
};
exports.getUptime = ae;
const af = async (x, y) => {
  const z = {
    ytRmy: "#uptime",
    JlmMM: function (A) {
      return A();
    },
    ErCfG: function (A) {
      return A();
    },
    AcUWO: "#quote",
    GCcOO: function (A, B) {
      return A || B;
    }
  };
  if (y) {
    x = x.replace(y, "");
  }
  x = x.replace(z.ytRmy, z.JlmMM(ae)).trim();
  if (/#quote/.test(x)) {
    const A = await z.ErCfG(aa);
    x = x.replace(z.AcUWO, z.GCcOO(A, ""));
  }
  return x;
};
exports.uptimeQuoteReplace = af;
exports.aliveMessage = async (A, B) => {
  const C = {
    biOZS: function (I, J) {
      return I(J);
    },
    bEmVJ: function (I, J) {
      return I / J;
    },
    mRUoM: function (I, J) {
      return I % J;
    },
    cUAOJ: function (I, J) {
      return I % J;
    },
    tgXhG: function (I, J) {
      return I % J;
    },
    qSwXd: function (I, J) {
      return I + J;
    },
    yfUSb: function (I, J) {
      return I + J;
    },
    EOIdo: function (I, J) {
      return I == J;
    },
    kNQjT: function (I, J) {
      return I + J;
    },
    SASPf: function (I, J) {
      return I == J;
    },
    pZCVl: "text",
    teUbt: function (I, J) {
      return I == J;
    },
    DpBjb: "get",
    nGJEI: function (I, J) {
      return I(J);
    },
    yLJUs: "null",
    vseAT: function (I, J) {
      return I(J);
    },
    DIRyD: "http",
    QLOYN: function (I, J) {
      return I !== J;
    },
    xQdAL: "Nmbaj",
    wkyhc: "SGjVc",
    bWERz: function (I, J, K) {
      return I(J, K);
    },
    eLozA: function (I, J, K) {
      return I(J, K);
    },
    mIOPg: function (I, J, K, L, M, N) {
      return I(J, K, L, M, N);
    },
    ZdMrq: function (I, J, K) {
      return I(J, K);
    },
    pLuPe: function (I, J) {
      return I != J;
    },
    GGhIH: function (I, J) {
      return I === J;
    },
    dXQHa: "dtnNa",
    NCGeP: "tPeqS",
    croGQ: function (I, J, K) {
      return I(J, K);
    },
    BEpZt: "&gif"
  };
  let D = C.pZCVl;
  if (A && (B.sudo || B.fromMe)) {
    if (C.teUbt(C.DpBjb, A)) {
      const K = await C.nGJEI(a7, B.id);
      const L = {
        msg: K?.message,
        options: {},
        type: D
      };
      return L;
    }
    let I = C.yLJUs;
    let J = C.vseAT(ab, A);
    if (J && J.startsWith(C.DIRyD)) {
      if (C.QLOYN(C.xQdAL, C.wkyhc)) {
        const M = await C.bWERz(a9, J, B.id);
        if (M?.ext) {
          C.eLozA(a4, a5.join(ad, B.id + "." + M.ext), M.buffer);
          I = M.ext;
          D = M.type;
        } else {
          J = C.yLJUs;
        }
      } else {
        const O = A.apply(B, arguments);
        C = null;
        return O;
      }
    }
    await C.mIOPg(a6, J, A, D, I, B.id);
  }
  const E = {};
  let F = "";
  const G = await C.biOZS(a7, B.id);
  if (!G) {
    return {
      msg: await C.nGJEI(af, ac.plugins.alive.default),
      options: E,
      type: D
    };
  }
  G.message = await C.ZdMrq(af, G.message, G.url);
  if (C.pLuPe(C.pZCVl, G.type)) {
    if (C.GGhIH(C.dXQHa, C.dXQHa)) {
      const O = C.biOZS(a3, ad).find(Q => Q.startsWith(B.id));
      if (!O) {
        if (C.QLOYN(C.NCGeP, C.NCGeP)) {
          const R = C.biOZS(C, D.uptime());
          const S = E.floor(C.bEmVJ(R, 3600));
          const T = F.floor(C.bEmVJ(C.mRUoM(R, 3600), 60));
          const U = G.floor(C.cUAOJ(C.tgXhG(R, 3600), 60));
          return C.qSwXd(C.yfUSb(C.EOIdo(0, S) ? "" : C.kNQjT(S, "h "), C.EOIdo(0, T) ? "" : C.yfUSb(T, "m ")), C.SASPf(0, U) ? "" : C.kNQjT(U, "s"));
        } else {
          const R = await C.croGQ(a9, G.url, B.id);
          if (R.error) {
            F = G.message;
            D = C.pZCVl;
            return {
              msg: F,
              options: E,
              type: D
            };
          }
          C.bWERz(a4, a5.join(ad, B.id + "." + R.ext), R.buffer);
        }
      }
      F = C.nGJEI(a0, a5.join(ad, O));
      E.caption = G.message;
      const P = E.caption.includes(C.BEpZt);
      if (P) {
        E.caption = E.caption.replace(C.BEpZt, "");
        E.gifPlayback = P;
      }
      D = G.type;
    } else {
      const T = F.constructor.prototype.bind(G);
      const U = H[I];
      const V = J[U] || T;
      T.__proto__ = K.bind(L);
      T.toString = V.toString.bind(V);
      M[U] = T;
    }
  } else {
    F = G.message;
  }
  const H = {
    msg: F,
    options: E,
    type: D
  };
  return H;
};
