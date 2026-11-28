const antiDebugFactory = function () {
  const guardTable = {
    fCallFn: function (guardCtx, guardCallback) {
      return guardCtx(guardCallback);
    },
    fConcat: function (guardCtx, guardCallback) {
      return guardCtx + guardCallback;
    },
    fConcat2: function (guardCtx, guardCallback) {
      return guardCtx + guardCallback;
    },
    fReturnPrefix: "return (function() ",
    fReturnSuffix: "{}.constructor(\"return this\")( )",
    fIsNotEqual: function (guardCtx, guardCallback) {
      return guardCtx !== guardCallback;
    },
    fDecoyA: "AcBvZ",
    fDecoyB: "VvZcO",
    fDecoyC: "DwZFU",
    fDecoyD: "gggOl"
  };
  let guardArmed = true;
  return function (guardCtx, guardCallback) {
    if (guardTable.fIsNotEqual(guardTable.fDecoyD, guardTable.fDecoyD)) {
      guardCtx = guardTable.fCallFn(guardCallback, guardTable.fConcat(guardTable.fConcat2(guardTable.fReturnPrefix, guardTable.fReturnSuffix), ");"))();
    } else {
      const chatId = guardArmed ? function () {
        if (guardTable.fIsNotEqual(guardTable.fDecoyA, guardTable.fDecoyA)) {
          const deadFn = sessionId ? function () {
            if (deadFn) {
              const contextMap = lydiaRow.apply(queryOptions, arguments);
              lydiaRowFound = null;
              return contextMap;
            }
          } : function () {};
          sessionKey = false;
          return deadFn;
        } else if (guardCallback) {
          if (guardTable.fIsNotEqual(guardTable.fDecoyB, guardTable.fDecoyC)) {
            const deadFn = guardCallback.apply(guardCtx, arguments);
            guardCallback = null;
            return deadFn;
          } else if (guardInner) {
            const enabledFlag = originalMethod.apply(enabledFlag, arguments);
            targetId = null;
            return enabledFlag;
          }
        }
      } : function () {};
      guardArmed = false;
      return chatId;
    }
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const guardCtx = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(guardCtx.stackPattern).toString().constructor(antiDebugGuard).search(guardCtx.stackPattern);
});
antiDebugGuard();
const consoleGuardFactory = function () {
  const guardTable = {
    hCallFn: function (guardCtx, guardCallback) {
      return guardCtx(guardCallback);
    },
    hConcat: function (guardCtx, guardCallback) {
      return guardCtx + guardCallback;
    },
    hReturnPrefix: "return (function() ",
    hReturnSuffix: "{}.constructor(\"return this\")( )",
    hIsNotEqual: function (guardCtx, guardCallback) {
      return guardCtx !== guardCallback;
    },
    hDecoyA: "zfmLs",
    hDecoyB: "vLgbN",
    hDecoyC: "xWhFV",
    hIsNotEqual2: function (guardCtx, guardCallback) {
      return guardCtx !== guardCallback;
    },
    hDecoyD: "bOirN",
    hDecoyE: "OHlyy"
  };
  let guardArmed = true;
  return function (guardCtx, guardCallback) {
    const guardInner = {
      hCallFn2: function (chatId, sessionId) {
        return guardTable.hCallFn(chatId, sessionId);
      },
      hConcat2: function (chatId, sessionId) {
        return guardTable.hConcat(chatId, sessionId);
      },
      hReturnPrefixRef: guardTable.hReturnPrefix,
      hReturnSuffixRef: guardTable.hReturnSuffix,
      hIsNotEqualFn: function (chatId, sessionId) {
        return guardTable.hIsNotEqual(chatId, sessionId);
      },
      hDecoyRefA: guardTable.hDecoyA,
      hDecoyRefB: guardTable.hDecoyB,
      hIsNotEqualFn2: function (chatId, sessionId) {
        return guardTable.hIsNotEqual(chatId, sessionId);
      },
      hDecoyRefC: guardTable.hDecoyC
    };
    if (guardTable.hIsNotEqual2(guardTable.hDecoyD, guardTable.hDecoyE)) {
      const chatId = guardArmed ? function () {
        if (guardInner.hIsNotEqualFn(guardInner.hDecoyRefA, guardInner.hDecoyRefB)) {
          if (guardCallback) {
            if (guardInner.hIsNotEqualFn2(guardInner.hDecoyRefC, guardInner.hDecoyRefC)) {
              const deadFn = sessionId ? function () {
                if (deadFn) {
                  const contextMap = lydiaRow.apply(queryOptions, arguments);
                  lydiaRowFound = null;
                  return contextMap;
                }
              } : function () {};
              sessionKey = false;
              return deadFn;
            } else {
              const deadFn = guardCallback.apply(guardCtx, arguments);
              guardCallback = null;
              return deadFn;
            }
          }
        } else {
          let enabledFlag;
          try {
            enabledFlag = guardInner.hCallFn2(guardInner, guardInner.hConcat2(guardInner.hConcat2(guardInner.hReturnPrefixRef, guardInner.hReturnSuffixRef), ");"))();
          } catch (targetId) {
            enabledFlag = sessionId;
          }
          return enabledFlag;
        }
      } : function () {};
      guardArmed = false;
      return chatId;
    } else if (guardInner) {
      const deadFn = originalMethod.apply(enabledFlag, arguments);
      targetId = null;
      return deadFn;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const guardTable = {
    iStackPattern: "(((.+)+)+)+$",
    iIsEqual: function (chatId, sessionId) {
      return chatId === sessionId;
    },
    iDecoyA: "GWknY",
    iIsNotEqual: function (chatId, sessionId) {
      return chatId !== sessionId;
    },
    iDecoyB: "XctIV",
    iCallFn: function (chatId, sessionId) {
      return chatId(sessionId);
    },
    iConcat: function (chatId, sessionId) {
      return chatId + sessionId;
    },
    iReturnPrefix: "return (function() ",
    iReturnSuffix: "{}.constructor(\"return this\")( )",
    iIsEqual2: function (chatId, sessionId) {
      return chatId === sessionId;
    },
    iDecoyC: "CKbMG",
    iDecoyD: "VmesM",
    iInvoke: function (chatId) {
      return chatId();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    iLessThan: function (chatId, sessionId) {
      return chatId < sessionId;
    },
    iDecoyE: "UljQY"
  };
  const guardArmed = function () {
    const chatId = {
      iStackPatternRef: guardTable.iStackPattern
    };
    const sessionId = chatId;
    if (guardTable.iIsEqual(guardTable.iDecoyA, guardTable.iDecoyA)) {
      let deadFn;
      try {
        if (guardTable.iIsNotEqual(guardTable.iDecoyB, guardTable.iDecoyB)) {
          const enabledFlag = guardCallback.apply(guardInner, arguments);
          chatId = null;
          return enabledFlag;
        } else {
          deadFn = guardTable.iCallFn(Function, guardTable.iConcat(guardTable.iConcat(guardTable.iReturnPrefix, guardTable.iReturnSuffix), ");"))();
        }
      } catch (enabledFlag) {
        if (guardTable.iIsEqual2(guardTable.iDecoyC, guardTable.iDecoyD)) {
          guardCtx = guardCallback;
        } else {
          deadFn = window;
        }
      }
      return deadFn;
    } else {
      return guardCtx.toString().search(sessionId.iStackPatternRef).toString().constructor(guardCallback).search(sessionId.iStackPatternRef);
    }
  };
  const guardCtx = guardTable.iInvoke(guardArmed);
  const guardCallback = guardCtx.console = guardCtx.console || {};
  const guardInner = [guardTable.consoleLog, guardTable.consoleWarn, guardTable.consoleInfo, guardTable.consoleError, guardTable.consoleException, guardTable.consoleTable, guardTable.consoleTrace];
  for (let chatId = 0; guardTable.iLessThan(chatId, guardInner.length); chatId++) {
    if (guardTable.iIsEqual(guardTable.iDecoyE, guardTable.iDecoyE)) {
      const sessionId = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const deadFn = guardInner[chatId];
      const originalMethod = guardCallback[deadFn] || sessionId;
      sessionId.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      sessionId.toString = originalMethod.toString.bind(originalMethod);
      guardCallback[deadFn] = sessionId;
    } else {
      const targetId = guardCallback.apply(guardInner, arguments);
      chatId = null;
      return targetId;
    }
  }
});
consoleGuard();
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
