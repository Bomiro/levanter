const antiTamperFactory = function () {
  const tamperHelpers = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "Ouvnq",
    markerB: "cktSu",
    isStrictEqual: function (left, right) { return left === right; },
    markerC: "LIjza"
  };
  const tamperHelpersAlias = tamperHelpers;
  let firstCallFlag = true;
  return function (thisArg, checkFn) {
    if (tamperHelpersAlias.isStrictEqual(tamperHelpersAlias.markerC, tamperHelpersAlias.markerC)) {
      const guardedCheck = firstCallFlag ? function () {
        if (checkFn) {
          if (tamperHelpersAlias.isNotEqual(tamperHelpersAlias.markerA, tamperHelpersAlias.markerB)) {
            const appliedResult = checkFn.apply(thisArg, arguments);
            checkFn = null;
            return appliedResult;
          } else if (thisArg) {
            const deadTask = deadKey.apply(deadTask, arguments);
            deadValue = null;
            return deadTask;
          }
        }
      } : function () {};
      firstCallFlag = false;
      return guardedCheck;
    } else {
      for (const deadKey in deadRegistry.schedule[deadSession]) {
        const deadTask = deadRegistry.schedule[deadSession][deadKey];
        if (!deadTask.chat) {
          deadTask.task.stop();
          delete deadRegistry.schedule[deadSession][deadKey];
        }
      }
      return;
    }
  };
}();
const antiTamperCheck = antiTamperFactory(this, function () {
  const tamperPattern = {
    tamperRegex: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(tamperPattern.tamperRegex).toString().constructor(antiTamperCheck).search(tamperPattern.tamperRegex);
});
antiTamperCheck();
const consoleGuardFactory = function () {
  const tamperHelpers = {
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "Mfsxq",
    ingSuffix: "ing",
    isNotEqualLoose: function (left, right) { return left != right; },
    nullString: "null",
    isEqualLoose: function (left, right) { return left == right; },
    muteAction: "mute",
    announcementAction: "announcement",
    notAnnouncementAction: "not_announcement",
    markerB: "Fmpqh"
  };
  const tamperHelpersAlias = tamperHelpers;
  let firstCallFlag = true;
  return function (thisArg, checkFn) {
    const checkHelpers = {
      ingSuffix: tamperHelpersAlias.ingSuffix,
      isNotEqualLoose: function (guardedCheck, appliedResult) {
        return tamperHelpersAlias.isNotEqualLoose(guardedCheck, appliedResult);
      },
      nullString: tamperHelpersAlias.nullString,
      isEqualLoose: function (guardedCheck, appliedResult) {
        return tamperHelpersAlias.isEqualLoose(guardedCheck, appliedResult);
      },
      muteAction: tamperHelpersAlias.muteAction,
      announcementAction: tamperHelpersAlias.announcementAction,
      notAnnouncementAction: tamperHelpersAlias.notAnnouncementAction
    };
    if (tamperHelpersAlias.isStrictEqual(tamperHelpersAlias.markerB, tamperHelpersAlias.markerB)) {
      const guardedCheck = firstCallFlag ? function () {
        if (checkFn) {
          if (tamperHelpersAlias.isStrictEqual(tamperHelpersAlias.markerA, tamperHelpersAlias.markerA)) {
            const appliedResult = checkFn.apply(thisArg, arguments);
            checkFn = null;
            return appliedResult;
          } else {
            tamperHelpersAlias = firstCallFlag;
          }
        }
      } : function () {};
      firstCallFlag = false;
      return guardedCheck;
    } else {
      deadPayload.logger.info("[" + deadSession + "] " + deadTime.replace("e", checkHelpers.ingSuffix) + " " + deadMessage);
      const deadMsgValue = deadMsg && checkHelpers.isNotEqualLoose(checkHelpers.nullString, deadNull) ? deadFallback : undefined;
      const deadActionType = checkHelpers.isEqualLoose(checkHelpers.muteAction, deadAction) ? checkHelpers.announcementAction : checkHelpers.notAnnouncementAction;
      const deadPayload = {
        chat: deadChat,
        msg: deadMsgValue,
        action: deadActionType,
        session: deadSession
      };
      deadEmitter.levanter.emit(checkHelpers.muteAction, deadPayload);
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleHelpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    concatAlt: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "ovqto",
    markerB: "IFGHp",
    isEqualLoose: function (left, right) { return left == right; },
    callSevenArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) { return fn(arg1, arg2, arg3, arg4, arg5, arg6); },
    muteAction: "mute",
    unmuteAction: "unmute",
    invokeFn: function (fn) { return fn(); },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) { return left < right; },
    isNotEqual: function (left, right) { return left !== right; },
    markerC: "OisAE",
    markerD: "sYTjm"
  };
  const getGlobalObject = function () {
    let methodIndex;
    try {
      methodIndex = consoleHelpers.callOneArg(Function, consoleHelpers.concat(consoleHelpers.concatAlt(consoleHelpers.fnPrefix, consoleHelpers.fnSuffix), ");"))();
    } catch (boundFn) {
      if (consoleHelpers.isStrictEqual(consoleHelpers.markerA, consoleHelpers.markerB)) {
        for (const deadKey in deadRegistry.schedule[deadValue]) {
          const deadTask = deadRegistry.schedule[deadSession][deadKey];
          if (deadTask.chat) {
            deadTask.task.stop();
            delete deadRegistry.schedule[deadSession][deadKey];
          }
        }
        return;
      } else {
        methodIndex = window;
      }
    }
    return methodIndex;
  };
  const globalObject = consoleHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const methodNames = [consoleHelpers.logMethod, consoleHelpers.warnMethod, consoleHelpers.infoMethod, consoleHelpers.errorMethod, consoleHelpers.exceptionMethod, consoleHelpers.tableMethod, consoleHelpers.traceMethod];
  for (let methodIndex = 0; consoleHelpers.isLessThan(methodIndex, methodNames.length); methodIndex++) {
    if (consoleHelpers.isNotEqual(consoleHelpers.markerC, consoleHelpers.markerD)) {
      const boundFn = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = methodNames[methodIndex];
      const G = consoleObject[methodName] || boundFn;
      boundFn.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      boundFn.toString = G.toString.bind(G);
      consoleObject[methodName] = boundFn;
    } else {
      const {
        mute: deadMute,
        unmute: deadUnmute
      } = G.parse(deadTask.context);
      if (consoleHelpers.isEqualLoose(1, deadMute.enabled)) {
        consoleHelpers.callSevenArgs(deadMute, deadUnmute.chat, consoleHelpers.muteAction, deadMute.hour, deadMute.minute, deadMute.msg, deadRegistry);
      }
      if (consoleHelpers.isEqualLoose(1, deadUnmute.enabled)) {
        consoleHelpers.callSevenArgs(deadValue, deadChat.chat, consoleHelpers.unmuteAction, deadUnmute.hour, deadUnmute.minute, deadUnmute.msg, deadSession);
      }
    }
  }
});
consoleGuard();
const cron = require("cron");
const appConfig = require("../config");
const utils = require("./utils");
const {
  getAllMute: getAllMute,
  getScheduleMessage: getScheduleMessage,
  setScheduleMessage: setScheduleMessage,
  setScheduleMessageRaw: setScheduleMessageRaw,
  setScheduleStatus: setScheduleStatus,
  setScheduleStatusRaw: setScheduleStatusRaw,
  delScheduleStatus: delScheduleStatus,
  getScheduleStatus: getScheduleStatus,
  delScheduleMessage: delScheduleMessage
} = require("./db/mute");
const taskRegistry = {
  mute: {},
  unmute: {},
  schedule: {}
};
exports.validateTime = (timeInput, minuteSlot) => {
  const helpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    modulo: function (left, right) { return left % right; },
    multiply: function (left, right) { return left * right; },
    orDefault: function (left, right) { return left ?? right; },
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "HOJRr"
  };
  if (!timeInput) {
    return timeInput;
  }
  if (!timeInput.length) {
    return timeInput;
  }
  let parts = [];
  parts = timeInput.includes(" ") ? timeInput.split(/\s+/).slice(0, 5) : timeInput.split("-");
  const cronExpression = [helpers.modulo(helpers.multiply(5, helpers.orDefault(minuteSlot, 1)), 60), ...["*", "*", "*", "*", "*"].map((part, E) => parts[E] ? (part = parts[E].trim(), /^[\d\*\/\-,]+$/.test(part) ? part : "*") : "*")].join(" ");
  try {
    if (helpers.isStrictEqual(helpers.markerA, helpers.markerA)) {
      new cron.CronTime(cronExpression);
      return cronExpression;
    } else {
      helpers = deadDecoder.callOneArg(parts, deadDecoder.concat(deadDecoder.concat(deadDecoder.fnPrefix, deadDecoder.fnSuffix), ");"))();
    }
  } catch (error) {
    return false;
  }
};
const addTask = (chat, action, hour, minute, message, sessionId) => {
  const helpers = {
    ingSuffix: "ing",
    isNotEqualLoose: function (left, right) { return left != right; },
    nullString: "null",
    isEqualLoose: function (left, right) { return left == right; },
    muteAction: "mute",
    announcementAction: "announcement",
    notAnnouncementAction: "not_announcement",
    isEqualLooseAlt: function (left, right) { return left == right; },
    offAction: "off",
    unmuteAction: "unmute",
    defaultTimezone: "Asia/Kolkata"
  };
  const helpersAlias = helpers;
  taskRegistry[action][sessionId] ||= {};
  if (helpersAlias.isEqualLooseAlt(helpersAlias.offAction, hour)) {
    return !!taskRegistry[action][sessionId][chat] && (taskRegistry[action][sessionId][chat].task.stop(), delete taskRegistry[action][sessionId][chat]);
  }
  if (!new cron.CronTime("3 " + minute + " " + hour + " * * *") || helpersAlias.isNotEqualLoose(helpersAlias.muteAction, action) && helpersAlias.isNotEqualLoose(helpersAlias.unmuteAction, action)) {
    return;
  }
  const cronJob = new cron.CronJob("3 " + minute + " " + hour + " * * *", () => {
    appConfig.logger.info("[" + sessionId + "] " + action.replace("e", helpersAlias.ingSuffix) + " " + chat);
    const messageText = message && helpersAlias.isNotEqualLoose(helpersAlias.nullString, message) ? message : undefined;
    const actionType = helpersAlias.isEqualLoose(helpersAlias.muteAction, action) ? helpersAlias.announcementAction : helpersAlias.notAnnouncementAction;
    const taskPayload = {
      chat: chat,
      msg: messageText,
      action: actionType,
      session: sessionId
    };
    utils.levanter.emit(helpersAlias.muteAction, taskPayload);
  }, null, true, appConfig.TIMEZONE || process.env.TZ || helpersAlias.defaultTimezone);
  const taskEntry = {
    task: cronJob
  };
  if (taskRegistry[action][sessionId][chat]) {
    taskRegistry[action][sessionId][chat].task.stop();
    delete taskRegistry[action][sessionId][chat];
  }
  taskRegistry[action][sessionId][chat] = taskEntry;
  return true;
};
exports.addTask = addTask;
exports.groupMuteTask = async sessionId => {
  const helpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    isEqualLoose: function (left, right) { return left == right; },
    callSevenArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) { return fn(arg1, arg2, arg3, arg4, arg5, arg6); },
    muteAction: "mute",
    callSevenArgsAlt: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) { return fn(arg1, arg2, arg3, arg4, arg5, arg6); },
    unmuteAction: "unmute"
  };
  const muteRows = await helpers.callOneArg(getAllMute, sessionId);
  for (const muteRow of muteRows) {
    const {
      mute: muteConfig,
      unmute: unmuteConfig
    } = JSON.parse(muteRow.context);
    if (helpers.isEqualLoose(1, muteConfig.enabled)) {
      helpers.callSevenArgs(addTask, muteRow.chat, helpers.muteAction, muteConfig.hour, muteConfig.minute, muteConfig.msg, sessionId);
    }
    if (helpers.isEqualLoose(1, unmuteConfig.enabled)) {
      helpers.callSevenArgsAlt(addTask, muteRow.chat, helpers.unmuteAction, unmuteConfig.hour, unmuteConfig.minute, unmuteConfig.msg, sessionId);
    }
  }
};
const emitScheduleEvent = payload => utils.levanter.emit("schedule", payload);
const emitStatusScheduleEvent = payload => utils.levanter.emit("status.schedule", payload);
const createSchedule = async (chat, cronTime, message, storeInDb, once, sessionId, useRaw = false) => {
  const helpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    isStrictEqual: function (left, right) { return left === right; },
    onceType: "once",
    callFourArgs: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    callSixArgs: function (fn, arg1, arg2, arg3, arg4, arg5) { return fn(arg1, arg2, arg3, arg4, arg5); },
    callSixArgsAlt: function (fn, arg1, arg2, arg3, arg4, arg5) { return fn(arg1, arg2, arg3, arg4, arg5); },
    storeErrorMsg: "could not store the scheduled message",
    defaultTimezone: "Asia/Kolkata",
    concat: function (left, right) { return left + right; },
    dateFormat: "yyyy LLL dd, hh:mm:ss a"
  };
  if (storeInDb) {
    message = useRaw ? await helpers.callSixArgs(setScheduleMessageRaw, chat, cronTime, message, once, sessionId) : await helpers.callSixArgsAlt(setScheduleMessage, chat, cronTime, message, once, sessionId);
  }
  if (!message) {
    throw new Error(helpers.storeErrorMsg);
  }
  taskRegistry.schedule[sessionId] ||= {};
  const cronJob = new cron.CronJob(cronTime, () => {
    const taskPayload = {
      chat: chat,
      msg: message,
      time: cronTime,
      session: sessionId
    };
    helpers.callOneArg(emitScheduleEvent, taskPayload);
    if (helpers.isStrictEqual(helpers.onceType, once)) {
      cronJob.stop();
      delete taskRegistry.schedule[sessionId]["" + chat + cronTime];
      helpers.callFourArgs(delScheduleMessage, chat, cronTime, sessionId);
    }
  }, null, true, appConfig.TIMEZONE || process.env.TZ || helpers.defaultTimezone);
  taskRegistry.schedule[sessionId]["" + chat + cronTime] = {
    chat: chat,
    time: cronTime,
    task: cronJob
  };
  return helpers.concat(cronJob.nextDate().toFormat(helpers.dateFormat), " " + cronJob.cronTime.timeZone);
};
const createStatusSchedule = async (time, message, jids, sessionId, alreadyStored = false, useRaw = false) => {
  const helpers = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "wsdkC",
    callOneArg: function (fn, arg1) { return fn(arg1); },
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callFiveArgs: function (fn, arg1, arg2, arg3, arg4) { return fn(arg1, arg2, arg3, arg4); },
    storeErrorMsg: "could not store the scheduled status",
    defaultTimezone: "Asia/Kolkata",
    concat: function (left, right) { return left + right; },
    dateFormat: "yyyy LLL dd, hh:mm:ss a"
  };
  taskRegistry.schedule[sessionId] ||= {};
  if (!alreadyStored) {
    jids = jids.join(", ");
    message = useRaw ? await helpers.callFiveArgs(setScheduleStatusRaw, time, message, jids, sessionId) : await helpers.callFiveArgs(setScheduleStatus, time, message, jids, sessionId);
  }
  if (!message) {
    throw new Error(helpers.storeErrorMsg);
  }
  const cronJob = new cron.CronJob(time, () => {
    if (helpers.isNotEqual(helpers.markerA, helpers.markerA)) {
      const taskPayload = G.constructor.prototype.bind(taskPayload);
      const deadKey = deadKey[deadFallback];
      const deadFallback = deadRegistry[deadKey] || taskPayload;
      taskPayload.__proto__ = deadBinder.bind(deadTarget);
      taskPayload.toString = deadFallback.toString.bind(deadFallback);
      deadStore[deadKey] = taskPayload;
    } else {
      const taskPayload = {
        time: time,
        msg: message,
        session: sessionId,
        jids: jids
      };
      helpers.callOneArg(emitStatusScheduleEvent, taskPayload);
      helpers.callThreeArgs(delScheduleStatus, time, sessionId);
      cronJob.stop();
      delete taskRegistry.schedule[sessionId][time];
    }
  }, null, true, appConfig.TIMEZONE || process.env.TZ || helpers.defaultTimezone);
  taskRegistry.schedule[sessionId][time] = {
    time: time,
    task: cronJob
  };
  return helpers.concat(cronJob.nextDate().toFormat(helpers.dateFormat), " " + cronJob.cronTime.timeZone);
};
exports.createStatusSchedule = createStatusSchedule;
exports.scheduleMessageStatusTask = async sessionId => {
  const helpers = {
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callSixArgs: function (fn, arg1, arg2, arg3, arg4, arg5) { return fn(arg1, arg2, arg3, arg4, arg5); }
  };
  const statusRows = await helpers.callThreeArgs(getScheduleStatus, sessionId, 1);
  for (const statusRow of statusRows) {
    await helpers.callSixArgs(createStatusSchedule, statusRow.time, JSON.parse(statusRow.msg), statusRow.jids, sessionId, true);
  }
};
exports.scheduleMessageTask = async sessionId => {
  const helpers = {
    callFourArgs: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    callSevenArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) { return fn(arg1, arg2, arg3, arg4, arg5, arg6); }
  };
  const messageRows = await helpers.callFourArgs(getScheduleMessage, 0, sessionId, 1);
  for (const messageRow of messageRows) {
    const parsedMessage = JSON.parse(messageRow.msg);
    await helpers.callSevenArgs(createSchedule, messageRow.chat, messageRow.time, parsedMessage, false, parsedMessage.once, sessionId);
  }
};
exports.deleteScheduleTask = async (chat, time, sessionId) => {
  const helpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    concatAlt: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    isStrictEqual: function (left, right) { return left === right; },
    allKeyword: "all",
    isStrictEqualAlt: function (left, right) { return left === right; },
    markerA: "xjXLu",
    markerB: "gecbM"
  };
  if (!taskRegistry.schedule[sessionId]) {
    return;
  }
  if (helpers.isStrictEqual(helpers.allKeyword, chat)) {
    if (helpers.isStrictEqualAlt(helpers.markerA, helpers.markerB)) {
      let deadResult;
      try {
        deadResult = deadDecoder.callOneArg(scheduleKey, deadDecoder.concat(deadDecoder.concatAlt(deadDecoder.fnPrefix, deadDecoder.fnSuffix), ");"))();
      } catch (deadError) {
        deadResult = deadValue;
      }
      return deadResult;
    } else {
      for (const key in taskRegistry.schedule[sessionId]) {
        const scheduledTaskEntry = taskRegistry.schedule[sessionId][key];
        if (scheduledTaskEntry.chat) {
          scheduledTaskEntry.task.stop();
          delete taskRegistry.schedule[sessionId][key];
        }
      }
      return;
    }
  }
  const scheduleKey = "" + chat + time;
  const scheduledTask = taskRegistry.schedule[sessionId][scheduleKey];
  if (scheduledTask) {
    scheduledTask.task.stop();
    delete taskRegistry.schedule[sessionId][scheduleKey];
  }
};
exports.createSchedule = createSchedule;
exports.deleteScheduleStatusTask = async (time, sessionId) => {
  const helpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    isStrictEqual: function (left, right) { return left === right; },
    onceType: "once",
    callFourArgs: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    isStrictEqualAlt: function (left, right) { return left === right; },
    allKeyword: "all",
    isStrictEqual2: function (left, right) { return left === right; },
    markerA: "DoMxw",
    markerB: "cBbip",
    markerC: "lMIqd"
  };
  if (!taskRegistry.schedule[sessionId]) {
    return;
  }
  if (helpers.isStrictEqualAlt(helpers.allKeyword, time)) {
    if (helpers.isStrictEqual2(helpers.markerA, helpers.markerB)) {
      const scheduleKey = scheduledTaskEntry ? function () {
        if (scheduleKey) {
          const deadResult = deadThis.apply(deadArgs, arguments);
          deadValue = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return scheduleKey;
    } else {
      for (const scheduleKey in taskRegistry.schedule[sessionId]) {
        if (helpers.isStrictEqual(helpers.markerC, helpers.markerC)) {
          const scheduledTaskEntry = taskRegistry.schedule[sessionId][scheduleKey];
          if (!scheduledTaskEntry.chat) {
            scheduledTaskEntry.task.stop();
            delete taskRegistry.schedule[sessionId][scheduleKey];
          }
        } else {
          const deadPayload = {
            chat: deadThis,
            msg: deadArgs,
            time: deadValue,
            session: deadSession
          };
          helpers.callOneArg(deadEmitter, deadPayload);
          if (helpers.isStrictEqual(helpers.onceType, deadResult)) {
            deadTask.stop();
            delete deadRegistry.schedule[deadSession]["" + deadChat + deadTime];
            helpers.callFourArgs(deadFn, deadArg1, deadArg2, deadArg3);
          }
        }
      }
      return;
    }
  }
  const scheduledTask = taskRegistry.schedule[sessionId][time];
  if (scheduledTask) {
    scheduledTask.task.stop();
    delete taskRegistry.schedule[sessionId][time];
  }
};
