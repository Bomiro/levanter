const {
  DataTypes: I
} = require("sequelize");
const J = require("../../config");
const K = J.DATABASE.define("Plugin", {
  name: {
    type: I.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  url: {
    type: I.TEXT,
    allowNull: false
  },
  session: {
    type: I.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
exports.setPlugin = async function (o, p, q) {
  const r = {
    name: o,
    session: q
  };
  const u = {
    where: r
  };
  const v = await K.findOne(u);
  const w = {
    name: o,
    url: p,
    session: q
  };
  const x = {
    name: o,
    url: p,
    session: q
  };
  if (v) {
    return await v.update(w);
  } else {
    return await K.create(x);
  }
};
exports.delPlugin = async function (o, p) {
  const q = {
    rWJNy: function (r, t) {
      return r(t);
    },
    TILeo: function (r, t) {
      return r + t;
    },
    wFwpE: function (r, t) {
      return r + t;
    },
    DVAej: "return (function() ",
    hahxf: "{}.constructor(\"return this\")( )",
    UiJLj: function (r, t) {
      return r === t;
    },
    vdjUO: "goxTm",
    RQelk: "FGglQ"
  };
  if (o) {
    if (q.UiJLj(q.vdjUO, q.RQelk)) {
      let t;
      try {
        t = ctEpNI.rWJNy(o, ctEpNI.TILeo(ctEpNI.wFwpE(ctEpNI.DVAej, ctEpNI.hahxf), ");"))();
      } catch (u) {
        t = q;
      }
      return t;
    } else {
      const t = {
        name: o,
        session: p
      };
      const u = {
        where: t
      };
      const v = await K.findOne(u);
      return !!v && (await v.destroy(), true);
    }
  }
  {
    const w = {
      session: p
    };
    const x = {
      where: w
    };
    const y = await K.findAll(x);
    for (const z of y) {
      await z.destroy();
    }
  }
};
exports.getPlugin = async function (o, p) {
  if (p) {
    const w = {
      name: p,
      session: o
    };
    const x = {
      where: w
    };
    const y = await K.findOne(x);
    return !!y && y.dataValues;
  }
  const q = {
    session: o
  };
  const r = {
    where: q
  };
  const u = await K.findAll(r);
  let v = [];
  u.map(z => {
    const A = {
      name: z.dataValues.name,
      url: z.dataValues.url
    };
    v.push(A);
  });
  return v;
};
