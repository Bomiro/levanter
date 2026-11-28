const tamperGuardFactory = function () {
  const guardHelpers = {
    notEqual: function (left, right) {
      return left !== right;
    },
    tokenA: "WpRuD",
    tokenB: "VFFyN",
    tokenC: "KzqyE",
    applyFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    functionPrefix: "return (function() ",
    thisCode: "{}.constructor(\"return this\")( )",
    invokeFn: function (fn) {
      return fn();
    }
  };
  let isFirstCall = true;
  return function (guardContext, guardCallback) {
    const guardUtils = {
      applyHelper: function (fn, arg) {
        return guardHelpers.applyFn(fn, arg);
      },
      concatFirst: function (left, right) {
        return guardHelpers.concat(left, right);
      },
      concatSecond: function (left, right) {
        return guardHelpers.concat(left, right);
      },
      functionPrefix: guardHelpers.functionPrefix,
      thisCode: guardHelpers.thisCode,
      invokeHelper: function (fn) {
        return guardHelpers.invokeFn(fn);
      }
    };
    const guardedFunction = isFirstCall ? function () {
      if (guardHelpers.notEqual(guardHelpers.tokenA, guardHelpers.tokenB)) {
        if (guardCallback) {
          if (guardHelpers.notEqual(guardHelpers.tokenC, guardHelpers.tokenC)) {
            const deadFn = deadConstructor.constructor.prototype.bind(deadContext);
            const deadConstructor = deadSource[deadProp];
            const deadContext = deadLookup[deadConstructor] || deadFn;
            deadFn.__proto__ = deadBinder.bind(deadTarget);
            deadFn.toString = deadContext.toString.bind(deadContext);
            deadStore[deadConstructor] = deadFn;
          } else {
            const callbackResult = guardCallback.apply(guardContext, arguments);
            guardCallback = null;
            return callbackResult;
          }
        }
      } else {
        const globalGetterSource = guardUtils.applyHelper(guardContext, guardUtils.concatFirst(guardUtils.concatSecond(guardUtils.functionPrefix, guardUtils.thisCode), ");"));
        guardCallback = guardUtils.invokeHelper(globalGetterSource);
      }
    } : function () {};
    isFirstCall = false;
    return guardedFunction;
  };
}();
const tamperGuard = tamperGuardFactory(this, function () {
  const patternHolder = {
    tamperPattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(patternHolder.tamperPattern).toString().constructor(tamperGuard).search(patternHolder.tamperPattern);
});
tamperGuard();
const consoleGuardFactory = function () {
  const guardChecks = {
    isEqual: function (left, right) {
      return left === right;
    },
    guardToken: "AWHlx"
  };
  const checkObj = guardChecks;
  let isFirstRun = true;
  return function (guardContext, guardCallback) {
    const guardedCallback = isFirstRun ? function () {
      if (checkObj.isEqual(checkObj.guardToken, checkObj.guardToken)) {
        if (guardCallback) {
          const callbackResult = guardCallback.apply(guardContext, arguments);
          guardCallback = null;
          return callbackResult;
        }
      } else {
        checkObj = isFirstRun;
      }
    } : function () {};
    isFirstRun = false;
    return guardedCallback;
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleHelpers = {
    isEqual: function (left, right) {
      return left === right;
    },
    tokenA: "xksVa",
    tokenB: "OPeVu",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    functionPrefix: "return (function() ",
    thisCode: "{}.constructor(\"return this\")( )",
    invokeFn: function (fn) {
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
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    tokenC: "rEJnf",
    tokenD: "EGMoU"
  };
  let globalObj;
  try {
    if (consoleHelpers.isEqual(consoleHelpers.tokenA, consoleHelpers.tokenB)) {
      deadObj.logger.error(deadError.stack);
      if (!deadFlag) {
        throw new deadErrorCtor(deadErrorMessage.message);
      }
    } else {
      const globalGetter = consoleHelpers.callFn(Function, consoleHelpers.concat(consoleHelpers.concat(consoleHelpers.functionPrefix, consoleHelpers.thisCode), ");"));
      globalObj = consoleHelpers.invokeFn(globalGetter);
    }
  } catch (caughtError) {
    globalObj = window;
  }
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [consoleHelpers.logMethod, consoleHelpers.warnMethod, consoleHelpers.infoMethod, consoleHelpers.errorMethod, consoleHelpers.exceptionMethod, consoleHelpers.tableMethod, consoleHelpers.traceMethod];
  for (let methodIndex = 0; consoleHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (consoleHelpers.isStrictEqual(consoleHelpers.tokenC, consoleHelpers.tokenD)) {
      consoleMethods.logger.error("Backup failed for session " + deadSessionId + ": " + deadError.message);
    } else {
      const wrappedMethod = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || wrappedMethod;
      wrappedMethod.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      wrappedMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = wrappedMethod;
    }
  }
});
consoleGuard();
const {
  existsSync
} = require("fs-extra");
const {
  join
} = require("path");
const cron = require("cron");
const appConfig = require("../config");
const {
  refreshUserToken,
  initiateUserToken,
  validateUserCode
} = require("./google-auth");
const {
  uploadFile,
  uploadUrlToDrive
} = require("./gdrive");
const {
  getGAuth
} = require("./db");
const validateUserCodeAndSetupBackup = async (authCode, sessionId = "0") => {
  const callHelpers = {
    invokeWithTwoArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    invokeWithOneArg: function (fn, arg) {
      return fn(arg);
    }
  };
  const validationResult = await callHelpers.invokeWithTwoArgs(validateUserCode, authCode, sessionId);
  if (validationResult) {
    await callHelpers.invokeWithOneArg(setupBackupCron, sessionId);
  }
  return validationResult;
};
const backupFilesToDrive = async (sourceUrl, message, suppressErrors, sessionId = "0") => {
  const backupHelpers = {
    isEqualLoose: function (left, right) {
      return left == right;
    },
    stringType: "string",
    invokeWithThreeArgs: function (fn, firstArg, secondArg, thirdArg) {
      return fn(firstArg, secondArg, thirdArg);
    },
    invokeWithTwoArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    configEnvPath: "../config.env",
    joinPath: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    databasePath: "../database.db",
    configJsonPath: "../config.json",
    invokeWithOneArg: function (fn, arg) {
      return fn(arg);
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    tokenA: "UDyOy",
    tokenB: "hAksU"
  };
  if (sourceUrl && backupHelpers.isEqualLoose(backupHelpers.stringType, typeof sourceUrl)) {
    return backupHelpers.invokeWithThreeArgs(uploadUrlToDrive, sourceUrl, message, sessionId);
  }
  const backupFilePaths = [backupHelpers.invokeWithTwoArgs(join, __dirname, backupHelpers.configEnvPath), backupHelpers.joinPath(join, __dirname, backupHelpers.databasePath), backupHelpers.joinPath(join, __dirname, backupHelpers.configJsonPath)];
  for (const filePath of backupFilePaths) {
    if (backupHelpers.invokeWithOneArg(existsSync, filePath)) {
      try {
        if (backupHelpers.isStrictEqual(backupHelpers.tokenA, backupHelpers.tokenB)) {
          const deadResult = sessionId.apply(backupHelpers, arguments);
          backupFilePaths = null;
          return deadResult;
        } else {
          await backupHelpers.invokeWithTwoArgs(uploadFile, filePath, sessionId);
        }
      } catch (caughtError) {
        appConfig.logger.error(caughtError.stack);
        if (!suppressErrors) {
          throw new Error(caughtError.message);
        }
      }
    }
  }
};
const backupCronJobs = new Map();
const setupBackupCron = async (sessionId = "0") => {
  const cronHelpers = {
    isStrictEqual: function (left, right) {
      return left === right;
    },
    tokenA: "uMIAe",
    tokenB: "sxeqX",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    tokenC: "ggBiN",
    tokenD: "QbqYX",
    invokeWithFourArgs: function (fn, firstArg, secondArg, thirdArg, fourthArg) {
      return fn(firstArg, secondArg, thirdArg, fourthArg);
    },
    invokeWithTwoArgs: function (fn, firstArg, secondArg) {
      return fn(firstArg, secondArg);
    },
    googleTokenKey: "google_token",
    dailyCronSchedule: "0 3 * * *",
    defaultTimezone: "UTC"
  };
  if (backupCronJobs.has(sessionId)) {
    backupCronJobs.get(sessionId).stop();
    backupCronJobs.delete(sessionId);
  }
  if (!(await cronHelpers.invokeWithTwoArgs(getGAuth, cronHelpers.googleTokenKey, sessionId))) {
    return;
  }
  const cronJob = cron.CronJob.from({
    cronTime: cronHelpers.dailyCronSchedule,
    onTick: async () => {
      if (cronHelpers.isStrictEqual(cronHelpers.tokenA, cronHelpers.tokenB)) {
        const deadTickResult = deadTickFn.apply(deadTickContext, arguments);
        deadTickCallback = null;
        return deadTickResult;
      } else {
        try {
          if (cronHelpers.isNotEqual(cronHelpers.tokenC, cronHelpers.tokenD)) {
            await cronHelpers.invokeWithFourArgs(backupFilesToDrive, null, null, true, sessionId);
            appConfig.logger.info("Daily backup completed for session " + sessionId);
          } else {
            const deadFallback = deadCondition ? function () {
              if (deadFallback) {
                const deadFallbackResult = deadFallbackFn.apply(deadFallbackContext, arguments);
                deadFallbackRef = null;
                return deadFallbackResult;
              }
            } : function () {};
            deadFallbackFlag = false;
            return deadFallback;
          }
        } catch (caughtError) {
          appConfig.logger.error("Backup failed for session " + sessionId + ": " + caughtError.message);
        }
      }
    },
    start: true,
    timeZone: process.env.TIMEZONE || process.env.TZ || cronHelpers.defaultTimezone
  });
  backupCronJobs.set(sessionId, cronJob);
};
const backupModuleExports = {
  backup: backupFilesToDrive,
  validateUserCode: validateUserCodeAndSetupBackup,
  initiateUserToken: initiateUserToken,
  uploadUrlToDrive: uploadUrlToDrive,
  setupBackupCron: setupBackupCron
};
module.exports = backupModuleExports;
