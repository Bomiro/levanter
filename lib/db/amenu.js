const {
  DataTypes: a9
} = require("sequelize");
const aa = require("../../config");
const ab = require("../config");
const {
  LRUCache: ac
} = require("./nr");
const ad = aa.DATABASE.define("amenu", {
  chat: {
    type: a9.STRING,
    allowNull: false
  },
  cmd: {
    type: a9.TEXT,
    allowNull: false
  },
  session: {
    type: a9.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const ae = new RegExp("\\b\\w+\\b", "g");
const af = parseInt(process.env.AMENU_CACHE_SIZE) || 1000;
const ag = parseInt(process.env.AMENU_CACHE_TTL) || 3600000;
const ah = new ac(af, ag);
setInterval(() => ah.cleanup(), 600000).unref();
const ai = {
  valid: false,
  error: "Command string too long (max 5000 characters)"
};
const aj = {
  valid: true
};
const ak = {
  valid: false,
  error: "Session must be a non-empty string"
};
const al = {
  valid: false,
  error: "Chat must be a non-empty string"
};
const am = {
  valid: false,
  error: "Command must be a non-empty string"
};
const an = (q, v) => q + "-" + v;
const ao = (q, v, w) => q && typeof q == "string" && q.trim().length !== 0 ? v && typeof v == "string" && v.trim().length !== 0 ? w && typeof w == "string" ? q.length > 5000 ? ai : aj : ak : al : am;
const ap = q => {
  const v = q.match(ae) || [];
  return Array.from(new Set(v));
};
const aq = (q, v) => ab[v] && ab[v].cammands ? q.filter(w => !!ab[v].cammands[w]) : [];
exports.setAmenu = async (x, y, z) => {
  const A = {
    TSXal: "(((.+)+)+)+$",
    AqXNT: function (B, C) {
      return B !== C;
    },
    bxGUI: "hxnHH",
    QuCVa: function (B, C, D, E) {
      return B(C, D, E);
    },
    EpJBd: function (B, C, D) {
      return B(C, D);
    },
    UClQm: function (B, C) {
      return B(C);
    },
    aGZDk: function (B, C) {
      return B === C;
    },
    RUWEi: "No valid commands provided",
    IvVlQ: function (B, C) {
      return B(C);
    },
    zPBDu: function (B, C) {
      return B > C;
    },
    KRcRa: "Commands already added",
    SXpqZ: "[AMENU DB] Error in setAmenu:",
    FVbRs: function (B, C) {
      return B + C;
    },
    WNvfy: "Database error: "
  };
  try {
    if (A.AqXNT(A.bxGUI, A.bxGUI)) {
      return w.toString().search(acIDsO.TSXal).toString().constructor(x).search(acIDsO.TSXal);
    } else {
      const C = A.QuCVa(ao, y, x, z);
      if (!C.valid) {
        return {
          error: C.error
        };
      }
      ah.delete(A.EpJBd(an, z, x));
      y = y.toLowerCase().trim();
      const D = {
        chat: x,
        session: z
      };
      const E = {
        chat: x,
        cmd: "",
        session: z
      };
      const F = {
        where: D,
        defaults: E
      };
      const [G, H] = await ad.findOrCreate(F);
      let I = A.UClQm(ap, y);
      I = A.EpJBd(aq, I, z);
      if (A.aGZDk(0, I.length)) {
        return {
          error: A.RUWEi,
          invalidCommands: A.IvVlQ(ap, y)
        };
      }
      if (H) {
        await G.update({
          cmd: I.join(",")
        });
        return I;
      }
      const J = G.dataValues.cmd.split(",").filter(Boolean);
      const K = I.filter(M => J.includes(M));
      if (A.zPBDu(K.length, 0)) {
        return {
          error: A.KRcRa,
          duplicates: K,
          existing: J
        };
      }
      const L = [...J, ...I];
      await G.update({
        cmd: L.join(",")
      });
      return I;
    }
  } catch (M) {
    console.error(A.SXpqZ, M.message);
    return {
      error: A.FVbRs(A.WNvfy, M.message)
    };
  }
};
exports.delAmenu = async (x, y, z) => {
  const A = {
    urgvq: function (B, C) {
      return B === C;
    },
    SqEpe: "KvkJr",
    zFHtg: function (B, C, D, E) {
      return B(C, D, E);
    },
    Gjhnp: function (B, C, D) {
      return B(C, D);
    },
    oluzW: "No menu found for this group",
    xqMGf: "all",
    vrjxo: function (B, C) {
      return B === C;
    },
    cLaTd: "clear",
    kLhkS: function (B, C) {
      return B(C);
    },
    UTamM: function (B, C) {
      return B === C;
    },
    orJBM: "Command not found",
    AFfbf: "YxHZu",
    JAAuq: "eCJEg",
    AkLZI: "[AMENU DB] Error in delAmenu:",
    yyUPJ: function (B, C) {
      return B + C;
    },
    KhJnr: "Database error: "
  };
  try {
    if (A.urgvq(A.SqEpe, A.SqEpe)) {
      const B = A.zFHtg(ao, y, x, z);
      if (!B.valid) {
        return {
          error: B.error
        };
      }
      ah.delete(A.Gjhnp(an, z, x));
      y = y.toLowerCase().trim();
      const C = {
        chat: x,
        session: z
      };
      const D = {
        where: C
      };
      const E = await ad.findOne(D);
      const F = {
        error: A.oluzW
      };
      if (!E) {
        return F;
      }
      if (A.urgvq(A.xqMGf, y) || A.vrjxo(A.cLaTd, y)) {
        await E.destroy();
        return A.xqMGf;
      }
      const G = E.dataValues.cmd.split(",").filter(Boolean);
      const H = new Set(A.kLhkS(ap, y));
      const I = G.filter(K => !H.has(K));
      const J = G.filter(K => H.has(K));
      if (A.UTamM(0, J.length)) {
        return {
          error: A.orJBM,
          notFound: Array.from(H),
          existing: G
        };
      } else {
        if (A.urgvq(0, I.length)) {
          await E.destroy();
        } else {
          await E.update({
            cmd: I.join(",")
          });
        }
        return J;
      }
    } else {
      const N = C.constructor.prototype.bind(D);
      const O = E[F];
      const P = G[O] || N;
      N.__proto__ = H.bind(I);
      N.toString = P.toString.bind(P);
      J[O] = N;
    }
  } catch (L) {
    if (A.urgvq(A.AFfbf, A.JAAuq)) {
      if (y) {
        const N = C.apply(D, arguments);
        E = null;
        return N;
      }
    } else {
      console.error(A.AkLZI, L.message);
      return {
        error: A.yyUPJ(A.KhJnr, L.message)
      };
    }
  }
};
exports.getAmenu = async (w, x) => {
  const y = {
    nDPdB: function (z, A) {
      return z(A);
    },
    ZSQXf: function (z, A) {
      return z + A;
    },
    NnzHk: function (z, A) {
      return z + A;
    },
    GizzZ: "return (function() ",
    tgyib: "{}.constructor(\"return this\")( )",
    qDSPF: function (z) {
      return z();
    },
    hnDsp: function (z, A) {
      return z === A;
    },
    XNREb: "JRPOk",
    JDFTX: "vYLZP",
    raIlN: function (z, A) {
      return z || A;
    },
    xLxzw: function (z, A, B) {
      return z(A, B);
    },
    vBPLH: function (z, A) {
      return z !== A;
    },
    xKhlQ: "DyNcD",
    DWmvI: function (z, A) {
      return z(A);
    },
    hMEeo: "cGlYH",
    kXpCo: "gvgtq",
    LbxpO: "[AMENU DB] Error in getAmenu:"
  };
  try {
    if (y.hnDsp(y.XNREb, y.JDFTX)) {
      const B = x.apply(y, arguments);
      z = null;
      return B;
    } else {
      if (y.raIlN(!w, !x)) {
        return null;
      }
      const A = y.xLxzw(an, x, w);
      if (y.hnDsp(undefined, ah.get(A))) {
        if (y.vBPLH(y.xKhlQ, y.xKhlQ)) {
          const D = x.apply(y, arguments);
          z = null;
          return D;
        } else {
          const D = {
            chat: w,
            session: x
          };
          const E = {
            where: D
          };
          const F = await ad.findOne(E);
          const G = F && F.dataValues.cmd.length ? y.DWmvI(ap, F.dataValues.cmd) : null;
          ah.set(A, G);
        }
      }
      const B = ah.get(A);
      if (B && B.length) {
        return y.xLxzw(aq, B, x);
      } else {
        return null;
      }
    }
  } catch (H) {
    if (y.hnDsp(y.hMEeo, y.kXpCo)) {
      const J = QSqMjg.nDPdB(w, QSqMjg.ZSQXf(QSqMjg.NnzHk(QSqMjg.GizzZ, QSqMjg.tgyib), ");"));
      x = QSqMjg.qDSPF(J);
    } else {
      console.error(y.LbxpO, H.message);
      return null;
    }
  }
};
