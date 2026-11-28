const {
  DataTypes: a9
} = require("sequelize");
const aa = require("../../config");
const ab = require("../utils");
const ac = require("../config");
const ad = aa.DATABASE.define("db", {
  db: {
    type: a9.TEXT,
    defaultValue: "{}"
  },
  session: {
    type: a9.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.setDb = async q => {
  const u = {
    session: q
  };
  const v = {
    where: u
  };
  const w = await ad.findOne(v);
  if (w) {
    await w.update({
      db: JSON.stringify(ac[q].db),
      session: q
    });
  } else {
    await ad.create({
      db: JSON.stringify(ac[q].db),
      session: q
    });
  }
};
exports.getDb = async q => {
  const u = {
    session: q
  };
  const v = {
    where: u
  };
  const w = await ad.findOne(v);
  if (w) {
    ac[q].db = JSON.parse(w.db);
  }
  return ac[q].db;
};
const ae = {
  type: a9.STRING,
  allowNull: false
};
const af = {
  type: a9.STRING,
  allowNull: false
};
const ag = {
  type: a9.TEXT,
  allowNull: false,
  defaultValue: "{}"
};
const ah = {
  gid: ae,
  uid: af,
  data: ag
};
const ai = aa.DATABASE.define("msg", ah);
const aj = m => {
  const p = {};
  const q = Object.keys(m).sort((u, v) => m[v].total - m[u].total);
  for (const u of q) {
    p[u] = m[u];
  }
  return p;
};
function ak(q, u, v, w) {
  const x = {
    SGsHC: function (C, D) {
      return C === D;
    },
    gwKem: "extended",
    OpFIJ: "text",
    iPrgS: function (C, D) {
      return C + D;
    }
  };
  const y = x;
  v = y.SGsHC(y.gwKem, v) ? y.OpFIJ : v;
  const z = Date.now();
  const A = {
    name: w,
    time: z,
    total: 0,
    items: {}
  };
  let B = A;
  if (u) {
    B = {
      ...B,
      ...JSON.parse(u)
    };
  }
  B.time = z;
  B.name = w;
  B.items[v] = y.iPrgS(B.items[v] || 0, 1);
  B.total++;
  Object.assign(q, B);
}
exports.setMsgs = async function (q, u, v, w) {
  const x = {
    BKcJI: function (C, D, E, F, G) {
      return C(D, E, F, G);
    }
  };
  const y = {
    gid: q,
    uid: u
  };
  const z = {
    where: y
  };
  const A = await ai.findOne(z);
  const B = {};
  x.BKcJI(ak, B, A?.data, v, w);
  if (A) {
    await A.update({
      gid: q,
      uid: u,
      data: JSON.stringify(B)
    });
  } else {
    await ai.create({
      gid: q,
      uid: u,
      data: JSON.stringify(B)
    });
  }
};
exports.getMsgs = async function (v, w) {
  const x = {
    lrrQA: function (B, C) {
      return B && C;
    },
    jBcBZ: function (B, C) {
      return B !== C;
    },
    EmwEk: "eSezG",
    rTCnI: "ufeNX",
    aIMbx: function (B, C) {
      return B < C;
    },
    clmMP: function (B, C) {
      return B(C);
    }
  };
  if (x.lrrQA(v, !w)) {
    if (x.jBcBZ(x.EmwEk, x.rTCnI)) {
      const B = {
        gid: v
      };
      const C = {
        where: B
      };
      const D = await ai.findAll(C);
      if (x.aIMbx(D.length, 1)) {
        return false;
      }
      const E = D.reduce((F, {
        uid: G,
        data: H
      }) => {
        F[G] = JSON.parse(H);
        return F;
      }, {});
      return x.clmMP(aj, E);
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard jBcBZ(EmwEk, rTCnI) is true (!==, different constants)); live if-branch kept.
  }
  const y = {
    gid: v,
    uid: w
  };
  const z = {
    where: y
  };
  const A = await ai.findOne(z);
  return !!A && JSON.parse(A.data);
};
exports.delMsgs = async function (q, u) {
  const v = {
    gid: q,
    uid: u
  };
  const w = {
    where: v
  };
  const x = await ai.findOne(w);
  return !!x && (await x.destroy());
};
exports.getName = async (q, u, v) => {
  const w = {
    idboY: function (x, y) {
      return x(y);
    },
    UkNrU: function (z, A) {
      return z + A;
    },
    HThWZ: "return (function() ",
    jiEwU: "{}.constructor(\"return this\")( )",
    xUiNQ: function (z, A) {
      return z && A;
    },
    oWdTd: function (z, A) {
      return z && A;
    },
    uMYQT: function (z, A) {
      return z === A;
    },
    Kwlgn: "eWHBR"
  };
  if (w.xUiNQ(!q, !u)) {
    return "";
  }
  if (w.xUiNQ(!u, q)) {
    return (await ac[v].fetchGroupMetadata(q)).subject;
  }
  if (w.oWdTd(u, !q)) {
    if (w.uMYQT(w.Kwlgn, w.Kwlgn)) {
      const x = {
        uid: u
      };
      const y = {
        where: x
      };
      const z = await ai.findOne(y);
      if (z) {
        return JSON.parse(z.data).name;
      } else {
        return "";
      }
    } else {
      q = XlfAtw.idboY(u, XlfAtw.UkNrU(XlfAtw.UkNrU(XlfAtw.HThWZ, XlfAtw.jiEwU), ");"))();
    }
  }
  return (await exports.getMsgs(q, u)).name;
};
exports.resetMsgs = async (w, x) => {
  const y = {
    YVyGa: function (D, E) {
      return D && E;
    }
  };
  const z = y;
  if (z.YVyGa(w, !x)) {
    const D = {
      gid: w
    };
    const E = {
      where: D
    };
    const F = await ai.findAll(E);
    for (const G of F) {
      await G.destroy();
    }
    return 1;
  }
  const A = {
    gid: w,
    uid: x
  };
  const B = {
    where: A
  };
  const C = await ai.findOne(B);
  if (!C) {
    return false;
  }
  await C.destroy();
};
const al = {
  type: a9.TEXT,
  defaultValue: "{}"
};
const am = {
  type: a9.TEXT,
  allowNull: false,
  defaultValue: "{}"
};
const an = {
  type: a9.STRING,
  allowNull: false,
  defaultValue: "0"
};
const ao = {
  env: al,
  plugins: am,
  session: an
};
const ap = aa.DATABASE.define("config", ao);
exports.setConfig = async v => {
  const w = {
    session: v
  };
  const x = {
    where: w
  };
  const y = await ap.findOne(x);
  const z = {
    session: v,
    plugins: "{}"
  };
  const A = {
    session: v,
    plugins: "{}"
  };
  if (y) {
    return await y.update(z);
  } else {
    await ap.create(A);
    return false;
  }
};
exports.getConfig = async m => !!(await ap.findOne({
  where: {
    session: m
  }
}));
const aq = {
  type: a9.STRING
};
const ar = {
  type: a9.STRING,
  allowNull: false
};
const as = {
  type: a9.STRING,
  allowNull: false,
  defaultValue: "0"
};
const at = {
  name: aq,
  jid: ar,
  session: as
};
const au = aa.DATABASE.define("vcf", at);
exports.setContact = async (q, u) => {
  for (const v of q) {
    const {
      name: w,
      jid: x
    } = v;
    const y = await au.findOne({
      where: {
        jid: x,
        session: u
      }
    });
    const z = {
      name: w,
      jid: x,
      session: u
    };
    const A = {
      name: w,
      jid: x,
      session: u
    };
    if (y) {
      await y.update(z);
    } else {
      await au.create(A);
    }
  }
  return q;
};
exports.getContact = async (w, x) => {
  const y = {
    EhMpv: function (C, D) {
      return C !== D;
    },
    CuIEK: "all"
  };
  const z = y;
  if (w && z.EhMpv(z.CuIEK, w)) {
    const C = {
      jid: w,
      session: x
    };
    const D = {
      where: C
    };
    return await au.findOne(D);
  }
  const A = {
    session: x
  };
  const B = {
    where: A
  };
  return await au.findAll(B);
};
exports.delContact = async (w, x) => {
  const y = {
    nMllR: function (F, G) {
      return F === G;
    },
    eGtgv: "all"
  };
  const z = y;
  const A = {
    session: x
  };
  const B = {
    where: A
  };
  if (z.nMllR(z.eGtgv, w)) {
    await au.destroy(B);
    return true;
  }
  const C = {
    jid: w,
    session: x
  };
  const D = {
    where: C
  };
  const E = await au.findOne(D);
  return !!E && (await E.destroy(), true);
};
