const createDevtoolsCheck = function () {
  const checkConfig = {
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerA: "ouulH",
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerB: "eiNKp",
    callFn: function (thisArg, callback) {
      return thisArg(callback);
    },
    concat: function (thisArg, callback) {
      return thisArg + callback;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerC: "VXJUQ"
  };
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      callFn: function (deadThis, guardFn) {
        return checkConfig.callFn(deadThis, guardFn);
      },
      concat: function (deadThis, guardFn) {
        return checkConfig.concat(deadThis, guardFn);
      },
      functionPrefix: checkConfig.functionPrefix,
      returnThisSnippet: checkConfig.returnThisSnippet
    };
    if (checkConfig.notEqual(checkConfig.markerC, checkConfig.markerC)) {
      thisArg = checkState.callFn(callback, checkState.concat(checkState.concat(checkState.functionPrefix, checkState.returnThisSnippet), ");"))();
    } else {
      const guardFn = isFirstCall ? function () {
        if (checkConfig.isEqual(checkConfig.markerA, checkConfig.markerA)) {
          if (callback) {
            if (checkConfig.isEqual(checkConfig.markerB, checkConfig.markerB)) {
              const callbackResult = callback.apply(thisArg, arguments);
              callback = null;
              return callbackResult;
            } else {
              const deadResult = callback.apply(checkState, arguments);
              deadThis = null;
              return deadResult;
            }
          }
        } else {
          const deadGuardFn = guardFn ? function () {
            if (deadGuardFn) {
              const deadThisArg = deadFn.apply(deadArgs, arguments);
              deadCallback = null;
              return deadThisArg;
            }
          } : function () {};
          deadFlag = false;
          return deadGuardFn;
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const checkConfig = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(checkConfig.regexPattern).toString().constructor(devtoolsCheck).search(checkConfig.regexPattern);
});
devtoolsCheck();
const createConsoleGuard = function () {
  const guardConfig = {
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerA: "CXdPB",
    markerB: "aYTQD",
    markerC: "iMiEs",
    markerD: "zQMcR",
    markerE: "LTDAE",
    markerF: "tHNnn"
  };
  const config = guardConfig;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      isEqual: function (firstValue, guardFn) {
        return config.isEqual(firstValue, guardFn);
      },
      markerA: config.markerA,
      markerB: config.markerB,
      isEqual: function (firstValue, guardFn) {
        return config.isEqual(firstValue, guardFn);
      },
      markerC: config.markerC,
      markerD: config.markerD
    };
    if (config.isEqual(config.markerE, config.markerF)) {
      config = isFirstCall;
    } else {
      const guardFn = isFirstCall ? function () {
        if (checkState.isEqual(checkState.markerA, checkState.markerB)) {
          const callbackResult = isFirstCall.apply(thisArg, arguments);
          callback = null;
          return callbackResult;
        } else if (callback) {
          if (checkState.isEqual(checkState.markerC, checkState.markerD)) {
            const deadGuardFn = checkState ? function () {
              if (deadGuardFn) {
                const deadThisArg = deadFn.apply(deadArgs, arguments);
                deadCallback = null;
                return deadThisArg;
              }
            } : function () {};
            deadGuardFn = false;
            return deadGuardFn;
          } else {
            const deadGuardFn = callback.apply(thisArg, arguments);
            callback = null;
            return deadGuardFn;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardHelpers = {
    callFn: function (methodIndex, regexState) {
      return methodIndex(regexState);
    },
    concat: function (methodIndex, regexState) {
      return methodIndex + regexState;
    },
    concat: function (methodIndex, regexState) {
      return methodIndex + regexState;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    regexPattern: "(((.+)+)+)+$",
    isEqual: function (methodIndex, regexState) {
      return methodIndex === regexState;
    },
    markerA: "RvTic",
    isEqual: function (methodIndex, regexState) {
      return methodIndex === regexState;
    },
    markerB: "NBaqR",
    callFn: function (methodIndex, regexState) {
      return methodIndex(regexState);
    },
    concat: function (methodIndex, regexState) {
      return methodIndex + regexState;
    },
    concat: function (methodIndex, regexState) {
      return methodIndex + regexState;
    },
    notEqual: function (methodIndex, regexState) {
      return methodIndex !== regexState;
    },
    markerC: "cICEP",
    invoke: function (methodIndex) {
      return methodIndex();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (methodIndex, regexState) {
      return methodIndex < regexState;
    },
    markerD: "EoneZ"
  };
  const globalFactory = function () {
    const methodIndex = {
      regexPattern: guardHelpers.regexPattern
    };
    const regexState = methodIndex;
    if (guardHelpers.isEqual(guardHelpers.markerA, guardHelpers.markerA)) {
      let deadBoundFn;
      try {
        if (guardHelpers.isEqual(guardHelpers.markerB, guardHelpers.markerB)) {
          deadBoundFn = guardHelpers.callFn(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"))();
        } else if (consoleMethods) {
          const deadResult = deadFn.apply(deadThisArg, arguments);
          deadCallback = null;
          return deadResult;
        }
      } catch (deadOriginal) {
        if (guardHelpers.notEqual(guardHelpers.markerC, guardHelpers.markerC)) {
          let deadKey;
          try {
            deadKey = guardHelpers.callFn(consoleMethods, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"))();
          } catch (deadConsole) {
            deadKey = regexState;
          }
          return deadKey;
        } else {
          deadBoundFn = window;
        }
      }
      return deadBoundFn;
    } else {
      return globalObj.toString().search(regexState.regexPattern).toString().constructor(consoleObj).search(regexState.regexPattern);
    }
  };
  const globalObj = guardHelpers.invoke(globalFactory);
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (guardHelpers.notEqual(guardHelpers.markerD, guardHelpers.markerD)) {
      const deadBoundFn = deadMethodName.constructor.prototype.bind(deadOriginal);
      const deadMethodName = deadMethodKey[deadKey];
      const deadOriginal = deadConsole[deadMethodName] || deadBoundFn;
      deadBoundFn.__proto__ = deadBinder.bind(deadThis);
      deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
      deadConsoleObj[deadMethodName] = deadBoundFn;
    } else {
      const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundNoop;
      boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundNoop.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundNoop;
    }
  }
});
consoleGuard();
const botConfig = {};
module.exports = botConfig;
