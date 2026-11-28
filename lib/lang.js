const createAntiTamperGuard = function () {
  const helperTable = {
    invokeFunction: function (targetFn, arg) {
      return targetFn(arg);
    },
    concatValues: function (left, right) {
      return left + right;
    },
    returnFunctionCode: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    checkTokenA: "zyXsx",
    checkTokenB: "wrVft",
    isSameValue: function (left, right) {
      return left === right;
    },
    guardToken: "QTUUv"
  };
  let hasExecuted = true;
  return function (context, callback) {
    if (helperTable.isSameValue(helperTable.guardToken, helperTable.guardToken)) {
      const trapFunction = hasExecuted ? function () {
        const trapHelpers = {
          invokeHelper: function (targetFn, arg) {
            return helperTable.invokeFunction(targetFn, arg);
          },
          concatHelper: function (left, right) {
            return helperTable.concatValues(left, right);
          },
          appendHelper: function (left, right) {
            return helperTable.concatValues(left, right);
          },
          functionPrefix: helperTable.returnFunctionCode,
          thisConstructor: helperTable.returnThisCode
        };
        if (helperTable.isEqual(helperTable.checkTokenA, helperTable.checkTokenB)) {
          context = trapHelpers.invokeHelper(callback, trapHelpers.concatHelper(trapHelpers.appendHelper(trapHelpers.functionPrefix, trapHelpers.thisConstructor), ");"))();
        } else if (callback) {
          const result = callback.apply(context, arguments);
          callback = null;
          return result;
        }
      } : function () {};
      hasExecuted = false;
      return trapFunction;
    } else if (trapFunction) {
      const deadResult = deadFunction.apply(deadContext, arguments);
      deadValue = null;
      return deadResult;
    }
  };
}();
const antiTamperGuard = createAntiTamperGuard(this, function () {
  const patternTable = {
    toStringPattern: "(((.+)+)+)+$"
  };
  return antiTamperGuard.toString().search(patternTable.toStringPattern).toString().constructor(antiTamperGuard).search(patternTable.toStringPattern);
});
antiTamperGuard();
const createConsoleGuard = function () {
  const guardTable = {
    isEqualValue: function (left, right) {
      return left === right;
    },
    guardToken: "bhhay"
  };
  const guardTableAlias = guardTable;
  let hasExecuted = true;
  return function (context, callback) {
    const trapFunction = hasExecuted ? function () {
      if (guardTableAlias.isEqualValue(guardTableAlias.guardToken, guardTableAlias.guardToken)) {
        if (callback) {
          const result = callback.apply(context, arguments);
          callback = null;
          return result;
        }
      } else {
        const deadResult = hasExecuted.apply(context, arguments);
        callback = null;
        return deadResult;
      }
    } : function () {};
    hasExecuted = false;
    return trapFunction;
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const consoleGuardHelpers = {
    invokeFunction: function (targetFn, arg) {
      return targetFn(arg);
    },
    concatValues: function (left, right) {
      return left + right;
    },
    appendValues: function (left, right) {
      return left + right;
    },
    returnFunctionCode: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkToken: "clVlQ",
    invokeCallback: function (callback) {
      return callback();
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
    }
  };
  const getGlobalObject = function () {
    let globalObject;
    try {
      globalObject = consoleGuardHelpers.invokeFunction(Function, consoleGuardHelpers.concatValues(consoleGuardHelpers.appendValues(consoleGuardHelpers.returnFunctionCode, consoleGuardHelpers.returnThisCode), ");"))();
    } catch (caughtError) {
      if (consoleGuardHelpers.isNotEqual(consoleGuardHelpers.checkToken, consoleGuardHelpers.checkToken)) {
        const deadResult = deadFunction.apply(deadContext, arguments);
        globalObject = null;
        return deadResult;
      } else {
        globalObject = window;
      }
    }
    return globalObject;
  };
  const globalScope = consoleGuardHelpers.invokeCallback(getGlobalObject);
  const consoleObject = globalScope.console = globalScope.console || {};
  const consoleMethodNames = [consoleGuardHelpers.logMethod, consoleGuardHelpers.warnMethod, consoleGuardHelpers.infoMethod, consoleGuardHelpers.errorMethod, consoleGuardHelpers.exceptionMethod, consoleGuardHelpers.tableMethod, consoleGuardHelpers.traceMethod];
  for (let methodIndex = 0; consoleGuardHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const dummyFunction = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || dummyFunction;
    dummyFunction.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    dummyFunction.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = dummyFunction;
  }
});
consoleGuard();
const fsExtra = require("fs-extra");
const pathModule = require("path");
const langCode = process.env.BOT_LANG || "en";
const defaultLangPath = pathModule.join(__dirname, "..", "lang", "en.json");
const selectedLangPath = pathModule.join(__dirname, "..", "lang", langCode + ".json");
const langFilePath = fsExtra.existsSync(selectedLangPath) ? selectedLangPath : defaultLangPath;
module.exports = require(langFilePath);
