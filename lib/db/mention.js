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
