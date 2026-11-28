const {
  loadBaileys: Z
} = require("./baileys");
let a0;
const a1 = require("fs-extra");
const a2 = require("path");
const a3 = require("./config");
const {
  getMessage: a4,
  setMessage: a5
} = require("./db");
const {
  getBuffer: a6
} = require("./fetch");
const {
  isUrl: a7,
  genHydratedButtons: a8,
  store: a9
} = require("./utils");
const aa = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: ab
} = require("./test/test");
const ac = ab();
const ad = ac == aa;
if (ad) {
  const ae = z => (z.match(/#button\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace(/#/, ""));
  exports.getButtons = ae;
  const af = z => (z.match(/#ubutton\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace("#", ""));
  exports.getUrlButtons = af;
  const ag = z => (z.match(/#cbutton\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace("#", ""));
  exports.getCallButtons = ag;
  const ah = z => (z.match(/#num\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace("#", ""));
  exports.getBunNums = ah;
  const ai = z => (z.match(/#url\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace("#", ""));
  exports.getBunUrls = ai;
  const aj = z => (z.match(/#header\\(.|\n)*?#/gm) || []).map(A => A.split("\\")[1].replace("#", ""));
  exports.getHeader = aj;
  const ak = async (D, E, F, G, H) => {
    const I = {
      wXYmD: function (aq) {
        return aq();
      },
      rQdGr: function (aq, ar) {
        return aq(ar);
      },
      vsTAv: function (aq, ar) {
        return aq(ar);
      },
      GZdDL: function (aq, ar) {
        return aq > ar;
      },
      eUIbA: function (aq, ar) {
        return aq > ar;
      },
      NfPIG: function (aq, ar) {
        return aq < ar;
      },
      rWWeN: function (aq, ar) {
        return aq < ar;
      },
      lcDAk: function (aq, ar) {
        return aq < ar;
      },
      jlMZg: function (aq, ar, as, at) {
        return aq(ar, as, at);
      },
      OcsEd: "template",
      ahnnB: function (aq, ar, as) {
        return aq(ar, as);
      },
      IpFMr: function (aq, ar) {
        return aq == ar;
      },
      MYWar: "video",
      QKjhq: "button",
      aLdFL: function (aq, ar) {
        return aq == ar;
      },
      hXAqA: "image",
      fbABT: function (aq, ar) {
        return aq == ar;
      },
      alBgY: function (aq, ar) {
        return aq == ar;
      }
    };
    let J = false;
    let K = "";
    let L = "";
    let N = {};
    const O = [];
    const P = {};
    const Q = {
      mentionedJid: [F]
    };
    a0 ||= (await I.wXYmD(Z)).prepareWAMessageMedia;
    if (/&mention/.test(E)) {
      P.contextInfo = Q;
      E = E.replace(/&mention/g, "@" + F.split("@")[0]);
    }
    const R = I.rQdGr(ae, E);
    const S = I.rQdGr(aj, E);
    const T = I.vsTAv(af, E);
    const an = I.rQdGr(ai, E);
    const ao = I.vsTAv(ag, E);
    const ap = I.rQdGr(ah, E);
    if (I.GZdDL(T.length, 0) && I.GZdDL(an.length, 0) || I.eUIbA(ao.length, 0) && I.eUIbA(ap.length, 0)) {
      J = true;
      const aq = [];
      for (let ar = 0; I.NfPIG(ar, T.length); ar++) {
        E = E.replace("#ubutton\\" + T[ar] + "#", "").trim().replace("#url\\" + an[ar] + "#", "").trim();
        aq.push({
          urlButton: {
            text: T[ar],
            url: an[ar]
          }
        });
      }
      for (let as = 0; I.rWWeN(as, ao.length); as++) {
        E = E.replace("#cbutton\\" + ao[as] + "#", "").trim().replace("#num\\" + ap[as] + "#", "").trim();
        aq.push({
          callButton: {
            text: ao[as],
            number: ap[as]
          }
        });
      }
      for (let at = 0; I.lcDAk(at, R.length); at++) {
        E = E.replace("#button\\" + R[at] + "#", "").trim();
        aq.push({
          button: {
            text: R[at],
            id: R[at]
          }
        });
      }
      if (I.eUIbA(S.length, 0)) {
        E = E.replace("#header\\" + S[0] + "#", "").trim();
      }
      L = await I.jlMZg(a8, aq, E, S);
      K = I.OcsEd;
      if (/image|video/.test(G)) {
        const au = {
          upload: H.waUploadToServer
        };
        const av = await I.ahnnB(a0, {
          [G]: D,
          gifPlayback: I.IpFMr(I.MYWar, G)
        }, au);
        N = av.videoMessage || av.imageMessage;
        if (av.videoMessage) {
          L.videoMessage = N;
        } else {
          L.imageMessage = N;
        }
      }
    } else if (I.eUIbA(R.length, 0) && I.GZdDL(S.length, 0)) {
      K = I.QKjhq;
      J = true;
      R.forEach(ax => O.push({
        buttonId: ax,
        buttonText: {
          displayText: ax
        },
        type: 1
      }));
      for (const ax of R) {
        E = E.replace("#button\\" + ax + "#", "").trim();
      }
      const aw = {
        contentText: (E = E.replace("#header\\" + S[0] + "#", "").trim()).trim(),
        footerText: S[0],
        buttons: O,
        headerType: I.aLdFL(I.hXAqA, G) ? 4 : I.fbABT(I.MYWar, G) ? 5 : 1
      };
      if (/image|video/.test(G)) {
        const ay = {
          upload: H.waUploadToServer
        };
        const az = await I.ahnnB(a0, {
          [G]: D,
          gifPlayback: I.IpFMr(I.MYWar, G)
        }, ay);
        N = az.videoMessage || az.imageMessage;
        if (az.videoMessage) {
          aw.videoMessage = N;
        } else {
          aw.imageMessage = N;
        }
      }
      L = aw;
    }
    P.gifPlayback = I.alBgY(I.MYWar, G);
    if (!J && /image|video/.test(G)) {
      L = D;
      K = G;
      P.caption = E.trim();
    }
    L ||= E.trim();
    return {
      msg: L,
      options: P,
      type: K
    };
  };
  exports.genGreetings = ak;
  exports.greetingsPreview = async (z, A, B) => {
    const C = {
      pxCrA: function (I, J, K, L) {
        return I(J, K, L);
      },
      alySq: function (I, J) {
        return I(J);
      },
      XOLZs: function (I, J) {
        return I || J;
      },
      ikKIi: "http",
      kHNqW: function (I, J) {
        return I === J;
      },
      fyuRP: "UKXaM",
      oIDUJ: "eDXSm",
      ofegL: "&desc",
      JuHuB: "&name",
      rMYIc: "&size",
      jqrxG: "&pp",
      OOCEZ: "image",
      PAlnL: function (I, J) {
        return I(J);
      },
      ayPno: function (I, J, K, L, M) {
        return I(J, K, L, M);
      },
      MDSSS: "text",
      MvqgR: "video",
      AlEuY: function (I, J, K, L, M, N) {
        return I(J, K, L, M, N);
      }
    };
    const D = await C.pxCrA(a4, z.jid, A, B);
    if (!D) {
      return false;
    }
    let E = D.message;
    let F = C.alySq(a7, E);
    const G = /&pp/.test(E);
    F = !C.XOLZs(G, !F) && !!F.startsWith(C.ikKIi) && F;
    if (/&desc|&name|&size/.test(E)) {
      if (C.kHNqW(C.fyuRP, C.oIDUJ)) {
        if (D) {
          const J = H.apply(I, arguments);
          J = null;
          return J;
        }
      } else {
        const J = await a3[B].fetchGroupMetadata(z.jid);
        if (J) {
          const {
            participants: K,
            subject: L,
            desc: M
          } = J;
          E = E.replace(C.ofegL, M?.toString() || "").replace(C.JuHuB, L).replace(C.rMYIc, K.length);
        }
      }
    }
    if (G) {
      E = E.replace(C.jqrxG, "");
      try {
        F = await z.client.profilePictureUrl(z.participant, C.OOCEZ);
      } catch (N) {}
    }
    const H = F && (await C.PAlnL(a6, F));
    if (!A && H?.buffer) {
      await C.ayPno(a5, D.chat, H?.type || C.MDSSS, D.message, D.enabled);
    }
    if ([C.MvqgR, C.OOCEZ].includes(H?.type)) {
      E = E.replace(F, "");
    }
    return await C.AlEuY(ak, H?.buffer, E, z.participant, H?.type || C.MDSSS, z.client);
  };
  exports.enableGreetings = async (z, A, B, C) => {
    const D = {
      kNwbt: function (G, H, I, J) {
        return G(H, I, J);
      },
      dnpiY: function (G, H, I, J, K, L) {
        return G(H, I, J, K, L);
      },
      YJxFn: function (G, H) {
        return G == H;
      }
    };
    const {
      message: E,
      type: F
    } = await D.kNwbt(a4, z, A, C);
    return await D.dnpiY(a5, z, F, E, D.YJxFn("on", B), C);
  };
  const am = {
    welcome: "welFolder",
    goodbye: "goodFolder",
    banbye: "banFolder"
  };
  exports.clearGreetings = (B, C) => {
    const D = {
      kmyhQ: "../media",
      kKXkM: function (H, I) {
        return H !== I;
      },
      WfESl: "hhmkj"
    };
    const E = D;
    const F = a2.join(__dirname, E.kmyhQ, am[C]);
    const G = a1.readdirSync(F).find(H => H.startsWith(B));
    if (G) {
      if (E.kKXkM(E.WfESl, E.WfESl)) {
        const I = H.join(I, E.kmyhQ, J[K]);
        const J = L.readdirSync(I).find(an => an.startsWith(P));
        if (J) {
          const K = P.join(I, J);
          const L = {
            force: true
          };
          Q.rmSync(K, L);
        }
      } else {
        const I = a2.join(F, G);
        const J = {
          force: true
        };
        a1.rmSync(I, J);
      }
    }
  };
}
