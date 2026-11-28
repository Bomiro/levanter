const {
  Op: a5
} = require("sequelize");
const a6 = (q = "null") => {
  const v = q.match(/(http|https):\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])?/g);
  return !!v && v[0];
};
const {
  loadBaileys: a7
} = require("./baileys");
const a8 = require("./config");
const {
  getBuffer: a9
} = require("./fetch");
const {
  setKeys: aa,
  getCreds: ab,
  setCreds: ac,
  KeysDB: ad,
  CredsDB: ae
} = require("./db/session");
const af = require("../config");
const {
  lang: ag
} = require(".");
const ah = async (A, B, C) => {
  const D = {
    ePQLK: function (L, M) {
      return L(M);
    },
    dSJoZ: function (L, M) {
      return L + M;
    },
    CtqfA: "return (function() ",
    KDKgr: "{}.constructor(\"return this\")( )",
    KRaIX: function (L, M) {
      return L === M;
    },
    lKplC: "app-state-sync-key",
    OUesq: function (L, M) {
      return L === M;
    },
    txTxM: "DtgYq",
    HWqgd: "RFEGh",
    UCyLW: function (L, M) {
      return L === M;
    },
    doLDr: function (L, M) {
      return L !== M;
    },
    PKrCm: "Eotgy",
    SnHws: "GwQBA",
    rHfKf: "IXZqv",
    Mbukl: "RAwQh",
    SLRBn: "value",
    QxAGg: function (L) {
      return L();
    },
    nwfCV: function (L, M) {
      return L(M);
    },
    XIuIn: "uiscB",
    IVQtc: "hydHA",
    qUXjA: function (L, M, N) {
      return L(M, N);
    },
    pgKIx: function (L, M) {
      return L === M;
    },
    wacmx: "IhzFz",
    tCdgG: "vzCaF",
    QShOQ: "CORRUPT DATA",
    nuCwC: function (L, M, N, O, P) {
      return L(M, N, O, P);
    },
    yMFuZ: function (L, M, N) {
      return L(M, N);
    },
    cqNBW: "yuRly",
    aTfne: "GBYyW",
    oNTro: "Generating Qr...",
    hhiJs: function (L) {
      return L();
    }
  };
  const E = await D.QxAGg(a7);
  const {
    BufferJSON: F,
    initAuthCreds: G,
    WAProto: H
  } = E;
  if (!C) {
    throw new Error("[" + C + "] missing session");
  }
  let I;
  let J = !1;
  const K = await D.nwfCV(ab, C);
  if (!K) {
    B.info(ag.extra.init_session.format(C));
  }
  if (K || a8[C].env.SESSION_ID || !af.VPS) {
    if (!K && a8[C].env.SESSION_ID) {
      // CLEAN (F01): remote session download REMOVED. The original code fetched
      // the live WhatsApp session (creds + keys) from
      // https://api.levanter.site/json/<SESSION_ID>/qwertyuiopop — whoever held
      // the SESSION_ID (a bearer token in a URL path) could download the same
      // credentials. The session must now come from local storage only:
      // credentials already in the database, or fresh local pairing (QR) via
      // the fallback path below. There is no remote session service anymore.
      B.error("[CLEAN] No local session found for [" + C + "]. Set up the session locally (pair on this machine) instead of fetching it from a third-party server.");
      return {
        state: false
      };
    } else if (D.doLDr(D.cqNBW, D.aTfne)) {
      const a0 = {
        state: !1
      };
      if (!K) {
        return a0;
      }
      I = K;
    } else if (C) {
      const aj = C.apply(D, arguments);
      E = null;
      return aj;
    }
  } else {
    B.info(D.oNTro);
    I = D.hhiJs(G);
  }
  return {
    state: {
      creds: I,
      keys: {
        get: async (aj, ak) => {
          const al = {};
          const am = await ad.findAll({
            where: {
              session: C,
              type: {
                [a5.in]: ak.map(an => "" + aj + an)
              }
            }
          });
          for (const an of am) {
            if (D.OUesq(D.txTxM, D.txTxM)) {
              const ao = an.type.replace(aj, "");
              try {
                if (D.KRaIX(D.HWqgd, D.HWqgd)) {
                  let ap = JSON.parse(an.value, F.reviver);
                  if (D.UCyLW(D.lKplC, aj) && ap) {
                    ap = H.Message.AppStateSyncKeyData.fromObject(ap);
                  }
                  al[ao] = ap;
                } else {
                  const ar = E[F][G];
                  const as = "" + H + I;
                  if (ar) {
                    J.push({
                      type: as,
                      session: K,
                      value: L.stringify(ar, M.replacer)
                    });
                  } else {
                    N.push(as);
                  }
                }
              } catch (ar) {
                if (D.doLDr(D.PKrCm, D.SnHws)) {
                  B.error("Error parsing key " + aj + ": " + ar.message);
                } else {
                  const at = E.type.replace(F, "");
                  try {
                    let au = O.parse(P.value, Q.reviver);
                    if (D.KRaIX(D.lKplC, R) && au) {
                      au = E.Message.AppStateSyncKeyData.fromObject(au);
                    }
                    T[at] = au;
                  } catch (av) {
                    W.error("Error parsing key " + X + ": " + av.message);
                  }
                }
              }
            } else if (C) {
              const au = C.apply(D, arguments);
              E = null;
              return au;
            }
          }
          return al;
        },
        set: async aj => {
          const ak = [];
          const al = [];
          for (const ao in aj) {
            for (const ap in aj[ao]) {
              if (D.KRaIX(D.rHfKf, D.Mbukl)) {
                const ar = x.apply(C, arguments);
                z = null;
                return ar;
              } else {
                const ar = aj[ao][ap];
                const as = "" + ao + ap;
                if (ar) {
                  ak.push({
                    type: as,
                    session: C,
                    value: JSON.stringify(ar, F.replacer)
                  });
                } else {
                  al.push(as);
                }
              }
            }
          }
          const am = [];
          const an = {
            updateOnDuplicate: [D.SLRBn]
          };
          if (ak.length) {
            am.push(ad.bulkCreate(ak, an));
          }
          if (al.length) {
            am.push(ad.destroy({
              where: {
                session: C,
                type: {
                  [a5.in]: al
                }
              }
            }));
          }
          await Promise.all(am);
        }
      }
    },
    saveState: () => ac(I, C),
    isNew: J
  };
};
exports.initAuthSys = ah;