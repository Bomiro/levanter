const Z = require("cheerio");
const a0 = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const a1 = (...l) => import("node-fetch").then(({
  default: m
}) => m(...l));
const {
  iChecker: a2
} = require("../test/test");
const a3 = a2();
const a4 = a3 == a0;
const a5 = require("form-data");
const {
  default: a6
} = require("axios");
if (a4) {
  const a7 = {
    dl7: async m => {
      const p = {
        oVrHP: function (s, u) {
          return s === u;
        },
        mGCJf: "XnVuD",
        sQYvU: function (s, u) {
          return s + u;
        },
        VADXF: "https://levanter.onrender.com/xtwitter?url="
      };
      const q = p;
      try {
        if (q.oVrHP(q.mGCJf, q.mGCJf)) {
          return [{
            url: (await a6.get(q.sQYvU(q.VADXF, m))).data.url,
            quality: "sd"
          }];
        } else {
          const u = v ? function () {
            if (u) {
              const J = F.apply(G, arguments);
              H = null;
              return J;
            }
          } : function () {};
          A = false;
          return u;
        }
      } catch (u) {}
    },
    dl: async l => {
      const m = {
        BmhgH: function (q, s) {
          return q(s);
        },
        GLRbk: ".list-group",
        GLLMw: "href",
        oYPJa: function (q, s) {
          return q === s;
        },
        yiuSg: "swjNG",
        paenZ: function (q, s) {
          return q(s);
        },
        yJqCU: "a:nth-child(1)",
        DBGWH: function (q, s) {
          return q !== s;
        },
        OBcoA: "MDwIh",
        mCiNB: "fgyQl",
        QKajC: "div.col-md-8",
        IrQja: "qBNkk",
        dSBsR: "rWeTV"
      };
      const p = [];
      try {
        if (m.DBGWH(m.OBcoA, m.mCiNB)) {
          const q = await m.BmhgH(a1, "https://www.squidlr.com/download?url=" + l);
          const s = await q.text();
          const u = Z.load(s);
          m.paenZ(u, m.QKajC).each(function (v) {
            const w = m.BmhgH(u, this).find(m.GLRbk).find("a").attr(m.GLLMw);
            if (w) {
              if (m.oYPJa(m.yiuSg, m.yiuSg)) {
                const x = m.paenZ(u, this).find(m.GLRbk).find(m.yJqCU).find("p").text().split("x")[0].trim();
                const y = {
                  url: w,
                  quality: "" + x
                };
                p.push(y);
              } else {
                return [];
              }
            }
          });
          return p;
        } else {
          const w = q.apply(s, arguments);
          u = null;
          return w;
        }
      } catch (w) {
        if (m.oYPJa(m.IrQja, m.dSBsR)) {
          const y = m.paenZ(q, this).find(m.GLRbk).find(m.yJqCU).find("p").text().split("x")[0].trim();
          const z = {
            url: u,
            quality: "" + y
          };
          s.push(z);
        } else {
          return [];
        }
      }
    },
    dl0: async q => {
      const v = {
        fvWWD: function (w, x) {
          return w(x);
        },
        fjlOX: "https://snaptwitter.com/",
        gMUCT: "#get_video > input[type=hidden]:nth-child(2)",
        qbNPA: "url",
        KDNfd: "token",
        agpKI: function (w, x, y) {
          return w(x, y);
        },
        pTPaB: "https://snaptwitter.com/action.php",
        XDTJj: "POST",
        HVrcC: "\"Not_A Brand\";v=\"8\", \"Chromium\";v=\"120\", \"Google Chrome\";v=\"120\"",
        bihja: "\"Linux\"",
        fxxjH: "empty",
        XEVHn: "cors",
        mmhXl: "same-origin",
        JCLuR: "strict-origin-when-cross-origin",
        OwUDX: function (w, x) {
          return w(x);
        },
        Alxhc: ".abuttons.mb-0 > a",
        FnlFK: "href",
        RRxlN: function (w, x) {
          return w(x);
        },
        zzUTS: "Download Video (",
        QLbGI: function (w, z) {
          return w !== z;
        },
        hCetG: "doTcA"
      };
      try {
        const w = await v.fvWWD(a1, v.fjlOX);
        const x = await w.text();
        const y = Z.load(x)(v.gMUCT).val();
        const z = new a5();
        z.append(v.qbNPA, q);
        z.append(v.KDNfd, y);
        const A = z.getHeaders();
        const B = z.getBuffer();
        const C = await v.agpKI(a1, v.pTPaB, {
          method: v.XDTJj,
          headers: {
            ...A,
            "sec-ch-ua": v.HVrcC,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": v.bihja,
            "sec-fetch-dest": v.fxxjH,
            "sec-fetch-mode": v.XEVHn,
            "sec-fetch-site": v.mmhXl,
            Referer: v.fjlOX,
            "Referrer-Policy": v.JCLuR
          },
          body: B
        });
        const D = await C.json();
        if (D.error) {
          return [];
        }
        const E = Z.load(D.data);
        const F = v.OwUDX(E, v.Alxhc)?.attr(v.FnlFK);
        const G = v.RRxlN(E, v.Alxhc)?.text();
        const H = G && G.replace(v.zzUTS, "").replace(")", "").split("x")[0].trim();
        if (F) {
          return [{
            url: "https://snaptwitter.com" + F,
            quality: H
          }];
        }
      } catch (I) {
        if (v.QLbGI(v.hCetG, v.hCetG)) {
          p = q;
        } else {
          return [];
        }
      }
    }
  };
  exports.twitter = async l => {
    const m = {
      eXZju: function (q, s) {
        return q(s);
      },
      cYuuJ: ".list-group",
      QgAtU: "href",
      yUcem: "a:nth-child(1)",
      LiXbT: function (q, s) {
        return q > s;
      },
      ulDKT: function (q, s) {
        return q === s;
      },
      FCOpH: "pVEJz",
      pPiqt: "FHhPA"
    };
    let p = [];
    for (const q in a7) {
      try {
        const s = await a7[q](l);
        if (m.LiXbT(s.length, 0)) {
          if (m.ulDKT(m.FCOpH, m.pPiqt)) {
            const v = m.eXZju(q, this).find(m.cYuuJ).find("a").attr(m.QgAtU);
            if (v) {
              const w = m.eXZju(v, this).find(m.cYuuJ).find(m.yUcem).find("p").text().split("x")[0].trim();
              const z = {
                url: v,
                quality: "" + w
              };
              w.push(z);
            }
          } else {
            p = s;
            break;
          }
        }
      } catch (v) {}
    }
    return p;
  };
}
