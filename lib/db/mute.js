const antiDebugFactory = function () {
  const guardTable = {
    sIsEqual: function (onceValue, sessionId) {
      return onceValue === sessionId;
    },
    sDecoyA: "AAyCZ"
  };
  const guardTableRef = guardTable;
  let guardArmed = true;
  return function (onceValue, sessionId) {
    const sessionKey = guardArmed ? function () {
      if (guardTableRef.sIsEqual(guardTableRef.sDecoyA, guardTableRef.sDecoyA)) {
        if (sessionId) {
          const muteRow = sessionId.apply(onceValue, arguments);
          sessionId = null;
          return muteRow;
        }
      } else {
        return;
      }
    } : function () {};
    guardArmed = false;
    return sessionKey;
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const guardTableRef = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(guardTableRef.stackPattern).toString().constructor(antiDebugGuard).search(guardTableRef.stackPattern);
});
antiDebugGuard();
const consoleGuardFactory = function () {
  const guardTable = {
    uIsNotEqual: function (onceValue, sessionId) {
      return onceValue !== sessionId;
    },
    uDecoyA: "cSZgw",
    uDecoyB: "coJmU",
    uIsEqual: function (onceValue, sessionId) {
      return onceValue === sessionId;
    },
    uDecoyC: "cvoOq"
  };
  const guardTableRef = guardTable;
  let guardArmed = true;
  return function (onceValue, sessionId) {
    const sessionKey = {
      uIsNotEqualFn: function (muteRow, chatId) {
        return guardTableRef.uIsNotEqual(muteRow, chatId);
      },
      uDecoyRefA: guardTableRef.uDecoyA,
      uDecoyRefB: guardTableRef.uDecoyB
    };
    if (guardTableRef.uIsEqual(guardTableRef.uDecoyC, guardTableRef.uDecoyC)) {
      const muteRow = guardArmed ? function () {
        if (sessionKey.uIsNotEqualFn(sessionKey.uDecoyRefA, sessionKey.uDecoyRefB)) {
          if (sessionId) {
            const chatId = sessionId.apply(onceValue, arguments);
            sessionId = null;
            return chatId;
          }
        } else {
          const enabledFlag = chatId.constructor.prototype.bind(scheduleKey);
          const sessionValue = enabledFlag[sessionValue];
          const muteHour = muteHour[sessionValue] || enabledFlag;
          enabledFlag.__proto__ = muteMinute.bind(muteMessage);
          enabledFlag.toString = muteHour.toString.bind(muteHour);
          helpers[sessionValue] = enabledFlag;
        }
      } : function () {};
      guardArmed = false;
      return muteRow;
    } else {
      const scheduleKey = guardArmed.apply(onceValue, arguments);
      sessionId = null;
      return scheduleKey;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const targetChat = {
    vCallFn: function (sessionId, sessionKey) {
      return sessionId(sessionKey);
    },
    vConcat: function (sessionId, sessionKey) {
      return sessionId + sessionKey;
    },
    vConcat2: function (sessionId, sessionKey) {
      return sessionId + sessionKey;
    },
    vReturnPrefix: "return (function() ",
    vReturnSuffix: "{}.constructor(\"return this\")( )",
    vInvoke: function (sessionId) {
      return sessionId();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    vLessThan: function (sessionId, sessionKey) {
      return sessionId < sessionKey;
    }
  };
  const guardTable = function () {
    let sessionId;
    try {
      sessionId = targetChat.vCallFn(Function, targetChat.vConcat(targetChat.vConcat2(targetChat.vReturnPrefix, targetChat.vReturnSuffix), ");"))();
    } catch (sessionKey) {
      sessionId = window;
    }
    return sessionId;
  };
  const guardTableRef = targetChat.vInvoke(guardTable);
  const guardArmed = guardTableRef.console = guardTableRef.console || {};
  const onceValue = [targetChat.consoleLog, targetChat.consoleWarn, targetChat.consoleInfo, targetChat.consoleError, targetChat.consoleException, targetChat.consoleTable, targetChat.consoleTrace];
  for (let sessionId = 0; targetChat.vLessThan(sessionId, onceValue.length); sessionId++) {
    const sessionKey = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
    const muteRow = onceValue[sessionId];
    const chatId = guardArmed[muteRow] || sessionKey;
    sessionKey.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
    sessionKey.toString = chatId.toString.bind(chatId);
    guardArmed[muteRow] = sessionKey;
  }
});
consoleGuard();
const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Mute = rootConfig.DATABASE.define("mute", {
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
exports.setMute = async (chatId, scheduleKey, enabledFlag, sessionValue, muteHour, muteMinute, muteMessage) => {
  const helpers = {
    stackPattern2: "(((.+)+)+)+$",
    isEqual: function (firstOperand, muteData) {
      return firstOperand === muteData;
    },
    decoyA: "NThub",
    decoyB: "NJLcw",
    nullString: "null",
    isNotEqual: function (firstOperand, muteData) {
      return firstOperand !== muteData;
    },
    decoyC: "SaGMF",
    decoyD: "YiMKe",
    nullishFn: function (firstOperand, muteData) {
      return firstOperand ?? muteData;
    },
    nullishFn2: function (firstOperand, muteData) {
      return firstOperand ?? muteData;
    }
  };
  const helpersAlias = helpers;
  const muteWhere = {
    chat: chatId,
    session: sessionValue
  };
  const muteOptions = {
    where: muteWhere
  };
  const existingMute = await Mute.findOne(muteOptions);
  if (existingMute) {
    if (helpersAlias.isEqual(helpersAlias.decoyA, helpersAlias.decoyB)) {
      if (onceValue) {
        const muteData = chatId.apply(scheduleKey, arguments);
        enabledFlag = null;
        return muteData;
      }
    } else {
      const muteData = JSON.parse(existingMute.context);
      muteData[scheduleKey].hour = muteHour ?? muteData[scheduleKey].hour;
      muteData[scheduleKey].minute = muteMinute ?? muteData[scheduleKey].minute;
      muteData[scheduleKey].enabled = enabledFlag ?? muteData[scheduleKey].enabled;
      muteData[scheduleKey].msg = muteMessage ?? muteData[scheduleKey].msg ?? helpersAlias.nullString;
      await existingMute.update({
        chat: chatId,
        context: JSON.stringify(muteData),
        session: sessionValue
      });
      return true;
    }
  }
  {
    if (helpersAlias.isNotEqual(helpersAlias.decoyC, helpersAlias.decoyD)) {
      if (!muteMinute) {
        return false;
      }
      const muteTemplate = {
        hour: "",
        minute: "",
        enabled: false,
        msg: ""
      };
      const unmuteTemplate = {
        hour: "",
        minute: "",
        enabled: false,
        msg: ""
      };
      const schedulePair = {
        mute: muteTemplate,
        unmute: unmuteTemplate
      };
      const schedulePairRef = schedulePair;
      schedulePairRef[scheduleKey].hour = muteHour;
      schedulePairRef[scheduleKey].minute = muteMinute;
      schedulePairRef[scheduleKey].enabled = helpersAlias.nullishFn(enabledFlag, false);
      schedulePairRef[scheduleKey].msg = helpersAlias.nullishFn2(muteMessage, helpersAlias.nullString);
      return await Mute.create({
        chat: chatId,
        context: JSON.stringify(schedulePairRef),
        session: sessionValue
      });
    } else {
      return guardTableRef.toString().search(deadRef.stackPattern2).toString().constructor(muteMessage).search(deadRef.stackPattern2);
    }
  }
};
exports.getMute = async (chatId, muteKey, sessionId) => {
  const whereClause = {
    chat: chatId,
    session: sessionId
  };
  const findOptions = {
    where: whereClause
  };
  const muteRow = await Mute.findOne(findOptions);
  return !!muteRow && JSON.parse(muteRow.context)[muteKey];
};
exports.delMute = async (targetChat, sessionId) => await Mute.destroy({
  where: {
    chat: targetChat,
    session: sessionId
  }
});
exports.getAllMute = async sessionId => await Mute.findAll({
  where: {
    session: sessionId
  }
});
const chatField = {
  type: DataTypes.STRING,
  allowNull: false
};
const timeField = {
  type: DataTypes.TEXT,
  allowNull: false
};
const msgField = {
  type: DataTypes.TEXT,
  allowNull: false
};
const sessionField = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0"
};
const scheduleColumns = {
  chat: chatField,
  time: timeField,
  msg: msgField,
  session: sessionField
};
const Schedule = rootConfig.DATABASE.define("schedule", scheduleColumns);
const normalizeMessage = messageObj => {
  const helpers = {
    isEqual2: function (chatId, sessionValue) {
      return chatId === sessionValue;
    },
    conversationKey: "conversation",
    invalidKeyError: "Invalid key in message"
  };
  const helpersAlias = helpers;
  const messageCopy = {
    ...guardTableRef
  };
  const messageCopyRef = messageCopy;
  const firstKey = Object.keys(messageCopyRef)[0];
  if (helpersAlias.isEqual2(helpersAlias.conversationKey, firstKey)) {
    messageCopyRef.extendedTextMessage = {
      text: messageCopyRef[firstKey]
    };
    delete messageCopyRef.conversation;
    return messageCopyRef;
  }
  if (!messageCopyRef[firstKey]) {
    throw new Error(helpersAlias.invalidKeyError);
  }
  messageCopyRef[firstKey].contextInfo = {};
  return messageCopyRef;
};
exports.setScheduleMessageRaw = async (targetChat, guardTable, guardTableRef, onceValue, sessionId) => {
  const sessionKey = {
    isNotEqual3: function (chatId, sessionValue) {
      return chatId != sessionValue;
    },
    objectType: "object",
    invalidFormatError: "Invalid message format",
    callFn: function (chatId, scheduleKey) {
      return chatId(scheduleKey);
    }
  };
  targetChat = targetChat.trim();
  guardTable = guardTable.trim();
  onceValue = onceValue ? onceValue.trim() : "";
  if (!guardTableRef || sessionKey.isNotEqual3(sessionKey.objectType, typeof guardTableRef)) {
    throw new Error(sessionKey.invalidFormatError);
  }
  const muteRow = sessionKey.callFn(normalizeMessage, guardTableRef);
  muteRow.once = onceValue;
  await Schedule.create({
    chat: targetChat,
    time: guardTable,
    msg: JSON.stringify(muteRow),
    session: sessionId
  });
  return muteRow;
};
exports.setScheduleMessage = async (chatId, scheduleTime, replyMessage, onceValue, sessionId) => {
  const helpers = {
    isEqual3: function (chatId, sessionValue) {
      return chatId === sessionValue;
    },
    decoyE: "bkegD",
    decoyF: "kwTyn",
    invalidFormatError2: "Invalid message format"
  };
  const helpersAlias = helpers;
  try {
    if (helpersAlias.isEqual3(helpersAlias.decoyE, helpersAlias.decoyF)) {
      scheduleTime = replyMessage;
    } else {
      const quotedMessage = replyMessage.reply_message?.message?.message;
      if (!quotedMessage) {
        throw new Error(helpersAlias.invalidFormatError2);
      }
      return await exports.setScheduleMessageRaw(chatId, scheduleTime, quotedMessage, onceValue, sessionId);
    }
  } catch (enabledFlag) {
    return;
  }
};
const timePattern = new RegExp("(\\*/\\d{1,2}|\\d{1,2}-\\d{1,2}|\\d{1,2})", "g");
exports.getScheduleMessage = async (chatId, sessionKey, fullFlag) => {
  const helpers = {
    isNotEqual4: function (chatWhere, findOptions) {
      return chatWhere !== findOptions;
    },
    decoyG: "AmQDU",
    decoyH: "QvzzX"
  };
  const helpersAlias = helpers;
  if (chatId) {
    if (helpersAlias.isNotEqual4(helpersAlias.decoyG, helpersAlias.decoyH)) {
      const chatWhere = {
        chat: chatId,
        session: sessionKey
      };
      const findOptions = {
        where: chatWhere
      };
      return (await Schedule.findAll(findOptions)).map(scheduleRow => ({
        jid: scheduleRow.chat,
        time: scheduleRow.time.match(timePattern)?.join("-")
      }));
    } else {
      const scheduleEntry = sessionKey ? function () {
        if (scheduleEntry) {
          const firstOperand = scheduleEntry.apply(muteWhere, arguments);
          muteOptions = null;
          return firstOperand;
        }
      } : function () {};
      findOptions2 = false;
      return scheduleEntry;
    }
  }
  const sessionWhere = {
    session: sessionKey
  };
  const findOptions2 = {
    where: sessionWhere
  };
  const scheduleRows = await Schedule.findAll(findOptions2);
  if (fullFlag) {
    return scheduleRows;
  } else {
    return scheduleRows.map(scheduleEntry => ({
      jid: scheduleEntry.chat,
      time: scheduleEntry.time.match(timePattern)?.join("-")
    }));
  }
};
exports.delScheduleMessage = async (chatId, scheduleTime, sessionKey) => {
  const helpers = {
    isEqual4: function (muteMinute, muteMessage) {
      return muteMinute === muteMessage;
    },
    allKeyword: "all",
    lessThanFn: function (muteMinute, muteMessage) {
      return muteMinute < muteMessage;
    }
  };
  const helpersAlias = helpers;
  const whereClause = {
    session: sessionKey
  };
  const findOptions = {
    where: whereClause
  };
  if (helpersAlias.isEqual4(helpersAlias.allKeyword, chatId)) {
    await Schedule.destroy(findOptions);
    return true;
  }
  const chatWhere = {
    chat: chatId = chatId.trim(),
    session: sessionKey
  };
  if (scheduleTime = scheduleTime ? scheduleTime.trim() : "") {
    chatWhere.time = scheduleTime;
  }
  const findOptions2 = {
    where: chatWhere
  };
  return !helpersAlias.lessThanFn(await Schedule.destroy(findOptions2), 1);
};
const timeField2 = {
  type: DataTypes.STRING,
  allowNull: false
};
const msgField2 = {
  type: DataTypes.TEXT,
  allowNull: false
};
const jidsField = {
  type: DataTypes.TEXT,
  allowNull: false,
  defaultValue: ""
};
const sessionField2 = {
  type: DataTypes.STRING,
  allowNull: false,
  defaultValue: "0"
};
const sstatusColumns = {
  time: timeField2,
  msg: msgField2,
  jids: jidsField,
  session: sessionField2
};
const ScheduleStatus = rootConfig.DATABASE.define("sstatus", sstatusColumns);
exports.setScheduleStatusRaw = async (scheduleTime, messageContent, jidsList, sessionId) => {
  const helpers = {
    isNotEqual5: function (sessionKey, muteRow) {
      return sessionKey != muteRow;
    },
    objectType2: "object",
    invalidFormatError3: "Invalid message format",
    callFn2: function (sessionKey, muteRow) {
      return sessionKey(muteRow);
    }
  };
  scheduleTime = scheduleTime.trim();
  if (!messageContent || helpers.isNotEqual5(helpers.objectType2, typeof messageContent)) {
    throw new Error(helpers.invalidFormatError3);
  }
  const normalizedMessage = helpers.callFn2(normalizeMessage, messageContent);
  await ScheduleStatus.create({
    time: scheduleTime,
    msg: JSON.stringify(normalizedMessage),
    jids: jidsList,
    session: sessionId
  });
  return normalizedMessage;
};
exports.setScheduleStatus = async (scheduleTime, replyMessage, jidsList, sessionId) => {
  const helpers = {
    invalidFormatError4: "Invalid message format"
  };
  const quotedMessage = replyMessage.reply_message?.message?.message;
  if (!quotedMessage) {
    throw new Error(helpers.invalidFormatError4);
  }
  return await exports.setScheduleStatusRaw(scheduleTime, quotedMessage, jidsList, sessionId);
};
exports.getScheduleStatus = async (sessionId, fullFlag) => {
  const whereClause = {
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const statusRows = await ScheduleStatus.findAll(queryOptions);
  if (fullFlag) {
    return statusRows;
  } else {
    return statusRows.map(statusRow => ({
      time: statusRow.time.match(timePattern)?.join("-"),
      jids: statusRow.jids
    }));
  }
};
exports.delScheduleStatus = async (scheduleTime, sessionKey) => {
  const helpers = {
    isEqual5: function (muteMessage, helpers) {
      return muteMessage === helpers;
    },
    allKeyword2: "all",
    lessThanFn2: function (muteMessage, helpers) {
      return muteMessage < helpers;
    }
  };
  const helpersAlias = helpers;
  const whereClause = {
    session: sessionKey
  };
  const findOptions = {
    where: whereClause
  };
  if (helpersAlias.isEqual5(helpersAlias.allKeyword2, scheduleTime)) {
    await ScheduleStatus.destroy(findOptions);
    return true;
  }
  const sessionWhere = {
    session: sessionKey
  };
  const whereAlias = sessionWhere;
  if (scheduleTime = scheduleTime ? scheduleTime.trim() : "") {
    whereAlias.time = scheduleTime;
  }
  const findOptions2 = {
    where: whereAlias
  };
  return !helpersAlias.lessThanFn2(await ScheduleStatus.destroy(findOptions2), 1);
};
