const antiTamperFactory = function () {
  const tamperHelpers = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "tMnxU",
    markerB: "nanNn",
    markerC: "hXalE"
  };
  const tamperHelpersAlias = tamperHelpers;
  let firstCallFlag = true;
  return function (thisArg, checkFn) {
    const checkHelpers = {
      isNotEqual: function (left, right) {
        return tamperHelpersAlias.isNotEqual(left, right);
      },
      markerA: tamperHelpersAlias.markerA,
      markerB: tamperHelpersAlias.markerB,
      markerC: tamperHelpersAlias.markerC
    };
    const guardedCheck = firstCallFlag ? function () {
      if (checkHelpers.isNotEqual(checkHelpers.markerA, checkHelpers.markerB)) {
        if (checkFn) {
          if (checkHelpers.isNotEqual(checkHelpers.markerC, checkHelpers.markerC)) {
            const deadResult = checkHelpers ? function () {
              if (deadResult) {
                const deadResultValue = deadFn.apply(deadThis, arguments);
                deadValue = null;
                return deadResultValue;
              }
            } : function () {};
            deadFlag = false;
            return deadResult;
          } else {
            const deadResult = checkFn.apply(thisArg, arguments);
            checkFn = null;
            return deadResult;
          }
        }
      } else {
        const deadFlag = firstCallFlag.apply(thisArg, arguments);
        checkFn = null;
        return deadFlag;
      }
    } : function () {};
    firstCallFlag = false;
    return guardedCheck;
  };
}();
const antiTamperCheck = antiTamperFactory(this, function () {
  const tamperHelpersAlias = {
    tamperRegex: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(tamperHelpersAlias.tamperRegex).toString().constructor(antiTamperCheck).search(tamperHelpersAlias.tamperRegex);
});
antiTamperCheck();
const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const botConfig = require("../config");
const Nr = appConfig.DATABASE.define("nr", {
  uid: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cmd: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const wordPattern = new RegExp("\\b\\w+\\b", "g");
const sessionKey = (sessionId, uid, o) => sessionId + "-" + uid;
const allowedCommandsCache = {};
const extractWords = text => {
  const matchedWords = text.match(wordPattern) || [];
  return Array.from(new Set(matchedWords));
};
const filterValidCommands = (commands, sessionId) => commands.filter(command => !!botConfig[sessionId].cammands[command]);
exports.zushi = async (commandText, chatId, sessionId) => {
  const helpers = {
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callOneArg: function (fn, arg1) { return fn(arg1); },
    isGreaterThan: function (left, right) { return left > right; },
    concat: function (left, right) { return left + right; }
  };
  const lookupValues = {
    uid: chatId,
    session: sessionId
  };
  const query = {
    where: lookupValues
  };
  const existingRow = await Nr.findOne(query);
  delete allowedCommandsCache[helpers.callThreeArgs(sessionKey, sessionId, chatId)];
  commandText = commandText.toLowerCase();
  if (!existingRow) {
    commandText = helpers.callOneArg(extractWords, commandText);
    commandText = helpers.callThreeArgs(filterValidCommands, commandText, sessionId);
    await Nr.create({
      uid: chatId,
      cmd: commandText.join(","),
      session: sessionId
    });
    return commandText;
  }
  const existingCommands = existingRow.dataValues.cmd.split(",");
  const commandPattern = new RegExp("(" + existingCommands.join("|") + ")", "i");
  if (helpers.isGreaterThan(existingCommands.length, 1) && commandPattern.test(commandText)) {
    return null;
  } else {
    commandText = helpers.concat(existingRow.dataValues.cmd, "," + commandText);
    commandText = helpers.callOneArg(extractWords, commandText);
    commandText = helpers.callThreeArgs(filterValidCommands, commandText, sessionId);
    await existingRow.update({
      uid: chatId,
      cmd: commandText.join(","),
      session: sessionId
    });
    return commandText;
  }
};
exports.yami = async (chatId, sessionId, asSet, groupId) => {
  const helpers = {
    callTwoArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    hasKey: function (whereValues, query) {
      return whereValues in query;
    },
    callOneArg: function (fn, arg1) { return fn(arg1); },
    hasKeyAlt: function (whereValues, query) {
      return whereValues in query;
    },
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "FraWp"
  };
  const chatKey = helpers.callTwoArgs(sessionKey, sessionId, chatId);
  const groupKey = helpers.callTwoArgs(sessionKey, sessionId, groupId);
  if (!helpers.hasKey(groupKey, allowedCommandsCache) && groupId) {
    const whereValues = {
      uid: groupId,
      session: sessionId
    };
    const query = {
      where: whereValues
    };
    const groupRow = await Nr.findOne(query);
    const groupCommands = groupRow && groupRow.dataValues.cmd.length ? helpers.callOneArg(extractWords, groupRow.dataValues.cmd) : null;
    allowedCommandsCache[groupKey] = groupCommands;
  }
  if (!helpers.hasKeyAlt(chatKey, allowedCommandsCache)) {
    if (helpers.isNotEqual(helpers.markerA, helpers.markerA)) {
      const deadResult = deadFn.apply(chatId, arguments);
      sessionId = null;
      return deadResult;
    } else {
      const whereValuesAlt = {
        uid: chatId,
        session: sessionId
      };
      const queryAlt = {
        where: whereValuesAlt
      };
      const existingRow = await Nr.findOne(queryAlt);
      const existingCommands = existingRow && existingRow.dataValues.cmd.length ? helpers.callOneArg(extractWords, existingRow.dataValues.cmd) : null;
      allowedCommandsCache[chatKey] = existingCommands;
    }
  }
  if (asSet) {
    let mergedCommands = [];
    if (allowedCommandsCache[chatKey]) {
      mergedCommands = [...allowedCommandsCache[chatKey]];
    }
    if (groupId && helpers.isNotEqual(groupId, chatId) && allowedCommandsCache[groupKey] && allowedCommandsCache[groupKey]) {
      mergedCommands = [...mergedCommands, ...allowedCommandsCache[groupKey]];
    }
    if (mergedCommands.length) {
      return new Set(mergedCommands);
    } else {
      return null;
    }
  }
  return allowedCommandsCache[chatKey];
};
exports.ope = async (chatId, commandText, sessionId) => {
  const helpers = {
    callTwoArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    isStrictEqual: function (left, right) { return left === right; },
    allKeyword: "all",
    callOneArg: function (fn, arg1) { return fn(arg1); },
    isStrictEqualAlt: function (left, right) { return left === right; }
  };
  delete allowedCommandsCache[helpers.callTwoArgs(sessionKey, sessionId, chatId)];
  commandText = commandText.toLowerCase();
  const whereValues = {
    uid: chatId,
    session: sessionId
  };
  const query = {
    where: whereValues
  };
  const existingRow = await Nr.findOne(query);
  if (!existingRow) {
    return false;
  }
  if (helpers.isStrictEqual(helpers.allKeyword, commandText)) {
    await existingRow.destroy();
    return helpers.allKeyword;
  }
  const existingCommands = existingRow.dataValues.cmd.split(",");
  const removeSet = new Set(helpers.callOneArg(extractWords, commandText));
  const remainingCommands = existingCommands.filter(command => !removeSet.has(command));
  const removedCommands = existingCommands.filter(command => removeSet.has(command));
  if (helpers.isStrictEqualAlt(0, removedCommands.length)) {
    return null;
  } else {
    await existingRow.update({
      uid: chatId,
      cmd: remainingCommands.join(","),
      session: sessionId
    });
    return removedCommands;
  }
};
