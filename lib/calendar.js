const createDevtoolsCheck = function () {
  const checkConfig = {
    notEqual: function (thisArg, guardFn) {
      return thisArg !== guardFn;
    },
    markerA: "LxUkT"
  };
  const config = checkConfig;
  let isFirstCall = true;
  return function (thisArg, callback) {
    if (config.notEqual(config.markerA, config.markerA)) {
      throw new config("Google Calendar API error: " + isFirstCall.message);
    } else {
      const guardFn = isFirstCall ? function () {
        if (callback) {
          const callbackResult = callback.apply(thisArg, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const guardHelpers = {
    isEqual: function (globalFactory, methodIndex) {
      return globalFactory === methodIndex;
    },
    markerA: "YWQnj",
    callFn: function (globalFactory, otherValue) {
      return globalFactory(otherValue);
    },
    concat: function (globalFactory, methodIndex) {
      return globalFactory + methodIndex;
    },
    concat: function (globalFactory, methodIndex) {
      return globalFactory + methodIndex;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (globalFactory) {
      return globalFactory();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (globalFactory, methodIndex) {
      return globalFactory < methodIndex;
    },
    notEqual: function (globalFactory, methodIndex) {
      return globalFactory !== methodIndex;
    },
    markerB: "GBYrI"
  };
  let globalObj;
  try {
    if (guardHelpers.isEqual(guardHelpers.markerA, guardHelpers.markerA)) {
      const globalFactory = guardHelpers.callFn(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"));
      globalObj = guardHelpers.invoke(globalFactory);
    } else {
      const deadResult = consoleMethods.apply(globalFactory, arguments);
      otherValue = null;
      return deadResult;
    }
  } catch (caughtError) {
    globalObj = window;
  }
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (guardHelpers.notEqual(guardHelpers.markerB, guardHelpers.markerB)) {
      throw new consoleObj("Google Calendar API error: " + consoleMethods.message);
    } else {
      const boundNoop = createDevtoolsCheck.constructor.prototype.bind(createDevtoolsCheck);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundNoop;
      boundNoop.__proto__ = createDevtoolsCheck.bind(createDevtoolsCheck);
      boundNoop.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundNoop;
    }
  }
});
devtoolsCheck();
let googleApi;
const googleApisProxy = new Proxy({}, {
  get: (target, prop) => {
    googleApi ??= require("googleapis").google;
    return googleApi[prop];
  }
});
const momentTz = require("moment-timezone");
const {
  refreshUserToken: refreshUserToken
} = require("./google-auth");
const {
  nlpComplete: nlpComplete,
  getDate: getDate
} = require("./index");
const appConfig = require("../config");
const resolveCalendarId = async (idPrefix, userId = "0") => {
  const helpers = {
    hasMinLength: function (event, otherValue) {
      return event >= otherValue;
    },
    callFn: function (event, otherValue) {
      return event(otherValue);
    },
    notAuthorizedMsg: "Not authorized",
    primaryCalendar: "primary",
    isEqual: function (event, otherValue) {
      return event === otherValue;
    },
    isGreaterThan: function (event, otherValue) {
      return event > otherValue;
    }
  };
  if (helpers.hasMinLength(idPrefix.length, 20)) {
    return idPrefix;
  }
  const auth = await helpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(helpers.notAuthorizedMsg);
  }
  const calendarOptions = {
    version: "v3",
    auth: auth
  };
  const calendarClient = googleApisProxy.calendar(calendarOptions);
  const matchingEvents = (await calendarClient.events.list({
    calendarId: helpers.primaryCalendar,
    timeMin: new Date().toISOString(),
    singleEvents: true,
    maxResults: 250
  })).data.items.filter(event => event.id.startsWith(idPrefix));
  if (helpers.isEqual(1, matchingEvents.length)) {
    return matchingEvents[0].id;
  }
  if (helpers.isGreaterThan(matchingEvents.length, 1)) {
    throw new Error("Multiple events match \"" + idPrefix + "\":\n" + matchingEvents.map(event => event.summary + " (" + event.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  return idPrefix;
};
const addCalendarEvent = async (userInput, userId) => {
  const helpers = {
    callFn: function (cleanedText, parseError) {
      return cleanedText(parseError);
    },
    concat: function (cleanedText, parseError) {
      return cleanedText + parseError;
    },
    concat: function (cleanedText, parseError) {
      return cleanedText + parseError;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (cleanedText) {
      return cleanedText();
    },
    notAuthorizedMsg: "Not authorized. Use \"gauth\" to authenticate.",
    utcTimezone: "UTC",
    callWithArgs: function (cleanedText, parseError, thirdArg) {
      return cleanedText(parseError, thirdArg);
    },
    concat: function (cleanedText, parseError) {
      return cleanedText + parseError;
    },
    parseFailPrefix: "Failed to parse AI response. Body: ",
    invalidDateMsg: "Invalid date extracted by AI",
    hourUnit: "hour",
    isEqual: function (cleanedText, parseError) {
      return cleanedText === parseError;
    },
    markerA: "XDFkV",
    markerB: "erWXx",
    primaryCalendar: "primary",
    dateTimeFormat: "YYYY-MM-DD HH:mm:ss",
    markerC: "kLCgU"
  };
  const auth = await helpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(helpers.notAuthorizedMsg);
  }
  const [currentDate, currentTimeText] = helpers.invoke(getDate);
  const timezone = appConfig.TIMEZONE || process.env.TZ || helpers.utcTimezone;
  const extractPrompt = "You are a helpful assistant that extracts event details from natural language.\nCurrent local time: " + currentTimeText + " (" + new Date(currentDate).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nExtract the event summary and the start date/time. Keep the summary in the user's original language.\nRespond ONLY with a JSON object: {\"summary\": \"string\", \"start\": \"ISO8601 string\"}.\nIf you cannot determine the date, respond ONLY with {\"error\": \"Could not understand the date\"}.";
  const aiResponse = await helpers.callWithArgs(nlpComplete, extractPrompt + "\n\nUser input: \"" + userInput + "\"", userId);
  let parsedEvent;
  try {
    const cleanedText = aiResponse.data.replace(/```json/g, "").replace(/```/g, "").trim();
    parsedEvent = JSON.parse(cleanedText);
  } catch (parseError) {
    throw new Error(helpers.concat(helpers.parseFailPrefix, aiResponse.data));
  }
  if (parsedEvent.error) {
    throw new Error(parsedEvent.error);
  }
  const calendarOptions = {
    version: "v3",
    auth: auth
  };
  const calendarClient = googleApisProxy.calendar(calendarOptions);
  const startMoment = momentTz.tz(parsedEvent.start, timezone);
  if (!startMoment.isValid()) {
    throw new Error(helpers.invalidDateMsg);
  }
  const endMoment = helpers.callFn(momentTz, startMoment).add(1, helpers.hourUnit);
  const eventBody = {
    summary: parsedEvent.summary,
    start: {
      dateTime: startMoment.format(),
      timeZone: timezone
    },
    end: {
      dateTime: endMoment.format(),
      timeZone: timezone
    }
  };
  try {
    if (helpers.isEqual(helpers.markerA, helpers.markerB)) {
      const insertParams = deadGlobalRef.callFn(deadThisArg, deadGlobalRef.concat(deadGlobalRef.concat(deadGlobalRef.functionPrefix, deadGlobalRef.returnThisSnippet), ");"));
      deadGlobalResult = deadGlobalRef.invoke(insertParams);
    } else {
      const insertParams = {
        calendarId: helpers.primaryCalendar,
        requestBody: eventBody
      };
      const insertedEvent = await calendarClient.events.insert(insertParams);
      return {
        id: insertedEvent.data.id,
        link: insertedEvent.data.htmlLink,
        summary: insertedEvent.data.summary,
        start: momentTz.tz(insertedEvent.data.start.dateTime, timezone).format(helpers.dateTimeFormat)
      };
    }
  } catch (caughtError) {
    if (helpers.isEqual(helpers.markerC, helpers.markerC)) {
      throw new Error("Google Calendar API error: " + caughtError.message);
    } else {
      deadThisArg = deadGlobalResult;
    }
  }
};
const listCalendarEvents = async (timeMax = null, userId = "0") => {
  const helpers = {
    callFn: function (fn, listResult) {
      return fn(listResult);
    },
    notAuthorizedMsg: "Not authorized. Use \"gauth\" to authenticate.",
    primaryCalendar: "primary",
    startTimeOrder: "startTime",
    isEqual: function (fn, listResult) {
      return fn === listResult;
    },
    markerA: "EuLKW",
    markerB: "xzQMj",
    utcTimezone: "UTC"
  };
  const auth = await helpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(helpers.notAuthorizedMsg);
  }
  const calendarOptions = {
    version: "v3",
    auth: auth
  };
  const calendarClient = googleApisProxy.calendar(calendarOptions);
  const listParams = {
    calendarId: helpers.primaryCalendar,
    timeMin: new Date().toISOString(),
    maxResults: 50,
    singleEvents: true,
    orderBy: helpers.startTimeOrder
  };
  if (timeMax) {
    listParams.timeMax = timeMax;
  }
  try {
    if (helpers.isEqual(helpers.markerA, helpers.markerB)) {
      const listResult = calendarClient ? function () {
        if (listResult) {
          const deadResult = deadThisArg.apply(deadArgs, arguments);
          deadCallback = null;
          return deadResult;
        }
      } : function () {};
      event = false;
      return listResult;
    } else {
      const listResult = await calendarClient.events.list(listParams);
      const timezone = appConfig.TIMEZONE || process.env.TZ || helpers.utcTimezone;
      return listResult.data.items.map(event => ({
        id: event.id,
        summary: event.summary,
        start: momentTz.tz(event.start.dateTime || event.start.date, timezone).format("YYYY-MM-DD HH:mm:ss"),
        link: event.htmlLink
      }));
    }
  } catch (event) {
    throw new Error("Google Calendar API error: " + event.message);
  }
};
const deleteCalendarEvent = async (eventIdPrefix, userId = "0") => {
  const helpers = {
    callWithArgs: function (deleteParams, deadCallback, caughtError) {
      return deleteParams(deadCallback, caughtError);
    },
    callFn: function (deleteParams, deadCallback) {
      return deleteParams(deadCallback);
    },
    notAuthorizedMsg: "Not authorized. Use \"gauth\" to authenticate.",
    isEqual: function (deleteParams, deadCallback) {
      return deleteParams === deadCallback;
    },
    markerA: "qTReK",
    primaryCalendar: "primary"
  };
  const resolvedEventId = await helpers.callWithArgs(resolveCalendarId, eventIdPrefix, userId);
  const auth = await helpers.callFn(refreshUserToken, userId);
  if (!auth) {
    throw new Error(helpers.notAuthorizedMsg);
  }
  const calendarOptions = {
    version: "v3",
    auth: auth
  };
  const calendarClient = googleApisProxy.calendar(calendarOptions);
  try {
    if (helpers.isEqual(helpers.markerA, helpers.markerA)) {
      const deleteParams = {
        calendarId: helpers.primaryCalendar,
        eventId: resolvedEventId
      };
      await calendarClient.events.delete(deleteParams);
      return true;
    } else if (helpers) {
      const deadResult = calendarClient.apply(deleteParams, arguments);
      deadCallback = null;
      return deadResult;
    }
  } catch (caughtError) {
    throw new Error("Google Calendar API error: " + caughtError.message);
  }
};
const calendarExports = {
  addCalendarEvent: addCalendarEvent,
  listCalendarEvents: listCalendarEvents,
  deleteCalendarEvent: deleteCalendarEvent,
  resolveCalendarId: resolveCalendarId
};
module.exports = calendarExports;
