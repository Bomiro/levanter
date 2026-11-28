const createDevtoolsCheck = function () {
  const checkConfig = {
    base64Encoding: "base64",
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerA: "zbAXO",
    markerB: "ZPtHC",
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerC: "tfFTt",
    markerD: "KDEVg",
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerE: "dHopv"
  };
  const config = checkConfig;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      base64Encoding: config.base64Encoding,
      isEqual: function (deadKey, guardFn) {
        return config.isEqual(deadKey, guardFn);
      },
      markerA: config.markerA,
      markerB: config.markerB,
      notEqual: function (deadKey, guardFn) {
        return config.notEqual(deadKey, guardFn);
      },
      markerC: config.markerC,
      markerD: config.markerD
    };
    if (config.notEqual(config.markerE, config.markerE)) {
      const fileHash = thisArg?.message?.message?.[callback.type]?.fileSha256?.toString(checkState.base64Encoding);
      if (!fileHash) {
        return -1;
      }
      delete checkState[deadKey].db.cmd[fileHash];
    } else {
      const guardFn = isFirstCall ? function () {
        if (checkState.isEqual(checkState.markerA, checkState.markerB)) {
          const callbackResult = isFirstCall.apply(thisArg, arguments);
          callback = null;
          return callbackResult;
        } else if (callback) {
          if (checkState.notEqual(checkState.markerC, checkState.markerD)) {
            const callbackResult = callback.apply(thisArg, arguments);
            callback = null;
            return callbackResult;
          } else {
            const deadBoundFn = guardFn.constructor.prototype.bind(fileHash);
            const deadMethodName = callbackResult[deadMethodKey];
            const deadOriginal = deadBoundFn[deadMethodName] || deadBoundFn;
            deadBoundFn.__proto__ = deadMethodName.bind(deadOriginal);
            deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
            deadConsole[deadMethodName] = deadBoundFn;
          }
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
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerA: "hPfzY",
    markerB: "Xyioh",
    markerC: "eVgRO",
    callFn: function (thisArg, callback) {
      return thisArg(callback);
    },
    concat: function (thisArg, callback) {
      return thisArg + callback;
    },
    concat: function (thisArg, callback) {
      return thisArg + callback;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (thisArg) {
      return thisArg();
    },
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerD: "blmHN"
  };
  let isFirstCall = true;
  return function (thisArg, callback) {
    const guardState = {
      callFn: function (deadParam, guardFn) {
        return guardConfig.callFn(deadParam, guardFn);
      },
      concat: function (deadParam, guardFn) {
        return guardConfig.concat(deadParam, guardFn);
      },
      concat: function (deadParam, guardFn) {
        return guardConfig.concat(deadParam, guardFn);
      },
      functionPrefix: guardConfig.functionPrefix,
      returnThisSnippet: guardConfig.returnThisSnippet,
      invoke: function (deadParam) {
        return guardConfig.invoke(deadParam);
      }
    };
    if (guardConfig.notEqual(guardConfig.markerD, guardConfig.markerD)) {
      thisArg = callback;
    } else {
      const guardFn = isFirstCall ? function () {
        if (guardConfig.notEqual(guardConfig.markerA, guardConfig.markerB)) {
          if (callback) {
            if (guardConfig.notEqual(guardConfig.markerC, guardConfig.markerC)) {
              if (guardState) {
                const callbackResult = callbackResult.apply(deadThis, arguments);
                deadResult = null;
                return callbackResult;
              }
            } else {
              const callbackResult = callback.apply(thisArg, arguments);
              callback = null;
              return callbackResult;
            }
          }
        } else {
          const deadResult = guardState.callFn(thisArg, guardState.concat(guardState.concat(guardState.functionPrefix, guardState.returnThisSnippet), ");"));
          callback = guardState.invoke(deadResult);
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardHelpers = {
    regexPattern: "(((.+)+)+)+$",
    isEqual: function (globalFactory, deadThis) {
      return globalFactory === deadThis;
    },
    markerA: "qeieY",
    callFn: function (globalFactory, deadThis) {
      return globalFactory(deadThis);
    },
    concat: function (globalFactory, deadThis) {
      return globalFactory + deadThis;
    },
    concat: function (globalFactory, deadThis) {
      return globalFactory + deadThis;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (globalFactory) {
      return globalFactory();
    },
    markerB: "xVQPN",
    markerC: "FgRdz",
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (globalFactory, deadThis) {
      return globalFactory < deadThis;
    },
    isEqual: function (globalFactory, deadThis) {
      return globalFactory === deadThis;
    },
    markerD: "DsPzt"
  };
  let globalObj;
  try {
    if (guardHelpers.isEqual(guardHelpers.markerA, guardHelpers.markerA)) {
      const globalFactory = guardHelpers.callFn(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"));
      globalObj = guardHelpers.invoke(globalFactory);
    } else if (globalFactory) {
      const caughtError = methodIndex.apply(deadThisArg, arguments);
      deadCallback = null;
      return caughtError;
    }
  } catch (caughtError) {
    if (guardHelpers.isEqual(guardHelpers.markerB, guardHelpers.markerC)) {
      const methodIndex = consoleMethods.apply(globalFactory, arguments);
      deadThis = null;
      return methodIndex;
    } else {
      globalObj = window;
    }
  }
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (guardHelpers.isEqual(guardHelpers.markerD, guardHelpers.markerD)) {
      const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundNoop;
      boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundNoop.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundNoop;
    } else {
      return consoleObj.toString().search(guardHelpers.regexPattern).toString().constructor(consoleMethods).search(guardHelpers.regexPattern);
    }
  }
});
consoleGuard();
const {
  setDb: setDb,
  getDb: getDb
} = require("./db/store");
const botConfig = require("./config");
const expectedCheckerValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerMatch = checkerResult == expectedCheckerValue;
if (isCheckerMatch) {
  exports.setCmd = async (commandValue, {
    message: message,
    type: type
  }, userId) => {
    const helpers = {
      base64Encoding: "base64",
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    const {
      fileSha256: fileHashBuffer
    } = message.message[type];
    const fileHash = fileHashBuffer?.toString(helpers.base64Encoding);
    if (!fileHash) {
      return -1;
    }
    botConfig[userId].db.cmd = {
      ...botConfig[userId].db.cmd,
      [fileHash]: commandValue
    };
    await helpers.callFn(setDb, userId);
  };
  exports.getCmd = async userId => {
    const helpers = {
      callFn: function (hashKey, arg) {
        return hashKey(arg);
      }
    };
    await helpers.callFn(getDb, userId);
    const commands = [];
    for (const hashKey in botConfig[userId].db.cmd) {
      commands.push(botConfig[userId].db.cmd[hashKey]);
    }
    return commands;
  };
  exports.delCmd = async (target, userId) => {
    const helpers = {
      callFn: function (matchingHashes, hashKey) {
        return matchingHashes(hashKey);
      },
      concat: function (matchingHashes, hashKey) {
        return matchingHashes + hashKey;
      },
      concat: function (matchingHashes, hashKey) {
        return matchingHashes + hashKey;
      },
      functionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      invoke: function (matchingHashes) {
        return matchingHashes();
      },
      logMethod: "log",
      warnMethod: "warn",
      infoMethod: "info",
      errorMethod: "error",
      exceptionMethod: "exception",
      tableMethod: "table",
      traceMethod: "trace",
      isLessThan: function (matchingHashes, hashKey) {
        return matchingHashes < hashKey;
      },
      isLooseEqual: function (matchingHashes, hashKey) {
        return matchingHashes == hashKey;
      },
      stringType: "string",
      isEqual: function (matchingHashes, hashKey) {
        return matchingHashes === hashKey;
      },
      markerA: "jvEYo",
      markerB: "QsBHU",
      base64Encoding: "base64"
    };
    if (helpers.isLooseEqual(helpers.stringType, typeof target)) {
      if (helpers.isEqual(helpers.markerA, helpers.markerA)) {
        const matchingHashes = Object.keys(botConfig[userId].db.cmd).filter(hashKey => botConfig[userId].db.cmd[hashKey] === target);
        if (!matchingHashes.length) {
          return -1;
        }
        matchingHashes.forEach(hashKey => delete botConfig[userId].db.cmd[hashKey]);
      } else {
        let fileHash;
        try {
          const globalFactory = deadGlobalRef.callFn(methodName, deadGlobalRef.concat(deadGlobalRef.concat(deadGlobalRef.functionPrefix, deadGlobalRef.returnThisSnippet), ");"));
          fileHash = deadGlobalRef.invoke(globalFactory);
        } catch (caughtError) {
          fileHash = deadGlobal;
        }
        const globalObj = fileHash.console = fileHash.console || {};
        const consoleMethods = [deadGlobalRef.logMethod, deadGlobalRef.warnMethod, deadGlobalRef.infoMethod, deadGlobalRef.errorMethod, deadGlobalRef.exceptionMethod, deadGlobalRef.tableMethod, deadGlobalRef.traceMethod];
        for (let methodIndex = 0; deadGlobalRef.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
          const deadBoundFn = deadFactory.constructor.prototype.bind(deadTarget);
          const deadMethodName = consoleMethods[methodIndex];
          const deadOriginal = globalObj[deadMethodName] || deadBoundFn;
          deadBoundFn.__proto__ = deadBinder.bind(deadThis);
          deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
          globalObj[deadMethodName] = deadBoundFn;
        }
      }
    } else if (helpers.isEqual(helpers.markerB, helpers.markerB)) {
      const fileHash = target?.message?.message?.[target.type]?.fileSha256?.toString(helpers.base64Encoding);
      if (!fileHash) {
        return -1;
      }
      delete botConfig[userId].db.cmd[fileHash];
    } else {
      const deadGuardFn = deadCheck ? function () {
        if (deadGuardFn) {
          const deadResult = deadFn.apply(deadArgs, arguments);
          deadCallback = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return deadGuardFn;
    }
    await helpers.callFn(setDb, userId);
  };
}
exports.phonesList = [{
  manufacturer: "Xiaomi",
  model: "POCO F1"
}, {
  manufacturer: "Xiaomi",
  model: "Redmi 9A"
}, {
  manufacturer: "Xiaomi",
  model: "Xiaomi Mi 4"
}, {
  manufacturer: "Vivo",
  model: "Vivo Y20T"
}, {
  manufacturer: "OnePlus",
  model: "OnePlus 8T"
}, {
  manufacturer: "Realme",
  model: "Realme 8 5G"
}, {
  manufacturer: "Samsung",
  model: "Samsung Galaxy M51"
}];
