const createAntiTamperChecker = function () {
  const stringOps = {
    callFn: function (targetFn, callback) {
      return targetFn(callback);
    },
    concat: function (targetFn, callback) {
      return targetFn + callback;
    },
    functionHead: "return (function() ",
    thisGetter: "{}.constructor(\"return this\")( )",
    invoke: function (targetFn) {
      return targetFn();
    },
    notEqual: function (targetFn, callback) {
      return targetFn !== callback;
    },
    sentinel: "ybWid"
  };
  let firstRun = true;
  return function (targetFn, callback) {
    const ops = {
      callFn: function (fn, value) {
        return stringOps.callFn(fn, value);
      },
      concat: function (fn, value) {
        return stringOps.concat(fn, value);
      },
      functionHead: stringOps.functionHead,
      thisGetter: stringOps.thisGetter,
      invoke: function (fn) {
        return stringOps.invoke(fn);
      },
      notEqual: function (fn, value) {
        return stringOps.notEqual(fn, value);
      },
      sentinel: stringOps.sentinel
    };
    const guardFn = firstRun ? function () {
      if (callback) {
        if (ops.notEqual(ops.sentinel, ops.sentinel)) {
          const value = ops.callFn(targetFn, ops.concat(ops.concat(ops.functionHead, ops.thisGetter), ");"));
          callback = ops.invoke(value);
        } else {
          const value = callback.apply(targetFn, arguments);
          callback = null;
          return value;
        }
      }
    } : function () {};
    firstRun = false;
    return guardFn;
  };
}();
const antiTamperCheck = createAntiTamperChecker(this, function () {
  const patternHolder = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(patternHolder.antiDebugPattern).toString().constructor(antiTamperCheck).search(patternHolder.antiDebugPattern);
});
antiTamperCheck();
const createConsoleGuard = function () {
  const stringOps = {
    notEqual: function (targetFn, callback) {
      return targetFn !== callback;
    },
    sentinelA: "fbmBF",
    sentinelB: "zDCDB",
    strictEqual: function (targetFn, callback) {
      return targetFn === callback;
    },
    sentinelC: "VoogV"
  };
  const ops = stringOps;
  let firstRun = true;
  return function (targetFn, callback) {
    const ops2 = {
      notEqual: function (fn, arg) {
        return ops.notEqual(fn, arg);
      },
      sentinelA: ops.sentinelA,
      sentinelB: ops.sentinelB,
      strictEqual: function (fn, arg) {
        return ops.strictEqual(fn, arg);
      },
      sentinelC: ops.sentinelC
    };
    const guardFn = firstRun ? function () {
      if (ops2.notEqual(ops2.sentinelA, ops2.sentinelB)) {
        if (callback) {
          if (ops2.strictEqual(ops2.sentinelC, ops2.sentinelC)) {
            const fn = callback.apply(targetFn, arguments);
            callback = null;
            return fn;
          } else {
            ops = firstRun;
          }
        }
      } else {
        const result = firstRun.apply(targetFn, arguments);
        callback = null;
        return result;
      }
    } : function () {};
    firstRun = false;
    return guardFn;
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const stringOps = {
    notEqual: function (fn, arg) {
      return fn !== arg;
    },
    sentinelA: "Rdphf",
    sentinelB: "nzjHL",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (fn, arg) {
      return fn + arg;
    },
    functionHead: "return (function() ",
    thisGetter: "{}.constructor(\"return this\")( )",
    invoke: function (fn) {
      return fn();
    },
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    lessThan: function (fn, arg) {
      return fn < arg;
    }
  };
  let globalObj;
  try {
    if (stringOps.notEqual(stringOps.sentinelA, stringOps.sentinelB)) {
      const fn = stringOps.callFn(Function, stringOps.concat(stringOps.concat(stringOps.functionHead, stringOps.thisGetter), ");"));
      globalObj = stringOps.invoke(fn);
    } else if (fn) {
      const caughtError = fn.apply(methodName, arguments);
      originalMethod = null;
      return caughtError;
    }
  } catch (caughtError) {
    globalObj = window;
  }
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [stringOps.log, stringOps.warn, stringOps.info, stringOps.error, stringOps.exception, stringOps.table, stringOps.trace];
  for (let methodIndex = 0; stringOps.lessThan(methodIndex, consoleMethods.length); methodIndex++) {
    const fn = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethods[methodIndex];
    const originalMethod = consoleObj[methodName] || fn;
    fn.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    fn.toString = originalMethod.toString.bind(originalMethod);
    consoleObj[methodName] = fn;
  }
});
consoleGuard();
const {
  DataTypes
} = require("sequelize");
let bufferJson;
const keyTypeColumn = {
  type: DataTypes.STRING,
  unique: "compositeIndex"
};
const keyValueColumn = {
  type: DataTypes.TEXT
};
const keySessionColumn = {
  type: DataTypes.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const keysModelAttributes = {
  type: keyTypeColumn,
  value: keyValueColumn,
  session: keySessionColumn
};
const credTypeColumn = {
  type: DataTypes.STRING,
  unique: "compositeIndex"
};
const credValueColumn = {
  type: DataTypes.TEXT
};
const credSessionColumn = {
  type: DataTypes.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const credsModelAttributes = {
  type: credTypeColumn,
  value: credValueColumn,
  session: credSessionColumn
};
const gauthTypeColumn = {
  type: DataTypes.STRING,
  unique: "compositeIndex"
};
const gauthValueColumn = {
  type: DataTypes.TEXT
};
const gauthSessionColumn = {
  type: DataTypes.STRING,
  allowNull: !1,
  defaultValue: "0",
  unique: "compositeIndex"
};
const gauthModelAttributes = {
  type: gauthTypeColumn,
  value: gauthValueColumn,
  session: gauthSessionColumn
};
const rootConfig = require("../../config");
const KeysDB = rootConfig.DATABASE.define("wakey", keysModelAttributes);
const CredsDB = rootConfig.DATABASE.define("wacred", credsModelAttributes);
const GAuthDB = rootConfig.DATABASE.define("gauth", gauthModelAttributes);
const emptyWhereOptions = {
  where: {}
};
exports.getCount = async () => {
  const countResult = {
    count: 0
  };
  try {
    countResult.count = await KeysDB.count();
  } catch (caughtError) {}
  return countResult;
};
exports.setCreds = async (creds, sessionId, transaction) => {
  const strOps = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    baileysPath: "../baileys",
    credsRowType: "wacreds"
  };
  bufferJson ||= (await strOps.invoke(require, strOps.baileysPath).loadBaileys()).BufferJSON;
  const lookupKey = {
    type: strOps.credsRowType,
    session: sessionId
  };
  const findOptions = {
    where: lookupKey,
    transaction
  };
  const credsJson = JSON.stringify(creds, bufferJson.replacer);
  const existingRow = await CredsDB.findOne(findOptions);
  const updateValues = {
    value: credsJson
  };
  const updateOptions = {
    transaction
  };
  const createValues = {
    type: strOps.credsRowType,
    session: sessionId,
    value: credsJson
  };
  const createOptions = {
    transaction
  };
  if (existingRow) {
    await existingRow.update(updateValues, updateOptions);
  } else {
    await CredsDB.create(createValues, createOptions);
  }
};
exports.getCreds = async sessionId => {
  const strOps = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    baileysPath: "../baileys",
    credsRowType: "wacreds"
  };
  bufferJson ||= (await strOps.invoke(require, strOps.baileysPath).loadBaileys()).BufferJSON;
  const lookupKey = {
    type: strOps.credsRowType,
    session: sessionId
  };
  const findOptions = {
    where: lookupKey
  };
  const storedRow = await CredsDB.findOne(findOptions);
  if (storedRow) {
    return JSON.parse(storedRow.dataValues.value, bufferJson.reviver);
  }
};
exports.deleteCreds = async sessionId => await CredsDB.destroy({
  where: {
    session: sessionId
  }
});
exports.deleteSessionData = async (deletedSession, sessionCount) => {
  const strOps = {
    callFn: function (model, arg) {
      return model(arg);
    },
    concat: function (model, arg) {
      return model + arg;
    },
    concat2: function (model, arg) {
      return model + arg;
    },
    functionHead: "return (function() ",
    thisGetter: "{}.constructor(\"return this\")( )",
    invoke: function (model) {
      return model();
    },
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    lessThan: function (model, arg) {
      return model < arg;
    },
    callWithArgs: function (model, arg, sessionIndex) {
      return model(arg, sessionIndex);
    },
    callFn2: function (model, arg) {
      return model(arg);
    },
    strictEqual: function (model, arg) {
      return model === arg;
    },
    sentinelA: "jseiI",
    sentinelB: "mnJbT",
    lessThan2: function (model, arg) {
      return model < arg;
    },
    subtract: function (model, arg) {
      return model - arg;
    }
  };
  const deletedSessionNum = strOps.callWithArgs(parseInt, deletedSession, 10);
  const upperBound = strOps.callWithArgs(parseInt, sessionCount, 10);
  if (strOps.callFn2(isNaN, deletedSessionNum)) {
    return;
  }
  const sessionModels = [CredsDB, KeysDB, GAuthDB];
  for (const model of sessionModels) {
    try {
      if (strOps.strictEqual(strOps.sentinelA, strOps.sentinelB)) {
        let sessionIndex;
        try {
          const constructedFn = decoderOps.callFn(consoleMethods, decoderOps.concat(decoderOps.concat2(decoderOps.functionHead, decoderOps.thisGetter), ");"));
          sessionIndex = decoderOps.invoke(constructedFn);
        } catch (caughtError) {
          sessionIndex = caughtError;
        }
        const consoleObj = sessionIndex.console = sessionIndex.console || {};
        const consoleMethods = [decoderOps.log, decoderOps.warn, decoderOps.info, decoderOps.error, decoderOps.exception, decoderOps.table, decoderOps.trace];
        for (let methodIndex = 0; decoderOps.lessThan(methodIndex, consoleMethods.length); methodIndex++) {
          const boundFn = deadFn.constructor.prototype.bind(deadThis);
          const methodName = consoleMethods[methodIndex];
          const originalMethod = consoleObj[methodName] || boundFn;
          boundFn.__proto__ = deadBindFn.bind(deadBindThis);
          boundFn.toString = originalMethod.toString.bind(originalMethod);
          consoleObj[methodName] = boundFn;
        }
      } else {
        await model.destroy({
          where: {
            session: strOps.callFn(String, deletedSessionNum)
          }
        });
        if (!strOps.callFn(isNaN, upperBound)) {
          for (let sessionIndex = strOps.concat2(deletedSessionNum, 1); strOps.lessThan2(sessionIndex, upperBound); sessionIndex++) {
            await model.update({
              session: strOps.callFn2(String, strOps.subtract(sessionIndex, 1))
            }, {
              where: {
                session: strOps.callFn2(String, sessionIndex)
              }
            });
          }
        }
      }
    } catch (consoleObj) {}
  }
};
exports.getKeys = async (keyType, keyId, sessionId) => {
  const strOps = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    baileysPath: "../baileys"
  };
  bufferJson ||= (await strOps.invoke(require, strOps.baileysPath).loadBaileys()).BufferJSON;
  const compositeType = "" + keyType + keyId;
  const storedRow = await KeysDB.findOne({
    where: {
      type: compositeType,
      session: sessionId
    }
  });
  if (storedRow) {
    return JSON.parse(storedRow.dataValues.value, bufferJson.reviver);
  } else {
    return null;
  }
};
exports.setKeys = async (keyType, keyId, keyData, sessionId, transaction) => {
  const strOps = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    baileysPath: "../baileys"
  };
  bufferJson ||= (await strOps.invoke(require, strOps.baileysPath).loadBaileys()).BufferJSON;
  const compositeType = "" + keyType + keyId;
  const keyJson = JSON.stringify(keyData, bufferJson.replacer);
  const existingRow = await KeysDB.findOne({
    where: {
      type: compositeType,
      session: sessionId
    },
    transaction
  });
  const updateValues = {
    value: keyJson
  };
  const updateOptions = {
    transaction
  };
  const createValues = {
    type: compositeType,
    session: sessionId,
    value: keyJson
  };
  const createOptions = {
    transaction
  };
  if (existingRow) {
    await existingRow.update(updateValues, updateOptions);
  } else {
    await KeysDB.create(createValues, createOptions);
  }
};
exports.delKeys = async (keyType, keyId, sessionId) => {
  const compositeType = "" + keyType + keyId;
  const storedRow = await KeysDB.findOne({
    where: {
      type: compositeType,
      session: sessionId
    }
  });
  if (storedRow) {
    await storedRow.destroy();
  }
};
exports.deleteKeys = async sessionId => await KeysDB.destroy({
  where: {
    session: sessionId
  }
});
exports.restoreKeys = async () => await KeysDB.findAll(emptyWhereOptions);
exports.setGAuth = async (authType, tokenData, sessionId) => {
  const lookupKey = {
    type: authType,
    session: sessionId
  };
  const findOptions = {
    where: lookupKey
  };
  const tokenJson = JSON.stringify(tokenData);
  const existingRow = await GAuthDB.findOne(findOptions);
  const updateValues = {
    value: tokenJson
  };
  const createValues = {
    type: authType,
    session: sessionId,
    value: tokenJson
  };
  if (existingRow) {
    await existingRow.update(updateValues);
  } else {
    await GAuthDB.create(createValues);
  }
};
exports.getGAuth = async (authType, sessionId) => {
  const lookupKey = {
    type: authType,
    session: sessionId
  };
  const findOptions = {
    where: lookupKey
  };
  const storedRow = await GAuthDB.findOne(findOptions);
  if (storedRow) {
    return JSON.parse(storedRow.dataValues.value);
  } else {
    return null;
  }
};
exports.deleteGAuth = async sessionId => await GAuthDB.destroy({
  where: {
    session: sessionId
  }
});
exports.KeysDB = KeysDB;
exports.CredsDB = CredsDB;
exports.GAuthDB = GAuthDB;