const createAntiDebugGuard = function () {
  const guardStrings = {
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenA: "ykWBL",
    guardTokenB: "qjcvJ",
    guardTokenC: "jvfby",
    guardTokenD: "OIIXS",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenE: "AAPVv"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    if (guardStringsAlias.isEqual(guardStringsAlias.guardTokenE, guardStringsAlias.guardTokenE)) {
      const guardWrapper = isFirstCall ? function () {
        if (guardStringsAlias.isNotEqual(guardStringsAlias.guardTokenA, guardStringsAlias.guardTokenB)) {
          if (callback) {
            if (guardStringsAlias.isNotEqual(guardStringsAlias.guardTokenC, guardStringsAlias.guardTokenD)) {
              const callbackResult = callback.apply(context, arguments);
              callback = null;
              return callbackResult;
            } else {
              const callbackResultAlt = isFirstCall.apply(context, arguments);
              callback = null;
              return callbackResultAlt;
            }
          }
        } else if (context) {
          const deadResult = deadFn.apply(callbackResultAlt, arguments);
          deadResult = null;
          return deadResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardWrapper;
    } else if (context) {
      const deadFn = deadFn.apply(deadContext, arguments);
      deadResult = null;
      return deadFn;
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
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenA: "AVnMv",
    guardTokenB: "mLnlp",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenC: "sRyVU"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    if (guardStringsAlias.isEqual(guardStringsAlias.guardTokenC, guardStringsAlias.guardTokenC)) {
      const guardWrapper = isFirstCall ? function () {
        if (callback) {
          if (guardStringsAlias.isNotEqual(guardStringsAlias.guardTokenA, guardStringsAlias.guardTokenB)) {
            const callbackResult = callback.apply(context, arguments);
            callback = null;
            return callbackResult;
          } else {
            const callbackResultAlt = isFirstCall.apply(context, arguments);
            callback = null;
            return callbackResultAlt;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardWrapper;
    } else {
      const deadWrapper = guardWrapper ? function () {
        if (deadWrapper) {
          const deadResult = deadFn.apply(deadContext, arguments);
          deadCallback = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return deadWrapper;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardStrings = {
    antiDebugPattern: "(((.+)+)+)+$",
    isStrictEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "UveyU",
    guardTokenB: "GXqno",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenC: "QNWff",
    guardTokenD: "gUEsS",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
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
    if (guardStrings.isStrictEqual(guardStrings.guardTokenA, guardStrings.guardTokenB)) {
      return globalObject.toString().search(guardStrings.antiDebugPattern).toString().constructor(consoleObject).search(guardStrings.antiDebugPattern);
    } else {
      let globalFromFunction;
      try {
        if (guardStrings.isEqual(guardStrings.guardTokenC, guardStrings.guardTokenD)) {
          const deadWrapper = globalFromFunction ? function () {
            if (deadWrapper) {
              const deadResult = deadFn.apply(deadContext, arguments);
              deadCallback = null;
              return deadResult;
            }
          } : function () {};
          deadFlag = false;
          return deadWrapper;
        } else {
          globalFromFunction = guardStrings.callFn(Function, guardStrings.concat(guardStrings.concat(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"))();
        }
      } catch (deadWrapper) {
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
const FormData = require("form-data");
const cheerio = require("cheerio");
const fsExtra = require("fs-extra");
const checkerGateValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("../test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerGateValue;
if (isCheckerValid) {
  exports.webpToMp4 = async webpFilePath => {
    const helperStrings = {
      newImageUrlField: "new-image-url",
      newImageField: "new-image",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      postMethod: "post",
      ezgifUploadUrl: "https://ezgif.com/webp-to-mp4",
      fileInputSelector: "input[name=\"file\"]",
      valueAttribute: "value",
      callFnAlt: function (fn, arg) {
        return fn(arg);
      },
      tokenInputSelector: "input[name=\"token\"]",
      fileField: "file",
      tokenField: "token",
      convertField: "convert",
      callFnAlt2: function (fn, arg) {
        return fn(arg);
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      ezgifConvertUrlPrefix: "https://ezgif.com/webp-to-mp4/",
      concatAlt: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      httpsPrefix: "https:",
      callFnAlt3: function (fn, arg) {
        return fn(arg);
      },
      videoSourceSelector: "div#output > p.outfile > video > source",
      srcAttribute: "src"
    };
    const uploadForm = new FormData();
    uploadForm.append(helperStrings.newImageUrlField, "");
    uploadForm.append(helperStrings.newImageField, fsExtra.createReadStream(webpFilePath));
    let {
      data: uploadResponseData
    } = await helperStrings.callFn(axios, {
      method: helperStrings.postMethod,
      url: helperStrings.ezgifUploadUrl,
      data: uploadForm,
      headers: {
        ...uploadForm.getHeaders()
      }
    });
    const convertForm = new FormData();
    let selectHtml = cheerio.load(uploadResponseData);
    const uploadedFileName = helperStrings.callFn(selectHtml, helperStrings.fileInputSelector).attr(helperStrings.valueAttribute);
    const uploadToken = helperStrings.callFnAlt(selectHtml, helperStrings.tokenInputSelector).attr(helperStrings.valueAttribute);
    const convertPayload = {
      file: uploadedFileName,
      token: uploadToken,
      convert: helperStrings.callFnAlt(selectHtml, helperStrings.fileInputSelector).attr(helperStrings.valueAttribute)
    };
    convertForm.append(helperStrings.fileField, convertPayload.file);
    if (uploadToken) {
      convertForm.append(helperStrings.tokenField, convertPayload.token);
    }
    convertForm.append(helperStrings.convertField, convertPayload.convert);
    let convertResponse = await helperStrings.callFnAlt2(axios, {
      method: helperStrings.postMethod,
      url: helperStrings.concat(helperStrings.ezgifConvertUrlPrefix, convertPayload.file),
      data: convertForm,
      headers: {
        ...convertForm.getHeaders()
      }
    });
    selectHtml = cheerio.load(convertResponse.data);
    return helperStrings.concatAlt(helperStrings.httpsPrefix, helperStrings.callFnAlt3(selectHtml, helperStrings.videoSourceSelector).attr(helperStrings.srcAttribute));
  };
}
