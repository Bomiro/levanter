// Anti-tamper console guard from the obfuscator (kept, identifiers renamed).
const createConsoleGuard = function () {
  const guardStringTable = {
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    concatStrings: function (left, right) {
      return left + right;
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
    isLessThan: function (left, right) {
      return left < right;
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardMarker: "bYKoh"
  };
  let isFirstCall = true;
  return function (thisContext, guardCallback) {
    const guardRefs = {
      callFunction: function (fn, arg) {
        return guardStringTable.callFunction(fn, arg);
      },
      concatStrings: function (left, right) {
        return guardStringTable.concatStrings(left, right);
      },
      returnFunctionPrefix: guardStringTable.returnFunctionPrefix,
      returnThisSuffix: guardStringTable.returnThisSuffix,
      invokeFunction: function (fn) {
        return guardStringTable.invokeFunction(fn);
      },
      logMethod: guardStringTable.logMethod,
      warnMethod: guardStringTable.warnMethod,
      infoMethod: guardStringTable.infoMethod,
      errorMethod: guardStringTable.errorMethod,
      exceptionMethod: guardStringTable.exceptionMethod,
      tableMethod: guardStringTable.tableMethod,
      traceMethod: guardStringTable.traceMethod,
      isLessThan: function (left, right) {
        return guardStringTable.isLessThan(left, right);
      },
      isNotEqual: function (left, right) {
        return guardStringTable.isNotEqual(left, right);
      },
      guardMarker: guardStringTable.guardMarker
    };
    const guardRunner = isFirstCall ? function () {
      const innerRefs = {
        callFunction: function (fn, arg) {
          return guardRefs.callFunction(fn, arg);
        },
        concatStrings: function (left, right) {
          return guardRefs.concatStrings(left, right);
        },
        returnFunctionPrefix: guardRefs.returnFunctionPrefix,
        returnThisSuffix: guardRefs.returnThisSuffix,
        invokeFunction: function (fn) {
          return guardRefs.invokeFunction(fn);
        },
        logMethod: guardRefs.logMethod,
        warnMethod: guardRefs.warnMethod,
        infoMethod: guardRefs.infoMethod,
        errorMethod: guardRefs.errorMethod,
        exceptionMethod: guardRefs.exceptionMethod,
        tableMethod: guardRefs.tableMethod,
        traceMethod: guardRefs.traceMethod,
        isLessThan: function (left, right) {
          return guardRefs.isLessThan(left, right);
        }
      };
      if (guardCallback) {
        if (guardRefs.isNotEqual(guardRefs.guardMarker, guardRefs.guardMarker)) {
          let guardTarget;
          try {
            const generatedFunction = innerRefs.callFunction(undeclaredDebugSource, innerRefs.concatStrings(innerRefs.concatStrings(innerRefs.returnFunctionPrefix, innerRefs.returnThisSuffix), ");"));
            guardTarget = innerRefs.invokeFunction(generatedFunction);
          } catch (caughtError) {
            guardTarget = undeclaredFallback;
          }
          const consoleObject = guardTarget.console = guardTarget.console || {};
          const consoleMethodNames = [innerRefs.logMethod, innerRefs.warnMethod, innerRefs.infoMethod, innerRefs.errorMethod, innerRefs.exceptionMethod, innerRefs.tableMethod, innerRefs.traceMethod];
          for (let methodIndex = 0; innerRefs.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
            const boundConsoleMethod = undeclaredConstructorSource.constructor.prototype.bind(undeclaredBindTarget);
            const methodName = consoleMethodNames[methodIndex];
            const originalMethod = consoleObject[methodName] || boundConsoleMethod;
            boundConsoleMethod.__proto__ = undeclaredProtoSource.bind(undeclaredProtoTarget);
            boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
            consoleObject[methodName] = boundConsoleMethod;
          }
        } else {
          const callbackResult = guardCallback.apply(thisContext, arguments);
          guardCallback = null;
          return callbackResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardRunner;
  };
}();
const consoleGuardCheck = createConsoleGuard(this, function () {
  const patternHolder = {
    functionToStringPattern: "(((.+)+)+)+$"
  };
  return consoleGuardCheck.toString().search(patternHolder.functionToStringPattern).toString().constructor(consoleGuardCheck).search(patternHolder.functionToStringPattern);
});
consoleGuardCheck();
let googleApi;
const authUrlOptions = {
  access_type: "offline",
  scope: ["https://www.googleapis.com/auth/drive.file", "https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/tasks", "https://www.googleapis.com/auth/youtube"],
  prompt: "consent"
};
const lazyGoogleApi = new Proxy({}, {
  get: (target, property) => {
    googleApi ??= require("googleapis").google;
    return googleApi[property];
  }
});
const {
  getGAuth,
  setGAuth,
  deleteGAuth
} = require("./db");
const getOAuth2Client = async (userId = "0") => {
  const callHelpers = {
    callWithArgs: function (fn, key, id) {
      return fn(key, id);
    },
    credsKey: "google_creds",
    missingCredsMessage: "missing google credentials. use .gauth import to add them.",
    installedKey: "installed",
    webKey: "web",
    invalidCredsMessage: "Invalid Google credentials: Missing \"installed\" or \"web\" key."
  };
  let storedCreds = await callHelpers.callWithArgs(getGAuth, callHelpers.credsKey, userId);
  if (!storedCreds) {
    throw new Error(callHelpers.missingCredsMessage);
  }
  const credsType = storedCreds.installed ? callHelpers.installedKey : storedCreds.web ? callHelpers.webKey : null;
  if (!credsType) {
    throw new Error(callHelpers.invalidCredsMessage);
  }
  const creds = storedCreds[credsType];
  return new lazyGoogleApi.auth.OAuth2(creds.client_id, creds.client_secret, Array.isArray(creds.redirect_uris) ? creds.redirect_uris[0] : creds.redirect_uris);
};
const refreshUserToken = async (userId = "0") => {
  const tokenHelpers = {
    isEqual: function (left, right) {
      return left === right;
    },
    alwaysFalseLeft: "jQEwJ",
    alwaysFalseRight: "qkRkd",
    callFunction: function (fn, id) {
      return fn(id);
    },
    callWithArgs: function (fn, key, id) {
      return fn(key, id);
    },
    tokenKey: "google_token",
    callWithThreeArgs: function (fn, key, credentials, id) {
      return fn(key, credentials, id);
    }
  };
  try {
    if (tokenHelpers.isEqual(tokenHelpers.alwaysFalseLeft, tokenHelpers.alwaysFalseRight)) {
      return null;
    } else {
      const oauthClient = await tokenHelpers.callFunction(getOAuth2Client, userId);
      let storedToken = await tokenHelpers.callWithArgs(getGAuth, tokenHelpers.tokenKey, userId);
      if (storedToken) {
        oauthClient.setCredentials(storedToken);
        const accessTokenResponse = await oauthClient.getAccessToken();
        if (accessTokenResponse && accessTokenResponse.token) {
          storedToken.access_token = accessTokenResponse.token;
          oauthClient.setCredentials(storedToken);
          await tokenHelpers.callWithThreeArgs(setGAuth, tokenHelpers.tokenKey, oauthClient.credentials, userId);
        }
        return oauthClient;
      }
    }
  } catch (caughtError) {
    return null;
  }
  return null;
};
const initiateUserToken = async (userId = "0") => (await getOAuth2Client(userId)).generateAuthUrl(authUrlOptions);
const validateUserCode = async (codeInput, userId = "0") => {
  const codeHelpers = {
    codeParamPrefix: "code=",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    alwaysUnequalLeft: "gUcOL",
    alwaysUnequalRight: "vYzUE",
    codeParam: "code",
    fallbackIsNotEqual: function (left, right) {
      return left !== right;
    },
    fallbackUnequalLeft: "TSCBu",
    fallbackUnequalRight: "mOYxV",
    codePrefix: "code ",
    isEqual: function (left, right) {
      return left === right;
    },
    neverEqualLeft: "ZmzVM",
    neverEqualRight: "VfrDJ",
    callFunction: function (fn, id) {
      return fn(id);
    },
    callWithArgs: function (fn, key, tokens, id) {
      return fn(key, tokens, id);
    },
    tokenKey: "google_token"
  };
  let authCode = codeInput;
  if (codeInput.includes(codeHelpers.codeParamPrefix)) {
    try {
      if (codeHelpers.isNotEqual(codeHelpers.alwaysUnequalLeft, codeHelpers.alwaysUnequalRight)) {
        authCode = new URL(codeInput).searchParams.get(codeHelpers.codeParam) || authCode;
      } else {
        codeHelpers = authCode;
      }
    } catch (caughtError) {
      if (codeHelpers.fallbackIsNotEqual(codeHelpers.fallbackUnequalLeft, codeHelpers.fallbackUnequalRight)) {
        const codeMatch = codeInput.match(/[?&]code=([^&]+)/);
        if (codeMatch) {
          authCode = codeMatch[1];
        }
      } else {
        const deadGuardFunction = codeMatch ? function () {
          if (deadGuardFunction) {
            const deadCallResult = undeclaredCallee.apply(undeclaredThisArg, arguments);
            undeclaredFlag = null;
            return deadCallResult;
          }
        } : function () {};
        deadFlag = false;
        return deadGuardFunction;
      }
    }
  } else if (codeInput.startsWith(codeHelpers.codePrefix)) {
    authCode = codeInput.replace(codeHelpers.codePrefix, "").trim();
  }
  try {
    if (codeHelpers.isEqual(codeHelpers.neverEqualLeft, codeHelpers.neverEqualRight)) {
      if (undeclaredValue) {
        const deadApplyResult = undeclaredApplyFn.apply(deadApplyResult, arguments);
        undeclaredResultFlag = null;
        return deadApplyResult;
      }
    } else {
      const oauthClient = await codeHelpers.callFunction(getOAuth2Client, userId);
      const {
        tokens
      } = await oauthClient.getToken(authCode);
      oauthClient.setCredentials(tokens);
      await codeHelpers.callWithArgs(setGAuth, codeHelpers.tokenKey, tokens, userId);
      return true;
    }
  } catch (caughtError) {
    throw new Error(caughtError.response?.data?.error_description || caughtError.message);
  }
};
const setGAuthCredentials = async (credentials, userId = "0") => {
  const credsHelpers = {
    installedKey: "installed",
    webKey: "web",
    invalidFormatMessage: "Invalid credentials format",
    callWithArgs: function (fn, key, value, id) {
      return fn(key, value, id);
    },
    credsKey: "google_creds"
  };
  if (!(credentials.installed ? credsHelpers.installedKey : credentials.web ? credsHelpers.webKey : null)) {
    throw new Error(credsHelpers.invalidFormatMessage);
  }
  await credsHelpers.callWithArgs(setGAuth, credsHelpers.credsKey, credentials, userId);
};
const clearGAuth = async (userId = "0") => {
  const deleteHelpers = {
    deleteCredsEntry: function (fn, key, id) {
      return fn(key, id);
    },
    credsKey: "google_creds",
    deleteTokenEntry: function (fn, key, id) {
      return fn(key, id);
    },
    tokenKey: "google_token",
    deleteTaskPrefEntry: function (fn, key, id) {
      return fn(key, id);
    },
    taskPrefKey: "task_pref"
  };
  await deleteHelpers.deleteCredsEntry(deleteGAuth, deleteHelpers.credsKey, userId);
  await deleteHelpers.deleteTokenEntry(deleteGAuth, deleteHelpers.tokenKey, userId);
  await deleteHelpers.deleteTaskPrefEntry(deleteGAuth, deleteHelpers.taskPrefKey, userId);
};
module.exports = {
  getOAuth2Client,
  refreshUserToken,
  initiateUserToken,
  validateUserCode,
  getTaskPref: async userId => (await getGAuth("task_pref", userId)) || "@default",
  setTaskPref: async (prefValue, userId) => await setGAuth("task_pref", prefValue, userId),
  setGAuthCredentials,
  clearGAuth,
  isGAuthTokenActive: async (userId = "0") => !!(await getGAuth("google_token", userId))
};
