const antiTamperGuardFactory = function () {
  const guardStrings = {
    nestedQuantifierPattern: "(((.+)+)+)+$",
    functionSignaturePattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    callWithArg: function (targetContext, guardCallback) {
      return targetContext(guardCallback);
    },
    initEvent: "init",
    concatStrings: function (targetContext, guardCallback) {
      return targetContext + guardCallback;
    },
    chainEvent: "chain",
    appendStrings: function (targetContext, guardCallback) {
      return targetContext + guardCallback;
    },
    inputEvent: "input",
    invokeFn: function (targetContext) {
      return targetContext();
    },
    isStrictEqual: function (targetContext, guardCallback) {
      return targetContext === guardCallback;
    },
    guardTokenA: "sMfMT",
    isNotEqual: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenB: "AEblt",
    guardTokenC: "kmGMX",
    isNotEqualCheck: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenD: "HYzzL",
    guardTokenE: "AaDaa"
  };
  let isGuardArmed = true;
  return function (targetContext, guardCallback) {
    const guardHelpers = {
      functionPattern: guardStrings.functionSignaturePattern,
      incrementPattern: guardStrings.incrementPattern,
      applyHelper: function (guardedFunction, callbackResult) {
        return guardStrings.callWithArg(guardedFunction, callbackResult);
      },
      initEvent: guardStrings.initEvent,
      concatStrings: function (guardedFunction, callbackResult) {
        return guardStrings.concatStrings(guardedFunction, callbackResult);
      },
      chainEvent: guardStrings.chainEvent,
      appendStrings: function (guardedFunction, callbackResult) {
        return guardStrings.appendStrings(guardedFunction, callbackResult);
      },
      inputEvent: guardStrings.inputEvent,
      callHelper: function (guardedFunction, callbackResult) {
        return guardStrings.callWithArg(guardedFunction, callbackResult);
      },
      invokeHelper: function (guardedFunction) {
        return guardStrings.invokeFn(guardedFunction);
      },
      isStrictEqual: function (guardedFunction, callbackResult) {
        return guardStrings.isStrictEqual(guardedFunction, callbackResult);
      },
      guardTokenA: guardStrings.guardTokenA,
      isNotEqual: function (guardedFunction, callbackResult) {
        return guardStrings.isNotEqual(guardedFunction, callbackResult);
      },
      guardTokenB: guardStrings.guardTokenB,
      guardTokenC: guardStrings.guardTokenC
    };
    if (guardStrings.isNotEqualCheck(guardStrings.guardTokenD, guardStrings.guardTokenE)) {
      const guardedFunction = isGuardArmed ? function () {
        if (guardHelpers.isStrictEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenA)) {
          if (guardCallback) {
            if (guardHelpers.isNotEqual(guardHelpers.guardTokenB, guardHelpers.guardTokenC)) {
              const callbackResult = guardCallback.apply(targetContext, arguments);
              guardCallback = null;
              return callbackResult;
            } else if (guardHelpers) {
              const unboundFn = unboundFn.apply(unboundContext, arguments);
              unboundState = null;
              return unboundFn;
            }
          }
        } else {
          const patternRegex = new guardHelpers(guardHelpers.functionPattern);
          const incrementRegex = new guardedFunction(guardHelpers.incrementPattern, "i");
          const eventName = guardHelpers.applyHelper(callbackResult, guardHelpers.initEvent);
          if (!patternRegex.test(guardHelpers.concatStrings(eventName, guardHelpers.chainEvent)) || !incrementRegex.test(guardHelpers.appendStrings(eventName, guardHelpers.inputEvent))) {
            guardHelpers.callHelper(eventName, "0");
          } else {
            guardHelpers.invokeHelper(unboundFn);
          }
        }
      } : function () {};
      isGuardArmed = false;
      return guardedFunction;
    } else {
      return targetContext.toString().search(guardStrings.nestedQuantifierPattern).toString().constructor(guardCallback).search(guardStrings.nestedQuantifierPattern);
    }
  };
}();
const antiTamperCheck = antiTamperGuardFactory(this, function () {
  const patternHolder = {
    nestedQuantifierPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(patternHolder.nestedQuantifierPattern).toString().constructor(antiTamperCheck).search(patternHolder.nestedQuantifierPattern);
});
antiTamperCheck();
const debuggerGuardFactory = function () {
  const guardStrings = {
    callWithArg: function (targetContext, guardCallback) {
      return targetContext(guardCallback);
    },
    invokeFn: function (targetContext) {
      return targetContext();
    },
    isNotEqual: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenF: "HbwzG",
    guardTokenG: "NzxfH",
    guardTokenH: "XctmS",
    guardTokenI: "USQEO",
    isNotEqualCheck: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenJ: "fSDRR",
    guardTokenK: "jltWY"
  };
  let isGuardArmed = true;
  return function (targetContext, guardCallback) {
    const guardHelpers = {
      callWithArg: function (guardedFunction, helperHolder) {
        return guardStrings.callWithArg(guardedFunction, helperHolder);
      },
      invokeFn: function (guardedFunction) {
        return guardStrings.invokeFn(guardedFunction);
      },
      isNotEqual: function (guardedFunction, helperHolder) {
        return guardStrings.isNotEqual(guardedFunction, helperHolder);
      },
      guardTokenF: guardStrings.guardTokenF,
      guardTokenG: guardStrings.guardTokenG,
      guardTokenH: guardStrings.guardTokenH,
      guardTokenI: guardStrings.guardTokenI
    };
    if (guardStrings.isNotEqualCheck(guardStrings.guardTokenJ, guardStrings.guardTokenK)) {
      const guardedFunction = isGuardArmed ? function () {
        const helperHolder = {
          invokeHelper: function (guardArg) {
            return guardHelpers.invokeFn(guardArg);
          }
        };
        if (guardHelpers.isNotEqual(guardHelpers.guardTokenF, guardHelpers.guardTokenG)) {
          if (guardCallback) {
            if (guardHelpers.isNotEqual(guardHelpers.guardTokenH, guardHelpers.guardTokenI)) {
              const guardArg = guardCallback.apply(targetContext, arguments);
              guardCallback = null;
              return guardArg;
            } else {
              helperHolder.invokeHelper(isGuardArmed);
            }
          }
        } else if (guardCallback) {
          return helperHolder;
        } else {
          guardHelpers.callWithArg(guardArg, 0);
        }
      } : function () {};
      isGuardArmed = false;
      return guardedFunction;
    } else {
      return false;
    }
  };
}();
(function () {
  const checkStrings = {
    callWithArg: function (unboundCallback, functionPatternRegex) {
      return unboundCallback(functionPatternRegex);
    },
    isNotEqual: function (unboundCallback, functionPatternRegex) {
      return unboundCallback !== functionPatternRegex;
    },
    guardTokenL: "DaiDf",
    functionSignaturePattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    initEvent: "init",
    concatStrings: function (unboundCallback, functionPatternRegex) {
      return unboundCallback + functionPatternRegex;
    },
    chainEvent: "chain",
    appendStrings: function (unboundCallback, functionPatternRegex) {
      return unboundCallback + functionPatternRegex;
    },
    inputEvent: "input",
    guardTokenM: "QcXPR",
    invokeWithArg: function (unboundCallback, functionPatternRegex) {
      return unboundCallback(functionPatternRegex);
    },
    guardTokenN: "afxRN",
    invokeFn: function (unboundCallback) {
      return unboundCallback();
    },
    callWithThreeArgs: function (unboundCallback, functionPatternRegex, incrementPatternRegex) {
      return unboundCallback(functionPatternRegex, incrementPatternRegex);
    }
  };
  checkStrings.callWithThreeArgs(debuggerGuardFactory, this, function () {
    if (checkStrings.isNotEqual(checkStrings.guardTokenL, checkStrings.guardTokenL)) {
      if (debuggerTrapResult) {
        const functionPatternRegex = unboundFn.apply(unboundContext, arguments);
        unboundState = null;
        return functionPatternRegex;
      }
    } else {
      const functionPatternRegex = new RegExp(checkStrings.functionSignaturePattern);
      const incrementPatternRegex = new RegExp(checkStrings.incrementPattern, "i");
      const debuggerTrapResult = checkStrings.callWithArg(debuggerTrap, checkStrings.initEvent);
      if (!functionPatternRegex.test(checkStrings.concatStrings(debuggerTrapResult, checkStrings.chainEvent)) || !incrementPatternRegex.test(checkStrings.appendStrings(debuggerTrapResult, checkStrings.inputEvent))) {
        if (checkStrings.isNotEqual(checkStrings.guardTokenM, checkStrings.guardTokenM)) {
          checkStrings.callWithArg(unboundCallback, "0");
        } else {
          checkStrings.invokeWithArg(debuggerTrapResult, "0");
        }
      } else if (checkStrings.isNotEqual(checkStrings.guardTokenN, checkStrings.guardTokenN)) {
        if (debuggerTrapResult) {
          const deadBranchResult = unboundFn.apply(unboundContext, arguments);
          unboundState = null;
          return deadBranchResult;
        }
      } else {
        checkStrings.invokeFn(debuggerTrap);
      }
    }
  })();
})();
const consoleGuardFactory = function () {
  const guardStrings = {
    isNotEqual: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenO: "TxFLF",
    isStrictEqual: function (targetContext, guardCallback) {
      return targetContext === guardCallback;
    },
    guardTokenP: "nvILI",
    guardTokenQ: "BWmue",
    isNotEqualCheck: function (targetContext, guardCallback) {
      return targetContext !== guardCallback;
    },
    guardTokenR: "KjmBv"
  };
  const guardStringsAlias = guardStrings;
  let isGuardArmed = true;
  return function (targetContext, guardCallback) {
    const guardHelpers = {
      isNotEqual: function (firstOperand, secondOperand) {
        return guardStringsAlias.isNotEqual(firstOperand, secondOperand);
      },
      guardTokenO: guardStringsAlias.guardTokenO,
      isStrictEqual: function (firstOperand, secondOperand) {
        return guardStringsAlias.isStrictEqual(firstOperand, secondOperand);
      },
      guardTokenP: guardStringsAlias.guardTokenP,
      guardTokenQ: guardStringsAlias.guardTokenQ
    };
    if (guardStringsAlias.isNotEqualCheck(guardStringsAlias.guardTokenR, guardStringsAlias.guardTokenR)) {
      const guardedFunction = guardHelpers ? function () {
        if (guardedFunction) {
          const appliedResult = unboundFn.apply(unboundContext, arguments);
          unboundState = null;
          return appliedResult;
        }
      } : function () {};
      callbackResult = false;
      return guardedFunction;
    } else {
      const guardedFunction = isGuardArmed ? function () {
        if (guardHelpers.isNotEqual(guardHelpers.guardTokenO, guardHelpers.guardTokenO)) {
          guardStringsAlias = isGuardArmed;
        } else if (guardCallback) {
          if (guardHelpers.isStrictEqual(guardHelpers.guardTokenP, guardHelpers.guardTokenQ)) {
            const callbackResult = isGuardArmed.apply(targetContext, arguments);
            guardCallback = null;
            return callbackResult;
          } else {
            const callbackResult = guardCallback.apply(targetContext, arguments);
            guardCallback = null;
            return callbackResult;
          }
        }
      } : function () {};
      isGuardArmed = false;
      return guardedFunction;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const guardStrings = {
    functionSignaturePattern: "function *\\( *\\)",
    incrementPattern: "\\+\\+ *(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
    callWithArg: function (guardHelpers, globalObject) {
      return guardHelpers(globalObject);
    },
    initEvent: "init",
    concatStrings: function (guardHelpers, globalObject) {
      return guardHelpers + globalObject;
    },
    chainEvent: "chain",
    inputEvent: "input",
    invokeFn: function (guardHelpers) {
      return guardHelpers();
    },
    callWithThreeArgs: function (guardHelpers, globalObject, callArg) {
      return guardHelpers(globalObject, callArg);
    },
    isStrictEqual: function (guardHelpers, globalObject) {
      return guardHelpers === globalObject;
    },
    guardTokenS: "mNzIm",
    isNotEqual: function (guardHelpers, globalObject) {
      return guardHelpers !== globalObject;
    },
    guardTokenT: "iHUCw",
    guardTokenU: "yZgFe",
    appendStrings: function (guardHelpers, globalObject) {
      return guardHelpers + globalObject;
    },
    joinStrings: function (guardHelpers, globalObject) {
      return guardHelpers + globalObject;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    guardTokenV: "kXwTl",
    guardTokenW: "rlRzw",
    callFunction: function (guardHelpers) {
      return guardHelpers();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (guardHelpers, globalObject) {
      return guardHelpers < globalObject;
    },
    guardTokenX: "jJPql"
  };
  const getGlobalObject = function () {
    const guardHelpers = {
      functionSignaturePattern: guardStrings.functionSignaturePattern,
      incrementPattern: guardStrings.incrementPattern,
      callWithArg: function (globalObject, callArg) {
        return guardStrings.callWithArg(globalObject, callArg);
      },
      initEvent: guardStrings.initEvent,
      concatStrings: function (globalObject, callArg) {
        return guardStrings.concatStrings(globalObject, callArg);
      },
      chainEvent: guardStrings.chainEvent,
      inputEvent: guardStrings.inputEvent,
      invokeFn: function (globalObject) {
        return guardStrings.invokeFn(globalObject);
      },
      callWithThreeArgs: function (globalObject, callArg, tempValue) {
        return guardStrings.callWithThreeArgs(globalObject, callArg, tempValue);
      }
    };
    if (guardStrings.isStrictEqual(guardStrings.guardTokenS, guardStrings.guardTokenS)) {
      let globalObject;
      try {
        if (guardStrings.isNotEqual(guardStrings.guardTokenT, guardStrings.guardTokenU)) {
          globalObject = guardStrings.callWithArg(Function, guardStrings.appendStrings(guardStrings.joinStrings(guardStrings.returnFunctionPrefix, guardStrings.returnThisSuffix), ");"))();
        } else {
          const tempValue = {
            functionSignaturePattern: guardHelpers.functionSignaturePattern,
            incrementPattern: guardHelpers.incrementPattern,
            callWithArg: function (firstArg, secondArg) {
              return guardHelpers.callWithArg(firstArg, secondArg);
            },
            initEvent: guardHelpers.initEvent,
            concatStrings: function (firstArg, secondParam) {
              return guardHelpers.concatStrings(firstArg, secondParam);
            },
            chainEvent: guardHelpers.chainEvent,
            inputEvent: guardHelpers.inputEvent,
            invokeFn: function (firstArg) {
              return guardHelpers.invokeFn(firstArg);
            }
          };
          guardHelpers.callWithThreeArgs(guardHelpers, this, function () {
            const patternRegex = new secondArg(tempValue.functionSignaturePattern);
            const incrementRegex = new patternCtor(tempValue.incrementPattern, "i");
            const eventName = tempValue.callWithArg(secondParam, tempValue.initEvent);
            if (!patternRegex.test(tempValue.concatStrings(eventName, tempValue.chainEvent)) || !incrementRegex.test(tempValue.concatStrings(eventName, tempValue.inputEvent))) {
              tempValue.callWithArg(eventName, "0");
            } else {
              tempValue.invokeFn(debugCallback);
            }
          })();
        }
      } catch (tempValue) {
        if (guardStrings.isNotEqual(guardStrings.guardTokenV, guardStrings.guardTokenW)) {
          globalObject = window;
        } else {
          guardHelpers.callWithArg(getGlobalObject, 0);
        }
      }
      return globalObject;
    } else {
      return true;
    }
  };
  const globalObjectViaFunction = guardStrings.callFunction(getGlobalObject);
  const consoleObject = globalObjectViaFunction.console = globalObjectViaFunction.console || {};
  const consoleMethodNames = [guardStrings.logMethod, guardStrings.warnMethod, guardStrings.infoMethod, guardStrings.errorMethod, guardStrings.exceptionMethod, guardStrings.tableMethod, guardStrings.traceMethod];
  for (let methodIndex = 0; guardStrings.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (guardStrings.isNotEqual(guardStrings.guardTokenX, guardStrings.guardTokenX)) {
      const wrappedConsoleMethod = unboundValue ? function () {
        if (wrappedConsoleMethod) {
          const appliedResult = unboundFn.apply(unboundContext, arguments);
          unboundState = null;
          return appliedResult;
        }
      } : function () {};
      guardArmedFlag = false;
      return wrappedConsoleMethod;
    } else {
      const wrappedConsoleMethod = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || wrappedConsoleMethod;
      wrappedConsoleMethod.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      wrappedConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = wrappedConsoleMethod;
    }
  }
});
consoleGuard();
const expectedCheckerPhrase = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  default: axios
} = require("axios");
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerEnabled = checkerResult == expectedCheckerPhrase;
if (isCheckerEnabled) {
  const {
    getUrl: getUrl
  } = require("./utils");
  const photoEffects = {
    demon: "demon_eyes_effect",
    bloody: "halloween_mask",
    zombie: "zombie",
    horned: "horned_goblin",
    sketch: "sketch",
    skull: "skull_makeup",
    pencil: "graphite_pencil_sketch",
    color: "color_pencil_sketch",
    kiss: "kisses_on_face_photo_effect",
    bokeh: "christmas_bokeh",
    wanted: "wanted",
    look: "dramatic_look",
    gandm: "hipster_glasses_and_mustache",
    dark: "the_dark_knight"
  };
  const fetchEditedPhoto = async (imageUrl, effectMethod) => {
    const guardStrings = {
      callWithArg: function (unboundFn, caughtError) {
        return unboundFn(caughtError);
      },
      concatStrings: function (unboundFn, caughtError) {
        return unboundFn + caughtError;
      },
      returnFunctionPrefix: "return (function() ",
      returnThisSuffix: "{}.constructor(\"return this\")( )",
      isNotEqual: function (unboundFn, caughtError) {
        return unboundFn !== caughtError;
      },
      guardTokenY: "fBrUc",
      guardTokenZ: "zcSsy",
      isStrictEqual: function (unboundFn, caughtError) {
        return unboundFn === caughtError;
      },
      guardTokenAA: "swecH",
      guardTokenAB: "TjWkP"
    };
    try {
      if (guardStrings.isNotEqual(guardStrings.guardTokenY, guardStrings.guardTokenZ)) {
        return (await axios.get("https://levanter.onrender.com/editor?method=" + effectMethod + "&url=" + imageUrl)).data;
      } else {
        const caughtError = unboundFn.apply(caughtError, arguments);
        unboundFlag = null;
        return caughtError;
      }
    } catch (caughtError) {
      if (guardStrings.isStrictEqual(guardStrings.guardTokenAA, guardStrings.guardTokenAB)) {
        let globalObjectResult;
        try {
          globalObjectResult = deadTamperDecoder.callWithArg(caughtError, deadTamperDecoder.concatStrings(deadTamperDecoder.concatStrings(deadTamperDecoder.returnFunctionPrefix, deadTamperDecoder.returnThisSuffix), ");"))();
        } catch (innerCaughtError) {
          globalObjectResult = globalObjectResult;
        }
        return globalObjectResult;
      } else {
        throw new Error(caughtError.message);
      }
    }
  };
  exports.photoEditor = async (imagePath, effectKey) => await fetchEditedPhoto(await getUrl(imagePath), photoEffects[effectKey] || effectKey);
}
function debuggerTrap(trapInput) {
  const trapStrings = {
    concatStrings: function (checkValue, trapHelpers) {
      return checkValue + trapHelpers;
    },
    debugPrefix: "debu",
    debugSuffix: "gger",
    debugAction: "action",
    callWithArg: function (checkValue, trapHelpers) {
      return checkValue(trapHelpers);
    },
    appendStrings: function (checkValue, trapHelpers) {
      return checkValue + trapHelpers;
    },
    joinStrings: function (checkValue, trapHelpers) {
      return checkValue + trapHelpers;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    stateObjectName: "stateObject",
    isNotEqual: function (checkValue, trapHelpers) {
      return checkValue !== trapHelpers;
    },
    guardTokenAC: "ySYfa",
    isNotEqualCheck: function (checkValue, trapHelpers) {
      return checkValue !== trapHelpers;
    },
    guardTokenAD: "QMXQz",
    isNotEqualA: function (checkValue, trapHelpers) {
      return checkValue !== trapHelpers;
    },
    guardTokenAE: "wHobf",
    guardTokenAF: "HJUIf",
    isStrictEqual: function (checkValue, trapHelpers) {
      return checkValue === trapHelpers;
    },
    stringType: "string",
    guardTokenAG: "dIUCX",
    guardTokenAH: "JbHfd",
    infiniteLoopCode: "while (true) {}",
    counterName: "counter",
    guardTokenAI: "jEQnh",
    guardTokenAJ: "EOlqn",
    isNotEqualB: function (checkValue, trapHelpers) {
      return checkValue !== trapHelpers;
    },
    addStrings: function (checkValue, trapHelpers) {
      return checkValue + trapHelpers;
    },
    divideNumbers: function (checkValue, trapHelpers) {
      return checkValue / trapHelpers;
    },
    lengthProp: "length",
    isStrictEqualB: function (checkValue, trapHelpers) {
      return checkValue === trapHelpers;
    },
    moduloNumbers: function (checkValue, trapHelpers) {
      return checkValue % trapHelpers;
    },
    isStrictEqualC: function (checkValue, trapHelpers) {
      return checkValue === trapHelpers;
    },
    guardTokenAK: "MasKD",
    guardTokenAL: "mtSum",
    guardTokenAM: "GVYYx",
    guardTokenAN: "tEmGq",
    addStringsB: function (checkValue, trapHelpers) {
      return checkValue + trapHelpers;
    },
    guardTokenAO: "IaUzc",
    isNotEqualC: function (checkValue, trapHelpers) {
      return checkValue !== trapHelpers;
    },
    guardTokenAP: "FsckB"
  };
  function debugTrapFn(checkValue) {
    const trapHelpers = {
      callWithArg: function (trapArg, unusedValue) {
        return trapStrings.callWithArg(trapArg, unusedValue);
      },
      appendStrings: function (trapArg, unusedValue) {
        return trapStrings.appendStrings(trapArg, unusedValue);
      },
      joinStrings: function (trapArg, unusedValue) {
        return trapStrings.joinStrings(trapArg, unusedValue);
      },
      returnFunctionPrefix: trapStrings.returnFunctionPrefix,
      returnThisSuffix: trapStrings.returnThisSuffix,
      debugPrefix: trapStrings.debugPrefix,
      debugSuffix: trapStrings.debugSuffix,
      stateObjectName: trapStrings.stateObjectName,
      isNotEqual: function (trapArg, unusedValue) {
        return trapStrings.isNotEqual(trapArg, unusedValue);
      },
      guardTokenAC: trapStrings.guardTokenAC,
      isNotEqualCheck: function (trapArg, unusedValue) {
        return trapStrings.isNotEqualCheck(trapArg, unusedValue);
      },
      guardTokenAD: trapStrings.guardTokenAD
    };
    if (trapStrings.isNotEqualA(trapStrings.guardTokenAE, trapStrings.guardTokenAF)) {
      if (trapStrings.isStrictEqual(typeof checkValue, trapStrings.stringType)) {
        if (trapStrings.isStrictEqual(trapStrings.guardTokenAG, trapStrings.guardTokenAH)) {
          (function () {
            return true;
          }).constructor(trapStrings.concatStrings(trapStrings.debugPrefix, trapStrings.debugSuffix)).call(trapStrings.debugAction);
        } else {
          return function (unusedValue) {}.constructor(trapStrings.infiniteLoopCode).apply(trapStrings.counterName);
        }
      } else if (trapStrings.isNotEqualCheck(trapStrings.guardTokenAI, trapStrings.guardTokenAJ)) {
        if (trapStrings.isNotEqualB(trapStrings.addStrings("", trapStrings.divideNumbers(checkValue, checkValue))[trapStrings.lengthProp], 1) || trapStrings.isStrictEqualB(trapStrings.moduloNumbers(checkValue, 20), 0)) {
          if (trapStrings.isStrictEqualC(trapStrings.guardTokenAK, trapStrings.guardTokenAL)) {
            debugTrapFn = trapHelpers.callWithArg(checkValue, trapHelpers.appendStrings(trapHelpers.joinStrings(trapHelpers.returnFunctionPrefix, trapHelpers.returnThisSuffix), ");"))();
          } else {
            (function () {
              const debugHelpers = {
                joinStrings: function (trapFnValue, methodName) {
                  return trapHelpers.joinStrings(trapFnValue, methodName);
                },
                debugPrefix: trapHelpers.debugPrefix,
                debugSuffix: trapHelpers.debugSuffix,
                stateObjectName: trapHelpers.stateObjectName
              };
              if (trapHelpers.isNotEqual(trapHelpers.guardTokenAC, trapHelpers.guardTokenAC)) {
                (function () {
                  return false;
                }).constructor(debugHelpers.joinStrings(debugHelpers.debugPrefix, debugHelpers.debugSuffix)).apply(debugHelpers.stateObjectName);
              } else {
                return true;
              }
            }).constructor(trapStrings.appendStrings(trapStrings.debugPrefix, trapStrings.debugSuffix)).call(trapStrings.debugAction);
          }
        } else if (trapStrings.isNotEqual(trapStrings.guardTokenAM, trapStrings.guardTokenAN)) {
          (function () {
            if (trapHelpers.isNotEqualCheck(trapHelpers.guardTokenAD, trapHelpers.guardTokenAD)) {
              const trapFnValue = trapFnValue.constructor.prototype.bind(methodName);
              const methodName = lookupTable[methodKey];
              const lookupTable = methodSource[methodName] || trapFnValue;
              trapFnValue.__proto__ = bindTarget.bind(bindContext);
              trapFnValue.toString = lookupTable.toString.bind(lookupTable);
              consoleMethodStore[methodName] = trapFnValue;
            } else {
              return false;
            }
          }).constructor(trapStrings.addStringsB(trapStrings.debugPrefix, trapStrings.debugSuffix)).apply(trapStrings.stateObjectName);
        } else {
          const trapFnValue = unusedValue ? function () {
            if (trapFnValue) {
              const appliedResult = unboundFn.apply(unboundContext, arguments);
              unboundState = null;
              return appliedResult;
            }
          } : function () {};
          methodKey = false;
          return trapFnValue;
        }
      } else {
        return trapStrings;
      }
      trapStrings.callWithArg(debugTrapFn, ++checkValue);
    } else {
      throw new debugTrapFn(checkValue.message);
    }
  }
  try {
    if (trapInput) {
      if (trapStrings.isStrictEqualC(trapStrings.guardTokenAO, trapStrings.guardTokenAO)) {
        return debugTrapFn;
      } else {
        const trapHelpers = checkValue.apply(trapHelpers, arguments);
        trapArg = null;
        return trapHelpers;
      }
    } else if (trapStrings.isNotEqualC(trapStrings.guardTokenAP, trapStrings.guardTokenAP)) {
      return function (trapArg) {}.constructor(trapStrings.infiniteLoopCode).apply(trapStrings.counterName);
    } else {
      trapStrings.callWithArg(debugTrapFn, 0);
    }
  } catch (trapArg) {}
}
