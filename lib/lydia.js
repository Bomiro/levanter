const devtoolsCheckFactory = function () {
  const tamperHelpers = {
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "AIWjU",
    markerB: "MWtsm"
  };
  const tamperHelpersAlias = tamperHelpers;
  let firstCallFlag = true;
  return function (thisArg, checkFn) {
    const checkHelpers = {
      isStrictEqual: function (u, v) {
        return tamperHelpersAlias.isStrictEqual(u, v);
      },
      markerA: tamperHelpersAlias.markerA,
      markerB: tamperHelpersAlias.markerB
    };
    const guardedCheck = firstCallFlag ? function () {
      if (checkHelpers.isStrictEqual(checkHelpers.markerA, checkHelpers.markerA)) {
        if (checkFn) {
          if (checkHelpers.isStrictEqual(checkHelpers.markerB, checkHelpers.markerB)) {
            const u = checkFn.apply(thisArg, arguments);
            checkFn = null;
            return u;
          } else {
            throw new tamperHelpersAlias(firstCallFlag.message);
          }
        }
      } else {
        const deadFn = deadObject.constructor.prototype.bind(v);
        const deadKey = checkHelpers[deadFn];
        const deadFallback = deadKey[deadKey] || deadFn;
        deadFn.__proto__ = deadFallback.bind(deadValue);
        deadFn.toString = deadFallback.toString.bind(deadFallback);
        deadStore[deadKey] = deadFn;
      }
    } : function () {};
    firstCallFlag = false;
    return guardedCheck;
  };
}();
const devtoolsCheck = devtoolsCheckFactory(this, function () {
  const tamperPattern = {
    tamperRegex: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(tamperPattern.tamperRegex).toString().constructor(devtoolsCheck).search(tamperPattern.tamperRegex);
});
devtoolsCheck();
const consoleGuardFactory = function () {
  const tamperHelpers = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "BGUUJ",
    tamperRegex: "(((.+)+)+)+$",
    markerB: "ogUQV"
  };
  const tamperHelpersAlias = tamperHelpers;
  let firstCallFlag = true;
  return function (thisArg, checkFn) {
    const checkHelpers = {
      tamperRegex: tamperHelpersAlias.tamperRegex
    };
    const tamperPattern = checkHelpers;
    if (tamperHelpersAlias.isNotEqual(tamperHelpersAlias.markerB, tamperHelpersAlias.markerB)) {
      return tamperHelpersAlias.toString().search(tamperPattern.tamperRegex).toString().constructor(firstCallFlag).search(tamperPattern.tamperRegex);
    } else {
      const guardedCheck = firstCallFlag ? function () {
        if (checkFn) {
          if (tamperHelpersAlias.isNotEqual(tamperHelpersAlias.markerA, tamperHelpersAlias.markerA)) {
            const x = firstCallFlag.apply(thisArg, arguments);
            checkFn = null;
            return x;
          } else {
            const x = checkFn.apply(thisArg, arguments);
            checkFn = null;
            return x;
          }
        }
      } : function () {};
      firstCallFlag = false;
      return guardedCheck;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleHelpers = {
    callOneArg: function (fn, arg1) { return fn(arg1); },
    concat: function (left, right) { return left + right; },
    fnPrefix: "return (function() ",
    fnSuffix: "{}.constructor(\"return this\")( )",
    isStrictEqual: function (left, right) { return left === right; },
    markerA: "YSwlg",
    isNotEqual: function (left, right) { return left !== right; },
    markerB: "QNuhV",
    callOneArgAlt: function (fn, arg1) { return fn(arg1); },
    concatAlt: function (left, right) { return left + right; },
    concatAlt2: function (left, right) { return left + right; },
    invokeFn: function (fn) { return fn(); },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) { return left < right; },
    markerC: "dhbzr"
  };
  const getGlobalObject = function () {
    const innerHelpers = {
      callOneArg: function (q, s) {
        return consoleHelpers.callOneArg(q, s);
      },
      concat: function (q, s) {
        return consoleHelpers.concat(q, s);
      },
      concatAlt: function (q, s) {
        return consoleHelpers.concat(q, s);
      },
      fnPrefix: consoleHelpers.fnPrefix,
      fnSuffix: consoleHelpers.fnSuffix
    };
    if (consoleHelpers.isStrictEqual(consoleHelpers.markerA, consoleHelpers.markerA)) {
      let q;
      try {
        if (consoleHelpers.isNotEqual(consoleHelpers.markerB, consoleHelpers.markerB)) {
          let globalCandidate;
          try {
            globalCandidate = innerHelpers.callOneArg(methodNames, innerHelpers.concat(innerHelpers.concatAlt(innerHelpers.fnPrefix, innerHelpers.fnSuffix), ");"))();
          } catch (w) {
            globalCandidate = q;
          }
          return globalCandidate;
        } else {
          q = consoleHelpers.callOneArgAlt(Function, consoleHelpers.concatAlt(consoleHelpers.concatAlt2(consoleHelpers.fnPrefix, consoleHelpers.fnSuffix), ");"))();
        }
      } catch (u) {
        q = window;
      }
      return q;
    } else {
      const w = q ? function () {
        if (w) {
          const P = C.apply(D, arguments);
          E = null;
          return P;
        }
      } : function () {};
      x = false;
      return w;
    }
  };
  const globalObject = consoleHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const methodNames = [consoleHelpers.logMethod, consoleHelpers.warnMethod, consoleHelpers.infoMethod, consoleHelpers.errorMethod, consoleHelpers.exceptionMethod, consoleHelpers.tableMethod, consoleHelpers.traceMethod];
  for (let p = 0; consoleHelpers.isLessThan(p, methodNames.length); p++) {
    if (consoleHelpers.isStrictEqual(consoleHelpers.markerC, consoleHelpers.markerC)) {
      const q = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const s = methodNames[p];
      const originalFn = consoleObject[s] || q;
      q.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      q.toString = originalFn.toString.bind(originalFn);
      consoleObject[s] = q;
    } else {
      const w = q ? function () {
        if (w) {
          const P = C.apply(D, arguments);
          E = null;
          return P;
        }
      } : function () {};
      x = false;
      return w;
    }
  }
});
consoleGuard();
const botConfig = require("./config");
const {
  getLydia: getLydia
} = require("./db/lydia");
const {
  getJson: getJson
} = require("./fetch");
const fetchChatReply = async (message, chatId, participantId) => {
  const helpers = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "SNMNw",
    markerB: "EmkoY",
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    chatApiUrl: "https://levanter.onrender.com/chat",
    postMethod: "post",
    jsonContentType: "application/json"
  };
  if (!message) {
    return;
  }
  const sessionKey = participantId ? "" + chatId + participantId : chatId;
  try {
    if (helpers.isNotEqual(helpers.markerA, helpers.markerB)) {
      const requestBody = {
        message: message,
        id: sessionKey
      };
      const response = await helpers.callThreeArgs(fetch, helpers.chatApiUrl, {
        method: helpers.postMethod,
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": helpers.jsonContentType
        }
      });
      return (await response.json()).result;
    } else if (helpers) {
      const error = u.apply(error, arguments);
      w = null;
      return error;
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
const chatBot = async message => {
  const helpers = {
    isEqualLoose: function (left, right) { return left == right; },
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callFourArgs: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); }
  };
  if ((!message.isGroup || !message.reply_message || !helpers.isEqualLoose(message.reply_message.jid, message.client.user.jid)) && !!message.isGroup) {
    return;
  }
  let lydiaEnabled = await helpers.callThreeArgs(getLydia, message.jid, message.id);
  lydiaEnabled ||= await helpers.callFourArgs(getLydia, message.jid, message.id, message.participant);
  if (!lydiaEnabled) {
    return;
  }
  return await helpers.callFourArgs(fetchChatReply, message.text, message.jid, message.isGroup && message.participant);
};
exports.chatBot = chatBot;
exports.lydia = async message => {
  const helpers = {
    isEqualLoose: function (left, right) { return left == right; },
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    callFourArgs: function (fn, arg1, arg2, arg3) { return fn(arg1, arg2, arg3); },
    callOneArg: function (fn, arg1) { return fn(arg1); }
  };
  const isBotReplyOrDm = message.isGroup && message.reply_message && helpers.isEqualLoose(message.reply_message.jid, message.client.user.jid) || !message.isGroup;
  if (!isBotReplyOrDm) {
    return isBotReplyOrDm;
  }
  let lydiaEnabled = false;
  lydiaEnabled = await helpers.callThreeArgs(getLydia, message.jid, message.id);
  lydiaEnabled ||= await helpers.callFourArgs(getLydia, message.jid, message.id, message.participant);
  if (!lydiaEnabled) {
    return false;
  }
  if (/<% RGI_Emoji %>|\p{Emoji_Presentation}|\p{Emoji}\uFE0F|\p{Emoji_Modifier_Base}/gu.test(message.text)) {
    message.text = message.text.replace(/<% RGI_Emoji %>|\p{Emoji_Presentation}|\p{Emoji}\uFE0F|\p{Emoji_Modifier_Base}/gu, "");
  }
  const [brainId, brainKey] = botConfig[message.id].env.BRAINSHOP.split(",");
  let brainshopResponse = await helpers.callOneArg(getJson, "http://api.brainshop.ai/get?bid=" + brainId + "&key=" + brainKey + "&uid=[" + message.participant + "]&msg=[" + message.text + "]");
  return !!brainshopResponse && brainshopResponse.cnt;
};
