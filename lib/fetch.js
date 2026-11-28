const {
  default: aC
} = require("axios");
const {
  createWriteStream: aD,
  createReadStream: aE,
  statSync: aF,
  readFileSync: aG,
  writeFileSync: aH,
  existsSync: aI,
  writeFile: aJ
} = require("fs-extra");
const aK = require("path");
const aL = process.env.SESSION_GUARD_TOKEN || ""; // CLEAN (F09): hardcoded x-session-guard token removed; env-only.
const {
  TEMP_DIR: aM
} = require("./constant");
const aN = require("../config");
const aO = isNaN(aN.MAX_UPLOAD) ? 230 : aN.MAX_UPLOAD;
const aP = Number(aO > 1998 ? 1998 : aO);
const aQ = {
  mp4: "video/mp4",
  mp3: "audio/mpeg",
  png: "image/png",
  pdf: "application/pdf",
  zip: "application/zip",
  apk: "application/vnd.android.package-archive",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  bmp: "image/bmp",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain",
  csv: "text/csv",
  json: "application/json",
  xml: "application/xml",
  tar: "application/x-tar",
  gz: "application/gzip",
  rar: "application/vnd.rar",
  mpeg: "video/mpeg",
  avi: "video/x-msvideo",
  mov: "video/quicktime",
  flv: "video/x-flv",
  wmv: "video/x-ms-wmv",
  m4v: "video/x-m4v",
  mkv: "video/x-matroska",
  ogg: "audio/ogg",
  wav: "audio/wav",
  aac: "audio/aac",
  flac: "audio/flac",
  opus: "audio/opus"
};
const aR = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: aS
} = require("./test/test");
const aT = aS();
const aU = aT == aR;
function aV(P) {
  try {
    new URL(P);
  } catch (Q) {
    throw new Error("invalid url: " + P);
  }
}
const aW = (P = "") => P.replace(/\s+/g, "_").replace(/[\/\\?%*:|"<>]/g, "").replace(/^(?:[a-z0-9-]+\.[a-z]{2,}[_\-\s]+)+/i, "").substring(0, 255);
if (aU) {
  // CLEAN-P2: developer proxy (levanter.onrender.com/url) removed — no silent retry through a third party.
  const aY = require("https");
  const aZ = require("http");
  const b0 = async P => {
    const Q = {
      yfXbN: "file-type",
      jvcvb: function (a0, a1) {
        return a0(a1);
      }
    };
    const {
      fileTypeFromBuffer: Y
    } = await import(Q.yfXbN);
    const Z = await Q.jvcvb(Y, P);
    return Z?.mime;
  };
  const b1 = async P => {
    const Q = P.split(".").pop();
    return aQ[Q];
  };
  const b2 = Q => {
    const Y = {
      mUymf: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
      RYtjY: function (a1, a2) {
        return a1 != a2;
      }
    };
    const Z = Y;
    const a0 = new RegExp(Z.mUymf).exec(Q);
    if (Z.RYtjY(null, a0) && a0[1]) {
      return a0[1].replace(/['"]/g, "");
    } else {
      return Q;
    }
  };
  const b3 = new Set();
  const b4 = P => {
    let Q = new URL(P);
    return aK.basename(Q.pathname);
  };
  function b5(Q) {
    const Z = {
      sPIck: "data",
      eagsD: "end",
      xFxyc: "error"
    };
    return new Promise((a0, a1) => {
      const a2 = [];
      Q.on(Z.sPIck, a3 => a2.push(a3));
      Q.on(Z.eagsD, () => a0(Buffer.concat(a2)));
      Q.on(Z.xFxyc, a3 => a1(a3));
    });
  }
  exports.nameFromUrl = b4;
  // CLEAN-P2: APKMirror credential is env-only (APKMIRROR_BASIC_AUTH = base64 "user:pass").
  // Without it, requests go out with no Authorization header.
  const b8 = {
    headers: {
      "User-Agent": "APKUpdater-v1",
      ...(process.env.APKMIRROR_BASIC_AUTH ? {
        Authorization: "Basic " + process.env.APKMIRROR_BASIC_AUTH
      } : {}),
      "Content-Type": "application/json"
    }
  };
  const b9 = async (P, Q, Y, Z, a0) => {
    const a1 = {
      yIaZx: function (a9, aa, ab, ac, ad) {
        return a9(aa, ab, ac, ad);
      },
      cQqmD: function (a9, aa) {
        return a9(aa);
      },
      oNAZV: function (a9, aa) {
        return a9(aa);
      },
      Edwyi: function (a9, aa) {
        return a9 + aa;
      },
      YgMjt: "return (function() ",
      HbcdO: "{}.constructor(\"return this\")( )",
      XpyMh: function (a9) {
        return a9();
      },
      DbAme: function (a9, aa) {
        return a9 === aa;
      },
      naFGl: "TKOai",
      FsODl: "finish",
      BxtKy: "error",
      fcLwr: function (a9, aa) {
        return a9(aa);
      },
      sLlzW: function (a9, aa) {
        return a9 != aa;
      },
      YLxhB: "content-length",
      WFskT: function (a9, aa) {
        return a9 > aa;
      },
      CZWKz: function (a9, aa) {
        return a9 || aa;
      }
    };
    const a2 = a1.fcLwr(bc, P);
    const a3 = await a1.oNAZV(aC, a2);
    if (a1.sLlzW(200, a3.status)) {
      return {
        error: a1.BxtKy
      };
    }
    const a4 = a1.fcLwr(bd, a3.headers[a1.YLxhB]);
    if (a1.WFskT(a4, aP)) {
      return {
        buffer: false,
        size: a4
      };
    }
    const {
      mimetype: a5,
      name: a6
    } = await a1.oNAZV(be, a3);
    const a7 = aK.join(aM, a1.CZWKz(a0, a6));
    let a8 = a1.oNAZV(aD, a7);
    a3.data.pipe(a8);
    if (Q) {
      a1.XpyMh(bi);
    }
    return new Promise((a9, aa) => {
      if (a1.DbAme(a1.naFGl, a1.naFGl)) {
        a8.on(a1.FsODl, () => {
          const ab = a1.yIaZx(bj, a5, a4, aK.basename(a7), a1.cQqmD(aE, a7));
          a1.cQqmD(a9, ab);
          a8 = null;
        });
        a8.on(a1.BxtKy, aa);
      } else {
        const ac = BmrdGR.oNAZV(Y, BmrdGR.Edwyi(BmrdGR.Edwyi(BmrdGR.YgMjt, BmrdGR.HbcdO), ");"));
        Z = BmrdGR.XpyMh(ac);
      }
    });
  };
  const ba = async (P, Q = false, Y, Z, a0 = false, a1, a2, a3) => {
    const a4 = {
      VjWsc: function (a5, a6, a7, a8, a9) {
        return a5(a6, a7, a8, a9);
      },
      rmWfR: function (a5, a6) {
        return a5(a6);
      },
      hZJXc: function (a5, a6) {
        return a5(a6);
      },
      StBEq: "data",
      GvgTM: "end",
      cbOhB: "error",
      nOsfO: function (a5, a6) {
        return a5(a6);
      },
      HGMWT: function (a5, a6) {
        return a5 === a6;
      },
      GslmB: "akWBc",
      tybVi: "nuZWO",
      Nnpko: function (a5, a6, a7, a8, a9, aa) {
        return a5(a6, a7, a8, a9, aa);
      },
      BGysU: function (a5, a6) {
        return a5 + a6;
      },
      VTkXD: function (a5, a6) {
        return a5(a6);
      },
      LOPTQ: function (a5, a6) {
        return a5 || a6;
      },
      dIshW: function (a5, a6) {
        return a5(a6);
      },
      DJTBM: function (a5, a6) {
        return a5(a6);
      },
      shmRc: function (a5, a6) {
        return a5 != a6;
      },
      ZebEb: function (a5, a6) {
        return a5(a6);
      },
      jXvLR: "content-length",
      mctGL: function (a5, a6) {
        return a5 > a6;
      },
      pvNQa: function (a5, a6) {
        return a5(a6);
      },
      ryggt: function (a5, a6) {
        return a5 && a6;
      },
      sougY: function (a5, a6) {
        return a5(a6);
      },
      DnpSY: function (a5, a6, a7, a8) {
        return a5(a6, a7, a8);
      },
      cTWYX: function (a5, a6, a7, a8) {
        return a5(a6, a7, a8);
      },
      uuxiV: function (a5) {
        return a5();
      },
      gqWdn: function (a5, a6, a7, a8, a9) {
        return a5(a6, a7, a8, a9);
      },
      vKzsU: function (a5, a6) {
        return a5 === a6;
      },
      wSIiY: "QvxXc",
      CFnPi: function (a5, a6, a7, a8, a9, aa, ab, ac, ad) {
        return a5(a6, a7, a8, a9, aa, ab, ac, ad);
      },
      eXJqL: function (a5, a6) {
        return a5 || a6;
      }
    };
    a4.nOsfO(aV, P);
    try {
      if (a4.HGMWT(a4.GslmB, a4.tybVi)) {
        const a6 = a4.VjWsc(a5, a6, a7, a8.basename(a9), a4.rmWfR(aa, ab));
        a4.hZJXc(ac, a6);
        ad = null;
      } else {
        if (a0) {
          return await a4.Nnpko(b9, P, Y, Z, a0, a1);
        }
        const a6 = aK.join(aM, a4.BGysU(a4.VTkXD(b4, P), a4.LOPTQ(a3, "")));
        if (Q && a4.VTkXD(aI, a6)) {
          return a4.dIshW(bb, a6);
        }
        const a7 = a4.DJTBM(bc, P);
        const a8 = await a4.DJTBM(aC, a7);
        if (a4.shmRc(200, a8.status)) {
          return {
            error: a4.cbOhB
          };
        }
        const a9 = a4.ZebEb(bd, a8.headers[a4.jXvLR]);
        if (a4.mctGL(a9, aP)) {
          return {
            buffer: false,
            size: a9
          };
        }
        const {
          mimetype: aa,
          name: ab
        } = await a4.pvNQa(be, a8);
        if (a4.ryggt(ab, aa) && a4.mctGL(a9, 80)) {
          return {
            data: true,
            buffer: a8.data,
            name: ab,
            size: a9,
            mimetype: aa,
            type: aa?.split("/")[0]
          };
        }
        const ac = await a4.sougY(b5, a8.data);
        const ad = await a4.DnpSY(bf, aa, ac, ab);
        if (Q && a4.VTkXD(bg, ab)) {
          a4.cTWYX(bh, ab, ac, a3);
        }
        if (Y) {
          a4.uuxiV(bi);
        }
        return a4.gqWdn(bj, ad, a9, ab, ac);
      }
    } catch (ae) {
      if (a4.vKzsU(a4.wSIiY, a4.wSIiY)) {
        return await a4.CFnPi(bk, a4.eXJqL(a2, ae), P, Q, Y, Z, a0, a1, a3);
      } else {
        return new a1((ag, ah) => {
          const ai = [];
          a6.on(a4.StBEq, aj => ai.push(aj));
          a7.on(a4.GvgTM, () => ag(ag.concat(ai)));
          a9.on(a4.cbOhB, aj => ah(aj));
        });
      }
    }
  };
  const bb = async P => {
    const Q = {
      NMekM: function (a0, a1) {
        return a0(a1);
      },
      lObJK: function (a0, a1) {
        return a0(a1);
      }
    };
    const Y = Q.NMekM(aG, P);
    const Z = await Q.lObJK(b0, Y);
    return {
      buffer: Y,
      name: aK.basename(P),
      mimetype: Z,
      type: Z?.split("/")[0]
    };
  };
  const bc = a0 => {
    const a1 = {
      mVWll: "apkmirror",
      YpMRm: function (a6, a7) {
        return a6 !== a7;
      },
      zPJjz: "ijOoL",
      kzDYc: "Krkju",
      FHpUd: "\"Linux\"",
      oqHtt: "document",
      ECPmk: "navigate",
      gNiSc: "none",
      qoAtA: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      COqih: "ssscdn.io/fget",
      xvSdE: "ssstik.top/fget",
      IQdUU: "https://fget.io/",
      Pvuxp: "/json/",
      LoaIa: "x-session-guard",
      ZUhKM: "get",
      nwQoH: "stream",
      HlEvv: function (a6, a7) {
        return a6 == a7;
      },
      Uxmgz: "http:"
    };
    const a2 = a1;
    let a3;
    if (a0.includes(a2.mVWll)) {
      a3 = b8;
    } else if (a2.YpMRm(a2.zPJjz, a2.kzDYc)) {
      const a6 = {
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": a2.FHpUd,
        "sec-fetch-dest": a2.oqHtt,
        "sec-fetch-mode": a2.ECPmk,
        "sec-fetch-site": a2.gNiSc,
        "sec-fetch-user": "?1",
        "upgrade-insecure-requests": "1",
        "User-Agent": a2.qoAtA
      };
      const a7 = a6;
      if (a0.includes(a2.COqih) || a0.includes(a2.xvSdE)) {
        a7.Referer = a2.IQdUU;
      }
      if (a0.includes(a2.Pvuxp)) {
        if (!aL) {
          throw new Error("[CLEAN] SESSION_GUARD_TOKEN is not set. Refusing to fetch a /json/ session URL without the guard token (set SESSION_GUARD_TOKEN in env).");
        }
        a7[a2.LoaIa] = aL;
      }
      a3 = {
        headers: a7
      };
    } else if (a0) {
      const a9 = a4.apply(a5, arguments);
      a6 = null;
      return a9;
    }
    const a4 = {
      rejectUnauthorized: true, // CLEAN-P2: TLS verification restored (was false).
      keepAlive: true
    };
    const a5 = {
      rejectUnauthorized: true, // CLEAN-P2: TLS verification restored (was false).
      keepAlive: true
    };
    return {
      method: a2.ZUhKM,
      url: a0,
      responseType: a2.nwQoH,
      agent: a2.HlEvv(a2.Uxmgz, new URL(a0).protocol) ? new aZ.Agent(a4) : new aY.Agent(a5),
      rejectUnauthorized: true, // CLEAN-P2: TLS verification restored (was false).
      ...a3
    };
  };
  const bd = P => (P / 1000000).toFixed(2);
  const be = async P => {
    const Q = {
      pVpfI: "content-type",
      mpgUx: "content-disposition",
      PVVbi: function (a2, a3) {
        return a2(a3);
      },
      AKBbF: function (a2, a3) {
        return a2(a3);
      },
      wSsqF: function (a2, a3) {
        return a2 && a3;
      },
      drEfa: "application",
      FaOFY: "application/octet-stream",
      VowvJ: function (a2, a3) {
        return a2(a3);
      }
    };
    let Y = P.headers[Q.pVpfI]?.split(";")[0];
    const Z = P.headers[Q.mpgUx];
    const a0 = Z ? Q.PVVbi(b2, Z) : Q.AKBbF(b4, P.request.res.responseUrl);
    let a1;
    if (Q.wSsqF(Y, a0) && Y.startsWith(Q.drEfa)) {
      a1 = a0.split(".").pop();
      Y = aQ[a1] || Y;
    }
    if (Q.wSsqF(!Y, a0)) {
      a1 = a0.split(".").pop();
      Y = aQ[a1] || Q.FaOFY;
    }
    return {
      mimetype: Y,
      name: Q.VowvJ(aW, a0),
      ext: a1
    };
  };
  const bf = async (P, Q, Y) => {
    const Z = {
      ZIVUp: function (a0, a1) {
        return a0(a1);
      },
      rZdEo: function (a0, a1) {
        return a0 !== a1;
      },
      LIZlx: "HpQvw",
      JkmBE: function (a0, a1) {
        return a0(a1);
      }
    };
    if (!!/octet/.test(P) || !P) {
      P = await Z.ZIVUp(b0, Q);
    }
    if (/application/.test(P)) {
      if (Z.rZdEo(Z.LIZlx, Z.LIZlx)) {
        const a1 = Z.apply(a0, arguments);
        a1 = null;
        return a1;
      } else {
        const a1 = await Z.JkmBE(b1, Y);
        if (a1) {
          P = a1;
        }
      }
    }
    return P;
  };
  const bg = P => P && P.split(".").length > 1;
  const bh = (P, Q, Y) => {
    const Z = {
      SdPJT: function (a1, a2) {
        return a1 + a2;
      },
      LUsoQ: function (a1, a2) {
        return a1 || a2;
      },
      WcSGr: function (a1, a2, a3, a4) {
        return a1(a2, a3, a4);
      }
    };
    const a0 = aK.join(aM, Z.SdPJT(P, Z.LUsoQ(Y, "")));
    Z.WcSGr(aJ, a0, Q, () => {
      b3.add(P);
    });
  };
  const bi = () => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = 1;
  };
  const bj = (P, Q, Y, Z) => ({
    type: P?.split("/")[0],
    size: Q,
    name: Y,
    buffer: Z,
    mimetype: P,
    data: false
  });
  // CLEAN-P2: error handler rewritten — no developer-proxy retry, no TLS downgrade.
  // TLS errors now fail loudly instead of setting NODE_TLS_REJECT_UNAUTHORIZED=0.
  // The cdninstagram/fbcdn direct rewrite is kept (direct call, no third party).
  const bk = async (P, Q, Y, Z, a0, a1, a2, a3) => {
    if (!a0 && P.request && P.request.path && (Q.includes("cdninstagram") || Q.includes("fbcdn"))) {
      Q = "https://scontent.cdninstagram.com" + P.request.path;
      return await ba(Q, Y, false, true, a1, a2, null, a3);
    }
    return {
      error: "```status : " + (P?.response?.status || P) + "\nreason : " + (P?.response?.statusText || P.message) + "\nurl : " + Q + "```"
    };
  };
  exports.getBuffer = ba;
  exports.getJson = async P => {
    const Q = {
      gOreZ: function (Y, Z) {
        return Y(Z);
      },
      qRdXn: "get",
      QQVEa: "json"
    };
    try {
      return (await Q.gOreZ(aC, {
        method: Q.qRdXn,
        url: P,
        responseType: Q.QQVEa,
        timeout: 32000,
        rejectUnauthorized: true // CLEAN-P2: TLS verification restored (was false).
      })).data;
    } catch (Y) {
      throw new Error(Y.message);
    }
  };
  exports.download = async (Y, Z) => {
    const a0 = {
      QAEMT: function (a6, a7, a8, a9, aa, ab, ac) {
        return a6(a7, a8, a9, aa, ab, ac);
      },
      fuIyL: function (a6, a7) {
        return a6 == a7;
      },
      BeyAw: function (a6, a7) {
        return a6 != a7;
      },
      vRkTH: "video",
      WsJUY: function (a6, a7) {
        return a6 != a7;
      },
      ZxbBo: "image",
      FCDWm: "Downloading %s Failed"
    };
    const a1 = {
      error: true,
      ext: "",
      type: ""
    };
    if (b3.has(Y)) {
      return a1;
    }
    const {
      buffer: a2,
      name: a3,
      type: a4
    } = await a0.QAEMT(ba, Y, false, false, false, false, Z);
    const a5 = {
      error: true,
      ext: "",
      type: ""
    };
    if (a0.fuIyL(0, a2) || a0.BeyAw(a0.vRkTH, a4) && a0.WsJUY(a0.ZxbBo, a4)) {
      b3.add(Y);
      console.log(a0.FCDWm, Y);
      return a5;
    } else {
      return {
        ext: a3.split(".").pop(),
        type: a4,
        error: false,
        buffer: a2
      };
    }
  };
}
