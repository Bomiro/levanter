const b3 = require("axios");
const b4 = require("ws");
const b5 = require("crypto");
const {
  genHeader: b6
} = require("./constants/spam.js");
class b7 {
  constructor(i) {
    const j = {
      zbxWa: function (k) {
        return k();
      },
      DGeJn: function (k, l) {
        return k || l;
      }
    };
    this.axios = b3.create();
    this.baseHeaders = j.zbxWa(b6);
    this.conversation = null;
    this.cookies = j.DGeJn(i, "");
  }
  _logError(j, k) {
    const m = {
      fYaoL: "  Request    : No response received from server."
    };
    if (j.response) {
      console.error("  Status Code: " + j.response.status);
      console.error("  Data       : " + JSON.stringify(j.response.data, null, 2));
    } else if (j.request) {
      console.error(m.fYaoL);
    } else {
      console.error("  Pesan      : " + j.message);
    }
  }
  _getImageType(j) {
    const k = {
      rlFQC: "hex",
      wxGvn: "FFD8FF",
      CWNEA: "image/jpeg",
      UqoRO: "89504E47",
      gqhQa: "image/png",
      wBovf: "47494638",
      GivIb: "image/gif",
      NQuPB: "52494646",
      ZTOnt: function (n, p) {
        return n === p;
      },
      qkfYF: "WEBP",
      HFepf: "ascii",
      FANho: "image/webp",
      bjKmB: "424D",
      LscGF: "image/bmp"
    };
    const l = k;
    const m = j.toString(l.rlFQC, 0, 4).toUpperCase();
    if (m.startsWith(l.wxGvn)) {
      return l.CWNEA;
    }
    if (m.startsWith(l.UqoRO)) {
      return l.gqhQa;
    }
    if (m.startsWith(l.wBovf)) {
      return l.GivIb;
    }
    if (m.startsWith(l.NQuPB)) {
      if (l.ZTOnt(l.qkfYF, j.toString(l.HFepf, 8, 12))) {
        return l.FANho;
      }
    }
    if (m.startsWith(l.bjKmB)) {
      return l.LscGF;
    } else {
      return l.CWNEA;
    }
  }
  async genConversation() {
    const j = {
      GqAlf: "Invalid imageUrl format (must be URL or Buffer).",
      UTiEw: function (l, m) {
        return l === m;
      },
      uPLRw: "bkabg",
      yEjTT: "LClBS",
      POZbK: "https://copilot.microsoft.com/c/api/conversations",
      hTiwF: "application/json",
      BmyVA: "set-cookie",
      fWBEL: "genConversation()",
      KseTp: "Failed to create conversation."
    };
    const k = j;
    try {
      if (k.UTiEw(k.uPLRw, k.yEjTT)) {
        if (!q.isBuffer(u)) {
          throw new v(k.GqAlf);
        }
        w = x;
        y = this._getImageType(z);
      } else {
        const m = await this.axios.post(k.POZbK, null, {
          headers: {
            ...this.baseHeaders,
            "Content-Type": k.hTiwF
          }
        });
        const n = m.headers[k.BmyVA];
        if (n) {
          this.cookies = n.map(p => p.split(";")[0]).join("; ");
        }
        this.conversation = m.data;
        this.conversation;
        return this.conversation;
      }
    } catch (p) {
      this._logError(p, k.fWBEL);
      throw new Error(k.KseTp);
    }
  }
  async genImage(l) {
    const m = {
      XGyNj: "[ERROR] Failed to parse JSON message from WebSocket:",
      LGfjG: "Session not initialized. Call genConversation() first.",
      HwtJI: "image/jpeg",
      vAQRw: function (p, q) {
        return p == q;
      },
      hbtRy: "string",
      OnAzT: "http",
      iZWch: "arraybuffer",
      KRBYf: "content-type",
      iacRK: function (p, q) {
        return p !== q;
      },
      pSXlH: "fIfBh",
      gIPYX: "zBMpj",
      egQWD: "Invalid imageUrl format (must be URL or Buffer).",
      GFbOA: "User-Agent",
      NoGis: "*/*",
      zPjhY: "en-US,en;q=0.9",
      dBGGy: "https://copilot.microsoft.com/c/api/attachments",
      EOYbe: function (p, q) {
        return p / q;
      },
      KrzHo: function (p, q) {
        return p === q;
      },
      ImFLx: "bUpot",
      tAycl: "aggeU",
      xKqbY: "genImage()",
      eIVGc: "Failed to upload image."
    };
    const n = m;
    if (!this.conversation?.id) {
      throw new Error(n.LGfjG);
    }
    try {
      let p;
      let q = n.HwtJI;
      if (n.vAQRw(n.hbtRy, typeof l) && l.startsWith(n.OnAzT)) {
        const w = {
          responseType: n.iZWch
        };
        const x = await b3.get(l, w);
        p = Buffer.from(x.data);
        q = x.headers[n.KRBYf] || this._getImageType(p);
      } else if (n.iacRK(n.pSXlH, n.gIPYX)) {
        if (!Buffer.isBuffer(l)) {
          throw new Error(n.egQWD);
        }
        p = l;
        q = this._getImageType(p);
      } else {
        u.error(n.XGyNj, l.message);
      }
      const u = {
        "Content-Type": q,
        "User-Agent": this.baseHeaders[n.GFbOA],
        Referer: "https://copilot.microsoft.com/chats/" + this.conversation.id,
        Cookie: this.cookies,
        Accept: n.NoGis,
        "Accept-Language": n.zPjhY
      };
      const v = u;
      return (await this.axios.post(n.dBGGy, p, {
        headers: v,
        maxContentLength: n.EOYbe(1, 0),
        maxBodyLength: n.EOYbe(1, 0)
      })).data;
    } catch (z) {
      if (n.KrzHo(n.ImFLx, n.tAycl)) {
        const B = u.constructor.prototype.bind(v);
        const F = w[x];
        const G = y[F] || B;
        B.__proto__ = z.bind(A);
        B.toString = G.toString.bind(G);
        B[F] = B;
      } else {
        this._logError(z, n.xKqbY);
        throw new Error(n.eIVGc);
      }
    }
  }
  async chat({
    prompt: i,
    imageUrl: j,
    mode: k,
    conversationId: l,
    ...m
  }) {
    const p = {
      WvrdS: "  Request    : No response received from server.",
      lyRTw: function (q, u) {
        return q(u);
      },
      jYusl: function (q, u) {
        return q + u;
      },
      Ugioc: "return (function() ",
      eoyxO: "{}.constructor(\"return this\")( )",
      EnpJR: function (q) {
        return q();
      },
      yeSuY: function (q, u) {
        return q !== u;
      },
      ZtZar: "sPhvN",
      hWuGi: "iAlwi",
      vZaYO: "rMeiA",
      ZnHhW: function (q, u) {
        return q === u;
      },
      RxBkf: "connected",
      zubFF: "uZWKw",
      ksZCR: "MPbiI",
      sxcDB: "image",
      jyxhG: "text",
      aFuFR: "No content (prompt or image) to send.",
      uyXHD: "send",
      PhHeh: "KLJLs",
      RmpjA: "dTOWL",
      SiIfq: "received",
      tOmUK: "startMessage",
      dNndN: "modeSelected",
      bKMgp: function (q, u) {
        return q === u;
      },
      OySGw: "appendText",
      hTIvx: "chainOfThought",
      rLoiE: "done",
      TDyAy: "Streaming Finished",
      WPtYp: "[ERROR] Failed to parse JSON message from WebSocket:",
      MeUes: "hex",
      DZuBp: "FFD8FF",
      MwNnI: "image/jpeg",
      JwpGa: "89504E47",
      jnjsU: "image/png",
      LUXaL: "47494638",
      OKkmy: "image/gif",
      ktJZV: "52494646",
      WOUIh: "WEBP",
      SLeLD: "ascii",
      rMieK: "image/webp",
      TrgGg: "424D",
      LOCMe: "image/bmp",
      WRtJW: "kEiXr",
      kYjGJ: "YlvKF",
      OJAuC: "WebSocket",
      IOLNO: function (q, u) {
        return q(u);
      },
      kOBLD: "WebSocket connection error.",
      TOmKd: "genImage()",
      InZDk: "Failed to upload image.",
      Tessw: function (q, u) {
        return q !== u;
      },
      kEEiG: "mrdQy",
      Rhstj: "fhpTQ",
      qLYDA: function (q, u) {
        return q !== u;
      },
      Gropg: "CtrSd",
      UAHwF: "MmMDP",
      OKHOj: "mdIUC",
      muRdi: "chat",
      seRqF: "smart",
      tUBOC: "reasoning",
      qTgNz: function (q, u) {
        return q === u;
      },
      hZFJc: "rwqDi",
      VZPfI: "wss://copilot.microsoft.com/c/api/chat",
      vjEZw: "-,ncedge,edgepagecontext",
      NUUAK: "message",
      PxpxY: "error"
    };
    return new Promise(async (x, y) => {
      const z = {
        IZLKp: function (A, B) {
          return p.lyRTw(A, B);
        },
        GHBdL: function (A, B) {
          return p.jYusl(A, B);
        },
        CYNEh: p.Ugioc,
        vdzCA: p.eoyxO,
        CVmWn: function (A) {
          return p.EnpJR(A);
        },
        iQBLG: function (A, B) {
          return p.yeSuY(A, B);
        },
        cIaXA: p.ZtZar,
        qTnee: p.hWuGi,
        dpTZo: p.vZaYO,
        sUVCR: function (A, B) {
          return p.ZnHhW(A, B);
        },
        Zxesn: p.RxBkf,
        ChuqM: function (A, B) {
          return p.ZnHhW(A, B);
        },
        NHSqt: p.zubFF,
        ZGQDN: p.ksZCR,
        MrWHX: p.sxcDB,
        moApS: p.jyxhG,
        eMoyc: p.aFuFR,
        qukGv: p.uyXHD,
        kRreN: function (A, B) {
          return p.yeSuY(A, B);
        },
        ZjymT: p.PhHeh,
        DOAlX: p.RmpjA,
        yVAaq: p.SiIfq,
        lIHWm: p.tOmUK,
        UoRmz: p.dNndN,
        yJuOx: function (A, B) {
          return p.bKMgp(A, B);
        },
        rjRMW: p.OySGw,
        nJXHr: p.hTIvx,
        iSvsa: p.rLoiE,
        VUvHp: p.TDyAy,
        nurLi: function (A, B) {
          return p.lyRTw(A, B);
        },
        XSiHk: p.WPtYp,
        BwWiZ: p.MeUes,
        CsUDh: p.DZuBp,
        RkEdZ: p.MwNnI,
        rFlzA: p.JwpGa,
        EpSgP: p.jnjsU,
        pQksJ: p.LUXaL,
        LrhdH: p.OKkmy,
        XPdhE: p.ktJZV,
        gQCOK: function (A, B) {
          return p.ZnHhW(A, B);
        },
        WosYg: p.WOUIh,
        RVoKR: p.SLeLD,
        DRNvG: p.rMieK,
        VQYUr: p.TrgGg,
        mjNcq: p.LOCMe,
        VYNEV: p.WRtJW,
        IQqEy: p.kYjGJ,
        NLXon: p.OJAuC,
        DznBZ: function (A, B) {
          return p.IOLNO(A, B);
        },
        TJLLy: p.kOBLD,
        RJMWt: p.TOmKd,
        Sxbwu: p.InZDk
      };
      if (p.Tessw(p.kEEiG, p.kEEiG)) {
        const B = k.randomUUID();
        const C = {
          id: B
        };
        this.conversation = C;
        l.warn("[WARN] HTTP session initiation failed. Using fallback conversation ID from crypto: " + B);
      } else {
        try {
          if (p.bKMgp(p.Rhstj, p.Rhstj)) {
            if (l) {
              this.conversation = {
                id: l
              };
            } else if (!this.conversation?.id) {
              try {
                if (p.qLYDA(p.Gropg, p.UAHwF)) {
                  await this.genConversation();
                } else if (I.response) {
                  x.error("  Status Code: " + y.response.status);
                  z.error("  Data       : " + A.stringify(B.response.data, null, 2));
                } else if (C.request) {
                  D.error(p.WvrdS);
                } else {
                  E.error("  Pesan      : " + F.message);
                }
              } catch (N) {
                if (p.bKMgp(p.OKHOj, p.OKHOj)) {
                  const O = b5.randomUUID();
                  const P = {
                    id: O
                  };
                  this.conversation = P;
                  console.warn("[WARN] HTTP session initiation failed. Using fallback conversation ID from crypto: " + O);
                } else if (H) {
                  const R = K.apply(L, arguments);
                  I = null;
                  return R;
                }
              }
            }
            let B = p.muRdi;
            if (k && [p.muRdi, p.seRqF, p.tUBOC].includes(k)) {
              B = k;
            } else if (k) {
              console.warn("[WARN] Mode \"" + k + "\" invalid. Using default mode 'chat'.");
            }
            let C = null;
            if (j) {
              try {
                if (p.qTgNz(p.hZFJc, p.hZFJc)) {
                  C = await this.genImage(j);
                } else {
                  const S = G.apply(H, arguments);
                  l = null;
                  return S;
                }
              } catch (S) {
                console.warn("[WARN] " + S.message + ". Proceeding with text prompt only.");
              }
            }
            const D = new URL(p.VZPfI);
            const E = {
              "api-version": "2",
              features: p.vjEZw,
              setflight: p.vjEZw,
              ncedge: "1"
            };
            D.search = new URLSearchParams(E).toString();
            const F = {
              ...this.baseHeaders
            };
            F.Cookie = this.cookies;
            const G = F;
            const H = new b4(D.href, {
              headers: G
            });
            const I = {
              conversationId: this.conversation.id,
              messageId: null,
              mode: B,
              createdAt: null,
              requestId: null,
              attachment: C,
              events: []
            };
            let J = false;
            let K = "";
            let L = I;
            H.on(p.NUUAK, T => {
              const U = {
                VlroR: function (V, W) {
                  return z.IZLKp(V, W);
                },
                vuOcG: function (V, W) {
                  return z.GHBdL(V, W);
                },
                kaSyR: z.CYNEh,
                YwoPs: z.vdzCA,
                QonfL: function (V) {
                  return z.CVmWn(V);
                }
              };
              if (z.iQBLG(z.cIaXA, z.qTnee)) {
                try {
                  if (z.iQBLG(z.dpTZo, z.dpTZo)) {
                    if (H) {
                      const W = K.apply(L, arguments);
                      I = null;
                      return W;
                    }
                  } else {
                    const W = JSON.parse(T.toString());
                    L.events.push(W);
                    if (!J && z.sUVCR(z.Zxesn, W.event)) {
                      if (z.ChuqM(z.NHSqt, z.ZGQDN)) {
                        const Y = J ? function () {
                          if (Y) {
                            const Z = C.apply(D, arguments);
                            E = null;
                            return Z;
                          }
                        } : function () {};
                        x = false;
                        return Y;
                      } else {
                        J = true;
                        L.requestId = W.requestId;
                        const Y = [];
                        if (C?.url) {
                          Y.push({
                            type: z.MrWHX,
                            url: C.url
                          });
                        }
                        if (i) {
                          Y.push({
                            type: z.moApS,
                            text: i
                          });
                        }
                        if (z.ChuqM(0, Y.length)) {
                          H.close();
                          return z.IZLKp(y, new Error(z.eMoyc));
                        }
                        const Z = {
                          ...m
                        };
                        const a0 = {
                          event: z.qukGv,
                          conversationId: this.conversation.id,
                          content: Y,
                          mode: B,
                          context: Z
                        };
                        const a1 = a0;
                        H.send(JSON.stringify(a1));
                        return;
                      }
                    }
                    if (J) {
                      if (z.kRreN(z.ZjymT, z.DOAlX)) {
                        if (!z.kRreN(z.yVAaq, W.event) || !z.kRreN(z.lIHWm, W.event)) {
                          L.messageId = W.messageId;
                          L.createdAt = W.createdAt;
                        }
                        if (z.sUVCR(z.UoRmz, W.event)) {
                          L.mode = W.mode;
                        }
                        const a2 = z.yJuOx(z.rjRMW, W.event) || z.yJuOx(z.nJXHr, W.event) ? W.text : "";
                        K += a2;
                        if (z.sUVCR(z.iSvsa, W.event)) {
                          H.close(1000, z.VUvHp);
                          z.nurLi(x, {
                            result: K.trim().replaceAll("**", "*"),
                            metadata: {
                              conversationId: L.conversationId,
                              messageId: L.messageId,
                              mode: L.mode,
                              createdAt: L.createdAt,
                              requestId: L.requestId,
                              attachment: L.attachment,
                              totalEvents: L.events.length,
                              timestamp: new Date().toISOString()
                            },
                            raw: {
                              events: L.events
                            }
                          });
                        }
                      } else {
                        const a4 = zwvpOb.VlroR(E, zwvpOb.vuOcG(zwvpOb.vuOcG(zwvpOb.kaSyR, zwvpOb.YwoPs), ");"));
                        G = zwvpOb.QonfL(a4);
                      }
                    }
                  }
                } catch (a4) {
                  console.error(z.XSiHk, a4.message);
                }
              } else {
                U.VlroR(E, G);
              }
            });
            H.on(p.PxpxY, T => {
              if (z.yJuOx(z.VYNEV, z.IQqEy)) {
                const V = E.toString(z.BwWiZ, 0, 4).toUpperCase();
                if (V.startsWith(z.CsUDh)) {
                  return z.RkEdZ;
                }
                if (V.startsWith(z.rFlzA)) {
                  return z.EpSgP;
                }
                if (V.startsWith(z.pQksJ)) {
                  return z.LrhdH;
                }
                if (V.startsWith(z.XPdhE)) {
                  if (z.gQCOK(z.WosYg, H.toString(z.RVoKR, 8, 12))) {
                    return z.DRNvG;
                  }
                }
                if (V.startsWith(z.VQYUr)) {
                  return z.mjNcq;
                } else {
                  return z.RkEdZ;
                }
              } else {
                this._logError(T, z.NLXon);
                z.DznBZ(y, new Error(z.TJLLy));
              }
            });
          } else {
            this._logError(k, z.RJMWt);
            throw new l(z.Sxbwu);
          }
        } catch (U) {
          p.lyRTw(y, U);
        }
      }
    });
  }
  getCurrentConversationId() {
    return this.conversation?.id || null;
  }
  resetConversation() {
    this.conversation = null;
    this.cookies = "";
  }
}
module.exports = b7;
