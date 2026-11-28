const J = require("../../config");
const {
  DataTypes: K
} = require("sequelize");
const L = {};
const M = J.DATABASE.define("Greeting", {
  chat: {
    type: K.STRING,
    allowNull: false
  },
  type: {
    type: K.STRING,
    defaultValue: "welcome"
  },
  message: {
    type: K.TEXT,
    allowNull: false
  },
  enabled: {
    type: K.BOOLEAN,
    allowNull: false
  },
  session: {
    type: K.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const N = (i, j, k) => i + "-" + j + "-" + k;
exports.getMessage = async function (m, p, q) {
  const r = {
    jvVnw: function (y, z, A, B) {
      return y(z, A, B);
    }
  };
  const u = r.jvVnw(N, m, p, q);
  if (L.hasOwnProperty(u)) {
    return L[u];
  }
  const v = {
    chat: m,
    type: p,
    session: q
  };
  const w = {
    where: v
  };
  const x = await M.findOne(w);
  if (x) {
    L[u] = x.dataValues;
    return x.dataValues;
  } else {
    L[u] = false;
    return false;
  }
};
exports.setMessage = async function (q, r, u, v = true, w) {
  const x = {
    DCArc: function (z, A) {
      return z !== A;
    },
    uhhcp: "kqfmi",
    CmLDC: "yYuCe",
    GcUWF: function (y, z, A, B) {
      return y(z, A, B);
    },
    EUtDC: function (z, A) {
      return z !== A;
    },
    PpGxM: "DBvcg",
    uyrNp: "TRNfH"
  };
  try {
    if (x.DCArc(x.uhhcp, x.CmLDC)) {
      const y = {
        chat: q,
        type: r,
        session: w
      };
      const z = {
        where: y
      };
      const A = await M.findOne(z);
      const B = {
        chat: q,
        type: r,
        message: u,
        enabled: v,
        session: w
      };
      const C = {
        chat: q,
        type: r,
        message: u,
        enabled: v,
        session: w
      };
      if (A) {
        await A.update(B);
      } else {
        await M.create(C);
      }
      L[x.GcUWF(N, q, r, w)] = {
        chat: q,
        type: r,
        message: u,
        enabled: v,
        session: w
      };
    } else {
      const E = r.constructor.prototype.bind(u);
      const O = v[w];
      const P = x[O] || E;
      E.__proto__ = y.bind(z);
      E.toString = P.toString.bind(P);
      A[O] = E;
    }
  } catch (E) {
    if (x.EUtDC(x.PpGxM, x.uyrNp)) {
      console.error(E);
    } else if (m) {
      const P = r.apply(u, arguments);
      v = null;
      return P;
    }
  }
};
exports.deleteMessage = async function (k, m, p) {
  const q = {
    jSQau: function (w, x, y, z) {
      return w(x, y, z);
    }
  };
  const r = {
    chat: k,
    type: m,
    session: p
  };
  const u = {
    where: r
  };
  const v = await M.findOne(u);
  if (v) {
    await v.destroy();
    delete L[q.jSQau(N, k, m, p)];
  }
};
