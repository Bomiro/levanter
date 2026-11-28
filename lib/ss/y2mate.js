const a5 = require("ws");
const a6 = {};
const a7 = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: a8
} = require("../test/test");
const a9 = a8();
const aa = a9 == a7;
if (aa) {
  const ab = "https://yt1d.io";
  const ac = ab + "/wp-admin/admin-ajax.php";
  const ad = "https://fpa-balancer.flashydl.space/get-server";
  const ae = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36";
  const af = /(?:v=|\/embed\/|\/shorts\/|youtu\.be\/|\/v\/)([-_0-9A-Za-z]{11})/;
  const ag = A => {
    const B = {
      uNjzp: function (D, E) {
        return D(E);
      }
    };
    if (/^[-_0-9A-Za-z]{11}$/.test(A)) {
      return A;
    }
    const C = B.uNjzp(String, A).match(af);
    if (C) {
      return C[1];
    } else {
      return A;
    }
  };
  const ah = A => String(A || "video").replace(/[\\/:*?"<>|]/g, "_").slice(0, 100);
  async function ai() {
    const A = {
      uCCqV: function (D, E, F) {
        return D(E, F);
      },
      PfIOX: "text/html"
    };
    const B = await A.uCCqV(fetch, ab + "/", {
      headers: {
        "User-Agent": ae,
        Accept: A.PfIOX
      }
    });
    const C = await B.text();
    return {
      path: new URL(B.url).pathname,
      nonce: (C.match(/name="yt1_nonce" value="([^"]+)"/) || [])[1],
      mergeNonce: (C.match(/"merge_nonce":"([^"]+)"/) || [])[1]
    };
  }
  async function aj(A) {
    const B = {
      VBHkf: function (G, H) {
        return G !== H;
      },
      mEoUq: "zdnvy",
      CMMZn: function (G, H) {
        return G(H);
      },
      YDQpe: "token",
      cAepO: function (G, H) {
        return G(H);
      },
      bBpZQ: "quality",
      sMmdV: function (G, H) {
        return G === H;
      },
      JMknC: function (G, H) {
        return G(H);
      },
      NjHjm: "has-audio",
      EBtHS: function (G, H, I) {
        return G(H, I);
      },
      rIhIW: function (G, H) {
        return G(H);
      },
      WLIJd: "filesize",
      jRmVR: "title",
      rwGIe: function (G, H) {
        return G(H);
      },
      qAljP: "merge-id",
      xTvmS: function (G, H) {
        return G(H);
      },
      ODGGA: "merge-nonce",
      SBMPS: function (G) {
        return G();
      },
      PnOvy: "no nonce on landing",
      UMvaS: function (G, H, I) {
        return G(H, I);
      },
      ADuxb: "POST",
      hzmoH: "application/x-www-form-urlencoded"
    };
    const {
      path: C,
      nonce: D,
      mergeNonce: E
    } = await B.SBMPS(ai);
    if (!D) {
      throw new Error(B.PnOvy);
    }
    const F = await B.UMvaS(fetch, ab + "/results/", {
      method: B.ADuxb,
      headers: {
        "User-Agent": ae,
        "content-type": B.hzmoH,
        Origin: ab,
        Referer: "" + ab + C
      },
      body: new URLSearchParams({
        yt1_nonce: D,
        _wp_http_referer: C,
        yt_video_url: A
      })
    });
    return [...(await F.text()).matchAll(/<[^>]*data-token="[^"]*"[^>]*>/g)].map(G => {
      if (B.VBHkf(B.mEoUq, B.mEoUq)) {
        const I = G ? function () {
          if (I) {
            const U = Q.apply(R, arguments);
            S = null;
            return U;
          }
        } : function () {};
        L = false;
        return I;
      } else {
        const I = J => (G[0].match(new RegExp("data-" + J + "=\"([^\"]*)\"")) || [])[1];
        return {
          token: B.CMMZn(I, B.YDQpe),
          quality: B.cAepO(I, B.bBpZQ),
          hasAudio: B.sMmdV("1", B.JMknC(I, B.NjHjm)),
          size: B.EBtHS(parseInt, B.rIhIW(I, B.WLIJd), 10) || 0,
          title: B.rIhIW(I, B.jRmVR),
          mergeId: B.rwGIe(I, B.qAljP),
          mergeNonce: B.xTvmS(I, B.ODGGA) || E
        };
      }
    }).filter(G => G.token && G.quality);
  }
  async function ak(C) {
    const D = {
      VgIDQ: "action",
      fIDNX: "yt1_resolve_streams",
      NcxMO: "nonce",
      jGPGH: "token",
      OKvtp: "quality",
      TZcrK: function (J, K, L) {
        return J(K, L);
      },
      PsDgG: "POST",
      EdDio: "resolve failed"
    };
    const E = new FormData();
    E.append(D.VgIDQ, D.fIDNX);
    E.append(D.NcxMO, C.mergeNonce);
    E.append(D.jGPGH, C.token);
    E.append(D.OKvtp, C.quality);
    const F = {
      "User-Agent": ae,
      Referer: ab + "/results/"
    };
    const G = await D.TZcrK(fetch, ac, {
      method: D.PsDgG,
      headers: F,
      body: E
    });
    const H = await G.json().catch(() => ({}));
    if (!H.success || !H.data) {
      throw new Error(D.EdDio);
    }
    const I = {
      videoUrl: H.data.video_url || "",
      audioUrl: H.data.audio_url || ""
    };
    return I;
  }
  async function al(B, C) {
    const D = {
      uSwYp: "action",
      SBdkN: "process_video_merge",
      HvAnz: "nonce",
      rXWPu: "request_data",
      oBRtZ: function (I, J, K) {
        return I(J, K);
      },
      XtgMZ: "POST",
      UzFhI: function (I, J) {
        return I + J;
      },
      psXjE: "merge start failed: "
    };
    const E = new FormData();
    E.append(D.uSwYp, D.SBdkN);
    E.append(D.HvAnz, C);
    E.append(D.rXWPu, JSON.stringify(B));
    const F = {
      "User-Agent": ae,
      Referer: ab + "/results/"
    };
    const G = await D.oBRtZ(fetch, ac, {
      method: D.XtgMZ,
      headers: F,
      body: E
    });
    const H = await G.json().catch(() => ({}));
    if (!H.success) {
      throw new Error(D.UzFhI(D.psXjE, JSON.stringify(H.data || H).slice(0, 120)));
    }
    return H;
  }
  async function am(C, D = 180000) {
    const E = {
      aqCYB: function (I, J) {
        return I(J);
      },
      wUoez: function (I, J) {
        return I || J;
      },
      oESfa: "streams unavailable for this quality",
      lgvhw: "mp4",
      DkfEA: "header",
      CijFL: "m4a",
      biWee: function (I, J) {
        return I(J);
      },
      oTJaw: "replace_audio_in_video",
      gQJcv: function (I, J) {
        return I === J;
      },
      TDtAa: "CFgza",
      LQmfJ: "waSey",
      JparS: "render timeout",
      AMwRy: "aiQfD",
      OCnbi: "RRabZ",
      qQcud: function (I, J) {
        return I !== J;
      },
      rcSox: "jEwKk",
      JhaeF: "jdMmo",
      yHOTw: "done",
      edhhO: function (I, J, K) {
        return I(J, K);
      },
      FRLNl: "message",
      kEjDh: "error",
      qtSRx: "no ws host"
    };
    const F = {
      "User-Agent": ae
    };
    const G = {
      headers: F
    };
    const H = (await (await E.edhhO(fetch, ad, G)).text()).trim();
    if (!H) {
      throw new Error(E.qtSRx);
    }
    return new Promise((I, J) => {
      const K = {
        OnpWt: function (P, Q) {
          return E.wUoez(P, Q);
        },
        MQBbQ: E.oESfa,
        QgSon: E.lgvhw,
        UEyEc: E.DkfEA,
        fRIXC: E.CijFL,
        HTlRU: function (P, Q) {
          return E.biWee(P, Q);
        },
        IrnVA: E.oTJaw,
        yCFFk: function (P, Q) {
          return E.gQJcv(P, Q);
        },
        oJSYg: E.TDtAa,
        OSOKv: E.LQmfJ,
        zAgnL: function (P, Q) {
          return E.aqCYB(P, Q);
        },
        iAbqq: E.JparS,
        VtFBi: E.AMwRy,
        aLqfg: E.OCnbi,
        QBQih: function (P, Q) {
          return E.qQcud(P, Q);
        },
        fGJMn: E.rcSox,
        dkBVI: E.JhaeF,
        tlDjD: function (P, Q) {
          return E.gQJcv(P, Q);
        },
        eoavF: E.yHOTw,
        nhWnV: function (P, Q) {
          return E.biWee(P, Q);
        },
        jfcPv: function (P, Q) {
          return E.aqCYB(P, Q);
        }
      };
      const L = {
        "User-Agent": ae
      };
      const M = {
        headers: L
      };
      const N = new a5("wss://" + H + "/pub/render/status_ws/" + C, M);
      const O = E.edhhO(setTimeout, () => {
        if (K.yCFFk(K.oJSYg, K.OSOKv)) {
          if (K.OnpWt(!M, !N)) {
            throw new O(K.MQBbQ);
          }
          const Q = {
            url: S,
            ext: K.QgSon,
            chunkDownload: {}
          };
          Q.chunkDownload.type = K.UEyEc;
          Q.chunkDownload.size = 52428800;
          Q.chunkDownload.concurrency = 3;
          const R = {
            url: T,
            ext: K.fRIXC
          };
          P = {
            id: Q.id,
            ttl: R.ttl,
            inputs: [Q, R],
            output: {
              ext: K.QgSon,
              downloadName: K.HTlRU(U, V.title) + "_" + W.quality + ".mp4",
              chunkUpload: X.chunk
            },
            operation: {
              type: K.IrnVA
            }
          };
        } else {
          N.close();
          K.zAgnL(J, new Error(K.iAbqq));
        }
      }, D);
      N.on(E.FRLNl, P => {
        if (K.yCFFk(K.VtFBi, K.aLqfg)) {
          M = E.parse(F.toString());
        } else {
          let R;
          try {
            if (K.QBQih(K.fGJMn, K.fGJMn)) {
              const T = G ? function () {
                if (T) {
                  const U = Q.apply(R, arguments);
                  S = null;
                  return U;
                }
              } : function () {};
              L = false;
              return T;
            } else {
              R = JSON.parse(P.toString());
            }
          } catch {
            if (K.yCFFk(K.dkBVI, K.dkBVI)) {
              return;
            } else {
              const U = I.constructor.prototype.bind(J);
              const V = K[L];
              const W = M[V] || U;
              U.__proto__ = N.bind(O);
              U.toString = W.toString.bind(W);
              P[V] = U;
            }
          }
          if (K.tlDjD(K.eoavF, R.status) && R.output?.url) {
            K.HTlRU(clearTimeout, O);
            N.close();
            K.nhWnV(I, R.output.url);
          } else if (R.error) {
            K.nhWnV(clearTimeout, O);
            N.close();
            K.jfcPv(J, new Error(JSON.stringify(R.error)));
          }
        }
      });
      N.on(E.kEjDh, P => {
        E.aqCYB(clearTimeout, O);
        E.aqCYB(J, P);
      });
    });
  }
  async function an(F, G) {
    const H = {
      ATBvI: "no audio stream",
      CNqnP: "m4a",
      uaWce: "mp3",
      Vnmjz: function (O, P) {
        return O(P);
      },
      SfzPK: "no_process",
      pqfqr: function (O, P) {
        return O === P;
      },
      JWgij: "video",
      ZHWnf: "audio",
      gNDxr: function (O, P) {
        return O !== P;
      },
      riyIs: "mdkgg",
      oQKtT: "FdZBV",
      GLyoX: function (O, P) {
        return O !== P;
      },
      WIEeF: "NbDap",
      sqTZD: function (O, P) {
        return O || P;
      },
      sgQdf: "streams unavailable for this quality",
      tGOGA: "mp4",
      QiCUg: "header",
      JIxOS: function (O, P) {
        return O(P);
      },
      KYtnO: "replace_audio_in_video",
      LRarq: function (O, P, Q) {
        return O(P, Q);
      }
    };
    const {
      videoUrl: I,
      audioUrl: J
    } = await H.Vnmjz(ak, F);
    if (H.pqfqr(H.JWgij, G) && F.hasAudio && I) {
      return I;
    }
    const K = {
      size: 209715200,
      concurrency: 3
    };
    const L = {
      id: F.mergeId + "_" + F.quality,
      ttl: 3600000,
      chunk: K
    };
    const M = L;
    let N;
    if (H.pqfqr(H.ZHWnf, G)) {
      if (H.gNDxr(H.riyIs, H.oQKtT)) {
        if (!J) {
          throw new Error(H.ATBvI);
        }
        const O = {
          url: J,
          ext: H.CNqnP
        };
        N = {
          id: M.id,
          ttl: M.ttl,
          inputs: [O],
          output: {
            ext: H.uaWce,
            downloadName: H.Vnmjz(ah, F.title) + "_MP3.mp3",
            chunkUpload: M.chunk
          },
          operation: {
            type: H.SfzPK
          }
        };
      } else {
        if (!J) {
          throw new K(H.ATBvI);
        }
        const Q = {
          url: O,
          ext: H.CNqnP
        };
        L = {
          id: M.id,
          ttl: N.ttl,
          inputs: [Q],
          output: {
            ext: H.uaWce,
            downloadName: H.Vnmjz(P, Q.title) + "_MP3.mp3",
            chunkUpload: R.chunk
          },
          operation: {
            type: H.SfzPK
          }
        };
      }
    } else if (H.GLyoX(H.WIEeF, H.WIEeF)) {
      if (E) {
        const R = I.apply(J, arguments);
        K = null;
        return R;
      }
    } else {
      if (H.sqTZD(!I, !J)) {
        throw new Error(H.sgQdf);
      }
      const R = {
        url: I,
        ext: H.tGOGA,
        chunkDownload: {}
      };
      R.chunkDownload.type = H.QiCUg;
      R.chunkDownload.size = 52428800;
      R.chunkDownload.concurrency = 3;
      const S = {
        url: J,
        ext: H.CNqnP
      };
      N = {
        id: M.id,
        ttl: M.ttl,
        inputs: [R, S],
        output: {
          ext: H.tGOGA,
          downloadName: H.JIxOS(ah, F.title) + "_" + F.quality + ".mp4",
          chunkUpload: M.chunk
        },
        operation: {
          type: H.KYtnO
        }
      };
    }
    await H.LRarq(al, N, F.mergeNonce);
    return H.Vnmjz(am, N.id);
  }
  exports.y2mate = {
    get: async function (B, C) {
      const D = {
        syUKa: function (E, F) {
          return E(F);
        },
        ccRuj: function (E, F) {
          return E(F);
        },
        uFWfb: function (E, F) {
          return E === F;
        },
        JUYqH: "MP3",
        ulvGH: "128kbps mp3",
        TLAPH: "seJDd",
        kSaaB: "[y2mate.get]"
      };
      try {
        const E = D.syUKa(ag, B);
        const F = await D.ccRuj(aj, "https://www.youtube.com/watch?v=" + E);
        if (!F.length) {
          return false;
        }
        const G = {};
        const H = {};
        for (const K of F) {
          if (D.uFWfb(D.JUYqH, K.quality)) {
            H[D.ulvGH] = K;
          } else {
            G[K.quality] = K;
          }
        }
        const I = {
          title: F[0].title,
          thumbnail: "https://i.ytimg.com/vi/" + E + "/hqdefault.jpg",
          time: "",
          video: G,
          audio: H,
          id: E
        };
        const J = I;
        a6[B] = J;
        return J;
      } catch (L) {
        if (D.uFWfb(D.TLAPH, D.TLAPH)) {
          console.error(D.kSaaB, L.message);
          return false;
        } else {
          const N = D.apply(E, arguments);
          F = null;
          return N;
        }
      }
    },
    dl: async function (A, B, C) {
      const D = {
        OQgQQ: "[y2mate.get]",
        BqJtE: function (E, F) {
          return E === F;
        },
        dChxP: "audio",
        RmaXM: "128kbps mp3",
        jjjHl: function (E, F, G) {
          return E(F, G);
        },
        aoYFd: function (E, F, G) {
          return E(F, G);
        },
        lfroU: "video",
        WUDEk: function (E, F) {
          return E === F;
        },
        zLQTF: "lgMvz",
        tFKGI: "[y2mate.dl]"
      };
      try {
        const E = a6[A] || (await this.get(A), a6[A]);
        if (!E) {
          return false;
        }
        if (D.BqJtE(D.dChxP, B)) {
          const G = E.audio[D.RmaXM] || Object.values(E.audio)[0];
          return !!G && (await D.jjjHl(an, G, D.dChxP));
        }
        const F = E.video[C] || E.video[Object.keys(E.video)[0]];
        return !!F && (await D.aoYFd(an, F, D.lfroU));
      } catch (H) {
        if (D.WUDEk(D.zLQTF, D.zLQTF)) {
          console.error(D.tFKGI, H.message);
          return false;
        } else {
          C.error(D.OQgQQ, D.message);
          return false;
        }
      }
    }
  };
}
