const appConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Filter = appConfig.DATABASE.define("filter", {
  chat: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  pattern: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: "compositeIndex"
  },
  text: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  regex: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const filterCache = {};
const filterCacheKey = (chatId, sessionId) => "filter-" + chatId + "-" + sessionId;
exports.setFilter = async (chatId, pattern, text, isRegex, sessionId) => {
  const decoder = {
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  delete filterCache[decoder.callFn(filterCacheKey, chatId, sessionId)];
  const whereClause = {
    chat: chatId,
    pattern: pattern,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const existingRow = await Filter.findOne(query);
  const updateValues = {
    chat: chatId,
    pattern: pattern,
    text: text,
    regex: isRegex,
    session: sessionId
  };
  const createValues = {
    chat: chatId,
    pattern: pattern,
    text: text,
    regex: isRegex,
    session: sessionId
  };
  if (existingRow) {
    return await existingRow.update(updateValues);
  } else {
    return await Filter.create(createValues);
  }
};
exports.getFilter = async (chatId, sessionId) => {
  const decoder = {
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    hasKey: function (key, obj) {
      return key in obj;
    }
  };
  const cacheKey = decoder.callFn(filterCacheKey, chatId, sessionId);
  if (decoder.hasKey(cacheKey, filterCache)) {
    return filterCache[cacheKey];
  }
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const rows = await Filter.findAll(query);
  if (rows) {
    filterCache[cacheKey] = rows;
    return rows;
  } else {
    filterCache[cacheKey] = [];
    return [];
  }
};
exports.delFilter = async (chatId, pattern, sessionId) => {
  const decoder = {
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const cacheKey = decoder.callFn(filterCacheKey, chatId, sessionId);
  delete filterCache[cacheKey];
  const whereClause = {
    chat: chatId,
    pattern: pattern,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await Filter.findOne(query);
  return !!row && (await row.destroy());
};
