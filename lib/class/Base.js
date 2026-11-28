var createDebuggerTrap = function () {
  var helpers = {
    isEqual: function (context, callback) {
      return context === callback;
    },
    firstMarker: "XFdEx",
    secondMarker: "MJcYz",
    isNotEqual: function (context, callback) {
      return context !== callback;
    },
    thirdMarker: "mEAZw"
  };
  var helpersRef = helpers;
  var isFirstCall = true;
  return function (context, callback) {
    var guardedFn = isFirstCall ? function () {
      if (helpersRef.isEqual(helpersRef.firstMarker, helpersRef.secondMarker)) {
        if (context) {
          var trapResult = p.apply(trapResult, arguments);
          guardResult = null;
          return trapResult;
        }
      } else if (callback) {
        if (helpersRef.isNotEqual(helpersRef.thirdMarker, helpersRef.thirdMarker)) {
          var guardResult = isFirstCall.apply(context, arguments);
          callback = null;
          return guardResult;
        } else {
          var callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedFn;
  };
}();
var debuggerTrap = createDebuggerTrap(this, function () {
  var patternHolder = {
    debuggerPattern: "(((.+)+)+)+$"
  };
  return debuggerTrap.toString().search(patternHolder.debuggerPattern).toString().constructor(debuggerTrap).search(patternHolder.debuggerPattern);
});
debuggerTrap();
var createConsoleGuard = function () {
  var helpers = {
    isNotEqual: function (context, callback) {
      return context !== callback;
    },
    marker: "wOxgw"
  };
  var helpersRef = helpers;
  var isFirstCall = true;
  return function (context, callback) {
    if (helpersRef.isNotEqual(helpersRef.marker, helpersRef.marker)) {
      return helpers;
    } else {
      var guardedFn = isFirstCall ? function () {
        if (callback) {
          var callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardedFn;
    }
  };
}();
var consoleGuard = createConsoleGuard(this, function () {
  var guardHelpers = {
    stepOrder: "5|1|0|3|2|4",
    isNotEqual: function (leftOperand, caughtError) {
      return leftOperand !== caughtError;
    },
    firstMarker: "OTXwi",
    secondMarker: "soHtX",
    callFunction: function (leftOperand, caughtError) {
      return leftOperand(caughtError);
    },
    concat: function (leftOperand, caughtError) {
      return leftOperand + caughtError;
    },
    joinStrings: function (leftOperand, caughtError) {
      return leftOperand + caughtError;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    invoke: function (leftOperand) {
      return leftOperand();
    },
    isEqual: function (leftOperand, caughtError) {
      return leftOperand === caughtError;
    },
    windowMarker: "rOjFL",
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    isLessThan: function (leftOperand, caughtError) {
      return leftOperand < caughtError;
    },
    methodStepOrder: "1|4|2|0|3|5"
  };
  var globalObject;
  try {
    if (guardHelpers.isNotEqual(guardHelpers.firstMarker, guardHelpers.secondMarker)) {
      var globalGetter = guardHelpers.callFunction(Function, guardHelpers.concat(guardHelpers.joinStrings(guardHelpers.returnFunctionPrefix, guardHelpers.returnThisSuffix), ");"));
      globalObject = guardHelpers.invoke(globalGetter);
    } else {
      globalGetter = consoleObject;
    }
  } catch (caughtError) {
    if (guardHelpers.isEqual(guardHelpers.windowMarker, guardHelpers.windowMarker)) {
      globalObject = window;
    } else {
      var stepList = guardHelpers.stepOrder.split("|");
      var stepCursor = 0;
      while (true) {
        switch (stepList[stepCursor++]) {
          case "0":
            var firstConsoleRef = caughtError[methodKey] || boundConsoleFn;
            continue;
          case "1":
            var methodKey = methodName[leftOperand];
            continue;
          case "2":
            boundConsoleFn.toString = firstConsoleRef.toString.bind(firstConsoleRef);
            continue;
          case "3":
            boundConsoleFn.__proto__ = v.bind(stepList);
            continue;
          case "4":
            stepCursor[methodKey] = boundConsoleFn;
            continue;
          case "5":
            var boundConsoleFn = boundMethod.constructor.prototype.bind(originalMethod);
            continue;
        }
        break;
      }
    }
  }
  var consoleObject = globalObject.console = globalObject.console || {};
  var consoleMethods = [guardHelpers.log, guardHelpers.warn, guardHelpers.info, guardHelpers.error, guardHelpers.exception, guardHelpers.table, guardHelpers.trace];
  for (var methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    var methodSteps = guardHelpers.methodStepOrder.split("|");
    var stepIndex = 0;
    while (true) {
      switch (methodSteps[stepIndex++]) {
        case "0":
          boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
          continue;
        case "1":
          var boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
          continue;
        case "2":
          var originalMethod = consoleObject[methodName] || boundMethod;
          continue;
        case "3":
          boundMethod.toString = originalMethod.toString.bind(originalMethod);
          continue;
        case "4":
          var methodName = consoleMethods[methodIndex];
          continue;
        case "5":
          consoleObject[methodName] = boundMethod;
          continue;
      }
      break;
    }
  }
});
consoleGuard();
"use strict";
class Base {
  constructor(client) {
    var clientProperty = {
      clientKey: "client"
    };
    var propertyDescriptor = {
      get: () => client
    };
    Object.defineProperty(this, clientProperty.clientKey, propertyDescriptor);
  }
  _clone() {
    return Object.assign(Object.create(this), this);
  }
  _patch(messageData) {
    return messageData;
  }
}
module.exports = Base;
