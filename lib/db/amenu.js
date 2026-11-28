const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const botConfig = require("../config");
const {
  LRUCache: LRUCache
} = require("./nr");
const Amenu = appConfig.DATABASE.define("amenu", {
  chat: {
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
const cacheMaxSize = parseInt(process.env.AMENU_CACHE_SIZE) || 1000;
const cacheTtlMs = parseInt(process.env.AMENU_CACHE_TTL) || 3600000;
const amenuCache = new LRUCache(cacheMaxSize, cacheTtlMs);
setInterval(() => amenuCache.cleanup(), 600000).unref();
const tooLongError = {
  valid: false,
  error: "Command string too long (max 5000 characters)"
};
const validResult = {
  valid: true
};
const invalidSessionError = {
  valid: false,
  error: "Session must be a non-empty string"
};
const invalidChatError = {
  valid: false,
  error: "Chat must be a non-empty string"
};
const invalidCommandError = {
  valid: false,
  error: "Command must be a non-empty string"
};
const cacheKey = (sessionId, chatId) => sessionId + "-" + chatId;
const validateAmenuInput = (cmdString, chatId, sessionId) => cmdString && typeof cmdString == "string" && cmdString.trim().length !== 0 ? chatId && typeof chatId == "string" && chatId.trim().length !== 0 ? sessionId && typeof sessionId == "string" ? cmdString.length > 5000 ? tooLongError : validResult : invalidSessionError : invalidChatError : invalidCommandError;
const extractWords = text => {
  const words = text.match(wordPattern) || [];
  return Array.from(new Set(words));
};
const filterValidCommands = (commands, sessionId) => botConfig[sessionId] && botConfig[sessionId].cammands ? commands.filter(cmd => !!botConfig[sessionId].cammands[cmd]) : [];
exports.setAmenu = async (chatId, cmdString, sessionId) => {
  const decoder = {
    tamperRegex: "(((.+)+)+)+$",
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "hxnHH",
    callFn3: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    callFn2: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callFn: function (fn, arg1) { return fn(arg1); },
    isEqual: function (left, right) { return left === right; },
    noValidCommandsMsg: "No valid commands provided",
    callFnAlt: function (fn, arg1) { return fn(arg1); },
    isGreater: function (left, right) { return left > right; },
    alreadyAddedMsg: "Commands already added",
    logPrefix: "[AMENU DB] Error in setAmenu:",
    concat: function (left, right) { return left + right; },
    dbErrorPrefix: "Database error: "
  };
  try {
    if (decoder.isNotEqual(decoder.markerA, decoder.markerA)) {
      return deadValue.toString().search(deadDecoder.tamperRegex).toString().constructor(chatId).search(deadDecoder.tamperRegex);
    } else {
      const validation = decoder.callFn3(validateAmenuInput, cmdString, chatId, sessionId);
      if (!validation.valid) {
        return {
          error: validation.error
        };
      }
      amenuCache.delete(decoder.callFn2(cacheKey, sessionId, chatId));
      cmdString = cmdString.toLowerCase().trim();
      const whereClause = {
        chat: chatId,
        session: sessionId
      };
      const defaults = {
        chat: chatId,
        cmd: "",
        session: sessionId
      };
      const findOrCreateOptions = {
        where: whereClause,
        defaults: defaults
      };
      const [row, created] = await Amenu.findOrCreate(findOrCreateOptions);
      let newCommands = decoder.callFn(extractWords, cmdString);
      newCommands = decoder.callFn2(filterValidCommands, newCommands, sessionId);
      if (decoder.isEqual(0, newCommands.length)) {
        return {
          error: decoder.noValidCommandsMsg,
          invalidCommands: decoder.callFnAlt(extractWords, cmdString)
        };
      }
      if (created) {
        await row.update({
          cmd: newCommands.join(",")
        });
        return newCommands;
      }
      const existingCommands = row.dataValues.cmd.split(",").filter(Boolean);
      const duplicates = newCommands.filter(cmd => existingCommands.includes(cmd));
      if (decoder.isGreater(duplicates.length, 0)) {
        return {
          error: decoder.alreadyAddedMsg,
          duplicates: duplicates,
          existing: existingCommands
        };
      }
      const mergedCommands = [...existingCommands, ...newCommands];
      await row.update({
        cmd: mergedCommands.join(",")
      });
      return newCommands;
    }
  } catch (error) {
    console.error(decoder.logPrefix, error.message);
    return {
      error: decoder.concat(decoder.dbErrorPrefix, error.message)
    };
  }
};
exports.delAmenu = async (chatId, cmdString, sessionId) => {
  const decoder = {
    isEqual: function (left, right) { return left === right; },
    markerA: "KvkJr",
    callFn3: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    callFn2: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    noMenuMsg: "No menu found for this group",
    allKeyword: "all",
    isEqual2: function (left, right) { return left === right; },
    clearKeyword: "clear",
    callFn: function (fn, arg1) { return fn(arg1); },
    isEqual3: function (left, right) { return left === right; },
    notFoundMsg: "Command not found",
    markerB: "YxHZu",
    markerC: "eCJEg",
    logPrefix: "[AMENU DB] Error in delAmenu:",
    concat: function (left, right) { return left + right; },
    dbErrorPrefix: "Database error: "
  };
  try {
    if (decoder.isEqual(decoder.markerA, decoder.markerA)) {
      const validation = decoder.callFn3(validateAmenuInput, cmdString, chatId, sessionId);
      if (!validation.valid) {
        return {
          error: validation.error
        };
      }
      amenuCache.delete(decoder.callFn2(cacheKey, sessionId, chatId));
      cmdString = cmdString.toLowerCase().trim();
      const whereClause = {
        chat: chatId,
        session: sessionId
      };
      const query = {
        where: whereClause
      };
      const row = await Amenu.findOne(query);
      const noMenuError = {
        error: decoder.noMenuMsg
      };
      if (!row) {
        return noMenuError;
      }
      if (decoder.isEqual(decoder.allKeyword, cmdString) || decoder.isEqual2(decoder.clearKeyword, cmdString)) {
        await row.destroy();
        return decoder.allKeyword;
      }
      const existingCommands = row.dataValues.cmd.split(",").filter(Boolean);
      const removeSet = new Set(decoder.callFn(extractWords, cmdString));
      const remainingCommands = existingCommands.filter(cmd => !removeSet.has(cmd));
      const removedCommands = existingCommands.filter(cmd => removeSet.has(cmd));
      if (decoder.isEqual3(0, removedCommands.length)) {
        return {
          error: decoder.notFoundMsg,
          notFound: Array.from(removeSet),
          existing: existingCommands
        };
      } else {
        if (decoder.isEqual(0, remainingCommands.length)) {
          await row.destroy();
        } else {
          await row.update({
            cmd: remainingCommands.join(",")
          });
        }
        return removedCommands;
      }
    } else {
      const deadBind = whereClause.constructor.prototype.bind(query);
      const deadKey = row[noMenuError];
      const deadFallback = existingCommands[deadKey] || deadBind;
      deadBind.__proto__ = removeSet.bind(remainingCommands);
      deadBind.toString = deadFallback.toString.bind(deadFallback);
      removedCommands[deadKey] = deadBind;
    }
  } catch (error) {
    if (decoder.isEqual(decoder.markerB, decoder.markerC)) {
      if (cmdString) {
        const deadBind = whereClause.apply(query, arguments);
        row = null;
        return deadBind;
      }
    } else {
      console.error(decoder.logPrefix, error.message);
      return {
        error: decoder.concat(decoder.dbErrorPrefix, error.message)
      };
    }
  }
};
exports.getAmenu = async (chatId, sessionId) => {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    concat2: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    invokeFn: function (fn) { return fn(); },
    isEqual: function (left, right) { return left === right; },
    markerA: "JRPOk",
    markerB: "vYLZP",
    orDefault: function (left, right) { return left || right; },
    callFn2: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    isNotEqual: function (left, right) { return left !== right; },
    markerC: "DyNcD",
    callFnAlt: function (fn, arg1) { return fn(arg1); },
    markerD: "cGlYH",
    markerE: "gvgtq",
    logPrefix: "[AMENU DB] Error in getAmenu:"
  };
  try {
    if (decoder.isEqual(decoder.markerA, decoder.markerB)) {
      const deadResult = sessionId.apply(decoder, arguments);
      deadValue = null;
      return deadResult;
    } else {
      if (decoder.orDefault(!chatId, !sessionId)) {
        return null;
      }
      const cacheKey = decoder.callFn2(cacheKey, sessionId, chatId);
      if (decoder.isEqual(undefined, amenuCache.get(cacheKey))) {
        if (decoder.isNotEqual(decoder.markerC, decoder.markerC)) {
          const deadResult = sessionId.apply(decoder, arguments);
          deadValue = null;
          return deadResult;
        } else {
          const whereClause = {
            chat: chatId,
            session: sessionId
          };
          const query = {
            where: whereClause
          };
          const row = await Amenu.findOne(query);
          const parsedCommands = row && row.dataValues.cmd.length ? decoder.callFnAlt(extractWords, row.dataValues.cmd) : null;
          amenuCache.set(cacheKey, parsedCommands);
        }
      }
      const cachedCommands = amenuCache.get(cacheKey);
      if (cachedCommands && cachedCommands.length) {
        return decoder.callFn2(filterValidCommands, cachedCommands, sessionId);
      } else {
        return null;
      }
    }
  } catch (error) {
    if (decoder.isEqual(decoder.markerD, decoder.markerE)) {
      const deadResult = deadDecoder.callFn(chatId, deadDecoder.concat(deadDecoder.concat2(deadDecoder.fnPrefix, deadDecoder.fnSuffix), ");"));
      sessionId = deadDecoder.invokeFn(deadResult);
    } else {
      console.error(decoder.logPrefix, error.message);
      return null;
    }
  }
};
