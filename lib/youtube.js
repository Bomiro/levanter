const aC = require("fs-extra");
const aD = require("path");
const aE = require("fluent-ffmpeg");
const {
  JSDOM: aF
} = require("jsdom");
const aG = require("./config");
const {
  TEMP_DIR: aH
} = require("./constant");
const {
  getYtCreds: aI,
  saveYtCreds: aJ
} = require("./yt-auth");
const aK = require("./lang");
let aL = null;
const aM = () => {
  aL ??= (async () => {
    const Y = {
      wRswl: "youtubei.js",
      bkrNX: "googlevideo/sabr-stream",
      yDsrR: "googlevideo/utils",
      iUejD: "bgutils-js/botguard",
      qkAGR: "bgutils-js/webpo",
      SXDPe: "bgutils-js/utils"
    };
    const [Z, a0, a1, a2, a3, a4] = await Promise.all([import(Y.wRswl), import(Y.bkrNX), import(Y.yDsrR), import(Y.iUejD), import(Y.qkAGR), import(Y.SXDPe)]);
    Z.Platform.load({
      ...Z.Platform.shim,
      eval: a5 => new Function(typeof a5 == "string" ? a5 : a5.output)()
    });
    return {
      tube: Z,
      SabrStream: a0.SabrStream,
      buildSabrFormat: a1.buildSabrFormat,
      EnabledTrackTypes: a1.EnabledTrackTypes,
      BotGuardClient: a2.BotGuardClient,
      getChallenge: a2.getChallenge,
      WebPoMinter: a3.WebPoMinter,
      buildURL: a4.buildURL,
      getHeaders: a4.getHeaders
    };
  })();
  return aL;
};
const aN = async () => (await aM()).tube;
const aO = "O43z0dpjhgX20SCx4KAo";
let aP = null;
const aQ = () => {
  aP ??= new Promise(X => {
    const Y = {
      fqWYg: function (a1, a2) {
        return a1 === a2;
      },
      BpRWz: "complete",
      lLbfv: function (a1, a2) {
        return a1(a2);
      },
      pyPgM: "load"
    };
    const Z = new aF();
    if (Y.fqWYg(Y.BpRWz, Z.window.document.readyState)) {
      Y.lLbfv(X, Z);
    } else {
      Z.window.addEventListener(Y.pyPgM, () => X(Z), {
        once: true
      });
    }
  });
  return aP;
};
let aR = Promise.resolve();
const aS = V => {
  const X = {
    ywbvy: ".ytlogin",
    oXlUw: function (a0, a1) {
      return a0 === a1;
    },
    ZPOjx: "wqlis",
    fyXSA: function (a0) {
      return a0();
    },
    ahRTb: function (a0) {
      return a0();
    },
    jFQDO: function (a0, a1) {
      return a0 !== a1;
    },
    ADDLL: "rYGgx",
    KtyUN: "WanFj",
    LHmxY: function (a0, a1) {
      return a0 === a1;
    }
  };
  const Y = async () => {
    const a0 = {
      eMzAY: X.ywbvy
    };
    const a1 = a0;
    if (X.oXlUw(X.ZPOjx, X.ZPOjx)) {
      const a2 = await X.fyXSA(aQ);
      const a3 = globalThis.window;
      const a4 = globalThis.document;
      const a5 = {
        window: a2.window,
        document: a2.window.document
      };
      Object.assign(globalThis, a5);
      try {
        return await X.ahRTb(V);
      } finally {
        if (X.jFQDO(X.ADDLL, X.KtyUN)) {
          if (X.oXlUw(undefined, a3)) {
            delete globalThis.window;
          } else {
            globalThis.window = a3;
          }
          if (X.LHmxY(undefined, a4)) {
            delete globalThis.document;
          } else {
            globalThis.document = a4;
          }
        } else {
          Z.push({
            label: a1.eMzAY,
            error: new a0("could not read the linked token: " + a1.message)
          });
        }
      }
    } else {
      for (const a9 of a2) {
        try {
          if (a5.existsSync(a9)) {
            a6.unlinkSync(a9);
          }
        } catch (aa) {}
      }
    }
  };
  const Z = aR.then(Y, Y);
  aR = Z.catch(() => {});
  return Z;
};
const aT = async () => {
  const X = {
    bcgqW: function (af) {
      return af();
    },
    smywo: function (af, ag) {
      return af(ag);
    },
    YBvfJ: "BotGuard challenge did not include the interpreter script",
    azVBp: function (af, ag, ah) {
      return af(ag, ah);
    },
    DaZmQ: "GenerateIT",
    AphZU: "POST",
    hYBiU: "BotGuard did not return an integrity token",
    LGZIR: function (af, ag) {
      return af - ag;
    },
    Crgvx: function (af, ag) {
      return af(ag);
    },
    udTpj: function (af, ag) {
      return af + ag;
    },
    gzfTY: function (af, ag) {
      return af * ag;
    }
  };
  const {
    BotGuardClient: Y,
    getChallenge: Z,
    WebPoMinter: a0,
    buildURL: a1,
    getHeaders: a2
  } = await X.bcgqW(aM);
  const a3 = await X.smywo(Z, {
    requestKey: aO,
    fetchFunction: (af, ag) => fetch(af, ag)
  });
  const a4 = a3?.interpreterJavascript?.privateDoNotAccessOrElseSafeScriptWrappedValue;
  if (!a4) {
    throw new Error(X.YBvfJ);
  }
  const a5 = [];
  const a6 = await X.smywo(aS, async () => {
    new Function(a4)();
    const af = {
      program: a3.program,
      globalName: a3.globalName,
      globalObject: globalThis
    };
    const ag = {
      webPoSignalOutput: a5
    };
    return (await Y.create(af)).snapshot(ag);
  });
  const a7 = await X.azVBp(fetch, X.smywo(a1, X.DaZmQ), {
    method: X.AphZU,
    headers: X.bcgqW(a2),
    body: JSON.stringify([aO, a6])
  });
  if (!a7.ok) {
    throw new Error("BotGuard integrity token request failed: HTTP " + a7.status);
  }
  const [a8, a9, aa, ab] = await a7.json();
  if (!a8) {
    throw new Error(X.hYBiU);
  }
  const ac = {
    integrityToken: a8,
    estimatedTtlSecs: a9,
    mintRefreshThreshold: aa,
    websafeFallbackToken: ab
  };
  const ad = await X.smywo(aS, () => a0.create(ac, a5));
  const ae = X.LGZIR(X.Crgvx(Number, a9) || 0, X.smywo(Number, aa) || 0);
  return {
    minter: ad,
    expiresAt: X.udTpj(Date.now(), X.gzfTY(1000, Math.max(0, ae)))
  };
};
let aU = null;
const aV = () => {
  const V = {
    vLryp: function (Y, Z) {
      return Y === Z;
    },
    Jovwt: function (Y, Z) {
      return Y === Z;
    },
    EWWdH: "QyuRJ",
    Bzety: "JYKtE",
    HMdeV: function (Y, Z) {
      return Y < Z;
    },
    Aqgqt: function (Y, Z) {
      return Y / Z;
    },
    VHxlU: function (Y) {
      return Y();
    }
  };
  if (aU && V.HMdeV(Date.now(), aU.expiresAt)) {
    return aU;
  }
  const X = {
    expiresAt: V.Aqgqt(1, 0),
    promise: null
  };
  X.promise = V.VHxlU(aT).then(({
    minter: Y,
    expiresAt: Z
  }) => {
    X.expiresAt = Z;
    return Y;
  }, Y => {
    const Z = {
      keGKY: function (a0, a1) {
        return V.vLryp(a0, a1);
      }
    };
    if (V.Jovwt(V.EWWdH, V.Bzety)) {
      if (Z.keGKY(undefined, a4)) {
        delete a5.window;
      } else {
        a6.window = a7;
      }
      if (Z.keGKY(undefined, a8)) {
        delete a9.document;
      } else {
        aa.document = ab;
      }
    } else {
      if (V.vLryp(aU, X)) {
        aU = null;
      }
      throw new Error("BotGuard setup failed: " + Y.message);
    }
  });
  aU = X;
  return X;
};
const aW = async (V, X) => {
  const Y = {
    yJuxk: function (a1) {
      return a1();
    },
    iiFBO: function (a1, a2) {
      return a1 !== a2;
    },
    QunDg: "Betlf",
    TsneO: "rtYmg",
    WLyEB: function (a1, a2) {
      return a1(a2);
    },
    ziRFU: "NdaVO",
    ioRAz: function (a1, a2) {
      return a1 === a2;
    }
  };
  const Z = Y.yJuxk(aV);
  const a0 = await Z.promise;
  try {
    if (Y.iiFBO(Y.QunDg, Y.TsneO)) {
      return await Y.WLyEB(aS, () => X ? a0.mintAsWebsafeString(V) : a0.mint(V));
    } else if (a0) {
      const a2 = a4.apply(a5, arguments);
      a6 = null;
      return a2;
    }
  } catch (a2) {
    if (Y.iiFBO(Y.ziRFU, Y.ziRFU)) {
      Y.error("[youtube] could not persist the refreshed .ytlogin token: " + Z.message);
    } else {
      if (Y.ioRAz(aU, Z)) {
        aU = null;
      }
      throw new Error("PoToken mint failed: " + a2.message);
    }
  }
};
const aX = ["1080p", "720p", "480p", "360p", "240p", "144p"];
const aY = ["AUDIO_QUALITY_HIGH", "AUDIO_QUALITY_MEDIUM", "AUDIO_QUALITY_LOW"];
const aZ = (X, Y, Z) => {
  const a0 = {
    aezTP: function (a3, a4) {
      return a3 === a4;
    },
    qHFsx: function (a3, a4) {
      return a3 + a4;
    },
    XRtMv: function (a3, a4) {
      return a3 < a4;
    },
    XnfTL: function (a3, a4) {
      return a3 - a4;
    },
    MHdyu: function (a3, a4) {
      return a3 >= a4;
    }
  };
  const a1 = a0;
  if (Y.includes(X)) {
    return X;
  }
  const a2 = Z.indexOf(X);
  if (a1.aezTP(-1, a2)) {
    return Y[0];
  }
  for (let a3 = a1.qHFsx(a2, 1); a1.XRtMv(a3, Z.length); a3++) {
    if (Y.includes(Z[a3])) {
      return Z[a3];
    }
  }
  for (let a4 = a1.XnfTL(a2, 1); a1.MHdyu(a4, 0); a4--) {
    if (Y.includes(Z[a4])) {
      return Z[a4];
    }
  }
  return Y[0];
};
const b0 = X => {
  const Y = {
    SfYUW: function (a1, a2) {
      return a1 || a2;
    }
  };
  const Z = Y;
  const a0 = /^(\d+)p/.exec(Z.SfYUW(X, ""));
  if (a0) {
    return a0[1] + "p";
  } else {
    return undefined;
  }
};
const b1 = (V = "") => V.includes("avc1") ? 0 : V.includes("vp9") || V.includes("vp09") ? 1 : V.includes("av01") ? 2 : 3;
const b2 = (V, X = "480p") => {
  const Y = {
    tgadD: function (a4, a5, a6, a7) {
      return a4(a5, a6, a7);
    }
  };
  const Z = V.filter(a4 => a4.hasVideo);
  const a0 = Z.filter(a4 => !a4.isHdr && !a4.isSr);
  const a1 = a0.length ? a0 : Z;
  const a2 = [...new Set(a1.map(a4 => b0(a4.qualityLabel)).filter(Boolean))];
  if (!a2.length) {
    return;
  }
  const a3 = Y.tgadD(aZ, X, a2, aX);
  return a1.filter(a4 => b0(a4.qualityLabel) === a3).sort((a4, a5) => b1(a4.mimeType) - b1(a5.mimeType) || (a5.bitrate || 0) - (a4.bitrate || 0))[0];
};
const b3 = (V, X = "AUDIO_QUALITY_MEDIUM") => {
  const Y = {
    oXYWO: function (a5, a6, a7, a8) {
      return a5(a6, a7, a8);
    }
  };
  const Z = V.filter(a5 => a5.hasAudio);
  const a0 = Z.filter(a5 => a5.isOriginal && !a5.isDrc && !a5.isVb);
  const a1 = a0.length ? a0 : Z;
  const a2 = [...new Set(a1.map(a5 => a5.audioQuality).filter(Boolean))];
  if (!a2.length) {
    return;
  }
  const a3 = Y.oXYWO(aZ, X, a2, aY);
  const a4 = a5 => !!a5.mimeType?.includes("mp4a");
  return a1.filter(a5 => a5.audioQuality === a3).sort((a5, a6) => Number(a4(a6)) - Number(a4(a5)) || (a6.bitrate || 0) - (a5.bitrate || 0))[0];
};
const b4 = (V = "") => V.includes("webm") ? "webm" : V.startsWith("audio/") ? "m4a" : "mp4";
const b5 = V => {
  if (V) {
    return aG[V]?.env?.YT_COOKIE;
  }
};
const b6 = ["YTMUSIC", "WEB", "MWEB"];
const b7 = ["TV"];
let b8 = null;
const b9 = async (V, X, {
  withCookie: Y = true
} = {}) => {
  const Z = {
    WMvrn: function (a1) {
      return a1();
    },
    CWObo: function (a1, a2) {
      return a1(a2);
    }
  };
  const {
    tube: a0
  } = await Z.WMvrn(aM);
  b8 ??= new a0.UniversalCache(false);
  return a0.Innertube.create({
    cache: b8,
    cookie: Y ? Z.CWObo(b5, V) : undefined,
    generate_session_locally: true,
    client_type: X
  });
};
const ba = X => {
  const Z = {
    xHcxv: "no playability status"
  };
  const a0 = new Error("" + (X?.status || Z.xHcxv) + (X?.reason ? " (" + X.reason + ")" : ""));
  a0.playability = X?.status;
  return a0;
};
const bb = 5;
const bc = (V = 5) => {
  let X = 0;
  return Y => {
    if (Y === 1) {
      X = 0;
    } else if (Y === 2) {
      X += 1;
    }
    return X >= V;
  };
};
const bd = async (X, Y) => {
  const Z = {
    vEPCs: function (a2, a3) {
      return a2 === a3;
    },
    GWGSb: "CIdiO",
    TuEQC: function (a2, a3) {
      return a2 !== a3;
    },
    yihmP: "gvoGZ",
    MVNSJ: "xskZR",
    YEGIX: function (a2, a3) {
      return a2 === a3;
    }
  };
  const a0 = Z;
  const a1 = aC.createWriteStream(Y);
  await X.pipeTo(new WritableStream({
    write: a2 => new Promise((a3, a4) => {
      a1.write(a2, a5 => a5 ? a4(a5) : a3());
    }),
    close: () => new Promise((a2, a3) => {
      if (a0.vEPCs(a0.GWGSb, a0.GWGSb)) {
        a1.end(a4 => a4 ? a3(a4) : a2());
      } else {
        let a5 = 0;
        return a6 => {
          if (a6 === 1) {
            a5 = 0;
          } else if (a6 === 2) {
            a5 += 1;
          }
          return a5 >= a5;
        };
      }
    }),
    abort: () => {
      if (a0.TuEQC(a0.yihmP, a0.MVNSJ)) {
        a1.destroy();
      } else {
        const a3 = {
          label: a0,
          error: a1
        };
        Z.push(a3);
        return null;
      }
    }
  }));
  if (a0.YEGIX(0, aC.statSync(Y).size)) {
    throw new Error("Downloaded file is empty: " + Y);
  }
};
const be = (V, X, Y) => new Promise((Z, a0) => {
  const a1 = {
    pSotb: function (a3, a4, a5, a6) {
      return a3(a4, a5, a6);
    },
    wdBKO: function (a3, a4) {
      return a3 !== a4;
    },
    PzPVA: "zgEnP",
    vHsmT: function (a3, a4) {
      return a3(a4);
    },
    eIjqq: function (a3, a4) {
      return a3 !== a4;
    },
    tvmYq: "SmrFy",
    ixfZq: "wAlUb",
    rgXWo: function (a3, a4) {
      return a3(a4);
    },
    ZcYtx: function (a3, a4) {
      return a3(a4);
    },
    kycvT: function (a3, a4) {
      return a3 === a4;
    },
    HEvfO: "audio",
    TBdqr: "libmp3lame",
    ncYaG: "error",
    wHwSC: "end"
  };
  const a2 = a1.ZcYtx(aE, V);
  if (a1.kycvT(a1.HEvfO, Y)) {
    a2.audioBitrate(192).audioFrequency(44100).audioCodec(a1.TBdqr);
  }
  a2.save(X).on(a1.ncYaG, (a3, a4, a5) => a0(new Error("FFmpeg error: " + a3.message + ". Stderr: " + a5))).on(a1.wHwSC, () => {
    const a3 = {
      aqEOX: function (a4, a5, a6, a7) {
        return a1.pSotb(a4, a5, a6, a7);
      }
    };
    if (a1.wdBKO(a1.PzPVA, a1.PzPVA)) {
      const a5 = a6.filter(am => am.hasVideo);
      const a6 = a5.filter(am => !am.isHdr && !am.isSr);
      const a7 = a6.length ? a6 : a5;
      const a8 = [...new a7(a7.map(am => a5(am.qualityLabel)).filter(a9))];
      if (!a8.length) {
        return;
      }
      const a9 = a3.aqEOX(aa, ab, a8, ac);
      return a7.filter(am => a5(am.qualityLabel) === a9).sort((an, ao) => a5(an.mimeType) - a6(ao.mimeType) || (ao.bitrate || 0) - (an.bitrate || 0))[0];
    } else {
      try {
        const a5 = aC.readFileSync(X);
        a1.vHsmT(Z, a5);
      } catch (a6) {
        if (a1.eIjqq(a1.tvmYq, a1.ixfZq)) {
          a1.rgXWo(a0, new Error("Failed to read output file: " + a6.message));
        } else {
          const a8 = a4.filter(ak => ak.hasAudio);
          const a9 = a8.filter(ak => ak.isOriginal && !ak.isDrc && !ak.isVb);
          const aa = a9.length ? a9 : a8;
          const ab = [...new a5(aa.map(ak => ak.audioQuality).filter(a6))];
          if (!ab.length) {
            return;
          }
          const ai = a1.pSotb(a7, a8, ab, a9);
          const aj = ak => !!ak.mimeType?.includes("mp4a");
          return aa.filter(ak => ak.audioQuality === ai).sort((ak, al) => a8(aj(al)) - a9(aj(ak)) || (al.bitrate || 0) - (ak.bitrate || 0))[0];
        }
      }
    }
  });
});
const bf = async V => {
  const X = {
    OrZdJ: function (Y) {
      return Y();
    },
    UmhtA: "-c:v copy",
    JYAIL: "-c:a aac",
    LegTq: "-map 0:v:0",
    ciQbu: "-map 1:a:0",
    efezA: "end",
    UpSNE: "error",
    evMlU: function (Y, Z) {
      return Y !== Z;
    },
    wpwle: "Bcoch",
    IVhjm: "HHcIx"
  };
  for (const Y of V) {
    try {
      if (X.evMlU(X.wpwle, X.IVhjm)) {
        if (aC.existsSync(Y)) {
          aC.unlinkSync(Y);
        }
      } else {
        X.OrZdJ(a3).input(a4).input(a5).outputOptions([X.UmhtA, X.JYAIL, X.LegTq, X.ciQbu]).on(X.efezA, () => aa()).on(X.UpSNE, (af, ag, ah) => aa(new ab("Error merging files: " + af.message + ". Stderr: " + ah))).save(a9);
      }
    } catch (a0) {}
  }
};
const bg = async ({
  videoId: a0,
  session: a1,
  streamType: a2,
  options: a3,
  clientKey: a4,
  ytCreds: a5
}) => {
  const a6 = {
    jbeJK: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    drYdy: function (aw, ax) {
      return aw || ax;
    },
    bqaqC: function (aw, ax) {
      return aw(ax);
    },
    CxEss: function (aw, ax) {
      return aw + ax;
    },
    UPCpP: "return (function() ",
    KoFUq: "{}.constructor(\"return this\")( )",
    Syhlh: function (aw) {
      return aw();
    },
    NYsjQ: "log",
    AkLHQ: "warn",
    IaBIX: "info",
    ieyMA: "error",
    BWJmy: "exception",
    MBmeD: "table",
    KRLiQ: "trace",
    AKEeE: function (aw, ax) {
      return aw < ax;
    },
    LaggA: function (aw, ax) {
      return aw !== ax;
    },
    zyvvi: "CtMqM",
    bBdzt: "Xhglo",
    elPgN: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    UAklp: function (aw, ax) {
      return aw !== ax;
    },
    phVIh: "player response has no SABR streaming URL",
    HYdET: "player response has no ustreamer config",
    kZrMK: function (aw) {
      return aw();
    },
    QaQts: function (aw, ax, bj, bk) {
      return aw(ax, bj, bk);
    },
    CXSej: "update-credentials",
    QCMtu: function (aw) {
      return aw();
    },
    xVEcm: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    uHubZ: "no audio format in the player response",
    mkDtt: function (aw, ax) {
      return aw === ax;
    },
    rFOBz: "audio",
    WVKIL: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    BzGZi: "no video format in the player response",
    NvEJd: function (aw, ax) {
      return aw(ax);
    },
    hHRkc: "streamProtectionStatusUpdate",
    IoPMA: function (aw, ax) {
      return aw(ax);
    },
    bPXtW: "IzUVW",
    tIwOy: "zpPKj",
    clstT: "mNsiJ",
    vEHUG: "Unknown Video"
  };
  const a7 = {
    withCookie: !a5
  };
  const {
    tube: a8,
    SabrStream: a9,
    buildSabrFormat: aa,
    EnabledTrackTypes: ab
  } = await a6.Syhlh(aM);
  const ac = await a6.QaQts(b9, a1, a8.Constants.CLIENTS[a4].NAME, a7);
  const ad = !a5;
  if (a5) {
    ac.session.on(a6.CXSej, ({
      credentials: aw
    }) => {
      a6.jbeJK(aJ, a6.drYdy(a1, "0"), aw).catch(ax => {
        console.error("[youtube] could not persist the refreshed .ytlogin token: " + ax.message);
      });
    });
    await ac.session.signIn(a5);
  }
  const ae = async () => {
    const aw = {
      RHWQa: function (ax, bj) {
        return a6.bqaqC(ax, bj);
      },
      ngyOf: function (ax, bj) {
        return a6.CxEss(ax, bj);
      },
      AXHik: function (ax, bj) {
        return a6.CxEss(ax, bj);
      },
      qhsBR: a6.UPCpP,
      Elfiy: a6.KoFUq,
      lpJcx: function (ax) {
        return a6.Syhlh(ax);
      },
      aQwwE: a6.NYsjQ,
      xngJS: a6.AkLHQ,
      ccswb: a6.IaBIX,
      hJBHu: a6.ieyMA,
      xCyRl: a6.BWJmy,
      KtsMu: a6.MBmeD,
      SuHlM: a6.KRLiQ,
      HMzrP: function (ax, bj) {
        return a6.AKEeE(ax, bj);
      }
    };
    if (a6.LaggA(a6.zyvvi, a6.bBdzt)) {
      const ax = await ac.getBasicInfo(a0, ad ? {
        po_token: await a6.elPgN(aW, a0, true)
      } : undefined);
      const bj = Array.isArray(ax.page) ? ax.page[0] : ax.page;
      if (a6.UAklp("OK", bj.playability_status?.status)) {
        throw a6.bqaqC(ba, bj.playability_status);
      }
      const bk = bj.streaming_data;
      if (!bk?.server_abr_streaming_url) {
        throw new Error(a6.phVIh);
      }
      const bl = bj.player_config?.media_common_config?.media_ustreamer_request_config?.video_playback_ustreamer_config;
      if (!bl) {
        throw new Error(a6.HYdET);
      }
      return {
        info: ax,
        streamingData: bk,
        serverAbrStreamingUrl: await ac.session.player.decipher(bk.server_abr_streaming_url),
        videoPlaybackUstreamerConfig: bl
      };
    } else {
      let bn;
      try {
        const bq = kXTDMU.RHWQa(a8, kXTDMU.ngyOf(kXTDMU.AXHik(kXTDMU.qhsBR, kXTDMU.Elfiy), ");"));
        bn = kXTDMU.lpJcx(bq);
      } catch (br) {
        bn = aa;
      }
      const bo = bn.console = bn.console || {};
      const bp = [kXTDMU.aQwwE, kXTDMU.xngJS, kXTDMU.ccswb, kXTDMU.hJBHu, kXTDMU.xCyRl, kXTDMU.KtsMu, kXTDMU.SuHlM];
      for (let bs = 0; kXTDMU.HMzrP(bs, bp.length); bs++) {
        const bt = af.constructor.prototype.bind(ag);
        const bu = bp[bs];
        const bv = bo[bu] || bt;
        bt.__proto__ = ah.bind(ai);
        bt.toString = bv.toString.bind(bv);
        bo[bu] = bt;
      }
    }
  };
  const {
    info: af,
    streamingData: ag,
    serverAbrStreamingUrl: ah,
    videoPlaybackUstreamerConfig: ai
  } = await a6.QCMtu(ae);
  const aj = ag.adaptive_formats.map(aa);
  const ak = a6.xVEcm(b3, aj, a3.audioQuality);
  if (!ak) {
    throw new Error(a6.uHubZ);
  }
  const al = a6.mkDtt(a6.rFOBz, a2) ? undefined : a6.WVKIL(b2, aj, a3.videoQuality);
  if (a6.UAklp(a6.rFOBz, a2) && !al) {
    throw new Error(a6.BzGZi);
  }
  const am = new a9({
    videoId: a0,
    formats: aj,
    serverAbrStreamingUrl: ah,
    videoPlaybackUstreamerConfig: ai,
    clientInfo: {
      clientName: a6.NvEJd(parseInt, a8.Constants.CLIENT_NAME_IDS[ac.session.context.client.clientName]),
      clientVersion: ac.session.context.client.clientVersion
    },
    poToken: ad ? await a6.WVKIL(aW, a0, true) : undefined,
    fetchFunction: (aw, ax) => ac.session.http.fetch(aw, ax),
    callbacks: {
      ...(ad ? {
        onMintPoToken: () => aW(a0, false)
      } : {}),
      onReloadPlayerResponse: async () => {
        const aw = await a6.kZrMK(ae);
        const ax = {
          serverAbrStreamingUrl: aw.serverAbrStreamingUrl,
          videoPlaybackUstreamerConfig: aw.videoPlaybackUstreamerConfig
        };
        return ax;
      }
    }
  });
  let an = null;
  const ao = a6.Syhlh(bc);
  am.on(a6.hHRkc, ({
    status: aw
  }) => {
    if (!an && a6.bqaqC(ao, aw)) {
      an = new Error("stream protection stayed pending: YouTube did not accept the PoToken for this video on " + a4);
      am.abort().catch(() => {});
    }
  });
  const ap = a0 + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const aq = aD.join(aH, ap + "_audio." + a6.IoPMA(b4, ak.mimeType));
  const ar = al ? aD.join(aH, ap + "_video." + a6.bqaqC(b4, al.mimeType)) : undefined;
  const as = ar ? [ar, aq] : [aq];
  try {
    if (a6.mkDtt(a6.bPXtW, a6.bPXtW)) {
      const aw = {
        audioFormat: ak,
        videoFormat: al,
        enabledTrackTypes: al ? ab.VIDEO_AND_AUDIO : ab.AUDIO_ONLY,
        isPostLiveDvr: false
      };
      const {
        audioStream: ax,
        videoStream: bj
      } = am.start(aw);
      await Promise.all([a6.WVKIL(bd, ax, aq), ...(ar ? [a6.jbeJK(bd, bj, ar)] : [])]);
    } else if (a0.existsSync(a1)) {
      a2.unlinkSync(a3);
    }
  } catch (bl) {
    if (a6.LaggA(a6.tIwOy, a6.clstT)) {
      await am.abort().catch(() => {});
      await a6.bqaqC(bf, as);
      throw a6.drYdy(an, bl);
    } else {
      const bn = Z.apply(a0, arguments);
      a1 = null;
      return bn;
    }
  }
  const at = af.basic_info;
  const au = {
    title: at?.title || a6.vEHUG,
    duration: at?.duration,
    views: at?.view_count,
    author: at?.author,
    id: at?.id
  };
  const av = {
    audioPath: aq,
    videoPath: ar,
    tempFiles: as,
    metadata: au
  };
  return av;
};
const bh = async (V, X, Y, Z = {}) => {
  const a0 = {
    FbhJy: function (a5, a6) {
      return a5 === a6;
    },
    iuKzu: "complete",
    xCdIk: function (a5, a6) {
      return a5(a6);
    },
    bHdHA: "load",
    iNsRN: function (a5, a6) {
      return a5 !== a6;
    },
    NKzDn: "UrSet",
    ApHLU: "lLiIA",
    OZjPH: function (a5, a6) {
      return a5(a6);
    },
    xdNDz: function (a5, a6, a7, a8) {
      return a5(a6, a7, a8);
    },
    YVBEX: function (a5, a6) {
      return a5(a6);
    },
    TOLhY: function (a5, a6) {
      return a5 || a6;
    },
    khOOZ: "Juofp",
    aUDjk: ".ytlogin",
    HEFED: "DOXID",
    RWVjL: "OqEqo",
    wVcOx: function (a5, a6, a7, a8) {
      return a5(a6, a7, a8);
    },
    pmdbm: function (a5, a6) {
      return a5(a6);
    },
    GTesj: "{0}"
  };
  const a1 = [];
  const a2 = async (a5, a6, a7) => {
    const a8 = {
      zsuVt: function (a9, aa) {
        return a0.FbhJy(a9, aa);
      },
      sPSBk: a0.iuKzu,
      SnkZJ: function (a9, aa) {
        return a0.xCdIk(a9, aa);
      },
      AYbiB: a0.bHdHA
    };
    try {
      if (a0.iNsRN(a0.NKzDn, a0.ApHLU)) {
        const a9 = {
          videoId: V,
          session: X,
          streamType: Y,
          options: Z,
          clientKey: a6,
          ytCreds: a7
        };
        return await a0.OZjPH(bg, a9);
      } else {
        const ab = new Z();
        const ac = {
          once: true
        };
        if (a8.zsuVt(a8.sPSBk, ab.window.document.readyState)) {
          a8.SnkZJ(a0, ab);
        } else {
          ab.window.addEventListener(a8.AYbiB, () => ab(ab), ac);
        }
      }
    } catch (ab) {
      const ac = {
        label: a5,
        error: ab
      };
      a1.push(ac);
      return null;
    }
  };
  for (const a5 of b6) {
    const a6 = await a0.xdNDz(a2, a5, a5, null);
    if (a6) {
      return a6;
    }
  }
  let a3 = null;
  try {
    a3 = await a0.YVBEX(aI, a0.TOLhY(X, "0"));
  } catch (a7) {
    if (a0.iNsRN(a0.khOOZ, a0.khOOZ)) {
      const a9 = a2 ? function () {
        if (a9) {
          const ag = ac.apply(ad, arguments);
          ae = null;
          return ag;
        }
      } : function () {};
      a7 = false;
      return a9;
    } else {
      a1.push({
        label: a0.aUDjk,
        error: new Error("could not read the linked token: " + a7.message)
      });
    }
  }
  if (a3) {
    for (const a9 of b7) {
      if (a0.iNsRN(a0.HEFED, a0.RWVjL)) {
        const aa = await a0.wVcOx(a2, a9 + " (.ytlogin)", a9, a3);
        if (aa) {
          return aa;
        }
      } else {
        const ac = Z.readFileSync(a0);
        a0.OZjPH(a1, ac);
      }
    }
  }
  const a4 = a1.map(({
    label: ac,
    error: ad
  }) => ac + ": " + ad.message).join("; ");
  if (a1.some(({
    error: ac
  }) => ac.playability === "LOGIN_REQUIRED") && !a0.pmdbm(b5, X)) {
    throw new Error(aK.extra.yt_auth_required.replace(a0.GTesj, a4));
  }
  throw new Error("All clients failed to download. " + a4);
};
const bi = (V, X, Y) => new Promise((Z, a0) => {
  const a1 = {
    uveOU: function (a2) {
      return a2();
    },
    ERYsS: "-c:v copy",
    QhiLT: "-c:a aac",
    NAifW: "-map 0:v:0",
    nvyoX: "-map 1:a:0",
    MKEAj: "end",
    HFidr: "error"
  };
  a1.uveOU(aE).input(V).input(X).outputOptions([a1.ERYsS, a1.QhiLT, a1.NAifW, a1.nvyoX]).on(a1.MKEAj, () => Z()).on(a1.HFidr, (a2, a3, a4) => a0(new Error("Error merging files: " + a2.message + ". Stderr: " + a4))).save(Y);
});
exports.getVideoInfo = async (X, Y) => {
  const Z = {
    JoNIO: function (a3, a4, a5) {
      return a3(a4, a5);
    },
    pVgNa: "WEB",
    jINtP: function (a3, a4, a5) {
      return a3(a4, a5);
    },
    vqBbi: "Unknown"
  };
  const a0 = await Z.JoNIO(b9, Y, Z.pVgNa);
  const a1 = (await a0.getBasicInfo(X, {
    po_token: await Z.jINtP(aW, X, true)
  })).basic_info;
  const a2 = {
    id: X,
    title: a1?.title || Z.vqBbi,
    duration: a1?.duration,
    views: a1?.view_count,
    author: a1?.author,
    thumbnail: a1?.thumbnail?.[0] || null
  };
  return a2;
};
exports.downloadAudio = async (V, X, Y = {}) => {
  const Z = {
    YSigm: function (a1, a2, a3, a4, a5) {
      return a1(a2, a3, a4, a5);
    },
    wJDdP: "audio",
    DtPuQ: function (a1, a2, a3, a4) {
      return a1(a2, a3, a4);
    },
    kvdCC: function (a1, a2) {
      return a1(a2);
    }
  };
  let a0 = [];
  try {
    const a1 = await Z.YSigm(bh, V, X, Z.wJDdP, Y);
    a0 = a1.tempFiles;
    const a2 = a1.audioPath + ".mp3";
    a0.push(a2);
    return await Z.DtPuQ(be, a1.audioPath, a2, Z.wJDdP);
  } catch (a3) {
    throw new Error("Failed to download audio: " + a3.message);
  } finally {
    await Z.kvdCC(bf, a0);
  }
};
exports.downloadVideo = async (V, X, Y = {}) => {
  const Z = {
    fqDtQ: function (a1, a2) {
      return a1 === a2;
    },
    ZkusO: "zZNka",
    BZFBF: function (a1, a2, a3, a4, a5) {
      return a1(a2, a3, a4, a5);
    },
    ywblZ: "video",
    ksuQL: function (a1, a2, a3, a4) {
      return a1(a2, a3, a4);
    },
    fFnKs: function (a1, a2) {
      return a1(a2);
    }
  };
  let a0 = [];
  try {
    if (Z.fqDtQ(Z.ZkusO, Z.ZkusO)) {
      const a1 = await Z.BZFBF(bh, V, X, Z.ywblZ, Y);
      a0 = a1.tempFiles;
      const a2 = a1.videoPath.replace(/_video\.\w+$/, "");
      const a3 = a2 + "_merged.mp4";
      const a4 = a2 + "_out.mp4";
      a0.push(a3, a4);
      await Z.ksuQL(bi, a1.videoPath, a1.audioPath, a3);
      return await Z.ksuQL(be, a3, a4, Z.ywblZ);
    } else {
      const a6 = a4.constructor.prototype.bind(a5);
      const a7 = a6[a7];
      const a8 = a8[a7] || a6;
      a6.__proto__ = a9.bind(aa);
      a6.toString = a8.toString.bind(a8);
      ab[a7] = a6;
    }
  } catch (a6) {
    throw new Error("Failed to download video: " + a6.message);
  } finally {
    await Z.fFnKs(bf, a0);
  }
};
exports.loadYoutube = aN;
exports._internals = {
  getFallbackQuality: aZ,
  normalizeQualityLabel: b0,
  pickVideoFormat: b2,
  pickAudioFormat: b3,
  extensionFor: b4,
  getCookie: b5,
  cleanupTempFiles: bf,
  processWithFFmpeg: be,
  VIDEO_QUALITY_PRIORITIES: aX,
  AUDIO_QUALITY_PRIORITIES: aY,
  ANON_CLIENTS: b6,
  AUTH_CLIENTS: b7,
  attestationWatcher: bc,
  ATTESTATION_PENDING_LIMIT: 5
};
