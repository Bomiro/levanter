const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const GroupStatus = appConfig.DATABASE.define("groupstatus", {
  enabled: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  filter: {
    type: DataTypes.STRING,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
GroupStatus.sync().then(async () => {
  const decoder = {
    isEqual: function (left, right) { return left === right; },
    markerA: "YpszA",
    sessionColumn: "session"
  };
  const decoderAlias = decoder;
  try {
    if (decoderAlias.isEqual(decoderAlias.markerA, decoderAlias.markerA)) {
      const queryInterface = appConfig.DATABASE.getQueryInterface();
      const tableName = GroupStatus.getTableName();
      const columnDef = {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "0"
      };
      if (!(await queryInterface.describeTable(tableName)).session) {
        await queryInterface.addColumn(tableName, decoderAlias.sessionColumn, columnDef);
      }
    } else if (queryInterface) {
      const deadResult = deadFn.apply(deadArg, arguments);
      deadValue = null;
      return deadResult;
    }
  } catch (error) {}
}).catch(() => {});
const splitCsvList = csvString => (csvString || "").split(",").map(item => item.trim()).filter(Boolean);
const setAntiGstatus = async ({
  enabled: enabled,
  filter: filter
}, sessionId = "0") => {
  const decoder = {
    isDefined: function (left, right) { return left !== right; },
    isUndefined: function (left, right) { return left === right; },
    orDefault: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  const whereClause = {
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  let row = await GroupStatus.findOne(query);
  if (row) {
    if (decoderAlias.isDefined(undefined, enabled)) {
      row.enabled = enabled;
    }
    if (decoderAlias.isDefined(undefined, filter)) {
      row.filter = filter;
    }
    await row.save();
  } else {
    row = await GroupStatus.create({
      enabled: decoderAlias.isUndefined(undefined, enabled) || enabled,
      filter: decoderAlias.orDefault(filter, ""),
      session: sessionId
    });
  }
  return row;
};
const getAntiGstatus = async (sessionId = "0") => {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); }
  };
  const whereClause = {
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const defaults = {
    enabled: false,
    filter: ""
  };
  const rowOrDefaults = (await GroupStatus.findOne(query)) || defaults;
  const rowData = rowOrDefaults.dataValues || rowOrDefaults;
  return {
    ...rowData,
    jids: decoder.callFn(splitCsvList, rowData.filter)
  };
};
const addAntiGstatusFilter = async (jidsCsv, sessionId = "0") => {
  const decoder = {
    applyFn: function (fn, arg1) { return fn(arg1); },
    applyFn2: function (fn, arg1) { return fn(arg1); },
    applyFn3: function (fn, arg1) { return fn(arg1); },
    applyFn4: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const newJids = decoder.applyFn(splitCsvList, jidsCsv);
  const current = await decoder.applyFn2(getAntiGstatus, sessionId);
  const currentJids = decoder.applyFn3(splitCsvList, current.filter);
  const mergedJids = Array.from(new Set([...currentJids, ...newJids]));
  return await decoder.applyFn4(setAntiGstatus, {
    filter: mergedJids.join(",")
  }, sessionId);
};
const removeAntiGstatusFilter = async (jidsCsv, sessionId = "0") => {
  const decoder = {
    applyFn: function (fn, arg1) { return fn(arg1); },
    applyFn2: function (fn, arg1) { return fn(arg1); },
    applyFn3: function (fn, arg1) { return fn(arg1); },
    applyFn4: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  const removeSet = new Set(decoder.applyFn(splitCsvList, jidsCsv));
  const current = await decoder.applyFn2(getAntiGstatus, sessionId);
  const remainingJids = decoder.applyFn3(splitCsvList, current.filter).filter(jid => !removeSet.has(jid));
  return await decoder.applyFn4(setAntiGstatus, {
    filter: remainingJids.join(",")
  }, sessionId);
};
exports.setAntiGstatus = setAntiGstatus;
exports.getAntiGstatus = getAntiGstatus;
exports.addAntiGstatusFilter = addAntiGstatusFilter;
exports.removeAntiGstatusFilter = removeAntiGstatusFilter;
