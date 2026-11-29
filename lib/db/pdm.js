const {
  DataTypes: DataTypes,
  Sequelize: Sequelize,
  Op: Op
} = require("sequelize");
const path = require("path");
const rootConfig = require("../../config");
const pdmCache = {};
const Pdm = rootConfig.DATABASE.define("pdm", {
  chat: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  enabled: {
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
const pdmCacheKey = (consoleGuardTable, guardTable) => "pdm-" + consoleGuardTable + guardTable;
exports.getPdm = async function (chatId, sessionId) {
  const callHelpers = {
    callFn: function (findOptions, groupMentionRow, caughtError) {
      return findOptions(groupMentionRow, caughtError);
    }
  };
  const cacheKey = callHelpers.callFn(pdmCacheKey, chatId, sessionId);
  if (pdmCache.hasOwnProperty(cacheKey)) {
    return pdmCache[cacheKey];
  }
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const pdmRow = await Pdm.findOne(queryOptions);
  const pdmEnabled = !!pdmRow && pdmRow.dataValues?.enabled;
  pdmCache[cacheKey] = pdmEnabled;
  return pdmEnabled;
};
exports.setPdm = async function (chatId, enabledValue, session) {
  const helpers = {
    isOn: function (pdmEnabled, findOptions) {
      return pdmEnabled == findOptions;
    },
    isOn2: function (pdmEnabled, findOptions) {
      return pdmEnabled == findOptions;
    },
    callFn2: function (pdmEnabled, findOptions, groupMentionRow) {
      return pdmEnabled(findOptions, groupMentionRow);
    },
    isOn3: function (pdmEnabled, findOptions) {
      return pdmEnabled == findOptions;
    }
  };
  const whereClause = {
    chat: chatId,
    session: session
  };
  const queryOptions = {
    where: whereClause
  };
  const pdmRow = await Pdm.findOne(queryOptions);
  if (pdmRow) {
    await pdmRow.update({
      chat: chatId,
      enabled: helpers.isOn("on", enabledValue),
      session: session
    });
  } else {
    await Pdm.create({
      chat: chatId,
      enabled: helpers.isOn2("on", enabledValue),
      session: session
    });
  }
  pdmCache[helpers.callFn2(pdmCacheKey, chatId, session)] = helpers.isOn3("on", enabledValue);
};
const actionField = {
  type: DataTypes.STRING,
  allowNull: false
};
const enabledField = {
  type: DataTypes.BOOLEAN,
  allowNull: false
};
const filterField = {
  type: DataTypes.STRING,
  allowNull: false
};
const sessionField = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0"
};
const groupMentionColumns = {
  action: actionField,
  enabled: enabledField,
  filter: filterField,
  session: sessionField
};
const GroupMention = rootConfig.DATABASE.define("groupmention", groupMentionColumns);
GroupMention.sync().then(async () => {
  const callHelpers = {
    callFn3: function (chatId, queryInterface) {
      return chatId(queryInterface);
    },
    concatFn: function (chatId, queryInterface) {
      return chatId + queryInterface;
    },
    concatFn2: function (chatId, queryInterface) {
      return chatId + queryInterface;
    },
    returnPrefix: "return (function() ",
    returnSuffix: "{}.constructor(\"return this\")( )",
    isEqual: function (chatId, queryInterface) {
      return chatId === queryInterface;
    },
    decoyA: "yXUMK",
    decoyB: "cjikf",
    sessionColumn: "session"
  };
  try {
    if (callHelpers.isEqual(callHelpers.decoyA, callHelpers.decoyB)) {
      chatId = deadRef.callFn3(queryInterface, deadRef.concatFn(deadRef.concatFn2(deadRef.returnPrefix, deadRef.returnSuffix), ");"))();
    } else {
      const queryInterface = rootConfig.DATABASE.getQueryInterface();
      const tableName = GroupMention.getTableName();
      const sessionColumnDef = {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "0"
      };
      if (!(await queryInterface.describeTable(tableName)).session) {
        await queryInterface.addColumn(tableName, callHelpers.sessionColumn, sessionColumnDef);
      }
    }
  } catch (caughtError) {}
}).catch(() => {});
const setGroupMention = async ({
  action: groupAction,
  enabled: groupEnabled,
  filter: groupFilter
}, sessionId = "0") => {
  const callHelpers = {
    isDefined: function (whereClause, findOptions) {
      return whereClause !== findOptions;
    },
    isDefined2: function (whereClause, findOptions) {
      return whereClause !== findOptions;
    },
    orFn: function (whereClause, findOptions) {
      return whereClause || findOptions;
    },
    deleteAction: "delete",
    isUndefined: function (whereClause, findOptions) {
      return whereClause === findOptions;
    },
    orFn2: function (whereClause, findOptions) {
      return whereClause || findOptions;
    },
    isNotEqual: function (whereClause, findOptions) {
      return whereClause !== findOptions;
    },
    decoyC: "VluYp",
    decoyD: "GLmkS"
  };
  const helpersAlias = callHelpers;
  try {
    const whereClause = {
      session: sessionId
    };
    const findOptions = {
      where: whereClause
    };
    let groupMentionRow = await GroupMention.findOne(findOptions);
    if (groupMentionRow) {
      if (helpersAlias.isDefined(undefined, groupAction)) {
        groupMentionRow.action = groupAction;
      }
      if (helpersAlias.isDefined(undefined, groupEnabled)) {
        groupMentionRow.enabled = groupEnabled;
      }
      if (helpersAlias.isDefined2(undefined, groupFilter)) {
        groupMentionRow.filter = groupFilter;
      }
      await groupMentionRow.save();
    } else {
      groupMentionRow = await GroupMention.create({
        action: helpersAlias.orFn(groupAction, helpersAlias.deleteAction),
        enabled: helpersAlias.isUndefined(undefined, groupEnabled) || groupEnabled,
        filter: helpersAlias.orFn2(groupFilter, ""),
        session: sessionId
      });
    }
    return groupMentionRow;
  } catch (caughtError) {
    if (helpersAlias.isNotEqual(helpersAlias.decoyC, helpersAlias.decoyD)) {
      throw caughtError;
    } else {
      const deadFn = groupAction.apply(groupEnabled, arguments);
      groupFilter = null;
      return deadFn;
    }
  }
};
exports.setGroupMention = setGroupMention;
const getGroupMention = async (sessionId = "0") => {
  const helpers = {
    isEqual2: function (whereClause, findOptions) {
      return whereClause === findOptions;
    },
    decoyE: "vSaxn",
    deleteAction2: "delete"
  };
  const helpersAlias = helpers;
  try {
    if (helpersAlias.isEqual2(helpersAlias.decoyE, helpersAlias.decoyE)) {
      const whereClause = {
        session: sessionId
      };
      const findOptions = {
        where: whereClause
      };
      const defaultRow = {
        action: helpersAlias.deleteAction2,
        enabled: false,
        filter: ""
      };
      return (await GroupMention.findOne(findOptions)) || defaultRow;
    } else if (sessionId) {
      const caughtError = findOptions.apply(defaultRow, arguments);
      findOptions = null;
      return caughtError;
    }
  } catch (groupMentionRow) {
    throw groupMentionRow;
  }
};
exports.getGroupMention = getGroupMention;
const isXMessageEnabled = () => process.env.XMESSAGE === "on";
if (isXMessageEnabled()) {
  const messageField = {
    type: DataTypes.TEXT,
    allowNull: false
  };
  const dateField = {
    type: DataTypes.DATE
  };
  const xMessageColumns = {
    m: messageField,
    date: dateField
  };
  const emptyWhere = {
    where: {}
  };
  const XMessageDb = new Sequelize({
    dialect: "sqlite",
    storage: path.join(__dirname, "../../x2messages.db"),
    logging: false
  }).define("x2message", xMessageColumns);
  const setXMessage = async messageObj => XMessageDb.create({
    m: JSON.stringify(messageObj),
    date: new Date()
  });
  const getXMessage = async () => (await XMessageDb.findAll(emptyWhere)).map(storedRow => JSON.parse(storedRow.m));
  const delXMessage = async () => {
    const callHelpers = {
      subtractFn: function (findOptions, groupMentionRow) {
        return findOptions - groupMentionRow;
      }
    };
    const helpersAlias = callHelpers;
    const cutoffDate = new Date(helpersAlias.subtractFn(Date.now(), 172800000));
    const dateOp = {
      [Op.lt]: cutoffDate
    };
    const whereClause = {
      date: dateOp
    };
    const deleteOptions = {
      where: whereClause
    };
    await XMessageDb.destroy(deleteOptions);
  };
  exports.setXMessage = setXMessage;
  exports.getXMessage = getXMessage;
  exports.delXMessage = delXMessage;
  XMessageDb.sync().then(delXMessage);
}
