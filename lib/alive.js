const createOneShotGuard = function () {
  const guardTable = {
    invokeWithArg: function (fn, arg) {
      return fn(arg);
    },
    appendClosing: function (left, right) {
      return left + right;
    },
    joinCodeParts: function (left, right) {
      return left + right;
    },
    codePrefix: "return (function() ",
    codeSuffix: "{}.constructor(\"return this\")( )",
    callWithArg: function (fn, arg) {
      return fn(arg);
    },
    concatParts: function (left, right) {
      return left + right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    checkKeyA: "HJnzK",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkKeyB: "ufiuF",
    checkKeyC: "bishM",
    selfCheckMarker: "msesp"
  };
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const guardChecks = {
      invokeViaTable: function (fn, arg) {
        return guardTable.callWithArg(fn, arg);
      },
      concatViaTable: function (left, right) {
        return guardTable.concatParts(left, right);
      },
      codePrefix: guardTable.codePrefix,
      codeSuffix: guardTable.codeSuffix,
      isEqualViaTable: function (left, right) {
        return guardTable.isEqual(left, right);
      },
      checkKeyA: guardTable.checkKeyA,
      isNotEqualViaTable: function (left, right) {
        return guardTable.isNotEqual(left, right);
      },
      checkKeyB: guardTable.checkKeyB,
      checkKeyC: guardTable.checkKeyC
    };
    if (guardTable.isEqual(guardTable.selfCheckMarker, guardTable.selfCheckMarker)) {
      const oneShotFn = isFirstCall ? function () {
        if (guardChecks.isEqualViaTable(guardChecks.checkKeyA, guardChecks.checkKeyA)) {
          if (guardedFn) {
            if (guardChecks.isNotEqualViaTable(guardChecks.checkKeyB, guardChecks.checkKeyC)) {
              const guardedResult = guardedFn.apply(thisArg, arguments);
              guardedFn = null;
              return guardedResult;
            } else {
              let globalThisResult;
              try {
                globalThisResult = guardChecks.invokeViaTable(guardChecks, guardChecks.concatViaTable(guardChecks.concatViaTable(guardChecks.codePrefix, guardChecks.codeSuffix), ");"))();
              } catch (caughtError) {
                globalThisResult = deadGlobalThis;
              }
              return globalThisResult;
            }
          }
        } else {
          thisArg = guardedFn;
        }
      } : function () {};
      isFirstCall = false;
      return oneShotFn;
    } else {
      thisArg = guardTable.invokeWithArg(guardedFn, guardTable.appendClosing(guardTable.joinCodeParts(guardTable.codePrefix, guardTable.codeSuffix), ");"))();
    }
  };
}();
const runTamperCheck = createOneShotGuard(this, function () {
  const tamperPattern = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return runTamperCheck.toString().search(tamperPattern.antiDebugPattern).toString().constructor(runTamperCheck).search(tamperPattern.antiDebugPattern);
});
runTamperCheck();
const createConsoleGuard = function () {
  const guardTable = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkKeyA: "uJYzy"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const guardChecks = {
      isNotEqualViaTable: function (left, right) {
        return guardTableRef.isNotEqual(left, right);
      },
      checkKeyA: guardTableRef.checkKeyA
    };
    const oneShotFn = isFirstCall ? function () {
      if (guardedFn) {
        if (guardChecks.isNotEqualViaTable(guardChecks.checkKeyA, guardChecks.checkKeyA)) {
          const unusedGuardedFn = guardChecks ? function () {
            if (unusedGuardedFn) {
              const deadResult = deadTargetFn.apply(deadThisArg, arguments);
              deadGuardedFn = null;
              return deadResult;
            }
          } : function () {};
          deadFlag = false;
          return unusedGuardedFn;
        } else {
          const guardedResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return guardedResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runConsoleGuard = createConsoleGuard(this, function () {
  const consoleGuardTable = {
    antiDebugPattern: "(((.+)+)+)+$",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkKeyA: "VYmho",
    checkKeyB: "aTLKO",
    checkKeyC: "wZlDF",
    invokeWithArg: function (fn, arg) {
      return fn(arg);
    },
    appendClosing: function (left, right) {
      return left + right;
    },
    joinCodeParts: function (left, right) {
      return left + right;
    },
    codePrefix: "return (function() ",
    codeSuffix: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    checkKeyD: "iJOlA",
    invokeNoArg: function (fn) {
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
    }
  };
  const globalObjectFn = function () {
    if (consoleGuardTable.isNotEqual(consoleGuardTable.checkKeyA, consoleGuardTable.checkKeyA)) {
      const guardedResult = consoleObject.apply(consoleMethods, arguments);
      deadGuardedFn = null;
      return guardedResult;
    } else {
      let globalThisResult;
      try {
        if (consoleGuardTable.isNotEqual(consoleGuardTable.checkKeyB, consoleGuardTable.checkKeyC)) {
          globalThisResult = consoleGuardTable.invokeWithArg(Function, consoleGuardTable.appendClosing(consoleGuardTable.joinCodeParts(consoleGuardTable.codePrefix, consoleGuardTable.codeSuffix), ");"))();
        } else {
          const deadFn = globalThisResult ? function () {
            if (deadFn) {
              const deadResult = deadTargetFn.apply(deadThisArg, arguments);
              deadGuardedFn = null;
              return deadResult;
            }
          } : function () {};
          deadFlag = false;
          return deadFn;
        }
      } catch (caughtError) {
        if (consoleGuardTable.isEqual(consoleGuardTable.checkKeyD, consoleGuardTable.checkKeyD)) {
          globalThisResult = window;
        } else {
          return globalObject.toString().search(consoleGuardTable.antiDebugPattern).toString().constructor(consoleObject).search(consoleGuardTable.antiDebugPattern);
        }
      }
      return globalThisResult;
    }
  };
  const globalObject = consoleGuardTable.invokeNoArg(globalObjectFn);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [consoleGuardTable.logMethod, consoleGuardTable.warnMethod, consoleGuardTable.infoMethod, consoleGuardTable.errorMethod, consoleGuardTable.exceptionMethod, consoleGuardTable.tableMethod, consoleGuardTable.traceMethod];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    const boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethods[methodIndex];
    const originalMethod = consoleObject[methodName] || boundMethod;
    boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundMethod.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundMethod;
  }
});
runConsoleGuard();
const {
  readFileSync: readFileSync,
  existsSync: existsSync,
  mkdirSync: mkdirSync,
  readdirSync: readdirSync,
  writeFileSync: writeFileSync
} = require("fs-extra");
const path = require("path");
const {
  setAlive: setAlive,
  getAlive: getAlive
} = require("./db/alive");
const {
  secondsToHms: secondsToHms,
  download: download,
  getQuote: getQuote,
  isUrl: isUrl,
  lang: lang
} = require("./index");
const aliveMediaDir = path.join(__dirname, "../media/alive");
if (!existsSync(aliveMediaDir)) {
  mkdirSync(aliveMediaDir);
}
const getUptime = unusedInput => {
  const uptimeTable = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkKeyA: "Isjfj",
    checkKeyB: "qpIno",
    invokeWithArg: function (fn, arg) {
      return fn(arg);
    },
    divideValues: function (dividend, divisor) {
      return dividend / divisor;
    },
    moduloSeconds: function (dividend, divisor) {
      return dividend % divisor;
    },
    moduloRemainder: function (dividend, divisor) {
      return dividend % divisor;
    },
    concatParts: function (left, right) {
      return left + right;
    },
    isZeroValue: function (left, right) {
      return left == right;
    },
    appendUnitLabel: function (left, right) {
      return left + right;
    },
    appendMinutesLabel: function (left, right) {
      return left + right;
    },
    isZeroSeconds: function (left, right) {
      return left == right;
    }
  };
  if (unusedInput) {
    if (uptimeTable.isNotEqual(uptimeTable.checkKeyA, uptimeTable.checkKeyB)) {
      const uptimeSeconds = uptimeTable.invokeWithArg(Number, process.uptime());
      const hours = Math.floor(uptimeTable.divideValues(uptimeSeconds, 3600));
      const minutes = Math.floor(uptimeTable.divideValues(uptimeTable.moduloSeconds(uptimeSeconds, 3600), 60));
      const seconds = Math.floor(uptimeTable.moduloSeconds(uptimeTable.moduloRemainder(uptimeSeconds, 3600), 60));
      return uptimeTable.concatParts(uptimeTable.concatParts(uptimeTable.isZeroValue(0, hours) ? "" : uptimeTable.appendUnitLabel(hours, "h "), uptimeTable.isZeroValue(0, minutes) ? "" : uptimeTable.appendMinutesLabel(minutes, "m ")), uptimeTable.isZeroSeconds(0, seconds) ? "" : uptimeTable.appendUnitLabel(seconds, "s"));
    } else if (deadBranchValue) {
      const deadResult = deadFn.apply(deadFnResult, arguments);
      deadError = null;
      return deadResult;
    }
  }
  return uptimeTable.invokeWithArg(secondsToHms, process.uptime());
};
exports.getUptime = getUptime;
const uptimeQuoteReplace = async (messageTemplate, urlToStrip) => {
  const replaceTable = {
    uptimePlaceholder: "#uptime",
    callUptimeFn: function (fn) {
      return fn();
    },
    callQuoteFn: function (fn) {
      return fn();
    },
    quotePlaceholder: "#quote",
    fallbackOrEmpty: function (value, fallback) {
      return value || fallback;
    }
  };
  if (urlToStrip) {
    messageTemplate = messageTemplate.replace(urlToStrip, "");
  }
  messageTemplate = messageTemplate.replace(replaceTable.uptimePlaceholder, replaceTable.callUptimeFn(getUptime)).trim();
  if (/#quote/.test(messageTemplate)) {
    const randomQuote = await replaceTable.callQuoteFn(getQuote);
    messageTemplate = messageTemplate.replace(replaceTable.quotePlaceholder, replaceTable.fallbackOrEmpty(randomQuote, ""));
  }
  return messageTemplate;
};
exports.uptimeQuoteReplace = uptimeQuoteReplace;
exports.aliveMessage = async (input, chatContext) => {
  const helperTable = {
    callWithArg: function (fn, arg) {
      return fn(arg);
    },
    divideValues: function (dividend, divisor) {
      return dividend / divisor;
    },
    moduloRemainder: function (dividend, divisor) {
      return dividend % divisor;
    },
    moduloForMinutes: function (dividend, divisor) {
      return dividend % divisor;
    },
    moduloForSeconds: function (dividend, divisor) {
      return dividend % divisor;
    },
    joinUptimeParts: function (left, right) {
      return left + right;
    },
    joinTimeParts: function (left, right) {
      return left + right;
    },
    isZeroValue: function (left, right) {
      return left == right;
    },
    appendUnitLabel: function (left, right) {
      return left + right;
    },
    isZeroSeconds: function (left, right) {
      return left == right;
    },
    textType: "text",
    isCommandGet: function (left, right) {
      return left == right;
    },
    getCommand: "get",
    callHelper: function (fn, arg) {
      return fn(arg);
    },
    nullString: "null",
    callValidator: function (fn, arg) {
      return fn(arg);
    },
    httpPrefix: "http",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkKeyA: "Nmbaj",
    checkKeyB: "SGjVc",
    callWithThreeArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    callWriteWithThreeArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    callWithSixArgs: function (fn, firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return fn(firstArg, secondArg, thirdArg, fourthArg, fifthArg);
    },
    callReplaceWithThreeArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    isNotEqualLoose: function (left, right) {
      return left != right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    checkKeyC: "dtnNa",
    checkKeyD: "tPeqS",
    callDownloadWithThreeArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    gifMarker: "&gif"
  };
  let messageType = helperTable.textType;
  if (input && (chatContext.sudo || chatContext.fromMe)) {
    if (helperTable.isCommandGet(helperTable.getCommand, input)) {
      const storedAliveRecord = await helperTable.callHelper(getAlive, chatContext.id);
      const getAliveResponse = {
        msg: storedAliveRecord?.message,
        options: {},
        type: messageType
      };
      return getAliveResponse;
    }
    let mediaExt = helperTable.nullString;
    let urlCheckResult = helperTable.callValidator(isUrl, input);
    if (urlCheckResult && urlCheckResult.startsWith(helperTable.httpPrefix)) {
      if (helperTable.isNotEqual(helperTable.checkKeyA, helperTable.checkKeyB)) {
        const downloadResult = await helperTable.callWithThreeArgs(download, urlCheckResult, chatContext.id);
        if (downloadResult?.ext) {
          helperTable.callWriteWithThreeArgs(writeFileSync, path.join(aliveMediaDir, chatContext.id + "." + downloadResult.ext), downloadResult.buffer);
          mediaExt = downloadResult.ext;
          messageType = downloadResult.type;
        } else {
          urlCheckResult = helperTable.nullString;
        }
      } else {
        const deadResult = input.apply(chatContext, arguments);
        helperTable = null;
        return deadResult;
      }
    }
    await helperTable.callWithSixArgs(setAlive, urlCheckResult, input, messageType, mediaExt, chatContext.id);
  }
  const messageOptions = {};
  let messageText = "";
  const storedAlive = await helperTable.callWithArg(getAlive, chatContext.id);
  if (!storedAlive) {
    return {
      msg: await helperTable.callHelper(uptimeQuoteReplace, lang.plugins.alive.default),
      options: messageOptions,
      type: messageType
    };
  }
  storedAlive.message = await helperTable.callReplaceWithThreeArgs(uptimeQuoteReplace, storedAlive.message, storedAlive.url);
  if (helperTable.isNotEqualLoose(helperTable.textType, storedAlive.type)) {
    if (helperTable.isEqual(helperTable.checkKeyC, helperTable.checkKeyC)) {
      const savedFileName = helperTable.callWithArg(readdirSync, aliveMediaDir).find(fileName => fileName.startsWith(chatContext.id));
      if (!savedFileName) {
        if (helperTable.isNotEqual(helperTable.checkKeyD, helperTable.checkKeyD)) {
          const deadUptimeValue = helperTable.callWithArg(helperTable, messageType.uptime());
          const deadHours = messageOptions.floor(helperTable.divideValues(deadUptimeValue, 3600));
          const deadMinutes = messageText.floor(helperTable.divideValues(helperTable.moduloRemainder(deadUptimeValue, 3600), 60));
          const deadSeconds = storedAlive.floor(helperTable.moduloForMinutes(helperTable.moduloForSeconds(deadUptimeValue, 3600), 60));
          return helperTable.joinUptimeParts(helperTable.joinTimeParts(helperTable.isZeroValue(0, deadHours) ? "" : helperTable.appendUnitLabel(deadHours, "h "), helperTable.isZeroValue(0, deadMinutes) ? "" : helperTable.joinTimeParts(deadMinutes, "m ")), helperTable.isZeroSeconds(0, deadSeconds) ? "" : helperTable.appendUnitLabel(deadSeconds, "s"));
        } else {
          const downloadResult = await helperTable.callDownloadWithThreeArgs(download, storedAlive.url, chatContext.id);
          if (downloadResult.error) {
            messageText = storedAlive.message;
            messageType = helperTable.textType;
            return {
              msg: messageText,
              options: messageOptions,
              type: messageType
            };
          }
          helperTable.callWithThreeArgs(writeFileSync, path.join(aliveMediaDir, chatContext.id + "." + downloadResult.ext), downloadResult.buffer);
        }
      }
      messageText = helperTable.callHelper(readFileSync, path.join(aliveMediaDir, savedFileName));
      messageOptions.caption = storedAlive.message;
      const isGif = messageOptions.caption.includes(helperTable.gifMarker);
      if (isGif) {
        messageOptions.caption = messageOptions.caption.replace(helperTable.gifMarker, "");
        messageOptions.gifPlayback = isGif;
      }
      messageType = storedAlive.type;
    } else {
      const deadBoundFn = messageText.constructor.prototype.bind(storedAlive);
      const deadMethodKey = aliveResponse[deadFlag];
      const deadFallbackFn = deadValue[deadMethodKey] || deadBoundFn;
      deadBoundFn.__proto__ = deadFn.bind(deadArg);
      deadBoundFn.toString = deadFallbackFn.toString.bind(deadFallbackFn);
      deadTarget[deadMethodKey] = deadBoundFn;
    }
  } else {
    messageText = storedAlive.message;
  }
  const aliveResponse = {
    msg: messageText,
    options: messageOptions,
    type: messageType
  };
  return aliveResponse;
};
