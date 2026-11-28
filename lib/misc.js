const nodeFetch = (...args) => import("node-fetch").then(({
  default: fetchImpl
}) => fetchImpl(...args));
const cheerio = require("cheerio");
const {
  join: joinPath
} = require("path");
const PDFDocument = require("pdfkit");
const {
  readFileSync: readFileSync,
  emptyDirSync: emptyDirSync,
  readdirSync: readdirSync,
  createWriteStream: createWriteStream,
  ensureDirSync: ensureDirSync,
  existsSync: existsSync
} = require("fs-extra");
const axios = require("axios").default;
const WebSocket = require("ws");
const botConfig = require("./config");
const {
  genButtonMessage: genButtonMessage,
  getUrl: getUrl
} = require("./utils");
const {
  getSpam: getSpam
} = require("./db");
const {
  spamCheck: spamCheck
} = require("./antilink");
const {
  TEMP_DIR: TEMP_DIR
} = require("./constant");
const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const sessionIdleTimeoutMs = 600000;
let hotbotSession = null;
function generateRandomIp() {
  const helpers = {
    isEqual: function (left, right) {
      return left === right;
    },
    selfCheckMarker: "PZoSR",
    invoke: function (fn) {
      return fn();
    },
    invoke2: function (fn) {
      return fn();
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    isEqual3: function (left, right) {
      return left === right;
    },
    isAtLeast: function (left, right) {
      return left >= right;
    }
  };
  const randomByte = () => Math.floor(Math.random() * 256);
  let ipAddress;
  while (true) {
    if (helpers.isEqual(helpers.selfCheckMarker, helpers.selfCheckMarker)) {
      ipAddress = helpers.invoke(randomByte) + "." + helpers.invoke(randomByte) + "." + helpers.invoke2(randomByte) + "." + helpers.invoke(randomByte);
      const [firstOctet] = ipAddress.split(".").map(Number);
      if (!helpers.isEqual2(0, firstOctet) && !helpers.isEqual(10, firstOctet) && !helpers.isEqual3(127, firstOctet) && !helpers.isAtLeast(firstOctet, 224)) {
        break;
      }
    } else {
      const unusedFallback = K ? function () {
        if (unusedFallback) {
          const deadCallResult = U.apply(V, arguments);
          W = null;
          return deadCallResult;
        }
      } : function () {};
      P = false;
      return unusedFallback;
    }
  }
  return ipAddress;
}
exports.getImgUrl = async pageUrl => {
  const helpers = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    imageSelector: "#il_fi",
    srcAttribute: "src"
  };
  const response = await helpers.invoke(nodeFetch, pageUrl);
  if (!response.ok) {
    throw new Error("Failed to fetch data: " + response.statusText);
  }
  const pageHtml = await response.text();
  return cheerio.load(pageHtml)(helpers.imageSelector).attr(helpers.srcAttribute);
};
exports.getCommon = function (arrays, isAny) {
  const helpers = {
    isEqual: function (left, right) {
      return left === right;
    },
    selfCheckMarker: "sRYqj",
    add: function (left, right) {
      return left + right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    }
  };
  const helpersAlias = helpers;
  if (isAny) {
    if (helpersAlias.isEqual(helpersAlias.selfCheckMarker, helpersAlias.selfCheckMarker)) {
      const occurrenceCounts = new Map();
      for (const array of arrays) {
        for (const item of array) {
          occurrenceCounts.set(item, helpersAlias.add(occurrenceCounts.get(item) || 0, 1));
        }
      }
      const commonItems = [];
      for (const [entryItem, entryCount] of occurrenceCounts.entries()) {
        if (helpersAlias.isGreaterThan(entryCount, 1)) {
          commonItems.push(entryItem);
        }
      }
      return commonItems;
    } else if (helpersAlias) {
      const deadCallResult = M.apply(N, arguments);
      O = null;
      return deadCallResult;
    }
  }
  return arrays.reduce((accumulator, currentArray) => accumulator.filter(element => currentArray.includes(element)));
};
exports.buttonMessage = async (buttonArgs, message) => {
  const helpers = {
    isLessThan: function (left, right) {
      return left < right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    imageType: "image",
    videoType: "video",
    documentType: "document",
    invokeMany: function (fn, arg, arg2, arg3, arg4, arg5) {
      return fn(arg, arg2, arg3, arg4, arg5);
    }
  };
  let headerMedia;
  const buttons = [];
  const contentText = buttonArgs[0];
  const footerText = buttonArgs[1];
  for (let index = 2; helpers.isLessThan(index, buttonArgs.length); index++) {
    if (helpers.isGreaterThan(buttonArgs[index].length, 0)) {
      buttons.push({
        id: buttonArgs[index],
        text: buttonArgs[index]
      });
    }
  }
  if (message.reply_message && message.reply_message.mimetype) {
    headerMedia = {
      [message.reply_message.image ? helpers.imageType : message.reply_message.video ? helpers.videoType : helpers.documentType]: message.reply_message.message.message[message.reply_message.type]
    };
  }
  return await helpers.invokeMany(genButtonMessage, buttons, contentText, footerText, headerMedia, message);
};
exports.toPdf = async function () {
  const helpers = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    invoke2: function (fn, arg) {
      return fn(arg);
    },
    invoke3: function (fn, arg) {
      return fn(arg);
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    invokeTwo: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    centerAlign: "center",
    isNotEqual: function (left, right) {
      return left != right;
    },
    add: function (left, right) {
      return left + right;
    },
    finishEvent: "finish",
    invokeTwo2: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    pdfDirName: "pdf",
    invoke4: function (fn, arg) {
      return fn(arg);
    },
    invoke5: function (fn, arg) {
      return fn(arg);
    },
    invoke6: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left == right;
    },
    noPagesError: "Not added pages, Use page command",
    invokeTwo3: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    outputFileName: "pdf.pdf"
  };
  const pdfImageDir = helpers.invokeTwo2(joinPath, TEMP_DIR, helpers.pdfDirName);
  helpers.invoke4(ensureDirSync, pdfImageDir);
  const imageFiles = helpers.invoke5(existsSync, pdfImageDir) ? helpers.invoke6(readdirSync, pdfImageDir) : [];
  if (helpers.isEqual(0, imageFiles.length)) {
    throw new Error(helpers.noPagesError);
  }
  const outputPath = helpers.invokeTwo3(joinPath, TEMP_DIR, helpers.outputFileName);
  return await new Promise(resolve => {
    const pageSize = [841.89, 1190.55];
    const pdfDoc = new PDFDocument({
      margin: 0,
      size: pageSize
    });
    for (let pageIndex = 0; helpers.isLessThan(pageIndex, imageFiles.length); pageIndex++) {
      pdfDoc.image(helpers.invokeTwo(joinPath, pdfImageDir, imageFiles[pageIndex]), 0, 0, {
        fit: pageSize,
        align: helpers.centerAlign,
        valign: helpers.centerAlign
      });
      if (helpers.isNotEqual(imageFiles.length, helpers.add(pageIndex, 1))) {
        pdfDoc.addPage();
      }
    }
    pdfDoc.end();
    pdfDoc.pipe(helpers.invoke2(createWriteStream, outputPath)).on(helpers.finishEvent, function () {
      helpers.invoke(emptyDirSync, pdfImageDir);
      helpers.invoke2(resolve, helpers.invoke3(readFileSync, outputPath));
    });
  });
};
exports.isSpam = async (chatJid, participantJid, messageKey, messageType, messageText, mentionedJids, hasUrls, sessionId) => {
  const helpers = {
    invokeTwo: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    invokeMany: function (fn, arg, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      return fn(arg, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
    },
    fallback: function (left, right) {
      return left || right;
    },
    defaultLevel: "medium",
    fallback2: function (left, right) {
      return left || right;
    },
    defaultAction: "kick"
  };
  const spamConfig = await helpers.invokeTwo(getSpam, chatJid, sessionId);
  if (!spamConfig || !spamConfig.enabled) {
    return !1;
  }
  const {
    level: spamLevel,
    action: spamAction
  } = spamConfig;
  return {
    isSpam: helpers.invokeMany(spamCheck, chatJid, participantJid, messageKey, messageType, messageText, mentionedJids, hasUrls, helpers.fallback(spamLevel, helpers.defaultLevel), sessionId),
    action: helpers.fallback2(spamAction, helpers.defaultAction)
  };
};
const gptChatHistory = {
  messages: [],
  lastActivityAt: 0
};
const levanterRenderUrl = "https://levanter.onrender.com/";
exports.getGPTResponse = async function (prompt, messageId, imageUrl) {
  const helpers = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    opaqueMarker: "uHzfE",
    opaqueMarker2: "LwFOK",
    invoke: function (fn, arg) {
      return fn(arg);
    },
    opaqueMarker3: "bJCfB",
    invoke2: function (fn, arg) {
      return fn(arg);
    },
    opaqueMarker4: "sUYUz",
    isEqual: function (left, right) {
      return left === right;
    },
    opaqueMarker5: "UqTKy",
    initEvent: "init",
    invoke3: function (fn, arg) {
      return fn(arg);
    },
    setIpEvent: "set_ip",
    invoke4: function (fn, arg) {
      return fn(arg);
    },
    setClientInfoEvent: "set_client_info",
    hotbotSiteUrl: "https://www.hotbot.com/",
    checkAuthEvent: "check_auth",
    invoke5: function (fn, arg) {
      return fn(arg);
    },
    keyEvent: "key",
    assertActEvent: "assert_act",
    ackActEvent: "ack_act",
    invoke6: function (fn, arg) {
      return fn(arg);
    },
    getHistoriesEvent: "get_histories",
    historiesEvent: "histories",
    opaqueMarker6: "rEqUh",
    opaqueMarker7: "rQmNc",
    invoke7: function (fn, arg) {
      return fn(arg);
    },
    getHistoryEvent: "get_history",
    invoke8: function (fn, arg) {
      return fn(arg);
    },
    newHistoryEvent: "new_history",
    historyEvent: "history",
    bothTrue: function (left, right) {
      return left && right;
    },
    chatDeltaEvent: "chat_delta",
    looselyEqual: function (left, right) {
      return left == right;
    },
    stringType: "string",
    chatFullEvent: "chat_full",
    invokeTwo: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    completionDoneEvent: "comp_done",
    limitReachedEvent: "limit_reached",
    limitReachedAltEvent: "limitreached",
    rateLimitError: "RATE_LIMIT",
    ackAuthEvent: "ack_auth",
    serviceUnavailable: "SERVICE_UNAVAILABLE",
    invoke9: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    functionConstructorPrefix: "return (function() ",
    functionConstructorSuffix: "{}.constructor(\"return this\")( )",
    invokeNow: function (fn) {
      return fn();
    },
    newChatEvent: "new_chat",
    imageUrlType: "image_url",
    lowDetail: "low",
    textType: "text",
    newChatImageEvent: "new_chat_img",
    invoke10: function (fn, arg) {
      return fn(arg);
    },
    invoke11: function (fn, arg) {
      return fn(arg);
    },
    hotbotWsUrl: "wss://assistant.hotbot.com/",
    hotbotOriginUrl: "https://www.hotbot.com",
    acceptLanguage: "en-US,en;q=0.9",
    messageEvent: "message",
    errorEvent: "error",
    closeEvent: "close",
    invoke12: function (fn, arg) {
      return fn(arg);
    },
    imageGenFailedError: "Failed to generate image. Please try again later.",
    missingSessionError: "missing session",
    divide: function (left, right) {
      return left / right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    userRole: "user",
    isAtLeast: function (left, right) {
      return left >= right;
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    freeTier: "free",
    isNotEqual2: function (left, right) {
      return left !== right;
    },
    opaqueMarker8: "sqRqW",
    opaqueMarker9: "HTiOu",
    opaqueMarker10: "ZODAC",
    hotbotChatUrl: "https://www.hotbot.com/chat",
    htmlContentType: "text/html",
    setCookieHeader: "set-cookie",
    fallback: function (left, right) {
      return left || right;
    },
    assistantRole: "assistant",
    opaqueMarker11: "jceSQ",
    opaqueMarker12: "IbJZp",
    isEqual3: function (left, right) {
      return left === right;
    },
    rateLimitMessage: "Rate limit reached. Please try again in a few minutes.",
    timeoutError: "TIMEOUT",
    requestTimeoutMessage: "GPT request timed out. Please try again.",
    gptFailedMessage: "Failed to get GPT response. Please try again later.",
    openAiChatUrl: "https://api.openai.com/v1/chat/completions",
    postMethod: "post",
    jsonContentType: "application/json"
  };
  if (!messageId) {
    throw new Error(helpers.missingSessionError);
  }
  const nowSeconds = helpers.divide(new Date().getTime(), 1000);
  let imageDataUrl;
  if (helpers.isGreaterThan(helpers.subtract(nowSeconds, gptChatHistory.lastActivityAt), 600)) {
    gptChatHistory.messages = [];
  }
  gptChatHistory.lastActivityAt = nowSeconds;
  if (imageUrl) {
    imageDataUrl = await helpers.invokeTwo(getUrl, imageUrl, true);
    prompt = [{
      type: helpers.textType,
      text: prompt
    }, {
      type: helpers.imageUrlType,
      image_url: {
        url: imageDataUrl
      }
    }];
  }
  gptChatHistory.messages.push({
    role: helpers.userRole,
    content: prompt
  });
  if (helpers.isAtLeast(gptChatHistory.messages.length, 10)) {
    gptChatHistory.messages.shift();
  }
  if (helpers.isEqual2(helpers.freeTier, botConfig[messageId].env.GPT)) {
    if (helpers.isNotEqual2(helpers.opaqueMarker8, helpers.opaqueMarker9)) {
      const promptText = helpers.looselyEqual(helpers.stringType, typeof prompt) ? prompt : prompt[0]?.text || "";
      try {
        const requestStartMs = Date.now();
        if (!hotbotSession || helpers.isAtLeast(helpers.subtract(requestStartMs, hotbotSession.lastActivity), sessionIdleTimeoutMs)) {
          let hotbotPageResponse;
          try {
            if (helpers.isEqual2(helpers.opaqueMarker10, helpers.opaqueMarker10)) {
              hotbotPageResponse = await axios.get(helpers.hotbotChatUrl, {
                headers: {
                  "User-Agent": userAgent,
                  Accept: helpers.htmlContentType,
                  "Accept-Language": helpers.acceptLanguage
                },
                timeout: 15000
              });
            } else {
              const deadCallResult = prompt.apply(messageId, arguments);
              imageUrl = null;
              return deadCallResult;
            }
          } catch {
            throw new Error(helpers.serviceUnavailable);
          }
          const pageHtml = hotbotPageResponse.data;
          const cookieHeader = (hotbotPageResponse.headers[helpers.setCookieHeader] || []).map(cookiePart => cookiePart.split(";")[0]).join("; ");
          const authToken = (pageHtml.match(/hbai\.setAuth\(['"]([a-f0-9]+)['"]\)/) || [])[1];
          const actorId = (pageHtml.match(/hbai\.actor\s*=\s*['"]([a-f0-9-]+)['"]/) || [])[1];
          const appKey = (pageHtml.match(/hbai\.init\(['"]([a-f0-9-]+)['"]/) || [])[1];
          if (helpers.fallback(!authToken, !actorId) || !appKey) {
            throw new Error(helpers.serviceUnavailable);
          }
          hotbotSession = {
            cookies: cookieHeader,
            auth: authToken,
            actor: actorId,
            appKey: appKey,
            histId: null,
            lastActivity: requestStartMs,
            ip: helpers.invokeNow(generateRandomIp)
          };
        } else {
          hotbotSession.lastActivity = requestStartMs;
        }
        const hotbotReply = await new Promise((resolve, reject) => {
          const wsHelpers = {
            invoke: function (arg, arg2) {
              return helpers.invoke9(arg, arg2);
            },
            concat: function (arg, arg2) {
              return helpers.add(arg, arg2);
            },
            functionConstructorPrefix: helpers.functionConstructorPrefix,
            functionConstructorSuffix: helpers.functionConstructorSuffix,
            invokeNow: function (arg) {
              return helpers.invokeNow(arg);
            },
            newChatEvent: helpers.newChatEvent,
            imageUrlType: helpers.imageUrlType,
            lowDetail: helpers.lowDetail,
            textType: helpers.textType,
            newChatImageEvent: helpers.newChatImageEvent,
            invoke2: function (arg, arg2) {
              return helpers.invoke10(arg, arg2);
            },
            invoke3: function (arg, arg2) {
              return helpers.invoke11(arg, arg2);
            },
            serviceUnavailable: helpers.serviceUnavailable
          };
          const hotbotSocket = new WebSocket(helpers.hotbotWsUrl, {
            headers: {
              "User-Agent": userAgent,
              Origin: helpers.hotbotOriginUrl,
              Cookie: hotbotSession.cookies,
              "Accept-Language": helpers.acceptLanguage
            },
            handshakeTimeout: 15000
          });
          let connectionId = null;
          let historyId = hotbotSession.histId || null;
          let replyText = "";
          let isFinished = !1;
          let hasSentMessage = !1;
          const finishRequest = (finishError, finishResult) => {
            if (helpers.isNotEqual(helpers.opaqueMarker, helpers.opaqueMarker2)) {
              if (!isFinished) {
                isFinished = !0;
                try {
                  hotbotSocket.close();
                } catch {}
                if (finishError) {
                  helpers.invoke(reject, finishError);
                } else {
                  helpers.invoke(resolve, finishResult);
                }
              }
            } else {
              const deadFunctionResult = uDoFcw.invoke(G, uDoFcw.concat(uDoFcw.concat(uDoFcw.functionConstructorPrefix, uDoFcw.functionConstructorSuffix), ");"));
              prompt = uDoFcw.invokeNow(deadFunctionResult);
            }
          };
          const requestTimeout = helpers.invokeTwo(setTimeout, () => finishRequest(new Error("TIMEOUT")), 90000);
          const sendSocketMessage = payload => {
            if (connectionId) {
              payload.con_id = connectionId;
            }
            try {
              hotbotSocket.send(JSON.stringify(payload));
            } catch (sendError) {
              if (helpers.isNotEqual(helpers.opaqueMarker3, helpers.opaqueMarker3)) {
                return;
              } else {
                helpers.invoke2(finishRequest, sendError);
              }
            }
          };
          hotbotSocket.on(helpers.messageEvent, rawMessage => {
            if (helpers.isNotEqual(helpers.opaqueMarker4, helpers.opaqueMarker4)) {
              const deadChatMessage = {
                type: wsHelpers.newChatEvent,
                msg: imageDataUrl,
                id: openAiPayload,
                block_search: !0
              };
              if (!nowSeconds) {
                return deadChatMessage;
              }
              const deadImageMessage = {
                type: wsHelpers.imageUrlType,
                image_url: {}
              };
              deadImageMessage.image_url.url = openAiPayloadJson;
              deadImageMessage.image_url.detail = wsHelpers.lowDetail;
              const deadImageList = [deadImageMessage];
              const deadTextMessage = {
                type: wsHelpers.textType,
                text: requestStartMs
              };
              if (promptText) {
                deadImageList.unshift(deadTextMessage);
              }
              return {
                type: wsHelpers.newChatImageEvent,
                msg: deadImageList,
                id: hotbotReply,
                block_search: !0
              };
            } else {
              let incomingMessage;
              try {
                if (helpers.isEqual(helpers.opaqueMarker5, helpers.opaqueMarker5)) {
                  incomingMessage = JSON.parse(rawMessage.toString());
                } else {
                  throw new G(prompt.message);
                }
              } catch {
                return;
              }
              switch (incomingMessage.type) {
                case helpers.initEvent:
                  connectionId = incomingMessage.con;
                  helpers.invoke3(sendSocketMessage, {
                    type: helpers.setIpEvent,
                    ip: hotbotSession.ip
                  });
                  helpers.invoke4(sendSocketMessage, {
                    type: helpers.setClientInfoEvent,
                    info: {
                      ip: hotbotSession.ip,
                      ref: helpers.hotbotSiteUrl,
                      xff: null,
                      ua: userAgent
                    }
                  });
                  helpers.invoke3(sendSocketMessage, {
                    type: helpers.checkAuthEvent,
                    auth_key: hotbotSession.auth
                  });
                  helpers.invoke5(sendSocketMessage, {
                    type: helpers.keyEvent,
                    k: hotbotSession.appKey
                  });
                  helpers.invoke3(sendSocketMessage, {
                    type: helpers.assertActEvent,
                    replace: incomingMessage.new_act,
                    actor_id: hotbotSession.actor
                  });
                  break;
                case helpers.ackActEvent:
                  helpers.invoke6(sendSocketMessage, {
                    type: helpers.getHistoriesEvent,
                    def_settings: !1
                  });
                  break;
                case helpers.historiesEvent:
                  {
                    if (helpers.isNotEqual(helpers.opaqueMarker6, helpers.opaqueMarker7)) {
                      const historyIds = Object.keys(incomingMessage.hist || {});
                      if (historyId && historyIds.includes(historyId)) {
                        helpers.invoke7(sendSocketMessage, {
                          type: helpers.getHistoryEvent,
                          id: historyId
                        });
                      } else if (historyIds.length) {
                        historyId = historyIds[0];
                        hotbotSession.histId = historyId;
                        helpers.invoke2(sendSocketMessage, {
                          type: helpers.getHistoryEvent,
                          id: historyId
                        });
                      } else {
                        helpers.invoke8(sendSocketMessage, {
                          type: helpers.newHistoryEvent
                        });
                      }
                      break;
                    } else {
                      const deadBoundMethod = imageDataUrl.constructor.prototype.bind(openAiPayload);
                      const deadMethodName = openAiPayloadJson[promptText];
                      const deadFallbackMethod = requestStartMs[deadMethodName] || deadBoundMethod;
                      deadBoundMethod.__proto__ = hotbotReply.bind(assistantMessage);
                      deadBoundMethod.toString = deadFallbackMethod.toString.bind(deadFallbackMethod);
                      T[deadMethodName] = deadBoundMethod;
                    }
                  }
                case helpers.historyEvent:
                  if (incomingMessage.id && !historyId) {
                    historyId = incomingMessage.id;
                  }
                  if (historyId) {
                    hotbotSession.histId = historyId;
                  }
                  if (helpers.bothTrue(historyId, !hasSentMessage)) {
                    hasSentMessage = true;
                    helpers.invoke2(sendSocketMessage, (() => {
                      const textChatMessage = {
                        type: wsHelpers.newChatEvent,
                        msg: promptText,
                        id: historyId,
                        block_search: true
                      };
                      if (!imageDataUrl) {
                        return textChatMessage;
                      }
                      const imageChatMessage = {
                        type: wsHelpers.imageUrlType,
                        image_url: {}
                      };
                      imageChatMessage.image_url.url = imageDataUrl;
                      imageChatMessage.image_url.detail = wsHelpers.lowDetail;
                      const chatMessageList = [imageChatMessage];
                      if (promptText) {
                        chatMessageList.unshift({
                          type: wsHelpers.textType,
                          text: promptText
                        });
                      }
                      return {
                        type: wsHelpers.newChatImageEvent,
                        msg: chatMessageList,
                        id: historyId,
                        block_search: true
                      };
                    })());
                  }
                  break;
                case helpers.chatDeltaEvent:
                  if (helpers.looselyEqual(helpers.stringType, typeof incomingMessage.delta)) {
                    replyText += incomingMessage.delta;
                  }
                  break;
                case helpers.chatFullEvent:
                  helpers.invokeTwo(finishRequest, null, helpers.looselyEqual(helpers.stringType, typeof incomingMessage.msg) ? incomingMessage.msg.trim() : replyText.trim());
                  break;
                case helpers.completionDoneEvent:
                  helpers.invokeTwo(finishRequest, null, replyText.trim());
                  break;
                case helpers.limitReachedEvent:
                case helpers.limitReachedAltEvent:
                  helpers.invoke2(finishRequest, new Error(helpers.rateLimitError));
                  break;
                case helpers.ackAuthEvent:
                  if (helpers.isEqual(false, incomingMessage.status)) {
                    helpers.invoke3(finishRequest, new Error(helpers.serviceUnavailable));
                  }
              }
            }
          });
          hotbotSocket.on(helpers.errorEvent, () => finishRequest(new Error("SERVICE_UNAVAILABLE")));
          hotbotSocket.on(helpers.closeEvent, () => {
            wsHelpers.invoke2(clearTimeout, requestTimeout);
            if (!isFinished) {
              wsHelpers.invoke3(finishRequest, new Error(wsHelpers.serviceUnavailable));
            }
          });
        });
        const assistantMessage = {
          role: helpers.assistantRole,
          content: hotbotReply
        };
        gptChatHistory.messages.push(assistantMessage);
        return helpers.fallback(hotbotReply, "").trim().replaceAll("**", "*");
      } catch (gptError) {
        if (helpers.isNotEqual2(helpers.opaqueMarker11, helpers.opaqueMarker12)) {
          const errorMessage = gptError && gptError.message;
          if (helpers.isEqual3(helpers.rateLimitError, errorMessage)) {
            throw new Error(helpers.rateLimitMessage);
          }
          if (helpers.isEqual3(helpers.timeoutError, errorMessage)) {
            hotbotSession = null;
            throw new Error(helpers.requestTimeoutMessage);
          }
          hotbotSession = null;
          throw new Error(helpers.gptFailedMessage);
        } else {
          nowSeconds = !0;
          try {
            S.close();
          } catch {}
          if (openAiPayload) {
            helpers.invoke2(openAiPayloadJson, promptText);
          } else {
            helpers.invoke12(Q, R);
          }
        }
      }
    } else {
      throw new openAiPayload(helpers.imageGenFailedError);
    }
  }
  const openAiPayload = {
    messages: gptChatHistory.messages,
    model: botConfig[messageId].env.MODEL,
    temperature: 0.5
  };
  const openAiPayloadJson = JSON.stringify(openAiPayload);
  try {
    const openAiResponse = await helpers.invokeTwo(nodeFetch, helpers.openAiChatUrl, {
      method: helpers.postMethod,
      headers: {
        "Content-Type": helpers.jsonContentType,
        Authorization: "Bearer " + botConfig[messageId].env.GPT
      },
      body: openAiPayloadJson
    });
    const openAiResult = await openAiResponse.json();
    if (openAiResult.error) {
      throw new Error(openAiResult.error.message);
    }
    const replyContent = openAiResult.choices[0].message.content.trim();
    const assistantReply = {
      role: helpers.assistantRole,
      content: replyContent
    };
    gptChatHistory.messages.push(assistantReply);
    return replyContent;
  } catch (openAiError) {
    throw new Error(openAiError.message);
  }
};
exports.getDallEResponse = async function (prompt, messageId, imageSize = "512x512") {
  const helpers = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    functionConstructorPrefix: "return (function() ",
    functionConstructorSuffix: "{}.constructor(\"return this\")( )",
    invokeNow: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) {
      return left < right;
    },
    invoke2: function (fn, arg) {
      return fn(arg);
    },
    invoke3: function (fn, arg) {
      return fn(arg);
    },
    missingSessionError: "missing session",
    isEqual: function (left, right) {
      return left === right;
    },
    freeTier: "free",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    opaqueMarker: "WMwpz",
    squareRatio: "1:1",
    isEqual2: function (left, right) {
      return left === right;
    },
    opaqueMarker2: "cUzRN",
    invokeTwo: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    getMethod: "GET",
    apiRequestFailedError: "API request failed",
    imageGenFailedError: "Failed to generate image. Please try again later.",
    isEqual3: function (left, right) {
      return left === right;
    },
    opaqueMarker3: "HBywi",
    openAiImagesUrl: "https://api.openai.com/v1/images/generations",
    postMethod: "post",
    jsonContentType: "application/json"
  };
  if (!messageId) {
    throw new Error(helpers.missingSessionError);
  }
  if (helpers.isEqual(helpers.freeTier, botConfig[messageId].env.GPT)) {
    if (helpers.isNotEqual(helpers.opaqueMarker, helpers.opaqueMarker)) {
      let tamperGlobal;
      try {
        const tamperCheckResult = wgqiqN.invoke(Q, wgqiqN.concat(wgqiqN.concat(wgqiqN.functionConstructorPrefix, wgqiqN.functionConstructorSuffix), ");"));
        tamperGlobal = wgqiqN.invokeNow(tamperCheckResult);
      } catch (tamperError) {
        tamperGlobal = S;
      }
      const consoleObject = tamperGlobal.console = tamperGlobal.console || {};
      const consoleMethods = [wgqiqN.logMethod, wgqiqN.warnMethod, wgqiqN.infoMethod, wgqiqN.errorMethod, wgqiqN.exceptionMethod, wgqiqN.tableMethod, wgqiqN.traceMethod];
      for (let methodIndex = 0; wgqiqN.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
        const boundMethod = X.constructor.prototype.bind(Y);
        const methodName = consoleMethods[methodIndex];
        const originalMethod = consoleObject[methodName] || boundMethod;
        boundMethod.__proto__ = Z.bind(a0);
        boundMethod.toString = originalMethod.toString.bind(originalMethod);
        consoleObject[methodName] = boundMethod;
      }
    } else {
      const imageParams = {
        prompt: prompt,
        ratio: helpers.squareRatio
      };
      const imageQueryParams = new URLSearchParams(imageParams);
      try {
        if (helpers.isEqual2(helpers.opaqueMarker2, helpers.opaqueMarker2)) {
          const nekolabsUrl = "https://api.nekolabs.web.id/image-generation/imagen/4.0-fast?prompt=" + imageQueryParams.toString();
          const imageResponse = await helpers.invokeTwo(nodeFetch, nekolabsUrl, {
            method: helpers.getMethod
          });
          const imageResult = await imageResponse.json();
          if (!imageResult || imageResult.error) {
            throw new Error(helpers.apiRequestFailedError);
          }
          return imageResult.result || imageResult.url || imageResult.image;
        } else {
          helpers.invoke(helpers, K);
          helpers.invoke2(imageParams, helpers.invoke3(imageQueryParams, N));
        }
      } catch (imageGenError) {
        throw new Error(helpers.imageGenFailedError);
      }
    }
  }
  try {
    if (helpers.isEqual3(helpers.opaqueMarker3, helpers.opaqueMarker3)) {
      const openAiPayload = {
        prompt: prompt,
        n: 1,
        size: imageSize
      };
      const openAiResponse = await helpers.invokeTwo(nodeFetch, helpers.openAiImagesUrl, {
        method: helpers.postMethod,
        headers: {
          "Content-Type": helpers.jsonContentType,
          Authorization: "Bearer " + botConfig[messageId].env.GPT
        },
        body: JSON.stringify(openAiPayload)
      });
      const openAiResult = await openAiResponse.json();
      if (openAiResult.error) {
        throw new Error(openAiResult.error.message);
      }
      return openAiResult.data[0].url;
    } else {
      messageId = imageSize.parse(helpers.toString());
    }
  } catch (dallEError) {
    throw new Error(dallEError.message);
  }
};
