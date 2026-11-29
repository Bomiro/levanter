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
