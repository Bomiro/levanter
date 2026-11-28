const {
  DataTypes: aa
} = require("sequelize");
let ab;
const ac = {
  type: aa.STRING,
  unique: "compositeIndex"
};
const ad = {
  type: aa.TEXT
};
const ae = {
  type: aa.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const af = {
  type: ac,
  value: ad,
  session: ae
};
const ag = {
  type: aa.STRING,
  unique: "compositeIndex"
};
const ah = {
  type: aa.TEXT
};
const ai = {
  type: aa.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const aj = {
  type: ag,
  value: ah,
  session: ai
};
const ak = {
  type: aa.STRING,
  unique: "compositeIndex"
};
const al = {
  type: aa.TEXT
};
const am = {
  type: aa.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const an = {
  type: ak,
  value: al,
  session: am
};
const ao = require("../../config");
const ap = ao.DATABASE.define("wakey", af);
const aq = ao.DATABASE.define("wacred", aj);
const ar = ao.DATABASE.define("gauth", an);
const as = {
  where: {}
};
exports.getCount = async () => {
  const m = {
    count: 0
  };
  try {
    m.count = await ap.count();
  } catch (o) {}
  return m;
};
exports.setCreds = async (u, v, w) => {
  const x = {
    RhKCb: function (G, H) {
      return G(H);
    },
    UtHeY: "../baileys",
    rgXmZ: "wacreds"
  };
  ab ||= (await x.RhKCb(require, x.UtHeY).loadBaileys()).BufferJSON;
  const y = {
    type: x.rgXmZ,
    session: v
  };
  const z = {
    where: y,
    transaction: w
  };
  const A = JSON.stringify(u, ab.replacer);
  const B = await aq.findOne(z);
  const C = {
    value: A
  };
  const D = {
    transaction: w
  };
  const E = {
    type: x.rgXmZ,
    session: v,
    value: A
  };
  const F = {
    transaction: w
  };
  if (B) {
    await B.update(C, D);
  } else {
    await aq.create(E, F);
  }
};
exports.getCreds = async m => {
  const o = {
    imJPk: function (u, v) {
      return u(v);
    },
    xULRI: "../baileys",
    VLOsl: "wacreds"
  };
  ab ||= (await o.imJPk(require, o.xULRI).loadBaileys()).BufferJSON;
  const p = {
    type: o.VLOsl,
    session: m
  };
  const q = {
    where: p
  };
  const r = await aq.findOne(q);
  if (r) {
    return JSON.parse(r.dataValues.value, ab.reviver);
  }
};
exports.deleteCreds = async k => await aq.destroy({
  where: {
    session: k
  }
});
exports.deleteSessionData = async (k, l) => {
  const m = {
    gAstq: function (v, w) {
      return v(w);
    },
    WuVOe: function (v, w) {
      return v + w;
    },
    tStUf: function (v, w) {
      return v + w;
    },
    EdZhB: "return (function() ",
    RgOCc: "{}.constructor(\"return this\")( )",
    KQkeq: function (v) {
      return v();
    },
    iRWGv: "log",
    viAbg: "warn",
    MboVD: "info",
    uEZgB: "error",
    XMlDK: "exception",
    PZVKX: "table",
    WBUBq: "trace",
    LULjI: function (v, w) {
      return v < w;
    },
    ndtNc: function (v, w, x) {
      return v(w, x);
    },
    XFXcO: function (v, w) {
      return v(w);
    },
    xrgFw: function (v, w) {
      return v === w;
    },
    LkFjE: "jseiI",
    UBtjK: "mnJbT",
    zrzVE: function (v, w) {
      return v < w;
    },
    iElve: function (v, w) {
      return v - w;
    }
  };
  const p = m.ndtNc(parseInt, k, 10);
  const q = m.ndtNc(parseInt, l, 10);
  if (m.XFXcO(isNaN, p)) {
    return;
  }
  const u = [aq, ap, ar];
  for (const v of u) {
    try {
      if (m.xrgFw(m.LkFjE, m.UBtjK)) {
        let x;
        try {
          const A = yLlSVO.gAstq(z, yLlSVO.WuVOe(yLlSVO.tStUf(yLlSVO.EdZhB, yLlSVO.RgOCc), ");"));
          x = yLlSVO.KQkeq(A);
        } catch (B) {
          x = B;
        }
        const y = x.console = x.console || {};
        const z = [yLlSVO.iRWGv, yLlSVO.viAbg, yLlSVO.MboVD, yLlSVO.uEZgB, yLlSVO.XMlDK, yLlSVO.PZVKX, yLlSVO.WBUBq];
        for (let C = 0; yLlSVO.LULjI(C, z.length); C++) {
          const D = G.constructor.prototype.bind(H);
          const E = z[C];
          const F = y[E] || D;
          D.__proto__ = I.bind(J);
          D.toString = F.toString.bind(F);
          y[E] = D;
        }
      } else {
        await v.destroy({
          where: {
            session: m.gAstq(String, p)
          }
        });
        if (!m.gAstq(isNaN, q)) {
          for (let x = m.tStUf(p, 1); m.zrzVE(x, q); x++) {
            await v.update({
              session: m.XFXcO(String, m.iElve(x, 1))
            }, {
              where: {
                session: m.XFXcO(String, x)
              }
            });
          }
        }
      }
    } catch (y) {}
  }
};
exports.getKeys = async (k, l, m) => {
  const o = {
    pMTOD: function (u, v) {
      return u(v);
    },
    PhkGR: "../baileys"
  };
  ab ||= (await o.pMTOD(require, o.PhkGR).loadBaileys()).BufferJSON;
  const p = "" + k + l;
  const q = await ap.findOne({
    where: {
      type: p,
      session: m
    }
  });
  if (q) {
    return JSON.parse(q.dataValues.value, ab.reviver);
  } else {
    return null;
  }
};
exports.setKeys = async (v, w, x, y, z) => {
  const A = {
    zCzly: function (I, J) {
      return I(J);
    },
    criqf: "../baileys"
  };
  ab ||= (await A.zCzly(require, A.criqf).loadBaileys()).BufferJSON;
  const B = "" + v + w;
  const C = JSON.stringify(x, ab.replacer);
  const D = await ap.findOne({
    where: {
      type: B,
      session: y
    },
    transaction: z
  });
  const E = {
    value: C
  };
  const F = {
    transaction: z
  };
  const G = {
    type: B,
    session: y,
    value: C
  };
  const H = {
    transaction: z
  };
  if (D) {
    await D.update(E, F);
  } else {
    await ap.create(G, H);
  }
};
exports.delKeys = async (k, l, m) => {
  const o = "" + k + l;
  const p = await ap.findOne({
    where: {
      type: o,
      session: m
    }
  });
  if (p) {
    await p.destroy();
  }
};
exports.deleteKeys = async k => await ap.destroy({
  where: {
    session: k
  }
});
exports.restoreKeys = async () => await ap.findAll(as);
exports.setGAuth = async (p, q, r) => {
  const u = {
    type: p,
    session: r
  };
  const v = {
    where: u
  };
  const w = JSON.stringify(q);
  const x = await ar.findOne(v);
  const y = {
    value: w
  };
  const z = {
    type: p,
    session: r,
    value: w
  };
  if (x) {
    await x.update(y);
  } else {
    await ar.create(z);
  }
};
exports.getGAuth = async (m, o) => {
  const p = {
    type: m,
    session: o
  };
  const q = {
    where: p
  };
  const r = await ar.findOne(q);
  if (r) {
    return JSON.parse(r.dataValues.value);
  } else {
    return null;
  }
};
exports.deleteGAuth = async k => await ar.destroy({
  where: {
    session: k
  }
});
exports.KeysDB = ap;
exports.CredsDB = aq;
exports.GAuthDB = ar;