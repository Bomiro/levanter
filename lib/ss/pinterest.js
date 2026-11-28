const O = require("axios");
const P = require("cheerio");
const Q = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: R
} = require("../test/test");
const S = R();
const T = S == Q;
if (T) {
  exports.pinterest = async l => {
    const m = {
      riJKe: function (w, x) {
        return w(x);
      },
      OWYjW: "href",
      GLNUi: "http",
      WsKrJ: function (w, z) {
        return w != z;
      },
      mmgwI: function (w, x) {
        return w(x);
      },
      EndMe: function (w, x) {
        return w(x);
      },
      YaaaJ: function (w, x) {
        return w(x);
      },
      fuULH: function (w, z) {
        return w in z;
      },
      iSoOo: function (w, z) {
        return w !== z;
      },
      JJYYi: "gsReK",
      CETNf: function (w, x) {
        return w(x);
      },
      FwPYW: function (w, z) {
        return w === z;
      },
      pdmfJ: "ZruVm",
      SCeiD: "mFGbI",
      ZfIJa: function (w, x) {
        return w(x);
      },
      rkRux: "FhjTu",
      xgefT: "FTiCG",
      ojISV: "www.pinterest.com/pin/",
      gjCTI: function (w, z) {
        return w !== z;
      },
      PXhQt: "jzCgG",
      PywYn: "https://pinterestvideodownloader.com/",
      Qzzae: "application/x-www-form-urlencoded",
      liNrq: "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4209.3 Mobile Safari/537.36",
      yBAFW: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
      rIRXN: function (w, x) {
        return w(x);
      },
      jkHQa: "div.col-sm-12 > a",
      OCqlI: function (w, x) {
        return w(x);
      },
      ZhyGD: "table > tbody > tr",
      qSIKN: "VStvN",
      jrZrd: "bgPue"
    };
    try {
      if (m.FwPYW(m.rkRux, m.xgefT)) {
        const x = q ? function () {
          if (x) {
            const H = D.apply(E, arguments);
            F = null;
            return H;
          }
        } : function () {};
        y = false;
        return x;
      } else if (!l.includes(m.ojISV)) {
        if (m.gjCTI(m.PXhQt, m.PXhQt)) {
          const y = n.apply(o, arguments);
          p = null;
          return y;
        } else {
          l = (await O.get(l)).request.res.responseUrl || l;
        }
      }
    } catch (y) {}
    const n = {
      url: l
    };
    const p = [];
    const q = await O.post(m.PywYn, new URLSearchParams(n), {
      headers: {
        "Content-Type": m.Qzzae,
        "User-Agent": m.liNrq,
        Accept: m.yBAFW
      },
      maxRedirects: 5
    });
    const u = P.load(q.data);
    m.rIRXN(u, m.jkHQa).each(function () {
      const z = m.riJKe(u, this).attr(m.OWYjW);
      if (z && z.startsWith(m.GLNUi)) {
        p.push(z);
      }
    });
    const v = {};
    m.OCqlI(u, m.ZhyGD).each(function (z, A) {
      const B = {
        gFUvB: function (C, D) {
          return m.WsKrJ(C, D);
        },
        IpGvV: function (C, D) {
          return m.mmgwI(C, D);
        },
        GXyYA: function (C, D) {
          return m.EndMe(C, D);
        },
        XBzoh: function (C, D) {
          return m.YaaaJ(C, D);
        },
        xFTxO: m.OWYjW,
        dgwjh: function (C, D) {
          return m.fuULH(C, D);
        },
        QHLgt: m.GLNUi
      };
      if (m.iSoOo(m.JJYYi, m.JJYYi)) {
        if (B.gFUvB("", B.IpGvV(v, B.IpGvV(w, x).find("td")[0]).text())) {
          const D = B.GXyYA(D, B.XBzoh(E, F).find("td")[0]).find("a").attr(B.xFTxO);
          const E = D.split("/").pop();
          if (!B.dgwjh(E, G) && D.startsWith(B.QHLgt)) {
            H[E] = D;
          }
        }
      } else if (m.WsKrJ("", m.YaaaJ(u, m.CETNf(u, A).find("td")[0]).text())) {
        if (m.FwPYW(m.pdmfJ, m.SCeiD)) {
          const G = v.constructor.prototype.bind(w);
          const H = x[y];
          const I = z[H] || G;
          G.__proto__ = A.bind(B);
          G.toString = I.toString.bind(I);
          C[H] = G;
        } else {
          const E = m.EndMe(u, m.ZfIJa(u, A).find("td")[0]).find("a").attr(m.OWYjW);
          const F = E.split("/").pop();
          if (!m.fuULH(F, v) && E.startsWith(m.GLNUi)) {
            v[F] = E;
          }
        }
      }
    });
    for (const z in v) {
      if (m.gjCTI(m.qSIKN, m.jrZrd)) {
        if (!p.find(A => A == v[z])) {
          p.push(v[z]);
        }
      } else if (!q.find(C => C == z[A])) {
        w.push(x[y]);
      }
    }
    return p;
  };
  exports.pinterestSearch = async m => {
    const p = {
      WqmWU: "https://www.pinterest.com/",
      TFugR: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
      hVFEl: "set-cookie",
      ZousZ: "---",
      KlpEQ: "typed",
      DoIog: "pins",
      ksacp: function (q, u) {
        return q + u;
      },
      JuniG: "/search/pins/?q=",
      QDRiA: function (q, u) {
        return q(u);
      },
      ALUoa: "&rs=typed",
      tojwF: "https://www.pinterest.com/resource/BaseSearchResource/get/",
      EKykz: "application/json, text/javascript, */*, q=0.01",
      bEqCP: "en-GB,en;q=0.9",
      EvEnF: "no-cache",
      AArby: "empty",
      hpOVg: "cors",
      KKVZR: "same-origin",
      mveFa: "active",
      RIHrV: "www/search/[scope].js",
      GvCGK: "XMLHttpRequest"
    };
    try {
      const q = (await O.get(p.WqmWU, {
        headers: {
          "User-Agent": p.TFugR
        }
      })).headers[p.hVFEl];
      let u = [];
      if (q) {
        q.forEach(C => {
          u.push(C.split(";")[0]);
        });
      }
      let v = u.join("; ");
      const w = {
        article: null,
        appliedProductFilters: p.ZousZ,
        rs: p.KlpEQ,
        scope: p.DoIog,
        query: m
      };
      const x = {
        options: w,
        context: {}
      };
      const y = x;
      const z = p.ksacp(p.ksacp(p.JuniG, p.QDRiA(encodeURIComponent, m)), p.ALUoa);
      const A = p.tojwF;
      let B = await O.get(A, {
        params: {
          source_url: z,
          data: JSON.stringify(y),
          _: Date.now()
        },
        headers: {
          accept: p.EKykz,
          "accept-language": p.bEqCP,
          "cache-control": p.EvEnF,
          pragma: p.EvEnF,
          "sec-fetch-dest": p.AArby,
          "sec-fetch-mode": p.hpOVg,
          "sec-fetch-site": p.KKVZR,
          "User-Agent": p.TFugR,
          "x-pinterest-appstate": p.mveFa,
          "x-pinterest-pws-handler": p.RIHrV,
          "x-pinterest-source-url": z,
          "x-requested-with": p.GvCGK,
          Cookie: v,
          Referer: p.WqmWU
        }
      });
      return B.data.resource_response.data.results.map(C => C.images?.orig?.url).filter(Boolean);
    } catch (C) {
      return [];
    }
  };
}
