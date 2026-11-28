const T = require("../../config");
const {
  DataTypes: U
} = require("sequelize");
const V = T.DATABASE.define("cmdd", {
  cmd: {
    type: U.STRING,
    allowNull: false
  },
  session: {
    type: U.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.getCmdState = async (h, i) => !(await V.findOne({
  where: {
    cmd: h,
    session: i
  }
}));
exports.setCmdState = async (m, n, o) => {
  const p = {
    wroSD: function (z, A) {
      return z != A;
    },
    QOpzb: "off",
    wIVLg: function (z, A) {
      return z != A;
    }
  };
  const q = p;
  const r = {
    cmd: m,
    session: o
  };
  const u = {
    where: r
  };
  const v = await V.findOne(u);
  const w = {
    cmd: m,
    session: o
  };
  if (v || q.wroSD(q.QOpzb, n)) {
    if (q.wIVLg(q.QOpzb, n) && v) {
      v.destroy();
    }
  } else {
    await V.create(w);
  }
};
