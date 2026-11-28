const W = require("../../config");
const {
  DataTypes: X
} = require("sequelize");
const Y = W.DATABASE.define("fake", {
  chat: {
    type: X.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  enabled: {
    type: X.BOOLEAN,
    allowNull: false
  },
  code: {
    type: X.TEXT,
    allowNull: false,
    defaultValue: "^(1|9944|64|62|7|44|92|48|52|36|60|65|972|33|56|49|38|51)"
  },
  session: {
    type: X.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const Z = {};
const a0 = (j, k) => "fake-" + j + "-" + k;
exports.getFake = async function (l, m) {
  const p = {
    NlqSD: function (w, x, y) {
      return w(x, y);
    }
  };
  const q = p.NlqSD(a0, l, m);
  if (Z.hasOwnProperty(q)) {
    return Z[q];
  }
  const r = {
    chat: l,
    session: m
  };
  const u = {
    where: r
  };
  const v = await Y.findOne(u);
  if (v) {
    const w = v.dataValues;
    Z[q] = w;
    return w;
  }
  Z[q] = false;
  return false;
};
exports.setFake = async function (p, q, r, u) {
  const v = {
    LfTiU: function (w, z) {
      return w !== z;
    },
    euRZA: "yclto",
    zezuK: function (w, x, y) {
      return w(x, y);
    },
    PrpDg: function (w, x, y) {
      return w(x, y);
    }
  };
  try {
    if (v.LfTiU(v.euRZA, v.euRZA)) {
      if (r) {
        const y = u.apply(v, arguments);
        w = null;
        return y;
      }
    } else {
      const x = {
        chat: p,
        session: u
      };
      const y = {
        where: x
      };
      const z = await Y.findOne(y);
      if (!z) {
        const B = {
          chat: p,
          enabled: q,
          code: r,
          session: u
        };
        const C = await Y.create(B);
        Z[v.zezuK(a0, p, u)] = C.dataValues;
        return C;
      }
      const A = await z.update({
        chat: p,
        enabled: q,
        code: v.LfTiU(undefined, r) ? r : z.dataValues.code,
        session: u
      });
      Z[v.PrpDg(a0, p, u)] = A.dataValues;
      return A;
    }
  } catch (D) {
    console.error(D);
  }
};
exports.addCode = async function (v, x, y) {
  const z = {
    OmTYz: function (M, N) {
      return M(N);
    },
    GoBCV: function (M, N) {
      return M + N;
    },
    hdbGC: "return (function() ",
    XZdFJ: "{}.constructor(\"return this\")( )",
    DcnrB: function (M) {
      return M();
    },
    stAVq: "^(1|9944|64|62|7|44|92|48|52|36|60|65|972|33|56|49|38|51)",
    fslXF: function (M, N) {
      return M > N;
    },
    bVslj: function (M, N) {
      return M !== N;
    },
    zBFqs: "MtsJx",
    pPJFl: function (M, N) {
      return M && N;
    },
    SXOKV: function (M, N) {
      return M === N;
    },
    rFxDx: "hzcPc",
    Ujshw: "gNMrw",
    IOOyE: function (M, N, O) {
      return M(N, O);
    },
    nhOqx: function (M, N) {
      return M !== N;
    },
    rKhgP: "KHmeN",
    ufpho: function (M, N, O) {
      return M(N, O);
    }
  };
  const A = {
    chat: v,
    session: y
  };
  const B = {
    where: A
  };
  const C = await Y.findOne(B);
  let D = z.stAVq;
  let E = false;
  if (C) {
    D = C.code;
    E = C.enabled;
  }
  let F = [];
  const G = D.match(/\^\((.*)\)/);
  if (G) {
    F = G[1].split("|");
  }
  const H = x.split(",").map(M => M.trim()).filter(M => M);
  const I = F.some(M => M.startsWith("!"));
  const J = H.some(M => M.startsWith("!"));
  const K = H.some(M => !M.startsWith("!"));
  if (z.fslXF(F.length, 0)) {
    if (z.bVslj(z.zBFqs, z.zBFqs)) {
      E.error(m);
    } else {
      if (z.pPJFl(I, K)) {
        return null;
      }
      if (z.pPJFl(!I, J)) {
        return null;
      }
    }
  }
  const L = "^(" + [...new Set([...F, ...H])].join("|") + ")";
  if (C) {
    if (z.SXOKV(z.rFxDx, z.Ujshw)) {
      const O = fQWELJ.OmTYz(l, fQWELJ.GoBCV(fQWELJ.GoBCV(fQWELJ.hdbGC, fQWELJ.XZdFJ), ");"));
      m = fQWELJ.DcnrB(O);
    } else {
      const O = {
        code: L
      };
      const P = await C.update(O);
      Z[z.IOOyE(a0, v, y)] = P.dataValues;
      return P;
    }
  }
  {
    if (z.nhOqx(z.rKhgP, z.rKhgP)) {
      const R = m.apply(y, arguments);
      p = null;
      return R;
    } else {
      const R = {
        chat: v,
        enabled: E,
        code: L,
        session: y
      };
      const a1 = await Y.create(R);
      Z[z.ufpho(a0, v, y)] = a1.dataValues;
      return a1;
    }
  }
};
exports.removeCode = async function (m, p, q) {
  const v = {
    rkjta: function (F, G) {
      return F > G;
    },
    qrZFN: function (F, G, H) {
      return F(G, H);
    }
  };
  const w = {
    chat: m,
    session: q
  };
  const x = {
    where: w
  };
  const y = await Y.findOne(x);
  if (!y) {
    return;
  }
  let z = [];
  const A = y.code.match(/\^\((.*)\)/);
  if (A) {
    z = A[1].split("|");
  }
  const B = p.split(",").map(F => F.trim());
  const C = z.filter(F => !B.includes(F));
  const D = v.rkjta(C.length, 0) ? "^(" + C.join("|") + ")" : "";
  const E = await y.update({
    code: D
  });
  Z[v.qrZFN(a0, m, q)] = E.dataValues;
  return E;
};
