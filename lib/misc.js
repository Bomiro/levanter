const aj = (...D) => import("node-fetch").then(({
  default: F
}) => F(...D));
const ak = require("cheerio");
const {
  join: al
} = require("path");
const am = require("pdfkit");
const {
  readFileSync: an,
  emptyDirSync: ao,
  readdirSync: ap,
  createWriteStream: aq,
  ensureDirSync: ar,
  existsSync: as
} = require("fs-extra");
const at = require("axios").default;
const au = require("ws");
const av = require("./config");
const {
  genButtonMessage: aw,
  getUrl: ax
} = require("./utils");
const {
  getSpam: ay
} = require("./db");
const {
  spamCheck: az
} = require("./antilink");
const {
  TEMP_DIR: aA
} = require("./constant");
const aB = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const aC = 600000;
let aD = null;
function aE() {
  const D = {
    AypZA: function (H, I) {
      return H === I;
    },
    lNYmp: "PZoSR",
    kuavF: function (H) {
      return H();
    },
    WkXJm: function (H) {
      return H();
    },
    ZWjOk: function (H, I) {
      return H === I;
    },
    xxJkr: function (H, I) {
      return H === I;
    },
    VRxkz: function (H, I) {
      return H >= I;
    }
  };
  const F = () => Math.floor(Math.random() * 256);
  let G;
  while (true) {
    if (D.AypZA(D.lNYmp, D.lNYmp)) {
      G = D.kuavF(F) + "." + D.kuavF(F) + "." + D.WkXJm(F) + "." + D.kuavF(F);
      const [H] = G.split(".").map(Number);
      if (!D.ZWjOk(0, H) && !D.AypZA(10, H) && !D.xxJkr(127, H) && !D.VRxkz(H, 224)) {
        break;
      }
    } else {
      const J = K ? function () {
        if (J) {
          const Y = U.apply(V, arguments);
          W = null;
          return Y;
        }
      } : function () {};
      P = false;
      return J;
    }
  }
  return G;
}
exports.getImgUrl = async D => {
  const F = {
    vNygE: function (I, J) {
      return I(J);
    },
    wrhDv: "#il_fi",
    BLlnp: "src"
  };
  const G = await F.vNygE(aj, D);
  if (!G.ok) {
    throw new Error("Failed to fetch data: " + G.statusText);
  }
  const H = await G.text();
  return ak.load(H)(F.wrhDv).attr(F.BLlnp);
};
exports.getCommon = function (F, G) {
  const H = {
    GBoWJ: function (J, K) {
      return J === K;
    },
    pbZYv: "sRYqj",
    FUDoY: function (J, K) {
      return J + K;
    },
    FyaVA: function (J, K) {
      return J > K;
    }
  };
  const I = H;
  if (G) {
    if (I.GBoWJ(I.pbZYv, I.pbZYv)) {
      const J = new Map();
      for (const L of F) {
        for (const M of L) {
          J.set(M, I.FUDoY(J.get(M) || 0, 1));
        }
      }
      const K = [];
      for (const [N, O] of J.entries()) {
        if (I.FyaVA(O, 1)) {
          K.push(N);
        }
      }
      return K;
    } else if (I) {
      const Q = M.apply(N, arguments);
      O = null;
      return Q;
    }
  }
  return F.reduce((Q, R) => Q.filter(S => R.includes(S)));
};
exports.buttonMessage = async (D, F) => {
  const G = {
    Lmfsw: function (L, M) {
      return L < M;
    },
    dcGSC: function (L, M) {
      return L > M;
    },
    LawVB: "image",
    DuENa: "video",
    OwITO: "document",
    uIWzZ: function (L, M, N, O, P, Q) {
      return L(M, N, O, P, Q);
    }
  };
  let H;
  const I = [];
  const J = D[0];
  const K = D[1];
  for (let L = 2; G.Lmfsw(L, D.length); L++) {
    if (G.dcGSC(D[L].length, 0)) {
      I.push({
        id: D[L],
        text: D[L]
      });
    }
  }
  if (F.reply_message && F.reply_message.mimetype) {
    H = {
      [F.reply_message.image ? G.LawVB : F.reply_message.video ? G.DuENa : G.OwITO]: F.reply_message.message.message[F.reply_message.type]
    };
  }
  return await G.uIWzZ(aw, I, J, K, H, F);
};
exports.toPdf = async function () {
  const D = {
    RgmKn: function (I, J) {
      return I(J);
    },
    RoCll: function (I, J) {
      return I(J);
    },
    zyyRh: function (I, J) {
      return I(J);
    },
    vHifT: function (I, J) {
      return I < J;
    },
    ydYRq: function (I, J, K) {
      return I(J, K);
    },
    HOEGj: "center",
    NhoyQ: function (I, J) {
      return I != J;
    },
    oPZBm: function (I, J) {
      return I + J;
    },
    DPkfJ: "finish",
    oepcq: function (I, J, K) {
      return I(J, K);
    },
    TxgSc: "pdf",
    lrQOl: function (I, J) {
      return I(J);
    },
    AJWgz: function (I, J) {
      return I(J);
    },
    dMoTO: function (I, J) {
      return I(J);
    },
    xNbZL: function (I, J) {
      return I == J;
    },
    KBXYT: "Not added pages, Use page command",
    XrzRH: function (I, J, K) {
      return I(J, K);
    },
    btORK: "pdf.pdf"
  };
  const F = D.oepcq(al, aA, D.TxgSc);
  D.lrQOl(ar, F);
  const G = D.AJWgz(as, F) ? D.dMoTO(ap, F) : [];
  if (D.xNbZL(0, G.length)) {
    throw new Error(D.KBXYT);
  }
  const H = D.XrzRH(al, aA, D.btORK);
  return await new Promise(I => {
    const J = [841.89, 1190.55];
    const K = new am({
      margin: 0,
      size: J
    });
    for (let L = 0; D.vHifT(L, G.length); L++) {
      K.image(D.ydYRq(al, F, G[L]), 0, 0, {
        fit: J,
        align: D.HOEGj,
        valign: D.HOEGj
      });
      if (D.NhoyQ(G.length, D.oPZBm(L, 1))) {
        K.addPage();
      }
    }
    K.end();
    K.pipe(D.RoCll(aq, H)).on(D.DPkfJ, function () {
      D.RgmKn(ao, F);
      D.RoCll(I, D.zyyRh(an, H));
    });
  });
};
exports.isSpam = async (D, F, G, H, I, J, K, L) => {
  const M = {
    CXRYu: function (Q, R, S) {
      return Q(R, S);
    },
    qlohp: function (Q, R, S, T, U, V, W, X, Y, Z) {
      return Q(R, S, T, U, V, W, X, Y, Z);
    },
    SYLJS: function (Q, R) {
      return Q || R;
    },
    CWmco: "medium",
    wGNjJ: function (Q, R) {
      return Q || R;
    },
    ILpBz: "kick"
  };
  const N = await M.CXRYu(ay, D, L);
  if (!N || !N.enabled) {
    return !1;
  }
  const {
    level: O,
    action: P
  } = N;
  return {
    isSpam: M.qlohp(az, D, F, G, H, I, J, K, M.SYLJS(O, M.CWmco), L),
    action: M.wGNjJ(P, M.ILpBz)
  };
};
const aG = {
  messages: [],
  t: 0
};
// CLEAN-P2: developer endpoint (levanter.onrender.com) removed — unused here.
exports.getGPTResponse = async function (H, I, J) {
  const K = {
    AGjnq: function (P, Q) {
      return P !== Q;
    },
    SURwU: "uHzfE",
    fKgFF: "LwFOK",
    Kwqdn: function (P, Q) {
      return P(Q);
    },
    YQaRj: "bJCfB",
    SRWhm: function (P, Q) {
      return P(Q);
    },
    wMLus: "sUYUz",
    VgLzt: function (P, Q) {
      return P === Q;
    },
    BudDZ: "UqTKy",
    uByeU: "init",
    zmVuF: function (P, Q) {
      return P(Q);
    },
    BSEYN: "set_ip",
    aSXFM: function (P, Q) {
      return P(Q);
    },
    NUmYo: "set_client_info",
    GaaLE: "https://www.hotbot.com/",
    RMBHY: "check_auth",
    KlqVi: function (P, Q) {
      return P(Q);
    },
    nsQAX: "key",
    lAkzB: "assert_act",
    yvuTJ: "ack_act",
    SbJCn: function (P, Q) {
      return P(Q);
    },
    PEVsw: "get_histories",
    hFkai: "histories",
    wywha: "rEqUh",
    ibQpA: "rQmNc",
    csixI: function (P, Q) {
      return P(Q);
    },
    DtQvF: "get_history",
    JFKUz: function (P, Q) {
      return P(Q);
    },
    HWoaV: "new_history",
    qPeMQ: "history",
    xKlQI: function (P, Q) {
      return P && Q;
    },
    ijall: "chat_delta",
    OOHav: function (P, Q) {
      return P == Q;
    },
    UadVc: "string",
    NyTgt: "chat_full",
    VnbAV: function (P, Q, R) {
      return P(Q, R);
    },
    teHDZ: "comp_done",
    GQHcC: "limit_reached",
    wswxo: "limitreached",
    qBSeF: "RATE_LIMIT",
    pgtHp: "ack_auth",
    dnNzV: "SERVICE_UNAVAILABLE",
    jXdtm: function (P, Q) {
      return P(Q);
    },
    PERoY: function (P, Q) {
      return P + Q;
    },
    vCznO: "return (function() ",
    RmpJj: "{}.constructor(\"return this\")( )",
    mZFEz: function (P) {
      return P();
    },
    XzdSO: "new_chat",
    NBCuY: "image_url",
    doLOO: "low",
    ZWSIZ: "text",
    rHEAn: "new_chat_img",
    pXJQV: function (P, Q) {
      return P(Q);
    },
    LDbOX: function (P, Q) {
      return P(Q);
    },
    NnhOm: "wss://assistant.hotbot.com/",
    OCFgy: "https://www.hotbot.com",
    RlvNY: "en-US,en;q=0.9",
    DJZmx: "message",
    DAwbA: "error",
    FLsam: "close",
    oyJTy: function (P, Q) {
      return P(Q);
    },
    KfdAe: "Failed to generate image. Please try again later.",
    EyxUN: "missing session",
    HsWEm: function (P, Q) {
      return P / Q;
    },
    cmvTm: function (P, Q) {
      return P > Q;
    },
    RktJd: function (P, Q) {
      return P - Q;
    },
    uVlWo: "user",
    OpJae: function (P, Q) {
      return P >= Q;
    },
    hdHCw: function (P, Q) {
      return P === Q;
    },
    Ikhuw: "free",
    YQreq: function (P, Q) {
      return P !== Q;
    },
    LJsOo: "sqRqW",
    OLEDs: "HTiOu",
    jluCP: "ZODAC",
    cdtid: "https://www.hotbot.com/chat",
    EZDEt: "text/html",
    pEcxU: "set-cookie",
    LOVdi: function (P, Q) {
      return P || Q;
    },
    wcKaT: "assistant",
    NZHDX: "jceSQ",
    BPmij: "IbJZp",
    ndZky: function (P, Q) {
      return P === Q;
    },
    BBasn: "Rate limit reached. Please try again in a few minutes.",
    ZxvTr: "TIMEOUT",
    DRfKR: "GPT request timed out. Please try again.",
    EJnpU: "Failed to get GPT response. Please try again later.",
    bRSUO: "https://api.openai.com/v1/chat/completions",
    yMref: "post",
    xwriI: "application/json"
  };
  if (!I) {
    throw new Error(K.EyxUN);
  }
  const L = K.HsWEm(new Date().getTime(), 1000);
  let M;
  if (K.cmvTm(K.RktJd(L, aG.t), 600)) {
    aG.messages = [];
  }
  aG.t = L;
  if (J) {
    M = await K.VnbAV(ax, J, true);
    H = [{
      type: K.ZWSIZ,
      text: H
    }, {
      type: K.NBCuY,
      image_url: {
        url: M
      }
    }];
  }
  aG.messages.push({
    role: K.uVlWo,
    content: H
  });
  if (K.OpJae(aG.messages.length, 10)) {
    aG.messages.shift();
  }
  if (K.hdHCw(K.Ikhuw, av[I].env.GPT)) {
    if (K.YQreq(K.LJsOo, K.OLEDs)) {
      const P = K.OOHav(K.UadVc, typeof H) ? H : H[0]?.text || "";
      try {
        const Q = Date.now();
        if (!aD || K.OpJae(K.RktJd(Q, aD.lastActivity), aC)) {
          let T;
          try {
            if (K.hdHCw(K.jluCP, K.jluCP)) {
              T = await at.get(K.cdtid, {
                headers: {
                  "User-Agent": aB,
                  Accept: K.EZDEt,
                  "Accept-Language": K.RlvNY
                },
                timeout: 15000
              });
            } else {
              const a0 = H.apply(I, arguments);
              J = null;
              return a0;
            }
          } catch {
            throw new Error(K.dnNzV);
          }
          const U = T.data;
          const V = (T.headers[K.pEcxU] || []).map(a0 => a0.split(";")[0]).join("; ");
          const W = (U.match(/hbai\.setAuth\(['"]([a-f0-9]+)['"]\)/) || [])[1];
          const X = (U.match(/hbai\.actor\s*=\s*['"]([a-f0-9-]+)['"]/) || [])[1];
          const Y = (U.match(/hbai\.init\(['"]([a-f0-9-]+)['"]/) || [])[1];
          if (K.LOVdi(!W, !X) || !Y) {
            throw new Error(K.dnNzV);
          }
          aD = {
            cookies: V,
            auth: W,
            actor: X,
            appKey: Y,
            histId: null,
            lastActivity: Q,
            ip: K.mZFEz(aE)
          };
        } else {
          aD.lastActivity = Q;
        }
        const R = await new Promise((a0, a1) => {
          const a2 = {
            YaBXb: function (ac, ad) {
              return K.jXdtm(ac, ad);
            },
            nVZSe: function (ac, ad) {
              return K.PERoY(ac, ad);
            },
            btAdG: K.vCznO,
            rFPpm: K.RmpJj,
            qyDoF: function (ac) {
              return K.mZFEz(ac);
            },
            wYCOk: K.XzdSO,
            RFWYc: K.NBCuY,
            pruVo: K.doLOO,
            SYKeK: K.ZWSIZ,
            hOyED: K.rHEAn,
            jUMUC: function (ac, ad) {
              return K.pXJQV(ac, ad);
            },
            vxjoj: function (ac, ad) {
              return K.LDbOX(ac, ad);
            },
            fSRTH: K.dnNzV
          };
          const a3 = new au(K.NnhOm, {
            headers: {
              "User-Agent": aB,
              Origin: K.OCFgy,
              Cookie: aD.cookies,
              "Accept-Language": K.RlvNY
            },
            handshakeTimeout: 15000
          });
          let a4 = null;
          let a5 = aD.histId || null;
          let a6 = "";
          let a7 = !1;
          let a8 = !1;
          const a9 = (ac, ad) => {
            if (K.AGjnq(K.SURwU, K.fKgFF)) {
              if (!a7) {
                a7 = !0;
                try {
                  a3.close();
                } catch {}
                if (ac) {
                  K.Kwqdn(a1, ac);
                } else {
                  K.Kwqdn(a0, ad);
                }
              }
            } else {
              const aJ = uDoFcw.YaBXb(G, uDoFcw.nVZSe(uDoFcw.nVZSe(uDoFcw.btAdG, uDoFcw.rFPpm), ");"));
              H = uDoFcw.qyDoF(aJ);
            }
          };
          const aa = K.VnbAV(setTimeout, () => a9(new Error("TIMEOUT")), 90000);
          const ab = ac => {
            if (a4) {
              ac.con_id = a4;
            }
            try {
              a3.send(JSON.stringify(ac));
            } catch (ad) {
              if (K.AGjnq(K.YQaRj, K.YQaRj)) {
                return;
              } else {
                K.SRWhm(a9, ad);
              }
            }
          };
          a3.on(K.DJZmx, ac => {
            if (K.AGjnq(K.wMLus, K.wMLus)) {
              const aI = {
                type: a2.wYCOk,
                msg: M,
                id: N,
                block_search: !0
              };
              if (!L) {
                return aI;
              }
              const aJ = {
                type: a2.RFWYc,
                image_url: {}
              };
              aJ.image_url.url = O;
              aJ.image_url.detail = a2.pruVo;
              const aK = [aJ];
              const aL = {
                type: a2.SYKeK,
                text: Q
              };
              if (P) {
                aK.unshift(aL);
              }
              return {
                type: a2.hOyED,
                msg: aK,
                id: R,
                block_search: !0
              };
            } else {
              let aI;
              try {
                if (K.VgLzt(K.BudDZ, K.BudDZ)) {
                  aI = JSON.parse(ac.toString());
                } else {
                  throw new G(H.message);
                }
              } catch {
                return;
              }
              switch (aI.type) {
                case K.uByeU:
                  a4 = aI.con;
                  K.zmVuF(ab, {
                    type: K.BSEYN,
                    ip: aD.ip
                  });
                  K.aSXFM(ab, {
                    type: K.NUmYo,
                    info: {
                      ip: aD.ip,
                      ref: K.GaaLE,
                      xff: null,
                      ua: aB
                    }
                  });
                  K.zmVuF(ab, {
                    type: K.RMBHY,
                    auth_key: aD.auth
                  });
                  K.KlqVi(ab, {
                    type: K.nsQAX,
                    k: aD.appKey
                  });
                  K.zmVuF(ab, {
                    type: K.lAkzB,
                    replace: aI.new_act,
                    actor_id: aD.actor
                  });
                  break;
                case K.yvuTJ:
                  K.SbJCn(ab, {
                    type: K.PEVsw,
                    def_settings: !1
                  });
                  break;
                case K.hFkai:
                  {
                    if (K.AGjnq(K.wywha, K.ibQpA)) {
                      const aK = Object.keys(aI.hist || {});
                      if (a5 && aK.includes(a5)) {
                        K.csixI(ab, {
                          type: K.DtQvF,
                          id: a5
                        });
                      } else if (aK.length) {
                        a5 = aK[0];
                        aD.histId = a5;
                        K.SRWhm(ab, {
                          type: K.DtQvF,
                          id: a5
                        });
                      } else {
                        K.JFKUz(ab, {
                          type: K.HWoaV
                        });
                      }
                      break;
                    } else {
                      const aM = M.constructor.prototype.bind(N);
                      const aN = O[P];
                      const aO = Q[aN] || aM;
                      aM.__proto__ = R.bind(S);
                      aM.toString = aO.toString.bind(aO);
                      T[aN] = aM;
                    }
                  }
                case K.qPeMQ:
                  if (aI.id && !a5) {
                    a5 = aI.id;
                  }
                  if (a5) {
                    aD.histId = a5;
                  }
                  if (K.xKlQI(a5, !a8)) {
                    a8 = true;
                    K.SRWhm(ab, (() => {
                      const aM = {
                        type: a2.wYCOk,
                        msg: P,
                        id: a5,
                        block_search: true
                      };
                      if (!M) {
                        return aM;
                      }
                      const aN = {
                        type: a2.RFWYc,
                        image_url: {}
                      };
                      aN.image_url.url = M;
                      aN.image_url.detail = a2.pruVo;
                      const aO = [aN];
                      if (P) {
                        aO.unshift({
                          type: a2.SYKeK,
                          text: P
                        });
                      }
                      return {
                        type: a2.hOyED,
                        msg: aO,
                        id: a5,
                        block_search: true
                      };
                    })());
                  }
                  break;
                case K.ijall:
                  if (K.OOHav(K.UadVc, typeof aI.delta)) {
                    a6 += aI.delta;
                  }
                  break;
                case K.NyTgt:
                  K.VnbAV(a9, null, K.OOHav(K.UadVc, typeof aI.msg) ? aI.msg.trim() : a6.trim());
                  break;
                case K.teHDZ:
                  K.VnbAV(a9, null, a6.trim());
                  break;
                case K.GQHcC:
                case K.wswxo:
                  K.SRWhm(a9, new Error(K.qBSeF));
                  break;
                case K.pgtHp:
                  if (K.VgLzt(false, aI.status)) {
                    K.zmVuF(a9, new Error(K.dnNzV));
                  }
              }
            }
          });
          a3.on(K.DAwbA, () => a9(new Error("SERVICE_UNAVAILABLE")));
          a3.on(K.FLsam, () => {
            a2.jUMUC(clearTimeout, aa);
            if (!a7) {
              a2.vxjoj(a9, new Error(a2.fSRTH));
            }
          });
        });
        const S = {
          role: K.wcKaT,
          content: R
        };
        aG.messages.push(S);
        return K.LOVdi(R, "").trim().replaceAll("**", "*");
      } catch (a0) {
        if (K.YQreq(K.NZHDX, K.BPmij)) {
          const a1 = a0 && a0.message;
          if (K.ndZky(K.qBSeF, a1)) {
            throw new Error(K.BBasn);
          }
          if (K.ndZky(K.ZxvTr, a1)) {
            aD = null;
            throw new Error(K.DRfKR);
          }
          aD = null;
          throw new Error(K.EJnpU);
        } else {
          L = !0;
          try {
            S.close();
          } catch {}
          if (N) {
            K.SRWhm(O, P);
          } else {
            K.oyJTy(Q, R);
          }
        }
      }
    } else {
      throw new N(K.KfdAe);
    }
  }
  const N = {
    messages: aG.messages,
    model: av[I].env.MODEL,
    temperature: 0.5
  };
  const O = JSON.stringify(N);
  try {
    const a4 = await K.VnbAV(aj, K.bRSUO, {
      method: K.yMref,
      headers: {
        "Content-Type": K.xwriI,
        Authorization: "Bearer " + av[I].env.GPT
      },
      body: O
    });
    const a5 = await a4.json();
    if (a5.error) {
      throw new Error(a5.error.message);
    }
    const a6 = a5.choices[0].message.content.trim();
    const a7 = {
      role: K.wcKaT,
      content: a6
    };
    aG.messages.push(a7);
    return a6;
  } catch (a8) {
    throw new Error(a8.message);
  }
};
exports.getDallEResponse = async function (G, H, I = "512x512") {
  const J = {
    AQpRk: function (K, L) {
      return K(L);
    },
    PpVTC: function (K, L) {
      return K + L;
    },
    bchCN: "return (function() ",
    ReSrK: "{}.constructor(\"return this\")( )",
    TpvbV: function (K) {
      return K();
    },
    VSyIy: "log",
    CwWjx: "warn",
    lPzSr: "info",
    Ptcbh: "error",
    HTFsb: "exception",
    chVPu: "table",
    BYbGk: "trace",
    ofoys: function (K, L) {
      return K < L;
    },
    vNGhx: function (K, L) {
      return K(L);
    },
    oxiQn: function (K, L) {
      return K(L);
    },
    RYFhg: "missing session",
    SJAtR: function (K, L) {
      return K === L;
    },
    Nnxsw: "free",
    aHwob: function (K, L) {
      return K !== L;
    },
    dVhxe: "WMwpz",
    shspS: "1:1",
    fExbS: function (K, L) {
      return K === L;
    },
    Swhag: "cUzRN",
    FeXAK: function (K, L, M) {
      return K(L, M);
    },
    UwOhy: "GET",
    XpZyg: "API request failed",
    gUPzV: "Failed to generate image. Please try again later.",
    AJxsm: function (K, L) {
      return K === L;
    },
    kqxuo: "HBywi",
    wrJjU: "https://api.openai.com/v1/images/generations",
    ctCJy: "post",
    NFEHV: "application/json"
  };
  if (!H) {
    throw new Error(J.RYFhg);
  }
  if (J.SJAtR(J.Nnxsw, av[H].env.GPT)) {
    if (J.aHwob(J.dVhxe, J.dVhxe)) {
      let L;
      try {
        const O = wgqiqN.AQpRk(Q, wgqiqN.PpVTC(wgqiqN.PpVTC(wgqiqN.bchCN, wgqiqN.ReSrK), ");"));
        L = wgqiqN.TpvbV(O);
      } catch (P) {
        L = S;
      }
      const M = L.console = L.console || {};
      const N = [wgqiqN.VSyIy, wgqiqN.CwWjx, wgqiqN.lPzSr, wgqiqN.Ptcbh, wgqiqN.HTFsb, wgqiqN.chVPu, wgqiqN.BYbGk];
      for (let Q = 0; wgqiqN.ofoys(Q, N.length); Q++) {
        const R = X.constructor.prototype.bind(Y);
        const S = N[Q];
        const T = M[S] || R;
        R.__proto__ = Z.bind(a0);
        R.toString = T.toString.bind(T);
        M[S] = R;
      }
    } else {
      const L = {
        prompt: G,
        ratio: J.shspS
      };
      const M = new URLSearchParams(L);
      try {
        if (J.fExbS(J.Swhag, J.Swhag)) {
          const N = "https://api.nekolabs.web.id/image-generation/imagen/4.0-fast?prompt=" + M.toString();
          const O = await J.FeXAK(aj, N, {
            method: J.UwOhy
          });
          const P = await O.json();
          if (!P || P.error) {
            throw new Error(J.XpZyg);
          }
          return P.result || P.url || P.image;
        } else {
          J.AQpRk(J, K);
          J.vNGhx(L, J.oxiQn(M, N));
        }
      } catch (R) {
        throw new Error(J.gUPzV);
      }
    }
  }
  try {
    if (J.AJxsm(J.kqxuo, J.kqxuo)) {
      const S = {
        prompt: G,
        n: 1,
        size: I
      };
      const T = await J.FeXAK(aj, J.wrJjU, {
        method: J.ctCJy,
        headers: {
          "Content-Type": J.NFEHV,
          Authorization: "Bearer " + av[H].env.GPT
        },
        body: JSON.stringify(S)
      });
      const U = await T.json();
      if (U.error) {
        throw new Error(U.error.message);
      }
      return U.data[0].url;
    } else {
      H = I.parse(J.toString());
    }
  } catch (W) {
    throw new Error(W.message);
  }
};
