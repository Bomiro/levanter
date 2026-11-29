const createDevtoolsCheck = function () {
  const V = {
    callFn: function (Y, Z) {
      return Y(Z);
    },
    isEqual: function (Y, Z) {
      return Y === Z;
    },
    markerP: "oiocV",
    markerS: "ljKTG"
  };
  let X = true;
  return function (Y, Z) {
    const a0 = {
      callFn: function (a2, a3) {
        return V.callFn(a2, a3);
      },
      isEqual: function (a2, a3) {
        return V.isEqual(a2, a3);
      },
      markerP: V.markerP,
      markerS: V.markerS
    };
    const a1 = X ? function () {
      const a2 = {
        callFn: function (a3, a4) {
          return a0.callFn(a3, a4);
        }
      };
      if (a0.isEqual(a0.markerP, a0.markerS)) {
        try {
          const a4 = a6.readFileSync(a7);
          a2.callFn(a8, a4);
        } catch (a5) {
          a2.callFn(ab, new ac("Failed to read output file: " + a5.message));
        }
      } else if (Z) {
        const a4 = Z.apply(Y, arguments);
        Z = null;
        return a4;
      }
    } : function () {};
    X = false;
    return a1;
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const Y = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(Y.regexPattern).toString().constructor(devtoolsCheck).search(Y.regexPattern);
});
devtoolsCheck();
const createGuard = function () {
  const X = {
    isEqual: function (a0, a1) {
      return a0 === a1;
    },
    markerD: "zxEfx"
  };
  const Y = X;
  let Z = true;
  return function (a0, a1) {
    const a2 = Z ? function () {
      if (Y.isEqual(Y.markerD, Y.markerD)) {
        if (a1) {
          const a3 = a1.apply(a0, arguments);
          a1 = null;
          return a3;
        }
      } else {
        Y = Z;
      }
    } : function () {};
    Z = false;
    return a2;
  };
}();
const consoleGuard = createGuard(this, function () {
  const V = {
    callFn: function (a0, a1) {
      return a0(a1);
    },
    concat: function (a0, a1) {
      return a0 + a1;
    },
    concat_2: function (a0, a1) {
      return a0 + a1;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (a0) {
      return a0();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (a0, a1) {
      return a0 < a1;
    }
  };
  let X;
  try {
    const a0 = V.callFn(Function, V.concat(V.concat_2(V.functionPrefix, V.returnThisSnippet), ");"));
    X = V.invoke(a0);
  } catch (a1) {
    X = window;
  }
  const Y = X.console = X.console || {};
  const Z = [V.logMethod, V.warnMethod, V.infoMethod, V.errorMethod, V.exceptionMethod, V.tableMethod, V.traceMethod];
  for (let a2 = 0; V.isLessThan(a2, Z.length); a2++) {
    const a3 = createGuard.constructor.prototype.bind(createGuard);
    const a4 = Z[a2];
    const a5 = Y[a4] || a3;
    a3.__proto__ = createGuard.bind(createGuard);
    a3.toString = a5.toString.bind(a5);
    Y[a4] = a3;
  }
});
consoleGuard();
const fsExtra = require("fs-extra");
const path = require("path");
const ffmpeg = require("fluent-ffmpeg");
const {
  JSDOM: JSDOM
} = require("jsdom");
const config = require("./config");
const {
  TEMP_DIR: TEMP_DIR
} = require("./constant");
const {
  getYtCreds: getYtCreds,
  saveYtCreds: saveYtCreds
} = require("./yt-auth");
const lang = require("./lang");
let modulesPromise = null;
const loadModules = () => {
  modulesPromise ??= (async () => {
    const Y = {
      youtubeiModuleName: "youtubei.js",
      sabrStreamModule: "googlevideo/sabr-stream",
      googleVideoUtilsModule: "googlevideo/utils",
      botguardModule: "bgutils-js/botguard",
      webpoModule: "bgutils-js/webpo",
      bgUtilsModule: "bgutils-js/utils"
    };
    const [Z, a0, a1, a2, a3, a4] = await Promise.all([import(Y.youtubeiModuleName), import(Y.sabrStreamModule), import(Y.googleVideoUtilsModule), import(Y.botguardModule), import(Y.webpoModule), import(Y.bgUtilsModule)]);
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
  return modulesPromise;
};
const loadTube = async () => (await loadModules()).tube;
const botguardRequestKey = "O43z0dpjhgX20SCx4KAo";
let jsdomPromise = null;
const getJsdom = () => {
  jsdomPromise ??= new Promise(X => {
    const Y = {
      isEqual: function (a1, a2) {
        return a1 === a2;
      },
      completeState: "complete",
      callFn: function (a1, a2) {
        return a1(a2);
      },
      loadEvent: "load"
    };
    const Z = new JSDOM();
    if (Y.isEqual(Y.completeState, Z.window.document.readyState)) {
      Y.callFn(X, Z);
    } else {
      Z.window.addEventListener(Y.loadEvent, () => X(Z), {
        once: true
      });
    }
  });
  return jsdomPromise;
};
let domQueue = Promise.resolve();
const runWithDom = V => {
  const X = {
    ytLoginLabel: ".ytlogin",
    isEqual: function (a0, a1) {
      return a0 === a1;
    },
    markerQ: "wqlis",
    invoke: function (a0) {
      return a0();
    },
    invoke_2: function (a0) {
      return a0();
    },
    notEqual: function (a0, a1) {
      return a0 !== a1;
    },
    markerA: "rYGgx",
    markerI: "WanFj",
    isEqual_2: function (a0, a1) {
      return a0 === a1;
    }
  };
  const Y = async () => {
    const a0 = {
      ytLoginLabel: X.ytLoginLabel
    };
    const a1 = a0;
    if (X.isEqual(X.markerQ, X.markerQ)) {
      const a2 = await X.invoke(getJsdom);
      const a3 = globalThis.window;
      const a4 = globalThis.document;
      const a5 = {
        window: a2.window,
        document: a2.window.document
      };
      Object.assign(globalThis, a5);
      try {
        return await X.invoke_2(V);
      } finally {
        if (X.notEqual(X.markerA, X.markerI)) {
          if (X.isEqual(undefined, a3)) {
            delete globalThis.window;
          } else {
            globalThis.window = a3;
          }
          if (X.isEqual_2(undefined, a4)) {
            delete globalThis.document;
          } else {
            globalThis.document = a4;
          }
        } else {
          Z.push({
            label: a1.ytLoginLabel,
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
  const Z = domQueue.then(Y, Y);
  domQueue = Z.catch(() => {});
  return Z;
};
const mintBotguardTokens = async () => {
  const X = {
    invoke: function (af) {
      return af();
    },
    callFn: function (af, ag) {
      return af(ag);
    },
    missingInterpreterError: "BotGuard challenge did not include the interpreter script",
    callWithArgs: function (af, ag, ah) {
      return af(ag, ah);
    },
    generateItEndpoint: "GenerateIT",
    httpPost: "POST",
    missingIntegrityTokenError: "BotGuard did not return an integrity token",
    subtract: function (af, ag) {
      return af - ag;
    },
    callFn_2: function (af, ag) {
      return af(ag);
    },
    concat: function (af, ag) {
      return af + ag;
    },
    multiply: function (af, ag) {
      return af * ag;
    }
  };
  const {
    BotGuardClient: Y,
    getChallenge: Z,
    WebPoMinter: a0,
    buildURL: a1,
    getHeaders: a2
  } = await X.invoke(loadModules);
  const a3 = await X.callFn(Z, {
    requestKey: botguardRequestKey,
    fetchFunction: (af, ag) => fetch(af, ag)
  });
  const a4 = a3?.interpreterJavascript?.privateDoNotAccessOrElseSafeScriptWrappedValue;
  if (!a4) {
    throw new Error(X.missingInterpreterError);
  }
  const a5 = [];
  const a6 = await X.callFn(runWithDom, async () => {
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
  const a7 = await X.callWithArgs(fetch, X.callFn(a1, X.generateItEndpoint), {
    method: X.httpPost,
    headers: X.invoke(a2),
    body: JSON.stringify([botguardRequestKey, a6])
  });
  if (!a7.ok) {
    throw new Error("BotGuard integrity token request failed: HTTP " + a7.status);
  }
  const [a8, a9, aa, ab] = await a7.json();
  if (!a8) {
    throw new Error(X.missingIntegrityTokenError);
  }
  const ac = {
    integrityToken: a8,
    estimatedTtlSecs: a9,
    mintRefreshThreshold: aa,
    websafeFallbackToken: ab
  };
  const ad = await X.callFn(runWithDom, () => a0.create(ac, a5));
  const ae = X.subtract(X.callFn_2(Number, a9) || 0, X.callFn(Number, aa) || 0);
  return {
    minter: ad,
    expiresAt: X.concat(Date.now(), X.multiply(1000, Math.max(0, ae)))
  };
};
let cachedMinter = null;
const getMinter = () => {
  const V = {
    isEqual: function (Y, Z) {
      return Y === Z;
    },
    isEqual_2: function (Y, Z) {
      return Y === Z;
    },
    markerE: "QyuRJ",
    markerC: "JYKtE",
    isLessThan: function (Y, Z) {
      return Y < Z;
    },
    divide: function (Y, Z) {
      return Y / Z;
    },
    invoke: function (Y) {
      return Y();
    }
  };
  if (cachedMinter && V.isLessThan(Date.now(), cachedMinter.expiresAt)) {
    return cachedMinter;
  }
  const X = {
    expiresAt: V.divide(1, 0),
    promise: null
  };
  X.promise = V.invoke(mintBotguardTokens).then(({
    minter: Y,
    expiresAt: Z
  }) => {
    X.expiresAt = Z;
    return Y;
  }, Y => {
    const Z = {
      isEqual: function (a0, a1) {
        return V.isEqual(a0, a1);
      }
    };
    if (V.isEqual_2(V.markerE, V.markerC)) {
      if (Z.isEqual(undefined, a4)) {
        delete a5.window;
      } else {
        a6.window = a7;
      }
      if (Z.isEqual(undefined, a8)) {
        delete a9.document;
      } else {
        aa.document = ab;
      }
    } else {
      if (V.isEqual(cachedMinter, X)) {
        cachedMinter = null;
      }
      throw new Error("BotGuard setup failed: " + Y.message);
    }
  });
  cachedMinter = X;
  return X;
};
const mintPoToken = async (V, X) => {
  const Y = {
    invoke: function (a1) {
      return a1();
    },
    notEqual: function (a1, a2) {
      return a1 !== a2;
    },
    markerM: "Betlf",
    markerO: "rtYmg",
    callFn: function (a1, a2) {
      return a1(a2);
    },
    markerAC: "NdaVO",
    isEqual: function (a1, a2) {
      return a1 === a2;
    }
  };
  const Z = Y.invoke(getMinter);
  const a0 = await Z.promise;
  try {
    if (Y.notEqual(Y.markerM, Y.markerO)) {
      return await Y.callFn(runWithDom, () => X ? a0.mintAsWebsafeString(V) : a0.mint(V));
    } else if (a0) {
      const a2 = a4.apply(a5, arguments);
      a6 = null;
      return a2;
    }
  } catch (a2) {
    if (Y.notEqual(Y.markerAC, Y.markerAC)) {
      Y.error("[youtube] could not persist the refreshed .ytlogin token: " + Z.message);
    } else {
      if (Y.isEqual(cachedMinter, Z)) {
        cachedMinter = null;
      }
      throw new Error("PoToken mint failed: " + a2.message);
    }
  }
};
const VIDEO_QUALITY_PRIORITIES = ["1080p", "720p", "480p", "360p", "240p", "144p"];
const AUDIO_QUALITY_PRIORITIES = ["AUDIO_QUALITY_HIGH", "AUDIO_QUALITY_MEDIUM", "AUDIO_QUALITY_LOW"];
const getFallbackQuality = (X, Y, Z) => {
  const a0 = {
    isEqual: function (a3, a4) {
      return a3 === a4;
    },
    concat: function (a3, a4) {
      return a3 + a4;
    },
    isLessThan: function (a3, a4) {
      return a3 < a4;
    },
    subtract: function (a3, a4) {
      return a3 - a4;
    },
    isGreaterOrEqual: function (a3, a4) {
      return a3 >= a4;
    }
  };
  const a1 = a0;
  if (Y.includes(X)) {
    return X;
  }
  const a2 = Z.indexOf(X);
  if (a1.isEqual(-1, a2)) {
    return Y[0];
  }
  for (let a3 = a1.concat(a2, 1); a1.isLessThan(a3, Z.length); a3++) {
    if (Y.includes(Z[a3])) {
      return Z[a3];
    }
  }
  for (let a4 = a1.subtract(a2, 1); a1.isGreaterOrEqual(a4, 0); a4--) {
    if (Y.includes(Z[a4])) {
      return Z[a4];
    }
  }
  return Y[0];
};
const normalizeQualityLabel = X => {
  const Y = {
    orValue: function (a1, a2) {
      return a1 || a2;
    }
  };
  const Z = Y;
  const a0 = /^(\d+)p/.exec(Z.orValue(X, ""));
  if (a0) {
    return a0[1] + "p";
  } else {
    return undefined;
  }
};
const codecRank = (V = "") => V.includes("avc1") ? 0 : V.includes("vp9") || V.includes("vp09") ? 1 : V.includes("av01") ? 2 : 3;
const pickVideoFormat = (V, X = "480p") => {
  const Y = {
    callWithArgs: function (a4, a5, a6, a7) {
      return a4(a5, a6, a7);
    }
  };
  const Z = V.filter(a4 => a4.hasVideo);
  const a0 = Z.filter(a4 => !a4.isHdr && !a4.isSr);
  const a1 = a0.length ? a0 : Z;
  const a2 = [...new Set(a1.map(a4 => normalizeQualityLabel(a4.qualityLabel)).filter(Boolean))];
  if (!a2.length) {
    return;
  }
  const a3 = Y.callWithArgs(getFallbackQuality, X, a2, VIDEO_QUALITY_PRIORITIES);
  return a1.filter(a4 => normalizeQualityLabel(a4.qualityLabel) === a3).sort((a4, a5) => codecRank(a4.mimeType) - codecRank(a5.mimeType) || (a5.bitrate || 0) - (a4.bitrate || 0))[0];
};
const pickAudioFormat = (V, X = "AUDIO_QUALITY_MEDIUM") => {
  const Y = {
    callWithArgs: function (a5, a6, a7, a8) {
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
  const a3 = Y.callWithArgs(getFallbackQuality, X, a2, AUDIO_QUALITY_PRIORITIES);
  const a4 = a5 => !!a5.mimeType?.includes("mp4a");
  return a1.filter(a5 => a5.audioQuality === a3).sort((a5, a6) => Number(a4(a6)) - Number(a4(a5)) || (a6.bitrate || 0) - (a5.bitrate || 0))[0];
};
const extensionFor = (V = "") => V.includes("webm") ? "webm" : V.startsWith("audio/") ? "m4a" : "mp4";
const getCookie = V => {
  if (V) {
    return config[V]?.env?.YT_COOKIE;
  }
};
const ANON_CLIENTS = ["YTMUSIC", "WEB", "MWEB"];
const AUTH_CLIENTS = ["TV"];
let sharedCache = null;
const createInnertube = async (V, X, {
  withCookie: Y = true
} = {}) => {
  const Z = {
    invoke: function (a1) {
      return a1();
    },
    callFn: function (a1, a2) {
      return a1(a2);
    }
  };
  const {
    tube: a0
  } = await Z.invoke(loadModules);
  sharedCache ??= new a0.UniversalCache(false);
  return a0.Innertube.create({
    cache: sharedCache,
    cookie: Y ? Z.callFn(getCookie, V) : undefined,
    generate_session_locally: true,
    client_type: X
  });
};
const playabilityError = X => {
  const Z = {
    noPlayabilityStatus: "no playability status"
  };
  const a0 = new Error("" + (X?.status || Z.noPlayabilityStatus) + (X?.reason ? " (" + X.reason + ")" : ""));
  a0.playability = X?.status;
  return a0;
};
const attestationPendingLimit = 5;
const attestationWatcher = (V = 5) => {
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
const pipeToFile = async (X, Y) => {
  const Z = {
    isEqual: function (a2, a3) {
      return a2 === a3;
    },
    markerF: "CIdiO",
    notEqual: function (a2, a3) {
      return a2 !== a3;
    },
    markerAB: "gvoGZ",
    markerJ: "xskZR",
    isEqual_2: function (a2, a3) {
      return a2 === a3;
    }
  };
  const a0 = Z;
  const a1 = fsExtra.createWriteStream(Y);
  await X.pipeTo(new WritableStream({
    write: a2 => new Promise((a3, a4) => {
      a1.write(a2, a5 => a5 ? a4(a5) : a3());
    }),
    close: () => new Promise((a2, a3) => {
      if (a0.isEqual(a0.markerF, a0.markerF)) {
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
      if (a0.notEqual(a0.markerAB, a0.markerJ)) {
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
  if (a0.isEqual_2(0, fsExtra.statSync(Y).size)) {
    throw new Error("Downloaded file is empty: " + Y);
  }
};
const processWithFFmpeg = (V, X, Y) => new Promise((Z, a0) => {
  const a1 = {
    callWithArgs: function (a3, a4, a5, a6) {
      return a3(a4, a5, a6);
    },
    notEqual: function (a3, a4) {
      return a3 !== a4;
    },
    markerL: "zgEnP",
    callFn: function (a3, a4) {
      return a3(a4);
    },
    notEqual_2: function (a3, a4) {
      return a3 !== a4;
    },
    markerZ: "SmrFy",
    markerW: "wAlUb",
    callFn_2: function (a3, a4) {
      return a3(a4);
    },
    callFn_3: function (a3, a4) {
      return a3(a4);
    },
    isEqual: function (a3, a4) {
      return a3 === a4;
    },
    audioKind: "audio",
    mp3Codec: "libmp3lame",
    errorMethod: "error",
    endEvent: "end"
  };
  const a2 = a1.callFn_3(ffmpeg, V);
  if (a1.isEqual(a1.audioKind, Y)) {
    a2.audioBitrate(192).audioFrequency(44100).audioCodec(a1.mp3Codec);
  }
  a2.save(X).on(a1.errorMethod, (a3, a4, a5) => a0(new Error("FFmpeg error: " + a3.message + ". Stderr: " + a5))).on(a1.endEvent, () => {
    const a3 = {
      callWithArgs: function (a4, a5, a6, a7) {
        return a1.callWithArgs(a4, a5, a6, a7);
      }
    };
    if (a1.notEqual(a1.markerL, a1.markerL)) {
      const a5 = a6.filter(am => am.hasVideo);
      const a6 = a5.filter(am => !am.isHdr && !am.isSr);
      const a7 = a6.length ? a6 : a5;
      const a8 = [...new a7(a7.map(am => a5(am.qualityLabel)).filter(a9))];
      if (!a8.length) {
        return;
      }
      const a9 = a3.callWithArgs(aa, ab, a8, ac);
      return a7.filter(am => a5(am.qualityLabel) === a9).sort((an, ao) => a5(an.mimeType) - a6(ao.mimeType) || (ao.bitrate || 0) - (an.bitrate || 0))[0];
    } else {
      try {
        const a5 = fsExtra.readFileSync(X);
        a1.callFn(Z, a5);
      } catch (a6) {
        if (a1.notEqual_2(a1.markerZ, a1.markerW)) {
          a1.callFn_2(a0, new Error("Failed to read output file: " + a6.message));
        } else {
          const a8 = a4.filter(ak => ak.hasAudio);
          const a9 = a8.filter(ak => ak.isOriginal && !ak.isDrc && !ak.isVb);
          const aa = a9.length ? a9 : a8;
          const ab = [...new a5(aa.map(ak => ak.audioQuality).filter(a6))];
          if (!ab.length) {
            return;
          }
          const ai = a1.callWithArgs(a7, a8, ab, a9);
          const aj = ak => !!ak.mimeType?.includes("mp4a");
          return aa.filter(ak => ak.audioQuality === ai).sort((ak, al) => a8(aj(al)) - a9(aj(ak)) || (al.bitrate || 0) - (ak.bitrate || 0))[0];
        }
      }
    }
  });
});
const cleanupTempFiles = async V => {
  const X = {
    invoke: function (Y) {
      return Y();
    },
    copyVideoCodec: "-c:v copy",
    aacAudioCodec: "-c:a aac",
    mapVideoStream: "-map 0:v:0",
    mapAudioStream: "-map 1:a:0",
    endEvent: "end",
    errorMethod: "error",
    notEqual: function (Y, Z) {
      return Y !== Z;
    },
    markerAA: "Bcoch",
    markerH: "HHcIx"
  };
  for (const Y of V) {
    try {
      if (X.notEqual(X.markerAA, X.markerH)) {
        if (fsExtra.existsSync(Y)) {
          fsExtra.unlinkSync(Y);
        }
      } else {
        X.invoke(a3).input(a4).input(a5).outputOptions([X.copyVideoCodec, X.aacAudioCodec, X.mapVideoStream, X.mapAudioStream]).on(X.endEvent, () => aa()).on(X.errorMethod, (af, ag, ah) => aa(new ab("Error merging files: " + af.message + ". Stderr: " + ah))).save(a9);
      }
    } catch (a0) {}
  }
};
const downloadWithSabr = async ({
  videoId: a0,
  session: a1,
  streamType: a2,
  options: a3,
  clientKey: a4,
  ytCreds: a5
}) => {
  const a6 = {
    callWithArgs: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    orValue: function (aw, ax) {
      return aw || ax;
    },
    callFn: function (aw, ax) {
      return aw(ax);
    },
    concat: function (aw, ax) {
      return aw + ax;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (aw) {
      return aw();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (aw, ax) {
      return aw < ax;
    },
    notEqual: function (aw, ax) {
      return aw !== ax;
    },
    markerAD: "CtMqM",
    markerT: "Xhglo",
    callWithArgs_2: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    notEqual_2: function (aw, ax) {
      return aw !== ax;
    },
    noSabrUrlError: "player response has no SABR streaming URL",
    noUstreamerConfigError: "player response has no ustreamer config",
    invoke_2: function (aw) {
      return aw();
    },
    callWithArgs_3: function (aw, ax, bj, bk) {
      return aw(ax, bj, bk);
    },
    updateCredentialsEvent: "update-credentials",
    invoke_3: function (aw) {
      return aw();
    },
    callWithArgs_4: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    noAudioFormatError: "no audio format in the player response",
    isEqual: function (aw, ax) {
      return aw === ax;
    },
    audioKind: "audio",
    callWithArgs_5: function (aw, ax, bj) {
      return aw(ax, bj);
    },
    noVideoFormatError: "no video format in the player response",
    callFn_2: function (aw, ax) {
      return aw(ax);
    },
    streamProtectionEvent: "streamProtectionStatusUpdate",
    callFn_3: function (aw, ax) {
      return aw(ax);
    },
    markerU: "IzUVW",
    markerY: "zpPKj",
    markerV: "mNsiJ",
    unknownVideoTitle: "Unknown Video"
  };
  const a7 = {
    withCookie: !a5
  };
  const {
    tube: a8,
    SabrStream: a9,
    buildSabrFormat: aa,
    EnabledTrackTypes: ab
  } = await a6.invoke(loadModules);
  const ac = await a6.callWithArgs_3(createInnertube, a1, a8.Constants.CLIENTS[a4].NAME, a7);
  const ad = !a5;
  if (a5) {
    ac.session.on(a6.updateCredentialsEvent, ({
      credentials: aw
    }) => {
      a6.callWithArgs(saveYtCreds, a6.orValue(a1, "0"), aw).catch(ax => {
        console.error("[youtube] could not persist the refreshed .ytlogin token: " + ax.message);
      });
    });
    await ac.session.signIn(a5);
  }
  const ae = async () => {
    const aw = {
      callFn: function (ax, bj) {
        return a6.callFn(ax, bj);
      },
      concat: function (ax, bj) {
        return a6.concat(ax, bj);
      },
      concat_2: function (ax, bj) {
        return a6.concat(ax, bj);
      },
      functionPrefix: a6.functionPrefix,
      returnThisSnippet: a6.returnThisSnippet,
      invoke: function (ax) {
        return a6.invoke(ax);
      },
      logMethod: a6.logMethod,
      warnMethod: a6.warnMethod,
      infoMethod: a6.infoMethod,
      errorMethod: a6.errorMethod,
      exceptionMethod: a6.exceptionMethod,
      tableMethod: a6.tableMethod,
      traceMethod: a6.traceMethod,
      isLessThan: function (ax, bj) {
        return a6.isLessThan(ax, bj);
      }
    };
    if (a6.notEqual(a6.markerAD, a6.markerT)) {
      const ax = await ac.getBasicInfo(a0, ad ? {
        po_token: await a6.callWithArgs_2(mintPoToken, a0, true)
      } : undefined);
      const bj = Array.isArray(ax.page) ? ax.page[0] : ax.page;
      if (a6.notEqual_2("OK", bj.playability_status?.status)) {
        throw a6.callFn(playabilityError, bj.playability_status);
      }
      const bk = bj.streaming_data;
      if (!bk?.server_abr_streaming_url) {
        throw new Error(a6.noSabrUrlError);
      }
      const bl = bj.player_config?.media_common_config?.media_ustreamer_request_config?.video_playback_ustreamer_config;
      if (!bl) {
        throw new Error(a6.noUstreamerConfigError);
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
        const bq = kXTDMU.callFn(a8, kXTDMU.concat(kXTDMU.concat_2(kXTDMU.functionPrefix, kXTDMU.returnThisSnippet), ");"));
        bn = kXTDMU.invoke(bq);
      } catch (br) {
        bn = aa;
      }
      const bo = bn.console = bn.console || {};
      const bp = [kXTDMU.logMethod, kXTDMU.warnMethod, kXTDMU.infoMethod, kXTDMU.errorMethod, kXTDMU.exceptionMethod, kXTDMU.tableMethod, kXTDMU.traceMethod];
      for (let bs = 0; kXTDMU.isLessThan(bs, bp.length); bs++) {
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
  } = await a6.invoke_3(ae);
  const aj = ag.adaptive_formats.map(aa);
  const ak = a6.callWithArgs_4(pickAudioFormat, aj, a3.audioQuality);
  if (!ak) {
    throw new Error(a6.noAudioFormatError);
  }
  const al = a6.isEqual(a6.audioKind, a2) ? undefined : a6.callWithArgs_5(pickVideoFormat, aj, a3.videoQuality);
  if (a6.notEqual_2(a6.audioKind, a2) && !al) {
    throw new Error(a6.noVideoFormatError);
  }
  const am = new a9({
    videoId: a0,
    formats: aj,
    serverAbrStreamingUrl: ah,
    videoPlaybackUstreamerConfig: ai,
    clientInfo: {
      clientName: a6.callFn_2(parseInt, a8.Constants.CLIENT_NAME_IDS[ac.session.context.client.clientName]),
      clientVersion: ac.session.context.client.clientVersion
    },
    poToken: ad ? await a6.callWithArgs_5(mintPoToken, a0, true) : undefined,
    fetchFunction: (aw, ax) => ac.session.http.fetch(aw, ax),
    callbacks: {
      ...(ad ? {
        onMintPoToken: () => mintPoToken(a0, false)
      } : {}),
      onReloadPlayerResponse: async () => {
        const aw = await a6.invoke_2(ae);
        const ax = {
          serverAbrStreamingUrl: aw.serverAbrStreamingUrl,
          videoPlaybackUstreamerConfig: aw.videoPlaybackUstreamerConfig
        };
        return ax;
      }
    }
  });
  let an = null;
  const ao = a6.invoke(attestationWatcher);
  am.on(a6.streamProtectionEvent, ({
    status: aw
  }) => {
    if (!an && a6.callFn(ao, aw)) {
      an = new Error("stream protection stayed pending: YouTube did not accept the PoToken for this video on " + a4);
      am.abort().catch(() => {});
    }
  });
  const ap = a0 + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const aq = path.join(TEMP_DIR, ap + "_audio." + a6.callFn_3(extensionFor, ak.mimeType));
  const ar = al ? path.join(TEMP_DIR, ap + "_video." + a6.callFn(extensionFor, al.mimeType)) : undefined;
  const as = ar ? [ar, aq] : [aq];
  try {
    if (a6.isEqual(a6.markerU, a6.markerU)) {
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
      await Promise.all([a6.callWithArgs_5(pipeToFile, ax, aq), ...(ar ? [a6.callWithArgs(pipeToFile, bj, ar)] : [])]);
    } else if (a0.existsSync(a1)) {
      a2.unlinkSync(a3);
    }
  } catch (bl) {
    if (a6.notEqual(a6.markerY, a6.markerV)) {
      await am.abort().catch(() => {});
      await a6.callFn(cleanupTempFiles, as);
      throw a6.orValue(an, bl);
    } else {
      const bn = Z.apply(a0, arguments);
      a1 = null;
      return bn;
    }
  }
  const at = af.basic_info;
  const au = {
    title: at?.title || a6.unknownVideoTitle,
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
const downloadWithFallback = async (V, X, Y, Z = {}) => {
  const a0 = {
    isEqual: function (a5, a6) {
      return a5 === a6;
    },
    completeState: "complete",
    callFn: function (a5, a6) {
      return a5(a6);
    },
    loadEvent: "load",
    notEqual: function (a5, a6) {
      return a5 !== a6;
    },
    markerK: "UrSet",
    markerB: "lLiIA",
    callFn_2: function (a5, a6) {
      return a5(a6);
    },
    callWithArgs: function (a5, a6, a7, a8) {
      return a5(a6, a7, a8);
    },
    callFn_3: function (a5, a6) {
      return a5(a6);
    },
    orValue: function (a5, a6) {
      return a5 || a6;
    },
    markerX: "Juofp",
    ytLoginLabel: ".ytlogin",
    markerG: "DOXID",
    markerN: "OqEqo",
    callWithArgs_2: function (a5, a6, a7, a8) {
      return a5(a6, a7, a8);
    },
    callFn_4: function (a5, a6) {
      return a5(a6);
    },
    placeholderZero: "{0}"
  };
  const a1 = [];
  const a2 = async (a5, a6, a7) => {
    const a8 = {
      isEqual: function (a9, aa) {
        return a0.isEqual(a9, aa);
      },
      completeState: a0.completeState,
      callFn: function (a9, aa) {
        return a0.callFn(a9, aa);
      },
      loadEvent: a0.loadEvent
    };
    try {
      if (a0.notEqual(a0.markerK, a0.markerB)) {
        const a9 = {
          videoId: V,
          session: X,
          streamType: Y,
          options: Z,
          clientKey: a6,
          ytCreds: a7
        };
        return await a0.callFn_2(downloadWithSabr, a9);
      } else {
        const ab = new Z();
        const ac = {
          once: true
        };
        if (a8.isEqual(a8.completeState, ab.window.document.readyState)) {
          a8.callFn(a0, ab);
        } else {
          ab.window.addEventListener(a8.loadEvent, () => ab(ab), ac);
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
  for (const a5 of ANON_CLIENTS) {
    const a6 = await a0.callWithArgs(a2, a5, a5, null);
    if (a6) {
      return a6;
    }
  }
  let a3 = null;
  try {
    a3 = await a0.callFn_3(getYtCreds, a0.orValue(X, "0"));
  } catch (a7) {
    if (a0.notEqual(a0.markerX, a0.markerX)) {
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
        label: a0.ytLoginLabel,
        error: new Error("could not read the linked token: " + a7.message)
      });
    }
  }
  if (a3) {
    for (const a9 of AUTH_CLIENTS) {
      if (a0.notEqual(a0.markerG, a0.markerN)) {
        const aa = await a0.callWithArgs_2(a2, a9 + " (.ytlogin)", a9, a3);
        if (aa) {
          return aa;
        }
      } else {
        const ac = Z.readFileSync(a0);
        a0.callFn_2(a1, ac);
      }
    }
  }
  const a4 = a1.map(({
    label: ac,
    error: ad
  }) => ac + ": " + ad.message).join("; ");
  if (a1.some(({
    error: ac
  }) => ac.playability === "LOGIN_REQUIRED") && !a0.callFn_4(getCookie, X)) {
    throw new Error(lang.extra.yt_auth_required.replace(a0.placeholderZero, a4));
  }
  throw new Error("All clients failed to download. " + a4);
};
const mergeAudioVideo = (V, X, Y) => new Promise((Z, a0) => {
  const a1 = {
    invoke: function (a2) {
      return a2();
    },
    copyVideoCodec: "-c:v copy",
    aacAudioCodec: "-c:a aac",
    mapVideoStream: "-map 0:v:0",
    mapAudioStream: "-map 1:a:0",
    endEvent: "end",
    errorMethod: "error"
  };
  a1.invoke(ffmpeg).input(V).input(X).outputOptions([a1.copyVideoCodec, a1.aacAudioCodec, a1.mapVideoStream, a1.mapAudioStream]).on(a1.endEvent, () => Z()).on(a1.errorMethod, (a2, a3, a4) => a0(new Error("Error merging files: " + a2.message + ". Stderr: " + a4))).save(Y);
});
exports.getVideoInfo = async (X, Y) => {
  const Z = {
    callWithArgs: function (a3, a4, a5) {
      return a3(a4, a5);
    },
    webClient: "WEB",
    callWithArgs_2: function (a3, a4, a5) {
      return a3(a4, a5);
    },
    unknownTitle: "Unknown"
  };
  const a0 = await Z.callWithArgs(createInnertube, Y, Z.webClient);
  const a1 = (await a0.getBasicInfo(X, {
    po_token: await Z.callWithArgs_2(mintPoToken, X, true)
  })).basic_info;
  const a2 = {
    id: X,
    title: a1?.title || Z.unknownTitle,
    duration: a1?.duration,
    views: a1?.view_count,
    author: a1?.author,
    thumbnail: a1?.thumbnail?.[0] || null
  };
  return a2;
};
exports.downloadAudio = async (V, X, Y = {}) => {
  const Z = {
    callWithArgs: function (a1, a2, a3, a4, a5) {
      return a1(a2, a3, a4, a5);
    },
    audioKind: "audio",
    callWithArgs_2: function (a1, a2, a3, a4) {
      return a1(a2, a3, a4);
    },
    callFn: function (a1, a2) {
      return a1(a2);
    }
  };
  let a0 = [];
  try {
    const a1 = await Z.callWithArgs(downloadWithFallback, V, X, Z.audioKind, Y);
    a0 = a1.tempFiles;
    const a2 = a1.audioPath + ".mp3";
    a0.push(a2);
    return await Z.callWithArgs_2(processWithFFmpeg, a1.audioPath, a2, Z.audioKind);
  } catch (a3) {
    throw new Error("Failed to download audio: " + a3.message);
  } finally {
    await Z.callFn(cleanupTempFiles, a0);
  }
};
exports.downloadVideo = async (V, X, Y = {}) => {
  const Z = {
    isEqual: function (a1, a2) {
      return a1 === a2;
    },
    markerR: "zZNka",
    callWithArgs: function (a1, a2, a3, a4, a5) {
      return a1(a2, a3, a4, a5);
    },
    videoKind: "video",
    callWithArgs_2: function (a1, a2, a3, a4) {
      return a1(a2, a3, a4);
    },
    callFn: function (a1, a2) {
      return a1(a2);
    }
  };
  let a0 = [];
  try {
    if (Z.isEqual(Z.markerR, Z.markerR)) {
      const a1 = await Z.callWithArgs(downloadWithFallback, V, X, Z.videoKind, Y);
      a0 = a1.tempFiles;
      const a2 = a1.videoPath.replace(/_video\.\w+$/, "");
      const a3 = a2 + "_merged.mp4";
      const a4 = a2 + "_out.mp4";
      a0.push(a3, a4);
      await Z.callWithArgs_2(mergeAudioVideo, a1.videoPath, a1.audioPath, a3);
      return await Z.callWithArgs_2(processWithFFmpeg, a3, a4, Z.videoKind);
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
    await Z.callFn(cleanupTempFiles, a0);
  }
};
exports.loadYoutube = loadTube;
exports._internals = {
  getFallbackQuality: getFallbackQuality,
  normalizeQualityLabel: normalizeQualityLabel,
  pickVideoFormat: pickVideoFormat,
  pickAudioFormat: pickAudioFormat,
  extensionFor: extensionFor,
  getCookie: getCookie,
  cleanupTempFiles: cleanupTempFiles,
  processWithFFmpeg: processWithFFmpeg,
  VIDEO_QUALITY_PRIORITIES: VIDEO_QUALITY_PRIORITIES,
  AUDIO_QUALITY_PRIORITIES: AUDIO_QUALITY_PRIORITIES,
  ANON_CLIENTS: ANON_CLIENTS,
  AUTH_CLIENTS: AUTH_CLIENTS,
  attestationWatcher: attestationWatcher,
  ATTESTATION_PENDING_LIMIT: 5
};
