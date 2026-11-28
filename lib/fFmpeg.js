const aQ = require("fluent-ffmpeg");
const aR = require("fs-extra");
// CLEAN-P2-FFMPEG: child_process.exec is gone — every ffmpeg/ffprobe call
// in this file now goes through fluent-ffmpeg, which spawns with an argv
// array and no shell, so no file path can break out into a shell command.
const aT = require("node-webpmux");
const {
  join: aU,
  basename: aV
} = require("path");
const aW = require("./config");
const aX = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: aY
} = require("./test/test");
const aZ = aY();
const b0 = require("google-tts-api");
const b1 = require("sharp");
b1.cache(false);
b1.concurrency(1);
const {
  TEMP_DIR: b2
} = require("./constant");
const b3 = aZ == aX;
const b4 = x => new Date().getTime() + "." + x;
const b5 = y => {
  const A = {
    FqskH: "mention"
  };
  if (y && !y.includes(A.FqskH)) {
    aR.unlink(y, () => {});
  }
};
if (b3) {
  const b6 = async function (z, A, B, C, D = ["🥰"], E = {}) {
    const F = {
      jRrmf: function (P, Q) {
        return P == Q;
      },
      rLOqP: "false",
      AVBTa: function (P, Q) {
        return P || Q;
      },
      BTpgv: function (P, Q) {
        return P === Q;
      },
      CzXYT: "YpnQM",
      zQpbJ: "aICCT",
      wGQVC: "a855bd1fa49c0a05940f8ec2f47dca0b64bbd801e3b2d29e1f654574d4b294c5",
      yjXPC: "utf8"
    };
    const G = F;
    const [H, I] = G.jRrmf(G.rLOqP, aW[B].env.STICKER_PACKNAME) ? [] : aW[B].env.STICKER_PACKNAME.split(",");
    C = G.AVBTa(C, I);
    if (!Array.isArray(D)) {
      D = [D];
    }
    if (A) {
      if (G.BTpgv(G.CzXYT, G.zQpbJ)) {
        z = A;
      } else {
        const [Q, R, S] = A.split(",");
        A = Q;
        C = R;
        D = S;
      }
    } else {
      A = H;
    }
    let J = new aT.Image();
    const K = {
      "sticker-pack-id": G.wGQVC,
      "sticker-pack-name": A,
      "sticker-pack-publisher": C,
      emojis: D,
      ...E
    };
    const L = K;
    let M = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
    let N = Buffer.from(JSON.stringify(L), G.yjXPC);
    let O = Buffer.concat([M, N]);
    O.writeUIntLE(N.length, 14, 4);
    await J.load(z);
    J.exif = O;
    return await J.save(null);
  };
  exports.addExif = b6;
  const b8 = {
    nonanimated: ["-y", "-vcodec libwebp", "-vf", "scale=2006:2006:flags=lanczos:force_original_aspect_ratio=decrease,format=rgba,pad=2006:2006:(ow-iw)/2:(oh-ih)/2:color=#00000000,setsar=1"],
    newnonanimated: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=2006:2006,setsar=1"],
    animated2: ["-t", "15", "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=white@0,fps=15", "-c:v", "libwebp", "-lossless", "0", "-loop", "1", "-preset", "default", "-an", "-pix_fmt", "yuva420p"],
    animated1: ["-y", "-vf", "scale=512:512:flags=lanczos:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000,setsar=1,fps=20", "-lossless 0", "-preset default", "-loop 0", "-an", "-vsync 0", "-s 512:512"],
    newanimated1: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=512:512,setsar=1", "-loop", "0", "-lossless 1", "-preset", "default", "-an", "-vsync", "0", "-s", "512:512"],
    newanimated2: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=512:512,setsar=1,fps=20", "-loop", "0", "-lossless 0", "-preset", "default", "-an", "-vsync", "0", "-s", "512:512"],
    left: ["-vf", "transpose=2"],
    right: ["-vf", "transpose=1"],
    flip: ["-vf", "transpose=2,transpose=2"],
    videor: ["-y", "-vf", "reverse", "-af", "areverse"],
    audior: ["-y", "-af", "areverse"],
    compress: ["-vcodec", "libx265", "-crf", "28"],
    mp3: ["-vn", "-acodec", "libmp3lame", "-q:a", "2"],
    wamp4: ["-c:v", "copy", "-c:a", "aac", "-movflags", "+faststart"],
    opus: ["-vn", "-map_metadata", "-1", "-acodec", "libopus", "-ac", "1", "-ar", "48000", "-b:a", "64k", "-f", "ogg"],
    m4a: ["-vn", "-c:a", "copy"],
    mp3_high: ["-vn", "-acodec", "libmp3lame", "-b:a", "256k"],
    tts: ["-vn", "-acodec", "libopus"],
    photo: [],
    lowmp3: ["-y", "-af", "asetrate=44100*1.3", "-c:a", "libmp3lame", "-q:a", "2"],
    avec: ["-y", "-filter_complex", "[0:a]avectorscope=s=720x1280:rf=5:gf=25:bf=5:draw=line,format=yuv420p[v]", "-map", "[v]", "-map 0:a"],
    pitch: ["-y", "-af", "asetrate=44100*0.9", "-c:a", "libmp3lame", "-q:a", "2"],
    bass: ["-y", "-af", "bass=g=10"],
    treble: ["-y", "-af", "treble=g=10"],
    histo: ["-filter_complex", "[0:a]ahistogram=s=hd480:slide=scroll:scale=log,format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-b:a", "360k"],
    vector: ["-filter_complex", "[0:a]avectorscope=s=512x512:zoom=1.5:rc=0:gc=200:bc=0:rf=0:gf=40:bf=0,format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-b:v", "700k", "-b:a", "360k"],
    crop: ["-y", "-vf", "crop=cw:ch:w:h"]
  };
  exports.getFfmpegBuffer = async (x, y, z) => {
    const A = {
      lptKL: "(((.+)+)+)+$",
      tWAVf: function (G, H) {
        return G !== H;
      },
      jMNRG: "wVITU",
      vwNBQ: "puuok",
      kHFfq: function (G, H) {
        return G(H);
      },
      UbwhZ: function (G, H) {
        return G(H);
      },
      JRPgm: function (G, H) {
        return G(H);
      },
      hlVrd: "crop failed",
      qchIs: function (G, H) {
        return G(H);
      },
      gXmrk: function (G, H) {
        return G(H);
      },
      xZycd: function (G, H) {
        return G(H);
      },
      XMhoN: function (G, H) {
        return G === H;
      },
      znNeG: "tNvLZ",
      tgMGM: "error",
      qDtvN: "end",
      KNXjL: "false",
      mPbpe: function (G, H) {
        return G != H;
      },
      xHlvm: function (G, H, I) {
        return G(H, I);
      }
    };
    let B = A.KNXjL;
    let C = A.KNXjL;
    if (/bass,/.test(z)) {
      B = z.split(",")[1];
      z = z.split(",")[0];
    }
    if (/treble,/.test(z)) {
      C = z.split(",")[1];
      z = z.split(",")[0];
    }
    let D = [...b8[z]];
    if (A.mPbpe(A.KNXjL, B)) {
      D[2] = "bass=g=" + B;
    }
    if (A.mPbpe(A.KNXjL, C)) {
      D[2] = "treble=g=" + C;
    }
    let E = A.qchIs(aQ, x);
    const F = A.xHlvm(aU, b2, y);
    return await new Promise(function (G, H) {
      const I = {
        AoUSp: function (J, K) {
          return A.xZycd(J, K);
        },
        xwrCw: function (J, K) {
          return A.JRPgm(J, K);
        }
      };
      if (A.XMhoN(A.znNeG, A.znNeG)) {
        E.outputOptions(D).save(F).on(A.tgMGM, (J, K, L) => {
          I.AoUSp(b5, x);
          I.AoUSp(b5, F);
          I.xwrCw(H, new Error("FFmpeg error: " + J.message + ". Stderr: " + L));
        }).on(A.qDtvN, async () => {
          const J = {
            DQhPJ: A.lptKL
          };
          const K = J;
          if (A.tWAVf(A.jMNRG, A.vwNBQ)) {
            A.kHFfq(b5, x);
            const L = aR.readFileSync(F);
            A.UbwhZ(b5, F);
            A.UbwhZ(G, L);
          } else {
            return z.toString().search(iciTaJ.DQhPJ).toString().constructor(A).search(iciTaJ.DQhPJ);
          }
        });
      } else if (H) {
        A.JRPgm(I, new J(A.hlVrd));
      } else {
        const K = R.readFileSync(S);
        A.qchIs(T, U);
        A.gXmrk(V, W);
        A.kHFfq(X, K);
      }
    });
  };
  const b9 = x => new Promise(y => {
    const z = {
      hhdAW: function (A, B) {
        return A(B);
      },
      bZSgL: function (A, B) {
        return A(B);
      },
      xEoES: "copy",
      eOcGq: "error",
      zQZZU: "end",
      fKxYV: function (A, B) {
        return A === B;
      },
      goHDf: "ZJlDA",
      wLRTQ: "aWFZb"
    };
    aQ.ffprobe(x, (A, B) => {
      const C = {
        BsdWd: function (D, E) {
          return z.hhdAW(D, E);
        },
        rFkFO: function (D, E) {
          return z.hhdAW(D, E);
        },
        hTvbb: function (D, E) {
          return z.bZSgL(D, E);
        },
        oaesQ: z.xEoES,
        GRiGE: z.eOcGq,
        dipsS: z.zQZZU
      };
      if (z.fKxYV(z.goHDf, z.wLRTQ)) {
        C.hTvbb(L, M).setStartTime(N.trim()).setDuration(O.trim()).withVideoCodec(C.oaesQ).withAudioCodec(C.oaesQ).on(C.GRiGE, a2 => Z(new a0(a2.message))).save(R).on(C.dipsS, async () => {
          let a7 = Z.readFileSync(a0);
          C.BsdWd(a1, a2);
          C.BsdWd(a3, a4);
          C.rFkFO(a5, a7);
        });
      } else {
        z.bZSgL(y, B);
      }
    });
  });
  exports.cropsticker = (x, y, z = 1, A, B = "🥰") => {
    const C = {
      Phdgk: function (F, G, H, I, J, K) {
        return F(G, H, I, J, K);
      },
      RoCDy: function (F, G) {
        return F(G);
      },
      DGgtV: "error",
      ZquCU: "end",
      UvLGh: function (F, G) {
        return F ?? G;
      },
      RoBFA: function (F, G) {
        return F == G;
      },
      FJoyS: function (F, G, H) {
        return F(G, H);
      }
    };
    A = C.UvLGh(A, "0");
    let D = b8.newnonanimated;
    if (C.RoBFA(2, z)) {
      D = b8.newanimated1;
    }
    if (C.RoBFA(3, z)) {
      D = b8.newanimated2;
    }
    const E = C.FJoyS(aU, b2, x + "c.webp");
    return new Promise(function (F, G) {
      const H = {
        gXjBz: function (I, J, K, L, M, N) {
          return C.Phdgk(I, J, K, L, M, N);
        },
        UlJFT: function (I, J) {
          return C.RoCDy(I, J);
        },
        YlYKj: function (I, J) {
          return C.RoCDy(I, J);
        }
      };
      C.RoCDy(aQ, y).outputOptions(D).save(E).on(C.DGgtV, I => G(new Error(I.message))).on(C.ZquCU, async () => {
        const I = await H.gXjBz(b6, E, undefined, A, undefined, [B]).catch(J => new Error(J.message));
        H.UlJFT(b5, y);
        H.YlYKj(b5, E);
        H.UlJFT(F, I);
      });
    });
  };
  exports.sticker = (x, y, z = 1, A, B = "🥰") => {
    const C = {
      FuDJa: function (F, G, H, I, J, K) {
        return F(G, H, I, J, K);
      },
      rCfjU: function (F, G) {
        return F(G);
      },
      aOkDf: function (F, G) {
        return F(G);
      },
      Ndmin: "error",
      mVcNP: "webp",
      gRcLj: "end",
      jjJQd: function (F, G) {
        return F ?? G;
      },
      ETztc: function (F, G) {
        return F == G;
      },
      vQStw: function (F, G) {
        return F == G;
      },
      EsZZE: function (F, G, H) {
        return F(G, H);
      }
    };
    A = C.jjJQd(A, "0");
    let D = b8.nonanimated;
    if (C.ETztc(2, z)) {
      D = b8.animated2;
    }
    if (C.vQStw(3, z)) {
      D = b8.animated1;
    }
    const E = C.EsZZE(aU, b2, x + ".webp");
    return new Promise((F, G) => {
      const H = {
        zrIBD: function (I, J, K, L, M, N) {
          return C.FuDJa(I, J, K, L, M, N);
        },
        VQXIu: function (I, J) {
          return C.rCfjU(I, J);
        },
        nMtvH: function (I, J) {
          return C.aOkDf(I, J);
        }
      };
      C.rCfjU(aQ, y).addOutputOptions(D).save(E).on(C.Ndmin, I => G(I.message)).toFormat(C.mVcNP).on(C.gRcLj, async () => {
        const I = await H.zrIBD(b6, aR.readFileSync(E), undefined, A, undefined, [B]).catch(J => G(J.message));
        H.VQXIu(b5, y);
        H.nMtvH(b5, E);
        H.VQXIu(F, I);
      });
    });
  };
  exports.audioCut = (x, y, z, A = "cut") => {
    const B = {
      dTPbt: function (D, E) {
        return D(E);
      },
      drzEi: function (D, E) {
        return D(E);
      },
      OgOTf: function (D, E) {
        return D(E);
      },
      PMSKF: "copy",
      KVzSV: "error",
      quPZC: "end",
      HJzwy: function (D, E, F) {
        return D(E, F);
      },
      qFSxc: "videotrim.mp4",
      TKfgT: function (D, E) {
        return D !== E;
      },
      lfJiL: "gyzsJ",
      tMHmx: "oaZAd",
      DFqCV: function (D, E) {
        return D(E);
      }
    };
    const C = B.HJzwy(aU, b2, A + ".mp3");
    return new Promise(function (D, E) {
      if (B.TKfgT(B.lfJiL, B.tMHmx)) {
        B.DFqCV(aQ, x).setStartTime(y).setDuration(z).save(C).on(B.KVzSV, F => E(new Error(F.message))).on(B.quPZC, () => {
          const F = aR.readFileSync(C);
          B.dTPbt(D, F);
          B.dTPbt(b5, x);
          B.drzEi(b5, C);
        });
      } else {
        const G = {
          OvOKC: function (I, J) {
            return B.OgOTf(I, J);
          },
          dRsML: function (I, J) {
            return B.dTPbt(I, J);
          },
          upyWh: B.PMSKF,
          PhRDh: B.KVzSV,
          UuNgh: B.quPZC
        };
        const H = B.HJzwy(J, K, B.qFSxc);
        return new L(function (a6, a7) {
          G.OvOKC(H, W).setStartTime(X.trim()).setDuration(Y.trim()).withVideoCodec(G.upyWh).withAudioCodec(G.upyWh).on(G.PhRDh, a8 => a7(new a6(a8.message))).save(H).on(G.UuNgh, async () => {
            let a9 = a6.readFileSync(H);
            G.OvOKC(a7, H);
            G.OvOKC(a6, a7);
            G.dRsML(a6, a9);
          });
        });
      }
    });
  };
  exports.toOpus = (x, y) => {
    const z = {
      NjqnR: function (B, C) {
        return B(C);
      },
      zjAzq: "-af",
      exNwt: "asetpts=N/SR/TB",
      OPibW: "-map_metadata",
      kvJdq: "-c:a",
      ZOzNE: "libopus",
      qFcfP: "-ac",
      YOmsT: "-ar",
      OBugg: "48000",
      gwoIH: "-b:a",
      zAPRm: "64k",
      JgNxd: "-application",
      mzGVS: "voip",
      ZUTJE: "ogg",
      UHmCS: "error",
      bhKcx: "end",
      GDCAR: function (B, C, D) {
        return B(C, D);
      },
      UUyiP: function (B, C) {
        return B === C;
      },
      eoWis: "sfGpY",
      JWkcK: "rbIVM",
      jIziF: function (B, C, D) {
        return B(C, D);
      }
    };
    const A = z.jIziF(aU, b2, z.NjqnR(b4, z.ZUTJE));
    return new Promise(function (B, C) {
      const D = {
        dDepl: function (F, G) {
          return z.NjqnR(F, G);
        },
        iJyIA: z.zjAzq,
        aHStD: z.exNwt,
        fDMWY: z.OPibW,
        tJJNQ: z.kvJdq,
        pCePV: z.ZOzNE,
        HLcJR: z.qFcfP,
        QyOlm: z.YOmsT,
        jHWQH: z.OBugg,
        APqcs: z.gwoIH,
        kvohY: z.zAPRm,
        GGrAp: z.JgNxd,
        qQSVR: z.mzGVS,
        OsWZO: z.ZUTJE,
        ndSpW: z.UHmCS,
        ntazo: z.bhKcx,
        gKcYf: function (F, G, H) {
          return z.GDCAR(F, G, H);
        },
        SNdXI: function (F, G) {
          return z.UUyiP(F, G);
        },
        TZdsm: z.eoWis,
        wyOPi: z.JWkcK,
        wULXa: function (F, G) {
          return z.NjqnR(F, G);
        }
      };
      const E = z.NjqnR(aQ, x).noVideo().outputOptions([z.zjAzq, z.exNwt, z.OPibW, "-1", z.kvJdq, z.ZOzNE, z.qFcfP, "1", z.YOmsT, z.OBugg, z.gwoIH, z.zAPRm, z.JgNxd, z.mzGVS, "-f", z.ZUTJE]);
      if (y) {
        E.duration(y);
      }
      E.save(A).on(z.UHmCS, F => C(new Error(F.message))).on(z.bhKcx, () => {
        if (D.SNdXI(D.TZdsm, D.wyOPi)) {
          const G = {
            nHCJr: function (I, J) {
              return D.dDepl(I, J);
            },
            bsIbt: function (I, J) {
              return D.dDepl(I, J);
            },
            bWUTW: D.iJyIA,
            lCfdH: D.aHStD,
            nwava: D.fDMWY,
            yVOil: D.tJJNQ,
            ivxTc: D.pCePV,
            PLYLm: D.HLcJR,
            ECDBH: D.QyOlm,
            zXCyQ: D.jHWQH,
            dkQBp: D.APqcs,
            nTyxM: D.kvohY,
            rusJa: D.GGrAp,
            xuEWI: D.qQSVR,
            QDLgJ: D.OsWZO,
            gRKyY: D.ndSpW,
            nDXYa: D.ntazo
          };
          const H = D.gKcYf(I, J, D.dDepl(K, D.OsWZO));
          return new L(function (a3, a4) {
            const a5 = G.bsIbt(H, U).noVideo().outputOptions([G.bWUTW, G.lCfdH, G.nwava, "-1", G.yVOil, G.ivxTc, G.PLYLm, "1", G.ECDBH, G.zXCyQ, G.dkQBp, G.nTyxM, G.rusJa, G.xuEWI, "-f", G.QDLgJ]);
            if (V) {
              a5.duration(W);
            }
            a5.save(H).on(G.gRKyY, a6 => a4(new a3(a6.message))).on(G.nDXYa, () => {
              const a6 = a3.readFileSync(H);
              G.nHCJr(a4, H);
              G.nHCJr(a3, a6);
            });
          });
        } else {
          const G = aR.readFileSync(A);
          D.dDepl(b5, A);
          D.wULXa(B, G);
        }
      });
    });
  };
  exports.addAudioToVideo = (x, y) => {
    const z = {
      AqAmA: function (C, D) {
        return C(D);
      },
      TdLPO: function (C, D) {
        return C(D);
      },
      Yemmn: function (C) {
        return C();
      },
      vTYgZ: "-stream_loop",
      NlUgf: "-map",
      SNYZO: "0:v",
      EGNAA: "1:a",
      fQCrZ: "-c:v",
      Tdvcg: "libx264",
      rJTCB: "-pix_fmt",
      PTnnb: "yuv420p",
      xDoHm: "-c:a",
      nLppf: "aac",
      pzLnZ: "-shortest",
      unOIn: "error",
      RXOxr: "end",
      oYNah: function (C, D, E) {
        return C(D, E);
      },
      TezMf: "ogg",
      Zzcph: function (C, D) {
        return C(D);
      },
      zjFaa: "mp4"
    };
    const A = z.oYNah(aU, b2, z.TdLPO(b4, z.TezMf));
    const B = z.oYNah(aU, b2, z.Zzcph(b4, z.zjFaa));
    aR.writeFileSync(A, y);
    return new Promise(function (C, D) {
      const E = {
        yNgCd: function (F, G) {
          return z.AqAmA(F, G);
        },
        aWOpq: function (F, G) {
          return z.TdLPO(F, G);
        }
      };
      z.Yemmn(aQ).input(x).inputOptions([z.vTYgZ, "-1"]).input(A).outputOptions([z.NlUgf, z.SNYZO, z.NlUgf, z.EGNAA, z.fQCrZ, z.Tdvcg, z.rJTCB, z.PTnnb, z.xDoHm, z.nLppf, z.pzLnZ]).save(B).on(z.unOIn, F => D(new Error(F.message))).on(z.RXOxr, () => {
        const F = aR.readFileSync(B);
        E.yNgCd(b5, A);
        E.yNgCd(b5, B);
        E.aWOpq(C, F);
      });
    });
  };
  exports.avm = x => {
    const y = {
      xiWyz: function (B, C) {
        return B(C);
      },
      flqMW: function (B, C) {
        return B === C;
      },
      XlmSX: "cQEoW",
      cZokz: "YTaHH",
      BjbvL: function (B) {
        return B();
      },
      AbXHF: "-map",
      SXxdz: "0:v",
      QKMqd: "1:a",
      GHRxM: "-c:v",
      AXPcE: "copy",
      xVQSS: "-shortest",
      wCEji: "error",
      WWGGv: "end",
      abdej: function (B, C, D) {
        return B(C, D);
      },
      ANJeY: "audvid.mp4",
      KKcHn: "avm"
    };
    x = x.reverse();
    const z = y.abdej(aU, b2, y.ANJeY);
    const A = y.abdej(aU, b2, y.KKcHn);
    return new Promise(function (B, C) {
      const D = {
        qyZQK: function (F, G) {
          return y.xiWyz(F, G);
        },
        xgINm: function (F, G) {
          return y.flqMW(F, G);
        },
        sOuyW: y.XlmSX,
        MsLfL: y.cZokz
      };
      let E = y.BjbvL(aQ);
      x.forEach(F => E.input(aU(A, F)));
      E.outputOptions([y.AbXHF, y.SXxdz, y.AbXHF, y.QKMqd, y.GHRxM, y.AXPcE, y.xVQSS]);
      E.save(z);
      E.on(y.wCEji, F => C(new Error(F.message)));
      E.on(y.WWGGv, () => {
        const F = {
          MRXxu: function (G, H) {
            return D.qyZQK(G, H);
          },
          UkRCP: function (G, H) {
            return D.qyZQK(G, H);
          }
        };
        if (D.xgINm(D.sOuyW, D.MsLfL)) {
          F.MRXxu(F, G);
          F.UkRCP(H, I);
          F.MRXxu(J, new K("FFmpeg error: " + L.message + ". Stderr: " + M));
        } else {
          aR.emptyDirSync(A);
          D.qyZQK(B, aR.readFileSync(z));
          D.qyZQK(b5, z);
        }
      });
    });
  };
  exports.videoHeightWidth = async y => {
    const z = {
      amZlE: function (C, D) {
        return C(D);
      }
    };
    const {
      streams: A
    } = await z.amZlE(b9, y);
    const B = {
      width: A[0].width,
      height: A[0].height
    };
    return B;
  };
  exports.videoTrim = (x, y, z) => {
    const A = {
      hBZFU: function (C, D) {
        return C !== D;
      },
      dAPbJ: "MPyLC",
      EoutA: "hafST",
      MKELs: function (C, D) {
        return C(D);
      },
      XKGvS: function (C, D) {
        return C(D);
      },
      mPhEn: function (C, D) {
        return C(D);
      },
      EAORh: function (C, D) {
        return C(D);
      },
      Fswht: "copy",
      Hpklr: "error",
      QUhwp: "end",
      qYXfw: function (C, D, E) {
        return C(D, E);
      },
      mLWEg: "videotrim.mp4"
    };
    const B = A.qYXfw(aU, b2, A.mLWEg);
    return new Promise(function (C, D) {
      const E = {
        bkAIu: function (F, G) {
          return A.mPhEn(F, G);
        },
        FDVXt: function (F, G) {
          return A.EAORh(F, G);
        },
        fDZNh: function (F, G) {
          return A.MKELs(F, G);
        }
      };
      A.XKGvS(aQ, x).setStartTime(y.trim()).setDuration(z.trim()).withVideoCodec(A.Fswht).withAudioCodec(A.Fswht).on(A.Hpklr, F => D(new Error(F.message))).save(B).on(A.QUhwp, async () => {
        if (A.hBZFU(A.dAPbJ, A.EoutA)) {
          let F = aR.readFileSync(B);
          A.MKELs(b5, B);
          A.MKELs(b5, x);
          A.XKGvS(C, F);
        } else {
          const H = E.readFileSync(F);
          E.bkAIu(G, H);
          E.FDVXt(H, I);
          E.fDZNh(J, K);
        }
      });
    });
  };
  // CLEAN-P2-FFMPEG: `ba` (promisified child_process.exec) removed — it ran
  // shell strings. ffRun runs a configured fluent-ffmpeg command and
  // resolves on "end" / rejects on "error": the same promise contract
  // `ba` had, but the command is spawned with an argv array, no shell.
  const ffRun = cmd => new Promise((y, z) => {
    cmd.on("error", z).on("end", () => y());
  });
  const bb = async x => {
    // CLEAN-P2-FFMPEG: was a shell string via child_process.exec
    // ("ffprobe ... \"" + x + "\"") — a downloaded-media path containing
    // a double quote or $() could break out of the quotes and run
    // arbitrary shell commands. Now uses fluent-ffmpeg's ffprobe, which
    // spawns ffprobe with an argv array and no shell.
    try {
      const data = await new Promise((resolve, reject) => {
        aQ.ffprobe(x, (err, data) => (err ? reject(err) : resolve(data)));
      });
      return (data.streams || []).some(s => s.codec_type === "audio");
    } catch {
      return false;
    }
  };
  exports.hasAudioStream = bb;
  const bc = async x => {
    // CLEAN-P2-FFMPEG: was a shell string via child_process.exec
    // ("ffprobe ... \"" + x + "\"") — same breakout risk as bb above.
    // Now uses fluent-ffmpeg's ffprobe (argv array, no shell). Same
    // values returned: even width/height, fps as num/den or num.
    const data = await new Promise((resolve, reject) => {
      aQ.ffprobe(x, (err, data) => (err ? reject(err) : resolve(data)));
    });
    const stream = (data.streams || []).find(s => s.codec_type === "video");
    if (!stream) throw new Error("no video stream");
    const [D, E] = String(stream.r_frame_rate || "0/0").split("/").map(n => parseInt(n, 10));
    const F = E ? D / E : D;
    const G = parseInt(stream.width, 10);
    const H = parseInt(stream.height, 10);
    return {
      width: G - (G % 2),
      height: H - (H % 2),
      fps: F
    };
  };
  exports.mergeVideo = async () => {
    const x = {
      dUpOj: function (H, I, J) {
        return H(I, J);
      },
      Dklrj: "video.txt",
      rfRRy: function (H, I, J) {
        return H(I, J);
      },
      tEvST: "merge.mp4",
      SniAO: function (H, I, J) {
        return H(I, J);
      },
      jQNcf: "merge",
      qSOut: function (H, I) {
        return H === I;
      },
      PPiVh: "No videos to merge",
      MBlgc: function (H, I) {
        return H(I);
      },
      eFNzJ: function (H, I, J) {
        return H(I, J);
      },
      eeqOT: function (H, I) {
        return H < I;
      },
      GVWiQ: function (H, I) {
        return H + I;
      },
      KPPyw: function (H, I) {
        return H(I);
      }
    };
    const y = x.dUpOj(aU, b2, x.Dklrj);
    const z = x.rfRRy(aU, b2, x.tEvST);
    const A = x.SniAO(aU, b2, x.jQNcf);
    const B = aR.readdirSync(A).sort((H, I) => parseInt(H, 10) - parseInt(I, 10));
    if (x.qSOut(0, B.length)) {
      throw new Error(x.PPiVh);
    }
    const C = [];
    for (const H of B) {
      C.push(await x.MBlgc(bc, x.eFNzJ(aU, A, H)));
    }
    const D = C.reduce((I, J) => J.width * J.height > I.width * I.height ? J : I);
    const E = D.width;
    const F = D.height;
    const G = "scale=" + E + ":" + F + ":force_original_aspect_ratio=decrease,pad=" + E + ":" + F + ":(ow-iw)/2:(oh-ih)/2,setsar=1,fps=" + Math.round(Math.max(...C.map(I => I.fps)));
    try {
      const I = [];
      for (let J = 0; x.eeqOT(J, B.length); J++) {
        const K = x.dUpOj(aU, A, B[J]);
        const L = x.rfRRy(aU, A, "norm_" + J + ".mp4");
        // CLEAN-P2-FFMPEG: was two shell strings via child_process.exec with
        // the input/output paths interpolated in double quotes — a merge
        // filename containing " or $() could break out and run arbitrary
        // commands. Now uses fluent-ffmpeg's argument API (spawned without
        // a shell). Same filter, codecs and output settings.
        const hasAudio = await x.MBlgc(bb, K);
        const cmd = aQ(K)
          .videoFilters(G)
          .outputOptions(["-y", "-map 0:v:0", "-c:v libx264", "-preset slow", "-crf 18", "-pix_fmt yuv420p", "-c:a aac", "-ar 48000", "-ac 2", "-b:a 192k"]);
        if (hasAudio) {
          cmd.outputOptions(["-map 0:a:0"]);
        } else {
          cmd.input("anullsrc=channel_layout=stereo:sample_rate=48000").inputFormat("lavfi").outputOptions(["-map 1:a:0", "-shortest"]);
        }
        await ffRun(cmd.save(L));
        I.push(L);
      }
      aR.writeFileSync(y, x.GVWiQ(I.map(N => "file '" + N + "'").join("\n"), "\n"));
      // CLEAN-P2-FFMPEG: was a shell string via child_process.exec with the
      // concat-list and output paths in double quotes. Now fluent-ffmpeg's
      // argument API (no shell). Same concat format, -safe 0 and -c copy.
      await ffRun(aQ(y).inputOptions(["-f concat", "-safe 0"]).outputOptions(["-y", "-c copy"]).save(z));
      return aR.readFileSync(z);
    } finally {
      aR.emptyDirSync(A);
      if (aR.existsSync(z)) {
        aR.unlinkSync(z);
      }
      if (aR.existsSync(y)) {
        aR.unlinkSync(y);
      }
    }
  };
  exports.blackVideo = x => {
    const y = {
      XSjRa: function (B, C, D) {
        return B(C, D);
      },
      sTxve: function (B, C, D) {
        return B(C, D);
      },
      mSedq: "../media/black.jpg",
      BoUaL: function (B, C) {
        return B(C);
      },
      CubJZ: function (B, C) {
        return B(C);
      },
      Eftgp: "black failed",
      cswHu: function (B, C) {
        return B === C;
      },
      OjISi: "IMzyV",
      zEBbC: function (B, C, D) {
        return B(C, D);
      },
      CEWNp: "toblack.aac",
      huNUg: function (B, C, D) {
        return B(C, D);
      },
      aCIVh: "black.mp4"
    };
    const z = y.XSjRa(aU, b2, y.CEWNp);
    const A = y.huNUg(aU, b2, y.aCIVh);
    return new Promise(function (B, C) {
      const D = {
        MuMHi: function (E, F) {
          return y.BoUaL(E, F);
        },
        hqyqU: function (E, F) {
          return y.CubJZ(E, F);
        },
        ZfSql: y.Eftgp,
        Ptnxg: function (E, F) {
          return y.cswHu(E, F);
        },
        eFLKW: y.OjISi,
        zmQvZ: function (E, F) {
          return y.BoUaL(E, F);
        }
      };
      // CLEAN-P2-FFMPEG: both steps were shell strings via child_process.exec
      // with file paths interpolated in double quotes — a downloaded-media
      // filename containing " or $() could break out and run arbitrary
      // commands. Now both steps use fluent-ffmpeg's argument API (spawned
      // without a shell). Same codecs, filter and output settings.
      // (The old dead else-branch — A.ffprobe on a string — is dropped;
      // it could never run: the condition above it was always true.)
      const blackJpg = y.sTxve(aU, __dirname, y.mSedq);
      ffRun(aQ(x).outputOptions(["-y"]).save(z))
        .then(() => ffRun(aQ().input(blackJpg).inputOptions(["-loop 1", "-framerate 1"]).input(z).outputOptions(["-y", "-map 0", "-map 1:a", "-c:v libx264", "-preset ultrafast", "-profile:v baseline", "-tune stillimage", "-vf", "scale='min(360,iw)':-2,format=yuv420p", "-c:a copy", "-shortest"]).save(A)))
        .then(() => {
          const G = aR.readFileSync(A);
          D.hqyqU(b5, x);
          D.hqyqU(b5, A);
          D.zmQvZ(b5, z);
          D.hqyqU(B, G);
        })
        .catch(() => {
          D.hqyqU(C, new Error(D.ZfSql));
        });
    });
  };
  exports.cropVideo = (x, y, z, A, B) => {
    // CLEAN-P2-CROP: was a shell string via child_process.exec with the crop values
    // interpolated UNQUOTED ("crop=" + y + ":" + z + ...), so a crafted .crop input
    // could inject arbitrary shell commands. Now uses fluent-ffmpeg's argument API
    // (spawned without a shell) and validates the integers again defense-in-depth.
    const D = aU(b2, "croped.mp4");
    return new Promise(function (E, F) {
      const vals = [y, z, A, B].map(Number);
      if (!vals.every(n => Number.isInteger(n) && n >= 0 && n <= 10000) || vals[0] <= 0 || vals[1] <= 0) {
        return F(new Error("crop failed"));
      }
      aQ(x)
        .videoFilters("crop=" + vals[0] + ":" + vals[1] + ":" + vals[2] + ":" + vals[3])
        .outputOptions(["-y", "-c:v libx264", "-crf 1", "-c:a copy"])
        .save(D)
        .on("end", () => {
          const H = aR.readFileSync(D);
          b5(D);
          b5(x);
          E(H);
        })
        .on("error", () => {
          F(new Error("crop failed"));
        });
    });
  };
}
exports.gifToVideo = async x => {
  const y = {
    zrWSq: function (A, B) {
      return A(B);
    },
    FACil: "-pix_fmt yuv420p",
    Ohpvi: "-c:v libx264",
    CjHUH: "-movflags +faststart",
    sWeyk: "-filter:v crop='floor(in_w/2)*2:floor(in_h/2)*2'",
    Xhdsk: "error",
    nhqxI: "end",
    hZsuT: function (A, B, C) {
      return A(B, C);
    }
  };
  const z = y.hZsuT(aU, b2, y.zrWSq(aV, x) + ".mp4");
  return new Promise(function (A, B) {
    const C = {
      PMxVB: function (D, E) {
        return y.zrWSq(D, E);
      },
      JKPVb: function (D, E) {
        return y.zrWSq(D, E);
      }
    };
    y.zrWSq(aQ, x).save(z).outputOptions([y.FACil, y.Ohpvi, y.CjHUH, y.sWeyk]).on(y.Xhdsk, D => B(new Error(D.message))).on(y.nhqxI, function () {
      const D = aR.readFileSync(z);
      C.PMxVB(A, D);
      C.PMxVB(b5, x);
      C.JKPVb(b5, z);
    });
  });
};
exports.videoToGif = async x => {
  const y = {
    voQTd: function (A, B) {
      return A(B);
    },
    UDRMg: function (A, B) {
      return A(B);
    },
    awOaH: function (A, B) {
      return A(B);
    },
    GkMOh: "error",
    dmwDD: "end",
    hLfSe: function (A, B, C) {
      return A(B, C);
    },
    ysmzo: function (A, B) {
      return A(B);
    }
  };
  const z = y.hLfSe(aU, b2, y.ysmzo(aV, x) + ".gif");
  return new Promise(function (A, B) {
    y.awOaH(aQ, x).save(z).on(y.GkMOh, C => B(new Error(C.message))).on(y.dmwDD, function () {
      const C = aR.readFileSync(z);
      y.voQTd(A, C);
      y.UDRMg(b5, x);
      y.voQTd(b5, z);
    });
  });
};
exports.circleSticker = async (y, z, A) => {
  const B = {
    ZymBE: function (E, F) {
      return E ?? F;
    },
    EbtEf: function (E, F) {
      return E(F);
    },
    QUcjG: "cover",
    MlkMD: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\">\n\t<circle cx=\"256\" cy=\"256\" r=\"254\" fill=\"rgba(0, 0, 0, 0)\"/>\n\t\t\t</svg>",
    tEPZm: "dest-in",
    Eikep: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\">\n\t\t\t  <circle cx=\"256\" cy=\"256\" r=\"254\" fill=\"rgba(255, 255, 255, 0)\" stroke=\"rgba(110, 110, 110, 1)\" stroke-width=\"2\" />\n\t\t\t</svg>",
    mNLkz: "over"
  };
  A = B.ZymBE(A, "0");
  const C = z ? await exports.videoToGif(y) : aR.readFileSync(y);
  const D = {
    quality: 100,
    lossless: false
  };
  B.EbtEf(b5, y);
  return await exports.addExif(await B.EbtEf(b1, C).resize(512, 512, {
    fit: B.QUcjG
  }).composite([{
    input: Buffer.from(B.MlkMD),
    blend: B.tEPZm
  }, {
    input: Buffer.from(B.Eikep),
    blend: B.mNLkz
  }]).webp(D).toBuffer(), undefined, A, undefined, []);
};
exports.SpeachToText = async (y, z) => {
  const A = {
    jdpFD: function (D, E) {
      return D(E);
    },
    yUUYU: function (D, E) {
      return D(E);
    },
    VFSRb: "libopus",
    BfkOY: "end",
    WgVeI: function (D, E, F) {
      return D(E, F);
    },
    EzSai: "tts.mp3",
    VNSOv: function (D, E, F) {
      return D(E, F);
    },
    bbhGm: "tts.opus",
    kJllz: "https://translate.google.com",
    QklPm: "base64",
    KgtMJ: function (D, E) {
      return D === E;
    },
    GIIdY: "CgXzd"
  };
  const B = A.WgVeI(aU, b2, A.EzSai);
  const C = A.VNSOv(aU, b2, A.bbhGm);
  try {
    const D = {
      lang: y,
      slow: false,
      host: A.kJllz
    };
    const E = await b0.getAllAudioBase64(z, D);
    aR.writeFileSync(B, Buffer.from(E.map(F => F.base64).join(), A.QklPm), {
      encoding: A.QklPm
    });
    return new Promise(function (F) {
      const G = {
        eOuDD: function (H, I) {
          return A.jdpFD(H, I);
        },
        JegPu: function (H, I) {
          return A.yUUYU(H, I);
        }
      };
      A.yUUYU(aQ, B).audioCodec(A.VFSRb).save(C).on(A.BfkOY, async () => {
        G.eOuDD(b5, B);
        G.eOuDD(F, aR.readFileSync(C));
        G.JegPu(b5, C);
      });
    });
  } catch (F) {
    if (A.KgtMJ(A.GIIdY, A.GIIdY)) {
      throw new Error(F.message);
    } else {
      const H = D ? function () {
        if (H) {
          const R = N.apply(O, arguments);
          P = null;
          return R;
        }
      } : function () {};
      I = false;
      return H;
    }
  }
};
