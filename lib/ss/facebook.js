const ax = require("cheerio");
const ay = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: az
} = require("../test/test");
const {
  default: aA
} = require("axios");
const aB = az();
const aC = aB == ay;
if (aC) {
  function aD(...k) {
    const l = {
      EFZJP: function (p, q) {
        return p !== q;
      },
      Ymsag: "DfbmE",
      YTaZj: function (p, q) {
        return p !== q;
      },
      YqvHC: function (p, q) {
        return p + q;
      },
      VJFIg: function (p, q) {
        return p * q;
      },
      ReyrO: function (p, q) {
        return p === q;
      },
      yZyhG: "iTepc",
      JcWZq: "HTXYm",
      hTmEz: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
      kuTfB: function (p, q) {
        return p > q;
      },
      gNsoi: function (p, q) {
        return p + q;
      },
      MzivJ: function (p, q) {
        return p % q;
      },
      tEDdH: function (p, q) {
        return p / q;
      },
      EcvpG: function (p, q) {
        return p - q;
      },
      zIzXF: function (p, q) {
        return p || q;
      },
      TBDso: function (p, q) {
        return p < q;
      },
      lvCnA: function (p, q, u, v) {
        return p(q, u, v);
      },
      kZIUS: function (p, q) {
        return p(q);
      },
      Vqxvf: function (p, q) {
        return p(q);
      }
    };
    function m(p, q, u) {
      if (l.ReyrO(l.yZyhG, l.JcWZq)) {
        m = p;
      } else {
        const w = l.hTmEz.split("");
        const x = w.slice(0, q);
        const y = w.slice(0, u);
        let z = p.split("").reverse().reduce(function (B, C, D) {
          if (l.EFZJP(l.Ymsag, l.Ymsag)) {
            return [];
          } else if (l.YTaZj(-1, x.indexOf(C))) {
            return l.YqvHC(B, l.VJFIg(x.indexOf(C), Math.pow(q, D)));
          }
        }, 0);
        let A = "";
        while (l.kuTfB(z, 0)) {
          A = l.gNsoi(y[l.MzivJ(z, u)], A);
          z = l.tEDdH(l.EcvpG(z, l.MzivJ(z, u)), u);
        }
        return l.zIzXF(A, "0");
      }
    }
    return function (p, q, u, v, w, x) {
      x = "";
      for (let y = 0, z = p.length; l.TBDso(y, z); y++) {
        let A = "";
        while (l.EFZJP(p[y], u[w])) {
          A += p[y];
          y++;
        }
        for (let B = 0; l.TBDso(B, u.length); B++) {
          A = A.replace(new RegExp(u[B], "g"), B.toString());
        }
        x += String.fromCharCode(l.EcvpG(l.lvCnA(m, A, w, 10), v));
      }
      return l.kZIUS(decodeURIComponent, l.Vqxvf(encodeURIComponent, x));
    }(...k);
  }
  const aE = {
    fget: async l => {
      const m = {
        OtBoI: function (p, q) {
          return p(q);
        },
        wnanX: "href",
        XJJPf: function (p, q) {
          return p(q);
        },
        EHlKN: "class",
        esWqx: function (p, q) {
          return p < q;
        },
        efRBT: function (p, q) {
          return p !== q;
        },
        TEnfi: function (p, q) {
          return p < q;
        },
        yumsZ: function (p, q) {
          return p - q;
        },
        TkVRu: function (p, q, u, v) {
          return p(q, u, v);
        },
        nVuSg: "locale",
        QkJdW: "https://fget.io/process",
        dZvNd: "*/*",
        fulXX: "application/x-www-form-urlencoded",
        XZOzJ: "https://fget.io/",
        isvya: "true",
        mDwvS: "target",
        LPHvS: "form",
        DtITk: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        vPvWc: function (p, q) {
          return p(q);
        },
        zutES: "a[class*=\"download-result\"]",
        IYFuK: function (p, q) {
          return p === q;
        },
        cmwCy: "QFsdJ",
        IbMvN: "JgxAy",
        kZPYr: "data-id",
        rxKkC: function (p, q) {
          return p(q);
        },
        soeRp: function (p, q) {
          return p && q;
        },
        zdHnc: "QzEGW",
        Thrsk: "tkzlj",
        kMxhu: "base64",
        KQsjH: "https://r.ssstik.top/fb_mp3.sh",
        lcakR: function (p, q) {
          return p + q;
        },
        iikay: "url=",
        ZGiQn: "application/x-www-form-urlencoded; charset=UTF-8",
        lXuZB: "https://fget.io",
        tpWkJ: "fb_convert",
        GiAXB: "hx-redirect",
        XoJZP: "Audio",
        Fqtqg: "ZqVCo",
        fPMFd: "mmwZl"
      };
      try {
        const p = new URLSearchParams();
        p.append("id", l);
        p.append(m.nVuSg, "en");
        const q = await aA.post(m.QkJdW, p, {
          headers: {
            accept: m.dZvNd,
            "content-type": m.fulXX,
            "hx-current-url": m.XZOzJ,
            "hx-request": m.isvya,
            "hx-target": m.mDwvS,
            "hx-trigger": m.LPHvS,
            referer: m.XZOzJ,
            "user-agent": m.DtITk
          }
        });
        const u = ax.load(q.data);
        const v = [];
        let w;
        m.vPvWc(u, m.zutES).each((x, y) => {
          const z = m.OtBoI(u, y).attr(m.wnanX);
          const A = m.XJJPf(u, y).attr(m.EHlKN) || "";
          if (z && /^https?:\/\//.test(z)) {
            if (/\bhd\b/.test(A)) {
              v.push({
                url: z,
                quality: "HD"
              });
            } else if (/\bsd\b/.test(A)) {
              v.push({
                url: z,
                quality: "SD"
              });
            } else if (/\bmp3\b/.test(A)) {
              w = y;
            }
          }
        });
        if (w) {
          try {
            if (m.IYFuK(m.cmwCy, m.IbMvN)) {
              G = "";
              for (let y = 0, z = X.length; m.esWqx(y, z); y++) {
                let A = "";
                while (m.efRBT(aa[y], ab[ac])) {
                  A += ad[y];
                  y++;
                }
                for (let B = 0; m.TEnfi(B, am.length); B++) {
                  A = A.replace(new an(ao[B], "g"), B.toString());
                }
                ah += ai.fromCharCode(m.yumsZ(m.TkVRu(aj, A, ak, 10), al));
              }
              return m.XJJPf(U, m.XJJPf(V, W));
            } else {
              const y = m.vPvWc(u, w).attr(m.kZPYr);
              const z = m.rxKkC(u, w).attr(m.wnanX);
              if (m.soeRp(y, z)) {
                if (m.efRBT(m.zdHnc, m.Thrsk)) {
                  const A = {
                    id: y,
                    video: z
                  };
                  const B = Buffer.from(JSON.stringify(A)).toString(m.kMxhu);
                  const C = (await aA.post(m.KQsjH, m.lcakR(m.iikay, m.vPvWc(encodeURIComponent, B)), {
                    headers: {
                      accept: m.dZvNd,
                      "content-type": m.ZGiQn,
                      "hx-current-url": m.lXuZB,
                      "hx-request": m.isvya,
                      "hx-target": m.tpWkJ,
                      "hx-trigger": m.tpWkJ,
                      origin: m.lXuZB,
                      referer: m.XZOzJ,
                      "user-agent": m.DtITk
                    },
                    timeout: 30000,
                    validateStatus: () => true
                  })).headers[m.GiAXB];
                  if (C) {
                    v.push({
                      url: C,
                      quality: m.XoJZP
                    });
                  }
                } else if (q) {
                  const E = x.apply(y, arguments);
                  z = null;
                  return E;
                }
              }
            }
          } catch (E) {}
        }
        return v;
      } catch (F) {
        if (m.IYFuK(m.Fqtqg, m.fPMFd)) {
          return [];
        } else {
          return [];
        }
      }
    },
    fbdown: async k => {
      const m = {
        IKsYp: function (q, u) {
          return q(u);
        },
        sjmfg: "a[href]",
        zxMvz: "href",
        qCOkL: function (q, u) {
          return q(u);
        },
        HFwmj: "class",
        UYErX: function (q, u) {
          return q !== u;
        },
        QNNAy: "VuHWn",
        KNmHe: function (q, u) {
          return q(u);
        },
        xDNAT: function (q, u) {
          return q < u;
        },
        WBzjK: "a.download-link-fb",
        MNBco: function (q, u) {
          return q !== u;
        },
        JIbNl: "EUGLY",
        uWbFt: "https://fbdown.to/",
        bdSMV: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        MgaiV: function (q, u) {
          return q || u;
        },
        vfTLm: function (q, u) {
          return q(u);
        },
        cUemg: "https://fbdown.to/api/ajaxSearch",
        mQKLC: "*/*",
        MvGZz: "application/x-www-form-urlencoded; charset=UTF-8",
        FhOjo: "XMLHttpRequest",
        NPQgb: function (q, u) {
          return q !== u;
        },
        qBYMn: "table tr",
        LdCAF: function (q, u) {
          return q === u;
        },
        leOHH: "UiMiW"
      };
      try {
        if (m.MNBco(m.JIbNl, m.JIbNl)) {
          const x = m.IKsYp(m, this).find("td");
          if (/tidak|no/i.test(x.eq(1).text())) {
            const y = x.eq(0).text().split("(")?.[0]?.trim();
            const z = x.eq(2).find(m.sjmfg).attr(m.zxMvz);
            if (z) {
              q.push({
                quality: y,
                url: z
              });
            }
          }
        } else {
          const u = await aA.get(m.uWbFt, {
            headers: {
              "user-agent": m.bdSMV
            }
          });
          const v = u.data.match(/k_token\s*=\s*['"]([a-f0-9]{32,})['"]/);
          const w = u.data.match(/k_exp\s*=\s*['"](\d{10})['"]/);
          if (m.MgaiV(!v, !w)) {
            return [];
          }
          const x = v[1];
          const y = "k_exp=" + w[1] + "&k_token=" + x + "&p=home&q=" + m.vfTLm(encodeURIComponent, k) + "&lang=en&v=v2&w=";
          const z = await aA.post(m.cUemg, y, {
            headers: {
              accept: m.mQKLC,
              "content-type": m.MvGZz,
              "x-requested-with": m.FhOjo,
              referer: m.uWbFt,
              "user-agent": m.bdSMV
            }
          });
          if (!z.data || m.NPQgb("ok", z.data.status) || !z.data.data) {
            return [];
          }
          const A = ax.load(z.data.data);
          const B = [];
          m.IKsYp(A, m.qBYMn).each((C, D) => {
            if (m.UYErX(m.QNNAy, m.QNNAy)) {
              const H = m.qCOkL(x, y).attr(m.zxMvz);
              const I = m.IKsYp(z, A).attr(m.HFwmj) || "";
              if (H && /^https?:\/\//.test(H)) {
                if (/\bhd\b/.test(I)) {
                  B.push({
                    url: H,
                    quality: "HD"
                  });
                } else if (/\bsd\b/.test(I)) {
                  C.push({
                    url: H,
                    quality: "SD"
                  });
                } else if (/\bmp3\b/.test(I)) {
                  D = E;
                }
              }
            } else {
              const F = m.KNmHe(A, D).find("td");
              if (m.xDNAT(F.length, 3)) {
                return;
              }
              const G = m.qCOkL(A, F[0]).text().trim();
              const H = m.IKsYp(A, F[2]).find(m.WBzjK).first().attr(m.zxMvz);
              if (!H || !/^https?:\/\//.test(H)) {
                return;
              }
              let I = G;
              if (/HD/i.test(G)) {
                I = "HD";
              } else if (/SD/i.test(G)) {
                I = "SD";
              }
              B.push({
                url: H,
                quality: I
              });
            }
          });
          return B;
        }
      } catch (C) {
        if (m.LdCAF(m.leOHH, m.leOHH)) {
          return [];
        } else if (q) {
          const E = x.apply(y, arguments);
          z = null;
          return E;
        }
      }
    },
    dl1: async k => {
      const l = {
        LpjZu: function (m, q) {
          return m !== q;
        },
        EwodJ: function (m, q) {
          return m + q;
        },
        uJECJ: function (m, q) {
          return m * q;
        },
        tEvOc: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
        GiVEL: function (m, q) {
          return m > q;
        },
        gIaOY: function (m, q) {
          return m % q;
        },
        oNkue: function (m, q) {
          return m / q;
        },
        CkXGr: function (m, q) {
          return m - q;
        },
        jJrfl: function (m, q) {
          return m || q;
        },
        bRkaL: function (m, q) {
          return m(q);
        },
        uHdzh: "a[href]",
        vIJSd: "href",
        MQUkR: function (m, q) {
          return m < q;
        },
        gGwKS: function (m, q) {
          return m(q);
        },
        qJzMy: "a.download-link-fb",
        tdIJY: function (m, q) {
          return m !== q;
        },
        SGlqu: "zCesF",
        hxFTj: "UPWtx",
        zcgZJ: "lang",
        bckOM: "url",
        INvVT: "https://snapsave.app/action.php",
        YNjUd: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
        rdXoH: "gzip, deflate, br",
        maPaW: "en-US,en;q=0.9",
        mSDkZ: "application/x-www-form-urlencoded",
        bNIbR: "https://snapsave.app",
        ovlll: "https://snapsave.app/",
        tcBSu: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/96.0.4664.110 Safari/537.36",
        ETFkT: "decodeURIComponent(escape(r))}(\"",
        IPYtz: function (m, q) {
          return m === q;
        },
        Phygs: "nJolZ",
        XZUCc: "SYinZ",
        XidHs: "</style>",
        VUiWT: function (m, q) {
          return m == q;
        },
        mCTQa: "string",
        SuSyJ: "table.table > tbody > tr"
      };
      try {
        if (l.tdIJY(l.SGlqu, l.hxFTj)) {
          const m = new URLSearchParams();
          m.append(l.zcgZJ, "en");
          m.append(l.bckOM, l.gGwKS(encodeURI, k));
          const q = (await aA.post(l.INvVT, m, {
            headers: {
              accept: l.YNjUd,
              "accept-encoding": l.rdXoH,
              "accept-language": l.maPaW,
              "content-type": l.mSDkZ,
              origin: l.bNIbR,
              referer: l.ovlll,
              "user-agent": l.tcBSu
            }
          })).data;
          const u = q.split(l.ETFkT)[1]?.split(",")?.map(y => y.replace(/^"/, "").replace(/"$/, "").trim());
          let v;
          if (Array.isArray(u) && l.IPYtz(6, u.length)) {
            if (l.IPYtz(l.Phygs, l.XZUCc)) {
              const z = {
                GQmvl: function (K, L) {
                  return l.LpjZu(K, L);
                },
                aRUOo: function (K, L) {
                  return l.EwodJ(K, L);
                },
                oXLiJ: function (K, L) {
                  return l.uJECJ(K, L);
                }
              };
              const A = l.tEvOc.split("");
              const B = A.slice(0, x);
              const C = A.slice(0, y);
              let D = z.split("").reverse().reduce(function (N, O, P) {
                if (z.GQmvl(-1, B.indexOf(O))) {
                  return z.aRUOo(N, z.oXLiJ(B.indexOf(O), A.pow(B, P)));
                }
              }, 0);
              let E = "";
              while (l.GiVEL(D, 0)) {
                E = l.EwodJ(C[l.gIaOY(D, C)], E);
                D = l.oNkue(l.CkXGr(D, l.gIaOY(D, D)), E);
              }
              return l.jJrfl(E, "0");
            } else {
              const z = l.gGwKS(aD, ...u);
              v = z.split(l.XidHs)[1]?.replace(/\\(\\)?/g, "");
            }
          } else {
            v = (l.VUiWT(l.mCTQa, typeof q) ? JSON.parse(q) : q)?.data;
          }
          const w = [];
          if (!v) {
            return w;
          }
          const x = ax.load(v);
          l.bRkaL(x, l.SuSyJ).each(function () {
            const A = l.bRkaL(x, this).find("td");
            if (/tidak|no/i.test(A.eq(1).text())) {
              const B = A.eq(0).text().split("(")?.[0]?.trim();
              const C = A.eq(2).find(l.uHdzh).attr(l.vIJSd);
              if (C) {
                w.push({
                  quality: B,
                  url: C
                });
              }
            }
          });
          return w;
        } else {
          const D = l.bRkaL(u, v).find("td");
          if (l.MQUkR(D.length, 3)) {
            return;
          }
          const E = l.gGwKS(w, D[0]).text().trim();
          const F = l.gGwKS(x, D[2]).find(l.qJzMy).first().attr(l.vIJSd);
          if (!F || !/^https?:\/\//.test(F)) {
            return;
          }
          let G = E;
          if (/HD/i.test(E)) {
            G = "HD";
          } else if (/SD/i.test(E)) {
            G = "SD";
          }
          y.push({
            url: F,
            quality: G
          });
        }
      } catch (B) {
        return [];
      }
    }
  };
  exports.facebook = async k => {
    const l = {
      lpfla: function (p, q) {
        return p !== q;
      },
      fbfpd: function (p, q) {
        return p < q;
      },
      ijmsB: function (p, q) {
        return p - q;
      },
      UANTc: function (p, q, u, v) {
        return p(q, u, v);
      },
      Shpbr: function (p, q) {
        return p === q;
      },
      AZJIP: "GNAvV",
      ASbvf: "bfWeX",
      RhuWa: function (p, q) {
        return p > q;
      },
      PLDGN: "HrrnF"
    };
    let m = [];
    for (const p in aE) {
      if (l.Shpbr(l.AZJIP, l.ASbvf)) {
        let u = "";
        while (l.lpfla(E[F], G[H])) {
          u += I[J];
          K++;
        }
        for (let v = 0; l.fbfpd(v, T.length); v++) {
          u = u.replace(new U(V[v], "g"), v.toString());
        }
        O += P.fromCharCode(l.ijmsB(l.UANTc(Q, u, R, 10), S));
      } else {
        const u = await aE[p](k);
        if (l.RhuWa(u.length, 0)) {
          if (l.lpfla(l.PLDGN, l.PLDGN)) {
            const w = v ? function () {
              if (w) {
                const J = F.apply(G, arguments);
                H = null;
                return J;
              }
            } : function () {};
            A = false;
            return w;
          } else {
            m = u;
            break;
          }
        }
      }
    }
    return m;
  };
}
