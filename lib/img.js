const Z = require("cheerio");
const a0 = "http://images.google.com/search";
const a1 = [".jpg", ".jpeg", ".png"];
const a2 = /\["https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)"/gm;
const a3 = b => b.replace(/\"|\[/g, "");
const a4 = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const a5 = b => /\.\w{3,4}($|\?)/.test(b) && !b.includes(".html") && !b.includes(".svg");
const {
  iChecker: a6
} = require("./test/test");
const {
  default: a7
} = require("axios");
const a8 = a6();
const a9 = a8 == a4;
const aa = {
  accept: "text/html",
  "accept-encoding": "gzip, deflate",
  "accept-language": "en-US,en",
  referer: "https://www.google.com/",
  "upgrade-insecure-requests": 1,
  "user-agent": "Mozilla/5.0 (Linux; Android 12; SAMSUNG SM-S908B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/17.0 Chrome/96.0.4664.104 Mobile Safari/537.36"
};
if (a9) {
  async function ab(v) {
    const w = {
      GxSBA: function (z, A) {
        return z === A;
      },
      rRzwS: "Tvmte",
      JbvlT: "kXBHq",
      MXEhb: "dIsFd",
      zkgtV: "KiOhf",
      lokuQ: "(((.+)+)+)+$",
      WLJTd: function (z, A) {
        return z(A);
      },
      jiiwD: function (z, A) {
        return z(A);
      },
      FPQJP: function (z, A, B) {
        return z(A, B);
      },
      vpgMS: function (z) {
        return z();
      },
      zyAwK: "searchTerm is missing.",
      JBKBv: function (z, A) {
        return z === A;
      },
      nBXQV: "UxTgF",
      OHyum: "vQUxs",
      NvGeD: "text/html",
      WfqTR: "gzip, deflate",
      lCCWV: "en-US,en",
      yuCbR: "https://www.google.com/",
      lvwtH: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/101.0.0.0 Safari/537.36",
      qbrBN: "script",
      XrnVi: function (z, A) {
        return z !== A;
      },
      RvNGX: "xFnAU"
    };
    const x = function () {
      const z = {
        fRTwu: function (B, C) {
          return w.GxSBA(B, C);
        },
        pTCMT: w.rRzwS,
        eUJbM: w.JbvlT,
        rYjHq: w.MXEhb,
        gYeGS: w.zkgtV
      };
      let A = true;
      return function (B, C) {
        if (z.fRTwu(z.rYjHq, z.gYeGS)) {
          const E = x ? function () {
            if (E) {
              const L = H.apply(I, arguments);
              J = null;
              return L;
            }
          } : function () {};
          C = false;
          return E;
        } else {
          const E = A ? function () {
            if (z.fRTwu(z.pTCMT, z.eUJbM)) {
              const G = q.apply(v, arguments);
              w = null;
              return G;
            } else if (C) {
              const G = C.apply(B, arguments);
              C = null;
              return G;
            }
          } : function () {};
          A = false;
          return E;
        }
      };
    }();
    const y = w.FPQJP(x, this, function () {
      return y.toString().search(w.lokuQ).toString().constructor(y).search(w.lokuQ);
    });
    w.vpgMS(y);
    if (!v) {
      throw new TypeError(w.zyAwK);
    }
    try {
      if (w.JBKBv(w.nBXQV, w.OHyum)) {
        if (v) {
          const A = z.apply(A, arguments);
          B = null;
          return A;
        }
      } else {
        const A = {
          accept: w.NvGeD,
          "accept-encoding": w.WfqTR,
          "accept-language": w.lCCWV,
          referer: w.yuCbR,
          "upgrade-insecure-requests": 1,
          "user-agent": w.lvwtH
        };
        const B = {
          headers: A
        };
        const C = a0 + "?tbm=isch&q=" + v;
        const {
          data: D
        } = await a7.get(C, B).catch(() => {});
        const E = Z.load(D)(w.qbrBN);
        const F = [];
        const G = [];
        for (const H of E) {
          if (H.children?.length) {
            const I = H.children[0].data;
            if (a1.some(J => I.toLowerCase().includes(J))) {
              F.push(I);
            }
          }
        }
        for (const J of F) {
          J.match(a2)?.map(K => {
            const L = w.WLJTd(a3, K);
            if (L && w.jiiwD(a5, L) && !/gstatic\.com|encrypted-/.test(L)) {
              G.push(L);
            }
          });
        }
        return G;
      }
    } catch (K) {
      if (w.XrnVi(w.RvNGX, w.RvNGX)) {
        if (v) {
          const M = z.apply(A, arguments);
          B = null;
          return M;
        }
      } else {
        throw new Error(K);
      }
    }
  }
  async function ac(q) {
    const v = {
      fCMzv: function (z, A) {
        return z !== A;
      },
      TAwln: "BSLIg",
      IwncI: "AVSRw",
      sJqdH: function (y, z) {
        return y(z);
      },
      hvBus: function (z, A) {
        return z + A;
      },
      gjQsc: "return (function() ",
      ddAnZ: "{}.constructor(\"return this\")( )",
      ACJpd: function (y) {
        return y();
      },
      afVtK: "log",
      aAbzT: "warn",
      AuGFO: "info",
      fEntR: "error",
      FLrlg: "exception",
      oTfrE: "table",
      MnXmt: "trace",
      RyvTj: function (z, A) {
        return z < A;
      },
      ApMFx: function (z, A) {
        return z === A;
      },
      gYErJ: "Gaani",
      LQYET: function (y, z) {
        return y(z);
      },
      crmXj: function (z, A) {
        return z + A;
      },
      tZvEq: function (z, A) {
        return z + A;
      },
      nAOJA: function (y) {
        return y();
      },
      LPNMz: function (z, A) {
        return z < A;
      },
      slzXf: function (y, z, A) {
        return y(z, A);
      },
      yktKC: function (z, A) {
        return z !== A;
      },
      RwmPQ: "JoPkm",
      Qvgjj: "yDYNvb",
      zeoHY: "MUxGbd yDYNvb",
      zYpRw: "C8nzq BmP5tf",
      ijmZF: "yUTMj MBeuO ynAwRc gsrt PpBGzd YcUVQe",
      nilKJ: "PpBGzd YcUVQe",
      mPlhh: "yUTMj MBeuO",
      usSIT: "ynAwRc gsrt PpBGzd",
      pAEbN: "a.C8nzq.BmP5tf",
      OXALd: "WvcIX",
      KoXwz: "saDxg"
    };
    const w = function () {
      const y = {
        UUwwf: function (z, A) {
          return v.fCMzv(z, A);
        },
        TToTl: v.TAwln
      };
      if (v.fCMzv(v.IwncI, v.IwncI)) {
        const A = q.apply(v, arguments);
        w = null;
        return A;
      } else {
        let A = true;
        return function (B, C) {
          const D = {
            qVvvn: function (F, G) {
              return y.UUwwf(F, G);
            },
            HskVO: y.TToTl
          };
          const E = A ? function () {
            if (C) {
              if (D.qVvvn(D.HskVO, D.HskVO)) {
                throw new m(q);
              } else {
                const G = C.apply(B, arguments);
                C = null;
                return G;
              }
            }
          } : function () {};
          A = false;
          return E;
        };
      }
    }();
    const x = v.slzXf(w, this, function () {
      const y = {
        JFwjs: function (C, D) {
          return v.sJqdH(C, D);
        },
        JNriy: function (C, D) {
          return v.hvBus(C, D);
        },
        RdWXC: v.gjQsc,
        UbDNc: v.ddAnZ,
        YuSul: function (C) {
          return v.ACJpd(C);
        },
        HrPuE: v.afVtK,
        VumbW: v.aAbzT,
        Gwoba: v.AuGFO,
        xROGl: v.fEntR,
        KuILD: v.FLrlg,
        RIMUW: v.oTfrE,
        AIqYE: v.MnXmt,
        XRyof: function (C, D) {
          return v.RyvTj(C, D);
        }
      };
      let z;
      try {
        if (v.ApMFx(v.gYErJ, v.gYErJ)) {
          const C = v.LQYET(Function, v.crmXj(v.tZvEq(v.gjQsc, v.ddAnZ), ");"));
          z = v.nAOJA(C);
        } else {
          let E;
          try {
            const H = jRPFQE.JFwjs(D, jRPFQE.JNriy(jRPFQE.JNriy(jRPFQE.RdWXC, jRPFQE.UbDNc), ");"));
            E = jRPFQE.YuSul(H);
          } catch (I) {
            E = F;
          }
          const F = E.console = E.console || {};
          const G = [jRPFQE.HrPuE, jRPFQE.VumbW, jRPFQE.Gwoba, jRPFQE.xROGl, jRPFQE.KuILD, jRPFQE.RIMUW, jRPFQE.AIqYE];
          for (let J = 0; jRPFQE.XRyof(J, G.length); J++) {
            const K = K.constructor.prototype.bind(L);
            const L = G[J];
            const M = F[L] || K;
            K.__proto__ = M.bind(N);
            K.toString = M.toString.bind(M);
            F[L] = K;
          }
        }
      } catch (E) {
        z = window;
      }
      const A = z.console = z.console || {};
      const B = [v.afVtK, v.aAbzT, v.AuGFO, v.fEntR, v.FLrlg, v.oTfrE, v.MnXmt];
      for (let F = 0; v.LPNMz(F, B.length); F++) {
        const G = w.constructor.prototype.bind(w);
        const H = B[F];
        const I = A[H] || G;
        G.__proto__ = w.bind(w);
        G.toString = I.toString.bind(I);
        A[H] = G;
      }
    });
    v.ACJpd(x);
    try {
      if (v.yktKC(v.RwmPQ, v.RwmPQ)) {
        const z = x ? function () {
          if (z) {
            const L = H.apply(I, arguments);
            J = null;
            return L;
          }
        } : function () {};
        C = false;
        return z;
      } else {
        const z = {
          headers: aa
        };
        const A = await a7.get("https://www.google.com/searchbyimage?image_url=" + q, z);
        const B = Z.load(A.data.replace(/N6jJud MUxGbd lyLwlc/g, "").replace(/YjtGef ExmHv MUxGbd/g, "").replace(/MUxGbd lyLwlc aLF0Z/g, "").replace(/yDYNvb lEBKkf/g, v.Qvgjj).replace(/VwiC3b MUxGbd yDYNvb/g, v.zeoHY).replace(/cz3goc BmP5tf/g, v.zYpRw).replace(/yUTMj MBeuO ynAwRc PpBGzd YcUVQe/g, v.ijmZF).replace(/oewGkc LeUQr/g, v.nilKJ).replace(/q8U8x MBeuO/g, v.mPlhh).replace(/ynAwRc PpBGzd/g, v.usSIT));
        return v.LQYET(B, v.pAEbN).map((C, D) => B(D).attr("href")).get();
      }
    } catch (C) {
      if (v.yktKC(v.OXALd, v.KoXwz)) {
        return [];
      } else {
        const E = z.constructor.prototype.bind(A);
        const F = B[C];
        const G = D[F] || E;
        E.__proto__ = E.bind(F);
        E.toString = G.toString.bind(G);
        G[F] = E;
      }
    }
  }
  exports.img = async (b, f) => f ? await ac(b) : await ab(b);
}
