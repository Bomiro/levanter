const {
  DataTypes: Z
} = require("sequelize");
const a0 = require("../../config");
const a1 = a0.DATABASE.define("antivv", {
  session: {
    type: Z.STRING,
    allowNull: false,
    unique: true
  },
  mode: {
    type: Z.STRING,
    allowNull: false,
    defaultValue: "off"
  },
  dest: {
    type: Z.STRING
  },
  scope: {
    type: Z.STRING
  },
  only: {
    type: Z.TEXT,
    allowNull: false,
    defaultValue: ""
  },
  ignore: {
    type: Z.TEXT,
    allowNull: false,
    defaultValue: ""
  }
});
const a2 = new Map();
const a3 = k => (k || "").split(",").map(m => m.trim()).filter(Boolean);
const a4 = k => ({
  mode: k.mode,
  dest: k.dest || null,
  scope: k.scope || null,
  only: a3(k.only),
  ignore: a3(k.ignore)
});
const a5 = async (p = "0") => {
  const q = {
    MadPG: function (x, y) {
      return x(y);
    },
    mdrvj: "off"
  };
  if (a2.has(p)) {
    return a2.get(p);
  }
  const r = {
    session: p
  };
  const u = {
    where: r
  };
  const v = await a1.findOne(u);
  const w = q.MadPG(a4, v ? v.dataValues : {
    mode: q.mdrvj
  });
  a2.set(p, w);
  return w;
};
const a6 = async (q, r = "0") => {
  const u = {
    FVRrD: function (B, C) {
      return B(C);
    }
  };
  const v = {
    ...q
  };
  const w = v;
  w.only &&= w.only.join(",");
  w.ignore &&= w.ignore.join(",");
  const x = {
    session: r
  };
  const y = {
    where: x
  };
  const [z] = await a1.findOrCreate(y);
  await z.update(w);
  const A = u.FVRrD(a4, z.dataValues);
  a2.set(r, A);
  return A;
};
exports.getAntiVv = a5;
exports.setAntiVv = a6;
