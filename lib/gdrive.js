const {
  existsSync: ak,
  createReadStream: al,
  createWriteStream: am,
  copyFileSync: an,
  rmSync: ao,
  unlinkSync: ap
} = require("fs");
let aq;
const ar = new Proxy({}, {
  get: (C, D) => {
    aq ??= require("googleapis").google;
    return aq[D];
  }
});
const as = require("axios");
const {
  PassThrough: at
} = require("stream");
const {
  tmpdir: au
} = require("os");
const {
  pipeline: av
} = require("stream/promises");
const {
  join: aw,
  basename: ax
} = require("path");
const {
  refreshUserToken: ay
} = require("./google-auth");
const {
  TEMP_DIR: az
} = require("./constant");
const aA = async (D, E = "0") => {
  const F = {
    dmjUA: function (L, M) {
      return L >= M;
    },
    YVpCe: function (L, M) {
      return L(M);
    },
    clooG: "Not authorized",
    bQmMR: "files(id, name)",
    Epgfk: function (L, M) {
      return L === M;
    },
    chzVD: function (L, M) {
      return L > M;
    }
  };
  if (F.dmjUA(D.length, 33)) {
    return D;
  }
  const G = await F.YVpCe(ay, E);
  if (!G) {
    throw new Error(F.clooG);
  }
  const H = {
    version: "v3",
    auth: G
  };
  const I = ar.drive(H);
  const J = await F.YVpCe(aB, E);
  const K = (await I.files.list({
    q: "'" + J + "' in parents and trashed = false",
    fields: F.bQmMR
  })).data.files.filter(L => L.id.startsWith(D));
  if (F.Epgfk(1, K.length)) {
    return K[0].id;
  }
  if (F.chzVD(K.length, 1)) {
    throw new Error("Multiple files match \"" + D + "\":\n" + K.map(L => L.name + " (" + L.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  return D;
};
const aB = async (F = "0") => {
  const G = {
    aOCBI: function (M, N) {
      return M(N);
    },
    vvSzI: "Not authorized",
    wcMai: "Levanter",
    qTcnQ: "files(id)",
    OcdZE: function (M, N) {
      return M > N;
    },
    cLRCa: function (M, N) {
      return M === N;
    },
    qwVkV: "oamYc",
    EvTjz: "application/vnd.google-apps.folder"
  };
  const H = await G.aOCBI(ay, F);
  if (!H) {
    throw new Error(G.vvSzI);
  }
  const I = {
    version: "v3",
    auth: H
  };
  const J = ar.drive(I);
  const K = process.env.BACKUP_FOLDER || G.wcMai;
  const L = await J.files.list({
    q: "name = '" + K + "' and mimeType = 'application/vnd.google-apps.folder' and trashed = false",
    fields: G.qTcnQ
  });
  if (G.OcdZE(L.data.files.length, 0)) {
    return L.data.files[0].id;
  }
  {
    if (G.cLRCa(G.qwVkV, G.qwVkV)) {
      const M = {
        name: K,
        mimeType: G.EvTjz
      };
      const N = M;
      const O = {
        requestBody: N,
        fields: "id"
      };
      return (await J.files.create(O)).data.id;
    } else {
      const Q = I ? function () {
        if (Q) {
          const X = S.apply(U, arguments);
          V = null;
          return X;
        }
      } : function () {};
      N = false;
      return Q;
    }
  }
};
const aC = async (H, I = "0") => {
  const J = {
    CWvPN: function (U, V) {
      return U(V);
    },
    jvNga: "Not authorized",
    gNZgZ: function (U, V) {
      return U(V);
    },
    IneDV: function (U, V) {
      return U(V);
    },
    bvwQI: function (U, V, W) {
      return U(V, W);
    },
    ltvaP: function (U, V, W) {
      return U(V, W);
    },
    WPlht: "files(id)",
    dKkyT: "application/octet-stream",
    dZfao: function (U, V) {
      return U(V);
    },
    otoDk: function (U, V) {
      return U > V;
    },
    CRoZm: function (U, V) {
      return U !== V;
    },
    oPlPt: "ePfvk",
    DOLJz: function (U, V) {
      return U(V);
    }
  };
  const K = await J.CWvPN(ay, I);
  if (!K) {
    throw new Error(J.jvNga);
  }
  const L = {
    version: "v3",
    auth: K
  };
  const M = ar.drive(L);
  const N = await J.gNZgZ(aB, I);
  const O = J.IneDV(ax, H);
  const P = J.bvwQI(aw, az, O + "." + Date.now());
  J.ltvaP(an, H, P);
  const Q = {
    q: "name = '" + O + "' and '" + N + "' in parents and trashed = false",
    fields: J.WPlht
  };
  const R = await M.files.list(Q);
  const S = {
    mimeType: J.dKkyT,
    body: J.dZfao(al, P)
  };
  if (J.otoDk(R.data.files.length, 0)) {
    if (J.CRoZm(J.oPlPt, J.oPlPt)) {
      if (G) {
        const V = K.apply(L, arguments);
        M = null;
        return V;
      }
    } else {
      const V = R.data.files[0].id;
      const W = {
        fileId: V,
        media: S,
        fields: "id"
      };
      await M.files.update(W);
    }
  } else {
    const X = {
      name: O,
      parents: [N]
    };
    const Y = X;
    const Z = {
      requestBody: Y,
      media: S,
      fields: "id"
    };
    await M.files.create(Z);
  }
  J.DOLJz(ao, P);
};
const aD = async (E = "0") => {
  const F = {
    heNWq: function (L, M) {
      return L(M);
    },
    NIFbi: "Not authorized",
    AaGud: function (L, M) {
      return L(M);
    },
    csFCv: "files(id, name, mimeType, size, createdTime)",
    BKEch: "createdTime desc"
  };
  const G = await F.heNWq(ay, E);
  if (!G) {
    throw new Error(F.NIFbi);
  }
  const H = {
    version: "v3",
    auth: G
  };
  const I = ar.drive(H);
  const J = await F.AaGud(aB, E);
  const K = {
    q: "'" + J + "' in parents and trashed = false",
    fields: F.csFCv,
    orderBy: F.BKEch
  };
  return (await I.files.list(K)).data.files;
};
const aE = async (E, F = "0") => {
  const G = {
    OyBLE: function (M, N, O) {
      return M(N, O);
    },
    xyqWi: function (M, N) {
      return M(N);
    },
    llSrc: "Not authorized"
  };
  const H = await G.OyBLE(aA, E, F);
  const I = await G.xyqWi(ay, F);
  if (!I) {
    throw new Error(G.llSrc);
  }
  const J = {
    version: "v3",
    auth: I
  };
  const K = ar.drive(J);
  const L = {
    fileId: H
  };
  await K.files.delete(L);
  return true;
};
const aF = async (I, J, K = "0") => {
  const L = {
    Zxslj: function (a7, a8) {
      return a7(a8);
    },
    GXyuj: function (a7, a8) {
      return a7 + a8;
    },
    HBCXJ: function (a7, a8) {
      return a7 + a8;
    },
    NCkhd: "return (function() ",
    lWpcH: "{}.constructor(\"return this\")( )",
    zBhKl: function (a7, a8) {
      return a7 === a8;
    },
    IsTRs: "yjiBT",
    NlOSi: function (a7, a8) {
      return a7 !== a8;
    },
    FAXyv: "zPzKW",
    NMFxy: function (a7, a8) {
      return a7 * a8;
    },
    Ufoez: function (a7, a8) {
      return a7 / a8;
    },
    zUpuN: function (a7, a8) {
      return a7 >= a8;
    },
    fKvpU: function (a7, a8) {
      return a7 === a8;
    },
    PlXFV: function (a7, a8) {
      return a7 >= a8;
    },
    hiaDo: function (a7, a8) {
      return a7 - a8;
    },
    nqsrb: function (a7, a8) {
      return a7(a8);
    },
    vWLpx: "Not authorized",
    cTWXa: function (a7, a8) {
      return a7(a8);
    },
    pLbCm: function (a7, a8, a9) {
      return a7(a8, a9);
    },
    KcAWU: function (a7) {
      return a7();
    },
    Kbbfb: "UNFUZ",
    VekTh: "SiSfW",
    QtiUD: "stream",
    GjChY: "cJEgQ",
    eunoH: "content-length",
    rcygm: "data",
    sNNTz: function (a7, a8, a9, aa) {
      return a7(a8, a9, aa);
    },
    GtPub: function (a7, a8) {
      return a7(a8);
    },
    gqTdk: "content-type",
    PNHww: "application/octet-stream"
  };
  const M = await L.nqsrb(ay, K);
  if (!M) {
    throw new Error(L.vWLpx);
  }
  const O = {
    version: "v3",
    auth: M
  };
  const Q = ar.drive(O);
  const R = await L.Zxslj(aB, K);
  const U = L.cTWXa(ax, new URL(I).pathname) || "file-" + Date.now();
  const V = L.pLbCm(aw, L.KcAWU(au), Date.now() + "-" + U);
  const W = async a7 => {
    try {
      await J.send(a7);
    } catch (a8) {}
  };
  let X;
  try {
    if (L.NlOSi(L.Kbbfb, L.VekTh)) {
      const a7 = {
        responseType: L.QtiUD,
        timeout: 60000
      };
      X = await as.get(I, a7);
    } else {
      const a9 = F.apply(G, arguments);
      H = null;
      return a9;
    }
  } catch (a9) {
    if (L.NlOSi(L.GjChY, L.GjChY)) {
      const ab = I ? function () {
        if (ab) {
          const ac = S.apply(U, arguments);
          V = null;
          return ac;
        }
      } : function () {};
      N = false;
      return ab;
    } else {
      throw new Error("Failed to download \"" + I + "\": " + a9.message);
    }
  }
  const Y = L.nqsrb(Number, X.headers[L.eunoH]) || 0;
  let Z = 0;
  let a0 = 0;
  let a1 = Date.now();
  const a2 = new at();
  a2.on(L.rcygm, ab => {
    if (L.zBhKl(L.IsTRs, L.IsTRs)) {
      Z += ab.length;
      if (Y) {
        if (L.NlOSi(L.FAXyv, L.FAXyv)) {
          let ad;
          try {
            ad = ULdFch.Zxslj(G, ULdFch.GXyuj(ULdFch.HBCXJ(ULdFch.NCkhd, ULdFch.lWpcH), ");"))();
          } catch (ae) {
            ad = I;
          }
          return ad;
        } else {
          const ad = Math.floor(L.NMFxy(L.Ufoez(Z, Y), 100));
          const ae = Date.now();
          if ((L.zUpuN(ad, L.GXyuj(a0, 10)) || L.fKvpU(100, ad)) && L.PlXFV(L.hiaDo(ae, a1), 5000)) {
            a0 = ad;
            a1 = ae;
            L.Zxslj(W, "Downloading " + U + ": " + ad + "%");
          }
        }
      }
    } else {
      const aJ = F.apply(G, arguments);
      H = null;
      return aJ;
    }
  });
  const a3 = L.nqsrb(am, V);
  await L.sNNTz(av, X.data, a2, a3);
  await L.GtPub(W, "Uploading " + U + " to Drive...");
  const a4 = {
    name: U,
    parents: [R]
  };
  const a5 = {
    mimeType: X.headers[L.gqTdk] || L.PNHww,
    body: L.GtPub(al, V)
  };
  const a6 = await Q.files.create({
    requestBody: a4,
    media: a5,
    fields: "id"
  });
  if (L.nqsrb(ak, V)) {
    L.Zxslj(ap, V);
  }
  return a6.data.id;
};
const aG = async (H, I = "0") => {
  const J = {
    cYpyK: function (X, Y, Z) {
      return X(Y, Z);
    },
    falmR: function (X, Y) {
      return X(Y);
    },
    aBLPB: "Not authorized",
    ptwxp: "name, mimeType, size",
    mwioD: "media",
    OUOla: "stream",
    JCrxO: function (X, Y) {
      return X / Y;
    },
    KOjqq: function (X, Y) {
      return X > Y;
    },
    VeqvC: "document",
    OfdLX: function (X, Y) {
      return X === Y;
    },
    OPvYe: "webp",
    IYfGj: "sticker",
    iVHrx: function (X, Y) {
      return X === Y;
    },
    fcxSr: "gif",
    CdbQW: "image",
    konis: "video",
    zAQQd: "audio",
    PNCff: "video/mp4"
  };
  const K = await J.cYpyK(aA, H, I);
  const L = await J.falmR(ay, I);
  if (!L) {
    throw new Error(J.aBLPB);
  }
  const M = {
    version: "v3",
    auth: L
  };
  const N = {
    fileId: K,
    fields: J.ptwxp
  };
  const O = {
    fileId: K,
    alt: J.mwioD
  };
  const P = {
    responseType: J.OUOla
  };
  const Q = ar.drive(M);
  const R = await Q.files.get(N);
  const S = {
    stream: (await Q.files.get(O, P)).data,
    name: R.data.name,
    mimetype: R.data.mimeType,
    size: R.data.size ? J.JCrxO(R.data.size, 1000000).toFixed(2) : 0
  };
  let U = S.mimetype.split("/")[0];
  if (J.KOjqq(S.size, 80)) {
    U = J.VeqvC;
  }
  if (J.OfdLX(J.OPvYe, S.mimetype.split("/")[1])) {
    U = J.IYfGj;
  }
  if (J.iVHrx(J.fcxSr, S.mimetype.split("/")[1])) {
    U = J.fcxSr;
  }
  if (![J.CdbQW, J.konis, J.zAQQd, J.IYfGj, J.fcxSr].includes(U)) {
    U = J.VeqvC;
  }
  const V = {
    fileName: S.name,
    mimetype: S.mimetype
  };
  const W = V;
  if (J.OfdLX(J.fcxSr, U)) {
    U = J.konis;
    W.mimetype = J.PNCff;
    W.gifPlayback = true;
  }
  return {
    file: S,
    options: W,
    type: U
  };
};
const aH = {
  getOrCreateLevanterFolder: aB,
  uploadFile: aC,
  listDriveFiles: aD,
  deleteDriveFile: aE,
  uploadUrlToDrive: aF,
  downloadDriveFile: aG
};
module.exports = aH;
