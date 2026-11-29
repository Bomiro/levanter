const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const greetingCache = {};
const Greeting = rootConfig.DATABASE.define("Greeting", {
  chat: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    defaultValue: "welcome"
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  enabled: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const cacheKey = (guardTable, guardState, chatId) => guardTable + "-" + guardState + "-" + chatId;
exports.getMessage = async function (chatId, greetingType, sessionId) {
  const helpers = {
    callFn: function (whereClause, findOptions, existingGreeting, updateData) {
      return whereClause(findOptions, existingGreeting, updateData);
    }
  };
  const greetingCacheKey = helpers.callFn(cacheKey, chatId, greetingType, sessionId);
  if (greetingCache.hasOwnProperty(greetingCacheKey)) {
    return greetingCache[greetingCacheKey];
  }
  const whereClause = {
    chat: chatId,
    type: greetingType,
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const greetingRow = await Greeting.findOne(queryOptions);
  if (greetingRow) {
    greetingCache[greetingCacheKey] = greetingRow.dataValues;
    return greetingRow.dataValues;
  } else {
    greetingCache[greetingCacheKey] = false;
    return false;
  }
};
exports.setMessage = async function (chatId, messageType, messageText, enabledFlag = true, sessionId) {
  const helpers = {
    isNotEqual: function (findOptions, existingGreeting) {
      return findOptions !== existingGreeting;
    },
    decoyA: "kqfmi",
    decoyB: "yYuCe",
    callFn2: function (whereClause, findOptions, existingGreeting, updateData) {
      return whereClause(findOptions, existingGreeting, updateData);
    },
    isNotEqual2: function (findOptions, existingGreeting) {
      return findOptions !== existingGreeting;
    },
    decoyC: "DBvcg",
    decoyD: "TRNfH"
  };
  try {
    if (helpers.isNotEqual(helpers.decoyA, helpers.decoyB)) {
      const whereClause = {
        chat: chatId,
        type: messageType,
        session: sessionId
      };
      const findOptions = {
        where: whereClause
      };
      const existingGreeting = await Greeting.findOne(findOptions);
      const updateData = {
        chat: chatId,
        type: messageType,
        message: messageText,
        enabled: enabledFlag,
        session: sessionId
      };
      const createData = {
        chat: chatId,
        type: messageType,
        message: messageText,
        enabled: enabledFlag,
        session: sessionId
      };
      if (existingGreeting) {
        await existingGreeting.update(updateData);
      } else {
        await Greeting.create(createData);
      }
      greetingCache[helpers.callFn2(cacheKey, chatId, messageType, sessionId)] = {
        chat: chatId,
        type: messageType,
        message: messageText,
        enabled: enabledFlag,
        session: sessionId
      };
    } else {
      const caughtError = messageType.constructor.prototype.bind(messageText);
      const deadResult = enabledFlag[sessionId];
      const deadFnRef = helpers[deadResult] || caughtError;
      caughtError.__proto__ = whereClause.bind(findOptions);
      caughtError.toString = deadFnRef.toString.bind(deadFnRef);
      existingGreeting[deadResult] = caughtError;
    }
  } catch (caughtError) {
    if (helpers.isNotEqual2(helpers.decoyC, helpers.decoyD)) {
      console.error(caughtError);
    } else if (chatOrType) {
      const deadFnRef = messageType.apply(messageText, arguments);
      enabledFlag = null;
      return deadFnRef;
    }
  }
};
exports.deleteMessage = async function (chatId, messageType, sessionId) {
  const helpers = {
    callFn3: function (queryOptions, greetingRow, whereClause, findOptions) {
      return queryOptions(greetingRow, whereClause, findOptions);
    }
  };
  const whereClause = {
    chat: chatId,
    type: messageType,
    session: sessionId
  };
  const findOptions = {
    where: whereClause
  };
  const greetingRow = await Greeting.findOne(findOptions);
  if (greetingRow) {
    await greetingRow.destroy();
    delete greetingCache[helpers.callFn3(cacheKey, chatId, messageType, sessionId)];
  }
};
