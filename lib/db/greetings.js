const antiDebugFactory = function () {
  const guardTable = {
    fCallFn: function (chatId, guardVar) {
      return chatId(guardVar);
    },
    fConcat: function (chatId, guardVar) {
      return chatId + guardVar;
    },
    fReturnPrefix: "return (function() ",
    fReturnSuffix: "{}.constructor(\"return this\")( )",
    fIsEqual: function (chatId, guardVar) {
      return chatId === guardVar;
    },
    fDecoyA: "mivKS",
    fDecoyB: "hgyEf",
    fIsNotEqual: function (chatId, guardVar) {
      return chatId !== guardVar;
    },
    fDecoyC: "JahxJ",
    fDecoyD: "hDDJc",
    fIsNotEqual2: function (chatId, guardVar) {
      return chatId !== guardVar;
    },
    fDecoyE: "MwkKS",
    fDecoyF: "sugHF"
  };
  let guardState = true;
  return function (chatId, guardVar) {
    const chatOrType = {
      fCallFn2: function (guardFn, greetingType) {
        return guardTable.fCallFn(guardFn, greetingType);
      },
      fConcat2: function (guardFn, greetingType) {
        return guardTable.fConcat(guardFn, greetingType);
      },
      fReturnPrefixRef: guardTable.fReturnPrefix,
      fReturnSuffixRef: guardTable.fReturnSuffix,
      fIsEqualFn: function (guardFn, greetingType) {
        return guardTable.fIsEqual(guardFn, greetingType);
      },
      fDecoyRefA: guardTable.fDecoyA,
      fDecoyRefB: guardTable.fDecoyB,
      fIsNotEqualFn: function (guardFn, greetingType) {
        return guardTable.fIsNotEqual(guardFn, greetingType);
      },
      fDecoyRefC: guardTable.fDecoyC,
      fDecoyRefD: guardTable.fDecoyD
    };
    if (guardTable.fIsNotEqual2(guardTable.fDecoyE, guardTable.fDecoyF)) {
      const guardFn = guardState ? function () {
        if (chatOrType.fIsEqualFn(chatOrType.fDecoyRefA, chatOrType.fDecoyRefB)) {
          const sessionId = greetingType ? function () {
            if (sessionId) {
              const deadResult = updateData.apply(createData, arguments);
              deadFlag = null;
              return deadResult;
            }
          } : function () {};
          queryOptions = false;
          return sessionId;
        } else if (guardVar) {
          if (chatOrType.fIsNotEqualFn(chatOrType.fDecoyRefC, chatOrType.fDecoyRefD)) {
            const sessionId = guardVar.apply(chatId, arguments);
            guardVar = null;
            return sessionId;
          } else {
            chatId = chatOrType.fCallFn2(guardVar, chatOrType.fConcat2(chatOrType.fConcat2(chatOrType.fReturnPrefixRef, chatOrType.fReturnSuffixRef), ");"))();
          }
        }
      } : function () {};
      guardState = false;
      return guardFn;
    } else {
      chatId.error(guardVar);
    }
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const chatId = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(chatId.stackPattern).toString().constructor(antiDebugGuard).search(chatId.stackPattern);
});
antiDebugGuard();
const consoleGuardFactory = function () {
  const guardState = {
    hStackPattern: "(((.+)+)+)+$",
    hIsEqual: function (chatOrType, guardFn) {
      return chatOrType === guardFn;
    },
    hDecoyA: "cIImo",
    hDecoyB: "DzZfw",
    hIsNotEqual: function (chatOrType, guardFn) {
      return chatOrType !== guardFn;
    },
    hDecoyC: "dEKbW",
    hIsEqual2: function (chatOrType, guardFn) {
      return chatOrType === guardFn;
    },
    hDecoyD: "KVOhY",
    hDecoyE: "JUmWQ"
  };
  const chatId = guardState;
  let guardVar = true;
  return function (chatOrType, guardFn) {
    if (chatId.hIsEqual2(chatId.hDecoyD, chatId.hDecoyE)) {
      if (chatOrType) {
        const sessionId = messageType.apply(messageText, arguments);
        enabledFlag = null;
        return sessionId;
      }
    } else {
      const sessionId = guardVar ? function () {
        const messageType = {
          hStackPatternRef: chatId.hStackPattern
        };
        const messageText = messageType;
        if (chatId.hIsEqual(chatId.hDecoyA, chatId.hDecoyB)) {
          chatId = guardVar;
        } else if (guardFn) {
          if (chatId.hIsNotEqual(chatId.hDecoyC, chatId.hDecoyC)) {
            return chatId.toString().search(messageText.hStackPatternRef).toString().constructor(guardVar).search(messageText.hStackPatternRef);
          } else {
            const greetingRow = guardFn.apply(chatOrType, arguments);
            guardFn = null;
            return greetingRow;
          }
        }
      } : function () {};
      guardVar = false;
      return sessionId;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const guardTable = {
    iCallFn: function (guardFn, greetingType) {
      return guardFn(greetingType);
    },
    iConcat: function (guardFn, greetingType) {
      return guardFn + greetingType;
    },
    iConcat2: function (guardFn, greetingType) {
      return guardFn + greetingType;
    },
    iReturnPrefix: "return (function() ",
    iReturnSuffix: "{}.constructor(\"return this\")( )",
    iIsEqual: function (guardFn, greetingType) {
      return guardFn === greetingType;
    },
    iDecoyA: "RNGMt",
    iIsEqual2: function (guardFn, greetingType) {
      return guardFn === greetingType;
    },
    iDecoyB: "geasX",
    iDecoyC: "STpsk",
    iCallFn2: function (guardFn, greetingType) {
      return guardFn(greetingType);
    },
    iConcat3: function (guardFn, greetingType) {
      return guardFn + greetingType;
    },
    iDecoyD: "ckFtG",
    iInvoke: function (guardFn) {
      return guardFn();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    iLessThan: function (guardFn, greetingType) {
      return guardFn < greetingType;
    },
    iIsNotEqual: function (guardFn, greetingType) {
      return guardFn !== greetingType;
    },
    iDecoyE: "UUgsh",
    iDecoyF: "JgmnV"
  };
  const guardState = function () {
    const guardFn = {
      iCallFn3: function (greetingType, sessionId) {
        return guardTable.iCallFn(greetingType, sessionId);
      },
      iConcat4: function (greetingType, sessionId) {
        return guardTable.iConcat(greetingType, sessionId);
      },
      iConcat5: function (greetingType, sessionId) {
        return guardTable.iConcat2(greetingType, sessionId);
      },
      iReturnPrefixRef: guardTable.iReturnPrefix,
      iReturnSuffixRef: guardTable.iReturnSuffix
    };
    if (guardTable.iIsEqual(guardTable.iDecoyA, guardTable.iDecoyA)) {
      let greetingType;
      try {
        if (guardTable.iIsEqual2(guardTable.iDecoyB, guardTable.iDecoyC)) {
          let messageText;
          try {
            messageText = guardFn.iCallFn3(chatOrType, guardFn.iConcat4(guardFn.iConcat5(guardFn.iReturnPrefixRef, guardFn.iReturnSuffixRef), ");"))();
          } catch (enabledFlag) {
            messageText = greetingType;
          }
          return messageText;
        } else {
          greetingType = guardTable.iCallFn2(Function, guardTable.iConcat2(guardTable.iConcat3(guardTable.iReturnPrefix, guardTable.iReturnSuffix), ");"))();
        }
      } catch (messageType) {
        if (guardTable.iIsEqual(guardTable.iDecoyD, guardTable.iDecoyD)) {
          greetingType = window;
        } else {
          const enabledFlag = guardVar.apply(chatOrType, arguments);
          guardFn = null;
          return enabledFlag;
        }
      }
      return greetingType;
    } else {
      const queryOptions = guardVar.apply(chatOrType, arguments);
      guardFn = null;
      return queryOptions;
    }
  };
  const chatId = guardTable.iInvoke(guardState);
  const guardVar = chatId.console = chatId.console || {};
  const chatOrType = [guardTable.consoleLog, guardTable.consoleWarn, guardTable.consoleInfo, guardTable.consoleError, guardTable.consoleException, guardTable.consoleTable, guardTable.consoleTrace];
  for (let guardFn = 0; guardTable.iLessThan(guardFn, chatOrType.length); guardFn++) {
    if (guardTable.iIsNotEqual(guardTable.iDecoyE, guardTable.iDecoyF)) {
      const greetingType = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const sessionId = chatOrType[guardFn];
      const messageType = guardVar[sessionId] || greetingType;
      greetingType.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      greetingType.toString = messageType.toString.bind(messageType);
      guardVar[sessionId] = greetingType;
    } else {
      const enabledFlag = greetingType ? function () {
        if (enabledFlag) {
          const deadResult = updateData.apply(createData, arguments);
          deadFlag = null;
          return deadResult;
        }
      } : function () {};
      queryOptions = false;
      return enabledFlag;
    }
  }
});
consoleGuard();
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
