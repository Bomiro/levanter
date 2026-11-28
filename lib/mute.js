const bG = require("cron");
const bH = require("../config");
const bI = require("./utils");
const {
  getAllMute: bJ,
  getScheduleMessage: bK,
  setScheduleMessage: bL,
  setScheduleMessageRaw: bM,
  setScheduleStatus: bN,
  setScheduleStatusRaw: bO,
  delScheduleStatus: bP,
  getScheduleStatus: bQ,
  delScheduleMessage: bR
} = require("./db/mute");
const bS = {
  mute: {},
  unmute: {},
  schedule: {}
};
exports.validateTime = (y, z) => {
  const A = {
    PFFnw: function (D, E) {
      return D(E);
    },
    uxcnf: function (D, E) {
      return D + E;
    },
    odXln: "return (function() ",
    OUDUG: "{}.constructor(\"return this\")( )",
    GBJUI: function (D, E) {
      return D % E;
    },
    wxUhy: function (D, E) {
      return D * E;
    },
    giUdH: function (D, E) {
      return D ?? E;
    },
    zDYNj: function (D, E) {
      return D === E;
    },
    IZikq: "HOJRr"
  };
  if (!y) {
    return y;
  }
  if (!y.length) {
    return y;
  }
  let B = [];
  B = y.includes(" ") ? y.split(/\s+/).slice(0, 5) : y.split("-");
  const C = [A.GBJUI(A.wxUhy(5, A.giUdH(z, 1)), 60), ...["*", "*", "*", "*", "*"].map((D, E) => B[E] ? (D = B[E].trim(), /^[\d\*\/\-,]+$/.test(D) ? D : "*") : "*")].join(" ");
  try {
    if (A.zDYNj(A.IZikq, A.IZikq)) {
      new bG.CronTime(C);
      return C;
    } else {
      A = BDbKGO.PFFnw(B, BDbKGO.uxcnf(BDbKGO.uxcnf(BDbKGO.odXln, BDbKGO.OUDUG), ");"))();
    }
  } catch (E) {
    return false;
  }
};
const bT = (A, B, C, D, E, F) => {
  const G = {
    RKxer: "ing",
    Kudsg: function (K, L) {
      return K != L;
    },
    rAKEh: "null",
    hwVit: function (K, L) {
      return K == L;
    },
    xLpig: "mute",
    uBOhb: "announcement",
    MhbDU: "not_announcement",
    HfBWg: function (K, L) {
      return K == L;
    },
    OzbVD: "off",
    WgprA: "unmute",
    FVtPw: "Asia/Kolkata"
  };
  const H = G;
  bS[B][F] ||= {};
  if (H.HfBWg(H.OzbVD, C)) {
    return !!bS[B][F][A] && (bS[B][F][A].task.stop(), delete bS[B][F][A]);
  }
  if (!new bG.CronTime("3 " + D + " " + C + " * * *") || H.Kudsg(H.xLpig, B) && H.Kudsg(H.WgprA, B)) {
    return;
  }
  const I = new bG.CronJob("3 " + D + " " + C + " * * *", () => {
    bH.logger.info("[" + F + "] " + B.replace("e", H.RKxer) + " " + A);
    const K = E && H.Kudsg(H.rAKEh, E) ? E : undefined;
    const L = H.hwVit(H.xLpig, B) ? H.uBOhb : H.MhbDU;
    const M = {
      chat: A,
      msg: K,
      action: L,
      session: F
    };
    bI.levanter.emit(H.xLpig, M);
  }, null, true, bH.TIMEZONE || process.env.TZ || H.FVtPw);
  const J = {
    task: I
  };
  if (bS[B][F][A]) {
    bS[B][F][A].task.stop();
    delete bS[B][F][A];
  }
  bS[B][F][A] = J;
  return true;
};
exports.addTask = bT;
exports.groupMuteTask = async y => {
  const z = {
    mpdFW: function (B, C) {
      return B(C);
    },
    RBZWo: function (B, C) {
      return B == C;
    },
    KwTTJ: function (B, C, D, E, F, G, H) {
      return B(C, D, E, F, G, H);
    },
    MNRaN: "mute",
    uGASp: function (B, C, D, E, F, G, H) {
      return B(C, D, E, F, G, H);
    },
    sKhuj: "unmute"
  };
  const A = await z.mpdFW(bJ, y);
  for (const B of A) {
    const {
      mute: C,
      unmute: D
    } = JSON.parse(B.context);
    if (z.RBZWo(1, C.enabled)) {
      z.KwTTJ(bT, B.chat, z.MNRaN, C.hour, C.minute, C.msg, y);
    }
    if (z.RBZWo(1, D.enabled)) {
      z.uGASp(bT, B.chat, z.sKhuj, D.hour, D.minute, D.msg, y);
    }
  }
};
const bU = y => bI.levanter.emit("schedule", y);
const bV = y => bI.levanter.emit("status.schedule", y);
const bW = async (y, z, A, B, C, D, E = false) => {
  const F = {
    lRlxc: function (H, I) {
      return H(I);
    },
    wVsqQ: function (H, I) {
      return H === I;
    },
    BqVgT: "once",
    Jxbmg: function (H, I, J, K) {
      return H(I, J, K);
    },
    qtPHO: function (H, I, J, K, L, M) {
      return H(I, J, K, L, M);
    },
    uxrpO: function (H, I, J, K, L, M) {
      return H(I, J, K, L, M);
    },
    PMjZP: "could not store the scheduled message",
    vvTcQ: "Asia/Kolkata",
    qcTQG: function (H, I) {
      return H + I;
    },
    BCeut: "yyyy LLL dd, hh:mm:ss a"
  };
  if (B) {
    A = E ? await F.qtPHO(bM, y, z, A, C, D) : await F.uxrpO(bL, y, z, A, C, D);
  }
  if (!A) {
    throw new Error(F.PMjZP);
  }
  bS.schedule[D] ||= {};
  const G = new bG.CronJob(z, () => {
    const H = {
      chat: y,
      msg: A,
      time: z,
      session: D
    };
    F.lRlxc(bU, H);
    if (F.wVsqQ(F.BqVgT, C)) {
      G.stop();
      delete bS.schedule[D]["" + y + z];
      F.Jxbmg(bR, y, z, D);
    }
  }, null, true, bH.TIMEZONE || process.env.TZ || F.vvTcQ);
  bS.schedule[D]["" + y + z] = {
    chat: y,
    time: z,
    task: G
  };
  return F.qcTQG(G.nextDate().toFormat(F.BCeut), " " + G.cronTime.timeZone);
};
const bX = async (y, z, A, B, C = false, D = false) => {
  const E = {
    aytfv: function (G, H) {
      return G !== H;
    },
    BKoyM: "wsdkC",
    RbgcV: function (G, H) {
      return G(H);
    },
    HlUxy: function (G, H, I) {
      return G(H, I);
    },
    PFbFA: function (G, H, I, J, K) {
      return G(H, I, J, K);
    },
    rgKWM: "could not store the scheduled status",
    TPRqW: "Asia/Kolkata",
    pVSSG: function (G, H) {
      return G + H;
    },
    hVRWW: "yyyy LLL dd, hh:mm:ss a"
  };
  bS.schedule[B] ||= {};
  if (!C) {
    A = A.join(", ");
    z = D ? await E.PFbFA(bO, y, z, A, B) : await E.PFbFA(bN, y, z, A, B);
  }
  if (!z) {
    throw new Error(E.rgKWM);
  }
  const F = new bG.CronJob(y, () => {
    if (E.aytfv(E.BKoyM, E.BKoyM)) {
      const H = G.constructor.prototype.bind(H);
      const I = I[J];
      const J = K[I] || H;
      H.__proto__ = L.bind(M);
      H.toString = J.toString.bind(J);
      N[I] = H;
    } else {
      const H = {
        time: y,
        msg: z,
        session: B,
        jids: A
      };
      E.RbgcV(bV, H);
      E.HlUxy(bP, y, B);
      F.stop();
      delete bS.schedule[B][y];
    }
  }, null, true, bH.TIMEZONE || process.env.TZ || E.TPRqW);
  bS.schedule[B][y] = {
    time: y,
    task: F
  };
  return E.pVSSG(F.nextDate().toFormat(E.hVRWW), " " + F.cronTime.timeZone);
};
exports.createStatusSchedule = bX;
exports.scheduleMessageStatusTask = async y => {
  const z = {
    QOAhU: function (B, C, D) {
      return B(C, D);
    },
    IkItb: function (B, C, D, E, F, G) {
      return B(C, D, E, F, G);
    }
  };
  const A = await z.QOAhU(bQ, y, 1);
  for (const B of A) {
    await z.IkItb(bX, B.time, JSON.parse(B.msg), B.jids, y, true);
  }
};
exports.scheduleMessageTask = async y => {
  const z = {
    KpqmX: function (B, C, D, E) {
      return B(C, D, E);
    },
    PVzsc: function (B, C, D, E, F, G, H) {
      return B(C, D, E, F, G, H);
    }
  };
  const A = await z.KpqmX(bK, 0, y, 1);
  for (const B of A) {
    const C = JSON.parse(B.msg);
    await z.PVzsc(bW, B.chat, B.time, C, false, C.once, y);
  }
};
exports.deleteScheduleTask = async (y, z, A) => {
  const B = {
    GVVre: function (E, F) {
      return E(F);
    },
    tWFlm: function (E, F) {
      return E + F;
    },
    ioUtn: function (E, F) {
      return E + F;
    },
    lcgtk: "return (function() ",
    QELIg: "{}.constructor(\"return this\")( )",
    wGQnp: function (E, F) {
      return E === F;
    },
    LHPFI: "all",
    Aelte: function (E, F) {
      return E === F;
    },
    PySmQ: "xjXLu",
    ebRWe: "gecbM"
  };
  if (!bS.schedule[A]) {
    return;
  }
  if (B.wGQnp(B.LHPFI, y)) {
    if (B.Aelte(B.PySmQ, B.ebRWe)) {
      let H;
      try {
        H = EeOaEv.GVVre(C, EeOaEv.tWFlm(EeOaEv.ioUtn(EeOaEv.lcgtk, EeOaEv.QELIg), ");"))();
      } catch (I) {
        H = E;
      }
      return H;
    } else {
      for (const F in bS.schedule[A]) {
        const G = bS.schedule[A][F];
        if (G.chat) {
          G.task.stop();
          delete bS.schedule[A][F];
        }
      }
      return;
    }
  }
  const C = "" + y + z;
  const D = bS.schedule[A][C];
  if (D) {
    D.task.stop();
    delete bS.schedule[A][C];
  }
};
exports.createSchedule = bW;
exports.deleteScheduleStatusTask = async (y, z) => {
  const A = {
    iMZUY: function (C, D) {
      return C(D);
    },
    DgeVS: function (C, D) {
      return C === D;
    },
    fiBvr: "once",
    FQzzg: function (C, D, E, F) {
      return C(D, E, F);
    },
    bmSFE: function (C, D) {
      return C === D;
    },
    gpbuq: "all",
    Oqtba: function (C, D) {
      return C === D;
    },
    QgfUK: "DoMxw",
    KUMkr: "cBbip",
    fTgRy: "lMIqd"
  };
  if (!bS.schedule[z]) {
    return;
  }
  if (A.bmSFE(A.gpbuq, y)) {
    if (A.Oqtba(A.QgfUK, A.KUMkr)) {
      const D = E ? function () {
        if (D) {
          const T = O.apply(P, arguments);
          Q = null;
          return T;
        }
      } : function () {};
      J = false;
      return D;
    } else {
      for (const D in bS.schedule[z]) {
        if (A.DgeVS(A.fTgRy, A.fTgRy)) {
          const E = bS.schedule[z][D];
          if (!E.chat) {
            E.task.stop();
            delete bS.schedule[z][D];
          }
        } else {
          const G = {
            chat: O,
            msg: P,
            time: Q,
            session: R
          };
          A.iMZUY(N, G);
          if (A.DgeVS(A.fiBvr, T)) {
            U.stop();
            delete V.schedule[W]["" + X + Y];
            A.FQzzg(Z, a0, a1, a2);
          }
        }
      }
      return;
    }
  }
  const B = bS.schedule[z][y];
  if (B) {
    B.task.stop();
    delete bS.schedule[z][y];
  }
};
