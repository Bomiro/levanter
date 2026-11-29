const {
  setDb: setDb,
  getDb: getDb
} = require("./db/store");
const botConfig = require("./config");
const expectedCheckerValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerMatch = checkerResult == expectedCheckerValue;
if (isCheckerMatch) {
  exports.setCmd = async (commandValue, {
    message: message,
    type: type
  }, userId) => {
    const helpers = {
      base64Encoding: "base64",
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    const {
      fileSha256: fileHashBuffer
    } = message.message[type];
    const fileHash = fileHashBuffer?.toString(helpers.base64Encoding);
    if (!fileHash) {
      return -1;
    }
    botConfig[userId].db.cmd = {
      ...botConfig[userId].db.cmd,
      [fileHash]: commandValue
    };
    await helpers.callFn(setDb, userId);
  };
  exports.getCmd = async userId => {
    const helpers = {
      callFn: function (hashKey, arg) {
        return hashKey(arg);
      }
    };
    await helpers.callFn(getDb, userId);
    const commands = [];
    for (const hashKey in botConfig[userId].db.cmd) {
      commands.push(botConfig[userId].db.cmd[hashKey]);
    }
    return commands;
  };
  exports.delCmd = async (target, userId) => {
    const helpers = {
      callFn: function (matchingHashes, hashKey) {
        return matchingHashes(hashKey);
      },
      concat: function (matchingHashes, hashKey) {
        return matchingHashes + hashKey;
      },
      concat: function (matchingHashes, hashKey) {
        return matchingHashes + hashKey;
      },
      functionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      invoke: function (matchingHashes) {
        return matchingHashes();
      },
      logMethod: "log",
      warnMethod: "warn",
      infoMethod: "info",
      errorMethod: "error",
      exceptionMethod: "exception",
      tableMethod: "table",
      traceMethod: "trace",
      isLessThan: function (matchingHashes, hashKey) {
        return matchingHashes < hashKey;
      },
      isLooseEqual: function (matchingHashes, hashKey) {
        return matchingHashes == hashKey;
      },
      stringType: "string",
      isEqual: function (matchingHashes, hashKey) {
        return matchingHashes === hashKey;
      },
      markerA: "jvEYo",
      markerB: "QsBHU",
      base64Encoding: "base64"
    };
    if (helpers.isLooseEqual(helpers.stringType, typeof target)) {
      if (helpers.isEqual(helpers.markerA, helpers.markerA)) {
        const matchingHashes = Object.keys(botConfig[userId].db.cmd).filter(hashKey => botConfig[userId].db.cmd[hashKey] === target);
        if (!matchingHashes.length) {
          return -1;
        }
        matchingHashes.forEach(hashKey => delete botConfig[userId].db.cmd[hashKey]);
      } else {
        let fileHash;
        try {
          const globalFactory = deadGlobalRef.callFn(methodName, deadGlobalRef.concat(deadGlobalRef.concat(deadGlobalRef.functionPrefix, deadGlobalRef.returnThisSnippet), ");"));
          fileHash = deadGlobalRef.invoke(globalFactory);
        } catch (caughtError) {
          fileHash = deadGlobal;
        }
        const globalObj = fileHash.console = fileHash.console || {};
        const consoleMethods = [deadGlobalRef.logMethod, deadGlobalRef.warnMethod, deadGlobalRef.infoMethod, deadGlobalRef.errorMethod, deadGlobalRef.exceptionMethod, deadGlobalRef.tableMethod, deadGlobalRef.traceMethod];
        for (let methodIndex = 0; deadGlobalRef.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
          const deadBoundFn = deadFactory.constructor.prototype.bind(deadTarget);
          const deadMethodName = consoleMethods[methodIndex];
          const deadOriginal = globalObj[deadMethodName] || deadBoundFn;
          deadBoundFn.__proto__ = deadBinder.bind(deadThis);
          deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
          globalObj[deadMethodName] = deadBoundFn;
        }
      }
    } else if (helpers.isEqual(helpers.markerB, helpers.markerB)) {
      const fileHash = target?.message?.message?.[target.type]?.fileSha256?.toString(helpers.base64Encoding);
      if (!fileHash) {
        return -1;
      }
      delete botConfig[userId].db.cmd[fileHash];
    } else {
      const deadGuardFn = deadCheck ? function () {
        if (deadGuardFn) {
          const deadResult = deadFn.apply(deadArgs, arguments);
          deadCallback = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return deadGuardFn;
    }
    await helpers.callFn(setDb, userId);
  };
}
exports.phonesList = [{
  manufacturer: "Xiaomi",
  model: "POCO F1"
}, {
  manufacturer: "Xiaomi",
  model: "Redmi 9A"
}, {
  manufacturer: "Xiaomi",
  model: "Xiaomi Mi 4"
}, {
  manufacturer: "Vivo",
  model: "Vivo Y20T"
}, {
  manufacturer: "OnePlus",
  model: "OnePlus 8T"
}, {
  manufacturer: "Realme",
  model: "Realme 8 5G"
}, {
  manufacturer: "Samsung",
  model: "Samsung Galaxy M51"
}];
