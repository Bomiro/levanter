const tamperGuardFactory = function () {
  const tamperHelpers = {
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    guardTokenA: "uDgxy",
    guardTokenB: "bQqsf",
    guardTokenC: "UwANW"
  };
  const helperTable = tamperHelpers;
  let isFirstCall = true;
  return function (context, installCallback) {
    const guardHelpers = {
      checkNotEqual: function (leftValue, rightValue) {
        return helperTable.isNotEqual(leftValue, rightValue);
      },
      guardTokenA: helperTable.guardTokenA,
      guardTokenB: helperTable.guardTokenB
    };
    if (helperTable.isNotEqual(helperTable.guardTokenC, helperTable.guardTokenC)) {
      if (context) {
        const guardResult = guardResult.apply(guardContext, arguments);
        guardFlag = null;
        return guardResult;
      }
    } else {
      const guardedInstaller = isFirstCall ? function () {
        if (installCallback) {
          if (guardHelpers.checkNotEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenB)) {
            const installResult = installCallback.apply(context, arguments);
            installCallback = null;
            return installResult;
          } else {
            helperTable = isFirstCall;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardedInstaller;
    }
  };
}();
const tamperGuardRunner = tamperGuardFactory(this, function () {
  const tamperHelpers = {
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenA: "bfjgt",
    guardTokenB: "cKFkH",
    callFunction: function (leftValue, rightValue) {
      return leftValue(rightValue);
    },
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invokeFn: function (value) {
      return value();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    },
    isEqualCheck: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenC: "tuzPI"
  };
  const getGlobalObject = function () {
    let globalRef;
    try {
      if (tamperHelpers.isEqual(tamperHelpers.guardTokenA, tamperHelpers.guardTokenB)) {
        if (deadGuardCheck) {
          const deadGuardResult = deadGuardTarget.apply(deadGuardContext, arguments);
          deadGuardFlag = null;
          return deadGuardResult;
        }
      } else {
        globalRef = tamperHelpers.callFunction(Function, tamperHelpers.concatStrings(tamperHelpers.concatStrings(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"))();
      }
    } catch (globalError) {
      globalRef = window;
    }
    return globalRef;
  };
  const globalObject = tamperHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [tamperHelpers.logMethod, tamperHelpers.warnMethod, tamperHelpers.infoMethod, tamperHelpers.errorMethod, tamperHelpers.exceptionMethod, tamperHelpers.tableMethod, tamperHelpers.traceMethod];
  for (let methodIndex = 0; tamperHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperHelpers.isEqualCheck(tamperHelpers.guardTokenC, tamperHelpers.guardTokenC)) {
      const boundConsoleMethod = tamperGuardFactory.constructor.prototype.bind(tamperGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundConsoleMethod;
      boundConsoleMethod.__proto__ = tamperGuardFactory.bind(tamperGuardFactory);
      boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundConsoleMethod;
    } else {
      const guardResult = consoleObject.apply(consoleMethodNames, arguments);
      methodIndex = null;
      return guardResult;
    }
  }
});
tamperGuardRunner();
const axios = require("axios");
const cheerio = require("cheerio");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue === gateHash;
if (gatePassed) {
  const scrapeMediafireDirect = async mediafireUrl => {
    const helpers = {
      callFn: function (value, callback) {
        return value(callback);
      },
      concatStrings: function (value, callback) {
        return value + callback;
      },
      appendStrings: function (value, callback) {
        return value + callback;
      },
      returnFunctionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      isNotEqual: function (value, callback) {
        return value !== callback;
      },
      guardTokenA: "gbBjO",
      downloadButtonSelector: "#downloadButton",
      hrefAttr: "href",
      isNotEqualCheck: function (value, callback) {
        return value !== callback;
      },
      guardTokenB: "Wnibp",
      guardTokenC: "RYptT"
    };
    if (/https?:\/\/(www\.)?mediafire\.com/.test(mediafireUrl)) {
      try {
        if (helpers.isNotEqual(helpers.guardTokenA, helpers.guardTokenA)) {
          return null;
        } else {
          const pageResponse = await axios.get(mediafireUrl);
          const cheerioRoot = cheerio.load(pageResponse.data);
          return (helpers.callFn(cheerioRoot, helpers.downloadButtonSelector).attr(helpers.hrefAttr) || "").trim();
        }
      } catch (fetchError) {
        if (helpers.isNotEqualCheck(helpers.guardTokenB, helpers.guardTokenC)) {
          return null;
        } else {
          let fallbackResult;
          try {
            fallbackResult = unreachableGuardHelpers.callFn(cheerioRoot, unreachableGuardHelpers.concatStrings(unreachableGuardHelpers.appendStrings(unreachableGuardHelpers.returnFunctionPrefix, unreachableGuardHelpers.returnThisSnippet), ");"))();
          } catch (fallbackError) {
            fallbackResult = unreachableFallbackValue;
          }
          return fallbackResult;
        }
      }
    }
  };
  exports.mediafire = async mediafireUrl => {
    const helpers = {
      tamperPattern: "(((.+)+)+)+$",
      callFn: function (value, callback) {
        return value(callback);
      },
      isEqual: function (value, callback) {
        return value === callback;
      },
      guardTokenA: "KSgGz",
      guardTokenB: "jxqmO",
      concatStrings: function (value, callback) {
        return value + callback;
      },
      levanterProxyUrl: "https://levanter.onrender.com/xmediafire?url="
    };
    let directDownloadUrl = await helpers.callFn(scrapeMediafireDirect, mediafireUrl).catch(() => {});
    if (!directDownloadUrl) {
      try {
        if (helpers.isEqual(helpers.guardTokenA, helpers.guardTokenB)) {
          return directDownloadUrl.toString().search(unreachableGuardTable.tamperPattern).toString().constructor(unreachableGuardTarget).search(unreachableGuardTable.tamperPattern);
        } else {
          directDownloadUrl = (await axios.get(helpers.concatStrings(helpers.levanterProxyUrl, mediafireUrl))).data.url;
        }
      } catch (proxyError) {}
    }
    return directDownloadUrl;
  };
}
