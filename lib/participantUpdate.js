const {
  isAdmin: a5,
  jidToNum: a6,
  logger: a7,
  lang: a8
} = require(".");
const a9 = require("./config");
const {
  getMessage: aa,
  getFake: ab,
  getPdm: ac
} = require("./db");
const {
  resetMsgs: ad
} = require("./db/store");
const {
  download: ae,
  getBuffer: af
} = require("./fetch");
const {
  genGreetings: ag
} = require("./greetings");
const {
  isUrl: ah
} = require("./utils");
const ai = require("path");
const aj = require("fs-extra");
const {
  setSubscription: ak
} = require("./db/antilink");
const al = F => F.replace(/\+/g, "");
const am = async (G, H, I, J) => {
  const K = {
    FuRAh: function (N, O) {
      return N !== O;
    },
    avMNd: process.env.SUBS_GROUP || "", // CLEAN (F12): RQTMI group removed; set SUBS_GROUP to your own group or leave empty (no-op).
    zafqp: "true",
    ljHIC: function (N, O, P, Q) {
      return N(O, P, Q);
    }
  };
  if (K.FuRAh(K.avMNd, G) || K.FuRAh(K.zafqp, a9[J].env.SUBS)) {
    return;
  }
  const L = "Hello, your subscription has now started and will expire on " + (await K.ljHIC(ak, H, J, false)) + ". Please remember to renew before then to avoid being removed from the group.";
  const M = {
    text: L
  };
  await I.sendMessage(H, M);
};
exports.participantUpdate = async (F, G, H) => {
  const I = {
    zCtLD: function (K, L) {
      return K === L;
    },
    loCwu: "OsAFs",
    jRUSa: "add",
    vaemk: function (K, L, M, N, O) {
      return K(L, M, N, O);
    },
    zVBIT: "invite",
    ERMPa: "linked_group_join",
    JBlWK: function (K, L, M, N, O) {
      return K(L, M, N, O);
    },
    LWQub: "remove",
    BNsFd: "promote",
    bTUNe: "demote",
    aSOnL: function (K, L, M, N) {
      return K(L, M, N);
    }
  };
  if (I.zCtLD(0, F.participants.length)) {
    return;
  }
  const J = await a9[H].findJid(F.participants[0]);
  try {
    if (I.zCtLD(I.loCwu, I.loCwu)) {
      switch (F.action) {
        case I.jRUSa:
          await I.vaemk(an, F, G, H, J);
          break;
        case I.zVBIT:
        case I.ERMPa:
          I.JBlWK(am, F.id, J, G, H);
          await I.JBlWK(an, F, G, H, J);
          break;
        case I.LWQub:
          await I.vaemk(ao, F, G, H, J);
          break;
        case I.BNsFd:
        case I.bTUNe:
          await I.aSOnL(ap, F, G, H);
      }
    } else {
      H = I;
    }
  } catch (L) {
    a7.error(L);
  }
};
const an = async (G, H, I, J) => {
  const K = {
    gRHmK: function (M, N) {
      return M(N);
    },
    BNCev: function (M, N) {
      return M + N;
    },
    DIMvM: function (M, N) {
      return M + N;
    },
    VACOj: "return (function() ",
    QAbpK: "{}.constructor(\"return this\")( )",
    tSCZE: function (M, N) {
      return M(N);
    },
    RpOIE: function (M, N) {
      return M === N;
    },
    ncwIz: "^()",
    UwsyM: function (M, N, O) {
      return M(N, O);
    },
    iLydi: function (M, N) {
      return M !== N;
    },
    eWWYI: "add",
    FerOn: function (M, N) {
      return M === N;
    },
    WiASJ: function (M, N) {
      return M !== N;
    },
    ofbXX: "RGyrI",
    eqAyN: "tMqvG",
    YgGRC: function (M, N, O) {
      return M(N, O);
    },
    YybsM: function (M, N, O) {
      return M(N, O);
    },
    AtApf: function (M, N) {
      return M === N;
    },
    DNjJU: "GwhYy",
    XcOTK: "dQkOe",
    ysZjs: "participant_remove",
    aMJpc: function (M, N, O, P) {
      return M(N, O, P);
    }
  };
  const L = await K.UwsyM(ab, G.id, I);
  if (K.iLydi(K.eWWYI, G.action) && shift && L?.enabled && K.FerOn(true, L.enabled)) {
    if (K.WiASJ(K.ofbXX, K.eqAyN)) {
      const M = await K.YgGRC(aq, G.id, I);
      if (!M) {
        return;
      }
      const {
        participants: N
      } = M;
      const O = G.participants[0];
      if (K.YybsM(ar, L, J)) {
        if (K.AtApf(K.DNjJU, K.XcOTK)) {
          let Q;
          try {
            Q = bjrpRH.gRHmK(J, bjrpRH.BNCev(bjrpRH.DIMvM(bjrpRH.VACOj, bjrpRH.QAbpK), ");"))();
          } catch (R) {
            Q = L;
          }
          return Q;
        } else {
          if (!(await K.UwsyM(a5, N, H.user.jid))) {
            return;
          }
          const Q = {
            type: K.ysZjs,
            chat: G.id,
            participant: O
          };
          return await H.queue.push(Q);
        }
      }
    } else {
      let V = K.tSCZE(K, L.code);
      let W = true;
      const X = V.match(/![0-9]+/g)?.map(Z => Z.slice(1)).join("|");
      if (X) {
        W = false;
        V = "^(" + X + ")";
      }
      if (!V || K.RpOIE(K.ncwIz, V)) {
        return false;
      }
      const Y = new M(V, "g");
      return N.enabled && K.RpOIE(Y.test(O), W);
    }
  }
  await K.aMJpc(as, G, H, I);
};
const ao = async (G, H, I, J) => {
  const K = {
    iebHh: "(((.+)+)+)+$",
    JGflM: function (V, W, X) {
      return V(W, X);
    },
    dWQsZ: function (V, W) {
      return V === W;
    },
    DvlUi: function (V, W, X, Y) {
      return V(W, X, Y);
    },
    jpezG: "goodbye",
    oSAkX: function (V, W, X, Y, Z) {
      return V(W, X, Y, Z);
    },
    QwlSE: function (V, W, X, Y, Z, a0) {
      return V(W, X, Y, Z, a0);
    },
    xLimi: "goodFolder",
    XSNLu: function (V, W, X, Y, Z, a0) {
      return V(W, X, Y, Z, a0);
    },
    NKTrk: function (V, W) {
      return V !== W;
    },
    svrlg: "wQHZk",
    ENGro: "prepare_message",
    ypJBN: "text",
    SHtTY: function (V, W) {
      return V !== W;
    },
    PwBTu: "IOHvL"
  };
  J = J || G.participants[0];
  K.JGflM(ad, G.id, K.dWQsZ(J, H.user.jid) ? undefined : J);
  const L = await K.DvlUi(aa, G.id, K.jpezG, I);
  if (!L?.enabled) {
    return;
  }
  const M = await K.JGflM(aq, G.id, I);
  if (!M) {
    return;
  }
  const {
    participants: N,
    subject: O,
    desc: P
  } = M;
  let Q = L.message;
  Q = K.oSAkX(at, Q, P, O, N.length);
  const R = await K.QwlSE(au, Q, K.xLimi, L.chat, G.participants[0], H);
  const T = await K.XSNLu(ag, R.buff, R.text, G.participants[0], R.mtype, H);
  try {
    if (K.NKTrk(K.svrlg, K.svrlg)) {
      H.error(I);
    } else {
      const W = {
        type: K.ENGro,
        chat: G.id,
        message: {
          [T.type || K.ypJBN]: T.msg,
          ...T.options
        },
        options: T.options
      };
      await H.queue.push(W);
    }
  } catch (X) {
    if (K.SHtTY(K.PwBTu, K.PwBTu)) {
      return H.toString().search(shcWcv.iebHh).toString().constructor(I).search(shcWcv.iebHh);
    } else {
      a7.error(X);
    }
  }
};
const ap = async (F, G, H) => {
  const I = {
    IqZJu: function (K, L, M) {
      return K(L, M);
    },
    onnuw: "prepare_message",
    NUZOS: function (K, L) {
      return K(L);
    },
    ddXvU: function (K, L) {
      return K === L;
    },
    KCFXM: "demote",
    mRzvQ: function (K, L) {
      return K(L);
    },
    XTLog: "TwNPP"
  };
  if (!(await I.IqZJu(ac, F.id, H))) {
    return;
  }
  const J = await a9[H].fetchGroupMetadata(F.id);
  if (!J.announce || !!(await I.IqZJu(a5, J.participants, G.user.jid))) {
    try {
      await G.queue.push({
        type: I.onnuw,
        chat: F.id,
        message: {
          text: "_@" + I.NUZOS(a6, F.from) + " " + (I.ddXvU(I.KCFXM, F.action) ? a8.extra.demoted : a8.extra.promoted) + " @" + I.mRzvQ(a6, F.participants[0]) + "_",
          contextInfo: {
            mentionedJid: [F.from, F.participants[0]]
          }
        }
      });
    } catch (K) {
      if (I.ddXvU(I.XTLog, I.XTLog)) {
        a7.error(K);
      } else {
        const M = I.apply(J, arguments);
        K = null;
        return M;
      }
    }
  }
};
const aq = async (G, H) => {
  const J = {
    hgnQS: "error fetching group metadata:"
  };
  try {
    let K = await a9[H].fetchGroupMetadata(G);
    K ||= await a9[H].fetchGroupMetadata(G);
    return K;
  } catch (L) {
    a7.error(J.hgnQS, G);
    return null;
  }
};
const ar = (F, G) => {
  const H = {
    NbGVn: function (M, N) {
      return M(N);
    },
    VYVCt: function (M, N) {
      return M === N;
    },
    jiqVc: "^()"
  };
  let I = H.NbGVn(al, F.code);
  let J = true;
  const K = I.match(/![0-9]+/g)?.map(M => M.slice(1)).join("|");
  if (K) {
    J = false;
    I = "^(" + K + ")";
  }
  if (!I || H.VYVCt(H.jiqVc, I)) {
    return false;
  }
  const L = new RegExp(I, "g");
  return F.enabled && H.VYVCt(L.test(G), J);
};
exports.shouldRemoveParticipant = ar;
const as = async (G, H, I) => {
  const J = {
    fKpFP: function (V, W, X, Y) {
      return V(W, X, Y);
    },
    XibLm: "welcome",
    lRSXW: function (V, W, X) {
      return V(W, X);
    },
    Hszja: function (V, W, X, Y, Z) {
      return V(W, X, Y, Z);
    },
    jZIZX: function (V, W, X, Y, Z, a0) {
      return V(W, X, Y, Z, a0);
    },
    bfNGk: "welFolder",
    JMArt: "prepare_message",
    LOgGz: "text"
  };
  const K = await J.fKpFP(aa, G.id, J.XibLm, I);
  if (!K?.enabled) {
    return;
  }
  const L = await J.lRSXW(aq, G.id, I);
  if (!L) {
    return;
  }
  const {
    participants: M,
    subject: N,
    desc: O
  } = L;
  let P = K.message;
  P = J.Hszja(at, P, O, N, M.length);
  const Q = await J.jZIZX(au, P, J.bfNGk, K.chat, G.participants[0], H);
  const R = await J.jZIZX(ag, Q.buff, Q.text, G.participants[0], Q.mtype, H);
  const T = {
    type: J.JMArt,
    chat: G.id,
    message: {
      [R.type || J.LOgGz]: R.msg,
      ...R.options
    },
    options: R.options
  };
  if (shift) {
    await H.queue.push(T);
  }
};
const at = (F, G, H, I) => F.replace("&desc", G?.toString() || "").replace("&name", H).replace("&size", I);
const au = async (G, H, I, J, K) => {
  const L = {
    dKfTu: "../media",
    DOXca: "text",
    ZkGQD: function (T, V) {
      return T(V);
    },
    LxRWZ: "mp4",
    FamAz: "video",
    LOlMF: "image",
    yLVzQ: function (T, V, W) {
      return T(V, W);
    },
    KSHBA: "&pp",
    fERJE: function (T, V) {
      return T(V);
    }
  };
  let M = aj.readdirSync(ai.join(__dirname, L.dKfTu, H)).find(T => T.startsWith(I));
  let N = null;
  let O = L.DOXca;
  let P = /&pp/.test(G);
  const Q = !P && L.ZkGQD(av, G);
  if (Q) {
    G = G.replace(Q, "");
    if (M) {
      N = aj.readFileSync(ai.join(__dirname, "../media/" + H + "/" + M));
      O = M.endsWith(L.LxRWZ) ? L.FamAz : L.LOlMF;
    } else {
      const T = await L.yLVzQ(ae, Q, I);
      if (!T.error) {
        G = G.replace(Q, "");
        aj.writeFileSync(ai.join(__dirname, L.dKfTu, H, I + "." + T.ext), T.buffer);
        O = T.type;
        N = T.buffer;
      }
    }
  }
  if (P) {
    G = G.replace(L.KSHBA, "");
    try {
      const V = await K.profilePictureUrl(J, L.LOlMF);
      const {
        buffer: W
      } = await L.fERJE(af, V);
      if (W) {
        N = W;
        O = L.LOlMF;
      }
    } catch (X) {}
  }
  const R = {
    buff: N,
    mtype: O,
    text: G
  };
  return R;
};
const av = F => {
  const G = {
    xIQUk: function (I, J) {
      return I(J);
    },
    THKLH: "http"
  };
  let H = G.xIQUk(ah, F);
  return !!H && !!H.startsWith(G.THKLH) && H;
};
const aw = async (F, G) => {
  const H = {
    Zyxgg: "image",
    mBpTT: function (I, J) {
      return I(J);
    },
    tkkVO: function (I, J) {
      return I !== J;
    },
    CthVV: "wRPHS"
  };
  try {
    const I = await F.profilePictureUrl(G, H.Zyxgg);
    const {
      buffer: J
    } = await H.mBpTT(af, I);
    return J;
  } catch (K) {
    if (H.tkkVO(H.CthVV, H.CthVV)) {
      H.error(I);
    } else {
      return null;
    }
  }
};
