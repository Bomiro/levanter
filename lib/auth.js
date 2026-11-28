const createOneShotGuard = function () {
  const guardTable = {
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "tSgmL",
    checkKeyB: "ielKa"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const oneShotFn = isFirstCall ? function () {
      if (guardedFn) {
        if (guardTableRef.isNotEqual(guardTableRef.checkKeyA, guardTableRef.checkKeyB)) {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        } else {
          const urlMatches = guardTable.match(/(http|https):\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])?/g);
          return !!urlMatches && urlMatches[0];
        }
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runTamperCheck = createOneShotGuard(this, function () {
  const tamperPattern = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return runTamperCheck.toString().search(tamperPattern.antiDebugPattern).toString().constructor(runTamperCheck).search(tamperPattern.antiDebugPattern);
});
runTamperCheck();
const createErrorGuard = function () {
  const errorTable = {
    areEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "adnZK",
    checkKeyB: "pLeNp"
  };
  const errorTableRef = errorTable;
  let isFirstCall = true;
  return function (keyName, errorObj) {
    const guardChecks = {
      isEqual: function (firstValue, secondValue) {
        return errorTableRef.areEqual(firstValue, secondValue);
      },
      checkKeyA: errorTableRef.checkKeyA,
      checkKeyB: errorTableRef.checkKeyB
    };
    const guardedFn = isFirstCall ? function () {
      if (guardChecks.isEqual(guardChecks.checkKeyA, guardChecks.checkKeyB)) {
        isFirstCall.error("Error parsing key " + keyName + ": " + errorObj.message);
      } else if (errorObj) {
        const secondValue = errorObj.apply(keyName, arguments);
        errorObj = null;
        return secondValue;
      }
    } : function () {};
    isFirstCall = false;
    return guardedFn;
  };
}();
const runConsoleGuard = createErrorGuard(this, function () {
  const tamperTable = {
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "oTjfq",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyB: "eGcks",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    appendStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFnPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    invokeFn: function (firstArg) {
      return firstArg();
    },
    logName: "log",
    warnName: "warn",
    infoName: "info",
    errorName: "error",
    exceptionName: "exception",
    tableName: "table",
    traceName: "trace",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyC: "neatW",
    checkKeyD: "qNjAz"
  };
  const getGlobalObject = function () {
    if (tamperTable.isNotEqual(tamperTable.checkKeyA, tamperTable.checkKeyA)) {
      const globalObject = resolvedMethod.constructor.prototype.bind(bindTarget);
      const methodEntry = methodStore[methodKey];
      const resolvedMethod = methodSource[methodEntry] || globalObject;
      globalObject.__proto__ = bindSource.bind(bindArg);
      globalObject.toString = resolvedMethod.toString.bind(resolvedMethod);
      methodRegistry[methodEntry] = globalObject;
    } else {
      let globalObject;
      try {
        if (tamperTable.isEqual(tamperTable.checkKeyB, tamperTable.checkKeyB)) {
          globalObject = tamperTable.callWithArg(Function, tamperTable.concatStr(tamperTable.appendStr(tamperTable.returnFnPrefix, tamperTable.returnThisCode), ");"))();
        } else {
          const resolvedMethod = deadFn.apply(deadThis, arguments);
          deadCallback = null;
          return resolvedMethod;
        }
      } catch (resolvedMethod) {
        globalObject = window;
      }
      return globalObject;
    }
  };
  const globalObject = tamperTable.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [tamperTable.logName, tamperTable.warnName, tamperTable.infoName, tamperTable.errorName, tamperTable.exceptionName, tamperTable.tableName, tamperTable.traceName];
  for (let methodIndex = 0; tamperTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperTable.notEqual(tamperTable.checkKeyC, tamperTable.checkKeyD)) {
      const boundMethod = createErrorGuard.constructor.prototype.bind(createErrorGuard);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundMethod;
      boundMethod.__proto__ = createErrorGuard.bind(createErrorGuard);
      boundMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundMethod;
    } else {
      const fallbackFn = boundMethod ? function () {
        if (fallbackFn) {
          const callResult = targetFn.apply(thisArg, arguments);
          deadVar = null;
          return callResult;
        }
      } : function () {};
      runFlag = false;
      return fallbackFn;
    }
  }
});
runConsoleGuard();
const {
  Op
} = require("sequelize");
const extractFirstUrl = (inputText = "null") => {
  const urlMatches = inputText.match(/(http|https):\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])?/g);
  return !!urlMatches && urlMatches[0];
};
const {
  loadBaileys
} = require("./baileys");
const botConfig = require("./config");
const {
  getBuffer
} = require("./fetch");
const {
  setKeys,
  getCreds,
  setCreds,
  KeysDB,
  CredsDB
} = require("./db/session");
const appConfig = require("../config");
const {
  lang
} = require(".");
const initAuthSys = async (sessionUrl, logger, sessionId) => {
  const obfStringTable = {
    callWithArg: function (fnRef, firstArg) {
      return fnRef(firstArg);
    },
    concatStr: function (fnRef, firstArg) {
      return fnRef + firstArg;
    },
    returnFnPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isEqual: function (fnRef, firstArg) {
      return fnRef === firstArg;
    },
    appStateSyncKeyType: "app-state-sync-key",
    strictEqual: function (fnRef, firstArg) {
      return fnRef === firstArg;
    },
    checkKeyA: "DtgYq",
    checkKeyB: "RFEGh",
    equalsCheck: function (fnRef, firstArg) {
      return fnRef === firstArg;
    },
    isNotEqual: function (fnRef, firstArg) {
      return fnRef !== firstArg;
    },
    checkKeyC: "Eotgy",
    checkKeyD: "GwQBA",
    checkKeyE: "IXZqv",
    checkKeyF: "RAwQh",
    valueField: "value",
    callFn: function (fnRef) {
      return fnRef();
    },
    invokeWithArg: function (fnRef, firstArg) {
      return fnRef(firstArg);
    },
    checkKeyG: "uiscB",
    checkKeyH: "hydHA",
    callWithTwoArgs: function (fnRef, firstArg, secondArg) {
      return fnRef(firstArg, secondArg);
    },
    isSame: function (fnRef, firstArg) {
      return fnRef === firstArg;
    },
    checkKeyI: "IhzFz",
    checkKeyJ: "vzCaF",
    corruptDataLabel: "CORRUPT DATA",
    callWithFourArgs: function (fnRef, firstArg, secondArg, thirdArg, fourthArg) {
      return fnRef(firstArg, secondArg, thirdArg, fourthArg);
    },
    callWithTwo: function (fnRef, firstArg, secondArg) {
      return fnRef(firstArg, secondArg);
    },
    checkKeyK: "yuRly",
    checkKeyL: "GBYyW",
    generatingQrMsg: "Generating Qr...",
    invokeFn: function (fnRef) {
      return fnRef();
    }
  };
  const baileysLib = await obfStringTable.callFn(loadBaileys);
  const {
    BufferJSON,
    initAuthCreds,
    WAProto
  } = baileysLib;
  if (!sessionId) {
    throw new Error("[" + sessionId + "] missing session");
  }
  let creds;
  let isNewSession = !1;
  const storedCreds = await obfStringTable.invokeWithArg(getCreds, sessionId);
  if (!storedCreds) {
    logger.info(lang.extra.init_session.format(sessionId));
  }
  if (storedCreds || botConfig[sessionId].env.SESSION_ID || !appConfig.VPS) {
    if (!storedCreds && botConfig[sessionId].env.SESSION_ID) {
      logger.info(lang.extra.load_session.format(sessionId));
      let sessionLoaded = !1;
      let sessionError = "";
      try {
        if (obfStringTable.isNotEqual(obfStringTable.checkKeyG, obfStringTable.checkKeyH)) {
          const fetchedSession = await obfStringTable.callWithTwoArgs(getBuffer, sessionUrl, !1);
          if (fetchedSession.buffer) {
            sessionLoaded = fetchedSession.buffer;
          } else {
            sessionError = fetchedSession;
          }
        } else {
          let fetchError;
          try {
            fetchError = deadObfTable.callWithArg(sessionId, deadObfTable.concatStr(deadObfTable.concatStr(deadObfTable.returnFnPrefix, deadObfTable.returnThisCode), ");"))();
          } catch (urlMatch) {
            fetchError = sessionUrl;
          }
          return fetchError;
        }
      } catch (fetchError) {
        logger.error("Failed to get session: " + fetchError.message);
      }
      if (!sessionLoaded) {
        sessionError = JSON.stringify(sessionError);
        const urlMatch = obfStringTable.invokeWithArg(extractFirstUrl, sessionError);
        const invalidResult = {
          state: !1
        };
        sessionError = sessionError.replace(urlMatch, botConfig[sessionId].env.SESSION_ID);
        logger.error(lang.extra.invalid_session.format(sessionId, botConfig[sessionId].env.SESSION_ID));
        return invalidResult;
      }
      {
        if (obfStringTable.isSame(obfStringTable.checkKeyI, obfStringTable.checkKeyJ)) {
          const sessionJsonString = {
            state: !1
          };
          if (!sessionJsonString) {
            return sessionJsonString;
          }
          sessionId = deadValue2;
        } else {
          isNewSession = !0;
          const sessionJsonString = sessionLoaded.toString();
          const parsedSession = JSON.parse(sessionJsonString, BufferJSON.reviver);
          const invalidSessionResult = {
            state: !1
          };
          if (!parsedSession.creds || !parsedSession.keys) {
            logger.error(lang.extra.invalid_session.format(sessionId, obfStringTable.corruptDataLabel));
            return invalidSessionResult;
          }
          creds = parsedSession.creds;
          const sessionKeys = parsedSession.keys;
          for (const keyType in sessionKeys) {
            for (const keyId in sessionKeys[keyType]) {
              await obfStringTable.callWithFourArgs(setKeys, keyType, keyId, sessionKeys[keyType][keyId], sessionId);
            }
          }
          await obfStringTable.callWithTwo(setCreds, creds, sessionId);
          logger.info(lang.extra.success_session.format(sessionId));
        }
      }
    } else if (obfStringTable.isNotEqual(obfStringTable.checkKeyK, obfStringTable.checkKeyL)) {
      const emptyStateResult = {
        state: !1
      };
      if (!storedCreds) {
        return emptyStateResult;
      }
      creds = storedCreds;
    } else if (sessionId) {
      const keyInput = sessionId.apply(obfStringTable, arguments);
      baileysLib = null;
      return keyInput;
    }
  } else {
    logger.info(obfStringTable.generatingQrMsg);
    creds = obfStringTable.invokeFn(initAuthCreds);
  }
  return {
    state: {
      creds,
      keys: {
        get: async (keyInput, keyTarget) => {
          const collectedKeys = {};
          const batchItems = await KeysDB.findAll({
            where: {
              session: sessionId,
              type: {
                [Op.in]: keyTarget.map(entryData => "" + keyInput + entryData)
              }
            }
          });
          for (const entryData of batchItems) {
            if (obfStringTable.strictEqual(obfStringTable.checkKeyA, obfStringTable.checkKeyA)) {
              const keyName = entryData.type.replace(keyInput, "");
              try {
                if (obfStringTable.isEqual(obfStringTable.checkKeyB, obfStringTable.checkKeyB)) {
                  let keyData = JSON.parse(entryData.value, BufferJSON.reviver);
                  if (obfStringTable.equalsCheck(obfStringTable.appStateSyncKeyType, keyInput) && keyData) {
                    keyData = WAProto.Message.AppStateSyncKeyData.fromObject(keyData);
                  }
                  collectedKeys[keyName] = keyData;
                } else {
                  const valueOrError = baileysLib[BufferJSON][initAuthCreds];
                  const deadValue = "" + WAProto + creds;
                  if (valueOrError) {
                    isNewSession.push({
                      type: deadValue,
                      session: storedCreds,
                      value: sessionLoaded.stringify(valueOrError, sessionError.replacer)
                    });
                  } else {
                    fetchedSession.push(deadValue);
                  }
                }
              } catch (valueOrError) {
                if (obfStringTable.isNotEqual(obfStringTable.checkKeyC, obfStringTable.checkKeyD)) {
                  logger.error("Error parsing key " + keyInput + ": " + valueOrError.message);
                } else {
                  const deadKey = baileysLib.type.replace(BufferJSON, "");
                  try {
                    let deadParsed = deadParser.parse(fetchError.value, urlMatch.reviver);
                    if (obfStringTable.isEqual(obfStringTable.appStateSyncKeyType, invalidResult) && deadParsed) {
                      deadParsed = baileysLib.Message.AppStateSyncKeyData.fromObject(deadParsed);
                    }
                    deadTarget[deadKey] = deadParsed;
                  } catch (deadError) {
                    invalidSessionResult.error("Error parsing key " + sessionKeys + ": " + deadError.message);
                  }
                }
              }
            } else if (sessionId) {
              const deadParsed = sessionId.apply(obfStringTable, arguments);
              baileysLib = null;
              return deadParsed;
            }
          }
          return collectedKeys;
        },
        set: async keyInput => {
          const keyTarget = [];
          const collectedKeys = [];
          for (const keyName in keyInput) {
            for (const keyData in keyInput[keyName]) {
              if (obfStringTable.isEqual(obfStringTable.checkKeyE, obfStringTable.checkKeyF)) {
                const valueOrError = deadFn.apply(sessionId, arguments);
                deadValue2 = null;
                return valueOrError;
              } else {
                const valueOrError = keyInput[keyName][keyData];
                const deadValue = "" + keyName + keyData;
                if (valueOrError) {
                  keyTarget.push({
                    type: deadValue,
                    session: sessionId,
                    value: JSON.stringify(valueOrError, BufferJSON.replacer)
                  });
                } else {
                  collectedKeys.push(deadValue);
                }
              }
            }
          }
          const batchItems = [];
          const entryData = {
            updateOnDuplicate: [obfStringTable.valueField]
          };
          if (keyTarget.length) {
            batchItems.push(KeysDB.bulkCreate(keyTarget, entryData));
          }
          if (collectedKeys.length) {
            batchItems.push(KeysDB.destroy({
              where: {
                session: sessionId,
                type: {
                  [Op.in]: collectedKeys
                }
              }
            }));
          }
          await Promise.all(batchItems);
        }
      }
    },
    saveState: () => setCreds(creds, sessionId),
    isNew: isNewSession
  };
};
exports.initAuthSys = initAuthSys;