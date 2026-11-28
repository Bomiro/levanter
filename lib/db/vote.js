const H = require("../../config");
const {
  DataTypes: I
} = require("sequelize");
const J = H.DATABASE.define("vote", {
  vote: {
    type: I.TEXT,
    allowNull: false
  },
  session: {
    type: I.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.setVotes = async (j, k) => {
  const l = {
    NEYGK: function (m, n) {
      return m(n);
    },
    VcyyU: function (m, n) {
      return m + n;
    },
    VbXLT: function (m, n) {
      return m + n;
    },
    UZOQj: "return (function() ",
    jfvxS: "{}.constructor(\"return this\")( )",
    hBqMN: function (m, n) {
      return m === n;
    },
    REqjP: "ldfLj",
    pvGxy: function (m, n) {
      return m !== n;
    },
    ztmqU: "XJOqB",
    HXBsW: "EWZfE",
    LSMok: "Error setting votes:"
  };
  try {
    if (l.hBqMN(l.REqjP, l.REqjP)) {
      const m = {
        session: k
      };
      const n = {
        where: m
      };
      const p = await J.findOne(n);
      j = JSON.stringify(j);
      if (p) {
        await p.update({
          vote: j,
          session: k
        });
        return p;
      } else {
        return await J.create({
          vote: j,
          session: k
        });
      }
    } else {
      j = k;
    }
  } catch (r) {
    if (l.pvGxy(l.ztmqU, l.HXBsW)) {
      console.error(l.LSMok, r);
      throw r;
    } else {
      let v;
      try {
        v = DeJmll.NEYGK(l, DeJmll.VcyyU(DeJmll.VbXLT(DeJmll.UZOQj, DeJmll.jfvxS), ");"))();
      } catch (w) {
        v = n;
      }
      return v;
    }
  }
};
exports.getVotes = async k => {
  const l = {
    tznKh: "(((.+)+)+)+$",
    FIedv: function (n, o) {
      return n === o;
    },
    Eucfu: "tmsWi",
    OVxmY: "TUUwC",
    ApVlI: "Error getting votes:"
  };
  const m = l;
  try {
    if (m.FIedv(m.Eucfu, m.OVxmY)) {
      return j.toString().search(BTwEpu.tznKh).toString().constructor(k).search(BTwEpu.tznKh);
    } else {
      const o = {
        session: k
      };
      const p = {
        where: o
      };
      const q = await J.findOne(p);
      if (q) {
        return JSON.parse(q.vote);
      } else {
        return {};
      }
    }
  } catch (r) {
    console.error(m.ApVlI, r);
    throw r;
  }
};
