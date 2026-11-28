const {
  DataTypes: a0,
  Sequelize: a1,
  Op: a2
} = require("sequelize");
const a3 = require("path");
const a4 = require("../../config");
const a5 = {};
const a6 = a4.DATABASE.define("pdm", {
  chat: {
    type: a0.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  enabled: {
    type: a0.BOOLEAN,
    allowNull: false
  },
  session: {
    type: a0.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const a7 = (p, q) => "pdm-" + p + q;
exports.getPdm = async function (v, w) {
  const x = {
    EUEJf: function (D, E, F) {
      return D(E, F);
    }
  };
  const y = x.EUEJf(a7, v, w);
  if (a5.hasOwnProperty(y)) {
    return a5[y];
  }
  const z = {
    chat: v,
    session: w
  };
  const A = {
    where: z
  };
  const B = await a6.findOne(A);
  const C = !!B && B.dataValues?.enabled;
  a5[y] = C;
  return C;
};
exports.setPdm = async function (v, w, x) {
  const y = {
    xqhRE: function (C, D) {
      return C == D;
    },
    qHsKY: function (C, D) {
      return C == D;
    },
    ZhFyn: function (C, D, E) {
      return C(D, E);
    },
    HGarc: function (C, D) {
      return C == D;
    }
  };
  const z = {
    chat: v,
    session: x
  };
  const A = {
    where: z
  };
  const B = await a6.findOne(A);
  if (B) {
    await B.update({
      chat: v,
      enabled: y.xqhRE("on", w),
      session: x
    });
  } else {
    await a6.create({
      chat: v,
      enabled: y.qHsKY("on", w),
      session: x
    });
  }
  a5[y.ZhFyn(a7, v, x)] = y.HGarc("on", w);
};
const a8 = {
  type: a0.STRING,
  allowNull: false
};
const a9 = {
  type: a0.BOOLEAN,
  allowNull: false
};
const aa = {
  type: a0.STRING,
  allowNull: false
};
const ab = {
  type: a0.STRING,
  allowNull: false,
  defaultValue: "0"
};
const ac = {
  action: a8,
  enabled: a9,
  filter: aa,
  session: ab
};
const ad = a4.DATABASE.define("groupmention", ac);
ad.sync().then(async () => {
  const q = {
    nGraH: function (v, w) {
      return v(w);
    },
    JURQH: function (v, w) {
      return v + w;
    },
    VyTnJ: function (v, w) {
      return v + w;
    },
    UGZtt: "return (function() ",
    CvKxH: "{}.constructor(\"return this\")( )",
    mvmfU: function (v, w) {
      return v === w;
    },
    PnRom: "yXUMK",
    ZiUOl: "cjikf",
    bccJg: "session"
  };
  try {
    if (q.mvmfU(q.PnRom, q.ZiUOl)) {
      v = XablCi.nGraH(w, XablCi.JURQH(XablCi.VyTnJ(XablCi.UGZtt, XablCi.CvKxH), ");"))();
    } else {
      const w = a4.DATABASE.getQueryInterface();
      const x = ad.getTableName();
      const y = {
        type: a0.STRING,
        allowNull: false,
        defaultValue: "0"
      };
      if (!(await w.describeTable(x)).session) {
        await w.addColumn(x, q.bccJg, y);
      }
    }
  } catch (z) {}
}).catch(() => {});
const ae = async ({
  action: w,
  enabled: x,
  filter: y
}, z = "0") => {
  const A = {
    owDrq: function (C, D) {
      return C !== D;
    },
    DsKof: function (C, D) {
      return C !== D;
    },
    FJRPW: function (C, D) {
      return C || D;
    },
    ZLHDU: "delete",
    ERPWa: function (C, D) {
      return C === D;
    },
    SEWij: function (C, D) {
      return C || D;
    },
    WtjYE: function (C, D) {
      return C !== D;
    },
    uqoUI: "VluYp",
    PkFuJ: "GLmkS"
  };
  const B = A;
  try {
    const C = {
      session: z
    };
    const D = {
      where: C
    };
    let E = await ad.findOne(D);
    if (E) {
      if (B.owDrq(undefined, w)) {
        E.action = w;
      }
      if (B.owDrq(undefined, x)) {
        E.enabled = x;
      }
      if (B.DsKof(undefined, y)) {
        E.filter = y;
      }
      await E.save();
    } else {
      E = await ad.create({
        action: B.FJRPW(w, B.ZLHDU),
        enabled: B.ERPWa(undefined, x) || x,
        filter: B.SEWij(y, ""),
        session: z
      });
    }
    return E;
  } catch (F) {
    if (B.WtjYE(B.uqoUI, B.PkFuJ)) {
      throw F;
    } else {
      const H = w.apply(x, arguments);
      y = null;
      return H;
    }
  }
};
exports.setGroupMention = ae;
const af = async (x = "0") => {
  const y = {
    tjryV: function (A, B) {
      return A === B;
    },
    ahhCj: "vSaxn",
    sImDs: "delete"
  };
  const z = y;
  try {
    if (z.tjryV(z.ahhCj, z.ahhCj)) {
      const A = {
        session: x
      };
      const B = {
        where: A
      };
      const C = {
        action: z.sImDs,
        enabled: false,
        filter: ""
      };
      return (await ad.findOne(B)) || C;
    } else if (x) {
      const F = B.apply(C, arguments);
      D = null;
      return F;
    }
  } catch (E) {
    throw E;
  }
};
exports.getGroupMention = af;
const ag = () => process.env.XMESSAGE === "on";
if (ag()) {
  const ai = {
    type: a0.TEXT,
    allowNull: false
  };
  const aj = {
    type: a0.DATE
  };
  const ak = {
    m: ai,
    date: aj
  };
  const al = {
    where: {}
  };
  const am = new a1({
    dialect: "sqlite",
    storage: a3.join(__dirname, "../../x2messages.db"),
    logging: false
  }).define("x2message", ak);
  const an = async p => am.create({
    m: JSON.stringify(p),
    date: new Date()
  });
  const ao = async () => (await am.findAll(al)).map(p => JSON.parse(p.m));
  const ap = async () => {
    const x = {
      PtItE: function (D, E) {
        return D - E;
      }
    };
    const y = x;
    const z = new Date(y.PtItE(Date.now(), 172800000));
    const A = {
      [a2.lt]: z
    };
    const B = {
      date: A
    };
    const C = {
      where: B
    };
    await am.destroy(C);
  };
  exports.setXMessage = an;
  exports.getXMessage = ao;
  exports.delXMessage = ap;
  am.sync().then(ap);
}
