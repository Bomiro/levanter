const {
  DataTypes: a0
} = require("sequelize");
const a1 = require("../../config");
const a2 = require("../config");
const a3 = a1.DATABASE.define("nr", {
  uid: {
    type: a0.STRING,
    allowNull: false
  },
  cmd: {
    type: a0.TEXT,
    allowNull: false
  },
  session: {
    type: a0.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const a4 = new RegExp("\\b\\w+\\b", "g");
const a5 = (k, m, o) => k + "-" + m;
const a6 = {};
const a7 = k => {
  const m = k.match(a4) || [];
  return Array.from(new Set(m));
};
const a8 = (k, m) => k.filter(o => !!a2[m].cammands[o]);
exports.zushi = async (p, q, v) => {
  const w = {
    nrDsq: function (C, D, E) {
      return C(D, E);
    },
    RogFI: function (C, D) {
      return C(D);
    },
    Lxepk: function (C, D) {
      return C > D;
    },
    vROXb: function (C, D) {
      return C + D;
    }
  };
  const x = {
    uid: q,
    session: v
  };
  const y = {
    where: x
  };
  const z = await a3.findOne(y);
  delete a6[w.nrDsq(a5, v, q)];
  p = p.toLowerCase();
  if (!z) {
    p = w.RogFI(a7, p);
    p = w.nrDsq(a8, p, v);
    await a3.create({
      uid: q,
      cmd: p.join(","),
      session: v
    });
    return p;
  }
  const A = z.dataValues.cmd.split(",");
  const B = new RegExp("(" + A.join("|") + ")", "i");
  if (w.Lxepk(A.length, 1) && B.test(p)) {
    return null;
  } else {
    p = w.vROXb(z.dataValues.cmd, "," + p);
    p = w.RogFI(a7, p);
    p = w.nrDsq(a8, p, v);
    await z.update({
      uid: q,
      cmd: p.join(","),
      session: v
    });
    return p;
  }
};
exports.yami = async (q, v, w, x) => {
  const y = {
    cqxxZ: function (B, C, D) {
      return B(C, D);
    },
    bjrea: function (B, C) {
      return B in C;
    },
    WQjIB: function (B, C) {
      return B(C);
    },
    PKzBU: function (B, C) {
      return B in C;
    },
    SoVIO: function (B, C) {
      return B !== C;
    },
    uQRIn: "FraWp"
  };
  const z = y.cqxxZ(a5, v, q);
  const A = y.cqxxZ(a5, v, x);
  if (!y.bjrea(A, a6) && x) {
    const B = {
      uid: x,
      session: v
    };
    const C = {
      where: B
    };
    const D = await a3.findOne(C);
    const E = D && D.dataValues.cmd.length ? y.WQjIB(a7, D.dataValues.cmd) : null;
    a6[A] = E;
  }
  if (!y.PKzBU(z, a6)) {
    if (y.SoVIO(y.uQRIn, y.uQRIn)) {
      const G = p.apply(q, arguments);
      v = null;
      return G;
    } else {
      const G = {
        uid: q,
        session: v
      };
      const H = {
        where: G
      };
      const I = await a3.findOne(H);
      const J = I && I.dataValues.cmd.length ? y.WQjIB(a7, I.dataValues.cmd) : null;
      a6[z] = J;
    }
  }
  if (w) {
    let K = [];
    if (a6[z]) {
      K = [...a6[z]];
    }
    if (x && y.SoVIO(x, q) && a6[A] && a6[A]) {
      K = [...K, ...a6[A]];
    }
    if (K.length) {
      return new Set(K);
    } else {
      return null;
    }
  }
  return a6[z];
};
exports.ope = async (p, q, v) => {
  const w = {
    XOMKF: function (E, F, G) {
      return E(F, G);
    },
    FxUrq: function (E, F) {
      return E === F;
    },
    piJcp: "all",
    wGaJq: function (E, F) {
      return E(F);
    },
    DLxco: function (E, F) {
      return E === F;
    }
  };
  delete a6[w.XOMKF(a5, v, p)];
  q = q.toLowerCase();
  const x = {
    uid: p,
    session: v
  };
  const y = {
    where: x
  };
  const z = await a3.findOne(y);
  if (!z) {
    return false;
  }
  if (w.FxUrq(w.piJcp, q)) {
    await z.destroy();
    return w.piJcp;
  }
  const A = z.dataValues.cmd.split(",");
  const B = new Set(w.wGaJq(a7, q));
  const C = A.filter(E => !B.has(E));
  const D = A.filter(E => B.has(E));
  if (w.DLxco(0, D.length)) {
    return null;
  } else {
    await z.update({
      uid: p,
      cmd: C.join(","),
      session: v
    });
    return D;
  }
};
