const W = require("../../config");
const {
  DataTypes: X
} = require("sequelize");
const Y = W.DATABASE.define("mute", {
  chat: {
    type: X.STRING,
    allowNull: false
  },
  context: {
    type: X.TEXT,
    allowNull: false
  },
  session: {
    type: X.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.setMute = async (w, x, y, z, A, B, C) => {
  const D = {
    pVXAv: function (ad, ae) {
      return ad === ae;
    },
    GNqhB: "NThub",
    jWTnm: "NJLcw",
    ToJBj: "null",
    VqDtZ: function (ad, ae) {
      return ad !== ae;
    },
    PAcYz: "SaGMF",
    aAlWD: "YiMKe",
    GDZXK: function (ad, ae) {
      return ad ?? ae;
    },
    mePbS: function (ad, ae) {
      return ad ?? ae;
    }
  };
  const E = D;
  const F = {
    chat: w,
    session: z
  };
  const G = {
    where: F
  };
  const H = await Y.findOne(G);
  if (H) {
    if (E.pVXAv(E.GNqhB, E.jWTnm)) {
      if (p) {
        const ae = w.apply(x, arguments);
        y = null;
        return ae;
      }
    } else {
      const ae = JSON.parse(H.context);
      ae[x].hour = A ?? ae[x].hour;
      ae[x].minute = B ?? ae[x].minute;
      ae[x].enabled = y ?? ae[x].enabled;
      ae[x].msg = C ?? ae[x].msg ?? E.ToJBj;
      await H.update({
        chat: w,
        context: JSON.stringify(ae),
        session: z
      });
      return true;
    }
  }
  {
    if (E.VqDtZ(E.PAcYz, E.aAlWD)) {
      if (!B) {
        return false;
      }
      const af = {
        hour: "",
        minute: "",
        enabled: false,
        msg: ""
      };
      const ag = {
        hour: "",
        minute: "",
        enabled: false,
        msg: ""
      };
      const ah = {
        mute: af,
        unmute: ag
      };
      const ai = ah;
      ai[x].hour = A;
      ai[x].minute = B;
      ai[x].enabled = E.GDZXK(y, false);
      ai[x].msg = E.mePbS(C, E.ToJBj);
      return await Y.create({
        chat: w,
        context: JSON.stringify(ai),
        session: z
      });
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard VqDtZ(PAcYz, aAlWD) is true (!==, different constants)); live if-branch kept.
  }
};
exports.getMute = async (m, o, p) => {
  const q = {
    chat: m,
    session: p
  };
  const u = {
    where: q
  };
  const v = await Y.findOne(u);
  return !!v && JSON.parse(v.context)[o];
};
exports.delMute = async (k, l) => await Y.destroy({
  where: {
    chat: k,
    session: l
  }
});
exports.getAllMute = async k => await Y.findAll({
  where: {
    session: k
  }
});
const Z = {
  type: X.STRING,
  allowNull: false
};
const a0 = {
  type: X.TEXT,
  allowNull: false
};
const a1 = {
  type: X.TEXT,
  allowNull: false
};
const a2 = {
  type: X.STRING,
  allowNull: false,
  defaultValue: "0"
};
const a3 = {
  chat: Z,
  time: a0,
  msg: a1,
  session: a2
};
const a4 = W.DATABASE.define("schedule", a3);
const a5 = m => {
  const o = {
    dDOiG: function (w, z) {
      return w === z;
    },
    hiDAz: "conversation",
    Dtxlq: "Invalid key in message"
  };
  const p = o;
  const q = {
    ...m
  };
  const u = q;
  const v = Object.keys(u)[0];
  if (p.dDOiG(p.hiDAz, v)) {
    u.extendedTextMessage = {
      text: u[v]
    };
    delete u.conversation;
    return u;
  }
  if (!u[v]) {
    throw new Error(p.Dtxlq);
  }
  u[v].contextInfo = {};
  return u;
};
exports.setScheduleMessageRaw = async (k, l, m, p, q) => {
  const u = {
    KzOgb: function (w, z) {
      return w != z;
    },
    BEnDu: "object",
    xBLzS: "Invalid message format",
    eCDKC: function (w, x) {
      return w(x);
    }
  };
  k = k.trim();
  l = l.trim();
  p = p ? p.trim() : "";
  if (!m || u.KzOgb(u.BEnDu, typeof m)) {
    throw new Error(u.xBLzS);
  }
  const v = u.eCDKC(a5, m);
  v.once = p;
  await a4.create({
    chat: k,
    time: l,
    msg: JSON.stringify(v),
    session: q
  });
  return v;
};
exports.setScheduleMessage = async (l, m, o, p, q) => {
  const u = {
    MFoGU: function (w, z) {
      return w === z;
    },
    WAOje: "bkegD",
    TIsox: "kwTyn",
    TgjTa: "Invalid message format"
  };
  const v = u;
  try {
    if (v.MFoGU(v.WAOje, v.TIsox)) {
      m = o;
    } else {
      const x = o.reply_message?.message?.message;
      if (!x) {
        throw new Error(v.TgjTa);
      }
      return await exports.setScheduleMessageRaw(l, m, x, p, q);
    }
  } catch (y) {
    return;
  }
};
const a6 = new RegExp("(\\*/\\d{1,2}|\\d{1,2}-\\d{1,2}|\\d{1,2})", "g");
exports.getScheduleMessage = async (q, u, v) => {
  const w = {
    qAjFv: function (B, C) {
      return B !== C;
    },
    VgtQB: "AmQDU",
    IpoRK: "QvzzX"
  };
  const x = w;
  if (q) {
    if (x.qAjFv(x.VgtQB, x.IpoRK)) {
      const B = {
        chat: q,
        session: u
      };
      const C = {
        where: B
      };
      return (await a4.findAll(C)).map(D => ({
        jid: D.chat,
        time: D.time.match(a6)?.join("-")
      }));
    } else {
      const E = u ? function () {
        if (E) {
          const ad = E.apply(F, arguments);
          G = null;
          return ad;
        }
      } : function () {};
      z = false;
      return E;
    }
  }
  const y = {
    session: u
  };
  const z = {
    where: y
  };
  const A = await a4.findAll(z);
  if (v) {
    return A;
  } else {
    return A.map(E => ({
      jid: E.chat,
      time: E.time.match(a6)?.join("-")
    }));
  }
};
exports.delScheduleMessage = async (p, q, u) => {
  const v = {
    LwIcC: function (B, C) {
      return B === C;
    },
    LVRrk: "all",
    XWeJQ: function (B, C) {
      return B < C;
    }
  };
  const w = v;
  const x = {
    session: u
  };
  const y = {
    where: x
  };
  if (w.LwIcC(w.LVRrk, p)) {
    await a4.destroy(y);
    return true;
  }
  const z = {
    chat: p = p.trim(),
    session: u
  };
  if (q = q ? q.trim() : "") {
    z.time = q;
  }
  const A = {
    where: z
  };
  return !w.XWeJQ(await a4.destroy(A), 1);
};
const a7 = {
  type: X.STRING,
  allowNull: false
};
const a8 = {
  type: X.TEXT,
  allowNull: false
};
const a9 = {
  type: X.TEXT,
  allowNull: false,
  defaultValue: ""
};
const aa = {
  type: X.STRING,
  allowNull: false,
  defaultValue: "0"
};
const ab = {
  time: a7,
  msg: a8,
  jids: a9,
  session: aa
};
const ac = W.DATABASE.define("sstatus", ab);
exports.setScheduleStatusRaw = async (k, l, m, o) => {
  const p = {
    QglUe: function (u, v) {
      return u != v;
    },
    nxSAU: "object",
    izOlN: "Invalid message format",
    cDMzs: function (u, v) {
      return u(v);
    }
  };
  k = k.trim();
  if (!l || p.QglUe(p.nxSAU, typeof l)) {
    throw new Error(p.izOlN);
  }
  const q = p.cDMzs(a5, l);
  await ac.create({
    time: k,
    msg: JSON.stringify(q),
    jids: m,
    session: o
  });
  return q;
};
exports.setScheduleStatus = async (l, m, o, p) => {
  const u = {
    hjjjn: "Invalid message format"
  };
  const v = m.reply_message?.message?.message;
  if (!v) {
    throw new Error(u.hjjjn);
  }
  return await exports.setScheduleStatusRaw(l, v, o, p);
};
exports.getScheduleStatus = async (m, o) => {
  const p = {
    session: m
  };
  const q = {
    where: p
  };
  const u = await ac.findAll(q);
  if (o) {
    return u;
  } else {
    return u.map(v => ({
      time: v.time.match(a6)?.join("-"),
      jids: v.jids
    }));
  }
};
exports.delScheduleStatus = async (q, u) => {
  const v = {
    hauZb: function (C, D) {
      return C === D;
    },
    fdMvv: "all",
    BMFIL: function (C, D) {
      return C < D;
    }
  };
  const w = v;
  const x = {
    session: u
  };
  const y = {
    where: x
  };
  if (w.hauZb(w.fdMvv, q)) {
    await ac.destroy(y);
    return true;
  }
  const z = {
    session: u
  };
  const A = z;
  if (q = q ? q.trim() : "") {
    A.time = q;
  }
  const B = {
    where: A
  };
  return !w.BMFIL(await ac.destroy(B), 1);
};
