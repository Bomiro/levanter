const antiDebugFactory = function () {
  const guardTable = {
    isNotEqual: function (messageText, helpers) {
      return messageText !== helpers;
    },
    decoyA: "ligdT"
  };
  const enabledOrText = guardTable;
  let sessionOrUid = true;
  return function (messageText, helpers) {
    const whereClause = sessionOrUid ? function () {
      if (helpers) {
        if (enabledOrText.isNotEqual(enabledOrText.decoyA, enabledOrText.decoyA)) {
          const mentionRow = mentionRow.constructor.prototype.bind(existingRow);
          const existingRow = cachedRow[deadFn];
          const cachedRow = deadCtx[existingRow] || mentionRow;
          mentionRow.__proto__ = deadThisArg.bind(deadTarget);
          mentionRow.toString = cachedRow.toString.bind(cachedRow);
          deadObj[existingRow] = mentionRow;
        } else {
          const mentionRow = helpers.apply(messageText, arguments);
          helpers = null;
          return mentionRow;
        }
      }
    } : function () {};
    sessionOrUid = false;
    return whereClause;
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const enabledOrText = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(enabledOrText.stackPattern).toString().constructor(antiDebugGuard).search(enabledOrText.stackPattern);
});
antiDebugGuard();
const consoleGuardFactory = function () {
  const guardTable = {
    isNotEqual2: function (messageText, helpers) {
      return messageText !== helpers;
    },
    decoyB: "DkODb"
  };
  const enabledOrText = guardTable;
  let sessionOrUid = true;
  return function (messageText, helpers) {
    const whereClause = {
      isNotEqualFn: function (mentionRow, existingRow) {
        return enabledOrText.isNotEqual2(mentionRow, existingRow);
      },
      decoyRef: enabledOrText.decoyB
    };
    const queryOptions = sessionOrUid ? function () {
      if (helpers) {
        if (whereClause.isNotEqualFn(whereClause.decoyRef, whereClause.decoyRef)) {
          const existingRow = whereClause ? function () {
            if (existingRow) {
              const deadResult = deadApplyFn.apply(deadArg, arguments);
              deadFlag = null;
              return deadResult;
            }
          } : function () {};
          deadFn = false;
          return existingRow;
        } else {
          const existingRow = helpers.apply(messageText, arguments);
          helpers = null;
          return existingRow;
        }
      }
    } : function () {};
    sessionOrUid = false;
    return queryOptions;
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const sessionId = {
    callFn: function (messageText, helpers) {
      return messageText(helpers);
    },
    concatFn: function (messageText, helpers) {
      return messageText + helpers;
    },
    returnPrefix: "return (function() ",
    returnSuffix: "{}.constructor(\"return this\")( )",
    invokeFn: function (messageText) {
      return messageText();
    },
    isNotEqual3: function (messageText, helpers) {
      return messageText !== helpers;
    },
    decoyC: "SYXCy",
    decoyD: "VMojj",
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    lessThanFn: function (messageText, helpers) {
      return messageText < helpers;
    }
  };
  let guardTable;
  try {
    const messageText = sessionId.callFn(Function, sessionId.concatFn(sessionId.concatFn(sessionId.returnPrefix, sessionId.returnSuffix), ");"));
    guardTable = sessionId.invokeFn(messageText);
  } catch (helpers) {
    if (sessionId.isNotEqual3(sessionId.decoyC, sessionId.decoyD)) {
      guardTable = window;
    } else {
      const queryOptions = sessionOrUid.apply(messageText, arguments);
      helpers = null;
      return queryOptions;
    }
  }
  const enabledOrText = guardTable.console = guardTable.console || {};
  const sessionOrUid = [sessionId.consoleLog, sessionId.consoleWarn, sessionId.consoleInfo, sessionId.consoleError, sessionId.consoleException, sessionId.consoleTable, sessionId.consoleTrace];
  for (let queryOptions = 0; sessionId.lessThanFn(queryOptions, sessionOrUid.length); queryOptions++) {
    const mentionRow = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
    const existingRow = sessionOrUid[queryOptions];
    const cachedRow = enabledOrText[existingRow] || mentionRow;
    mentionRow.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
    mentionRow.toString = cachedRow.toString.bind(cachedRow);
    enabledOrText[existingRow] = mentionRow;
  }
});
consoleGuard();
const {
  DataTypes: DataTypes
} = require("sequelize");
const rootConfig = require("../../config");
const fsExtra = require("fs-extra");
const {
  join: joinPath
} = require("path");
const Mention = rootConfig.DATABASE.define("men", {
  enabled: {
    type: DataTypes.BOOLEAN
  },
  text: {
    type: DataTypes.TEXT
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const mentionCache = {};
const getMentionCached = async sessionId => {
  const helpers = {
    hasKey: function (existingRow, cachedRow) {
      return existingRow in cachedRow;
    }
  };
  const helpersAlias = helpers;
  if (helpersAlias.hasKey(sessionId, mentionCache)) {
    return mentionCache[sessionId];
  }
  const whereClause = {
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const mentionRow = await Mention.findOne(queryOptions);
  if (mentionRow) {
    mentionCache[sessionId] = mentionRow.dataValues;
    return mentionRow.dataValues;
  } else {
    mentionCache[sessionId] = false;
    return false;
  }
};
exports.getMention = getMentionCached;
exports.mentionMessage = async sessionId => (await getMentionCached(sessionId))?.text;
exports.enableMention = async (enabledOrText, sessionId, messageText) => {
  const helpers = {
    callFn2: function (cachedRow, deadFn, deadCtx) {
      return cachedRow(deadFn, deadCtx);
    },
    mentionMediaDir: "../../media/mention",
    isEqual: function (cachedRow, deadFn) {
      return cachedRow == deadFn;
    },
    stringType: "string",
    callFn3: function (cachedRow, deadFn) {
      return cachedRow(deadFn);
    },
    orFn: function (cachedRow, deadFn) {
      return cachedRow || deadFn;
    }
  };
  const mediaDir = helpers.callFn2(joinPath, __dirname, helpers.mentionMediaDir);
  if (fsExtra.existsSync(mediaDir)) {
    fsExtra.emptyDirSync(mediaDir);
  }
  delete mentionCache[sessionId];
  if (helpers.isEqual(helpers.stringType, typeof enabledOrText)) {
    const cachedRow = await helpers.callFn3(getMentionCached, sessionId);
    messageText = enabledOrText;
    enabledOrText = cachedRow?.enabled ?? true;
  }
  const whereClause = {
    session: sessionId
  };
  const findOptions = {
    where: whereClause
  };
  const existingRow = await Mention.findOne(findOptions);
  if (existingRow) {
    return await existingRow.update({
      session: sessionId,
      enabled: enabledOrText,
      text: messageText || existingRow.dataValues.text
    });
  } else {
    return await Mention.create({
      enabled: enabledOrText,
      text: helpers.orFn(messageText, "Hi"),
      session: sessionId
    });
  }
};
const uidField = {
  type: DataTypes.STRING,
  allowNull: false,
  unique: "compositeIndex"
};
const sessionField = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0",
  unique: "compositeIndex"
};
const pmColumns = {
  uid: uidField,
  session: sessionField
};
const PersonalMessage = rootConfig.DATABASE.define("personalMessage", pmColumns);
const hasPmMessage = async (uid, sessionId) => !!(await PersonalMessage.findOne({
  where: {
    uid: uid,
    session: sessionId
  }
}));
const setPmMessageRecord = async (uid, sessionId) => {
  const whereClause = {
    uid: uid,
    session: sessionId
  };
  const findOptions = {
    where: whereClause
  };
  const createData = {
    uid: uid,
    session: sessionId
  };
  if (!(await PersonalMessage.findOne(findOptions))) {
    await PersonalMessage.create(createData);
  }
};
exports.getPmMessage = hasPmMessage;
exports.setPmMessage = setPmMessageRecord;
