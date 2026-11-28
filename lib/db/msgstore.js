const {
  DataTypes: bt,
  Sequelize: bu,
  Op: bv
} = require("sequelize");
const bw = require("path");
const {
  loadBaileys: bx
} = require("../baileys");
const by = 604800000;
const bz = 1000;
let bA;
let bB;
let bC;
bx().then(B => {
  bA = B.proto;
  bB = B.normalizeMessageContent;
  bC = B.getContentType;
});
const bD = {
  type: bt.STRING,
  allowNull: false
};
const bE = {
  type: bt.STRING,
  allowNull: false
};
const bF = {
  type: bt.STRING,
  allowNull: false
};
const bG = {
  type: bt.BOOLEAN,
  defaultValue: false
};
const bH = {
  type: bt.BIGINT,
  allowNull: false
};
const bI = {
  type: bt.TEXT,
  allowNull: false
};
const bJ = {
  type: bt.BLOB,
  allowNull: false
};
const bK = {
  type: bt.TEXT
};
const bL = {
  type: bt.BOOLEAN,
  defaultValue: false
};
const bM = {
  session: bD,
  mid: bE,
  chat: bF,
  fromMe: bG,
  ts: bH,
  key: bI,
  raw: bJ,
  edits: bK,
  deleted: bL
};
const bN = {
  unique: true,
  fields: ["session", "mid"]
};
const bP = {
  timestamps: false,
  indexes: [bN, {
    fields: ["ts"]
  }]
};
const bQ = new bu({
  dialect: "sqlite",
  storage: bw.join(__dirname, "../../msgstore.db"),
  logging: false
});
const bR = bQ.define("message", bM, bP);
let bS;
const bT = new Promise(B => bS = B);
const bU = new Map();
const bV = (B, C) => B + ":" + C;
let bW = null;
let bX = Promise.resolve();
const bY = () => {
  const B = {
    VZJqN: "(((.+)+)+)+$",
    rfZmw: function (D, E) {
      return D === E;
    },
    iAIDC: "LYdrU",
    LlEeE: "njnjt",
    ntltD: "[MSGSTORE] Error saving messages:",
    ZUAZr: function (D, E) {
      return D !== E;
    },
    pdRft: "xZrWJ",
    OVgGm: "nHqFT",
    oqnIj: function (D, E, F) {
      return D(E, F);
    },
    tbThu: function (D, E) {
      return D === E;
    },
    nVFgG: function (D, E) {
      return D(E);
    }
  };
  B.nVFgG(clearTimeout, bW);
  bW = null;
  const C = [...bU.values()];
  bX = bX.then(async () => {
    const D = {
      uvong: B.VZJqN
    };
    const E = D;
    if (B.rfZmw(B.iAIDC, B.LlEeE)) {
      const G = E.apply(F, arguments);
      G = null;
      return G;
    } else {
      await bT;
      if (C.length) {
        try {
          const G = {
            ignoreDuplicates: true
          };
          await bR.bulkCreate(C, G);
        } catch (H) {
          console.error(B.ntltD, H.message);
        } finally {
          if (B.ZUAZr(B.pdRft, B.OVgGm)) {
            for (const I of C) {
              const J = B.oqnIj(bV, I.session, I.mid);
              if (B.tbThu(bU.get(J), I)) {
                bU.delete(J);
              }
            }
          } else {
            return D.toString().search(FRWaEI.uvong).toString().constructor(E).search(FRWaEI.uvong);
          }
        }
      }
    }
  });
  return bX;
};
const bZ = async () => {
  const F = {
    tJDWe: "[MSGSTORE] Error queueing message:",
    vGWnK: "[MSGSTORE] Error pruning messages:",
    uGqKi: function (H, I) {
      return H === I;
    },
    Egvel: "lGZSH",
    cahUT: "WhTcO",
    HLgUD: function (H, I) {
      return H / I;
    },
    AobPB: function (H, I) {
      return H - I;
    },
    sWuuc: function (H, I) {
      return H !== I;
    },
    IDxWj: "uaLHc",
    YwvaB: "UDNsU"
  };
  const G = F;
  try {
    if (G.uGqKi(G.Egvel, G.cahUT)) {
      D.error(G.tJDWe, E.message);
    } else {
      const I = Math.floor(G.HLgUD(G.AobPB(Date.now(), by), 1000));
      const J = {
        [bv.lt]: I
      };
      const K = {
        ts: J
      };
      const L = {
        where: K
      };
      await bR.destroy(L);
    }
  } catch (P) {
    if (G.sWuuc(G.IDxWj, G.YwvaB)) {
      console.error(G.vGWnK, P.message);
    } else {
      D.error(G.vGWnK, E.message);
    }
  }
};
const c0 = B => Number(String(B));
const c1 = ["viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension"];
const c2 = B => {
  const C = {
    Yluxx: function (F, G) {
      return F(G);
    }
  };
  const D = C.Yluxx(bB, B);
  const E = D?.[C.Yluxx(bC, D)];
  return (!!E?.viewOnce || !!c1.some(F => B[F] || B.ephemeralMessage?.message?.[F])) && !E?.text && (!E?.mediaKey || !E.directPath && !E.url);
};
const c3 = B => {
  const C = bA.WebMessageInfo.decode(B.raw);
  const D = JSON.parse(B.edits || "[]").map(E => bA.Message.decode(Buffer.from(E, "base64")));
  return {
    key: JSON.parse(B.key),
    versions: [C.message, ...D],
    deleted: B.deleted
  };
};
const c4 = async (B, C) => {
  await bT;
  return bU.get(bV(B, C)) || (await bR.findOne({
    where: {
      session: B,
      mid: C
    }
  }));
};
exports.initMessageStore = async () => {
  const B = {
    WmVPK: function (C) {
      return C();
    },
    nyjwU: "PRAGMA journal_mode = WAL",
    LjeJu: "PRAGMA synchronous = NORMAL",
    LxmiP: "PRAGMA busy_timeout = 10000",
    emtnO: function (C) {
      return C();
    },
    dDPSw: function (C) {
      return C();
    },
    UsfsP: function (C, D, E) {
      return C(D, E);
    }
  };
  await B.WmVPK(bx);
  await bQ.query(B.nyjwU);
  await bQ.query(B.LjeJu);
  await bQ.query(B.LxmiP);
  await bR.sync();
  B.emtnO(bS);
  await B.dDPSw(bZ);
  B.UsfsP(setInterval, bZ, 86400000).unref();
};
exports.storeMessage = (B, C) => {
  const D = {
    tgsso: function (E, F) {
      return E(F);
    },
    NCPum: function (E, F) {
      return E < F;
    },
    TTYMO: function (E, F) {
      return E * F;
    },
    DAixr: function (E, F) {
      return E - F;
    },
    aClFd: function (E, F) {
      return E(F);
    },
    RDzpA: function (E, F, G) {
      return E(F, G);
    },
    LTDAp: function (E, F, G) {
      return E(F, G);
    },
    XATAd: function (E, F) {
      return E === F;
    },
    pbFwj: "RORFw",
    vSCYf: "qUMCm",
    SJqCg: "[MSGSTORE] Error queueing message:"
  };
  try {
    if (!C.key?.id || !C.key.remoteJid || !C.message) {
      return;
    }
    const E = D.tgsso(c0, C.messageTimestamp);
    if (!Number.isFinite(E) || D.NCPum(D.TTYMO(1000, E), D.DAixr(Date.now(), by))) {
      return;
    }
    if (D.aClFd(c2, C.message)) {
      return;
    }
    const F = D.RDzpA(bV, B, C.key.id);
    if (bU.has(F)) {
      return;
    }
    bU.set(F, {
      session: B,
      mid: C.key.id,
      chat: C.key.remoteJid,
      fromMe: !!C.key.fromMe,
      ts: E,
      key: JSON.stringify(C.key),
      raw: Buffer.from(bA.WebMessageInfo.encode(C).finish())
    });
    bW ||= D.LTDAp(setTimeout, bY, bz);
  } catch (G) {
    if (D.XATAd(D.pbFwj, D.vSCYf)) {
      const I = H ? function () {
        if (I) {
          const a0 = W.apply(X, arguments);
          Y = null;
          return a0;
        }
      } : function () {};
      P = false;
      return I;
    } else {
      console.error(D.SJqCg, G.message);
    }
  }
};
exports.getStoredMessage = async (B, C) => {
  const D = {
    fdBVM: function (I, J, K) {
      return I(J, K);
    },
    EJKBU: function (I, J) {
      return I(J);
    },
    oGCTU: function (I, J) {
      return I - J;
    }
  };
  const E = await D.fdBVM(c4, B, C);
  if (!E) {
    return null;
  }
  const {
    key: F,
    versions: G,
    deleted: H
  } = D.EJKBU(c3, E);
  return {
    key: F,
    message: D.EJKBU(bB, G[D.oGCTU(G.length, 1)]),
    deleted: H
  };
};
exports.recordEdit = async (E, F, G) => {
  const H = {
    ihvEi: function (V) {
      return V();
    },
    eJOVn: function (V, W) {
      return V(W);
    },
    uFGNz: "base64"
  };
  await H.ihvEi(bY);
  const I = {
    session: E,
    mid: F
  };
  const J = {
    where: I
  };
  const K = await bR.findOne(J);
  if (!K) {
    return null;
  }
  const {
    key: L,
    versions: P
  } = H.eJOVn(c3, K);
  const Q = JSON.parse(K.edits || "[]");
  Q.push(Buffer.from(bA.Message.encode(G.message).finish()).toString(H.uFGNz));
  await K.update({
    edits: JSON.stringify(Q)
  });
  const R = P.map(V => ({
    key: L,
    message: bB(V)
  }));
  const U = {
    content: G,
    history: R,
    editCount: R.length
  };
  return U;
};
exports.markDeleted = async (E, F) => {
  const G = {
    TGnJD: function (K) {
      return K();
    }
  };
  const H = {
    deleted: true
  };
  const I = {
    session: E,
    mid: F
  };
  const J = {
    where: I
  };
  await G.TGnJD(bY);
  await bR.update(H, J);
};
