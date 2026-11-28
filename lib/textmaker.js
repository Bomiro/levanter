const createDevtoolsCheck = function () {
  const m = {
    isEqual: function (q, s) {
      return q === s;
    },
    markerAF: "MFwwq",
    notEqual: function (q, s) {
      return q !== s;
    },
    markerAJ: "OFMBr",
    markerP: "iSPIL",
    invoke: function (q) {
      return q();
    },
    isEqual_2: function (q, s) {
      return q === s;
    },
    markerM: "RfHso",
    markerAB: "pNPNU"
  };
  let p = true;
  return function (q, s) {
    const u = {
      invoke: function (v) {
        return m.invoke(v);
      }
    };
    if (m.isEqual_2(m.markerM, m.markerAB)) {
      const w = w ? function () {
        if (w) {
          const K = G.apply(H, arguments);
          I = null;
          return K;
        }
      } : function () {};
      B = false;
      return w;
    } else {
      const w = p ? function () {
        if (m.isEqual(m.markerAF, m.markerAF)) {
          if (s) {
            if (m.notEqual(m.markerAJ, m.markerP)) {
              const x = s.apply(q, arguments);
              s = null;
              return x;
            } else {
              const z = s.apply(u, arguments);
              v = null;
              return z;
            }
          }
        } else {
          u.invoke(p);
        }
      } : function () {};
      p = false;
      return w;
    }
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const q = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(q.regexPattern).toString().constructor(devtoolsCheck).search(q.regexPattern);
});
devtoolsCheck();
const getGlobalObject = function () {
  const m = {
    infiniteLoopCode: "while (true) {}",
    counterName: "counter",
    callFn: function (q, s) {
      return q(s);
    },
    concat: function (q, s) {
      return q + s;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (q) {
      return q();
    },
    callFn_2: function (q, s) {
      return q(s);
    },
    notEqual: function (q, s) {
      return q !== s;
    },
    markerAL: "unVsC",
    markerT: "bKsJy",
    markerY: "lNpjC",
    markerQ: "GISEP"
  };
  let p = true;
  return function (q, s) {
    const u = {
      callFn: function (v, w) {
        return m.callFn(v, w);
      },
      concat: function (v, w) {
        return m.concat(v, w);
      },
      functionPrefix: m.functionPrefix,
      returnThisSnippet: m.returnThisSnippet,
      invoke: function (v) {
        return m.invoke(v);
      },
      callFn_2: function (v, w) {
        return m.callFn_2(v, w);
      },
      notEqual: function (v, w) {
        return m.notEqual(v, w);
      },
      markerAL: m.markerAL,
      notEqual_2: function (v, w) {
        return m.notEqual(v, w);
      },
      markerT: m.markerT,
      markerY: m.markerY
    };
    if (m.notEqual(m.markerQ, m.markerQ)) {
      return function (w) {}.constructor(m.infiniteLoopCode).apply(m.counterName);
    } else {
      const w = p ? function () {
        if (u.notEqual(u.markerAL, u.markerAL)) {
          const y = u.callFn(q, u.concat(u.concat(u.functionPrefix, u.returnThisSnippet), ");"));
          s = u.invoke(y);
        } else if (s) {
          if (u.notEqual_2(u.markerT, u.markerY)) {
            const y = s.apply(q, arguments);
            s = null;
            return y;
          } else if (s) {
            return w;
          } else {
            u.callFn_2(x, 0);
          }
        }
      } : function () {};
      p = false;
      return w;
    }
  };
}();
(function () {
  const m = {
    regexPattern: "(((.+)+)+)+$",
    concat: function (p, q) {
      return p + q;
    },
    debuggerPrefix: "debu",
    debuggerSuffix: "gger",
    debuggerAction: "action",
    isEqual: function (p, q) {
      return p === q;
    },
    markerAA: "MUSVP",
    generatorFnPattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    callFn: function (p, q) {
      return p(q);
    },
    initEvent: "init",
    concat_2: function (p, q) {
      return p + q;
    },
    chainEvent: "chain",
    inputEvent: "input",
    isEqual_2: function (p, q) {
      return p === q;
    },
    markerAH: "dMZkS",
    markerO: "oWhGW",
    notEqual: function (p, q) {
      return p !== q;
    },
    markerAG: "BtSBO",
    markerH: "XTeOM",
    invoke: function (p) {
      return p();
    },
    callWithArgs: function (p, q, s) {
      return p(q, s);
    }
  };
  m.callWithArgs(getGlobalObject, this, function () {
    const p = {
      concat: function (q, s) {
        return m.concat(q, s);
      },
      debuggerPrefix: m.debuggerPrefix,
      debuggerSuffix: m.debuggerSuffix,
      debuggerAction: m.debuggerAction
    };
    if (m.isEqual(m.markerAA, m.markerAA)) {
      const q = new RegExp(m.generatorFnPattern);
      const s = new RegExp(m.incrementPattern, "i");
      const u = m.callFn(debuggerTrap, m.initEvent);
      if (!q.test(m.concat_2(u, m.chainEvent)) || !s.test(m.concat(u, m.inputEvent))) {
        if (m.isEqual_2(m.markerAH, m.markerO)) {
          return q.toString().search(m.regexPattern).toString().constructor(s).search(m.regexPattern);
        } else {
          m.callFn(u, "0");
        }
      } else if (m.notEqual(m.markerAG, m.markerH)) {
        m.invoke(debuggerTrap);
      } else {
        const x = s.apply(u, arguments);
        v = null;
        return x;
      }
    } else {
      (function () {
        return true;
      }).constructor(p.concat(p.debuggerPrefix, p.debuggerSuffix)).call(p.debuggerAction);
    }
  })();
})();
const debuggerCheck = function () {
  const m = {
    generatorFnPattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    callFn: function (q, s) {
      return q(s);
    },
    initEvent: "init",
    concat: function (q, s) {
      return q + s;
    },
    chainEvent: "chain",
    inputEvent: "input",
    callFn_2: function (q, s) {
      return q(s);
    },
    invoke: function (q) {
      return q();
    },
    callWithArgs: function (q, s, u) {
      return q(s, u);
    },
    debuggerPrefix: "debu",
    debuggerSuffix: "gger",
    stateObjectName: "stateObject",
    notEqual: function (q, s) {
      return q !== s;
    },
    markerN: "zfaBz",
    markerAN: "OBNqU",
    markerA: "DJzhi",
    isEqual: function (q, s) {
      return q === s;
    },
    markerU: "oDSui"
  };
  let p = true;
  return function (q, s) {
    const u = {
      generatorFnPattern: m.generatorFnPattern,
      incrementPattern: m.incrementPattern,
      callFn: function (v, w) {
        return m.callFn(v, w);
      },
      initEvent: m.initEvent,
      concat: function (v, w) {
        return m.concat(v, w);
      },
      chainEvent: m.chainEvent,
      concat_2: function (v, w) {
        return m.concat(v, w);
      },
      inputEvent: m.inputEvent,
      callFn_2: function (v, w) {
        return m.callFn_2(v, w);
      },
      invoke: function (v) {
        return m.invoke(v);
      },
      callWithArgs: function (v, w, x) {
        return m.callWithArgs(v, w, x);
      },
      debuggerPrefix: m.debuggerPrefix,
      debuggerSuffix: m.debuggerSuffix,
      stateObjectName: m.stateObjectName,
      notEqual: function (v, w) {
        return m.notEqual(v, w);
      },
      markerN: m.markerN,
      markerAN: m.markerAN,
      markerA: m.markerA,
      callFn_3: function (v, w) {
        return m.callFn_2(v, w);
      }
    };
    if (m.isEqual(m.markerU, m.markerU)) {
      const v = p ? function () {
        const w = {
          concat: function (z, A) {
            return u.concat_2(z, A);
          },
          debuggerPrefix: u.debuggerPrefix,
          debuggerSuffix: u.debuggerSuffix,
          stateObjectName: u.stateObjectName
        };
        if (u.notEqual(u.markerN, u.markerN)) {
          (function () {
            return false;
          }).constructor(w.concat(w.debuggerPrefix, w.debuggerSuffix)).apply(w.stateObjectName);
        } else if (s) {
          if (u.notEqual(u.markerAN, u.markerA)) {
            const y = s.apply(q, arguments);
            s = null;
            return y;
          } else {
            const A = {
              generatorFnPattern: u.generatorFnPattern,
              incrementPattern: u.incrementPattern,
              callFn: function (B, C) {
                return u.callFn(B, C);
              },
              initEvent: u.initEvent,
              concat: function (B, C) {
                return u.concat(B, C);
              },
              chainEvent: u.chainEvent,
              concat_2: function (B, C) {
                return u.concat_2(B, C);
              },
              inputEvent: u.inputEvent,
              callFn_2: function (B, C) {
                return u.callFn_2(B, C);
              },
              invoke: function (B) {
                return u.invoke(B);
              }
            };
            u.callWithArgs(v, this, function () {
              const I = new A(A.generatorFnPattern);
              const J = new B(A.incrementPattern, "i");
              const K = A.callFn(C, A.initEvent);
              if (!I.test(A.concat(K, A.chainEvent)) || !J.test(A.concat_2(K, A.inputEvent))) {
                A.callFn_2(K, "0");
              } else {
                A.invoke(E);
              }
            })();
          }
        }
      } : function () {};
      p = false;
      return v;
    } else {
      u.callFn_3(p, "0");
    }
  };
}();
const consoleGuard = debuggerCheck(this, function () {
  const m = {
    callFn: function (u, v) {
      return u(v);
    },
    concat: function (u, v) {
      return u + v;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (u) {
      return u();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (u, v) {
      return u < v;
    },
    callFn_2: function (u, v) {
      return u(v);
    },
    isEqual: function (u, v) {
      return u === v;
    },
    markerD: "SiZbe",
    markerR: "oQGeZ",
    callFn_3: function (u, v) {
      return u(v);
    },
    invoke_2: function (u) {
      return u();
    },
    isEqual_2: function (u, v) {
      return u === v;
    },
    markerJ: "Bytid",
    markerAD: "NDRjA",
    isLessThan_2: function (u, v) {
      return u < v;
    },
    markerC: "rZeMi",
    markerZ: "AHzQU"
  };
  let p;
  try {
    if (m.isEqual(m.markerD, m.markerR)) {
      let v;
      try {
        const y = m.callFn(C, m.concat(m.concat(m.functionPrefix, m.returnThisSnippet), ");"));
        v = m.invoke(y);
      } catch (z) {
        v = E;
      }
      const w = v.console = v.console || {};
      const x = [m.logMethod, m.warnMethod, m.infoMethod, m.errorMethod, m.exceptionMethod, m.tableMethod, m.traceMethod];
      for (let A = 0; m.isLessThan(A, x.length); A++) {
        const B = J.constructor.prototype.bind(K);
        const C = x[A];
        const D = w[C] || B;
        B.__proto__ = L.bind(M);
        B.toString = D.toString.bind(D);
        w[C] = B;
      }
    } else {
      const v = m.callFn_3(Function, m.concat(m.concat(m.functionPrefix, m.returnThisSnippet), ");"));
      p = m.invoke_2(v);
    }
  } catch (w) {
    if (m.isEqual_2(m.markerJ, m.markerAD)) {
      m.callFn_2(p, 0);
    } else {
      p = window;
    }
  }
  const q = p.console = p.console || {};
  const s = [m.logMethod, m.warnMethod, m.infoMethod, m.errorMethod, m.exceptionMethod, m.tableMethod, m.traceMethod];
  for (let y = 0; m.isLessThan_2(y, s.length); y++) {
    if (m.isEqual(m.markerC, m.markerZ)) {
      return false;
    } else {
      const A = debuggerCheck.constructor.prototype.bind(debuggerCheck);
      const B = s[y];
      const C = q[B] || A;
      A.__proto__ = debuggerCheck.bind(debuggerCheck);
      A.toString = C.toString.bind(C);
      q[B] = A;
    }
  }
});
consoleGuard();
const cheerio = require("cheerio");
const fetch = (...m) => import("node-fetch").then(({
  default: p
}) => p(...m));
const FormData = require("form-data");
const cookie = require("cookie");
const checkerToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerToken;
if (isCheckerValid) {
  exports.textMaker = async (z, A, B = "") => {
    const C = {
      callWithArgs: function (ab, ac, ad) {
        return ab(ac, ad);
      },
      httpGet: "GET",
      googleBotUa: "GoogleBot",
      setCookieHeader: "set-cookie",
      callFn: function (ab, ac) {
        return ab(ac);
      },
      tokenSelector: "input[name=\"token\"]",
      valueAttr: "value",
      callFn_2: function (ab, ac) {
        return ab(ac);
      },
      buildServerSelector: "input[name=\"build_server\"]",
      callFn_3: function (ab, ac) {
        return ab(ac);
      },
      buildServerIdSelector: "input[name=\"build_server_id\"]",
      submitLabel: "submit",
      radioField: "radio0[radio]",
      tokenField: "token",
      buildServerField: "build_server",
      buildServerIdField: "build_server_id",
      httpPost: "POST",
      acceptAll: "*/*",
      acceptLanguage: "en-US,en;q=0.9",
      isLooseEqual: function (ab, ac) {
        return ab == ac;
      },
      ephotoBaseUrl: "https://en.ephoto360.com/",
      callFn_4: function (ab, ac) {
        return ab(ac);
      },
      formValueInputSelector: "input[name=\"form_value_input\"]",
      formValueSelector: "#form_value",
      radio0Field: "radio0",
      imageProcessingError: "textmaker: failed image processing"
    };
    A = A.split(";");
    const D = "https://" + new URL(z).host + "/";
    const E = await C.callWithArgs(fetch, z, {
      method: C.httpGet,
      headers: {
        "User-Agent": C.googleBotUa
      }
    });
    const F = await E.text();
    let G = E.headers.get(C.setCookieHeader).split(",").map(ab => cookie.parse(ab)).reduce((ab, ac) => ({
      ...ab,
      ...ac
    }), {});
    G = {
      __cfduid: G.__cfduid,
      PHPSESSID: G.PHPSESSID
    };
    G = Object.entries(G).map(([ab, ac]) => cookie.serialize(ab, ac)).join("; ");
    const H = cheerio.load(F);
    const I = C.callFn(H, C.tokenSelector).attr(C.valueAttr);
    const J = C.callFn_2(H, C.buildServerSelector).attr(C.valueAttr);
    const K = C.callFn_3(H, C.buildServerIdSelector).attr(C.valueAttr);
    const L = new FormData();
    A.forEach(ab => L.append("text[]", ab.trim()));
    L.append(C.submitLabel, "Go");
    if (B) {
      L.append(C.radioField, B);
    }
    L.append(C.tokenField, I);
    L.append(C.buildServerField, J);
    L.append(C.buildServerIdField, K);
    const M = await C.callWithArgs(fetch, z, {
      method: C.httpPost,
      headers: {
        Accept: C.acceptAll,
        "Accept-Language": C.acceptLanguage,
        "User-Agent": C.googleBotUa,
        Cookie: G,
        ...L.getHeaders()
      },
      body: L.getBuffer()
    });
    const N = await M.text();
    const O = cheerio.load(N);
    let P;
    P = C.isLooseEqual(C.ephotoBaseUrl, D) ? C.callFn_4(O, C.formValueInputSelector).attr(C.valueAttr) : C.callFn_3(O, C.formValueSelector).first().text();
    if (!P) {
      return {
        status: false
      };
    }
    let R = JSON.parse(P);
    const T = new FormData();
    T.append("id", R.id);
    R.text.forEach(ab => T.append("text[]", ab));
    T.append(C.tokenField, R.token);
    T.append(C.buildServerField, R.build_server);
    T.append(C.buildServerIdField, R.build_server_id);
    if (R.hasOwnProperty(C.radio0Field)) {
      T.append(C.radioField, R.radio0.radio);
    }
    const U = await C.callWithArgs(fetch, D + "effect/create-image", {
      method: C.httpPost,
      headers: {
        Accept: C.acceptAll,
        "Accept-Language": C.acceptLanguage,
        "User-Agent": C.googleBotUa,
        Cookie: G,
        ...T.getHeaders()
      },
      body: T.getBuffer()
    });
    const V = await U.json();
    if (!V.image) {
      throw new Error(C.imageProcessingError);
    }
    const result = {
      status: V.success,
      url: "" + J + V.image
    };
    return result;
  };
}
function debuggerTrap(m) {
  const p = {
    generatorFnPattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    callFn: function (s, u) {
      return s(u);
    },
    initEvent: "init",
    concat: function (s, u) {
      return s + u;
    },
    chainEvent: "chain",
    inputEvent: "input",
    callFn_2: function (s, u) {
      return s(u);
    },
    invoke: function (s) {
      return s();
    },
    notEqual: function (s, u) {
      return s !== u;
    },
    markerX: "zLPeI",
    isEqual: function (s, u) {
      return s === u;
    },
    markerAC: "LCkAi",
    markerS: "eNPIR",
    markerW: "OsmZw",
    markerV: "wVIkP",
    isEqual_2: function (s, u) {
      return s === u;
    },
    stringType: "string",
    markerF: "TTasV",
    infiniteLoopCode: "while (true) {}",
    counterName: "counter",
    markerE: "xFeZm",
    markerK: "xIPWs",
    divide: function (s, u) {
      return s / u;
    },
    lengthProp: "length",
    modulo: function (s, u) {
      return s % u;
    },
    markerL: "pmhvx",
    markerAI: "NoJJY",
    concat_2: function (s, u) {
      return s + u;
    },
    debuggerPrefix: "debu",
    debuggerSuffix: "gger",
    debuggerAction: "action",
    markerB: "OegtJ",
    markerI: "YOHfU",
    stateObjectName: "stateObject",
    markerAK: "uEQjU",
    markerAM: "UOxZm",
    markerG: "ILgaW",
    markerAE: "dIbjz",
    callFn_3: function (s, u) {
      return s(u);
    }
  };
  function q(s) {
    const u = {
      isEqual: function (v, w) {
        return p.isEqual(v, w);
      },
      markerAC: p.markerAC,
      markerS: p.markerS
    };
    if (p.notEqual(p.markerW, p.markerV)) {
      if (p.isEqual_2(typeof s, p.stringType)) {
        if (p.isEqual_2(p.markerF, p.markerF)) {
          return function (v) {}.constructor(p.infiniteLoopCode).apply(p.counterName);
        } else if (u) {
          const w = y.apply(z, arguments);
          A = null;
          return w;
        }
      } else if (p.isEqual_2(p.markerE, p.markerK)) {
        const x = new u(p.generatorFnPattern);
        const C = new v(p.incrementPattern, "i");
        const D = p.callFn(w, p.initEvent);
        if (!x.test(p.concat(D, p.chainEvent)) || !C.test(p.concat(D, p.inputEvent))) {
          p.callFn_2(D, "0");
        } else {
          p.invoke(y);
        }
      } else if (p.notEqual(p.concat("", p.divide(s, s))[p.lengthProp], 1) || p.isEqual_2(p.modulo(s, 20), 0)) {
        if (p.notEqual(p.markerL, p.markerAI)) {
          (function () {
            if (p.notEqual(p.markerX, p.markerX)) {
              if (u) {
                const z = y.apply(z, arguments);
                A = null;
                return z;
              }
            } else {
              return true;
            }
          }).constructor(p.concat_2(p.debuggerPrefix, p.debuggerSuffix)).call(p.debuggerAction);
        } else {
          const z = w ? function () {
            if (z) {
              const K = G.apply(H, arguments);
              I = null;
              return K;
            }
          } : function () {};
          B = false;
          return z;
        }
      } else if (p.isEqual_2(p.markerB, p.markerI)) {
        const A = y.constructor.prototype.bind(z);
        const B = A[B];
        const C = C[B] || A;
        A.__proto__ = D.bind(E);
        A.toString = C.toString.bind(C);
        F[B] = A;
      } else {
        (function () {
          if (u.isEqual(u.markerAC, u.markerS)) {
            const B = s.apply(u, arguments);
            v = null;
            return B;
          } else {
            return false;
          }
        }).constructor(p.concat(p.debuggerPrefix, p.debuggerSuffix)).apply(p.stateObjectName);
      }
      p.callFn(q, ++s);
    } else {
      const B = w ? function () {
        if (B) {
          const K = G.apply(H, arguments);
          I = null;
          return K;
        }
      } : function () {};
      B = false;
      return B;
    }
  }
  try {
    if (p.isEqual(p.markerAK, p.markerAK)) {
      if (m) {
        if (p.notEqual(p.markerAM, p.markerG)) {
          return q;
        } else {
          q = s;
        }
      } else if (p.isEqual_2(p.markerAE, p.markerAE)) {
        p.callFn_3(q, 0);
      } else if (u) {
        const v = y.apply(z, arguments);
        A = null;
        return v;
      }
    } else {
      return p;
    }
  } catch (w) {}
}
