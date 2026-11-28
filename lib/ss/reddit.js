const createAntiDebugGuard = function () {
  const guardStrings = {
    antiDebugPattern: "(((.+)+)+)+$",
    isStrictEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "pdSSR",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenB: "IcYYO",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenC: "Wujpb",
    guardTokenD: "ZJsMl"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    const guardHelpers = {
      callIfEqual: function (firstValue, secondValue) {
        return guardStringsAlias.isStrictEqual(firstValue, secondValue);
      },
      guardTokenA: guardStringsAlias.guardTokenA,
      callIfNotEqual: function (firstValue, secondValue) {
        return guardStringsAlias.isNotEqual(firstValue, secondValue);
      },
      guardTokenB: guardStringsAlias.guardTokenB
    };
    if (guardStringsAlias.isEqual(guardStringsAlias.guardTokenC, guardStringsAlias.guardTokenD)) {
      return guardStringsAlias.toString().search(guardStringsAlias.antiDebugPattern).toString().constructor(isFirstCall).search(guardStringsAlias.antiDebugPattern);
    } else {
      const guardWrapper = isFirstCall ? function () {
        if (guardHelpers.callIfEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenA)) {
          if (callback) {
            if (guardHelpers.callIfNotEqual(guardHelpers.guardTokenB, guardHelpers.guardTokenB)) {
              const callbackResult = isFirstCall.apply(context, arguments);
              callback = null;
              return callbackResult;
            } else {
              const callbackResult = callback.apply(context, arguments);
              callback = null;
              return callbackResult;
            }
          }
        } else {
          guardStringsAlias = isFirstCall;
        }
      } : function () {};
      isFirstCall = false;
      return guardWrapper;
    }
  };
}();
const antiDebugGuard = createAntiDebugGuard(this, function () {
  const patternHolder = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(patternHolder.antiDebugPattern).toString().constructor(antiDebugGuard).search(patternHolder.antiDebugPattern);
});
antiDebugGuard();
const createConsoleGuard = function () {
  const guardStrings = {
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "gpfjF",
    guardTokenB: "HCSyL",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenC: "ysefW"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    if (guardStringsAlias.isNotEqual(guardStringsAlias.guardTokenC, guardStringsAlias.guardTokenC)) {
      const guardWrapper = deadCondition ? function () {
        if (guardWrapper) {
          const deadResult = deadFn.apply(deadContext, arguments);
          deadCallback = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return guardWrapper;
    } else {
      const guardWrapper = isFirstCall ? function () {
        if (callback) {
          if (guardStringsAlias.isEqual(guardStringsAlias.guardTokenA, guardStringsAlias.guardTokenB)) {
            const callbackResult = isFirstCall.apply(context, arguments);
            callback = null;
            return callbackResult;
          } else {
            const callbackResult = callback.apply(context, arguments);
            callback = null;
            return callbackResult;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardWrapper;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardStrings = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    concatAlt: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenA: "KQOWm",
    concatAlt2: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    runFn: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftOperand, rightOperand) {
      return leftOperand < rightOperand;
    }
  };
  const getGlobalObject = function () {
    const consoleHelpers = {
      callFn: function (fn, arg) {
        return guardStrings.callFn(fn, arg);
      },
      concat: function (leftOperand, rightOperand) {
        return guardStrings.concat(leftOperand, rightOperand);
      },
      concatAlt: function (leftOperand, rightOperand) {
        return guardStrings.concatAlt(leftOperand, rightOperand);
      },
      globalGetterPrefix: guardStrings.globalGetterPrefix,
      globalGetterSuffix: guardStrings.globalGetterSuffix
    };
    if (guardStrings.isNotEqual(guardStrings.guardTokenA, guardStrings.guardTokenA)) {
      globalObject = consoleHelpers.callFn(consoleObject, consoleHelpers.concat(consoleHelpers.concatAlt(consoleHelpers.globalGetterPrefix, consoleHelpers.globalGetterSuffix), ");"))();
    } else {
      let globalFromFunction;
      try {
        globalFromFunction = guardStrings.callFn(Function, guardStrings.concatAlt2(guardStrings.concat(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"))();
      } catch (catchError) {
        globalFromFunction = window;
      }
      return globalFromFunction;
    }
  };
  const globalObject = guardStrings.runFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [guardStrings.logMethod, guardStrings.warnMethod, guardStrings.infoMethod, guardStrings.errorMethod, guardStrings.exceptionMethod, guardStrings.tableMethod, guardStrings.traceMethod];
  for (let methodIndex = 0; guardStrings.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundMethod;
    boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundMethod.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundMethod;
  }
});
consoleGuard();
const axios = require("axios");
const cheerio = require("cheerio");
const fetchSavemp4VideoUrl = async url => {
  const helperStrings = {
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardToken: "svXPO",
    downloadLinkSelector: ".card-body > a",
    hrefAttribute: "href"
  };
  const helperStringsAlias = helperStrings;
  let downloadUrl = "";
  try {
    if (helperStringsAlias.isEqual(helperStringsAlias.guardToken, helperStringsAlias.guardToken)) {
      const response = await axios.get("https://savemp4.red/backend.php?url=" + url);
      downloadUrl = cheerio.load(response.data)(helperStringsAlias.downloadLinkSelector).attr(helperStringsAlias.hrefAttribute);
    } else if (downloadUrl) {
      const fetchError = deadFn.apply(deadContext, arguments);
      deadResult = null;
      return fetchError;
    }
  } catch (fetchError) {}
  return downloadUrl;
};
exports.reddit = async url => {
  const callHelper = {
    invoke: function (fn, arg) {
      return fn(arg);
    }
  };
  let downloadUrl = await callHelper.invoke(fetchSavemp4VideoUrl, url);
  if (!downloadUrl) {
    try {
      downloadUrl = (await axios.get("https://levanter.onrender.com/xreddit?url=" + url)).data.url;
    } catch (fetchError) {}
  }
  return downloadUrl;
};
