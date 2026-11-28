const {
  DataTypes: Z
} = require("sequelize");
const a0 = require("../../config");
const a1 = a0.DATABASE.define("groupstatus", {
  enabled: {
    type: Z.BOOLEAN,
    allowNull: false
  },
  filter: {
    type: Z.STRING,
    allowNull: false
  },
  session: {
    type: Z.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
a1.sync().then(async () => {
  const o = {
    WkoSg: function (q, u) {
      return q === u;
    },
    nXvpz: "YpszA",
    oHLVs: "session"
  };
  const p = o;
  try {
    if (p.WkoSg(p.nXvpz, p.nXvpz)) {
      const q = a0.DATABASE.getQueryInterface();
      const u = a1.getTableName();
      const v = {
        type: Z.STRING,
        allowNull: false,
        defaultValue: "0"
      };
      if (!(await q.describeTable(u)).session) {
        await q.addColumn(u, p.oHLVs, v);
      }
    } else if (q) {
      const x = x.apply(y, arguments);
      z = null;
      return x;
    }
  } catch (x) {}
}).catch(() => {});
const a2 = k => (k || "").split(",").map(m => m.trim()).filter(Boolean);
const a3 = async ({
  enabled: p,
  filter: q
}, u = "0") => {
  const v = {
    PNmBh: function (A, B) {
      return A !== B;
    },
    zEoSn: function (A, B) {
      return A === B;
    },
    mUOnj: function (A, B) {
      return A || B;
    }
  };
  const w = v;
  const x = {
    session: u
  };
  const y = {
    where: x
  };
  let z = await a1.findOne(y);
  if (z) {
    if (w.PNmBh(undefined, p)) {
      z.enabled = p;
    }
    if (w.PNmBh(undefined, q)) {
      z.filter = q;
    }
    await z.save();
  } else {
    z = await a1.create({
      enabled: w.zEoSn(undefined, p) || p,
      filter: w.mUOnj(q, ""),
      session: u
    });
  }
  return z;
};
const a4 = async (p = "0") => {
  const q = {
    rwHur: function (z, A) {
      return z(A);
    }
  };
  const u = {
    session: p
  };
  const v = {
    where: u
  };
  const w = {
    enabled: false,
    filter: ""
  };
  const x = (await a1.findOne(v)) || w;
  const y = x.dataValues || x;
  return {
    ...y,
    jids: q.rwHur(a2, y.filter)
  };
};
const a5 = async (k, m = "0") => {
  const p = {
    yMxcY: function (x, y) {
      return x(y);
    },
    BwEFb: function (x, y) {
      return x(y);
    },
    hoDtj: function (x, y) {
      return x(y);
    },
    DCtgT: function (x, y, z) {
      return x(y, z);
    }
  };
  const q = p.yMxcY(a2, k);
  const u = await p.BwEFb(a4, m);
  const v = p.hoDtj(a2, u.filter);
  const w = Array.from(new Set([...v, ...q]));
  return await p.DCtgT(a3, {
    filter: w.join(",")
  }, m);
};
const a6 = async (k, m = "0") => {
  const o = {
    IpDvj: function (v, w) {
      return v(w);
    },
    gCdJK: function (v, w) {
      return v(w);
    },
    rQWpB: function (v, w) {
      return v(w);
    },
    uPUWB: function (v, w, x) {
      return v(w, x);
    }
  };
  const p = new Set(o.IpDvj(a2, k));
  const q = await o.gCdJK(a4, m);
  const u = o.rQWpB(a2, q.filter).filter(v => !p.has(v));
  return await o.uPUWB(a3, {
    filter: u.join(",")
  }, m);
};
exports.setAntiGstatus = a3;
exports.getAntiGstatus = a4;
exports.addAntiGstatusFilter = a5;
exports.removeAntiGstatusFilter = a6;
