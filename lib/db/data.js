const {
  DataTypes: K
} = require("sequelize");
const L = require("../../config");
const M = L.DATABASE.define("store_data", {
  key: {
    type: K.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  value: {
    type: K.TEXT,
    allowNull: false
  },
  session: {
    type: K.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const N = {};
function O(j) {
  const k = {
    ZTqaX: function (l, m) {
      return l(m);
    },
    LPGRQ: function (l, m) {
      return l === m;
    },
    vMVRJ: "fDyMt"
  };
  try {
    return JSON.parse(j);
  } catch {
    if (k.LPGRQ(k.vMVRJ, k.vMVRJ)) {
      return j;
    } else {
      const m = k.ZTqaX(v, w.value);
      if (!x[y]) {
        z[A] = {};
      }
      B[C][D] = m;
      return m;
    }
  }
}
exports.setData = async function (o, p, q = "0") {
  const u = {
    key: o,
    session: q
  };
  const v = {
    where: u
  };
  const w = JSON.stringify(p);
  const x = await M.findOne(v);
  const y = {
    value: w
  };
  const z = {
    key: o,
    value: w,
    session: q
  };
  if (x) {
    await x.update(y);
  } else {
    await M.create(z);
  }
  N[q] ||= {};
  N[q][o] = p;
};
exports.getData = async function (o, p = "0") {
  const q = {
    wnIgg: function (y, z) {
      return y(z);
    },
    sTQzF: function (y, z) {
      return y(z);
    },
    GwypO: function (z, A) {
      return z === A;
    },
    lKOBd: "aTiUb",
    XQbQO: "NMHdi",
    OVERI: function (z, A) {
      return z !== A;
    },
    dMbvq: function (y, z) {
      return y(z);
    }
  };
  if (o) {
    if (q.GwypO(q.lKOBd, q.XQbQO)) {
      const z = q.wnIgg(x, u.value);
      v[w.key] = z;
      x[y][z.key] = z;
    } else {
      if (N[p] && q.OVERI(undefined, N[p][o])) {
        return N[p][o];
      }
      const z = {
        key: o,
        session: p
      };
      const A = {
        where: z
      };
      const B = await M.findOne(A);
      if (B) {
        const C = q.dMbvq(O, B.value);
        N[p] ||= {};
        N[p][o] = C;
        return C;
      }
      return false;
    }
  }
  if (N[p]) {
    return N[p];
  }
  const u = {
    session: p
  };
  const v = {
    where: u
  };
  const w = await M.findAll(v);
  const x = {};
  N[p] ||= {};
  w.forEach(D => {
    const E = q.sTQzF(O, D.value);
    x[D.key] = E;
    N[p][D.key] = E;
  });
  return x;
};
exports.delData = async function (l, m = "0") {
  const o = {
    key: l,
    session: m
  };
  const p = {
    where: o
  };
  const q = await M.findOne(p);
  return !!q && (await q.destroy(), N[m] && delete N[m][l], true);
};
exports.StoreDB = M;
