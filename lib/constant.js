const af = require("sharp");
af.cache(false);
af.concurrency(1);
const ag = require("fs-extra");
const ah = require("fluent-ffmpeg");
const ai = require("path");
const {
  exec: aj
} = require("child_process");
const ak = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: al
} = require("./test/test");
const am = al();
const {
  NodeCache: an
} = require("@cacheable/node-cache");
const ao = {
  stdTTL: 300,
  useClones: false
};
exports.chats = new an(ao);
const ap = ai.join(__dirname, "../temp");
exports.TEMP_DIR = ap;
const aq = am == ak;
if (aq) {
  async function ar(p) {
    const q = {
      HzNXq: function (v, w) {
        return v(w);
      },
      GSEHm: function (v, w) {
        return v || w;
      },
      MDaHl: function (v, w) {
        return v !== w;
      },
      EwnaD: "SisJD",
      lQyGA: function (v, w) {
        return v(w);
      },
      mgABL: function (v, w) {
        return v || w;
      },
      UMijS: function (v, w) {
        return v(w);
      }
    };
    return new Promise((v, w) => {
      const x = {
        GkNiR: function (z, A) {
          return q.HzNXq(z, A);
        },
        wZaOE: function (z, A) {
          return q.HzNXq(z, A);
        },
        uEIti: function (z, A) {
          return q.GSEHm(z, A);
        },
        bMoHu: function (z, A) {
          return q.MDaHl(z, A);
        },
        fuflD: q.EwnaD,
        RWklX: function (z, A) {
          return q.lQyGA(z, A);
        },
        TACbU: function (z, A) {
          return q.mgABL(z, A);
        }
      };
      q.UMijS(ah, p).ffprobe((z, A) => {
        if (x.bMoHu(x.fuflD, x.fuflD)) {
          if (z) {
            return x.GkNiR(A, B);
          }
          const C = C?.format?.duration;
          x.wZaOE(D, x.uEIti(C, undefined));
        } else {
          if (z) {
            return x.RWklX(w, z);
          }
          const C = A?.format?.duration;
          x.wZaOE(v, x.TACbU(C, undefined));
        }
      });
    });
  }
  const as = {
    fit: "inside"
  };
  exports.genThumbnail = async (p, q = 64, v = 64) => (await af(p).resize(q, q, as).jpeg({
    quality: v
  }).toBuffer()).toString("base64");
  exports.writeStream = (p, q, v) => {
    Object.defineProperty(p, q, v);
  };
  exports.extractVideoThumb = p => new Promise(async (q, v) => {
    const w = {
      yCecG: "(((.+)+)+)+$",
      VOkSM: function (C, D) {
        return C === D;
      },
      xTlnW: "diHVr",
      Oerga: function (C, D) {
        return C(D);
      },
      oteqz: function (C, D) {
        return C(D);
      },
      opaqA: function (C, D) {
        return C(D);
      },
      HLCti: function (C, D) {
        return C(D);
      },
      nVOXB: function (C, D, E) {
        return C(D, E);
      },
      ZeDjW: "ApdPR",
      dQawr: "YIhTD",
      JorfL: function (C, D) {
        return C(D);
      }
    };
    const x = Math.random().toString(36).substring(7);
    const z = Buffer.isBuffer(p);
    const A = z ? ai.join(ap, "temp_video_" + x + ".mp4") : p;
    const B = ai.join(ap, "thumb_" + x + ".jpg");
    if (z) {
      ag.writeFileSync(A, p);
    }
    try {
      const C = await w.HLCti(ar, A);
      w.nVOXB(aj, "ffmpeg -y -i \"" + A + "\" -ss 00:00:00.001 -vframes 1 \"" + B + "\"", async (D, E, F) => {
        if (w.VOkSM(w.xTlnW, w.xTlnW)) {
          if (D) {
            if (z && ag.existsSync(A)) {
              ag.unlinkSync(A);
            }
            w.Oerga(v, D);
          } else {
            try {
              const G = ag.readFileSync(B);
              const H = await exports.genThumbnail(G);
              const I = {
                duration: C,
                thumbnail: H
              };
              if (z && ag.existsSync(A)) {
                ag.unlinkSync(A);
              }
              if (ag.existsSync(B)) {
                ag.unlinkSync(B);
              }
              w.oteqz(q, I);
            } catch (J) {
              if (z && ag.existsSync(A)) {
                ag.unlinkSync(A);
              }
              if (ag.existsSync(B)) {
                ag.unlinkSync(B);
              }
              w.Oerga(v, J);
            }
          }
        } else {
          return v.toString().search(bWYIpB.yCecG).toString().constructor(w).search(bWYIpB.yCecG);
        }
      });
    } catch (D) {
      if (w.VOkSM(w.ZeDjW, w.dQawr)) {
        if (F && G.existsSync(H)) {
          I.unlinkSync(J);
        }
        if (K.existsSync(L)) {
          M.unlinkSync(N);
        }
        w.opaqA(O, P);
      } else {
        if (z && ag.existsSync(A)) {
          ag.unlinkSync(A);
        }
        w.JorfL(v, D);
      }
    }
  });
  const at = (p, q, v = 1) => {
    const w = {
      MrnzX: function (z, A) {
        return z > A;
      },
      pXprP: function (z, A) {
        return z > A;
      },
      TiKUK: function (z, A) {
        return z !== A;
      },
      FWaeJ: "kLzIJ",
      RaJAR: "lezTo",
      yWbvD: function (z, A) {
        return z / A;
      },
      CncVB: function (x, z, A, B) {
        return x(z, A, B);
      },
      lbWPs: function (z, A) {
        return z * A;
      }
    };
    if (w.MrnzX(p, 720) || w.pXprP(q, 720)) {
      if (w.TiKUK(w.FWaeJ, w.RaJAR)) {
        v++;
        const x = w.yWbvD(q, p);
        return w.CncVB(at, p /= v, q = w.lbWPs(x, p), v);
      } else {
        const A = C.constructor.prototype.bind(D);
        const B = E[F];
        const C = G[B] || A;
        A.__proto__ = H.bind(I);
        A.toString = C.toString.bind(C);
        J[B] = A;
      }
    }
    return {
      width: Math.floor(p),
      height: Math.floor(q)
    };
  };
  const au = {
    fit: "inside"
  };
  exports.getImgRes = async (p, q) => {
    const v = {
      UIRCg: function (B, C) {
        return B(C);
      },
      zsRzC: function (B, C, D) {
        return B(C, D);
      }
    };
    const w = v.UIRCg(af, p);
    const x = await w.metadata();
    const z = x.height;
    const A = x.width;
    if (q) {
      return v.zsRzC(at, A, z);
    } else {
      return {
        width: A,
        height: z
      };
    }
  };
  exports.genProPic = async (p, q = 720, v = 720, w = 100) => await af(p).resize(q, v, au).jpeg({
    quality: w,
    chromaSubsampling: "4:4:4"
  }).toBuffer();
}
