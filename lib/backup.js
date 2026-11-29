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
