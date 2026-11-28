const {
  DataTypes: a4
} = require("sequelize");
const a5 = require("../../config");
const a6 = require("fs-extra");
const {
  join: a7
} = require("path");
const a8 = a5.DATABASE.define("men", {
  enabled: {
    type: a4.BOOLEAN
  },
  text: {
    type: a4.TEXT
  },
  session: {
    type: a4.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const a9 = {};
const aa = async q => {
  const v = {
    FGZvQ: function (A, B) {
      return A in B;
    }
  };
  const w = v;
  if (w.FGZvQ(q, a9)) {
    return a9[q];
  }
  const x = {
    session: q
  };
  const y = {
    where: x
  };
  const z = await a8.findOne(y);
  if (z) {
    a9[q] = z.dataValues;
    return z.dataValues;
  } else {
    a9[q] = false;
    return false;
  }
};
exports.getMention = aa;
exports.mentionMessage = async k => (await aa(k))?.text;
exports.enableMention = async (p, q, v) => {
  const w = {
    FdDPJ: function (B, C, D) {
      return B(C, D);
    },
    nDDnr: "../../media/mention",
    GciSP: function (B, C) {
      return B == C;
    },
    xNOaT: "string",
    yPhUg: function (B, C) {
      return B(C);
    },
    akUtL: function (B, C) {
      return B || C;
    }
  };
  const x = w.FdDPJ(a7, __dirname, w.nDDnr);
  if (a6.existsSync(x)) {
    a6.emptyDirSync(x);
  }
  delete a9[q];
  if (w.GciSP(w.xNOaT, typeof p)) {
    const B = await w.yPhUg(aa, q);
    v = p;
    p = B?.enabled ?? true;
  }
  const y = {
    session: q
  };
  const z = {
    where: y
  };
  const A = await a8.findOne(z);
  if (A) {
    return await A.update({
      session: q,
      enabled: p,
      text: v || A.dataValues.text
    });
  } else {
    return await a8.create({
      enabled: p,
      text: w.akUtL(v, "Hi"),
      session: q
    });
  }
};
const ab = {
  type: a4.STRING,
  allowNull: false,
  unique: "compositeIndex"
};
const ac = {
  type: a4.STRING,
  allowNull: false,
  defaultValue: "0",
  unique: "compositeIndex"
};
const ad = {
  uid: ab,
  session: ac
};
const ae = a5.DATABASE.define("personalMessage", ad);
const af = async (k, m) => !!(await ae.findOne({
  where: {
    uid: k,
    session: m
  }
}));
const ag = async (q, v) => {
  const w = {
    uid: q,
    session: v
  };
  const x = {
    where: w
  };
  const y = {
    uid: q,
    session: v
  };
  if (!(await ae.findOne(x))) {
    await ae.create(y);
  }
};
exports.getPmMessage = af;
exports.setPmMessage = ag;
