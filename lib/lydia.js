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
