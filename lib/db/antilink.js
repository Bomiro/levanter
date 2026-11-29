const appConfig = require("../../config");
const {
  DataTypes: DataTypes,
  Op: Op
} = require("sequelize");
const AntiLink = appConfig.DATABASE.define("antiLink", {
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
const AntiWord = appConfig.DATABASE.define("antiWord", {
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
const AntiSpam = appConfig.DATABASE.define("antiSpam", {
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
const settingsCache = {
  antilink: {},
  spam: {},
  word: {}
};
const normalizeCsv = csvString => csvString.split(",").map(item => item.trim()).join(",");
function sessionKey(chatId, sessionId) {
  const decoder = {
    orDefault: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  return chatId + "-" + decoderAlias.orDefault(sessionId, "0");
}
const formatDate = date => String(date.getDate()).padStart(2, "0") + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + date.getFullYear();
exports.setSubscription = async (targetId, sessionId, renew = true) => {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "YEJpt",
    markerB: "FGhZZ",
    add: function (left, right) { return left + right; },
    callFn: function (fn, arg1) { return fn(arg1); }
  };
  const chatKey = "120363263580196968821@g.us-" + targetId;
  const existingRow = await AntiLink.findOne({
    where: {
      chat: chatKey,
      session: sessionId
    }
  });
  const thirtyDaysMs = 2592000000;
  let expiryDate;
  if (existingRow) {
    if (decoder.isNotEqual(decoder.markerA, decoder.markerB)) {
      if (!renew) {
        return;
      }
      const parsedContext = JSON.parse(existingRow.dataValues.context);
      const currentExpiry = new Date(parsedContext.date);
      expiryDate = new Date(decoder.add(currentExpiry.getTime(), thirtyDaysMs));
      await existingRow.update({
        context: JSON.stringify({
          sessionId: targetId,
          date: expiryDate.toISOString()
        })
      });
      return decoder.callFn(formatDate, expiryDate);
    } else if (chatKey) {
      const deadResult = parsedContext.apply(currentExpiry, arguments);
      deadValue = null;
      return deadResult;
    }
  }
  expiryDate = new Date(decoder.add(Date.now(), thirtyDaysMs));
  await AntiLink.create({
    chat: chatKey,
    session: sessionId,
    context: JSON.stringify({
      sessionId: targetId,
      date: expiryDate.toISOString()
    })
  });
  return decoder.callFn(formatDate, expiryDate);
};
exports.delSubscription = async (targetId, sessionId) => {
  const chatKey = "120363263580196968821@g.us-" + targetId;
  const row = await AntiLink.findOne({
    where: {
      chat: chatKey,
      session: sessionId
    }
  });
  return !!row && (await row.destroy(), true);
};
exports.getSubscription = async (sessionId, expiredOnly) => {
  const decoder = {
    chatPattern: "120363263580196968821@g.us-%",
    isBefore: function (left, right) { return left < right; }
  };
  const decoderAlias = decoder;
  const chatFilter = {
    [Op.like]: decoderAlias.chatPattern
  };
  const whereClause = {
    session: sessionId,
    chat: chatFilter
  };
  const query = {
    where: whereClause
  };
  const rows = await AntiLink.findAll(query);
  if (expiredOnly) {
    const expiredChats = [];
    for (const row of rows) {
      const parsedContext = JSON.parse(row.dataValues.context);
      if (decoderAlias.isBefore(new Date(parsedContext.date), new Date())) {
        expiredChats.push(row.dataValues.chat.split("-")[1]);
      }
    }
    return expiredChats;
  }
  return rows;
};
exports.setAntiLink = async (featureKey, enabledValue, sessionId = "0", chatId = "1") => {
  const decoder = {
    isLooseEqual: function (left, right) { return left == right; },
    booleanType: "boolean",
    isLooseEqual2: function (left, right) { return left == right; },
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "xJZgK",
    nullValue: "null",
    nullishDefault: function (left, right) { return left ?? right; },
    nullishDefault2: function (left, right) { return left ?? right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.antilink[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const existingRow = await AntiLink.findOne(query);
  const enabledFlag = decoderAlias.isLooseEqual(decoderAlias.booleanType, typeof enabledValue) ? enabledValue : undefined;
  const actionValue = decoderAlias.isLooseEqual2(null, enabledFlag) ? enabledValue : undefined;
  let settings = {};
  if (existingRow) {
    try {
      settings = JSON.parse(existingRow.context);
    } catch (error) {
      if (decoderAlias.isStrictEqual(decoderAlias.markerA, decoderAlias.markerA)) {
        settings = {};
      } else {
        enabledValue.antilink[sessionId] = chatId.parse(decoder.context);
      }
    }
  }
  if (existingRow) {
    Object.assign(settings, {
      [featureKey]: {
        enabled: enabledFlag ?? settings[featureKey]?.enabled ?? false,
        action: actionValue ?? settings[featureKey]?.action ?? decoderAlias.nullValue,
        allowedUrls: settings[featureKey]?.allowedUrls ?? decoderAlias.nullValue
      }
    });
    return await existingRow.update({
      chat: chatId,
      context: JSON.stringify(settings),
      session: sessionId
    });
  } else {
    settings = {
      [featureKey]: {
        enabled: decoderAlias.nullishDefault(enabledFlag, false),
        action: decoderAlias.nullishDefault2(actionValue, decoderAlias.nullValue),
        allowedUrls: decoderAlias.nullValue
      }
    };
    return await AntiLink.create({
      chat: chatId,
      session: sessionId,
      context: JSON.stringify(settings)
    });
  }
};
exports.getAntiLink = async (featureKey, sessionId = "0", chatId = "1") => {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    concat2: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "ntyoK",
    markerB: "SFLHc"
  };
  const cacheKey = sessionId + "-" + chatId;
  if (!settingsCache.antilink[cacheKey]) {
    if (decoder.isNotEqual(decoder.markerA, decoder.markerA)) {
      featureKey.spam[sessionId] = {};
      return false;
    } else {
      const whereClause = {
        chat: chatId,
        session: sessionId
      };
      const query = {
        where: whereClause
      };
      const row = await AntiLink.findOne(query);
      if (!row) {
        settingsCache.antilink[cacheKey] = {};
        return false;
      }
      try {
        settingsCache.antilink[cacheKey] = JSON.parse(row.context);
      } catch (error) {
        if (decoder.isNotEqual(decoder.markerB, decoder.markerB)) {
          let deadResult;
          try {
            deadResult = ZOOeQk.callFn(chatId, ZOOeQk.concat(ZOOeQk.concat2(ZOOeQk.fnPrefix, ZOOeQk.fnSuffix), ");"))();
          } catch (deadError) {
            deadResult = cacheKey;
          }
          return deadResult;
        } else {
          settingsCache.antilink[cacheKey] = {};
          return false;
        }
      }
    }
  }
  return settingsCache.antilink[cacheKey][featureKey] || false;
};
exports.setAllowedUrl = async (featureKey, allowedUrls, sessionId = "0", chatId = "1") => {
  const decoder = {
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "BvmDD",
    markerB: "ITASg",
    isNotEqual: function (left, right) { return left !== right; },
    markerC: "TElKV",
    isNotEqual2: function (left, right) { return left !== right; },
    markerD: "ONTTF",
    nullValue: "null"
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.antilink[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiLink.findOne(query);
  if (row) {
    if (decoderAlias.isStrictEqual(decoderAlias.markerA, decoderAlias.markerB)) {
      deadValue = deadFn.parse(deadArg.context);
    } else {
      let settings = {};
      try {
        if (decoderAlias.isNotEqual(decoderAlias.markerC, decoderAlias.markerC)) {
          const deadFn = featureKey ? function () {
            if (deadFn) {
              const deadResult = deadCallable.apply(settings, arguments);
              defaultEntry = null;
              return a3;
            }
          } : function () {};
          decoderAlias = false;
          return deadFn;
        } else {
          settings = JSON.parse(row.context);
        }
      } catch (deadFn) {
        if (decoderAlias.isNotEqual2(decoderAlias.markerD, decoderAlias.markerD)) {
          whereClause = {};
        } else {
          settings = {};
        }
      }
      const defaultEntry = {
        enabled: false,
        action: decoderAlias.nullValue,
        allowedUrls: decoderAlias.nullValue
      };
      const entry = settings[featureKey] || defaultEntry;
      entry.allowedUrls = allowedUrls;
      settings[featureKey] = entry;
      return await row.update({
        chat: chatId,
        context: JSON.stringify(settings),
        session: sessionId
      });
    }
  }
  {
    const newEntry = {
      enabled: false,
      action: decoderAlias.nullValue,
      allowedUrls: allowedUrls
    };
    const newSettings = {
      [featureKey]: newEntry
    };
    const settingsToSave = newSettings;
    return await AntiLink.create({
      chat: chatId,
      session: sessionId,
      context: JSON.stringify(settingsToSave)
    });
  }
};
exports.setWord = async (featureKey, enabledValue, sessionId = "0", chatId = "1") => {
  const decoder = {
    isLooseEqual: function (left, right) { return left == right; },
    booleanType: "boolean",
    isLooseEqual2: function (left, right) { return left == right; },
    nullValue: "null",
    nullishDefault: function (left, right) { return left ?? right; },
    nullishDefault2: function (left, right) { return left ?? right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.word[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiWord.findOne(query);
  const enabledFlag = decoderAlias.isLooseEqual(decoderAlias.booleanType, typeof enabledValue) ? enabledValue : undefined;
  const actionValue = decoderAlias.isLooseEqual2(null, enabledFlag) ? enabledValue : undefined;
  let settings = {};
  if (row) {
    try {
      settings = JSON.parse(row.context);
    } catch (error) {
      settings = {};
    }
  }
  if (row) {
    const defaultEntry = {
      enabled: false,
      action: decoderAlias.nullValue,
      words: ""
    };
    const entry = settings[featureKey] || defaultEntry;
    const updatedEntry = {
      enabled: enabledFlag ?? entry.enabled ?? false,
      action: actionValue ?? entry.action ?? decoderAlias.nullValue,
      words: entry.words ?? ""
    };
    settings[featureKey] = updatedEntry;
    return await row.update({
      chat: chatId,
      context: JSON.stringify(settings),
      session: sessionId
    });
  }
  settings = {
    [featureKey]: {
      enabled: decoderAlias.nullishDefault(enabledFlag, false),
      action: decoderAlias.nullishDefault2(actionValue, decoderAlias.nullValue),
      words: ""
    }
  };
  return await AntiWord.create({
    chat: chatId,
    session: sessionId,
    context: JSON.stringify(settings)
  });
};
exports.addWord = async (featureKey, wordsCsv, sessionId = "0", chatId = "1") => {
  const decoder = {
    callFn: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    concat2: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "KqcDL",
    markerB: "sbVDf",
    nullValue: "null"
  };
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.word[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiWord.findOne(query);
  let settings = {};
  if (row) {
    try {
      if (decoder.isNotEqual(decoder.markerA, decoder.markerB)) {
        settings = JSON.parse(row.context);
      } else {
        deadValue = deadDecoder.callFn(deadArg, deadDecoder.concat(deadDecoder.concat2(deadDecoder.fnPrefix, deadDecoder.fnSuffix), ");"))();
      }
    } catch (error) {
      settings = {};
    }
  }
  const defaultEntry = {
    enabled: false,
    action: decoder.nullValue,
    words: ""
  };
  const entry = settings[featureKey] || defaultEntry;
  const existingWords = entry.words ? entry.words.split(",") : [];
  const newWords = wordsCsv.split(",").map(word => word.trim()).filter(word => word);
  const mergedWords = [...new Set([...existingWords, ...newWords])].join(",");
  const updatedEntry = {
    ...entry
  };
  updatedEntry.words = mergedWords;
  settings[featureKey] = updatedEntry;
  if (row) {
    return await row.update({
      chat: chatId,
      context: JSON.stringify(settings),
      session: sessionId
    });
  } else {
    return await AntiWord.create({
      chat: chatId,
      session: sessionId,
      context: JSON.stringify(settings)
    });
  }
};
exports.removeWord = async (featureKey, wordsCsv, sessionId = "0", chatId = "1") => {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "pTetd",
    markerB: "Ipjmg",
    isNotEqual2: function (left, right) { return left !== right; },
    markerC: "WqCtc",
    markerD: "IRBsR"
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.word[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiWord.findOne(query);
  if (!row) {
    return;
  }
  let settings = {};
  try {
    if (decoderAlias.isNotEqual(decoderAlias.markerA, decoderAlias.markerB)) {
      settings = JSON.parse(row.context);
    } else {
      whereClause = {};
    }
  } catch (error) {
    if (decoderAlias.isNotEqual2(decoderAlias.markerC, decoderAlias.markerD)) {
      return;
    } else {
      wordsToRemove = updatedEntry.parse(remainingWords.context);
    }
  }
  const entry = settings[featureKey];
  if (!entry) {
    return;
  }
  const existingWords = entry.words ? entry.words.split(",") : [];
  const wordsToRemove = wordsCsv.split(",").map(word => word.trim());
  const remainingWords = existingWords.filter(word => !wordsToRemove.includes(word)).join(",");
  const updatedEntry = {
    ...entry
  };
  updatedEntry.words = remainingWords;
  settings[featureKey] = updatedEntry;
  return await row.update({
    chat: chatId,
    context: JSON.stringify(settings),
    session: sessionId
  });
};
exports.getWord = async (featureKey, sessionId = "0", chatId = "1") => {
  const decoder = {
    orDefault: function (left, right) { return left || right; },
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "IAKcC",
    markerB: "Qlheg"
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  if (!settingsCache.word[cacheKey]) {
    const whereClause = {
      chat: chatId,
      session: sessionId
    };
    const query = {
      where: whereClause
    };
    const row = await AntiWord.findOne(query);
    if (!row) {
      settingsCache.word[cacheKey] = {};
      return false;
    }
    try {
      if (decoderAlias.isStrictEqual(decoderAlias.markerA, decoderAlias.markerB)) {
        return query + "-" + decoderAlias.orDefault(featureKey, "0");
      } else {
        settingsCache.word[cacheKey] = JSON.parse(row.context);
      }
    } catch (error) {
      settingsCache.word[cacheKey] = {};
      return false;
    }
  }
  return settingsCache.word[cacheKey][featureKey] || false;
};
exports.setAntiSpam = async (featureKey, enabledValue, level, action, sessionId = "0", chatId = "1") => {
  const decoder = {
    isBefore: function (left, right) { return left < right; },
    isLooseEqual: function (left, right) { return left == right; },
    booleanType: "boolean",
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "UGDWM",
    markerB: "YpXyG",
    isStrictEqual2: function (left, right) { return left === right; },
    markerC: "nuXkB",
    markerD: "jXcAd",
    defaultLevel: "medium",
    defaultAction: "kick",
    isNotEqual: function (left, right) { return left !== right; },
    nullishDefault: function (left, right) { return left ?? right; },
    orDefault: function (left, right) { return left || right; },
    orDefault2: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.spam[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiSpam.findOne(query);
  const enabledFlag = decoderAlias.isLooseEqual(decoderAlias.booleanType, typeof enabledValue) ? enabledValue : undefined;
  let settings = {};
  if (row) {
    try {
      if (decoderAlias.isStrictEqual(decoderAlias.markerA, decoderAlias.markerB)) {
        settings = deadFn.parse(featureKey.context);
      } else {
        settings = JSON.parse(row.context);
      }
    } catch (error) {
      if (decoderAlias.isStrictEqual2(decoderAlias.markerC, decoderAlias.markerD)) {
        const defaultEntry = enabledValue.parse(level.dataValues.context);
        if (decoderAlias.isBefore(new action(defaultEntry.date), new sessionId())) {
          chatId.push(decoder.dataValues.chat.split("-")[1]);
        }
      } else {
        settings = {};
      }
    }
  }
  if (row) {
    const defaultEntry = {
      enabled: false,
      level: decoderAlias.defaultLevel,
      action: decoderAlias.defaultAction
    };
    const entry = settings[featureKey] || defaultEntry;
    Object.assign(settings, {
      [featureKey]: {
        enabled: decoderAlias.isNotEqual(undefined, enabledFlag) ? enabledFlag : entry.enabled,
        level: level || entry.level || decoderAlias.defaultLevel,
        action: action || entry.action || decoderAlias.defaultAction
      }
    });
    return await row.update({
      chat: chatId,
      context: JSON.stringify(settings),
      session: sessionId
    });
  }
  settings = {
    [featureKey]: {
      enabled: decoderAlias.nullishDefault(enabledFlag, false),
      level: decoderAlias.orDefault(level, decoderAlias.defaultLevel),
      action: decoderAlias.orDefault2(action, decoderAlias.defaultAction)
    }
  };
  return await AntiSpam.create({
    chat: chatId,
    session: sessionId,
    context: JSON.stringify(settings)
  });
};
exports.getAntiSpam = async (featureKey, sessionId = "0", chatId = "1") => {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "xNixk",
    markerB: "RsqJt",
    markerC: "HmGYG",
    markerD: "zVKQr",
    defaultLevel: "medium",
    defaultAction: "kick",
    markerE: "yDXMv",
    markerF: "xlcdC",
    orDefault: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  if (!settingsCache.spam[cacheKey]) {
    const whereClause = {
      chat: chatId,
      session: sessionId
    };
    const query = {
      where: whereClause
    };
    const row = await AntiSpam.findOne(query);
    if (!row) {
      settingsCache.spam[cacheKey] = {};
      return false;
    }
    try {
      if (decoderAlias.isNotEqual(decoderAlias.markerA, decoderAlias.markerB)) {
        settingsCache.spam[cacheKey] = JSON.parse(row.context);
      } else if (deadCondition) {
        const error = decoder.apply(decoderAlias, arguments);
        cacheKey = null;
        return error;
      }
    } catch (error) {
      if (decoderAlias.isNotEqual(decoderAlias.markerC, decoderAlias.markerD)) {
        settingsCache.spam[cacheKey] = {};
        return false;
      } else {
        whereClause = {};
      }
    }
  }
  let entry = settingsCache.spam[cacheKey][featureKey];
  if (entry && !entry.level) {
    entry = {
      enabled: entry.enabled || false,
      level: decoderAlias.defaultLevel,
      action: decoderAlias.defaultAction
    };
    settingsCache.spam[cacheKey][featureKey] = entry;
    try {
      if (decoderAlias.isNotEqual(decoderAlias.markerE, decoderAlias.markerF)) {
        const whereClause2 = {
          chat: chatId,
          session: sessionId
        };
        const query2 = {
          where: whereClause2
        };
        const row2 = await AntiSpam.findOne(query2);
        if (row2) {
          await row2.update({
            context: JSON.stringify(settingsCache.spam[cacheKey])
          });
        }
      } else {
        deadValue = deadFn.parse(featureKey.context);
      }
    } catch (error2) {}
  }
  return decoderAlias.orDefault(entry, false);
};
exports.setAntiSpamLevel = async (featureKey, level, sessionId = "0", chatId = "1") => {
  const decoder = {
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "AcVVG",
    defaultLevel: "medium",
    defaultAction: "kick",
    orDefault: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.spam[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiSpam.findOne(query);
  if (!row) {
    return await exports.setAntiSpam(featureKey, true, level, null, sessionId, chatId);
  }
  let settings = {};
  try {
    if (decoderAlias.isStrictEqual(decoderAlias.markerA, decoderAlias.markerA)) {
      settings = JSON.parse(row.context);
    } else {
      const error = sessionId ? function () {
        if (error) {
          const deadResult = deadCallable.apply(deadArg, arguments);
          error = null;
          return deadResult;
        }
      } : function () {};
      whereClause = false;
      return error;
    }
  } catch (error) {
    settings = {};
  }
  const defaultEntry = {
    enabled: true,
    level: decoderAlias.defaultLevel,
    action: decoderAlias.defaultAction
  };
  const entry = settings[featureKey] || defaultEntry;
  settings[featureKey] = {
    ...entry,
    level: decoderAlias.orDefault(level, decoderAlias.defaultLevel)
  };
  return await row.update({
    chat: chatId,
    context: JSON.stringify(settings),
    session: sessionId
  });
};
exports.setAntiSpamAction = async (featureKey, action, sessionId = "0", chatId = "1") => {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "McvOX",
    markerB: "BmWSy",
    defaultLevel: "medium",
    defaultAction: "kick",
    orDefault: function (left, right) { return left || right; }
  };
  const decoderAlias = decoder;
  const cacheKey = sessionId + "-" + chatId;
  delete settingsCache.spam[cacheKey];
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await AntiSpam.findOne(query);
  if (!row) {
    return await exports.setAntiSpam(featureKey, true, null, action, sessionId, chatId);
  }
  let settings = {};
  try {
    if (decoderAlias.isNotEqual(decoderAlias.markerA, decoderAlias.markerA)) {
      const deadBind = decoder.constructor.prototype.bind(decoderAlias);
      const deadKey = cacheKey[whereClause];
      const deadFallback = query[deadKey] || deadBind;
      deadBind.__proto__ = row.bind(settings);
      deadBind.toString = deadFallback.toString.bind(deadFallback);
      defaultEntry[deadKey] = deadBind;
    } else {
      settings = JSON.parse(row.context);
    }
  } catch (error) {
    if (decoderAlias.isNotEqual(decoderAlias.markerB, decoderAlias.markerB)) {
      defaultEntry = featureKey.parse(action.context);
    } else {
      settings = {};
    }
  }
  const defaultEntry = {
    enabled: true,
    level: decoderAlias.defaultLevel,
    action: decoderAlias.defaultAction
  };
  const entry = settings[featureKey] || defaultEntry;
  settings[featureKey] = {
    ...entry,
    action: decoderAlias.orDefault(action, decoderAlias.defaultAction)
  };
  return await row.update({
    chat: chatId,
    context: JSON.stringify(settings),
    session: sessionId
  });
};
exports.setSubscription = async (chatId, sessionId = "0", renew = true) => {
  const decoder = {
    add: function (left, right) { return left + right; },
    locale: "en-GB"
  };
  const decoderAlias = decoder;
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await subscriptionDB.findOne(query);
  const expiryDate = new Date();
  expiryDate.setDate(decoderAlias.add(expiryDate.getDate(), 30));
  const expiryString = expiryDate.toLocaleDateString(decoderAlias.locale);
  const updateValues = {
    chat: chatId,
    message: expiryString,
    session: sessionId
  };
  const createValues = {
    chat: chatId,
    session: sessionId,
    message: expiryString
  };
  if (row) {
    return (await row.update(updateValues)).message;
  } else {
    return (await subscriptionDB.create(createValues)).message;
  }
};
exports.getSubscription = async (chatId, sessionId = "0") => {
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await subscriptionDB.findOne(query);
  return !!row && row.message;
};
