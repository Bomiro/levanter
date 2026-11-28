const antiDebugFactory = function () {
  const guardTable = {
    isNotEqual: function (queryOptions, dbRow) {
      return queryOptions !== dbRow;
    },
    decoyA: "LdFrd",
    decoyB: "ZZInS",
    decoyC: "tGUDw"
  };
  const sessionId = guardTable;
  let whereClause = true;
  return function (queryOptions, dbRow) {
    const helpers = {
      isNotEqualFn: function (findOptions, msgRow) {
        return sessionId.isNotEqual(findOptions, msgRow);
      },
      decoyRefA: sessionId.decoyA,
      decoyRefB: sessionId.decoyB
    };
    if (sessionId.isNotEqual(sessionId.decoyC, sessionId.decoyC)) {
      if (queryOptions) {
        const findOptions = findOptions.apply(msgRow, arguments);
        msgStats = null;
        return findOptions;
      }
    } else {
      const findOptions = whereClause ? function () {
        if (dbRow) {
          if (helpers.isNotEqualFn(helpers.decoyRefA, helpers.decoyRefB)) {
            const msgRow = dbRow.apply(queryOptions, arguments);
            dbRow = null;
            return msgRow;
          } else {
            const lookupWhere = whereClause.apply(queryOptions, arguments);
            dbRow = null;
            return lookupWhere;
          }
        }
      } : function () {};
      whereClause = false;
      return findOptions;
    }
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const sessionId = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(sessionId.stackPattern).toString().constructor(antiDebugGuard).search(sessionId.stackPattern);
});
antiDebugGuard();
const {
  DataTypes: DataTypes
} = require("sequelize");
const rootConfig = require("../../config");
const utils = require("../utils");
const runtimeConfig = require("../config");
const Db = rootConfig.DATABASE.define("db", {
  db: {
    type: DataTypes.TEXT,
    defaultValue: "{}"
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.setDb = async sessionId => {
  const whereClause = {
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const dbRow = await Db.findOne(queryOptions);
  if (dbRow) {
    await dbRow.update({
      db: JSON.stringify(runtimeConfig[sessionId].db),
      session: sessionId
    });
  } else {
    await Db.create({
      db: JSON.stringify(runtimeConfig[sessionId].db),
      session: sessionId
    });
  }
};
exports.getDb = async sessionId => {
  const whereClause = {
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const dbRow = await Db.findOne(queryOptions);
  if (dbRow) {
    runtimeConfig[sessionId].db = JSON.parse(dbRow.db);
  }
  return runtimeConfig[sessionId].db;
};
const gidField = {
  type: DataTypes.STRING,
  allowNull: false
};
const uidField = {
  type: DataTypes.STRING,
  allowNull: false
};
const dataField = {
  type: DataTypes.TEXT,
  allowNull: false,
  defaultValue: "{}"
};
const msgColumns = {
  gid: gidField,
  uid: uidField,
  data: dataField
};
const Msg = rootConfig.DATABASE.define("msg", msgColumns);
const sortByTotal = statsMap => {
  const sortedStats = {};
  const sortedKeys = Object.keys(statsMap).sort((statKey, otherStat) => statsMap[otherStat].total - statsMap[statKey].total);
  for (const statKey of sortedKeys) {
    sortedStats[statKey] = statsMap[statKey];
  }
  return sortedStats;
};
function accumulateMsgStats(statsObj, existingData, msgType, userName) {
  const callHelpers = {
    isEqual: function (lookupWhere, groupRows) {
      return lookupWhere === groupRows;
    },
    extendedType: "extended",
    textType: "text",
    addFn: function (lookupWhere, groupRows) {
      return lookupWhere + groupRows;
    }
  };
  const helpersAlias = callHelpers;
  msgType = helpersAlias.isEqual(helpersAlias.extendedType, msgType) ? helpersAlias.textType : msgType;
  const timestampMs = Date.now();
  const defaultStats = {
    name: userName,
    time: timestampMs,
    total: 0,
    items: {}
  };
  let mergedStats = defaultStats;
  if (existingData) {
    mergedStats = {
      ...msgStats,
      ...JSON.parse(existingData)
    };
  }
  mergedStats.time = timestampMs;
  mergedStats.name = userName;
  mergedStats.items[msgType] = helpersAlias.addFn(mergedStats.items[msgType] || 0, 1);
  mergedStats.total++;
  Object.assign(statsObj, mergedStats);
}
exports.setMsgs = async function (groupId, userId, msgType, userName) {
  const helpers = {
    callFn: function (lookupWhere, groupRows, userStats, statsAccumulator, entryUid) {
      return lookupWhere(groupRows, userStats, statsAccumulator, entryUid);
    }
  };
  const whereClause = {
    gid: groupId,
    uid: userId
  };
  const queryOptions = {
    where: whereClause
  };
  const msgRow = await Msg.findOne(queryOptions);
  const msgStats = {};
  helpers.callFn(accumulateMsgStats, msgStats, msgRow?.data, msgType, userName);
  if (msgRow) {
    await msgRow.update({
      gid: groupId,
      uid: userId,
      data: JSON.stringify(msgStats)
    });
  } else {
    await Msg.create({
      gid: groupId,
      uid: userId,
      data: JSON.stringify(msgStats)
    });
  }
};
exports.getMsgs = async function (groupId, userId) {
  const helpers = {
    stackPattern2: "(((.+)+)+)+$",
    andFn: function (groupWhere, queryOptions) {
      return groupWhere && queryOptions;
    },
    isNotEqual2: function (groupWhere, queryOptions) {
      return groupWhere !== queryOptions;
    },
    decoyD: "eSezG",
    decoyE: "ufeNX",
    lessThanFn: function (groupWhere, queryOptions) {
      return groupWhere < queryOptions;
    },
    callFn2: function (groupWhere, queryOptions) {
      return groupWhere(queryOptions);
    }
  };
  if (helpers.andFn(groupId, !userId)) {
    if (helpers.isNotEqual2(helpers.decoyD, helpers.decoyE)) {
      const groupWhere = {
        gid: groupId
      };
      const queryOptions = {
        where: groupWhere
      };
      const groupRows = await Msg.findAll(queryOptions);
      if (helpers.lessThanFn(groupRows.length, 1)) {
        return false;
      }
      const userStats = groupRows.reduce((statsAccumulator, {
        uid: entryUid,
        data: entryData
      }) => {
        statsAccumulator[entryUid] = JSON.parse(entryData);
        return statsAccumulator;
      }, {});
      return helpers.callFn2(sortByTotal, userStats);
    } else {
      return sessionId.toString().search(deadRef.stackPattern2).toString().constructor(whereClause).search(deadRef.stackPattern2);
    }
  }
  const userWhere = {
    gid: groupId,
    uid: userId
  };
  const queryOptions2 = {
    where: userWhere
  };
  const msgRow = await Msg.findOne(queryOptions2);
  return !!msgRow && JSON.parse(msgRow.data);
};
exports.delMsgs = async function (groupId, userId) {
  const whereClause = {
    gid: groupId,
    uid: userId
  };
  const queryOptions = {
    where: whereClause
  };
  const msgRow = await Msg.findOne(queryOptions);
  return !!msgRow && (await msgRow.destroy());
};
exports.getName = async (groupId, userId, sessionKey) => {
  const callHelpers = {
    callFn3: function (whereClause, queryOptions) {
      return whereClause(queryOptions);
    },
    concatFn: function (msgRow, msgRow) {
      return msgRow + msgRow;
    },
    returnPrefix: "return (function() ",
    returnSuffix: "{}.constructor(\"return this\")( )",
    andFn2: function (msgRow, msgRow) {
      return msgRow && msgRow;
    },
    andFn3: function (msgRow, msgRow) {
      return msgRow && msgRow;
    },
    isEqual2: function (msgRow, msgRow) {
      return msgRow === msgRow;
    },
    decoyF: "eWHBR"
  };
  if (callHelpers.andFn2(!groupId, !userId)) {
    return "";
  }
  if (callHelpers.andFn2(!userId, groupId)) {
    return (await runtimeConfig[sessionKey].fetchGroupMetadata(groupId)).subject;
  }
  if (callHelpers.andFn3(userId, !groupId)) {
    if (callHelpers.isEqual2(callHelpers.decoyF, callHelpers.decoyF)) {
      const whereClause = {
        uid: userId
      };
      const queryOptions = {
        where: whereClause
      };
      const msgRow = await Msg.findOne(queryOptions);
      if (msgRow) {
        return JSON.parse(msgRow.data).name;
      } else {
        return "";
      }
    } else {
      groupId = deadRef2.callFn3(userId, deadRef2.concatFn(deadRef2.concatFn(deadRef2.returnPrefix, deadRef2.returnSuffix), ");"))();
    }
  }
  return (await exports.getMsgs(groupId, userId)).name;
};
exports.resetMsgs = async (groupId, userId) => {
  const callHelpers = {
    andFn4: function (groupWhere, queryOptions) {
      return groupWhere && queryOptions;
    }
  };
  const helpersAlias = callHelpers;
  if (helpersAlias.andFn4(groupId, !userId)) {
    const groupWhere = {
      gid: groupId
    };
    const queryOptions = {
      where: groupWhere
    };
    const msgRows = await Msg.findAll(queryOptions);
    for (const msgRow of msgRows) {
      await msgRow.destroy();
    }
    return 1;
  }
  const userWhere = {
    gid: groupId,
    uid: userId
  };
  const queryOptions2 = {
    where: userWhere
  };
  const msgRow2 = await Msg.findOne(queryOptions2);
  if (!msgRow2) {
    return false;
  }
  await msgRow2.destroy();
};
const envField = {
  type: DataTypes.TEXT,
  defaultValue: "{}"
};
const pluginsField = {
  type: DataTypes.TEXT,
  allowNull: false,
  defaultValue: "{}"
};
const sessionField = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0"
};
const configColumns = {
  env: envField,
  plugins: pluginsField,
  session: sessionField
};
const Config = rootConfig.DATABASE.define("config", configColumns);
exports.setConfig = async sessionId => {
  const whereClause = {
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const configRow = await Config.findOne(queryOptions);
  const updateData = {
    session: sessionId,
    plugins: "{}"
  };
  const createData = {
    session: sessionId,
    plugins: "{}"
  };
  if (configRow) {
    return await configRow.update(updateData);
  } else {
    await Config.create(createData);
    return false;
  }
};
exports.getConfig = async sessionId => !!(await Config.findOne({
  where: {
    session: sessionId
  }
}));
const nameField = {
  type: DataTypes.STRING
};
const jidField = {
  type: DataTypes.STRING,
  allowNull: false
};
const sessionField2 = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0"
};
const vcfColumns = {
  name: nameField,
  jid: jidField,
  session: sessionField2
};
const Vcf = rootConfig.DATABASE.define("vcf", vcfColumns);
exports.setContact = async (contacts, sessionId) => {
  for (const contact of contacts) {
    const {
      name: contactName,
      jid: contactJid
    } = contact;
    const contactRow = await Vcf.findOne({
      where: {
        jid: contactJid,
        session: sessionId
      }
    });
    const updateData = {
      name: contactName,
      jid: contactJid,
      session: sessionId
    };
    const createData = {
      name: contactName,
      jid: contactJid,
      session: sessionId
    };
    if (contactRow) {
      await contactRow.update(updateData);
    } else {
      await Vcf.create(createData);
    }
  }
  return contacts;
};
exports.getContact = async (jid, sessionId) => {
  const callHelpers = {
    isNotEqual3: function (jidWhere, queryOptions) {
      return jidWhere !== queryOptions;
    },
    allKeyword: "all"
  };
  const helpersAlias = callHelpers;
  if (jid && helpersAlias.isNotEqual3(helpersAlias.allKeyword, jid)) {
    const jidWhere = {
      jid: jid,
      session: sessionId
    };
    const queryOptions = {
      where: jidWhere
    };
    return await Vcf.findOne(queryOptions);
  }
  const sessionWhere = {
    session: sessionId
  };
  const queryOptions2 = {
    where: sessionWhere
  };
  return await Vcf.findAll(queryOptions2);
};
exports.delContact = async (jid, sessionId) => {
  const callHelpers = {
    isEqual3: function (statsAccumulator, entryUid) {
      return statsAccumulator === entryUid;
    },
    allKeyword2: "all"
  };
  const helpersAlias = callHelpers;
  const sessionWhere = {
    session: sessionId
  };
  const queryOptions = {
    where: sessionWhere
  };
  if (helpersAlias.isEqual3(helpersAlias.allKeyword2, jid)) {
    await Vcf.destroy(queryOptions);
    return true;
  }
  const jidWhere = {
    jid: jid,
    session: sessionId
  };
  const queryOptions2 = {
    where: jidWhere
  };
  const contactRow = await Vcf.findOne(queryOptions2);
  return !!contactRow && (await contactRow.destroy(), true);
};
