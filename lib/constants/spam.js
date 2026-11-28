const createDevtoolsCheck = function () {
  const checkConfig = {
    notEqual: function (thisArg, callback) {
      return thisArg !== callback;
    },
    markerA: "LKxZY",
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerB: "zRpED",
    markerC: "hKHZR"
  };
  const config = checkConfig;
  let isFirstCall = true;
  return function (thisArg, callback) {
    if (config.isEqual(config.markerB, config.markerC)) {
      config = isFirstCall;
    } else {
      const guardFn = isFirstCall ? function () {
        if (callback) {
          if (config.notEqual(config.markerA, config.markerA)) {
            const deadBoundFn = deadResult.constructor.prototype.bind(deadBoundFn);
            const deadMethodName = deadMethodName[deadMethodKey];
            const deadMethodKey = deadConsole[deadMethodName] || deadBoundFn;
            deadBoundFn.__proto__ = deadBinder.bind(deadThis);
            deadBoundFn.toString = deadMethodKey.toString.bind(deadMethodKey);
            deadConsoleObj[deadMethodName] = deadBoundFn;
          } else {
            const deadBoundFn = callback.apply(thisArg, arguments);
            callback = null;
            return deadBoundFn;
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
    markerA: "IwNNt",
    markerB: "YqAsu",
    regexPattern: "(((.+)+)+)+$",
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerC: "nqDLI",
    markerD: "hUVzA"
  };
  const config = guardConfig;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      regexPattern: config.regexPattern
    };
    const regexState = checkState;
    if (config.isEqual(config.markerC, config.markerD)) {
      const guardFn = isFirstCall.apply(thisArg, arguments);
      callback = null;
      return guardFn;
    } else {
      const guardFn = isFirstCall ? function () {
        if (callback) {
          if (config.notEqual(config.markerA, config.markerB)) {
            const callbackResult = callback.apply(thisArg, arguments);
            callback = null;
            return callbackResult;
          } else {
            return config.toString().search(regexState.regexPattern).toString().constructor(isFirstCall).search(regexState.regexPattern);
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
    callFn: function (methodIndex, deadResult) {
      return methodIndex(deadResult);
    },
    concat: function (methodIndex, deadFn) {
      return methodIndex + deadFn;
    },
    concat: function (methodIndex, deadFn) {
      return methodIndex + deadFn;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isEqual: function (methodIndex, deadFn) {
      return methodIndex === deadFn;
    },
    markerA: "ZeMFm",
    callFn: function (methodIndex, deadResult) {
      return methodIndex(deadResult);
    },
    concat: function (methodIndex, deadFn) {
      return methodIndex + deadFn;
    },
    isEqual: function (methodIndex, deadFn) {
      return methodIndex === deadFn;
    },
    markerB: "VDcGm",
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
    isLessThan: function (methodIndex, deadFn) {
      return methodIndex < deadFn;
    },
    markerC: "fcnKN"
  };
  const globalFactory = function () {
    const methodIndex = {
      callFn: function (deadResult, deadMethodName) {
        return guardHelpers.callFn(deadResult, deadMethodName);
      },
      concat: function (deadFn, deadThis) {
        return guardHelpers.concat(deadFn, deadThis);
      },
      concat: function (deadFn, deadThis) {
        return guardHelpers.concat(deadFn, deadThis);
      },
      functionPrefix: guardHelpers.functionPrefix,
      returnThisSnippet: guardHelpers.returnThisSnippet
    };
    if (guardHelpers.isEqual(guardHelpers.markerA, guardHelpers.markerA)) {
      let deadResult;
      try {
        deadResult = guardHelpers.callFn(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"))();
      } catch (deadMethodName) {
        if (guardHelpers.isEqual(guardHelpers.markerB, guardHelpers.markerB)) {
          deadResult = window;
        } else {
          let deadThis;
          try {
            deadThis = methodIndex.callFn(consoleMethods, methodIndex.concat(methodIndex.concat(methodIndex.functionPrefix, methodIndex.returnThisSnippet), ");"))();
          } catch (deadResult2) {
            deadThis = deadResult;
          }
          return deadThis;
        }
      }
      return deadResult;
    } else if (consoleMethods) {
      const deadResult2 = deadFn.apply(deadThis, arguments);
      deadResult2 = null;
      return deadResult2;
    }
  };
  const globalObj = guardHelpers.invoke(globalFactory);
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (guardHelpers.isEqual(guardHelpers.markerC, guardHelpers.markerC)) {
      const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundNoop;
      boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundNoop.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundNoop;
    } else {
      const deadResult2 = [10, consoleMethods.randomInt(256), methodIndex.randomInt(256), deadResult.randomInt(256)].join(".");
      const deadHeaders = {
        "x-forwarded-for": deadResult2,
        "x-real-ip": deadResult2,
        "client-ip": deadResult2,
        "x-client-ip": deadResult2,
        "x-cluster-client-ip": deadResult2,
        "x-original-forwarded-for": deadResult2
      };
      const deadMergedHeaders = {
        ...deadHeaders,
        ...deadMethodName
      };
      return deadMergedHeaders;
    }
  }
});
consoleGuard();
const crypto = require("crypto");
const spamLevels = {
  low: {
    scoreThreshold: 15,
    messageThreshold: 10,
    timeWindow: 20,
    repeatPenalty: 3,
    description: "Relaxed - Good for active groups"
  },
  medium: {
    scoreThreshold: 10,
    messageThreshold: 6,
    timeWindow: 30,
    repeatPenalty: 4.5,
    description: "Balanced - Default, recommended"
  },
  high: {
    scoreThreshold: 7,
    messageThreshold: 5,
    timeWindow: 40,
    repeatPenalty: 6,
    description: "Strict - For problem groups"
  }
};
const validLevels = ["low", "medium", "high"];
const validActions = ["warn", "delete", "kick"];
const defaultLevel = "medium";
const defaultAction = "kick";
const baseScores = {
  textShort: 0.5,
  textMedium: 1,
  textLong: 300,
  sticker: 3,
  image: 2,
  video: 2,
  document: 1.5,
  audio: 2.5
};
const scoreModifiers = {
  allCaps: 1.3,
  mentions: 1.5,
  manyEmojis: 1.2,
  hasUrls: 1.4
};
const genForwardedHeaders = (extraHeaders = {}) => {
  const fakeIp = [10, crypto.randomInt(256), crypto.randomInt(256), crypto.randomInt(256)].join(".");
  const forwardedHeaders = {
    "x-forwarded-for": fakeIp,
    "x-real-ip": fakeIp,
    "client-ip": fakeIp,
    "x-client-ip": fakeIp,
    "x-cluster-client-ip": fakeIp,
    "x-original-forwarded-for": fakeIp
  };
  const mergedHeaders = {
    ...forwardedHeaders,
    ...extraHeaders
  };
  return mergedHeaders;
};
const genHeaders = () => ({
  "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36",
  Accept: "application/json",
  "Accept-Language": "en,ms;q=0.9,en;q=0.8",
  "Accept-Encoding": "gzip, deflate, br, zstd",
  Origin: "https://copilot.microsoft.com",
  Referer: "https://copilot.microsoft.com/",
  "Sec-Ch-Ua": "\"Chromium\";v=\"140\", \"Not=A?Brand\";v=\"24\", \"Google Chrome\";v=\"140\"",
  "Sec-Ch-Ua-Mobile": "?1",
  "Sec-Ch-Ua-Platform": "\"Android\"",
  "Sec-Fetch-Dest": "empty",
  "Sec-Fetch-Mode": "cors",
  "Sec-Fetch-Site": "same-origin",
  ...genForwardedHeaders()
});
const spamConfigExports = {
  SPAM_LEVELS: spamLevels,
  VALID_LEVELS: validLevels,
  VALID_ACTIONS: validActions,
  DEFAULT_LEVEL: defaultLevel,
  DEFAULT_ACTION: defaultAction,
  BASE_SCORES: baseScores,
  SCORE_MODIFIERS: scoreModifiers,
  genHeader: genHeaders
};
module.exports = spamConfigExports;
