const aW = require("crypto");
const aX = require("net");
const aY = require("../config");
const aZ = require("./config");
const {
  NodeCache: b0
} = require("@cacheable/node-cache");
const {
  loadBaileys: b1
} = require("./baileys");
let b2;
let b3;
const b5 = {
  stdTTL: 600,
  useClones: !1,
  checkperiod: 120,
  maxKeys: 5000
};
const b6 = ["image", "video", "audio", "document"];
const b7 = ["text", ...b6];
const b8 = {
  conversation: "text",
  extendedTextMessage: "text",
  imageMessage: "image",
  videoMessage: "video",
  audioMessage: "audio",
  documentMessage: "document"
};
const b9 = new b0(b5);
const ba = j => String(j).includes("@") ? String(j) : j + "@s.whatsapp.net";
const bb = /^[\w.+-]+(@[\w.-]+)?$/;
const bc = j => {
  const z = {
    BmZSN: function (F, Q) {
      return F(Q);
    },
    GtbnK: function (F, Q) {
      return F === Q;
    },
    wgmnM: "localhost",
    RArEF: ".localhost",
    ACzDz: "0|3|4|2|1",
    EppQP: "0.0.0.0",
    bufhq: function (F, Q) {
      return F === Q;
    },
    JwBzO: function (F, Q) {
      return F === Q;
    },
    FdfNp: "::1"
  };
  const D = z.BmZSN(String, j).toLowerCase().replace(/^\[|\]$/g, "");
  if (!D || z.GtbnK(z.wgmnM, D) || D.endsWith(z.RArEF)) {
    return !0;
  }
  if (aX.isIP(D)) {
    const F = z.ACzDz.split("|");
    let Q = 0;
    while (true) {
      switch (F[Q++]) {
        case "0":
          if (z.GtbnK(z.EppQP, D) || z.bufhq("::", D) || z.JwBzO(z.FdfNp, D)) {
            return !0;
          }
          continue;
        case "1":
          if (/^(fc|fd|fe80)/.test(D)) {
            return !0;
          }
          continue;
        case "2":
          if (/^172\.(1[6-9]|2\d|3[01])\./.test(D)) {
            return !0;
          }
          continue;
        case "3":
          if (/^127\./.test(D) || /^10\./.test(D) || /^192\.168\./.test(D)) {
            return !0;
          }
          continue;
        case "4":
          if (/^169\.254\./.test(D)) {
            return !0;
          }
          continue;
      }
      break;
    }
  }
  return !1;
};
const bd = j => {
  const z = {
    EyPyL: function (F, Q, V) {
      return F(Q, V);
    },
    Fosgd: function (F, Q) {
      return F(Q);
    },
    LgokD: function (F, Q) {
      return F !== Q;
    },
    TlHrN: "oAAII",
    DfQpP: "knJlz",
    DWqBi: function (F, Q) {
      return F(Q);
    },
    bJoqY: function (F, Q) {
      return F === Q;
    },
    SGrcV: "nvzCa",
    gkxGI: "EQQkG",
    vgNdU: "http:",
    mDOQL: function (F, Q) {
      return F === Q;
    },
    eahHT: "https:"
  };
  let D;
  try {
    if (z.LgokD(z.TlHrN, z.DfQpP)) {
      D = new URL(z.DWqBi(String, j));
    } else {
      z.EyPyL(F, Q, V.session);
    }
  } catch (Q) {
    if (z.bJoqY(z.SGrcV, z.gkxGI)) {
      Q = new V(z.Fosgd(W, X));
    } else {
      return !1;
    }
  }
  return (z.bJoqY(z.vgNdU, D.protocol) || z.mDOQL(z.eahHT, D.protocol)) && !z.Fosgd(bc, D.hostname);
};
const be = ({
  type: F,
  text: Q,
  url: V,
  fileName: W,
  mimetype: X,
  ptt: Y
} = {}) => {
  const Z = {
    CilbT: function (a0, a1) {
      return a0 === a1;
    },
    WQcMW: "text",
    AZGWr: "text is required for type text",
    ZRpuM: function (a0, a1) {
      return a0(a1);
    },
    JDibK: "invalid or unsafe url"
  };
  if (Z.CilbT(Z.WQcMW, F)) {
    if (!Q) {
      throw new Error(Z.AZGWr);
    }
    const a0 = {
      text: Q
    };
    const a1 = {
      message: a0,
      options: {}
    };
    return a1;
  }
  if (b6.includes(F)) {
    if (!V) {
      throw new Error("url is required for type " + F);
    }
    if (!Z.ZRpuM(bd, V)) {
      throw new Error(Z.JDibK);
    }
    const a2 = {};
    const a3 = {
      url: V
    };
    if (Q) {
      a2.caption = Q;
    }
    if (W) {
      a2.fileName = W;
    }
    if (X) {
      a2.mimetype = X;
    }
    if (Y) {
      a2.ptt = true;
    }
    return {
      message: {
        [F]: a3,
        ...a2
      },
      options: a2
    };
  }
  throw new Error("unsupported type: " + F);
};
const bf = j => j == null ? 0 : typeof j == "number" ? j : typeof j.toNumber == "function" ? j.toNumber() : Number(j) || 0;
const bg = (j, z, D = "") => {
  const F = {
    PioDE: function (X, Y) {
      return X(Y);
    }
  };
  if (!j || j.fromMe || j.isBot) {
    return null;
  }
  const Q = b8[j.type];
  if (!Q) {
    return null;
  }
  const V = j.key && j.key.id;
  const W = {
    session: F.PioDE(String, z),
    id: V,
    from: j.key && j.key.remoteJid,
    sender: j.participant,
    pushName: j.pushName,
    isGroup: !!j.isGroup,
    timestamp: F.PioDE(bf, j.messageTimestamp),
    type: Q,
    text: j.text || "",
    media: undefined,
    quoted: j.quoted ? {
      id: j.quoted.key && j.quoted.key.id,
      sender: j.quoted.participant,
      text: j.quoted.text || ""
    } : null
  };
  if (b6.includes(Q)) {
    const X = j.message && j.message[j.type];
    W.media = {
      mimetype: X && X.mimetype,
      fileName: X && X.fileName,
      url: D + "/api/media/" + W.session + "/" + V
    };
  }
  return W;
};
const bh = z => {
  const D = {
    pYmIt: "x-api-key",
    uKrIB: function (X, Y) {
      return X != Y;
    },
    PymBj: "string",
    udJmo: function (X, Y) {
      return X === Y;
    }
  };
  const F = D;
  const Q = z.headers[F.pYmIt];
  if (!aY.API_KEY || F.uKrIB(F.PymBj, typeof Q)) {
    return !1;
  }
  const V = Buffer.from(Q);
  const W = Buffer.from(aY.API_KEY);
  return F.udJmo(V.length, W.length) && aW.timingSafeEqual(V, W);
};
let bi = null;
async function bj() {
  const V = {
    UjBhH: function (a0, a1) {
      return a0(a1);
    },
    wBUiM: "./index",
    KlGnV: function (a0, a1) {
      return a0 === a1;
    },
    kvdDc: "XCTAy",
    KkyGX: "xesIp",
    lXaqF: function (a0, a1) {
      return a0 !== a1;
    },
    kMTnT: "khJGP",
    yfajW: function (a0, a1) {
      return a0(a1);
    },
    iZwtK: function (a0, a1, a2, a3) {
      return a0(a1, a2, a3);
    },
    OvUKc: "download failed",
    FbVhQ: function (a0, a1) {
      return a0 !== a1;
    },
    YxuZq: "iVhrg",
    ZBFuf: "TvOcb",
    eexIA: "body too large",
    UDmTV: "snVIX",
    iiQRY: function (a0, a1) {
      return a0(a1);
    },
    jqjmF: function (a0, a1) {
      return a0 === a1;
    },
    pbCwV: "LfuLj",
    RNrbV: "sJSMB",
    JKtjG: function (a0, a1) {
      return a0(a1);
    },
    yqbTf: function (a0, a1) {
      return a0 === a1;
    },
    kozkU: "vsMgt",
    OhogV: function (a0, a1) {
      return a0(a1);
    },
    phvYL: function (a0, a1) {
      return a0 + a1;
    },
    pKUui: "return (function() ",
    ZEkev: "{}.constructor(\"return this\")( )",
    VdFcD: "SUngU",
    rtdFZ: function (a0, a1) {
      return a0 !== a1;
    },
    RUkwa: "qanTq",
    gpbmA: function (a0) {
      return a0();
    },
    zyMbM: "log",
    Zotwf: "warn",
    ZPFov: "info",
    urebv: "error",
    ASXfd: "exception",
    uWCQq: "table",
    bAkNE: "trace",
    sGvGq: function (a0, a1) {
      return a0 < a1;
    },
    YkNEk: function (a0, a1, a2) {
      return a0(a1, a2);
    },
    oxRQM: function (a0) {
      return a0();
    },
    JuDcv: function (a0, a1, a2) {
      return a0(a1, a2);
    },
    hSgSR: "axios",
    IBIYK: function (a0, a1) {
      return a0(a1);
    },
    jVdLP: "https://api.ipify.org",
    sITMM: function (a0, a1) {
      return a0(a1);
    }
  };
  const W = function () {
    const a0 = {
      byGUZ: function (a1, a2) {
        return V.yfajW(a1, a2);
      },
      qINec: V.wBUiM,
      JvpWV: function (a1, a2, a3, a4) {
        return V.iZwtK(a1, a2, a3, a4);
      },
      JBCzu: V.OvUKc
    };
    if (V.FbVhQ(V.YxuZq, V.ZBFuf)) {
      let a1 = true;
      return function (a2, a3) {
        const a4 = {
          WFpqu: function (a5, a6) {
            return V.UjBhH(a5, a6);
          },
          oNFez: V.wBUiM,
          Rmomj: function (a5, a6) {
            return V.KlGnV(a5, a6);
          },
          XAkxf: V.kvdDc,
          FWqpP: V.KkyGX
        };
        if (V.lXaqF(V.kMTnT, V.kMTnT)) {
          a0.byGUZ(X, a0.qINec).logger.debug("api webhook post failed: " + W.message);
        } else {
          const a6 = a1 ? function () {
            if (a3) {
              if (a4.Rmomj(a4.XAkxf, a4.FWqpP)) {
                try {
                  a4.WFpqu(Q, a4.oNFez).logger.debug("api webhook post failed: " + V.message);
                } catch (a8) {}
              } else {
                const a8 = a3.apply(a2, arguments);
                a3 = null;
                return a8;
              }
            }
          } : function () {};
          a1 = false;
          return a6;
        }
      };
    } else {
      a0.JvpWV(X, W, 500, {
        error: a0.JBCzu
      });
    }
  }();
  const X = V.YkNEk(W, this, function () {
    const a0 = {
      bZLbj: V.eexIA,
      mvcHU: function (a1, a2) {
        return V.UjBhH(a1, a2);
      }
    };
    if (V.FbVhQ(V.UDmTV, V.UDmTV)) {
      V = !0;
      const a2 = new W(a0.bZLbj);
      a2.statusCode = 413;
      if (X.resume) {
        Y.resume();
      }
      return a0.mvcHU(Z, a2);
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard FbVhQ(UDmTV, UDmTV) is false (!==, same constant); enclosing callback is never invoked (factory returns uninvoked closures)); live if-branch kept.
  });
  V.oxRQM(X);
  const Y = function () {
    const a0 = {
      ifyLq: function (a2, a3) {
        return V.iiQRY(a2, a3);
      },
      fDLfF: function (a2, a3) {
        return V.jqjmF(a2, a3);
      },
      yOZmd: V.pbCwV,
      jgcoG: V.RNrbV
    };
    let a1 = true;
    return function (a2, a3) {
      if (a0.fDLfF(a0.yOZmd, a0.jgcoG)) {
        const a5 = W[X] || {};
        return {
          id: Y,
          name: a5.env && a5.env.SESSION_NAME || Z,
          connected: a0.ifyLq(a0, a5),
          number: a0.ifyLq(a1, a5)
        };
      } else {
        const a5 = a1 ? function () {
          if (a3) {
            const a6 = a3.apply(a2, arguments);
            a3 = null;
            return a6;
          }
        } : function () {};
        a1 = false;
        return a5;
      }
    };
  }();
  const Z = V.JuDcv(Y, this, function () {
    const a0 = {
      ZfmPq: function (a1, a2) {
        return V.JKtjG(a1, a2);
      },
      qdGcP: function (a1, a2) {
        return V.yqbTf(a1, a2);
      },
      gfasG: V.kozkU,
      WJaLP: function (a1, a2) {
        return V.OhogV(a1, a2);
      },
      EIWTy: function (a1, a2) {
        return V.phvYL(a1, a2);
      },
      dfRti: function (a1, a2) {
        return V.phvYL(a1, a2);
      },
      UstAX: V.pKUui,
      BetBI: V.ZEkev,
      kifrr: function (a1, a2) {
        return V.FbVhQ(a1, a2);
      },
      FBGZB: V.VdFcD
    };
    if (V.rtdFZ(V.RUkwa, V.RUkwa)) {
      const a2 = V.JKtjG(V, W);
      const a3 = X.sessions;
      if (Y.isArray(a3) && a3.includes(a2)) {
        return Z[a2];
      }
    } else {
      const a2 = function () {
        const a6 = {
          oacZt: function (a8, a9) {
            return a0.ZfmPq(a8, a9);
          }
        };
        let a7;
        try {
          if (a0.qdGcP(a0.gfasG, a0.gfasG)) {
            a7 = a0.WJaLP(Function, a0.EIWTy(a0.dfRti(a0.UstAX, a0.BetBI), ");"))();
          } else {
            a6.oacZt(X, W);
          }
        } catch (a9) {
          if (a0.kifrr(a0.FBGZB, a0.FBGZB)) {
            const ac = ae => ac(ae).replace(/\/+$/, "");
            const ad = a1.env.PORT || 3000;
            if (a2.API_PUBLIC_URL) {
              return a6.oacZt(ac, a3.API_PUBLIC_URL);
            } else if (a4.env.RENDER_EXTERNAL_URL) {
              return a6.oacZt(ac, a5.env.RENDER_EXTERNAL_URL);
            } else if (a6.HEROKU_APP_NAME) {
              return "https://" + a7.HEROKU_APP_NAME + ".herokuapp.com";
            } else if (a8) {
              return "http://" + a9 + ":" + ad;
            } else {
              return "http://localhost:" + ad;
            }
          } else {
            a7 = window;
          }
        }
        return a7;
      };
      const a3 = V.gpbmA(a2);
      const a4 = a3.console = a3.console || {};
      const a5 = [V.zyMbM, V.Zotwf, V.ZPFov, V.urebv, V.ASXfd, V.uWCQq, V.bAkNE];
      for (let a6 = 0; V.sGvGq(a6, a5.length); a6++) {
        const a7 = Y.constructor.prototype.bind(Y);
        const a8 = a5[a6];
        const a9 = a4[a8] || a7;
        a7.__proto__ = Y.bind(Y);
        a7.toString = a9.toString.bind(a9);
        a4[a8] = a7;
      }
    }
  });
  V.gpbmA(Z);
  try {
    b3 ||= V.yfajW(require, V.hSgSR).default || V.IBIYK(require, V.hSgSR);
    const {
      data: a1
    } = await b3.get(V.jVdLP, {
      timeout: 5000
    });
    if (a1) {
      bi = V.sITMM(String, a1).trim();
    }
  } catch (a2) {}
}
const bk = () => {
  const j = {
    Oioiz: function (F, Q) {
      return F(Q);
    },
    lkPPN: function (F, Q) {
      return F(Q);
    }
  };
  const z = F => String(F).replace(/\/+$/, "");
  const D = process.env.PORT || 3000;
  if (aY.API_PUBLIC_URL) {
    return j.Oioiz(z, aY.API_PUBLIC_URL);
  } else if (process.env.RENDER_EXTERNAL_URL) {
    return j.lkPPN(z, process.env.RENDER_EXTERNAL_URL);
  } else if (aY.HEROKU_APP_NAME) {
    return "https://" + aY.HEROKU_APP_NAME + ".herokuapp.com";
  } else if (bi) {
    return "http://" + bi + ":" + D;
  } else {
    return "http://localhost:" + D;
  }
};
const bl = aY.API_ENABLED && !aY.API_PUBLIC_URL && !process.env.RENDER_EXTERNAL_URL && !aY.HEROKU_APP_NAME;
const bm = bl ? bj() : Promise.resolve();
let bn = null;
const bo = () => bn ||= bk();
const bp = (D, F, Q) => {
  const W = {
    qzXFw: "application/json"
  };
  const X = {
    "Content-Type": W.qzXFw
  };
  D.writeHead(F, X);
  D.end(JSON.stringify(Q));
};
const bq = 1048576;
const br = j => new Promise((z, D) => {
  const F = {
    NwarU: function (X, Y) {
      return X(Y);
    },
    Wccfz: function (X, Y) {
      return X + Y;
    },
    sVKWS: "return (function() ",
    zDBNZ: "{}.constructor(\"return this\")( )",
    qdRLe: function (X, Y) {
      return X === Y;
    },
    hVPgL: "lDUmQ",
    wluCN: "IYQgP",
    FgHjV: function (X, Y) {
      return X > Y;
    },
    VHEOE: "body too large",
    pwmeV: function (X, Y) {
      return X(Y);
    },
    McISz: function (X, Y) {
      return X(Y);
    },
    UUuij: "./index",
    oYbFx: function (X, Y) {
      return X(Y);
    },
    WpwOn: function (X, Y) {
      return X !== Y;
    },
    wCdiL: "zYBMi",
    auZYJ: "jbmLP",
    ZvufF: "utf8",
    fvoUC: function (X, Y) {
      return X(Y);
    },
    LIvZj: function (X, Y) {
      return X !== Y;
    },
    ycSPz: "YjeqG",
    gkEGt: function (X, Y) {
      return X(Y);
    },
    aaTED: function (X, Y, Z) {
      return X(Y, Z);
    },
    zAbKK: "incoming.message",
    fpuPc: function (X, Y) {
      return X !== Y;
    },
    rbcvB: "TXrwW",
    gTCsT: function (X, Y) {
      return X(Y);
    },
    NllPJ: "data",
    bxgGk: "end",
    MZcyZ: "error"
  };
  const Q = [];
  let V = 0;
  let W = !1;
  j.on(F.NllPJ, X => {
    const Y = {
      dBEAD: function (Z, a0) {
        return F.NwarU(Z, a0);
      },
      zZsmY: function (Z, a0) {
        return F.Wccfz(Z, a0);
      },
      yfUnH: function (Z, a0) {
        return F.Wccfz(Z, a0);
      },
      CUZln: F.sVKWS,
      btTqY: F.zDBNZ
    };
    if (F.qdRLe(F.hVPgL, F.wluCN)) {
      let a0;
      try {
        a0 = zSZqAH.dBEAD(Q, zSZqAH.zZsmY(zSZqAH.yfUnH(zSZqAH.CUZln, zSZqAH.btTqY), ");"))();
      } catch (a1) {
        a0 = W;
      }
      return a0;
    } else {
      if (W) {
        return;
      }
      const a0 = Buffer.isBuffer(X) ? X : Buffer.from(F.NwarU(String, X));
      V += a0.length;
      if (F.FgHjV(V, bq)) {
        W = !0;
        const a1 = new Error(F.VHEOE);
        a1.statusCode = 413;
        if (j.resume) {
          j.resume();
        }
        return F.pwmeV(D, a1);
      }
      Q.push(a0);
    }
  });
  j.on(F.bxgGk, () => {
    if (F.WpwOn(F.wCdiL, F.auZYJ)) {
      if (W) {
        return;
      }
      W = !0;
      const X = Buffer.concat(Q).toString(F.ZvufF);
      try {
        F.fvoUC(z, X ? JSON.parse(X) : {});
      } catch (Y) {
        if (F.LIvZj(F.ycSPz, F.ycSPz)) {
          const a0 = X && Y.sock && Z.sock.user;
          const a1 = a0 && (a0.jid || a0.id);
          if (a1) {
            if (!a0) {
              a1 = F.McISz(a2, F.UUuij).jidToNum;
            }
            return F.oYbFx(a3, a1).split(":")[0] || null;
          } else {
            return null;
          }
        } else {
          F.gkEGt(D, Y);
        }
      }
    } else {
      const a1 = Y.constructor.prototype.bind(Z);
      const a2 = a0[a1];
      const a3 = a2[a2] || a1;
      a1.__proto__ = a3.bind(a4);
      a1.toString = a3.toString.bind(a3);
      a5[a2] = a1;
    }
  });
  j.on(F.MZcyZ, X => {
    const Y = {
      SsfiG: function (Z, a0, a1) {
        return F.aaTED(Z, a0, a1);
      },
      FOJVE: F.zAbKK
    };
    if (F.fpuPc(F.rbcvB, F.rbcvB)) {
      const a0 = {
        CUUod: function (a1, a2, a3) {
          return Y.SsfiG(a1, a2, a3);
        }
      };
      D.on(Y.FOJVE, a1 => {
        a0.CUUod(Q, a1, a1.session);
      });
    } else if (!W) {
      W = true;
      F.gTCsT(D, X);
    }
  });
});
const bs = j => {
  const z = {
    fVVJM: function (Q, V) {
      return Q(V);
    }
  };
  const D = z.fVVJM(String, j);
  const F = aZ.sessions;
  if (Array.isArray(F) && F.includes(D)) {
    return aZ[D];
  }
};
const bt = j => !!j && !!j.sock;
async function bu(Q, V) {
  const W = {
    PluDl: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    YlZfP: "internal error",
    EEzqD: function (a9, aa) {
      return a9(aa);
    },
    zIaiX: function (a9, aa) {
      return a9(aa);
    },
    LQTvr: function (a9, aa) {
      return a9 !== aa;
    },
    oNqsY: "hfcAH",
    hzFJL: "rkrwD",
    VIlfl: function (a9, aa) {
      return a9(aa);
    },
    MqQXi: function (a9, aa) {
      return a9 === aa;
    },
    jyUFu: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    EDZws: "body too large (max 1MB)",
    iIrEP: "invalid json",
    NOdPJ: function (a9, aa) {
      return a9 != aa;
    },
    wxBRf: "object",
    PmcIQ: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    iqPol: "body must be a json object",
    BXXtS: function (a9, aa) {
      return a9 === aa;
    },
    bRilK: function (a9, aa) {
      return a9 || aa;
    },
    KhQGQ: "to and type are required",
    fgNjo: function (a9, aa) {
      return a9(aa);
    },
    mZqGL: "invalid to",
    kTiCN: "bot is starting, try again shortly",
    NzpMq: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    CiTiH: "session not connected",
    fYvhi: function (a9, aa) {
      return a9(aa);
    },
    MyROm: function (a9, aa) {
      return a9 === aa;
    },
    CXPdT: "kbGkZ",
    svxfy: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    JCXZW: function (a9, aa) {
      return a9(aa);
    },
    eepUQ: function (a9, aa) {
      return a9(aa);
    },
    sNhNX: function (a9, aa) {
      return a9 !== aa;
    },
    YPdab: "vowhn",
    mjsdk: "PQKVZ",
    lIuqB: "prepare_message",
    iGttm: function (a9, aa) {
      return a9 !== aa;
    },
    pfbcY: "zYQvl",
    jifOD: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    jHQDz: "send failed"
  };
  let X;
  try {
    if (W.LQTvr(W.oNqsY, W.hzFJL)) {
      X = await W.VIlfl(br, Q);
    } else if (!a8.headersSent) {
      W.PluDl(Q, V, 500, {
        error: W.YlZfP
      });
    }
  } catch (aa) {
    if (W.MqQXi(413, aa.statusCode)) {
      return W.jyUFu(bp, V, 413, {
        error: W.EDZws
      });
    } else {
      return W.jyUFu(bp, V, 400, {
        error: W.iIrEP
      });
    }
  }
  if (!X || W.NOdPJ(W.wxBRf, typeof X) || Array.isArray(X)) {
    return W.PmcIQ(bp, V, 400, {
      error: W.iqPol
    });
  }
  const {
    to: Y,
    type: Z,
    quoted: a0
  } = X;
  const a1 = W.BXXtS(undefined, X.session) || W.BXXtS(null, X.session) ? "0" : X.session;
  if (W.bRilK(!Y, !Z)) {
    return W.PluDl(bp, V, 400, {
      error: W.KhQGQ
    });
  }
  if (!bb.test(W.fgNjo(String, Y))) {
    return W.PmcIQ(bp, V, 400, {
      error: W.mZqGL
    });
  }
  if (!b7.includes(Z)) {
    return W.PmcIQ(bp, V, 400, {
      error: "unsupported type: " + Z
    });
  }
  if (!Array.isArray(aZ.sessions)) {
    return W.PmcIQ(bp, V, 503, {
      error: W.kTiCN
    });
  }
  const a2 = W.EEzqD(bs, a1);
  const a3 = {
    error: "unknown session: " + a1
  };
  if (!a2 || !a2.queue) {
    return W.NzpMq(bp, V, 400, a3);
  }
  if (!W.fgNjo(bt, a2)) {
    return W.PmcIQ(bp, V, 503, {
      error: W.CiTiH
    });
  }
  let a4;
  try {
    a4 = W.fYvhi(be, X);
  } catch (ab) {
    if (W.MyROm(W.CXPdT, W.CXPdT)) {
      const ac = {
        error: ab.message
      };
      return W.svxfy(bp, V, 400, ac);
    } else {
      D = F;
    }
  }
  const a5 = a4.options;
  if (a0) {
    const ae = b9.get(W.JCXZW(String, a1) + ":" + a0);
    if (ae && ae.msg) {
      a5.quoted = ae.msg;
    }
  }
  const a6 = W.eepUQ(ba, Y);
  let a7;
  try {
    if (W.sNhNX(W.YPdab, W.mjsdk)) {
      const af = {
        type: W.lIuqB,
        chat: a6,
        message: a4.message,
        options: a5
      };
      a7 = await a2.queue.push(af);
    } else {
      a8 = W.EEzqD(Q, V);
    }
  } catch (ah) {
    if (W.iGttm(W.pfbcY, W.pfbcY)) {
      const aj = {
        key: a4.key,
        message: a5.message
      };
      a0.set(W.zIaiX(a1, a2) + ":" + a3, {
        msg: aj,
        mimetype: a6.includes(a7) ? a8 && a9.mimetype : undefined
      });
    } else {
      return W.jifOD(bp, V, 500, {
        error: W.jHQDz
      });
    }
  }
  const a8 = {
    status: 200,
    id: a7 && a7.key ? a7.key.id : undefined
  };
  return W.PluDl(bp, V, 200, a8);
}
const bv = 30000;
async function bw(z, D, F, Q) {
  const V = {
    QVSfY: "application/json",
    YpJRc: function (X, Y) {
      return X(Y);
    },
    xWvGS: function (X, Y, Z, a0) {
      return X(Y, Z, a0);
    },
    VdrND: "media not found or expired",
    EjbZU: function (X) {
      return X();
    },
    UdYsB: function (X, Y, Z) {
      return X(Y, Z);
    },
    ZUHDl: "buffer",
    sYPPN: "application/octet-stream",
    GQxAA: function (X, Y) {
      return X === Y;
    },
    cVOhi: "BeHDd",
    Excqz: "download failed"
  };
  const W = b9.get(V.YpJRc(String, F) + ":" + Q);
  if (!W || !W.msg || !W.mimetype) {
    return V.xWvGS(bp, D, 404, {
      error: V.VdrND
    });
  }
  try {
    b2 ||= (await V.EjbZU(b1)).downloadMediaMessage;
    const X = await Promise.race([V.UdYsB(b2, W.msg, V.ZUHDl), new Promise((Z, a0) => setTimeout(() => a0(new Error("media download timeout")), bv))]);
    const Y = {
      "Content-Type": W.mimetype || V.sYPPN
    };
    D.writeHead(200, Y);
    D.end(X);
  } catch (Z) {
    if (V.GQxAA(V.cVOhi, V.cVOhi)) {
      V.xWvGS(bp, D, 500, {
        error: V.Excqz
      });
    } else {
      const a1 = {
        "Content-Type": V.QVSfY
      };
      V.writeHead(W, a1);
      X.end(Y.stringify(Z));
    }
  }
}
let bx;
const by = j => {
  const z = {
    KnEMT: function (Q, V) {
      return Q(V);
    },
    kEeYZ: "./index"
  };
  const D = j && j.sock && j.sock.user;
  const F = D && (D.jid || D.id);
  if (F) {
    bx ||= z.KnEMT(require, z.kEeYZ).jidToNum;
    return z.KnEMT(bx, F).split(":")[0] || null;
  } else {
    return null;
  }
};
function bz(z, D) {
  const F = {
    eXJeF: function (W, X) {
      return W(X);
    },
    Dokun: function (W, X) {
      return W(X);
    },
    EgXIE: function (W, X, Y, Z) {
      return W(X, Y, Z);
    },
    uJJqt: "bot is starting, try again shortly"
  };
  if (!Array.isArray(aZ.sessions)) {
    return F.EgXIE(bp, D, 503, {
      error: F.uJJqt
    });
  }
  const Q = (aZ.sessions || []).map(W => {
    const X = aZ[W] || {};
    return {
      id: W,
      name: X.env && X.env.SESSION_NAME || W,
      connected: F.eXJeF(bt, X),
      number: F.Dokun(by, X)
    };
  });
  const V = {
    count: Q.length,
    sessions: Q
  };
  F.EgXIE(bp, D, 200, V);
}
async function bA(j, z) {
  const D = {
    NbfFY: function (F, Q) {
      return F === Q;
    },
    wpzAl: function (F, Q, V, W) {
      return F(Q, V, W);
    },
    thgmv: "body too large (max 1MB)",
    FCKqN: function (F, Q, V, W) {
      return F(Q, V, W);
    },
    pkMFz: "invalid json",
    PgCkg: function (F, Q) {
      return F(Q);
    },
    pGxIc: "Unauthorized",
    NMGhq: function (F, Q) {
      return F === Q;
    },
    wCQQy: "POST",
    wpJZa: "send",
    KzsfT: function (F, Q, V) {
      return F(Q, V);
    },
    xtHWg: "GET",
    ISHYL: function (F, Q) {
      return F === Q;
    },
    wBVBc: "media",
    dUwNi: function (F, Q, V, W, X) {
      return F(Q, V, W, X);
    },
    hIPUn: function (F, Q) {
      return F === Q;
    },
    sfJRt: "sessions",
    Fmsxt: function (F, Q, V) {
      return F(Q, V);
    },
    dMvYc: "Not Found",
    vfaaF: function (F, Q) {
      return F !== Q;
    },
    NIhXt: "EhCpY",
    KZili: function (F, Q, V, W) {
      return F(Q, V, W);
    },
    VVkgb: "internal error"
  };
  try {
    if (!D.PgCkg(bh, j)) {
      return D.wpzAl(bp, z, 401, {
        status: 401,
        error: D.pGxIc
      });
    }
    const F = j.url.split("?")[0].split("/").filter(Boolean);
    const Q = F[1];
    if (D.NMGhq(D.wCQQy, j.method) && D.NMGhq(D.wpJZa, Q)) {
      return await D.KzsfT(bu, j, z);
    } else if (D.NbfFY(D.xtHWg, j.method) && D.ISHYL(D.wBVBc, Q)) {
      return await D.dUwNi(bw, j, z, F[2], F[3]);
    } else if (D.NbfFY(D.xtHWg, j.method) && D.hIPUn(D.sfJRt, Q)) {
      return D.Fmsxt(bz, j, z);
    } else {
      return D.FCKqN(bp, z, 404, {
        error: D.dMvYc
      });
    }
  } catch (V) {
    if (D.vfaaF(D.NIhXt, D.NIhXt)) {
      if (D.NbfFY(413, V.statusCode)) {
        return D.wpzAl(W, X, 413, {
          error: D.thgmv
        });
      } else {
        return D.FCKqN(Y, Z, 400, {
          error: D.pkMFz
        });
      }
    } else if (!z.headersSent) {
      D.KZili(bp, z, 500, {
        error: D.VVkgb
      });
    }
  }
}
function bB(z, D) {
  const F = {
    VOgYp: "utf8",
    zsjeV: function (Q, V) {
      return Q(V);
    },
    zjobD: function (Q, V) {
      return Q(V);
    },
    UaCSY: function (Q, V) {
      return Q !== V;
    },
    JFbIk: "AxZve",
    ALonR: "MCzmp",
    lKEFK: "VSBQU",
    OEFWF: "PUEbv",
    KlRuQ: "./index",
    zPqaJ: function (Q, V, W, X) {
      return Q(V, W, X);
    },
    IHARk: function (Q) {
      return Q();
    },
    UDlfG: "axios",
    fEBSm: function (Q, V) {
      return Q(V);
    },
    FoGPx: function (Q, V) {
      return Q !== V;
    },
    DssbH: "rUPaF",
    ZTZLo: function (Q, V) {
      return Q(V);
    }
  };
  try {
    if (!z || z.fromMe || z.isBot) {
      return;
    }
    const Q = b8[z.type];
    if (!Q) {
      return;
    }
    const V = z.key && z.key.id;
    if (V && z.message) {
      const W = z.message[z.type];
      try {
        if (F.FoGPx(F.DssbH, F.DssbH)) {
          if (X) {
            return;
          }
          Y = !0;
          const Y = Z.concat(a0).toString(F.VOgYp);
          try {
            F.zsjeV(a4, Y ? a5.parse(Y) : {});
          } catch (Z) {
            F.zsjeV(a7, Z);
          }
        } else {
          const Y = {
            key: z.key,
            message: z.message
          };
          b9.set(F.ZTZLo(String, D) + ":" + V, {
            msg: Y,
            mimetype: b6.includes(Q) ? W && W.mimetype : undefined
          });
        }
      } catch (Z) {}
    }
    if (!aY.API_WEBHOOK_URL) {
      return;
    }
    bm.then(() => {
      const a0 = {
        qqfHi: function (a2, a3) {
          return F.zjobD(a2, a3);
        },
        akIoQ: function (a2, a3) {
          return F.UaCSY(a2, a3);
        },
        JtGkX: F.JFbIk,
        GZoUD: F.ALonR,
        FjewC: F.lKEFK,
        sGxpM: F.OEFWF,
        UcInC: F.KlRuQ
      };
      const a1 = F.zPqaJ(bg, z, D, F.IHARk(bo));
      if (a1) {
        b3 ||= F.zjobD(require, F.UDlfG).default || F.fEBSm(require, F.UDlfG);
        b3.post(aY.API_WEBHOOK_URL, a1, {
          headers: {
            "x-api-key": aY.API_KEY
          },
          timeout: 15000
        }).catch(a2 => {
          if (a0.akIoQ(a0.JtGkX, a0.GZoUD)) {
            try {
              if (a0.akIoQ(a0.FjewC, a0.sGxpM)) {
                a0.qqfHi(require, a0.UcInC).logger.debug("api webhook post failed: " + a2.message);
              } else {
                a0.qqfHi(Q, V ? W.parse(X) : {});
              }
            } catch (a4) {}
          } else {
            const a6 = W ? function () {
              if (a6) {
                const aa = a6.apply(a7, arguments);
                a8 = null;
                return aa;
              }
            } : function () {};
            a1 = false;
            return a6;
          }
        });
      }
    });
  } catch (a0) {}
}
function bC(j) {
  const z = {
    slrvE: function (D, F, Q) {
      return D(F, Q);
    },
    SMrWV: "incoming.message"
  };
  j.on(z.SMrWV, D => {
    z.slrvE(bB, D, D.session);
  });
}
const bD = {
  resolveJid: ba,
  buildContent: be,
  buildWebhookPayload: bg,
  authOk: bh,
  resolvePublicUrl: bk,
  handle: bA,
  onIncoming: bB,
  subscribe: bC,
  msgCache: b9
};
module.exports = bD;
