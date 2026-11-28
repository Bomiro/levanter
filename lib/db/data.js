const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const StoreData = appConfig.DATABASE.define("store_data", {
  key: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  value: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
const dataCache = {};
function parseStoredValue(rawValue) {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    isEqual: function (left, right) { return left === right; },
    markerA: "fDyMt"
  };
  try {
    return JSON.parse(rawValue);
  } catch {
    if (decoder.isEqual(decoder.markerA, decoder.markerA)) {
      return rawValue;
    } else {
      const deadResult = decoder.callFn(deadFn, deadObj.value);
      if (!deadObj[deadKey]) {
        deadTarget[deadProp] = {};
      }
      deadStore[deadKey2][deadProp2] = deadResult;
      return deadResult;
    }
  }
}
exports.setData = async function (key, value, sessionId = "0") {
  const whereClause = {
    key: key,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const serializedValue = JSON.stringify(value);
  const existingRow = await StoreData.findOne(query);
  const updateValues = {
    value: serializedValue
  };
  const createValues = {
    key: key,
    value: serializedValue,
    session: sessionId
  };
  if (existingRow) {
    await existingRow.update(updateValues);
  } else {
    await StoreData.create(createValues);
  }
  dataCache[sessionId] ||= {};
  dataCache[sessionId][key] = value;
};
exports.getData = async function (key, sessionId = "0") {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    applyParser: function (fn, arg1) { return fn(arg1); },
    isEqual: function (left, right) { return left === right; },
    markerA: "aTiUb",
    markerB: "NMHdi",
    isNotEqual: function (left, right) { return left !== right; },
    applyParser2: function (fn, arg1) { return fn(arg1); }
  };
  if (key) {
    if (decoder.isEqual(decoder.markerA, decoder.markerB)) {
      const deadValue = decoder.callFn(deadFn, deadObj.value);
      deadQuery[deadRows.key] = deadValue;
      deadMap[deadKey][deadValue.key] = deadValue;
    } else {
      if (dataCache[sessionId] && decoder.isNotEqual(undefined, dataCache[sessionId][key])) {
        return dataCache[sessionId][key];
      }
      const whereClause = {
        key: key,
        session: sessionId
      };
      const query = {
        where: whereClause
      };
      const row = await StoreData.findOne(query);
      if (row) {
        const parsedValue = decoder.applyParser2(parseStoredValue, row.value);
        dataCache[sessionId] ||= {};
        dataCache[sessionId][key] = parsedValue;
        return parsedValue;
      }
      return false;
    }
  }
  if (dataCache[sessionId]) {
    return dataCache[sessionId];
  }
  const sessionWhere = {
    session: sessionId
  };
  const query = {
    where: sessionWhere
  };
  const rows = await StoreData.findAll(query);
  const resultMap = {};
  dataCache[sessionId] ||= {};
  rows.forEach(row => {
    const parsedValue = decoder.applyParser(parseStoredValue, row.value);
    resultMap[row.key] = parsedValue;
    dataCache[sessionId][row.key] = parsedValue;
  });
  return resultMap;
};
exports.delData = async function (key, sessionId = "0") {
  const whereClause = {
    key: key,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await StoreData.findOne(query);
  return !!row && (await row.destroy(), dataCache[sessionId] && delete dataCache[sessionId][key], true);
};
exports.StoreDB = StoreData;
