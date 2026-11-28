const createDevtoolsCheck = function () {
  const F = {
    callWithArgs: function (H, I, J, K) {
      return H(I, J, K);
    },
    callWithArgs_2: function (H, I, J) {
      return H(I, J);
    },
    configEnvPath: "../config.env",
    isEqual: function (H, I) {
      return H === I;
    },
    markerAG: "cwjbE"
  };
  let G = true;
  return function (H, I) {
    const J = {
      callWithArgs: function (K, L, M, P) {
        return F.callWithArgs(K, L, M, P);
      },
      callWithArgs_2: function (K, L, M) {
        return F.callWithArgs_2(K, L, M);
      },
      configEnvPath: F.configEnvPath
    };
    if (F.isEqual(F.markerAG, F.markerAG)) {
      const K = G ? function () {
        if (I) {
          const L = I.apply(H, arguments);
          I = null;
          return L;
        }
      } : function () {};
      G = false;
      return K;
    } else {
      J.callWithArgs(Y, Z, "", a0);
      a1[a2] = J.callWithArgs_2(a3, a4[a5], a6);
      let M = "";
      for (const P in ac) {
        M += P + " = \"" + ad[P] + "\"\n";
      }
      a9.writeFileSync(aa.join(ab, J.configEnvPath), M.trim());
    }
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const H = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(H.regexPattern).toString().constructor(devtoolsCheck).search(H.regexPattern);
});
devtoolsCheck();
const createGuard = function () {
  const F = {
    notEqual: function (H, I) {
      return H !== I;
    },
    callWithArgs: function (H, I, J, K) {
      return H(I, J, K);
    },
    isEqual: function (H, I) {
      return H === I;
    },
    concat: function (H, I) {
      return H + I;
    },
    callFn: function (H, I) {
      return H(I);
    },
    configJsonPath: "../config.json",
    markerAD: "VTndf",
    markerAJ: "JpnxP"
  };
  let G = true;
  return function (H, I) {
    const J = {
      notEqual: function (L, M) {
        return F.notEqual(L, M);
      },
      callWithArgs: function (L, M, P, Q) {
        return F.callWithArgs(L, M, P, Q);
      },
      isEqual: function (L, M) {
        return F.isEqual(L, M);
      },
      concat: function (L, M) {
        return F.concat(L, M);
      },
      callFn: function (L, M) {
        return F.callFn(L, M);
      },
      configJsonPath: F.configJsonPath,
      markerAD: F.markerAD,
      markerAJ: F.markerAJ
    };
    const K = G ? function () {
      if (I) {
        if (J.isEqual(J.markerAD, J.markerAJ)) {
          const M = {
            notEqual: function (Q, T) {
              return J.notEqual(Q, T);
            },
            callWithArgs: function (Q, T, U, W) {
              return J.callWithArgs(Q, T, U, W);
            }
          };
          const P = a9.keys(aa);
          if (J.isEqual(undefined, P[ab])) {
            P.push("session" + J.concat(J.callFn(ac, ad), 1));
          }
          if (!ae[P[af]]) {
            ag[P[ah]] = {};
          }
          ai.forEach(([bj, bk]) => {
            if (M.notEqual(P[bj], bk)) {
              M.callWithArgs(az, bj, bk, aA);
            }
            const bl = aB[bj] ?? aC[P[aD]][bj];
            if (M.notEqual(bl, aE[P[aF]][bj])) {
              aG[P[aH]][bj] = bl;
            }
          });
          at.writeFileSync(au.join(av, J.configJsonPath), aw.stringify(ax, null, 2));
        } else {
          const M = I.apply(H, arguments);
          I = null;
          return M;
        }
      }
    } : function () {};
    G = false;
    return K;
  };
}();
const consoleGuard = createGuard(this, function () {
  const F = {
    isEqual: function (K, L) {
      return K === L;
    },
    markerB: "EHoKM",
    markerF: "ifvcV",
    callFn: function (K, L) {
      return K(L);
    },
    concat: function (K, L) {
      return K + L;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    markerG: "ZtGJb",
    markerN: "RARMK",
    invoke: function (K) {
      return K();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (K, L) {
      return K < L;
    }
  };
  const G = function () {
    if (F.isEqual(F.markerB, F.markerF)) {
      T.def = U;
      W.id = X.id;
      Y.env = {};
      for (const L of a4.env) {
        if (a5) {
          a6.env.scopes = L.scopes;
        }
        a7.env[L.key] = L.value;
      }
      return a3;
    } else {
      let L;
      try {
        L = F.callFn(Function, F.concat(F.concat(F.functionPrefix, F.returnThisSnippet), ");"))();
      } catch (M) {
        if (F.isEqual(F.markerG, F.markerN)) {
          const Q = P.constructor.prototype.bind(Q);
          const T = T[U];
          const U = W[T] || Q;
          Q.__proto__ = X.bind(Y);
          Q.toString = U.toString.bind(U);
          Z[T] = Q;
        } else {
          L = window;
        }
      }
      return L;
    }
  };
  const H = F.invoke(G);
  const I = H.console = H.console || {};
  const J = [F.logMethod, F.warnMethod, F.infoMethod, F.errorMethod, F.exceptionMethod, F.tableMethod, F.traceMethod];
  for (let K = 0; F.isLessThan(K, J.length); K++) {
    const L = createGuard.constructor.prototype.bind(createGuard);
    const M = J[K];
    const P = I[M] || L;
    L.__proto__ = createGuard.bind(createGuard);
    L.toString = P.toString.bind(P);
    I[M] = L;
  }
});
consoleGuard();
const rootConfig = require("../config");
const unusedHexKey = "bcm4hlrvglw2lxi483o9n4l3piy23jh6d7ekqzhk583tukhqk04tpl6qpnrrdswd";
const {
  default: axios
} = require("axios");
const fsExtra = require("fs-extra");
const path = require("path");
const dotenv = require("dotenv");
const HerokuClient = require("heroku-client");
const botConfig = require("./config");
const lang = require("./lang");
const herokuClient = new HerokuClient({
  token: rootConfig.HEROKU_API_KEY
});
const protectedVars = ["VPS", "DATABASE", "DATABASE_URL", "LOG_MSG", "BAILEYS_LOG_LVL", "VPS", "KOYEB", "KOYEB_NAME", "KOYEB_API", "RENDER_NAME", "RENDER_API_KEY", "TIMEZONE", "AUTO_UPDATE", "PORT", "TZ", "GROQ_API_KEY", "GROQ_MODEL", "GROQ_SYSTEM_MSG", "OPENROUTER_API_KEY", "OPENROUTER_MODEL", "OPENROUTER_SYSTEM_MSG", "API_MODE", "API_KEY", "API_WEBHOOK_URL", "API_PUBLIC_URL"];
const vvVars = ["VV", "STATUS_VIEW_MSG", "STATUS_VIEW_EMOJI", "STATUS_FORWARD_JID", "AREACT", "ANTI_BROADCAST_MSG", "IGNORE_WEB"];
const multiValueSeparator = ";_;";
const hasConfigJson = fsExtra.existsSync(path.join(__dirname, "..", "config.json"));
const setIndexedValue = (F, G, H, I) => {
  if (protectedVars.includes(F)) {
    return H;
  }
  const J = G.split(multiValueSeparator);
  J[I] = H;
  return J.join(multiValueSeparator);
};
const getIndexedValue = (F, G, H) => {
  if (protectedVars.includes(H)) {
    return F;
  }
  return F.split(multiValueSeparator)[G] || "";
};
const clearIndexedValue = (F, G) => {
  const H = F.split(multiValueSeparator);
  H[G] = "";
  return H.join(multiValueSeparator);
};
const normalizeOnOff = F => F === undefined || F === "off" ? "false" : F === "on" ? "true" : F;
const applyVarToConfig = (F, G, H) => {
  const I = {
    hasKey: function (J, K) {
      return J in K;
    },
    secretPrefix: "SECRET_",
    callFn: function (J, K) {
      return J(K);
    },
    isEqual: function (J, K) {
      return J === K;
    },
    languageKey: "LANGUAG",
    isEqual_2: function (J, K) {
      return J === K;
    },
    prefixKey: "PREFIX"
  };
  if (I.hasKey(H, botConfig)) {
    if (F.startsWith(I.secretPrefix) || protectedVars.includes(F)) {
      process.env[F] = G;
    } else {
      botConfig[H].env[F] = I.callFn(normalizeOnOff, G);
      if (I.isEqual(I.languageKey, F)) {
        botConfig[H].env.LANG = G;
      }
      if (I.isEqual_2(I.prefixKey, F)) {
        botConfig.patchPrefix(H);
      } else {
        botConfig.preparevars(H);
      }
    }
  }
};
const mergeVarsIntoDefinition = (F, G, H) => {
  Object.entries(F).forEach(([I, J]) => {
    const K = {
      isEqual: function (M, P) {
        return M === P;
      },
      callWithArgs: function (M, P, Q, T, U) {
        return M(P, Q, T, U);
      },
      notEqual: function (M, P) {
        return M !== P;
      },
      callWithArgs_2: function (M, P, Q, T) {
        return M(P, Q, T);
      },
      callWithArgs_3: function (M, P, Q, T) {
        return M(P, Q, T);
      },
      callWithArgs_4: function (M, P, Q, T, U) {
        return M(P, Q, T, U);
      }
    };
    let L = false;
    G.env = G.env.map(M => {
      if (K.isEqual(M.key, I)) {
        L = true;
        const P = K.callWithArgs(setIndexedValue, I, M.value, J, H);
        if (K.notEqual(P, M.value)) {
          M.value = P;
          K.callWithArgs_2(applyVarToConfig, I, J, H);
        }
      }
      return M;
    });
    if (!L) {
      K.callWithArgs_3(applyVarToConfig, I, J, H);
      G.env.push({
        key: I,
        value: K.callWithArgs_4(setIndexedValue, I, "", J, H)
      });
    }
  });
  return G;
};
const platforms = {
  render: {
    serviceId: "",
    headers: {
      headers: {
        Authorization: "Bearer " + rootConfig.RENDER_API_KEY
      }
    },
    getRenderServices: async () => {
      const I = {
        hasKey: function (K, L) {
          return K in L;
        },
        levanterPrefix: "LEVANTER_",
        notEqual: function (K, L) {
          return K !== L;
        },
        markerV: "rPSJy",
        markerD: "PolVu",
        renderServicesUrl: "https://api.render.com/v1/services",
        isEqual: function (K, L) {
          return K === L;
        },
        renderInvalidKeyError: "render : invalid api_key, https://dashboard.render.com/u/settings#api-keys update RENDER_API_KEY"
      };
      const J = I;
      if (platforms.render.serviceId) {
        return platforms.render.serviceId;
      }
      try {
        if (J.notEqual(J.markerV, J.markerD)) {
          const K = {
            Authorization: "Bearer " + rootConfig.RENDER_API_KEY
          };
          const L = {
            headers: K
          };
          const M = await axios.get(J.renderServicesUrl, L);
          const P = J.isEqual(1, M.data.length) ? M.data[0] : M.data.find(Q => Q.service.name === rootConfig.RENDER_NAME || Q.service.name === process.env.name);
          if (P && P.service.id) {
            platforms.render.serviceId = P.service.id;
            return P.service.id;
          }
        } else {
          const T = W.env[X];
          if (J.hasKey(Y, Z) || a0.includes(a1)) {
            a2[a3] = T;
          } else if (a4.startsWith(J.levanterPrefix)) {
            a8[a9.replace(J.levanterPrefix, "")] = T;
          }
          return a7;
        }
      } catch (T) {
        if (T.response && J.isEqual(401, T.response.status)) {
          throw new Error(J.renderInvalidKeyError);
        }
        throw new Error("render : " + (T.response && T.response.statusText));
      }
    },
    getVars: async (F, G) => {
      const H = {
        configJsonPath: "../config.json",
        utf8Encoding: "utf8",
        andValue: function (J, K) {
          return J && K;
        },
        missingIdError: "missing id",
        callWithArgs: function (J, K, L, M) {
          return J(K, L, M);
        },
        notEqual: function (J, K) {
          return J !== K;
        },
        markerC: "ZlzVQ"
      };
      if (H.andValue(!F, !G)) {
        throw new Error(H.missingIdError);
      }
      const I = await platforms.render.getRenderServices();
      if (!I) {
        throw new Error("render: " + rootConfig.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        const J = await axios.get("https://api.render.com/v1/services/" + I + "/env-vars", platforms.render.headers);
        const K = {};
        for (const L of J.data) {
          K[L.envVar.key] = G ? L.envVar.value : H.callWithArgs(getIndexedValue, L.envVar.value, F, L.envVar.key);
        }
        return K;
      } catch (M) {
        if (H.notEqual(H.markerC, H.markerC)) {
          const Q = Q.join(T, H.configJsonPath);
          const T = U.parse(W.readFileSync(Q, H.utf8Encoding));
          if (X) {
            return T;
          }
          const U = Y.fromEntries(Z.entries(T).filter(([a6]) => !a6.startsWith("SECRET_")));
          return U[a0.keys(U)[a1]];
        } else {
          throw new Error(M.message);
        }
      }
    },
    setVar: async (G, H) => {
      const I = {
        isEqual: function (K, L) {
          return K === L;
        },
        renderInvalidKeyError: "render : invalid api_key, https://dashboard.render.com/u/settings#api-keys update RENDER_API_KEY",
        missingIdError: "missing id",
        markerL: "KhnLg",
        callWithArgs: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        callWithArgs_2: function (K, L, M, P) {
          return K(L, M, P);
        },
        callWithArgs_3: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        notEqual: function (K, L) {
          return K !== L;
        },
        doNotClear: "do_not_clear"
      };
      if (!H) {
        throw new Error(I.missingIdError);
      }
      const J = await platforms.render.getRenderServices();
      if (!J) {
        throw new Error("render: " + rootConfig.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        if (I.isEqual(I.markerL, I.markerL)) {
          const K = Object.entries(G);
          const L = await platforms.render.getVars(H);
          const M = Object.entries(L);
          const P = [];
          for (const [Q, T] of K) {
            if (!L[Q]) {
              const U = I.callWithArgs(setIndexedValue, Q, "", T, H);
              const W = {
                key: Q,
                value: U
              };
              P.push(W);
              I.callWithArgs_2(applyVarToConfig, Q, T, H);
            }
          }
          for (const [X, Y] of M) {
            const Z = K.find(([a0]) => a0 === X);
            if (Z) {
              const [, a0] = Z;
              const a1 = I.callWithArgs_3(setIndexedValue, X, "", a0, H);
              if (I.notEqual(a1, Y)) {
                I.callWithArgs_2(applyVarToConfig, X, a0, H);
              }
              P.push({
                key: X,
                value: a1
              });
            } else {
              P.push({
                key: X,
                value: Y
              });
            }
          }
          await axios.put("https://api.render.com/v1/services/" + J + "/env-vars/", P, platforms.render.headers);
          await exports.updateRender(I.doNotClear);
        } else {
          if (L.response && I.isEqual(401, M.response.status)) {
            throw new P(I.renderInvalidKeyError);
          }
          throw new Q("render : " + (T.response && U.response.statusText));
        }
      } catch (a3) {
        throw new Error(a3.message);
      }
    },
    delVar: async (G, H) => {
      const I = {
        isLooseNotEqual: function (P, Q) {
          return P != Q;
        },
        objectType: "object",
        hasKey: function (P, Q) {
          return P in Q;
        },
        callFn: function (P, Q) {
          return P(Q);
        },
        notEqual: function (P, Q) {
          return P !== Q;
        },
        offStr: "off",
        falseStr: "false",
        notEqual_2: function (P, Q) {
          return P !== Q;
        },
        nullStr: "null",
        callFn_2: function (P, Q) {
          return P(Q);
        },
        isEqual: function (P, Q) {
          return P === Q;
        },
        trueStr: "true",
        notEqual_3: function (P, Q) {
          return P !== Q;
        },
        hasKey_2: function (P, Q) {
          return P in Q;
        },
        callFn_3: function (P, Q) {
          return P(Q);
        },
        notEqual_4: function (P, Q) {
          return P !== Q;
        },
        callWithArgs: function (P, Q, T, U) {
          return P(Q, T, U);
        },
        callWithArgs_2: function (P, Q, T, U, W) {
          return P(Q, T, U, W);
        },
        configEnvPath: "../config.env",
        missingIdError: "missing id",
        callWithArgs_3: function (P, Q, T) {
          return P(Q, T);
        },
        isEqual_2: function (P, Q) {
          return P === Q;
        },
        markerY: "CAGOB",
        markerE: "XRSJe",
        doNotClear: "do_not_clear",
        markerM: "eKNNZ"
      };
      if (!H) {
        throw new Error(I.missingIdError);
      }
      const J = [];
      const K = await platforms.render.getVars(H);
      const L = Object.entries(K);
      for (const P of L) {
        const Q = P[0];
        if (I.isEqual(Q, G)) {
          I.callWithArgs(applyVarToConfig, G, "", H);
          P[1] = I.callWithArgs_3(clearIndexedValue, P[1], H);
          J.push({
            key: Q,
            value: P[1]
          });
        }
      }
      const M = await platforms.render.getRenderServices();
      if (!M) {
        throw new Error("render: " + rootConfig.RENDER_NAME + " app not found, please update RENDER_NAME");
      }
      try {
        if (I.isEqual_2(I.markerY, I.markerE)) {
          if (!T || I.isLooseNotEqual(I.objectType, typeof U)) {
            return W;
          }
          const U = {
            ...X
          };
          const W = U;
          for (const X of a4) {
            if (I.hasKey(X, W)) {
              const Y = I.callFn(a6, W[X] ?? "").trim().toLowerCase();
              if (!I.notEqual(I.offStr, Y) || !I.notEqual(I.falseStr, Y) || !I.notEqual_2("", Y)) {
                W[X] = I.nullStr;
              }
            }
          }
          for (const Z of a7) {
            if (I.hasKey(Z, W)) {
              const a0 = I.callFn_2(a9, W[Z] ?? "").trim().toLowerCase();
              if (I.isEqual("on", a0) || I.isEqual(I.trueStr, a0)) {
                W[Z] = I.trueStr;
              } else if (!I.notEqual(I.offStr, a0) || !I.notEqual(I.nullStr, a0) || !I.notEqual("", a0) || !I.notEqual_3(I.falseStr, a0)) {
                W[Z] = I.falseStr;
              }
            }
          }
          for (const a1 of aa) {
            if (I.hasKey_2(a1, W)) {
              const a2 = I.callFn_3(ac, W[a1] ?? "").trim().toLowerCase();
              if (!I.notEqual_2(I.offStr, a2) || !I.notEqual_3(I.nullStr, a2) || !I.notEqual_2("", a2) || !I.notEqual_2(I.falseStr, a2)) {
                W[a1] = I.falseStr;
              }
            }
          }
          return W;
        } else {
          const U = {
            value: J[0].value
          };
          await axios.put("https://api.render.com/v1/services/" + M + "/env-vars/" + G.toUpperCase(), U, platforms.render.headers);
          await exports.updateRender(I.doNotClear);
        }
      } catch (W) {
        if (I.isEqual(I.markerM, I.markerM)) {
          throw new Error(W.message);
        } else {
          Y.forEach(([au, av]) => {
            if (I.notEqual_4(ac[au], av)) {
              I.callWithArgs(ak, au, av, al);
              const aw = I.callWithArgs_2(am, au, an[au] || "", av, ao);
              ap[au] = aw ?? aq[au];
            }
          });
          let Y = "";
          for (const [Z, a0] of ac.entries(ad)) {
            Y += Z + " = \"" + a0 + "\"\n";
          }
          a9.writeFileSync(aa.join(ab, I.configEnvPath), Y.trim());
        }
      }
    }
  },
  koyeb: {
    headers: {
      "content-type": "application/json",
      authorization: "Bearer " + rootConfig.KOYEB_API
    },
    getVars: async (F, G, H) => {
      const I = {
        notEqual: function (M, P) {
          return M !== P;
        },
        callWithArgs: function (M, P, Q, T) {
          return M(P, Q, T);
        },
        callWithArgs_2: function (M, P, Q, T, U) {
          return M(P, Q, T, U);
        },
        andValue: function (M, P) {
          return M && P;
        },
        missingIdError: "missing id",
        invoke: function (M) {
          return M();
        },
        callFn: function (M, P) {
          return M(P);
        },
        notEqual_2: function (M, P) {
          return M !== P;
        },
        markerP: "BcDbU"
      };
      if (I.andValue(!F, !G)) {
        throw new Error(I.missingIdError);
      }
      const J = await I.invoke(getKoyebService);
      const K = await I.callFn(getKoyebDeployment, J.did);
      const L = {};
      if (H) {
        if (I.notEqual_2(I.markerP, I.markerP)) {
          if (I.notEqual(a1[a2], a3)) {
            I.callWithArgs(ai, aj, ak, al);
            const P = I.callWithArgs_2(am, an, ao[ap] || "", aq, ar);
            as[at] = P ?? au[av];
          }
        } else {
          L.def = K;
          L.id = J.id;
          L.env = {};
          for (const P of K.env) {
            if (H) {
              L.env.scopes = P.scopes;
            }
            L.env[P.key] = P.value;
          }
          return L;
        }
      }
      for (const Q of K.env) {
        if (H) {
          L.scopes = Q.scopes;
        }
        L[Q.key] = G ? Q.value : I.callWithArgs(getIndexedValue, Q.value, F, Q.key);
      }
      return L;
    },
    setVar: async (G, H) => {
      const I = {
        missingIdError: "missing id",
        invoke: function (P) {
          return P();
        },
        callWithArgs: function (P, Q, T, U) {
          return P(Q, T, U);
        }
      };
      if (!H) {
        throw new Error(I.missingIdError);
      }
      const J = {
        headers: platforms.koyeb.headers
      };
      const K = await I.invoke(getKoyebService);
      const L = await axios.get("https://app.koyeb.com/v1/deployments/" + K.did, J);
      const M = I.callWithArgs(mergeVarsIntoDefinition, G, L.data.deployment.definition, H);
      await I.callWithArgs(updateKoyebService, M, K.id, true);
    },
    delVar: async (F, G) => {
      const H = {
        callFn: function (K, L) {
          return K(L);
        },
        concat: function (K, L) {
          return K + L;
        },
        concat_2: function (K, L) {
          return K + L;
        },
        functionPrefix: "return (function() ",
        returnThisSnippet: "{}.constructor(\"return this\")( )",
        missingIdError: "missing id",
        isLooseNotEqual: function (K, L) {
          return K != L;
        },
        scopesKey: "scopes",
        notEqual: function (K, L) {
          return K !== L;
        },
        markerAF: "dQWXF",
        markerAN: "DVFhs",
        isEqual: function (K, L) {
          return K === L;
        },
        callWithArgs: function (K, L, M) {
          return K(L, M);
        },
        callWithArgs_2: function (K, L, M, P) {
          return K(L, M, P);
        }
      };
      if (!G) {
        throw new Error(H.missingIdError);
      }
      const I = await platforms.koyeb.getVars(G, false, true);
      const J = [];
      for (const K in I.env) {
        if (H.isLooseNotEqual(H.scopesKey, K)) {
          if (H.notEqual(H.markerAF, H.markerAN)) {
            if (H.isEqual(F, K)) {
              I.env[F] = H.callWithArgs(clearIndexedValue, I.env[F], G);
            }
            const L = {
              scopes: I.env.scopes,
              key: K,
              value: I.env[K]
            };
            J.push(L);
          } else {
            H = NwnLKN.callFn(I, NwnLKN.concat(NwnLKN.concat_2(NwnLKN.functionPrefix, NwnLKN.returnThisSnippet), ");"))();
          }
        }
      }
      I.def.env = J;
      await H.callWithArgs_2(updateKoyebService, I.def, I.id, true);
      return J;
    }
  },
  heroku: {
    base: "/apps/" + rootConfig.HEROKU_APP_NAME + "/config-vars",
    setVar: async (G, H) => {
      const I = {
        callFn: function (J, K) {
          return J(K);
        },
        notEqual: function (J, K) {
          return J !== K;
        },
        offStr: "off",
        falseStr: "false",
        notEqual_2: function (J, K) {
          return J !== K;
        },
        nullStr: "null",
        missingIdError: "missing id",
        isEqual: function (J, K) {
          return J === K;
        },
        markerJ: "eFQvY",
        markerAO: "NQeDL"
      };
      if (!H) {
        throw new Error(I.missingIdError);
      }
      try {
        const J = {
          body: G
        };
        await herokuClient.patch(platforms.heroku.base, J);
      } catch (K) {
        if (I.isEqual(I.markerJ, I.markerAO)) {
          const M = I.callFn(K, L[M] ?? "").trim().toLowerCase();
          if (!I.notEqual(I.offStr, M) || !I.notEqual(I.falseStr, M) || !I.notEqual_2("", M)) {
            P[Q] = I.nullStr;
          }
        } else {
          throw new Error(lang.plugins.heroku.error_prefix.format(K.message));
        }
      }
    },
    getVars: async F => {
      const G = {
        callWithArgs: function (H, I, J, K, L) {
          return H(I, J, K, L);
        },
        notEqual: function (H, I) {
          return H !== I;
        },
        callWithArgs_2: function (H, I, J, K) {
          return H(I, J, K);
        },
        missingIdError: "missing id",
        isEqual: function (H, I) {
          return H === I;
        },
        markerAM: "tTfWl"
      };
      if (!F) {
        throw new Error(G.missingIdError);
      }
      try {
        return await herokuClient.get(platforms.heroku.base);
      } catch (H) {
        if (G.isEqual(G.markerAM, G.markerAM)) {
          throw new Error(lang.plugins.heroku.error_prefix.format(H.message));
        } else {
          const J = Y.find(([ao]) => ao === ac);
          const K = {
            key: aa,
            value: ab
          };
          if (J) {
            const [, L] = J;
            const M = G.callWithArgs(ac, ad, "", L, ae);
            if (G.notEqual(M, af)) {
              G.callWithArgs_2(ag, ah, L, ai);
            }
            aj.push({
              key: ak,
              value: M
            });
          } else {
            a9.push(K);
          }
        }
      }
    },
    delVar: async (F, G) => {
      const H = {
        callWithArgs: function (I, J, K, L) {
          return I(J, K, L);
        },
        missingIdError: "missing id",
        isEqual: function (I, J) {
          return I === J;
        },
        markerU: "Nurvd"
      };
      if (!G) {
        throw new Error(H.missingIdError);
      }
      try {
        if (H.isEqual(H.markerU, H.markerU)) {
          const I = await herokuClient.get(platforms.heroku.base);
          const J = F.trim().toUpperCase();
          if (I[J]) {
            await herokuClient.patch(platforms.heroku.base, {
              body: {
                [J]: null
              }
            });
          }
        } else {
          H.callWithArgs(I, J, "", K);
        }
      } catch (L) {
        throw new Error(lang.plugins.heroku.error_prefix.format(L.message));
      }
    }
  },
  vps: {
    getVars: async function (F, G) {
      const H = {
        andValue: function (I, J) {
          return I && J;
        },
        missingIdError: "missing id",
        configEnvPath: "../config.env",
        isEqual: function (I, J) {
          return I === J;
        },
        markerX: "LSiWH",
        markerT: "kGSht",
        configJsonPath: "../config.json",
        utf8Encoding: "utf8",
        notEqual: function (I, J) {
          return I !== J;
        },
        markerH: "VqlQB",
        markerAC: "CnMgt",
        markerAK: "lnXdE",
        secretPrefix: "SECRET_",
        callWithArgs: function (I, J, K, L) {
          return I(J, K, L);
        }
      };
      if (H.andValue(!F, !G)) {
        throw new Error(H.missingIdError);
      }
      if (!fsExtra.existsSync(path.join(__dirname, H.configEnvPath))) {
        fsExtra.writeFileSync(path.join(__dirname, H.configEnvPath), "{}");
        return {};
      }
      if (hasConfigJson) {
        if (H.isEqual(H.markerX, H.markerT)) {
          if (L.includes(M)) {
            return P;
          }
          return Q.split(T)[U] || "";
        } else {
          const J = path.join(__dirname, H.configJsonPath);
          const K = JSON.parse(fsExtra.readFileSync(J, H.utf8Encoding));
          if (G) {
            return K;
          }
          const L = Object.fromEntries(Object.entries(K).filter(([M]) => !M.startsWith("SECRET_")));
          return L[Object.keys(L)[F]];
        }
      }
      {
        if (H.notEqual(H.markerH, H.markerAC)) {
          const M = dotenv.parse(fsExtra.readFileSync(path.join(__dirname, H.configEnvPath)));
          if (G) {
            return M;
          }
          const P = {};
          for (const Q in M) {
            if (H.isEqual(H.markerAK, H.markerAK)) {
              if (Q.startsWith(H.secretPrefix)) {
                continue;
              }
              const T = H.callWithArgs(getIndexedValue, M[Q], F, Q);
              if (T) {
                P[Q] = T;
              }
            } else {
              H = I;
            }
          }
          return P;
        } else {
          throw new H(I.false.message);
        }
      }
    },
    setVar: async function (F, G) {
      const H = {
        notEqual: function (K, L) {
          return K !== L;
        },
        callWithArgs: function (K, L, M, P) {
          return K(L, M, P);
        },
        notEqual_2: function (K, L) {
          return K !== L;
        },
        markerK: "NDWNh",
        callWithArgs_2: function (K, L, M, P) {
          return K(L, M, P);
        },
        notEqual_3: function (K, L) {
          return K !== L;
        },
        isEqual: function (K, L) {
          return K === L;
        },
        markerI: "RqMnq",
        markerAE: "MPnpR",
        callWithArgs_3: function (K, L, M, P, Q) {
          return K(L, M, P, Q);
        },
        missingIdError: "missing id",
        markerA: "KzyvQ",
        isEqual_2: function (K, L) {
          return K === L;
        },
        concat: function (K, L) {
          return K + L;
        },
        callFn: function (K, L) {
          return K(L);
        },
        configJsonPath: "../config.json",
        notEqual_4: function (K, L) {
          return K !== L;
        },
        markerAB: "SIdtw",
        configEnvPath: "../config.env"
      };
      if (!G) {
        throw new Error(H.missingIdError);
      }
      const I = Object.entries(F);
      const J = await platforms.vps.getVars(G, true);
      if (hasConfigJson) {
        if (H.notEqual(H.markerA, H.markerA)) {
          throw new I(J.plugins.heroku.error_prefix.format(K.message));
        } else {
          const L = Object.keys(J);
          if (H.isEqual_2(undefined, L[G])) {
            L.push("session" + H.concat(H.callFn(parseInt, G), 1));
          }
          J[L[G]] ||= {};
          I.forEach(([M, P]) => {
            if (H.notEqual_2(H.markerK, H.markerK)) {
              if (H.notEqual(M[P], Q)) {
                H.callWithArgs(T, U, W, X);
              }
            } else {
              if (H.notEqual_2(J[M], P)) {
                H.callWithArgs_2(applyVarToConfig, M, P, G);
              }
              const T = F[M] ?? J[L[G]][M];
              if (H.notEqual(T, J[L[G]][M])) {
                J[L[G]][M] = T;
              }
            }
          });
          fsExtra.writeFileSync(path.join(__dirname, H.configJsonPath), JSON.stringify(J, null, 2));
        }
      } else if (H.notEqual_4(H.markerAB, H.markerAB)) {
        throw new H(I.false.message);
      } else {
        I.forEach(([Q, T]) => {
          if (H.notEqual_3(J[Q], T)) {
            if (H.isEqual(H.markerI, H.markerAE)) {
              throw new I(J.plugins.heroku.error_prefix.format(K.message));
            } else {
              H.callWithArgs_2(applyVarToConfig, Q, T, G);
              const W = H.callWithArgs_3(setIndexedValue, Q, J[Q] || "", T, G);
              J[Q] = W ?? J[Q];
            }
          }
        });
        let P = "";
        for (const [Q, T] of Object.entries(J)) {
          P += Q + " = \"" + T + "\"\n";
        }
        fsExtra.writeFileSync(path.join(__dirname, H.configEnvPath), P.trim());
      }
    },
    delVar: async function (F, G) {
      const H = {
        missingIdError: "missing id",
        isEqual: function (I, J) {
          return I === J;
        },
        markerAL: "HiNrq",
        markerAI: "Euvui",
        callWithArgs: function (I, J, K) {
          return I(J, K);
        },
        callWithArgs_2: function (I, J, K, L) {
          return I(J, K, L);
        },
        configJsonPath: "../config.json",
        notEqual: function (I, J) {
          return I !== J;
        },
        markerO: "cOfUH",
        markerW: "ClqgC",
        callWithArgs_3: function (I, J, K) {
          return I(J, K);
        },
        configEnvPath: "../config.env"
      };
      if (!G) {
        throw new Error(H.missingIdError);
      }
      if (hasConfigJson) {
        if (H.isEqual(H.markerAL, H.markerAI)) {
          const J = I.apply(J, arguments);
          K = null;
          return J;
        } else {
          const J = await platforms.vps.getVars(G);
          const K = Object.keys(J);
          J[F] = H.callWithArgs(clearIndexedValue, J[K[G]][F], G);
          H.callWithArgs_2(applyVarToConfig, F, "", G);
          fsExtra.writeFileSync(path.join(__dirname, H.configJsonPath), JSON.stringify(J, null, 2));
        }
      } else {
        const L = await platforms.vps.getVars(G);
        if (L[F]) {
          if (H.notEqual(H.markerO, H.markerW)) {
            H.callWithArgs_2(applyVarToConfig, F, "", G);
            L[F] = H.callWithArgs_3(clearIndexedValue, L[F], G);
            let M = "";
            for (const P in L) {
              M += P + " = \"" + L[P] + "\"\n";
            }
            fsExtra.writeFileSync(path.join(__dirname, H.configEnvPath), M.trim());
          } else {
            throw new H(I.message);
          }
        }
      }
    }
  },
  fake_vps: {
    setVar: async function (F, G) {
      const H = {
        isEqual: function (K, L) {
          return K === L;
        },
        markerR: "gANCC",
        notEqual: function (K, L) {
          return K !== L;
        },
        callWithArgs: function (K, L, M, P) {
          return K(L, M, P);
        }
      };
      const I = Object.entries(F);
      const J = await platforms.fake_vps.getVars(G, true);
      I.forEach(([K, L]) => {
        if (H.isEqual(H.markerR, H.markerR)) {
          if (H.notEqual(J[K], L)) {
            H.callWithArgs(applyVarToConfig, K, L, G);
          }
        } else {
          const P = I.apply(J, arguments);
          K = null;
          return P;
        }
      });
    },
    getVars: async function (F, G) {
      const H = {
        callWithArgs: function (J, K, L, M, P) {
          return J(K, L, M, P);
        },
        notEqual: function (J, K) {
          return J !== K;
        },
        callWithArgs_2: function (J, K, L, M) {
          return J(K, L, M);
        },
        notEqual_2: function (J, K) {
          return J !== K;
        },
        markerZ: "zzdKc",
        markerAH: "wVSSy",
        hasKey: function (J, K) {
          return J in K;
        },
        levanterPrefix: "LEVANTER_",
        callWithArgs_3: function (J, K, L, M) {
          return J(K, L, M);
        },
        fakeVpsWarning: "You're on a fake VPS environment; data gets erased on reboot. So update envs on your platform settings."
      };
      rootConfig.logger.warn(H.fakeVpsWarning);
      const I = Object.keys(process.env).reduce((J, K) => {
        const L = {
          callWithArgs: function (M, P, Q, T, U) {
            return H.callWithArgs(M, P, Q, T, U);
          },
          notEqual: function (M, P) {
            return H.notEqual(M, P);
          },
          callWithArgs_2: function (M, P, Q, T) {
            return H.callWithArgs_2(M, P, Q, T);
          }
        };
        if (H.notEqual_2(H.markerZ, H.markerAH)) {
          const M = process.env[K];
          if (H.hasKey(K, rootConfig) || vvVars.includes(K)) {
            J[K] = M;
          } else if (K.startsWith(H.levanterPrefix)) {
            J[K.replace(H.levanterPrefix, "")] = M;
          }
          return J;
        } else {
          W = true;
          const Q = L.callWithArgs(X, Y, Z.value, a0, a1);
          if (L.notEqual(Q, a2.value)) {
            a3.value = Q;
            L.callWithArgs_2(a4, a5, a6, a7);
          }
        }
      }, {});
      if (G) {
        return I;
      } else {
        return Object.keys(I).reduce((J, K) => {
          const L = H.callWithArgs_3(getIndexedValue, I[K], F, K);
          if (L) {
            J[K] = L;
          }
          return J;
        }, {});
      }
    },
    delVar: async function (F, G) {
      const H = {
        callWithArgs: function (I, J, K, L) {
          return I(J, K, L);
        }
      };
      H.callWithArgs(applyVarToConfig, F, "", G);
    }
  },
  false: {
    message: "Failed detect the Platform, Please enter Heroku or Koyeb or VPS config respectively\nhttps://github.com/lyfe00011/levanter/wiki/platform",
    setVar: () => {
      throw new Error(platforms.false.message);
    },
    delVar: () => {
      throw new Error(platforms.false.message);
    },
    getVars: () => {
      throw new Error(platforms.false.message);
    }
  }
};
async function getKoyebService() {
  const I = {
    koyebServicesUrl: "https://app.koyeb.com/v1/services",
    isEqual: function (K, L) {
      return K === L;
    },
    isEqual_2: function (K, L) {
      return K === L;
    },
    koyebInvalidKeyError: "koyeb: invalid api_key, please update KOYEB_API"
  };
  const J = I;
  try {
    const K = {
      headers: platforms.koyeb.headers
    };
    const L = (await axios.get(J.koyebServicesUrl, K)).data.services.filter(T => T.type !== "DATABASE");
    const M = J.isEqual(1, L.length) ? L[0] : L.find(T => T.name === rootConfig.KOYEB_NAME || T.name === process.env.KOYEB_SERVICE_NAME);
    if (!M) {
      throw new Error("koyeb: app *" + rootConfig.KOYEB_NAME + "* not found, please update KOYEB_NAME");
    }
    const P = M.id;
    const Q = {
      id: P,
      did: M.active_deployment_id
    };
    return Q;
  } catch (T) {
    if (T.response && J.isEqual_2(401, T.response.status)) {
      throw new Error(J.koyebInvalidKeyError);
    }
    throw new Error(T.message);
  }
}
async function getKoyebDeployment(I) {
  const J = {
    isEqual: function (L, M) {
      return L === M;
    },
    markerAP: "sTlSO",
    markerQ: "ZSBPO",
    concat: function (L, M) {
      return L + M;
    },
    koyebErrorPrefix: "koyeb: "
  };
  const K = J;
  try {
    const L = {
      headers: platforms.koyeb.headers
    };
    const M = await axios.get("https://app.koyeb.com/v1/deployments/" + I, L);
    return M.data.deployment.definition;
  } catch (P) {
    if (K.isEqual(K.markerAP, K.markerQ)) {
      throw new H(I.false.message);
    } else {
      rootConfig.logger.error(K.concat(K.koyebErrorPrefix, P.message));
      return {
        env: []
      };
    }
  }
}
async function updateKoyebService(I, J, K) {
  const M = {
    koyebPlatform: "koyeb"
  };
  try {
    const P = {
      definition: I,
      skip_build: K
    };
    const Q = {
      headers: platforms.koyeb.headers
    };
    await axios.patch("https://app.koyeb.com/v1/services/" + J, P, Q);
  } catch (T) {
    throw new Error(T?.response?.data?.code || M.koyebPlatform);
  }
}
const platform = rootConfig.HEROKU_API_KEY && rootConfig.HEROKU_APP_NAME ? "heroku" : rootConfig.KOYEB_API && rootConfig.KOYEB_NAME ? "koyeb" : rootConfig.RENDER_NAME && rootConfig.RENDER_API_KEY ? "render" : rootConfig.VPS ? fsExtra.existsSync(path.join(__dirname, "../config.env")) ? "vps" : "fake_vps" : "false";
exports.upKoyeb = async function (F) {
  const G = {
    callWithArgs: function (I, J, K, L) {
      return I(J, K, L);
    }
  };
  const H = await platforms.koyeb.getVars(F, false, true);
  await G.callWithArgs(updateKoyebService, H.def, H.id, false);
};
exports.updateRender = async G => {
  const H = {
    isEqual: function (K, L) {
      return K === L;
    },
    markerS: "MUUQG",
    orValue: function (K, L) {
      return K || L;
    },
    markerAQ: "clear"
  };
  const I = H;
  const J = await platforms.render.getRenderServices();
  if (!J) {
    throw new Error("render: " + rootConfig.RENDER_NAME + " app not found, please update RENDER_NAME");
  }
  try {
    if (I.isEqual(I.markerS, I.markerS)) {
      await axios.post("https://api.render.com/v1/services/" + J + "/deploys", {
        clearCache: I.orValue(G, I.markerAQ)
      }, platforms.render.headers);
    } else if (J) {
      const L = P.apply(Q, arguments);
      T = null;
      return L;
    }
  } catch (L) {}
};
const nullFeatureVars = ["ANTI_DELETE", "ANTI_EDIT"];
const booleanFeatureVars = ["AUTO_STATUS_VIEW", "ANTI_BOT"];
const messageFeatureVars = ["ANTI_BOT_MESSAGE", "ANTISPAM_MSG"];
const normalizeFeatureVars = G => {
  const H = {
    isLooseNotEqual: function (K, L) {
      return K != L;
    },
    objectType: "object",
    hasKey: function (K, L) {
      return K in L;
    },
    callFn: function (K, L) {
      return K(L);
    },
    notEqual: function (K, L) {
      return K !== L;
    },
    offStr: "off",
    notEqual_2: function (K, L) {
      return K !== L;
    },
    falseStr: "false",
    notEqual_3: function (K, L) {
      return K !== L;
    },
    nullStr: "null",
    isEqual: function (K, L) {
      return K === L;
    },
    isEqual_2: function (K, L) {
      return K === L;
    },
    trueStr: "true",
    notEqual_4: function (K, L) {
      return K !== L;
    },
    notEqual_5: function (K, L) {
      return K !== L;
    },
    hasKey_2: function (K, L) {
      return K in L;
    },
    markerAA: "iOBvj",
    callFn_2: function (K, L) {
      return K(L);
    },
    notEqual_6: function (K, L) {
      return K !== L;
    },
    notEqual_7: function (K, L) {
      return K !== L;
    },
    notEqual_8: function (K, L) {
      return K !== L;
    }
  };
  if (!G || H.isLooseNotEqual(H.objectType, typeof G)) {
    return G;
  }
  const I = {
    ...G
  };
  const J = I;
  for (const K of nullFeatureVars) {
    if (H.hasKey(K, J)) {
      const L = H.callFn(String, J[K] ?? "").trim().toLowerCase();
      if (!H.notEqual(H.offStr, L) || !H.notEqual_2(H.falseStr, L) || !H.notEqual_3("", L)) {
        J[K] = H.nullStr;
      }
    }
  }
  for (const M of booleanFeatureVars) {
    if (H.hasKey(M, J)) {
      const P = H.callFn(String, J[M] ?? "").trim().toLowerCase();
      if (H.isEqual("on", P) || H.isEqual_2(H.trueStr, P)) {
        J[M] = H.trueStr;
      } else if (!H.notEqual_4(H.offStr, P) || !H.notEqual_4(H.nullStr, P) || !H.notEqual_2("", P) || !H.notEqual_5(H.falseStr, P)) {
        J[M] = H.falseStr;
      }
    }
  }
  for (const Q of messageFeatureVars) {
    if (H.hasKey_2(Q, J)) {
      if (H.notEqual_3(H.markerAA, H.markerAA)) {
        const U = L ? function () {
          if (U) {
            const a4 = a0.apply(a1, arguments);
            a2 = null;
            return a4;
          }
        } : function () {};
        U = false;
        return U;
      } else {
        const U = H.callFn_2(String, J[Q] ?? "").trim().toLowerCase();
        if (!H.notEqual_6(H.offStr, U) || !H.notEqual_2(H.nullStr, U) || !H.notEqual_7("", U) || !H.notEqual_8(H.falseStr, U)) {
          J[Q] = H.falseStr;
        }
      }
    }
  }
  return J;
};
exports.normalizeFeatureVars = normalizeFeatureVars;
const platformSetVar = platforms[platform].setVar;
exports.setVar = async (F, G) => platformSetVar(normalizeFeatureVars(F), G);
exports.getVars = platforms[platform].getVars;
exports.delVar = platforms[platform].delVar;
