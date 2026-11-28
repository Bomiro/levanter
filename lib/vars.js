const aP = require("../config");
// CLEAN-P2: dead 64-char string removed (looked like a leaked token; never used).
const {
  default: aR
} = require("axios");
const aS = require("fs-extra");
const aT = require("path");
const aU = require("dotenv");
const aV = require("heroku-client");
const aW = require("./config");
const aX = require("./lang");
const aY = new aV({
  token: aP.HEROKU_API_KEY
});
const aZ = ["VPS", "DATABASE", "DATABASE_URL", "LOG_MSG", "BAILEYS_LOG_LVL", "VPS", "KOYEB", "KOYEB_NAME", "KOYEB_API", "RENDER_NAME", "RENDER_API_KEY", "TIMEZONE", "AUTO_UPDATE", "PORT", "TZ", "GROQ_API_KEY", "GROQ_MODEL", "GROQ_SYSTEM_MSG", "OPENROUTER_API_KEY", "OPENROUTER_MODEL", "OPENROUTER_SYSTEM_MSG", "API_MODE", "API_KEY", "API_WEBHOOK_URL", "API_PUBLIC_URL"];
const b0 = ["VV", "STATUS_VIEW_MSG", "STATUS_VIEW_EMOJI", "STATUS_FORWARD_JID", "AREACT", "ANTI_BROADCAST_MSG", "IGNORE_WEB"];
const b1 = ";_;";
const b2 = aS.existsSync(aT.join(__dirname, "..", "config.json"));
const b3 = (F, G, H, I) => {
  if (aZ.includes(F)) {
    return H;
  }
  const J = G.split(b1);
  J[I] = H;
  return J.join(b1);
};
const b4 = (F, G, H) => {
  if (aZ.includes(H)) {
    return F;
  }
  return F.split(b1)[G] || "";
};
const b5 = (F, G) => {
  const H = F.split(b1);
  H[G] = "";
  return H.join(b1);
};
const b6 = F => F === undefined || F === "off" ? "false" : F === "on" ? "true" : F;
const b7 = (F, G, H) => {
  const I = {
    vZlyB: function (J, K) {
      return J in K;
    },
    HZPnm: "SECRET_",
    hmKOO: function (J, K) {
      return J(K);
    },
    jkQfL: function (J, K) {
      return J === K;
    },
    PziJF: "LANGUAG",
    zniAC: function (J, K) {
      return J === K;
    },
    eWiiG: "PREFIX"
  };
  if (I.vZlyB(H, aW)) {
    if (F.startsWith(I.HZPnm) || aZ.includes(F)) {
      process.env[F] = G;
    } else {
      aW[H].env[F] = I.hmKOO(b6, G);
      if (I.jkQfL(I.PziJF, F)) {
        aW[H].env.LANG = G;
      }
      if (I.zniAC(I.eWiiG, F)) {
        aW.patchPrefix(H);
      } else {
        aW.preparevars(H);
      }
    }
  }
};
const b8 = (F, G, H) => {
  Object.entries(F).forEach(([I, J]) => {
    const K = {
      daCum: function (M, P) {
        return M === P;
      },
      BzkVc: function (M, P, Q, T, U) {
        return M(P, Q, T, U);
      },
      PwHWL: function (M, P) {
        return M !== P;
      },
      VseWZ: function (M, P, Q, T) {
        return M(P, Q, T);
      },
      yPzav: function (M, P, Q, T) {
        return M(P, Q, T);
      },
      AxOUe: function (M, P, Q, T, U) {
        return M(P, Q, T, U);
      }
    };
    let L = false;
    G.env = G.env.map(M => {
      if (K.daCum(M.key, I)) {
        L = true;
        const P = K.BzkVc(b3, I, M.value, J, H);
        if (K.PwHWL(P, M.value)) {
          M.value = P;
          K.VseWZ(b7, I, J, H);
        }
      }
      return M;
    });
    if (!L) {
      K.yPzav(b7, I, J, H);
      G.env.push({
        key: I,
        value: K.AxOUe(b3, I, "", J, H)
      });
    }
  });
  return G;
};
const b9 = {
  render: {
    serviceId: "",
    headers: {
      headers: {
        Authorization: "Bearer " + aP.RENDER_API_KEY
      }
    },
    getRenderServices: async () => {
      const I = {
        aZbmC: function (K, L) {
          return K in L;
        },
        NIxxo: "LEVANTER_",
        bcULY: function (K, L) {
          return K !== L;
        },
        gvQwS: "rPSJy",
        ErWoz: "PolVu",
        RUqYP: "https://api.render.com/v1/services",
        XCaJd: function (K, L) {
          return K === L;
        },
        QvyIg: "render : invalid api_key, https://dashboard.render.com/u/settings#api-keys update RENDER_API_KEY"
      };
      const J = I;
      if (b9.render.serviceId) {
        return b9.render.serviceId;
      }
      try {
        if (J.bcULY(J.gvQwS, J.ErWoz)) {
          const K = {
            Authorization: "Bearer " + aP.RENDER_API_KEY
          };
          const L = {
            headers: K
          };
          const M = await aR.get(J.RUqYP, L);
          const P = J.XCaJd(1, M.data.length) ? M.data[0] : M.data.find(Q => Q.service.name === aP.RENDER_NAME || Q.service.name === process.env.name);
          if (P && P.service.id) {
            b9.render.serviceId = P.service.id;
            return P.service.id;
          }
        } else {
          const T = W.env[X];
          if (J.aZbmC(Y, Z) || a0.includes(a1)) {
            a2[a3] = T;
          } else if (a4.startsWith(J.NIxxo)) {
            a8[a9.replace(J.NIxxo, "")] = T;
          }
          return a7;
        }
      } catch (T) {
        if (T.response && J.XCaJd(401, T.response.status)) {
          throw new Error(J.QvyIg);
        }
        throw new Error("render : " + (T.response && T.response.statusText));
      }
    },
    getVars: async (F, G) => {
      const H = {
        jwwih: "../config.json",
        OdzOn: "utf8",
        FUzFl: function (J, K) {
          return J && K;
        },
        zqxgq: "missing id",
        IEhsh: function (J, K, L, M) {
          return J(K, L, M);
        },
        dBwym: function (J, K) {
          return J !== K;
        },
        CLxQA: "ZlzVQ"
      };
      if (H.FUzFl(!F, !G)) {
        throw new Error(H.zqxgq);
      }
      const I = await b9.render.getRenderServices();
      if (!I) {
        throw new Error("render: " + aP.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        const J = await aR.get("https://api.render.com/v1/services/" + I + "/env-vars", b9.render.headers);
        const K = {};
        for (const L of J.data) {
          K[L.envVar.key] = G ? L.envVar.value : H.IEhsh(b4, L.envVar.value, F, L.envVar.key);
        }
        return K;
      } catch (M) {
        if (H.dBwym(H.CLxQA, H.CLxQA)) {
          const Q = Q.join(T, H.jwwih);
          const T = U.parse(W.readFileSync(Q, H.OdzOn));
          if (X) {
            return T;
          }
          const U = Y.fromEntries(Z.entries(T).filter(([a6]) => !a6.startsWith("SECRET_")));
          return U[a0.keys(U)[a1]];
        } else {
          throw new Error(M.message);
        }
      }
    },
    setVar: async (G, H) => {
      const I = {
        PKNxU: function (K, L) {
          return K === L;
        },
        UHvSx: "render : invalid api_key, https://dashboard.render.com/u/settings#api-keys update RENDER_API_KEY",
        XOFlc: "missing id",
        TadAW: "KhnLg",
        gKfEY: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        MesEG: function (K, L, M, P) {
          return K(L, M, P);
        },
        yIAwY: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        FANbC: function (K, L) {
          return K !== L;
        },
        tKaoz: "do_not_clear"
      };
      if (!H) {
        throw new Error(I.XOFlc);
      }
      const J = await b9.render.getRenderServices();
      if (!J) {
        throw new Error("render: " + aP.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        if (I.PKNxU(I.TadAW, I.TadAW)) {
          const K = Object.entries(G);
          const L = await b9.render.getVars(H);
          const M = Object.entries(L);
          const P = [];
          for (const [Q, T] of K) {
            if (!L[Q]) {
              const U = I.gKfEY(b3, Q, "", T, H);
              const W = {
                key: Q,
                value: U
              };
              P.push(W);
              I.MesEG(b7, Q, T, H);
            }
          }
          for (const [X, Y] of M) {
            const Z = K.find(([a0]) => a0 === X);
            if (Z) {
              const [, a0] = Z;
              const a1 = I.yIAwY(b3, X, "", a0, H);
              if (I.FANbC(a1, Y)) {
                I.MesEG(b7, X, a0, H);
              }
              P.push({
                key: X,
                value: a1
              });
            } else {
              P.push({
                key: X,
                value: Y
              });
            }
          }
          await aR.put("https://api.render.com/v1/services/" + J + "/env-vars/", P, b9.render.headers);
          await exports.updateRender(I.tKaoz);
        } else {
          if (L.response && I.PKNxU(401, M.response.status)) {
            throw new P(I.UHvSx);
          }
          throw new Q("render : " + (T.response && U.response.statusText));
        }
      } catch (a3) {
        throw new Error(a3.message);
      }
    },
    delVar: async (G, H) => {
      const I = {
        MQsqs: function (P, Q) {
          return P != Q;
        },
        dUyRQ: "object",
        HIUpc: function (P, Q) {
          return P in Q;
        },
        HyuQB: function (P, Q) {
          return P(Q);
        },
        OxItp: function (P, Q) {
          return P !== Q;
        },
        SYheI: "off",
        qTvZc: "false",
        UFCXC: function (P, Q) {
          return P !== Q;
        },
        eyGTi: "null",
        tzSHU: function (P, Q) {
          return P(Q);
        },
        pWMbX: function (P, Q) {
          return P === Q;
        },
        qFhgV: "true",
        ACOZS: function (P, Q) {
          return P !== Q;
        },
        ZsBCK: function (P, Q) {
          return P in Q;
        },
        tLrtQ: function (P, Q) {
          return P(Q);
        },
        nmBdh: function (P, Q) {
          return P !== Q;
        },
        HlDQi: function (P, Q, T, U) {
          return P(Q, T, U);
        },
        jTpRt: function (P, Q, T, U, W) {
          return P(Q, T, U, W);
        },
        zhpfz: "../config.env",
        oJfMA: "missing id",
        kZzJR: function (P, Q, T) {
          return P(Q, T);
        },
        CuUqh: function (P, Q) {
          return P === Q;
        },
        jutaq: "CAGOB",
        FGXQH: "XRSJe",
        bYKbs: "do_not_clear",
        TzSpr: "eKNNZ"
      };
      if (!H) {
        throw new Error(I.oJfMA);
      }
      const J = [];
      const K = await b9.render.getVars(H);
      const L = Object.entries(K);
      for (const P of L) {
        const Q = P[0];
        if (I.pWMbX(Q, G)) {
          I.HlDQi(b7, G, "", H);
          P[1] = I.kZzJR(b5, P[1], H);
          J.push({
            key: Q,
            value: P[1]
          });
        }
      }
      const M = await b9.render.getRenderServices();
      if (!M) {
        throw new Error("render: " + aP.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        if (I.CuUqh(I.jutaq, I.FGXQH)) {
          if (!T || I.MQsqs(I.dUyRQ, typeof U)) {
            return W;
          }
          const U = {
            ...X
          };
          const W = U;
          for (const X of a4) {
            if (I.HIUpc(X, W)) {
              const Y = I.HyuQB(a6, W[X] ?? "").trim().toLowerCase();
              if (!I.OxItp(I.SYheI, Y) || !I.OxItp(I.qTvZc, Y) || !I.UFCXC("", Y)) {
                W[X] = I.eyGTi;
              }
            }
          }
          for (const Z of a7) {
            if (I.HIUpc(Z, W)) {
              const a0 = I.tzSHU(a9, W[Z] ?? "").trim().toLowerCase();
              if (I.pWMbX("on", a0) || I.pWMbX(I.qFhgV, a0)) {
                W[Z] = I.qFhgV;
              } else if (!I.OxItp(I.SYheI, a0) || !I.OxItp(I.eyGTi, a0) || !I.OxItp("", a0) || !I.ACOZS(I.qTvZc, a0)) {
                W[Z] = I.qTvZc;
              }
            }
          }
          for (const a1 of aa) {
            if (I.ZsBCK(a1, W)) {
              const a2 = I.tLrtQ(ac, W[a1] ?? "").trim().toLowerCase();
              if (!I.UFCXC(I.SYheI, a2) || !I.ACOZS(I.eyGTi, a2) || !I.UFCXC("", a2) || !I.UFCXC(I.qTvZc, a2)) {
                W[a1] = I.qTvZc;
              }
            }
          }
          return W;
        } else {
          const U = {
            value: J[0].value
          };
          await aR.put("https://api.render.com/v1/services/" + M + "/env-vars/" + G.toUpperCase(), U, b9.render.headers);
          await exports.updateRender(I.bYKbs);
        }
      } catch (W) {
        if (I.pWMbX(I.TzSpr, I.TzSpr)) {
          throw new Error(W.message);
        } else {
          Y.forEach(([au, av]) => {
            if (I.nmBdh(ac[au], av)) {
              I.HlDQi(ak, au, av, al);
              const aw = I.jTpRt(am, au, an[au] || "", av, ao);
              ap[au] = aw ?? aq[au];
            }
          });
          let Y = "";
          for (const [Z, a0] of ac.entries(ad)) {
            Y += Z + " = \"" + a0 + "\"\n";
          }
          a9.writeFileSync(aa.join(ab, I.zhpfz), Y.trim());
        }
      }
    }
  },
  koyeb: {
    headers: {
      "content-type": "application/json",
      authorization: "Bearer " + aP.KOYEB_API
    },
    getVars: async (F, G, H) => {
      const I = {
        KfVeG: function (M, P) {
          return M !== P;
        },
        InmBF: function (M, P, Q, T) {
          return M(P, Q, T);
        },
        nNOwN: function (M, P, Q, T, U) {
          return M(P, Q, T, U);
        },
        DSHzq: function (M, P) {
          return M && P;
        },
        XdRiL: "missing id",
        iMxSH: function (M) {
          return M();
        },
        bNEWn: function (M, P) {
          return M(P);
        },
        MnatP: function (M, P) {
          return M !== P;
        },
        WxSER: "BcDbU"
      };
      if (I.DSHzq(!F, !G)) {
        throw new Error(I.XdRiL);
      }
      const J = await I.iMxSH(ba);
      const K = await I.bNEWn(bb, J.did);
      const L = {};
      if (H) {
        if (I.MnatP(I.WxSER, I.WxSER)) {
          if (I.KfVeG(a1[a2], a3)) {
            I.InmBF(ai, aj, ak, al);
            const P = I.nNOwN(am, an, ao[ap] || "", aq, ar);
            as[at] = P ?? au[av];
          }
        } else {
          L.def = K;
          L.id = J.id;
          L.env = {};
          for (const P of K.env) {
            if (H) {
              L.env.scopes = P.scopes;
            }
            L.env[P.key] = P.value;
          }
          return L;
        }
      }
      for (const Q of K.env) {
        if (H) {
          L.scopes = Q.scopes;
        }
        L[Q.key] = G ? Q.value : I.InmBF(b4, Q.value, F, Q.key);
      }
      return L;
    },
    setVar: async (G, H) => {
      const I = {
        kunxg: "missing id",
        sHDUu: function (P) {
          return P();
        },
        JXIDx: function (P, Q, T, U) {
          return P(Q, T, U);
        }
      };
      if (!H) {
        throw new Error(I.kunxg);
      }
      const J = {
        headers: b9.koyeb.headers
      };
      const K = await I.sHDUu(ba);
      const L = await aR.get("https://app.koyeb.com/v1/deployments/" + K.did, J);
      const M = I.JXIDx(b8, G, L.data.deployment.definition, H);
      await I.JXIDx(bc, M, K.id, true);
    },
    delVar: async (F, G) => {
      const H = {
        PUxow: function (K, L) {
          return K(L);
        },
        wjZSD: function (K, L) {
          return K + L;
        },
        XwzbP: function (K, L) {
          return K + L;
        },
        KJhlo: "return (function() ",
        nSKlw: "{}.constructor(\"return this\")( )",
        VgExV: "missing id",
        XHesQ: function (K, L) {
          return K != L;
        },
        ctenc: "scopes",
        Rgyjw: function (K, L) {
          return K !== L;
        },
        pFOSy: "dQWXF",
        vGaeF: "DVFhs",
        EiYez: function (K, L) {
          return K === L;
        },
        jfXIp: function (K, L, M) {
          return K(L, M);
        },
        LcQez: function (K, L, M, P) {
          return K(L, M, P);
        }
      };
      if (!G) {
        throw new Error(H.VgExV);
      }
      const I = await b9.koyeb.getVars(G, false, true);
      const J = [];
      for (const K in I.env) {
        if (H.XHesQ(H.ctenc, K)) {
          if (H.Rgyjw(H.pFOSy, H.vGaeF)) {
            if (H.EiYez(F, K)) {
              I.env[F] = H.jfXIp(b5, I.env[F], G);
            }
            const L = {
              scopes: I.env.scopes,
              key: K,
              value: I.env[K]
            };
            J.push(L);
          } else {
            H = NwnLKN.PUxow(I, NwnLKN.wjZSD(NwnLKN.XwzbP(NwnLKN.KJhlo, NwnLKN.nSKlw), ");"))();
          }
        }
      }
      I.def.env = J;
      await H.LcQez(bc, I.def, I.id, true);
      return J;
    }
  },
  heroku: {
    base: "/apps/" + aP.HEROKU_APP_NAME + "/config-vars",
    setVar: async (G, H) => {
      const I = {
        MqPQR: function (J, K) {
          return J(K);
        },
        zhXpd: function (J, K) {
          return J !== K;
        },
        utBtQ: "off",
        HUEUd: "false",
        OLSrw: function (J, K) {
          return J !== K;
        },
        ynjRb: "null",
        JvfCg: "missing id",
        euCaC: function (J, K) {
          return J === K;
        },
        SBWzf: "eFQvY",
        xjFtV: "NQeDL"
      };
      if (!H) {
        throw new Error(I.JvfCg);
      }
      try {
        const J = {
          body: G
        };
        await aY.patch(b9.heroku.base, J);
      } catch (K) {
        if (I.euCaC(I.SBWzf, I.xjFtV)) {
          const M = I.MqPQR(K, L[M] ?? "").trim().toLowerCase();
          if (!I.zhXpd(I.utBtQ, M) || !I.zhXpd(I.HUEUd, M) || !I.OLSrw("", M)) {
            P[Q] = I.ynjRb;
          }
        } else {
          throw new Error(aX.plugins.heroku.error_prefix.format(K.message));
        }
      }
    },
    getVars: async F => {
      const G = {
        RxFKU: function (H, I, J, K, L) {
          return H(I, J, K, L);
        },
        ziOtP: function (H, I) {
          return H !== I;
        },
        eIgZI: function (H, I, J, K) {
          return H(I, J, K);
        },
        fYMoD: "missing id",
        rBlOF: function (H, I) {
          return H === I;
        },
        vEymN: "tTfWl"
      };
      if (!F) {
        throw new Error(G.fYMoD);
      }
      try {
        return await aY.get(b9.heroku.base);
      } catch (H) {
        if (G.rBlOF(G.vEymN, G.vEymN)) {
          throw new Error(aX.plugins.heroku.error_prefix.format(H.message));
        } else {
          const J = Y.find(([ao]) => ao === ac);
          const K = {
            key: aa,
            value: ab
          };
          if (J) {
            const [, L] = J;
            const M = G.RxFKU(ac, ad, "", L, ae);
            if (G.ziOtP(M, af)) {
              G.eIgZI(ag, ah, L, ai);
            }
            aj.push({
              key: ak,
              value: M
            });
          } else {
            a9.push(K);
          }
        }
      }
    },
    delVar: async (F, G) => {
      const H = {
        uaCic: function (I, J, K, L) {
          return I(J, K, L);
        },
        oMLpw: "missing id",
        ACBfg: function (I, J) {
          return I === J;
        },
        gqZOd: "Nurvd"
      };
      if (!G) {
        throw new Error(H.oMLpw);
      }
      try {
        if (H.ACBfg(H.gqZOd, H.gqZOd)) {
          const I = await aY.get(b9.heroku.base);
          const J = F.trim().toUpperCase();
          if (I[J]) {
            await aY.patch(b9.heroku.base, {
              body: {
                [J]: null
              }
            });
          }
        } else {
          H.uaCic(I, J, "", K);
        }
      } catch (L) {
        throw new Error(aX.plugins.heroku.error_prefix.format(L.message));
      }
    }
  },
  vps: {
    getVars: async function (F, G) {
      const H = {
        jwGOb: function (I, J) {
          return I && J;
        },
        pdyOe: "missing id",
        lCzEF: "../config.env",
        LbGio: function (I, J) {
          return I === J;
        },
        hoPRD: "LSiWH",
        fUTjK: "kGSht",
        MnERt: "../config.json",
        bBOcQ: "utf8",
        eQcmS: function (I, J) {
          return I !== J;
        },
        JAIym: "VqlQB",
        oHGqi: "CnMgt",
        uUtaK: "lnXdE",
        aeLYw: "SECRET_",
        aVrhe: function (I, J, K, L) {
          return I(J, K, L);
        }
      };
      if (H.jwGOb(!F, !G)) {
        throw new Error(H.pdyOe);
      }
      if (!aS.existsSync(aT.join(__dirname, H.lCzEF))) {
        aS.writeFileSync(aT.join(__dirname, H.lCzEF), "{}");
        return {};
      }
      if (b2) {
        if (H.LbGio(H.hoPRD, H.fUTjK)) {
          if (L.includes(M)) {
            return P;
          }
          return Q.split(T)[U] || "";
        } else {
          const J = aT.join(__dirname, H.MnERt);
          const K = JSON.parse(aS.readFileSync(J, H.bBOcQ));
          if (G) {
            return K;
          }
          const L = Object.fromEntries(Object.entries(K).filter(([M]) => !M.startsWith("SECRET_")));
          return L[Object.keys(L)[F]];
        }
      }
      {
        if (H.eQcmS(H.JAIym, H.oHGqi)) {
          const M = aU.parse(aS.readFileSync(aT.join(__dirname, H.lCzEF)));
          if (G) {
            return M;
          }
          const P = {};
          for (const Q in M) {
            if (H.LbGio(H.uUtaK, H.uUtaK)) {
              if (Q.startsWith(H.aeLYw)) {
                continue;
              }
              const T = H.aVrhe(b4, M[Q], F, Q);
              if (T) {
                P[Q] = T;
              }
            } else {
              H = I;
            }
          }
          return P;
        } else {
          throw new H(I.false.message);
        }
      }
    },
    setVar: async function (F, G) {
      const H = {
        ojZxg: function (K, L) {
          return K !== L;
        },
        bkqWB: function (K, L, M, P) {
          return K(L, M, P);
        },
        zsdsC: function (K, L) {
          return K !== L;
        },
        SyzST: "NDWNh",
        uTxbC: function (K, L, M, P) {
          return K(L, M, P);
        },
        rrnmU: function (K, L) {
          return K !== L;
        },
        OwxTE: function (K, L) {
          return K === L;
        },
        LVlkK: "RqMnq",
        oVbKv: "MPnpR",
        msswU: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        lKLcW: "missing id",
        AgKAd: "KzyvQ",
        uecAm: function (K, L) {
          return K === L;
        },
        ejxjL: function (K, L) {
          return K + L;
        },
        VEeAX: function (K, L) {
          return K(L);
        },
        ZyTJl: "../config.json",
        IWCyu: function (K, L) {
          return K !== L;
        },
        nkgrv: "SIdtw",
        KPdgn: "../config.env"
      };
      if (!G) {
        throw new Error(H.lKLcW);
      }
      const I = Object.entries(F);
      const J = await b9.vps.getVars(G, true);
      if (b2) {
        if (H.ojZxg(H.AgKAd, H.AgKAd)) {
          throw new I(J.plugins.heroku.error_prefix.format(K.message));
        } else {
          const L = Object.keys(J);
          if (H.uecAm(undefined, L[G])) {
            L.push("session" + H.ejxjL(H.VEeAX(parseInt, G), 1));
          }
          J[L[G]] ||= {};
          I.forEach(([M, P]) => {
            if (H.zsdsC(H.SyzST, H.SyzST)) {
              if (H.ojZxg(M[P], Q)) {
                H.bkqWB(T, U, W, X);
              }
            } else {
              if (H.zsdsC(J[M], P)) {
                H.uTxbC(b7, M, P, G);
              }
              const T = F[M] ?? J[L[G]][M];
              if (H.ojZxg(T, J[L[G]][M])) {
                J[L[G]][M] = T;
              }
            }
          });
          aS.writeFileSync(aT.join(__dirname, H.ZyTJl), JSON.stringify(J, null, 2));
        }
      } else if (H.IWCyu(H.nkgrv, H.nkgrv)) {
        throw new H(I.false.message);
      } else {
        I.forEach(([Q, T]) => {
          if (H.rrnmU(J[Q], T)) {
            if (H.OwxTE(H.LVlkK, H.oVbKv)) {
              throw new I(J.plugins.heroku.error_prefix.format(K.message));
            } else {
              H.uTxbC(b7, Q, T, G);
              const W = H.msswU(b3, Q, J[Q] || "", T, G);
              J[Q] = W ?? J[Q];
            }
          }
        });
        let P = "";
        for (const [Q, T] of Object.entries(J)) {
          P += Q + " = \"" + T + "\"\n";
        }
        aS.writeFileSync(aT.join(__dirname, H.KPdgn), P.trim());
      }
    },
    delVar: async function (F, G) {
      const H = {
        lAVHF: "missing id",
        ZHxiZ: function (I, J) {
          return I === J;
        },
        uzFdN: "HiNrq",
        sbcCX: "Euvui",
        fOYlz: function (I, J, K) {
          return I(J, K);
        },
        jQAmV: function (I, J, K, L) {
          return I(J, K, L);
        },
        YiBmz: "../config.json",
        sbQUI: function (I, J) {
          return I !== J;
        },
        WaPvr: "cOfUH",
        hUlQH: "ClqgC",
        zoYmN: function (I, J, K) {
          return I(J, K);
        },
        GYUtM: "../config.env"
      };
      if (!G) {
        throw new Error(H.lAVHF);
      }
      if (b2) {
        if (H.ZHxiZ(H.uzFdN, H.sbcCX)) {
          const J = I.apply(J, arguments);
          K = null;
          return J;
        } else {
          const J = await b9.vps.getVars(G);
          const K = Object.keys(J);
          J[F] = H.fOYlz(b5, J[K[G]][F], G);
          H.jQAmV(b7, F, "", G);
          aS.writeFileSync(aT.join(__dirname, H.YiBmz), JSON.stringify(J, null, 2));
        }
      } else {
        const L = await b9.vps.getVars(G);
        if (L[F]) {
          if (H.sbQUI(H.WaPvr, H.hUlQH)) {
            H.jQAmV(b7, F, "", G);
            L[F] = H.zoYmN(b5, L[F], G);
            let M = "";
            for (const P in L) {
              M += P + " = \"" + L[P] + "\"\n";
            }
            aS.writeFileSync(aT.join(__dirname, H.GYUtM), M.trim());
          } else {
            throw new H(I.message);
          }
        }
      }
    }
  },
  fake_vps: {
    setVar: async function (F, G) {
      const H = {
        ixxQv: function (K, L) {
          return K === L;
        },
        aYOrF: "gANCC",
        prmaS: function (K, L) {
          return K !== L;
        },
        lXcuv: function (K, L, M, P) {
          return K(L, M, P);
        }
      };
      const I = Object.entries(F);
      const J = await b9.fake_vps.getVars(G, true);
      I.forEach(([K, L]) => {
        if (H.ixxQv(H.aYOrF, H.aYOrF)) {
          if (H.prmaS(J[K], L)) {
            H.lXcuv(b7, K, L, G);
          }
        } else {
          const P = I.apply(J, arguments);
          K = null;
          return P;
        }
      });
    },
    getVars: async function (F, G) {
      const H = {
        wLdvi: function (J, K, L, M, P) {
          return J(K, L, M, P);
        },
        driLn: function (J, K) {
          return J !== K;
        },
        vtkca: function (J, K, L, M) {
          return J(K, L, M);
        },
        XiGHV: function (J, K) {
          return J !== K;
        },
        kFLih: "zzdKc",
        rDEWo: "wVSSy",
        rMbxx: function (J, K) {
          return J in K;
        },
        SLVxV: "LEVANTER_",
        CdwtV: function (J, K, L, M) {
          return J(K, L, M);
        },
        hGTwK: "You're on a fake VPS environment; data gets erased on reboot. So update envs on your platform settings."
      };
      aP.logger.warn(H.hGTwK);
      const I = Object.keys(process.env).reduce((J, K) => {
        const L = {
          hhukZ: function (M, P, Q, T, U) {
            return H.wLdvi(M, P, Q, T, U);
          },
          NsAAy: function (M, P) {
            return H.driLn(M, P);
          },
          RNXcK: function (M, P, Q, T) {
            return H.vtkca(M, P, Q, T);
          }
        };
        if (H.XiGHV(H.kFLih, H.rDEWo)) {
          const M = process.env[K];
          if (H.rMbxx(K, aP) || b0.includes(K)) {
            J[K] = M;
          } else if (K.startsWith(H.SLVxV)) {
            J[K.replace(H.SLVxV, "")] = M;
          }
          return J;
        } else {
          W = true;
          const Q = L.hhukZ(X, Y, Z.value, a0, a1);
          if (L.NsAAy(Q, a2.value)) {
            a3.value = Q;
            L.RNXcK(a4, a5, a6, a7);
          }
        }
      }, {});
      if (G) {
        return I;
      } else {
        return Object.keys(I).reduce((J, K) => {
          const L = H.CdwtV(b4, I[K], F, K);
          if (L) {
            J[K] = L;
          }
          return J;
        }, {});
      }
    },
    delVar: async function (F, G) {
      const H = {
        Eueiy: function (I, J, K, L) {
          return I(J, K, L);
        }
      };
      H.Eueiy(b7, F, "", G);
    }
  },
  false: {
    message: "Failed detect the Platform, Please enter Heroku or Koyeb or VPS config respectively\nhttps://github.com/lyfe00011/levanter/wiki/platform",
    setVar: () => {
      throw new Error(b9.false.message);
    },
    delVar: () => {
      throw new Error(b9.false.message);
    },
    getVars: () => {
      throw new Error(b9.false.message);
    }
  }
};
async function ba() {
  const I = {
    CZQwH: "https://app.koyeb.com/v1/services",
    bPmWx: function (K, L) {
      return K === L;
    },
    pkRmC: function (K, L) {
      return K === L;
    },
    OlqBt: "koyeb: invalid api_key, please update KOYEB_API"
  };
  const J = I;
  try {
    const K = {
      headers: b9.koyeb.headers
    };
    const L = (await aR.get(J.CZQwH, K)).data.services.filter(T => T.type !== "DATABASE");
    const M = J.bPmWx(1, L.length) ? L[0] : L.find(T => T.name === aP.KOYEB_NAME || T.name === process.env.KOYEB_SERVICE_NAME);
    if (!M) {
      throw new Error("koyeb: app *" + aP.KOYEB_NAME + "* not found, please update KOYEB_NAME");
    }
    const P = M.id;
    const Q = {
      id: P,
      did: M.active_deployment_id
    };
    return Q;
  } catch (T) {
    if (T.response && J.pkRmC(401, T.response.status)) {
      throw new Error(J.OlqBt);
    }
    throw new Error(T.message);
  }
}
async function bb(I) {
  const J = {
    KJKCC: function (L, M) {
      return L === M;
    },
    ynSYz: "sTlSO",
    YLjGa: "ZSBPO",
    TJprs: function (L, M) {
      return L + M;
    },
    fxgaJ: "koyeb: "
  };
  const K = J;
  try {
    const L = {
      headers: b9.koyeb.headers
    };
    const M = await aR.get("https://app.koyeb.com/v1/deployments/" + I, L);
    return M.data.deployment.definition;
  } catch (P) {
    if (K.KJKCC(K.ynSYz, K.YLjGa)) {
      throw new H(I.false.message);
    } else {
      aP.logger.error(K.TJprs(K.fxgaJ, P.message));
      return {
        env: []
      };
    }
  }
}
async function bc(I, J, K) {
  const M = {
    mYCeC: "koyeb"
  };
  try {
    const P = {
      definition: I,
      skip_build: K
    };
    const Q = {
      headers: b9.koyeb.headers
    };
    await aR.patch("https://app.koyeb.com/v1/services/" + J, P, Q);
  } catch (T) {
    throw new Error(T?.response?.data?.code || M.mYCeC);
  }
}
const bd = aP.HEROKU_API_KEY && aP.HEROKU_APP_NAME ? "heroku" : aP.KOYEB_API && aP.KOYEB_NAME ? "koyeb" : aP.RENDER_NAME && aP.RENDER_API_KEY ? "render" : aP.VPS ? aS.existsSync(aT.join(__dirname, "../config.env")) ? "vps" : "fake_vps" : "false";
exports.upKoyeb = async function (F) {
  const G = {
    qJwWy: function (I, J, K, L) {
      return I(J, K, L);
    }
  };
  const H = await b9.koyeb.getVars(F, false, true);
  await G.qJwWy(bc, H.def, H.id, false);
};
exports.updateRender = async G => {
  const H = {
    qedeb: function (K, L) {
      return K === L;
    },
    ccchK: "MUUQG",
    ZOUBt: function (K, L) {
      return K || L;
    },
    zOjmc: "clear"
  };
  const I = H;
  const J = await b9.render.getRenderServices();
  if (!J) {
    throw new Error("render: " + aP.RENDER_NAME + " app not found, please update RENDER_NAME");
  }
  try {
    if (I.qedeb(I.ccchK, I.ccchK)) {
      await aR.post("https://api.render.com/v1/services/" + J + "/deploys", {
        clearCache: I.ZOUBt(G, I.zOjmc)
      }, b9.render.headers);
    } else if (J) {
      const L = P.apply(Q, arguments);
      T = null;
      return L;
    }
  } catch (L) {}
};
const be = ["ANTI_DELETE", "ANTI_EDIT"];
const bf = ["AUTO_STATUS_VIEW", "ANTI_BOT"];
const bg = ["ANTI_BOT_MESSAGE", "ANTISPAM_MSG"];
const bh = G => {
  const H = {
    HWyIM: function (K, L) {
      return K != L;
    },
    LNljg: "object",
    QATyC: function (K, L) {
      return K in L;
    },
    mFkYF: function (K, L) {
      return K(L);
    },
    NrjUR: function (K, L) {
      return K !== L;
    },
    tYqbI: "off",
    HtmGs: function (K, L) {
      return K !== L;
    },
    FfIrN: "false",
    sTRJU: function (K, L) {
      return K !== L;
    },
    cwBRx: "null",
    tVJVu: function (K, L) {
      return K === L;
    },
    MzXlx: function (K, L) {
      return K === L;
    },
    dqXyG: "true",
    JjDxC: function (K, L) {
      return K !== L;
    },
    kaYNu: function (K, L) {
      return K !== L;
    },
    OBODK: function (K, L) {
      return K in L;
    },
    mOyiB: "iOBvj",
    LbQUr: function (K, L) {
      return K(L);
    },
    oEjSv: function (K, L) {
      return K !== L;
    },
    xSQQY: function (K, L) {
      return K !== L;
    },
    hanRy: function (K, L) {
      return K !== L;
    }
  };
  if (!G || H.HWyIM(H.LNljg, typeof G)) {
    return G;
  }
  const I = {
    ...G
  };
  const J = I;
  for (const K of be) {
    if (H.QATyC(K, J)) {
      const L = H.mFkYF(String, J[K] ?? "").trim().toLowerCase();
      if (!H.NrjUR(H.tYqbI, L) || !H.HtmGs(H.FfIrN, L) || !H.sTRJU("", L)) {
        J[K] = H.cwBRx;
      }
    }
  }
  for (const M of bf) {
    if (H.QATyC(M, J)) {
      const P = H.mFkYF(String, J[M] ?? "").trim().toLowerCase();
      if (H.tVJVu("on", P) || H.MzXlx(H.dqXyG, P)) {
        J[M] = H.dqXyG;
      } else if (!H.JjDxC(H.tYqbI, P) || !H.JjDxC(H.cwBRx, P) || !H.HtmGs("", P) || !H.kaYNu(H.FfIrN, P)) {
        J[M] = H.FfIrN;
      }
    }
  }
  for (const Q of bg) {
    if (H.OBODK(Q, J)) {
      if (H.sTRJU(H.mOyiB, H.mOyiB)) {
        const U = L ? function () {
          if (U) {
            const a4 = a0.apply(a1, arguments);
            a2 = null;
            return a4;
          }
        } : function () {};
        U = false;
        return U;
      } else {
        const U = H.LbQUr(String, J[Q] ?? "").trim().toLowerCase();
        if (!H.oEjSv(H.tYqbI, U) || !H.HtmGs(H.cwBRx, U) || !H.xSQQY("", U) || !H.hanRy(H.FfIrN, U)) {
          J[Q] = H.FfIrN;
        }
      }
    }
  }
  return J;
};
exports.normalizeFeatureVars = bh;
const bi = b9[bd].setVar;
exports.setVar = async (F, G) => bi(bh(F), G);
exports.getVars = b9[bd].getVars;
exports.delVar = b9[bd].delVar;
