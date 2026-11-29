const createTamperGuard = function () {
  const decoderHelpers = {
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (a, b) {
      return a !== b;
    },
    guardKeyA: "gpieX",
    guardKeyB: "Jwasj"
  };
  let isFirstCall = true;
  return function (context, callback) {
    const guardHelpers = {
      callFunction: function (fn, arg) {
        return decoderHelpers.callFunction(fn, arg);
      },
      isNotEqual: function (a, b) {
        return decoderHelpers.isNotEqual(a, b);
      },
      guardKeyA: decoderHelpers.guardKeyA,
      guardKeyB: decoderHelpers.guardKeyB
    };
    const runGuardOnce = isFirstCall ? function () {
      const callerHelpers = {
        callFunction: function (fn, arg) {
          return guardHelpers.callFunction(fn, arg);
        }
      };
      if (callback) {
        if (guardHelpers.isNotEqual(guardHelpers.guardKeyA, guardHelpers.guardKeyB)) {
          const result = callback.apply(context, arguments);
          callback = null;
          return result;
        } else if (callback) {
          callerHelpers.callFunction(guardHelpers, runGuardOnce);
        }
      }
    } : function () {};
    isFirstCall = false;
    return runGuardOnce;
  };
}();
const runConsoleGuard = createTamperGuard(this, function () {
  const consoleGuardHelpers = {
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    concatStrings: function (a, b) {
      return a + b;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    invokeFunction: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (a, b) {
      return a < b;
    }
  };
  const getGlobalObject = function () {
    let globalObject;
    try {
      globalObject = consoleGuardHelpers.callFunction(Function, consoleGuardHelpers.concatStrings(consoleGuardHelpers.concatStrings(consoleGuardHelpers.returnFunctionPrefix, consoleGuardHelpers.returnThisSuffix), ");"))();
    } catch (err) {
      globalObject = window;
    }
    return globalObject;
  };
  const globalObject = consoleGuardHelpers.invokeFunction(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [consoleGuardHelpers.logMethod, consoleGuardHelpers.warnMethod, consoleGuardHelpers.infoMethod, consoleGuardHelpers.errorMethod, consoleGuardHelpers.exceptionMethod, consoleGuardHelpers.tableMethod, consoleGuardHelpers.traceMethod];
  for (let i = 0; consoleGuardHelpers.isLessThan(i, consoleMethods.length); i++) {
    const boundGuard = createTamperGuard.constructor.prototype.bind(createTamperGuard);
    const methodName = consoleMethods[i];
    const originalMethod = consoleObject[methodName] || boundGuard;
    boundGuard.__proto__ = createTamperGuard.bind(createTamperGuard);
    boundGuard.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundGuard;
  }
});
runConsoleGuard();
const {
  getGAuth,
  setGAuth,
  GAuthDB
} = require("./db");
let cachedYoutubei = null;
const loadYoutubei = async () => cachedYoutubei ??= await import("youtubei.js");
const saveYtCreds = (sessionId = "0", credentials) => setGAuth("yt_token", credentials, sessionId);
const getYtCreds = (sessionId = "0") => getGAuth("yt_token", sessionId);
const clearYtCreds = (sessionId = "0") => GAuthDB.destroy({
  where: {
    type: "yt_token",
    session: sessionId
  }
});
const isYtLoggedIn = async (sessionId = "0") => !!(await getYtCreds(sessionId));
const startYtLogin = async (sessionId = "0", onAuthPending) => {
  const loginHelpers = {
    clearTimer: function (fn, arg) {
      return fn(arg);
    },
    settlePromise: function (fn, arg) {
      return fn(arg);
    },
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (a, b) {
      return a !== b;
    },
    guardKeyA: "jxuQw",
    multiply: function (a, b) {
      return a * b;
    },
    add: function (a, b) {
      return a + b;
    },
    callWithArg: function (fn, arg) {
      return fn(arg);
    },
    callWithTwoArgs: function (fn, argA, argB) {
      return fn(argA, argB);
    },
    guardKeyB: "TeRrT",
    invokeHelper: function (fn, arg) {
      return fn(arg);
    },
    sum: function (a, b) {
      return a + b;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    isEqual: function (a, b) {
      return a === b;
    },
    guardKeyC: "pbaNu",
    guardKeyD: "ZDNgE",
    authPendingEvent: "auth-pending",
    authEvent: "auth",
    authErrorEvent: "auth-error",
    invoke: function (fn) {
      return fn();
    }
  };
  const youtubei = await loginHelpers.invoke(loadYoutubei);
  const innertube = await youtubei.Innertube.create({
    cache: new youtubei.UniversalCache(false),
    generate_session_locally: true
  });
  return await new Promise((resolve, reject) => {
    const helpers = {
      callFunction: function (fn, arg) {
        return loginHelpers.callFunction(fn, arg);
      },
      isNotEqual: function (fn, arg) {
        return loginHelpers.isNotEqual(fn, arg);
      },
      guardKeyA: loginHelpers.guardKeyA,
      multiply: function (a, b) {
        return loginHelpers.multiply(a, b);
      },
      add: function (a, b) {
        return loginHelpers.add(a, b);
      },
      callWithArg: function (fn, arg) {
        return loginHelpers.callWithArg(fn, arg);
      },
      callWithTwoArgs: function (fn, argA, argB) {
        return loginHelpers.callWithTwoArgs(fn, argA, argB);
      },
      guardKeyB: loginHelpers.guardKeyB,
      invokeCallback: function (fn, arg) {
        return loginHelpers.settlePromise(fn, arg);
      },
      invokeHelper: function (fn, arg) {
        return loginHelpers.invokeHelper(fn, arg);
      },
      sum: function (a, b) {
        return loginHelpers.sum(a, b);
      },
      addValues: function (a, b) {
        return loginHelpers.add(a, b);
      },
      returnFunctionPrefix: loginHelpers.returnFunctionPrefix,
      returnThisSuffix: loginHelpers.returnThisSuffix,
      isEqual: function (a, b) {
        return loginHelpers.isEqual(a, b);
      },
      guardKeyC: loginHelpers.guardKeyC,
      callSaveCreds: function (fn, argA, argB) {
        return loginHelpers.callWithTwoArgs(fn, argA, argB);
      },
      callSettle: function (fn, argA, argB) {
        return loginHelpers.callWithTwoArgs(fn, argA, argB);
      }
    };
    if (loginHelpers.isNotEqual(loginHelpers.guardKeyD, loginHelpers.guardKeyD)) {
      if (innertube) {
        const deadResult = deadCallback.apply(deadResult, arguments);
        timeoutId = null;
        return deadResult;
      }
    } else {
      let isSettled = false;
      let timeoutId = null;
      const settleOnce = (settleFn, settleValue) => {
        if (!isSettled) {
          isSettled = true;
          if (timeoutId) {
            loginHelpers.clearTimer(clearTimeout, timeoutId);
          }
          loginHelpers.settlePromise(settleFn, settleValue);
        }
      };
      innertube.session.once(loginHelpers.authPendingEvent, pendingData => {
        if (helpers.isNotEqual(helpers.guardKeyA, helpers.guardKeyA)) {
          loginHelpers = youtubei;
        } else {
          const timeoutMs = helpers.multiply(1000, helpers.add(helpers.callWithArg(Number, pendingData?.expires_in) || 1800, 15));
          timeoutId = helpers.callWithTwoArgs(setTimeout, () => settleOnce(reject, new Error("Login timed out — code expired. Run .ytlogin again.")), timeoutMs);
          try {
            if (helpers.isNotEqual(helpers.guardKeyB, helpers.guardKeyB)) {
              if (!helpers) {
                unknownFlag = true;
                if (isSettled) {
                  helpers.callFunction(timeoutId, settleOnce);
                }
                helpers.callFunction(pendingData, unknownValue);
              }
            } else if (onAuthPending) {
              helpers.invokeCallback(onAuthPending, pendingData);
            }
          } catch (err) {}
        }
      });
      innertube.session.once(loginHelpers.authEvent, async ({
        credentials
      }) => {
        try {
          if (helpers.isEqual(helpers.guardKeyC, helpers.guardKeyC)) {
            await helpers.callSaveCreds(saveYtCreds, sessionId, credentials);
          } else {
            let globalObject;
            try {
              globalObject = unknownDecoder.invokeHelper(innertube, unknownDecoder.sum(unknownDecoder.addValues(unknownDecoder.returnFunctionPrefix, unknownDecoder.returnThisSuffix), ");"))();
            } catch (err) {
              globalObject = reject;
            }
            return globalObject;
          }
        } catch (err) {}
        helpers.callSettle(settleOnce, resolve, credentials);
      });
      innertube.session.once(loginHelpers.authErrorEvent, authError => settleOnce(reject, authError));
      innertube.session.signIn().catch(signInError => settleOnce(reject, signInError));
    }
  });
};
const ytAuth = {
  startYtLogin,
  getYtCreds,
  saveYtCreds,
  clearYtCreds,
  isYtLoggedIn
};
module.exports = ytAuth;
