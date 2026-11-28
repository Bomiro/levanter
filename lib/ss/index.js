const tamperGuardFactory = function () {
  const tamperHelpers = {
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    guardTokenA: "LjHzG",
    isNotEqualCheck: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    guardTokenB: "BhXoU",
    guardTokenC: "Fiomg"
  };
  const helperTable = tamperHelpers;
  let isFirstCall = true;
  return function (context, installCallback) {
    const guardHelpers = {
      checkNotEqual: function (leftValue, rightValue) {
        return helperTable.isNotEqual(leftValue, rightValue);
      },
      guardTokenA: helperTable.guardTokenA
    };
    if (helperTable.isNotEqualCheck(helperTable.guardTokenB, helperTable.guardTokenC)) {
      const guardedInstaller = isFirstCall ? function () {
        if (installCallback) {
          if (guardHelpers.checkNotEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenA)) {
            const installResult = isFirstCall.apply(context, arguments);
            installCallback = null;
            return installResult;
          } else {
            const installResult = installCallback.apply(context, arguments);
            installCallback = null;
            return installResult;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardedInstaller;
    } else {
      const boundGuardFn = guardTarget.constructor.prototype.bind(boundGuardFn);
      const guardKey = guardKey[originalMethod];
      const originalMethod = methodSource[guardKey] || boundGuardFn;
      boundGuardFn.__proto__ = binderFn.bind(bindContext);
      boundGuardFn.toString = originalMethod.toString.bind(originalMethod);
      guardRegistry[guardKey] = boundGuardFn;
    }
  };
}();
const tamperGuardRunner = tamperGuardFactory(this, function () {
  const tamperHelpers = {
    callFunction: function (value, callback) {
      return value(callback);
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
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenX: "JVrUk",
    guardTokenY: "cGTuF"
  };
  const getGlobalObject = function () {
    let globalRef;
    try {
      globalRef = tamperHelpers.callFunction(Function, tamperHelpers.concatStrings(tamperHelpers.concatStrings(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"))();
    } catch (globalError) {
      globalRef = window;
    }
    return globalRef;
  };
  const globalObject = tamperHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [tamperHelpers.logMethod, tamperHelpers.warnMethod, tamperHelpers.infoMethod, tamperHelpers.errorMethod, tamperHelpers.exceptionMethod, tamperHelpers.tableMethod, tamperHelpers.traceMethod];
  for (let methodIndex = 0; tamperHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperHelpers.isEqual(tamperHelpers.guardTokenX, tamperHelpers.guardTokenY)) {
      if (consoleMethodNames) {
        const guardResult = guardTarget.apply(guardContext, arguments);
        guardFlag = null;
        return guardResult;
      }
    } else {
      const boundConsoleMethod = tamperGuardFactory.constructor.prototype.bind(tamperGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundConsoleMethod;
      boundConsoleMethod.__proto__ = tamperGuardFactory.bind(tamperGuardFactory);
      boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundConsoleMethod;
    }
  }
});
tamperGuardRunner();
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue == gateHash;
if (gatePassed) {
  const {
    instagram
  } = require("./insta");
  const {
    facebook
  } = require("./facebook");
  const {
    story
  } = require("./story");
  const {
    tiktok
  } = require("./tiktok");
  const {
    twitter
  } = require("./twitter");
  const {
    y2mate
  } = require("./y2mate");
  const {
    pinterest,
    pinterestSearch
  } = require("./pinterest");
  const {
    webpToMp4
  } = require("./webp");
  const {
    mediafire
  } = require("./mediafire");
  const {
    apkMirror
  } = require("./apkmirror");
  const {
    reddit
  } = require("./reddit");
  exports.instagram = instagram;
  exports.facebook = facebook;
  exports.story = story;
  exports.tiktok = tiktok;
  exports.twitter = twitter;
  exports.y2mate = y2mate;
  exports.pinterest = pinterest;
  exports.pinterestSearch = pinterestSearch;
  exports.webpToMp4 = webpToMp4;
  exports.mediafire = mediafire;
  exports.apkMirror = apkMirror;
  exports.reddit = reddit;
}
