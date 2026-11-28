const appConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Fake = appConfig.DATABASE.define("fake", {
  chat: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  enabled: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  code: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: "^(1|9944|64|62|7|44|92|48|52|36|60|65|972|33|56|49|38|51)"
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const fakeCache = {};
const fakeCacheKey = (chatId, sessionId) => "fake-" + chatId + "-" + sessionId;
exports.getFake = async function (chatId, sessionId) {
  const decoder = {
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const cacheKey = decoder.callFn(fakeCacheKey, chatId, sessionId);
  if (fakeCache.hasOwnProperty(cacheKey)) {
    return fakeCache[cacheKey];
  }
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await Fake.findOne(query);
  if (row) {
    const rowData = row.dataValues;
    fakeCache[cacheKey] = rowData;
    return rowData;
  }
  fakeCache[cacheKey] = false;
  return false;
};
exports.setFake = async function (chatId, enabled, code, sessionId) {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "yclto",
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callFn2: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  try {
    if (decoder.isNotEqual(decoder.markerA, decoder.markerA)) {
      if (code) {
        const query = sessionId.apply(decoder, arguments);
        deadValue = null;
        return query;
      }
    } else {
      const whereClause = {
        chat: chatId,
        session: sessionId
      };
      const query = {
        where: whereClause
      };
      const existingRow = await Fake.findOne(query);
      if (!existingRow) {
        const createValues = {
          chat: chatId,
          enabled: enabled,
          code: code,
          session: sessionId
        };
        const createdRow = await Fake.create(createValues);
        fakeCache[decoder.callFn(fakeCacheKey, chatId, sessionId)] = createdRow.dataValues;
        return createdRow;
      }
      const updatedRow = await existingRow.update({
        chat: chatId,
        enabled: enabled,
        code: decoder.isNotEqual(undefined, code) ? code : existingRow.dataValues.code,
        session: sessionId
      });
      fakeCache[decoder.callFn2(fakeCacheKey, chatId, sessionId)] = updatedRow.dataValues;
      return updatedRow;
    }
  } catch (error) {
    console.error(error);
  }
};
exports.addCode = async function (chatId, codesCsv, sessionId) {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    invokeFn: function (fn) { return fn(); },
    defaultCodePattern: "^(1|9944|64|62|7|44|92|48|52|36|60|65|972|33|56|49|38|51)",
    isGreater: function (left, right) { return left > right; },
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "MtsJx",
    and: function (left, right) { return left && right; },
    isEqual: function (left, right) { return left === right; },
    markerB: "hzcPc",
    markerC: "gNMrw",
    callFn2: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    isNotEqual2: function (left, right) { return left !== right; },
    markerD: "KHmeN",
    callFn3: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const existingRow = await Fake.findOne(query);
  let codePattern = decoder.defaultCodePattern;
  let enabled = false;
  if (existingRow) {
    codePattern = existingRow.code;
    enabled = existingRow.enabled;
  }
  let existingCodes = [];
  const patternMatch = codePattern.match(/\^\((.*)\)/);
  if (patternMatch) {
    existingCodes = patternMatch[1].split("|");
  }
  const newCodes = codesCsv.split(",").map(code => code.trim()).filter(code => code);
  const hasNegatedExisting = existingCodes.some(code => code.startsWith("!"));
  const hasNegatedNew = newCodes.some(code => code.startsWith("!"));
  const hasPositiveNew = newCodes.some(code => !code.startsWith("!"));
  if (decoder.isGreater(existingCodes.length, 0)) {
    if (decoder.isNotEqual(decoder.markerA, decoder.markerA)) {
      enabled.error(deadValue);
    } else {
      if (decoder.and(hasNegatedExisting, hasPositiveNew)) {
        return null;
      }
      if (decoder.and(!hasNegatedExisting, hasNegatedNew)) {
        return null;
      }
    }
  }
  const mergedPattern = "^(" + [...new Set([...existingCodes, ...newCodes])].join("|") + ")";
  if (existingRow) {
    if (decoder.isEqual(decoder.markerB, decoder.markerC)) {
      const updateValues = deadDecoder.callFn(deadArg, deadDecoder.concat(deadDecoder.concat(deadDecoder.fnPrefix, deadDecoder.fnSuffix), ");"));
      deadResult = deadDecoder.invokeFn(updateValues);
    } else {
      const updateValues = {
        code: mergedPattern
      };
      const updatedRow = await existingRow.update(updateValues);
      fakeCache[decoder.callFn2(fakeCacheKey, chatId, sessionId)] = updatedRow.dataValues;
      return updatedRow;
    }
  }
  {
    if (decoder.isNotEqual2(decoder.markerD, decoder.markerD)) {
      const createValues = deadFn.apply(sessionId, arguments);
      deadValue = null;
      return createValues;
    } else {
      const createValues = {
        chat: chatId,
        enabled: enabled,
        code: mergedPattern,
        session: sessionId
      };
      const createdRow = await Fake.create(createValues);
      fakeCache[decoder.callFn3(fakeCacheKey, chatId, sessionId)] = createdRow.dataValues;
      return createdRow;
    }
  }
};
exports.removeCode = async function (chatId, codesCsv, sessionId) {
  const decoder = {
    isGreater: function (left, right) { return left > right; },
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await Fake.findOne(query);
  if (!row) {
    return;
  }
  let existingCodes = [];
  const patternMatch = row.code.match(/\^\((.*)\)/);
  if (patternMatch) {
    existingCodes = patternMatch[1].split("|");
  }
  const codesToRemove = codesCsv.split(",").map(code => code.trim());
  const remainingCodes = existingCodes.filter(code => !codesToRemove.includes(code));
  const newPattern = decoder.isGreater(remainingCodes.length, 0) ? "^(" + remainingCodes.join("|") + ")" : "";
  const updatedRow = await row.update({
    code: newPattern
  });
  fakeCache[decoder.callFn(fakeCacheKey, chatId, sessionId)] = updatedRow.dataValues;
  return updatedRow;
};
