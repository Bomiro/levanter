const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Lydia = rootConfig.DATABASE.define("lydia", {
  chat: {
    type: DataTypes.STRING,
    allowNull: false
  },
  context: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const Truecaller = rootConfig.DATABASE.define("truecaller", {
  token: {
    type: DataTypes.STRING,
    allowNull: false
  },
  num: {
    type: DataTypes.STRING,
    allowNull: false
  }
});
const lydiaCache = new Map();
exports.setLydia = async (chatId, enabledFlag, targetId, sessionKey) => {
  const helpers = {
    orFn: function (firstValue, secondValue) {
      return firstValue || secondValue;
    },
    isEqual: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    isEqual2: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    isEqual3: function (firstValue, secondValue) {
      return firstValue === secondValue;
    }
  };
  const helpersAlias = helpers;
  const resolvedTarget = helpersAlias.orFn(targetId, chatId);
  const cacheKeyStr = chatId + "-" + resolvedTarget + "-" + sessionKey;
  lydiaCache.delete(cacheKeyStr);
  const whereClause = {
    chat: chatId,
    session: sessionKey
  };
  const queryOptions = {
    where: whereClause
  };
  let lydiaRowFound = await Lydia.findOne(queryOptions);
  const createData = {
    chat: chatId,
    context: "{}",
    session: sessionKey
  };
  lydiaRowFound ||= await Lydia.create(createData);
  const contextMap = JSON.parse(lydiaRowFound.context);
  if (helpersAlias.isEqual(false, enabledFlag) && (helpersAlias.isEqual2(undefined, contextMap[resolvedTarget]) || helpersAlias.isEqual(false, contextMap[resolvedTarget]))) {
    throw new Error("lydia not active on " + resolvedTarget + "\n");
  }
  if (helpersAlias.isEqual(true, enabledFlag) && helpersAlias.isEqual3(true, contextMap[resolvedTarget])) {
    throw new Error("lydia already active on " + resolvedTarget + "\n");
  }
  contextMap[resolvedTarget] = enabledFlag;
  await lydiaRowFound.update({
    context: JSON.stringify(contextMap),
    session: sessionKey
  });
};
exports.getLydia = async (chatId, sessionId, targetId) => {
  const helpers = {
    orFn2: function (lydiaRowFound, createData) {
      return lydiaRowFound || createData;
    }
  };
  const helpersAlias = helpers;
  const targetKey = helpersAlias.orFn2(targetId, chatId);
  const cacheKey = chatId + "-" + targetKey + "-" + sessionId;
  if (lydiaCache.has(cacheKey)) {
    return lydiaCache.get(cacheKey);
  }
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const lydiaRow = await Lydia.findOne(queryOptions);
  if (!lydiaRow) {
    lydiaCache.set(cacheKey, false);
    return false;
  }
  const lydiaEnabled = JSON.parse(lydiaRow.context)[targetKey] ?? false;
  lydiaCache.set(cacheKey, lydiaEnabled);
  return lydiaEnabled;
};
exports.setTruecaller = async (token, number) => {
  const truecallerRow = await Truecaller.findOne();
  const updateData = {
    token: token,
    num: number
  };
  const createData = {
    token: token,
    num: number
  };
  if (truecallerRow) {
    truecallerRow.update(updateData);
  } else {
    await Truecaller.create(createData);
  }
};
exports.getTruecaller = async tokenOnly => {
  const truecallerRow = await Truecaller.findOne();
  if (tokenOnly) {
    return truecallerRow && truecallerRow.token;
  } else {
    return truecallerRow && "number : " + truecallerRow.num + "\ntoken : " + truecallerRow.token;
  }
};
exports.delTruecaller = async () => {
  const truecallerRow = await Truecaller.findOne();
  if (truecallerRow) {
    await truecallerRow.destroy();
    return true;
  } else {
    return truecallerRow;
  }
};
