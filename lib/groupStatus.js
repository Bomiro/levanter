const tamperGuardFactory = function () {
  const decoderTable = {
    notEqual: function (firstValue, secondValue) {
      return firstValue !== secondValue;
    },
    decoyStringA: "RTPSs",
    isEqual: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    decoyStringB: "rMgDT"
  };
  const decoderTableRef = decoderTable;
  let isFirstCall = true;
  return function (context, callback) {
    const guardedFunction = isFirstCall ? function () {
      if (decoderTableRef.notEqual(decoderTableRef.decoyStringA, decoderTableRef.decoyStringA)) {
        if (context) {
          const appliedResult = appliedResult.apply(applyThisArg, arguments);
          fallbackFunction = null;
          return appliedResult;
        }
      } else if (callback) {
        if (decoderTableRef.isEqual(decoderTableRef.decoyStringB, decoderTableRef.decoyStringB)) {
          const appliedResult = callback.apply(context, arguments);
          callback = null;
          return appliedResult;
        } else {
          const fallbackFunction = guardedFunction ? function () {
            if (fallbackFunction) {
              const callResult = targetFunction.apply(thisArg, arguments);
              cachedResult = null;
              return callResult;
            }
          } : function () {};
          guardState = false;
          return fallbackFunction;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedFunction;
  };
}();
const tamperGuard = tamperGuardFactory(this, function () {
  const patternTable = {
    tamperCheckPattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(patternTable.tamperCheckPattern).toString().constructor(tamperGuard).search(patternTable.tamperCheckPattern);
});
tamperGuard();
const consoleGuardFactory = function () {
  const decoderTable = {
    tamperCheckPattern: "(((.+)+)+)+$",
    isEqual: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    decoyStringA: "QKFRK",
    decoyStringB: "zMpIO",
    decoyStringC: "VjtAQ",
    decoyStringD: "TkXOk",
    notEqual: function (firstValue, secondValue) {
      return firstValue !== secondValue;
    },
    decoyStringE: "BkraP"
  };
  const decoderTableRef = decoderTable;
  let isFirstCall = true;
  return function (context, callback) {
    if (decoderTableRef.notEqual(decoderTableRef.decoyStringE, decoderTableRef.decoyStringE)) {
      const guardedFunction = existingGuard ? function () {
        if (guardedFunction) {
          const callResult = targetFunction.apply(thisArg, arguments);
          cachedResult = null;
          return callResult;
        }
      } : function () {};
      guardState = false;
      return guardedFunction;
    } else {
      const guardedFunction = isFirstCall ? function () {
        const patternHolder = {
          pattern: decoderTableRef.tamperCheckPattern
        };
        const patternHolderRef = patternHolder;
        if (decoderTableRef.isEqual(decoderTableRef.decoyStringA, decoderTableRef.decoyStringB)) {
          const guardState = patternHolder.constructor.prototype.bind(patternHolderRef);
          const resolvedValue = targetObject[guardState];
          const fallbackValue = resolvedValue[resolvedValue] || guardState;
          guardState.__proto__ = fallbackValue.bind(bindContext);
          guardState.toString = fallbackValue.toString.bind(fallbackValue);
          functionRegistry[resolvedValue] = guardState;
        } else if (callback) {
          if (decoderTableRef.isEqual(decoderTableRef.decoyStringC, decoderTableRef.decoyStringD)) {
            return decoderTableRef.toString().search(patternHolderRef.pattern).toString().constructor(isFirstCall).search(patternHolderRef.pattern);
          } else {
            const resolvedValue = callback.apply(context, arguments);
            callback = null;
            return resolvedValue;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardedFunction;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const stringTable = {
    notEqual: function (firstValue, secondValue) {
      return firstValue !== secondValue;
    },
    decoyStringA: "vkPUH",
    decoyStringB: "JLvWJ",
    decoyStringC: "jPdgb",
    callWithOneArg: function (firstValue, secondValue) {
      return firstValue(secondValue);
    },
    concat: function (firstValue, secondValue) {
      return firstValue + secondValue;
    },
    concat: function (firstValue, secondValue) {
      return firstValue + secondValue;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    strictEqual: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    decoyStringD: "rEFXi",
    invokeFunction: function (firstValue) {
      return firstValue();
    },
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    lessThan: function (firstValue, secondValue) {
      return firstValue < secondValue;
    }
  };
  const getGlobalObject = function () {
    if (stringTable.notEqual(stringTable.decoyStringA, stringTable.decoyStringB)) {
      let globalObjectRef;
      try {
        if (stringTable.notEqual(stringTable.decoyStringC, stringTable.decoyStringC)) {
          const appliedResult = consoleObject.apply(consoleMethodNames, arguments);
          globalObjectRef = null;
          return appliedResult;
        } else {
          globalObjectRef = stringTable.callWithOneArg(Function, stringTable.concat(stringTable.concat(stringTable.globalGetterPrefix, stringTable.globalGetterSuffix), ");"))();
        }
      } catch (caughtError) {
        if (stringTable.strictEqual(stringTable.decoyStringD, stringTable.decoyStringD)) {
          globalObjectRef = window;
        } else {
          globalObject = consoleObject;
        }
      }
      return globalObjectRef;
    } else {
      const appliedResult = consoleObject.apply(consoleMethodNames, arguments);
      globalObjectRef = null;
      return appliedResult;
    }
  };
  const globalObject = stringTable.invokeFunction(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [stringTable.log, stringTable.warn, stringTable.info, stringTable.error, stringTable.exception, stringTable.table, stringTable.trace];
  for (let methodIndex = 0; stringTable.lessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundFunction = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundFunction;
    boundFunction.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
    boundFunction.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundFunction;
  }
});
consoleGuard();
const excludedMessageTypes = new Set(["protocolMessage", "reactionMessage", "encReactionMessage", "commentMessage", "encCommentMessage", "pollUpdateMessage", "encEventResponseMessage", "pinInChatMessage", "keepInChatMessage", "senderKeyDistributionMessage", "messageContextInfo", "secretEncryptedMessage", "rootSecretDistributeMessage", "groupStatusMentionMessage"]);
const isGroupStatusPost = (messageKey, messageType) => messageType === "groupStatusMessageV2" || messageType === "groupStatusMessage" || messageKey?.isGroupStatus === true && !!messageType && !excludedMessageTypes.has(messageType);
const groupStatusUtils = {
  isGroupStatusPost: isGroupStatusPost
};
module.exports = groupStatusUtils;
