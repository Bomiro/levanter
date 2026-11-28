const guardFactory = function () {
  const guardChecks = {
    isEqual: function (left, right) {
      return left === right;
    },
    checkToken: "KxwKx"
  };
  const checks = guardChecks;
  let isFirstRun = true;
  return function (context, callback) {
    const guardedCallback = isFirstRun ? function () {
      if (callback) {
        if (checks.isEqual(checks.checkToken, checks.checkToken)) {
          const result = callback.apply(context, arguments);
          callback = null;
          return result;
        } else {
          const fallbackFn = guardedCallback ? function () {
            if (fallbackFn) {
              const deadResult = deadTarget.apply(deadContext, arguments);
              deadState = null;
              return deadResult;
            }
          } : function () {};
          deadFlag = false;
          return fallbackFn;
        }
      }
    } : function () {};
    isFirstRun = false;
    return guardedCallback;
  };
}();
const consoleGuard = guardFactory(this, function () {
  const guardTable = {
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    restartAction: "restart",
    invokeWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    stopAction: "stop",
    isEqual: function (left, right) {
      return left === right;
    },
    checkTokenA: "NxOQb",
    checkTokenB: "gSjRq",
    callWithOne: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    invoke: function (fn) {
      return fn();
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    checkTokenC: "zxRqM",
    checkTokenD: "RYzdY",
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
    checkTokenE: "COuIl",
    checkTokenF: "miOLK"
  };
  let globalObject;
  try {
    if (guardTable.isEqual(guardTable.checkTokenA, guardTable.checkTokenB)) {
      if (deadValue) {
        const deadResult = deadFn.apply(deadContext, arguments);
        deadState = null;
        return deadResult;
      }
    } else {
      const globalGetter = guardTable.callWithOne(Function, guardTable.concat(guardTable.concat(guardTable.globalGetterPrefix, guardTable.globalGetterSuffix), ");"));
      globalObject = guardTable.invoke(globalGetter);
    }
  } catch (guardError) {
    if (guardTable.isStrictEqual(guardTable.checkTokenC, guardTable.checkTokenD)) {
      guardTable.callWithThreeArgs(consoleMethods, guardTable.restartAction, deadValue, deadArg);
    } else {
      globalObject = window;
    }
  }
  const consoleObj = globalObject.console = globalObject.console || {};
  const consoleMethods = [guardTable.logMethod, guardTable.warnMethod, guardTable.infoMethod, guardTable.errorMethod, guardTable.exceptionMethod, guardTable.tableMethod, guardTable.traceMethod];
  for (let index = 0; guardTable.isLessThan(index, consoleMethods.length); index++) {
    if (guardTable.isEqual(guardTable.checkTokenE, guardTable.checkTokenF)) {
      guardTable.invokeWithThreeArgs(consoleMethods, guardTable.stopAction, deadValue, deadArg);
    } else {
      const boundGuard = guardFactory.constructor.prototype.bind(guardFactory);
      const methodName = consoleMethods[index];
      const originalMethod = consoleObj[methodName] || boundGuard;
      boundGuard.__proto__ = guardFactory.bind(guardFactory);
      boundGuard.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundGuard;
    }
  }
});
consoleGuard();
const pm2 = require("pm2");
const {
  loadBaileys
} = require("./baileys");
let delay;
const appConfig = require("../config");
const {
  exec
} = require("child_process");
const controlInstance = async (action, instanceId, instanceLabel) => {
  const helpers = {
    notEqual: function (left, right) {
      return left !== right;
    },
    tamperCheckA: "waBGR",
    tamperCheckB: "AxpfI",
    isEqual: function (left, right) {
      return left === right;
    },
    restartAction: "restart",
    defaultInstanceName: "levanter",
    invoke: function (fn) {
      return fn();
    },
    callWith: function (fn, arg) {
      return fn(arg);
    },
    callWithTwo: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    orDefault: function (value, fallback) {
      return value || fallback;
    }
  };
  delay ||= (await helpers.invoke(loadBaileys)).delay;
  await helpers.callWith(delay, 3000);
  const customCommand = helpers.isEqual(helpers.restartAction, action) ? process.env.RESTART_CMD : process.env.STOP_CMD;
  if (customCommand) {
    appConfig.logger.info("Executing custom " + action + " command: " + customCommand);
    helpers.callWithTwo(exec, customCommand, (execError, execStdout, execStderr) => {
      if (helpers.notEqual(helpers.tamperCheckA, helpers.tamperCheckB)) {
        if (execError) {
          appConfig.logger.error(execError);
        }
        if (execStdout) {
          appConfig.logger.info(execStdout);
        }
        if (execStderr) {
          appConfig.logger.error(execStderr);
        }
        process.exit(helpers.isEqual(helpers.restartAction, action) ? 1 : 0);
      } else {
        instanceId = instanceLabel;
      }
    });
    return;
  }
  if (!process.env.pm_id) {
    appConfig.logger.info("Not running under PM2. Executing standard process exit to " + action + ".");
    process.exit(helpers.isEqual(helpers.restartAction, action) ? 1 : 0);
    return;
  }
  const logMessage = "pm2 " + action + "ing instance " + helpers.orDefault(instanceLabel, "");
  appConfig.logger.info(logMessage);
  pm2.connect(connectError => {
    if (connectError) {
      appConfig.logger.error(connectError);
      process.exit(2);
    }
    pm2[action](instanceId || process.env.pm_id || helpers.defaultInstanceName, actionError => {
      if (actionError) {
        appConfig.logger.error(actionError);
      }
      pm2.disconnect();
    });
  });
};
exports.stopInstance = (instanceId, instanceLabel) => {
  const stopHelpers = {
    callWithThree: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    stopAction: "stop"
  };
  stopHelpers.callWithThree(controlInstance, stopHelpers.stopAction, instanceId, instanceLabel);
};
exports.restartInstance = (instanceId, instanceLabel) => {
  const restartHelpers = {
    callWithThree: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    restartAction: "restart"
  };
  restartHelpers.callWithThree(controlInstance, restartHelpers.restartAction, instanceId, instanceLabel);
};
