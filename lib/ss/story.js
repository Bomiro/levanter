const ax = require("axios");
const ay = require("cheerio");
const az = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: aA
} = require("../test/test");
const aB = aA();
const aC = aB == az;
const aD = require("form-data");
function aE(...l) {
  const m = {
    lryIQ: function (p, q) {
      return p === q;
    },
    iKvkC: "LGLFo",
    hACRy: "OERUd",
    OwtDl: function (p, q) {
      return p !== q;
    },
    vKMHI: function (p, q) {
      return p + q;
    },
    CiKdq: function (p, q) {
      return p * q;
    },
    cyjep: function (p, q) {
      return p === q;
    },
    tIwJw: "oYkkG",
    tNZWK: "OZyqf",
    XRTPw: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
    bpPGI: function (p, q) {
      return p > q;
    },
    YxdIW: function (p, q) {
      return p + q;
    },
    iOpNf: function (p, q) {
      return p % q;
    },
    gcEbc: function (p, q) {
      return p / q;
    },
    syVIX: function (p, q) {
      return p - q;
    },
    FWRMK: function (p, q) {
      return p % q;
    },
    rBJaL: function (p, q) {
      return p || q;
    },
    UbKcq: function (p, q) {
      return p(q);
    },
    SznHh: ".download-items__btn > a[href]",
    tmQbO: "href",
    LGofZ: function (p, q) {
      return p !== q;
    },
    icxuT: "MvTLf",
    tpzqB: function (p, q) {
      return p < q;
    },
    jiQMC: function (p, q, u, v) {
      return p(q, u, v);
    },
    jvBYp: function (p, q) {
      return p(q);
    },
    enXgl: function (p, q) {
      return p(q);
    }
  };
  function o(p, q, u) {
    if (m.cyjep(m.tIwJw, m.tNZWK)) {
      return [];
    } else {
      const w = m.XRTPw.split("");
      const x = w.slice(0, q);
      const y = w.slice(0, u);
      let z = p.split("").reverse().reduce(function (B, C, D) {
        if (m.lryIQ(m.iKvkC, m.hACRy)) {
          const I = x.constructor.prototype.bind(y);
          const J = z[A];
          const K = B[J] || I;
          I.__proto__ = C.bind(D);
          I.toString = K.toString.bind(K);
          E[J] = I;
        } else if (m.OwtDl(-1, x.indexOf(C))) {
          return m.vKMHI(B, m.CiKdq(x.indexOf(C), Math.pow(q, D)));
        }
      }, 0);
      let A = "";
      while (m.bpPGI(z, 0)) {
        A = m.YxdIW(y[m.iOpNf(z, u)], A);
        z = m.gcEbc(m.syVIX(z, m.FWRMK(z, u)), u);
      }
      return m.rBJaL(A, "0");
    }
  }
  return function (p, q, u, v, w, x) {
    if (m.LGofZ(m.icxuT, m.icxuT)) {
      let z = m.UbKcq(o, this).find(m.SznHh).attr(m.tmQbO);
      if (z) {
        p.push(z);
      }
    } else {
      x = "";
      for (let z = 0, A = p.length; m.tpzqB(z, A); z++) {
        let B = "";
        while (m.LGofZ(p[z], u[w])) {
          B += p[z];
          z++;
        }
        for (let C = 0; m.tpzqB(C, u.length); C++) {
          B = B.replace(new RegExp(u[C], "g"), C.toString());
        }
        x += String.fromCharCode(m.syVIX(m.jiQMC(o, B, w, 10), v));
      }
      return m.jvBYp(decodeURIComponent, m.enXgl(encodeURIComponent, x));
    }
  }(...l);
}
if (aC) {
  const aF = [async l => {
    const m = {
      nyLyP: function (u, v) {
        return u(v);
      },
      IMgTe: "href",
      pNXdr: "url",
      SVmFt: "https://snapsave.app/action.php?lang=en",
      CSfGU: "*/*",
      qLoZj: "en-GB,en-US;q=0.9,en;q=0.8",
      bQJjy: "u=1, i",
      OouFu: "\"Google Chrome\";v=\"135\", \"Not-A.Brand\";v=\"8\", \"Chromium\";v=\"135\"",
      NyvPa: "\"Linux\"",
      ycKtQ: "empty",
      Mysmz: "cors",
      UUzBl: "same-origin",
      sZGRz: "", // CLEAN-P2: hardcoded Snapsave browser-cookie jar removed; requests go out with no Cookie header.
      kBkRr: "https://snapsave.app/",
      wLjWM: "strict-origin-when-cross-origin",
      NcBjc: "decodeURIComponent(escape(r))}(\"",
      OgZpD: function (u, ...v) {
        return u(...v);
      },
      MWwsR: "</style>",
      hMBMa: function (u, v) {
        return u(v);
      },
      GtEdj: ".download-items__btn"
    };
    const q = new aD();
    q.append(m.pNXdr, "https://instagram.com/stories/" + l);
    try {
      const {
        data: u
      } = await ax.post(m.SVmFt, q, {
        headers: {
          ...q.getHeaders(),
          accept: m.CSfGU,
          "accept-language": m.qLoZj,
          priority: m.bQJjy,
          "sec-ch-ua": m.OouFu,
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": m.NyvPa,
          "sec-fetch-dest": m.ycKtQ,
          "sec-fetch-mode": m.Mysmz,
          "sec-fetch-site": m.UUzBl,
          cookie: m.sZGRz,
          Referer: m.kBkRr,
          "Referrer-Policy": m.wLjWM
        }
      });
      const v = u.split(m.NcBjc)[1]?.split(",")?.map(A => A.replace(/^"/, "").replace(/"$/, "").trim());
      const w = m.OgZpD(aE, ...v);
      const x = w.split(m.MWwsR)[1]?.replace(/\\(\\)?/g, "");
      const y = ay.load(x);
      const z = [];
      m.hMBMa(y, m.GtEdj).each(function () {
        let A = m.nyLyP(y, this).find("a").attr(m.IMgTe);
        if (A) {
          z.push(A);
        }
      });
      return z;
    } catch (A) {
      return [];
    }
  }, async l => {
    const m = {
      djSaw: function (q, u) {
        return q === u;
      },
      mQmAn: "NTuZf",
      IRKCT: "UxYhE",
      vnqbp: function (q, u) {
        return q(u);
      },
      tPEjL: ".download-items__btn > a[href]",
      kjzdm: "href",
      SsNWP: function (q, u) {
        return q !== u;
      },
      UWqaw: function (q, u) {
        return q < u;
      },
      BlJyS: function (q, u) {
        return q - u;
      },
      utjTh: function (q, u, v, w) {
        return q(u, v, w);
      },
      RLvYR: function (q, u) {
        return q !== u;
      },
      jqTrz: "gxTHR",
      jxcyH: "OpiPJ",
      XgMwk: "https://snapsave.app/action.php",
      HYtaX: "post",
      Mfflg: "application/x-www-form-urlencoded",
      vCwiG: "https://snapsave.app",
      iuocx: "https://snapsave.app/download-video-instagram",
      CUKaP: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)...",
      ePXtQ: "decodeURIComponent(escape(r))}(\"",
      NikQh: function (q, ...u) {
        return q(...u);
      },
      bASUx: "</style>",
      YHGrL: "div.download-items__btn"
    };
    try {
      if (m.RLvYR(m.jqTrz, m.jxcyH)) {
        const q = [];
        const {
          data: u
        } = await ax.post(m.XgMwk, new URLSearchParams({
          url: "https://instagram.com/stories/" + l + "/",
          action: m.HYtaX
        }), {
          headers: {
            "content-type": m.Mfflg,
            origin: m.vCwiG,
            referer: m.iuocx,
            "user-agent": m.CUKaP
          }
        });
        const v = u.split(m.ePXtQ)[1]?.split(",")?.map(z => z.replace(/^"/, "").replace(/"$/, "").trim());
        const w = m.NikQh(aE, ...v);
        const x = w.split(m.bASUx)[1]?.replace(/\\(\\)?/g, "");
        const y = ay.load(x);
        m.NikQh(y, m.YHGrL).each(function () {
          const z = {
          };
          const A = z;
          // CLEAN-P2-REDOS: dead anti-debug if-branch removed (guard djSaw(mQmAn, IRKCT) is false (===, different constants)); live else-branch kept as a bare block.
          {
            let C = m.vnqbp(y, this).find(m.tPEjL).attr(m.kjzdm);
            if (C) {
              q.push(C);
            }
          }
        });
        return q;
      } else {
        let A = "";
        while (m.SsNWP(E[F], G[H])) {
          A += I[J];
          K++;
        }
        for (let B = 0; m.UWqaw(B, T.length); B++) {
          A = A.replace(new U(V[B], "g"), B.toString());
        }
        O += P.fromCharCode(m.BlJyS(m.utjTh(Q, A, R, 10), S));
      }
    } catch {
      return [];
    }
  }];
  exports.story = async l => {
    const m = {
      ImFzO: function (o, p) {
        return o(p);
      },
      MtTep: function (o, p) {
        return o + p;
      },
      glPMu: function (o, p) {
        return o + p;
      },
      qyEuj: "return (function() ",
      zsMgV: "{}.constructor(\"return this\")( )",
      hPjER: function (o, p) {
        return o(p);
      },
      zWmHW: "href",
      HAbjA: "/stories/",
      eKxHy: function (o, p) {
        return o !== p;
      },
      DCIYU: "HBdQF",
      hLzRp: "CSKAN",
      VqIBe: function (o, p) {
        return o + p;
      },
      jcIam: function (o, p) {
        return o === p;
      },
      YVylD: "AlREC",
      AeHew: function (o, p) {
        return o > p;
      }
    };
    if (l.includes(m.HAbjA)) {
      if (m.eKxHy(m.DCIYU, m.hLzRp)) {
        const o = m.VqIBe(l.indexOf(m.HAbjA), 9);
        const p = l.lastIndexOf("/");
        l = l.substring(o, p);
      } else {
        o = uRbhrk.ImFzO(p, uRbhrk.MtTep(uRbhrk.glPMu(uRbhrk.qyEuj, uRbhrk.zsMgV), ");"))();
      }
    }
    for await (const u of aF) {
      if (m.jcIam(m.YVylD, m.YVylD)) {
        const v = await m.ImFzO(u, l);
        if (m.AeHew(v.length, 0)) {
          return v;
        }
      } else {
        let x = m.hPjER(o, this).find("a").attr(m.zWmHW);
        if (x) {
          p.push(x);
        }
      }
    }
    return [];
  };
}
