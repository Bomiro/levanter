const K = require("../../config");
const {
  DataTypes: L
} = require("sequelize");
const M = K.DATABASE.define("filter", {
  chat: {
    type: L.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  pattern: {
    type: L.TEXT,
    allowNull: false,
    unique: "compositeIndex"
  },
  text: {
    type: L.TEXT,
    allowNull: false
  },
  regex: {
    type: L.BOOLEAN,
    allowNull: false
  },
  session: {
    type: L.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const N = {};
const O = (j, k) => "filter-" + j + "-" + k;
exports.setFilter = async (q, u, v, w, x) => {
  const y = {
    DFEjd: function (E, F, P) {
      return E(F, P);
    }
  };
  delete N[y.DFEjd(O, q, x)];
  const z = {
    chat: q,
    pattern: u,
    session: x
  };
  const A = {
    where: z
  };
  const B = await M.findOne(A);
  const C = {
    chat: q,
    pattern: u,
    text: v,
    regex: w,
    session: x
  };
  const D = {
    chat: q,
    pattern: u,
    text: v,
    regex: w,
    session: x
  };
  if (B) {
    return await B.update(C);
  } else {
    return await M.create(D);
  }
};
exports.getFilter = async (m, o) => {
  const p = {
    zEJXN: function (w, x, y) {
      return w(x, y);
    },
    qCIci: function (w, z) {
      return w in z;
    }
  };
  const q = p.zEJXN(O, m, o);
  if (p.qCIci(q, N)) {
    return N[q];
  }
  const r = {
    chat: m,
    session: o
  };
  const u = {
    where: r
  };
  const v = await M.findAll(u);
  if (v) {
    N[q] = v;
    return v;
  } else {
    N[q] = [];
    return [];
  }
};
exports.delFilter = async (m, o, p) => {
  const q = {
    EdpSl: function (y, z, A) {
      return y(z, A);
    }
  };
  const u = q.EdpSl(O, m, p);
  delete N[u];
  const v = {
    chat: m,
    pattern: o,
    session: p
  };
  const w = {
    where: v
  };
  const x = await M.findOne(w);
  return !!x && (await x.destroy());
};
