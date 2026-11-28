const antiTamperDecoderFactory = function () {
  const decoderConsts = {
    notEqual: function (firstOperand, secondOperand) {
      return firstOperand !== secondOperand;
    },
    decoderMarker: "gCGZJ"
  };
  const decoderConstsRef = decoderConsts;
  let isFirstCall = true;
  return function (thisArg, decoderCallback) {
    if (decoderConstsRef.notEqual(decoderConstsRef.decoderMarker, decoderConstsRef.decoderMarker)) {
      const cleanedJson = isFirstCall.data.replace(/```json/g, "").replace(/```/g, "").trim();
      thisArg = decoderCallback.parse(cleanedJson);
    } else {
      const guardFn = isFirstCall ? function () {
        if (decoderCallback) {
          const callbackResult = decoderCallback.apply(thisArg, arguments);
          decoderCallback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const antiTamperCheck = antiTamperDecoderFactory(this, function () {
  const patternConsts = {
    devtoolsPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(patternConsts.devtoolsPattern).toString().constructor(antiTamperCheck).search(patternConsts.devtoolsPattern);
});
antiTamperCheck();
const consoleGuardFactory = function () {
  const guardConsts = {
    concat: function (firstOperand, secondOperand) {
      return firstOperand + secondOperand;
    },
    parseErrorPrefix: "Failed to parse AI response. Body: ",
    notEqual: function (firstOperand, secondOperand) {
      return firstOperand !== secondOperand;
    },
    checkMarkerA: "jTccC",
    isEqual: function (firstOperand, secondOperand) {
      return firstOperand === secondOperand;
    },
    checkMarkerB: "LTpGP",
    checkMarkerC: "oaFNN",
    isNotEqual: function (firstOperand, secondOperand) {
      return firstOperand !== secondOperand;
    },
    checkMarkerD: "ppKfi",
    checkMarkerE: "BhQcM"
  };
  const guardConstsRef = guardConsts;
  let guardArmed = true;
  return function (thisArg, guardCallback) {
    const errorHelpers = {
      concatValues: function (firstArg, secondArg) {
        return guardConstsRef.concat(firstArg, secondArg);
      },
      parseErrorPrefix: guardConstsRef.parseErrorPrefix,
      notEqual: function (firstArg, secondArg) {
        return guardConstsRef.notEqual(firstArg, secondArg);
      },
      checkMarkerA: guardConstsRef.checkMarkerA,
      isEqual: function (firstArg, secondArg) {
        return guardConstsRef.isEqual(firstArg, secondArg);
      },
      checkMarkerB: guardConstsRef.checkMarkerB,
      checkMarkerC: guardConstsRef.checkMarkerC
    };
    if (guardConstsRef.isNotEqual(guardConstsRef.checkMarkerD, guardConstsRef.checkMarkerE)) {
      const guardFn = guardArmed ? function () {
        const errorParts = {
          concatValues: function (firstArg, secondArg) {
            return errorHelpers.concatValues(firstArg, secondArg);
          },
          parseErrorPrefix: errorHelpers.parseErrorPrefix
        };
        if (errorHelpers.notEqual(errorHelpers.checkMarkerA, errorHelpers.checkMarkerA)) {
          throw new guardConstsRef(errorParts.concatValues(errorParts.parseErrorPrefix, guardArmed.data));
        } else if (guardCallback) {
          if (errorHelpers.isEqual(errorHelpers.checkMarkerB, errorHelpers.checkMarkerC)) {
            const innerGuard = errorHelpers ? function () {
              if (innerGuard) {
                const appliedResult = targetFn.apply(targetThis, arguments);
                callbackRef = null;
                return appliedResult;
              }
            } : function () {};
            innerGuard = false;
            return innerGuard;
          } else {
            const innerGuard = guardCallback.apply(thisArg, arguments);
            guardCallback = null;
            return innerGuard;
          }
        }
      } : function () {};
      guardArmed = false;
      return guardFn;
    } else if (thisArg) {
      const appliedResult = errorParts.apply(appliedResult, arguments);
      secondArg = null;
      return appliedResult;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const guardConsts = {
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    guardMarker: "bsSdo",
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    concat: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    append: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    invoke: function (firstArg) {
      return firstArg();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    }
  };
  let globalObject;
  try {
    if (guardConsts.notEqual(guardConsts.guardMarker, guardConsts.guardMarker)) {
      consoleObject = consoleMethods;
    } else {
      const globalGetterFn = guardConsts.callFn(Function, guardConsts.concat(guardConsts.append(guardConsts.globalGetterPrefix, guardConsts.globalGetterSuffix), ");"));
      globalObject = guardConsts.invoke(globalGetterFn);
    }
  } catch (guardError) {
    globalObject = window;
  }
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [guardConsts.logMethod, guardConsts.warnMethod, guardConsts.infoMethod, guardConsts.errorMethod, guardConsts.exceptionMethod, guardConsts.tableMethod, guardConsts.traceMethod];
  for (let methodIndex = 0; guardConsts.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    const boundConsoleFn = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
    const methodName = consoleMethods[methodIndex];
    const originalMethod = consoleObject[methodName] || boundConsoleFn;
    boundConsoleFn.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
    boundConsoleFn.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundConsoleFn;
  }
});
consoleGuard();
let cachedGoogleApi;
const googleApis = new Proxy({}, {
  get: (proxyTarget, proxyProp) => {
    cachedGoogleApi ??= require("googleapis").google;
    return cachedGoogleApi[proxyProp];
  }
});
const momentTz = require("moment-timezone");
const {
  refreshUserToken: refreshUserToken,
  getTaskPref: getTaskPref,
  setTaskPref: setTaskPref
} = require("./google-auth");
const {
  nlpComplete: nlpComplete,
  getDate: getDate
} = require("./index");
const appConfig = require("../config");
const getTaskList = async userId => await getTaskPref(userId);
const setTaskList = async (userId, taskListId) => await setTaskPref(userId, taskListId);
const getTaskLists = async userId => {
  const taskListHelpers = {
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized. Use \"gauth\" to authenticate.",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    guardMarkerA: "wcbpN",
    guardMarkerB: "gdyvF"
  };
  const auth = await taskListHelpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskListHelpers.notAuthorizedMessage);
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  try {
    if (taskListHelpers.notEqual(taskListHelpers.guardMarkerA, taskListHelpers.guardMarkerB)) {
      return (await tasksClient.tasklists.list()).data.items || [];
    } else {
      throw new taskListHelpers("Google Tasks API error: " + auth.message);
    }
  } catch (tasksError) {
    throw new Error("Google Tasks API error: " + tasksError.message);
  }
};
const resolveTaskId = async (idPrefix, userId) => {
  const taskHelpers = {
    isAtLeast: function (firstArg, secondArg) {
      return firstArg >= secondArg;
    },
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    defaultListId: "@default",
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    }
  };
  if (taskHelpers.isAtLeast(idPrefix.length, 20)) {
    return idPrefix;
  }
  const auth = await taskHelpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskHelpers.notAuthorizedMessage);
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  const savedListId = await taskHelpers.callFn(getTaskList, userId);
  const resolvedListId = taskHelpers.isEqual(taskHelpers.defaultListId, savedListId) ? taskHelpers.defaultListId : savedListId;
  const matchedTasks = ((await tasksClient.tasks.list({
    tasklist: resolvedListId,
    maxResults: 100,
    showCompleted: true,
    showHidden: true
  })).data.items || []).filter(taskItem => taskItem.id.startsWith(idPrefix));
  if (taskHelpers.isEqual(1, matchedTasks.length)) {
    return matchedTasks[0].id;
  }
  if (taskHelpers.isGreaterThan(matchedTasks.length, 1)) {
    throw new Error("Multiple tasks match \"" + idPrefix + "\":\n" + matchedTasks.map(taskItem => taskItem.title + " (" + taskItem.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  throw new Error("No task found matching \"" + idPrefix + "\"");
};
const addTask = async (userInput, userId) => {
  const taskHelpers = {
    invokeWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized. Use \"gauth\" to authenticate.",
    invokeNoArgs: function (firstArg) {
      return firstArg();
    },
    invokeWithArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    concat: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    parseErrorPrefix: "Failed to parse AI response. Body: ",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    defaultListId: "@default",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    guardMarkerA: "ZcOFf",
    applyToValue: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    dateFormat: "YYYY-MM-DD",
    guardMarkerB: "xxPJS",
    guardMarkerC: "OBseU"
  };
  const auth = await taskHelpers.invokeWithArg(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskHelpers.notAuthorizedMessage);
  }
  const [nowDate, nowTime] = taskHelpers.invokeNoArgs(getDate);
  if (!appConfig.TIMEZONE) {
    process.env.TZ;
  }
  const extractPrompt = "You are a helpful assistant that extracts task details from natural language.\nCurrent local time: " + nowTime + " (" + new Date(nowDate).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nExtract the task title and the due date (if any). Keep the title in the user's original language.\nRespond ONLY with a JSON object: {\"title\": \"string\", \"due\": \"RFC3339 timestamp string or null\"}.\nIf no date is mentioned, set \"due\" to null.\nNote: Google Tasks Only supports date (YYYY-MM-DDT00:00:00.000Z) for due dates, logic implies due 'by' that date.\nIf the user specifies a specific time, still extract it as RFC3339 but note it might be rounded to date by the API or app usually.";
  const aiResponse = await taskHelpers.invokeWithArgs(nlpComplete, extractPrompt + "\n\nUser input: \"" + userInput + "\"", userId);
  let parsedTask;
  try {
    const cleanedJson = aiResponse.data.replace(/```json/g, "").replace(/```/g, "").trim();
    parsedTask = JSON.parse(cleanedJson);
  } catch (parseError) {
    throw new Error(taskHelpers.concat(taskHelpers.parseErrorPrefix, aiResponse.data));
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const taskBody = {
    title: parsedTask.title
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  const savedListId = await taskHelpers.callWithArg(getTaskList, userId);
  const resolvedListId = taskHelpers.isEqual(taskHelpers.defaultListId, savedListId) ? taskHelpers.defaultListId : savedListId;
  const taskBodyRef = taskBody;
  if (parsedTask.due) {
    taskBodyRef.due = parsedTask.due;
  }
  try {
    if (taskHelpers.notEqual(taskHelpers.guardMarkerA, taskHelpers.guardMarkerA)) {
      const deadGuardFn = auth ? function () {
        if (deadGuardFn) {
          const deadApplyResult = resolvedListId.apply(taskBodyRef, arguments);
          cleanedJson = null;
          return deadApplyResult;
        }
      } : function () {};
      parsedTask = false;
      return deadGuardFn;
    } else {
      const insertParams = {
        tasklist: resolvedListId,
        requestBody: taskBodyRef
      };
      const insertResult = await tasksClient.tasks.insert(insertParams);
      return {
        id: insertResult.data.id,
        title: insertResult.data.title,
        due: insertResult.data.due ? taskHelpers.applyToValue(momentTz, insertResult.data.due).format(taskHelpers.dateFormat) : null,
        status: insertResult.data.status,
        selfLink: insertResult.data.selfLink
      };
    }
  } catch (apiError) {
    if (taskHelpers.isEqual(taskHelpers.guardMarkerB, taskHelpers.guardMarkerC)) {
      const boundFn = nowTime.constructor.prototype.bind(extractPrompt);
      const methodName = aiResponse[parsedTask];
      const fallbackMethod = tasksConfig[methodName] || boundFn;
      boundFn.__proto__ = taskBody.bind(tasksClient);
      boundFn.toString = fallbackMethod.toString.bind(fallbackMethod);
      savedListId[methodName] = boundFn;
    } else {
      throw new Error("Google Tasks API error: " + apiError.message);
    }
  }
};
const listTasks = async userId => {
  const taskHelpers = {
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized. Use \"gauth\" to authenticate.",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    defaultListId: "@default",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    guardMarker: "SxTBe"
  };
  const auth = await taskHelpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskHelpers.notAuthorizedMessage);
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  const savedListId = await taskHelpers.callFn(getTaskList, userId);
  const resolvedListId = taskHelpers.isEqual(taskHelpers.defaultListId, savedListId) ? taskHelpers.defaultListId : savedListId;
  try {
    if (taskHelpers.notEqual(taskHelpers.guardMarker, taskHelpers.guardMarker)) {
      const cleanedJson = taskHelpers.data.replace(/```json/g, "").replace(/```/g, "").trim();
      auth = tasksConfig.parse(cleanedJson);
    } else {
      const listParams = {
        tasklist: resolvedListId,
        maxResults: 50,
        showCompleted: false
      };
      return ((await tasksClient.tasks.list(listParams)).data.items || []).map(taskItem => ({
        id: taskItem.id,
        title: taskItem.title,
        status: taskItem.status,
        due: taskItem.due ? momentTz(taskItem.due).format("YYYY-MM-DD") : null
      }));
    }
  } catch (listError) {
    throw new Error("Google Tasks API error: " + listError.message);
  }
};
const deleteTask = async (idPrefix, userId) => {
  const taskHelpers = {
    devtoolsPattern: "(((.+)+)+)+$",
    callWithArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized. Use \"gauth\" to authenticate.",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    defaultListId: "@default",
    guardMarker: "kBuJg"
  };
  const resolvedTaskId = await taskHelpers.callWithArgs(resolveTaskId, idPrefix, userId);
  const auth = await taskHelpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskHelpers.notAuthorizedMessage);
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  const savedListId = await taskHelpers.callWithArg(getTaskList, userId);
  const resolvedListId = taskHelpers.isEqual(taskHelpers.defaultListId, savedListId) ? taskHelpers.defaultListId : savedListId;
  try {
    if (taskHelpers.isEqual(taskHelpers.guardMarker, taskHelpers.guardMarker)) {
      const deleteParams = {
        tasklist: resolvedListId,
        task: resolvedTaskId
      };
      await tasksClient.tasks.delete(deleteParams);
      return true;
    } else {
      return idPrefix.toString().search(antiTamperProbe.devtoolsPattern).toString().constructor(userId).search(antiTamperProbe.devtoolsPattern);
    }
  } catch (apiError) {
    throw new Error("Google Tasks API error: " + apiError.message);
  }
};
const updateTask = async (idPrefix, instruction, userId) => {
  const taskHelpers = {
    callWithArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    notAuthorizedMessage: "Not authorized. Use \"gauth\" to authenticate.",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    defaultListId: "@default",
    equals: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    completedStatus: "completed",
    doneKeyword: "done",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    guardMarkerA: "zulaE",
    guardMarkerB: "TtIbd",
    invokeNoArgs: function (firstArg) {
      return firstArg();
    },
    noneValue: "none",
    strictlyEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    guardMarkerC: "bNiGM"
  };
  const resolvedTaskId = await taskHelpers.callWithArgs(resolveTaskId, idPrefix, userId);
  const auth = await taskHelpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(taskHelpers.notAuthorizedMessage);
  }
  const tasksConfig = {
    version: "v1",
    auth: auth
  };
  const tasksClient = googleApis.tasks(tasksConfig);
  const savedListId = await taskHelpers.callWithArg(getTaskList, userId);
  const resolvedListId = taskHelpers.isEqual(taskHelpers.defaultListId, savedListId) ? taskHelpers.defaultListId : savedListId;
  const fetchedTask = await tasksClient.tasks.get({
    tasklist: resolvedListId,
    task: resolvedTaskId
  });
  let updateBody = {};
  if (taskHelpers.equals(taskHelpers.completedStatus, instruction) || taskHelpers.isEqual(taskHelpers.doneKeyword, instruction)) {
    updateBody.status = taskHelpers.completedStatus;
  } else if (taskHelpers.notEqual(taskHelpers.guardMarkerA, taskHelpers.guardMarkerB)) {
    const [nowDate, nowTime] = taskHelpers.invokeNoArgs(getDate);
    const updatePrompt = "You are a helpful assistant that figures out how to update a task.\nCurrent task title: \"" + fetchedTask.data.title + "\"\nCurrent due date: \"" + (fetchedTask.data.due || taskHelpers.noneValue) + "\"\nUser instruction: \"" + instruction + "\"\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nDetermine if the user wants to rename the task, change the due date, or mark it as completed. Keep the title in the user's original language.\nRespond ONLY with a JSON object with any of these keys if changed: {\"title\": \"new title\", \"due\": \"RFC3339 string\", \"status\": \"completed\" or \"needsAction\"}.\n";
    const aiResponse = await taskHelpers.callWithArgs(nlpComplete, "" + updatePrompt, userId);
    try {
      if (taskHelpers.strictlyEqual(taskHelpers.guardMarkerC, taskHelpers.guardMarkerC)) {
        const cleanedJson = aiResponse.data.replace(/```json/g, "").replace(/```/g, "").trim();
        updateBody = JSON.parse(cleanedJson);
      } else {
        deadBranchTarget.title = idPrefix;
      }
    } catch (parseError) {
      updateBody.title = instruction;
    }
  } else {
    throw new deadBranchTarget("Google Tasks API error: " + idPrefix.message);
  }
  try {
    const patchParams = {
      tasklist: resolvedListId,
      task: resolvedTaskId,
      requestBody: updateBody
    };
    const patchResult = await tasksClient.tasks.patch(patchParams);
    const updatedTask = {
      id: patchResult.data.id,
      title: patchResult.data.title,
      status: patchResult.data.status,
      due: patchResult.data.due
    };
    return updatedTask;
  } catch (patchError) {
    throw new Error("Google Tasks API error: " + patchError.message);
  }
};
const completeTask = async (taskIdPrefix, userId) => await updateTask(taskIdPrefix, "completed", userId);
const taskModuleExports = {
  addTask: addTask,
  listTasks: listTasks,
  deleteTask: deleteTask,
  updateTask: updateTask,
  completeTask: completeTask,
  getTaskLists: getTaskLists,
  setTaskList: setTaskList,
  getTaskList: getTaskList
};
module.exports = taskModuleExports;
