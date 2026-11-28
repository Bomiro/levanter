const aB = require("cheerio");
const {
  default: aC
} = require("axios");
const aD = require("crypto-js");
const aE = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: aF
} = require("../test/test");
const aG = aF();
const aH = aG == aE;
if (aH) {
  const aI = "qwertyuioplkjhgf";
  function aJ(q) {
    const u = aD.enc.Utf8.parse(aI);
    const v = aD.enc.Utf8.parse(q);
    return aD.AES.encrypt(v, u, {
      mode: aD.mode.ECB,
      padding: aD.pad.Pkcs7
    }).ciphertext.toString(aD.enc.Hex);
  }
  function aK(...q) {
    const u = {
      KZiNM: function (w, z) {
        return w !== z;
      },
      SZSiK: function (w, z) {
        return w + z;
      },
      wvqEe: function (w, z) {
        return w * z;
      },
      lxjjC: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
      AGIvD: function (w, z) {
        return w > z;
      },
      fTQou: function (w, z) {
        return w % z;
      },
      RAfOv: function (w, z) {
        return w / z;
      },
      CifnW: function (w, z) {
        return w - z;
      },
      nexrd: function (w, z) {
        return w || z;
      },
      wbnph: function (w, z) {
        return w < z;
      },
      VxAas: function (w, z) {
        return w !== z;
      },
      YiiAa: function (w, z) {
        return w < z;
      },
      doGXr: function (w, x, y, z) {
        return w(x, y, z);
      },
      jJdgG: function (w, x) {
        return w(x);
      }
    };
    function v(w, x, y) {
      const z = {
        kxQlT: function (F, G) {
          return u.KZiNM(F, G);
        },
        qCztq: function (F, G) {
          return u.SZSiK(F, G);
        },
        aExLj: function (F, G) {
          return u.wvqEe(F, G);
        }
      };
      const A = u.lxjjC.split("");
      const B = A.slice(0, x);
      const C = A.slice(0, y);
      let D = w.split("").reverse().reduce(function (F, G, H) {
        if (z.kxQlT(-1, B.indexOf(G))) {
          return z.qCztq(F, z.aExLj(B.indexOf(G), Math.pow(x, H)));
        }
      }, 0);
      let E = "";
      while (u.AGIvD(D, 0)) {
        E = u.SZSiK(C[u.fTQou(D, y)], E);
        D = u.RAfOv(u.CifnW(D, u.fTQou(D, y)), y);
      }
      return u.nexrd(E, "0");
    }
    return function (w, x, y, z, A, B) {
      B = "";
      for (let C = 0, D = w.length; u.wbnph(C, D); C++) {
        let E = "";
        while (u.VxAas(w[C], y[A])) {
          E += w[C];
          C++;
        }
        for (let F = 0; u.YiiAa(F, y.length); F++) {
          E = E.replace(new RegExp(y[F], "g"), F.toString());
        }
        B += String.fromCharCode(u.CifnW(u.doGXr(v, E, A, 10), z));
      }
      return u.jJdgG(decodeURIComponent, u.jJdgG(encodeURIComponent, B));
    }(...q);
  }
  const aL = {
    dl13: async q => {
      const u = {
        PuGwt: "https://api.videodropper.app/allinone",
        GqqXZ: "*/*",
        KgHUy: "en-GB,en;q=0.9",
        GSRPA: "u=1, i",
        SzfgR: "\"Not)A;Brand\";v=\"99\", \"Google Chrome\";v=\"127\", \"Chromium\";v=\"127\"",
        vfGPC: "\"Linux\"",
        xNThQ: "empty",
        VZArn: "cors",
        rAXFR: "cross-site",
        lgWiH: function (v, w) {
          return v(w);
        },
        EuvhW: "https://instavideosave.net/",
        NpiUh: "strict-origin-when-cross-origin",
        LOwZO: function (v, w) {
          return v in w;
        },
        dUWSJ: "image",
        LNohw: function (v, w) {
          return v in w;
        },
        WTxNW: "video"
      };
      try {
        const {
          data: v
        } = await aC.get(u.PuGwt, {
          headers: {
            accept: u.GqqXZ,
            "accept-language": u.KgHUy,
            priority: u.GSRPA,
            "sec-ch-ua": u.SzfgR,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": u.vfGPC,
            "sec-fetch-dest": u.xNThQ,
            "sec-fetch-mode": u.VZArn,
            "sec-fetch-site": u.rAXFR,
            url: u.lgWiH(aJ, q),
            Referer: u.EuvhW,
            "Referrer-Policy": u.NpiUh
          }
        });
        const w = [];
        if (u.LOwZO(u.dUWSJ, v)) {
          for (const x of v.image) {
            w.push(x);
          }
        }
        if (u.LNohw(u.WTxNW, v)) {
          for (const y of v.video) {
            w.push(y.video);
          }
        }
        return w;
      } catch (z) {
        return [];
      }
    },
    dl1: async q => {
      const u = {
        RuQMO: function (v, w) {
          return v(w);
        },
        gLuVO: ".download-items__btn > a[href]",
        xpQTJ: "href",
        SFXWL: "url",
        jJWyU: "action",
        LTPky: "post",
        CgFGl: "https://snapsave.app/action.php?lang=en",
        NeuTM: "application/x-www-form-urlencoded",
        AvsoL: "https://snapsave.app",
        oiknk: "https://snapsave.app/",
        mfaLX: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.93 Safari/537.36",
        uAMPJ: function (v, ...w) {
          return v(...w);
        },
        NsmWH: "))</script>",
        fwlTx: "decodeURIComponent(escape(r))}(",
        QJsHo: "(\"download-section\").innerHTML = \"",
        xLvoS: "\"; parent.document.getElementById(\"inputData\").remove();",
        RlLtO: "</style><section class=\\\"section\\\">",
        rLqlf: "</section>",
        ccrCD: "div.download-items__btn"
      };
      try {
        const v = [];
        const w = new URLSearchParams();
        w.append(u.SFXWL, q);
        w.append(u.jJWyU, u.LTPky);
        const {
          data: x
        } = await aC.post(u.CgFGl, w, {
          headers: {
            "content-type": u.NeuTM,
            origin: u.AvsoL,
            referer: u.oiknk,
            "user-agent": u.mfaLX
          }
        });
        const y = u.uAMPJ(aK, ...x.split(u.NsmWH)[0].split(u.fwlTx)[1].split(",").map(B => B.replace(/^"/, "").replace(/"$/, "").trim()));
        const z = y.split(u.QJsHo)[1]?.split(u.xLvoS)[0]?.split(u.RlLtO)[1]?.split(u.rLqlf)[0]?.replace(/\\(\\)?/g, "") || "";
        const A = aB.load(z);
        u.RuQMO(A, u.ccrCD).each(function () {
          let B = u.RuQMO(A, this).find(u.gLuVO).attr(u.xpQTJ);
          if (B) {
            v.push(B);
          }
        });
        return v;
      } catch (B) {
        return [];
      }
    },
    dl2: async q => {
      const u = {
        onlcU: function (v, w) {
          return v(w);
        },
        uywbw: "href",
        KZuhU: "http",
        amPQt: function (v, w) {
          return v !== w;
        },
        elaGA: function (v, w) {
          return v + w;
        },
        Sygnh: function (v, w) {
          return v * w;
        },
        blwTS: function (v, w) {
          return v === w;
        },
        uPlNF: "wGmoK",
        aPruC: function (v, w) {
          return v(w);
        },
        sJnZl: "https://api.downloadgram.org/media",
        enDXK: "*/*",
        sdeuJ: "en-GB,en;q=0.9",
        jdqAa: "no-cache",
        AmSIL: "application/x-www-form-urlencoded",
        URvku: "u=1, i",
        CLKHr: "\"Chromium\";v=\"146\", \"Not-A.Brand\";v=\"24\", \"Google Chrome\";v=\"146\"",
        LzaxH: "\"Windows\"",
        IuuYz: "empty",
        tAzor: "cors",
        jBfow: "same-site",
        Ogvyd: "https://downloadgram.org/",
        pQHJc: "['innerHTML']='",
        gYUjv: "',downloadMore()",
        nGskD: function (v, w) {
          return v(w);
        }
      };
      try {
        if (u.blwTS(u.uPlNF, u.uPlNF)) {
          const v = u.aPruC(encodeURIComponent, q);
          const {
            data: w
          } = await aC.post(u.sJnZl, "url=" + v + "&v=3&lang=en", {
            headers: {
              accept: u.enDXK,
              "accept-language": u.sdeuJ,
              "cache-control": u.jdqAa,
              "content-type": u.AmSIL,
              pragma: u.jdqAa,
              priority: u.URvku,
              "sec-ch-ua": u.CLKHr,
              "sec-ch-ua-mobile": "?0",
              "sec-ch-ua-platform": u.LzaxH,
              "sec-fetch-dest": u.IuuYz,
              "sec-fetch-mode": u.tAzor,
              "sec-fetch-site": u.jBfow,
              Referer: u.Ogvyd
            }
          });
          const x = (w.split(u.pQHJc)[1]?.split(u.gYUjv)[0] || "").replace(/\\x20/g, " ").replace(/\\x22/g, "\"").replace(/\\'/g, "'");
          const y = aB.load(x);
          const z = [];
          u.nGskD(y, "a").each(function () {
            const A = u.onlcU(y, this).attr(u.uywbw);
            if (A && A.startsWith(u.KZuhU)) {
              z.push(A);
            }
          });
          return z;
        } else if (u.amPQt(-1, B.indexOf(C))) {
          return u.elaGA(D, u.Sygnh(E.indexOf(F), G.pow(H, I)));
        }
      } catch (B) {
        return [];
      }
    },
    dl4: async q => {
      const u = {
        pzuuh: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
        uLBAM: function (v, w) {
          return v > w;
        },
        DRdzf: function (v, w) {
          return v + w;
        },
        BYMUu: function (v, w) {
          return v % w;
        },
        WgzUv: function (v, w) {
          return v / w;
        },
        UaLbq: function (v, w) {
          return v - w;
        },
        qOpqg: function (v, w) {
          return v || w;
        },
        wiXJz: function (v, w) {
          return v !== w;
        },
        mHFRQ: function (v, w) {
          return v * w;
        },
        LFIpc: function (v, w) {
          return v !== w;
        },
        TnnEn: "XNPAW",
        CGyGS: function (v, w) {
          return v(w);
        },
        KcPjU: "href",
        CmHIA: "http",
        xiEzf: function (v, w) {
          return v(w);
        },
        jkmyZ: "https://api.downloadgram.app/media",
        PqsaF: "application/x-www-form-urlencoded",
        AfQFR: "\"Chromium\";v=\"146\", \"Not-A.Brand\";v=\"24\", \"Google Chrome\";v=\"146\"",
        bfmwS: "\"Windows\"",
        wKwCg: "https://www.downloadgram.app/",
        wpvmM: "['innerHTML']='",
        JOGvh: "',document[",
        rxfUi: "',downloadMore(",
        MjizS: "',showAd(",
        dAVaD: function (v, w) {
          return v(w);
        },
        zcheq: "oJKrR"
      };
      try {
        const v = u.xiEzf(encodeURIComponent, q);
        const {
          data: w
        } = await aC.post(u.jkmyZ, "url=" + v + "&lang=en", {
          headers: {
            "content-type": u.PqsaF,
            "sec-ch-ua": u.AfQFR,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": u.bfmwS,
            Referer: u.wKwCg
          }
        });
        let x = w.split(u.wpvmM)[1] || "";
        if (x.includes(u.JOGvh)) {
          x = x.split(u.JOGvh)[0];
        } else if (x.includes(u.rxfUi)) {
          x = x.split(u.rxfUi)[0];
        } else if (x.includes(u.MjizS)) {
          x = x.split(u.MjizS)[0];
        }
        const y = x.replace(/\\x20/g, " ").replace(/\\x22/g, "\"").replace(/\\'/g, "'");
        const z = aB.load(y);
        const A = [];
        u.dAVaD(z, "a").each(function () {
          const B = {
            awDwi: function (C, D) {
              return u.wiXJz(C, D);
            },
            LQnEZ: function (C, D) {
              return u.DRdzf(C, D);
            },
            HttOX: function (C, D) {
              return u.mHFRQ(C, D);
            }
          };
          if (u.LFIpc(u.TnnEn, u.TnnEn)) {
            const D = u.pzuuh.split("");
            const E = D.slice(0, B);
            const F = D.slice(0, C);
            let G = D.split("").reverse().reduce(function (R, S, T) {
              if (B.awDwi(-1, E.indexOf(S))) {
                return B.LQnEZ(R, B.HttOX(E.indexOf(S), D.pow(E, T)));
              }
            }, 0);
            let H = "";
            while (u.uLBAM(G, 0)) {
              H = u.DRdzf(F[u.BYMUu(G, G)], H);
              G = u.WgzUv(u.UaLbq(G, u.BYMUu(G, H)), I);
            }
            return u.qOpqg(H, "0");
          } else {
            const D = u.CGyGS(z, this).attr(u.KcPjU);
            if (D && D.startsWith(u.CmHIA)) {
              A.push(D);
            }
          }
        });
        return A;
      } catch (B) {
        if (u.LFIpc(u.zcheq, u.zcheq)) {
          return [];
        } else {
          return [];
        }
      }
    }
  };
  const aM = /(https?:\/\/(?:www\.)?instagram\.com\/(?:.*\/|)(reel|p|tv)\/([-_0-9A-Za-z]+))/;
  exports.instagram = async u => {
    const v = {
      VACRz: function (z, A) {
        return z > A;
      },
      kJiRC: function (z, A) {
        return z > A;
      }
    };
    const w = v;
    u = u.split("?")[0];
    const x = aM.exec(u);
    if (!x) {
      return [];
    }
    if (w.VACRz(x[3].length, 11)) {
      return 301;
    }
    u = "https://www.instagram.com/" + x[2] + "/" + x[3] + "/";
    for (const y in aL) {
      try {
        const z = await aL[y](u);
        if (z && w.kJiRC(z.length, 0)) {
          return z;
        }
      } catch (A) {}
    }
    return [];
  };
}
