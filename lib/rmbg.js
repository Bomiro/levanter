const createOneTimeWrapper = function () {
  const stringTable = {
    strictEqual: function (a, b) {
      return a === b;
    },
    guardMarker: "wdzJb"
  };
  const table = stringTable;
  let isFirstRun = true;
  return function (context, callback) {
    if (table.strictEqual(table.guardMarker, table.guardMarker)) {
      const oneTimeWrapper = isFirstRun ? function () {
        if (callback) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstRun = false;
      return oneTimeWrapper;
    } else if (context) {
      const deadResult = deadResult.apply(deadContext, arguments);
      deadCallback = null;
      return deadResult;
    }
  };
}();
const devtoolsDetector = createOneTimeWrapper(this, function () {
  const patternTable = {
    devtoolsPattern: "(((.+)+)+)+$"
  };
  return devtoolsDetector.toString().search(patternTable.devtoolsPattern).toString().constructor(devtoolsDetector).search(patternTable.devtoolsPattern);
});
devtoolsDetector();
const createConsoleGuard = function () {
  const stringTable = {
    devtoolsPattern: "(((.+)+)+)+$",
    notEqual: function (a, b) {
      return a !== b;
    },
    obfuscatorMarkerA: "OgdlH",
    strictEqual: function (a, b) {
      return a === b;
    },
    obfuscatorMarkerB: "ZmyGe"
  };
  const table = stringTable;
  let isFirstRun = true;
  return function (context, callback) {
    const guardChecks = {
      devtoolsPattern: table.devtoolsPattern,
      notEqual: function (a, b) {
        return table.notEqual(a, b);
      },
      obfuscatorMarkerA: table.obfuscatorMarkerA,
      strictEqual: function (a, b) {
        return table.strictEqual(a, b);
      },
      obfuscatorMarkerB: table.obfuscatorMarkerB
    };
    const oneTimeWrapper = isFirstRun ? function () {
      if (guardChecks.notEqual(guardChecks.obfuscatorMarkerA, guardChecks.obfuscatorMarkerA)) {
        return stringTable.message;
      } else if (callback) {
        if (guardChecks.strictEqual(guardChecks.obfuscatorMarkerB, guardChecks.obfuscatorMarkerB)) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        } else {
          return table.toString().search(guardChecks.devtoolsPattern).toString().constructor(isFirstRun).search(guardChecks.devtoolsPattern);
        }
      }
    } : function () {};
    isFirstRun = false;
    return oneTimeWrapper;
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardHelpers = {
    isEqual: function (a, b) {
      return a === b;
    },
    guardMarker: "JdwpE",
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    concatStrings: function (a, b) {
      return a + b;
    },
    concatCode: function (a, b) {
      return a + b;
    },
    codePrefix: "return (function() ",
    codeSuffix: "{}.constructor(\"return this\")( )",
    invoke: function (fn) {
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
  let globalObject;
  try {
    if (guardHelpers.isEqual(guardHelpers.guardMarker, guardHelpers.guardMarker)) {
      const globalGetter = guardHelpers.callFunction(Function, guardHelpers.concatStrings(guardHelpers.concatCode(guardHelpers.codePrefix, guardHelpers.codeSuffix), ";"));
      globalObject = guardHelpers.invoke(globalGetter);
    } else {
      const deadBoundFn = deadProtoFallback.constructor.prototype.bind(deadThisArg);
      const deadMethodKey = deadConsoleRef[deadPropKey];
      const deadProtoFallback = deadSource[deadMethodKey] || deadBoundFn;
      deadBoundFn.__proto__ = deadBinder.bind(deadBindTarget);
      deadBoundFn.toString = deadProtoFallback.toString.bind(deadProtoFallback);
      deadConsoleTarget[deadMethodKey] = deadBoundFn;
    }
  } catch (caughtError) {
    globalObject = window;
  }
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundGuard = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundGuard;
    boundGuard.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundGuard.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundGuard;
  }
});
consoleGuard();
const FormData = require("form-data");
const axios = require("axios");
const fsExtra = require("fs-extra");
const path = require("path");
exports.removeBg = async (imagePath, apiKey) => {
  const apiStrings = {
    sizeField: "size",
    autoSize: "auto",
    imageFileField: "image_file",
    postMethod: "post",
    apiUrl: "https://api.remove.bg/v1.0/removebg",
    arrayBufferType: "arraybuffer",
    isEqual: function (a, b) {
      return a === b;
    },
    markerA: "IOlGt",
    markerB: "twHqH",
    callFunction: function (fn, arg) {
      return fn(arg);
    }
  };
  const formData = new FormData();
  formData.append(apiStrings.sizeField, apiStrings.autoSize);
  formData.append(apiStrings.imageFileField, fsExtra.createReadStream(imagePath), path.basename(imagePath));
  let requestConfig = {
    method: apiStrings.postMethod,
    url: apiStrings.apiUrl,
    headers: {
      "X-Api-Key": apiKey,
      ...formData.getHeaders()
    },
    data: formData,
    responseType: apiStrings.arrayBufferType
  };
  try {
    if (apiStrings.isEqual(apiStrings.markerA, apiStrings.markerB)) {
      if (requestConfig) {
        const deadResult = imagePath.apply(deadResult, arguments);
        deadCallback = null;
        return deadResult;
      }
    } else {
      const {
        data: responseData
      } = await apiStrings.callFunction(axios, requestConfig);
      return responseData;
    }
  } catch (error) {
    return error.message;
  }
};
