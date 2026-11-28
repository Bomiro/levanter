const antiTamperFactory = function () {
  const stringTable = {
    participantRemove: "participant_remove",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    falseLiteral: "false",
    prepareMessage: "prepare_message",
    mentionPlaceholder: "&mention",
    obfuscatorSentinel: "khbBj",
    obfuscatorSentinel2: "DsXOM"
  };
  const stringTableRef = stringTable;
  let firstCall = true;
  return function (thisArg, callback) {
    const innerTable = {
      participantRemove: stringTableRef.participantRemove,
      notEqual: function (firstArg, secondArg) {
        return stringTableRef.notEqual(firstArg, secondArg);
      },
      falseLiteral: stringTableRef.falseLiteral,
      prepareMessage: stringTableRef.prepareMessage,
      mentionPlaceholder: stringTableRef.mentionPlaceholder
    };
    if (stringTableRef.notEqual(stringTableRef.obfuscatorSentinel, stringTableRef.obfuscatorSentinel2)) {
      const onceWrapper = firstCall ? function () {
        if (callback) {
          const callbackResult = callback.apply(thisArg, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      firstCall = false;
      return onceWrapper;
    } else {
      const deadEvent = {
        type: innerTable.participantRemove,
        chat: al.remoteJid,
        participant: am.participant
      };
      const deadMention = {
        mentionedJid: [av.participant]
      };
      const deadOptions = {
        contextInfo: deadMention
      };
      ak.queue.push(deadEvent);
      if (innerTable.notEqual(innerTable.falseLiteral, an[ao.session].env.ANTISPAM_MSG)) {
        ap.queue.push({
          type: innerTable.prepareMessage,
          chat: aq.remoteJid,
          message: {
            text: ar[as.session].env.ANTISPAM_MSG.replace(innerTable.mentionPlaceholder, "@" + at.jidToNum(au.participant))
          },
          options: deadOptions
        });
      }
    }
  };
}();
const antiTamperCheck = antiTamperFactory(this, function () {
  const stringTable = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(stringTable.antiDebugPattern).toString().constructor(antiTamperCheck).search(stringTable.antiDebugPattern);
});
antiTamperCheck();
const consoleGuardFactory = function () {
  const stringTable = {
    hexEncoding: "hex",
    prepareMessage: "prepare_message",
    callWithOneArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    invokeFunction: function (firstArg) {
      return firstArg();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    lessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel: "LQSGj",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel2: "QHSiE",
    obfuscatorSentinel3: "acmTO",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel4: "DyzDC"
  };
  let firstCall = true;
  return function (globalObject, antiDebugCallback) {
    const innerTable = {
      prepareMessage: stringTable.prepareMessage,
      callWithOneArg: function (firstArg, secondArg) {
        return stringTable.callWithOneArg(firstArg, secondArg);
      },
      add: function (firstArg, secondArg) {
        return stringTable.add(firstArg, secondArg);
      },
      add: function (firstArg, secondArg) {
        return stringTable.add(firstArg, secondArg);
      },
      returnFunctionPrefix: stringTable.returnFunctionPrefix,
      returnThisConstructor: stringTable.returnThisConstructor,
      invokeFunction: function (firstArg) {
        return stringTable.invokeFunction(firstArg);
      },
      consoleLog: stringTable.consoleLog,
      consoleWarn: stringTable.consoleWarn,
      consoleInfo: stringTable.consoleInfo,
      consoleError: stringTable.consoleError,
      consoleException: stringTable.consoleException,
      consoleTable: stringTable.consoleTable,
      consoleTrace: stringTable.consoleTrace,
      lessThan: function (firstArg, secondArg) {
        return stringTable.lessThan(firstArg, secondArg);
      },
      notEqual: function (firstArg, secondArg) {
        return stringTable.notEqual(firstArg, secondArg);
      },
      obfuscatorSentinel: stringTable.obfuscatorSentinel,
      strictEqual: function (firstArg, secondArg) {
        return stringTable.strictEqual(firstArg, secondArg);
      },
      obfuscatorSentinel2: stringTable.obfuscatorSentinel2,
      obfuscatorSentinel3: stringTable.obfuscatorSentinel3
    };
    if (stringTable.notEqual(stringTable.obfuscatorSentinel4, stringTable.obfuscatorSentinel4)) {
      globalObject.sock = antiDebugCallback.randomBytes(3).toString(stringTable.hexEncoding);
    } else {
      const onceWrapper = firstCall ? function () {
        const consoleMethodTable = {
          callFnOneArg: function (firstArg, secondArg) {
            return innerTable.callWithOneArg(firstArg, secondArg);
          },
          addValues: function (firstArg, secondArg) {
            return innerTable.add(firstArg, secondArg);
          },
          addValues2: function (firstArg, secondArg) {
            return innerTable.add(firstArg, secondArg);
          },
          returnFunctionPrefix: innerTable.returnFunctionPrefix,
          returnThisConstructor: innerTable.returnThisConstructor,
          invokeFn: function (firstArg) {
            return innerTable.invokeFunction(firstArg);
          },
          consoleLog: innerTable.consoleLog,
          consoleWarn: innerTable.consoleWarn,
          consoleInfo: innerTable.consoleInfo,
          consoleError: innerTable.consoleError,
          consoleException: innerTable.consoleException,
          consoleTable: innerTable.consoleTable,
          consoleTrace: innerTable.consoleTrace,
          isLessThan: function (firstArg, secondArg) {
            return innerTable.lessThan(firstArg, secondArg);
          }
        };
        if (innerTable.notEqual(innerTable.obfuscatorSentinel, innerTable.obfuscatorSentinel)) {
          let deadErrorReport = "```---ERROR REPORT---\n\nVersion : " + deadErrorReport.VERSION + "\nMessage : " + decoderResultOrReport + "\nError   : failed to fetch " + consoleRefOrReport + "\nJid     : " + reportOptionsOrMethods.remoteJid + "\ncommand : @mention\nPlatform : " + queueItemOrDecoder.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
          const decoderResultOrReport = {
            text: deadErrorReport
          };
          const consoleRefOrReport = {
            key: boundConstructor,
            message: consoleMethodOrMessage
          };
          const reportOptionsOrMethods = {
            quoted: consoleRefOrReport
          };
          const queueItemOrDecoder = {
            type: innerTable.prepareMessage,
            chat: consoleMethodIndex,
            message: decoderResultOrReport,
            options: reportOptionsOrMethods
          };
          caughtError.queue.push(queueItemOrDecoder);
          return;
        } else if (antiDebugCallback) {
          if (innerTable.strictEqual(innerTable.obfuscatorSentinel2, innerTable.obfuscatorSentinel3)) {
            let decoderResultOrReport;
            try {
              const queueItemOrDecoder = consoleMethodTable.callFnOneArg(reportOptionsOrMethods, consoleMethodTable.addValues(consoleMethodTable.addValues2(consoleMethodTable.returnFunctionPrefix, consoleMethodTable.returnThisConstructor), ");"));
              decoderResultOrReport = consoleMethodTable.invokeFn(queueItemOrDecoder);
            } catch (caughtError) {
              decoderResultOrReport = caughtError;
            }
            const consoleRefOrReport = decoderResultOrReport.console = decoderResultOrReport.console || {};
            const reportOptionsOrMethods = [consoleMethodTable.consoleLog, consoleMethodTable.consoleWarn, consoleMethodTable.consoleInfo, consoleMethodTable.consoleError, consoleMethodTable.consoleException, consoleMethodTable.consoleTable, consoleMethodTable.consoleTrace];
            for (let consoleMethodIndex = 0; consoleMethodTable.isLessThan(consoleMethodIndex, reportOptionsOrMethods.length); consoleMethodIndex++) {
              const boundConstructor = ar.constructor.prototype.bind(as);
              const consoleMethodOrMessage = reportOptionsOrMethods[consoleMethodIndex];
              const originalMethod = consoleRefOrReport[consoleMethodOrMessage] || boundConstructor;
              boundConstructor.__proto__ = at.bind(au);
              boundConstructor.toString = originalMethod.toString.bind(originalMethod);
              consoleRefOrReport[consoleMethodOrMessage] = boundConstructor;
            }
          } else {
            const decoderResultOrReport = antiDebugCallback.apply(globalObject, arguments);
            antiDebugCallback = null;
            return decoderResultOrReport;
          }
        }
      } : function () {};
      firstCall = false;
      return onceWrapper;
    }
  };
}();
const consoleGuardCheck = consoleGuardFactory(this, function () {
  const stringTable = {
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    callWithOneArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    invokeFunction: function (firstArg) {
      return firstArg();
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel: "hnSPo",
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    lessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel2: "ZEddB",
    obfuscatorSentinel3: "kFYgk"
  };
  let globalObjectRef;
  try {
    const returnThisFn = stringTable.callWithOneArg(Function, stringTable.add(stringTable.add(stringTable.returnFunctionPrefix, stringTable.returnThisConstructor), ");"));
    globalObjectRef = stringTable.invokeFunction(returnThisFn);
  } catch (decoderError) {
    if (stringTable.strictEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel)) {
      globalObjectRef = window;
    } else {
      const consoleMethodIndex = ad.history[consoleMethodIndex];
      const boundFnOrHistory = consoleMethodIndex.message || consoleMethodIndex;
      boundFnOrHistory += "*#" + stringTable.add(methodNameOrIndex, 1) + "*\n" + (stringTable.callWithTwoArgs(originalMethodOrValue, boundFnOrHistory, stringTable.callWithOneArg(aj, boundFnOrHistory)) || "") + "\n\n";
    }
  }
  const consoleObject = globalObjectRef.console = globalObjectRef.console || {};
  const consoleMethodNames = [stringTable.consoleLog, stringTable.consoleWarn, stringTable.consoleInfo, stringTable.consoleError, stringTable.consoleException, stringTable.consoleTable, stringTable.consoleTrace];
  for (let consoleMethodIndex = 0; stringTable.lessThan(consoleMethodIndex, consoleMethodNames.length); consoleMethodIndex++) {
    if (stringTable.notEqual(stringTable.obfuscatorSentinel2, stringTable.obfuscatorSentinel3)) {
      const boundFnOrHistory = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodNameOrIndex = consoleMethodNames[consoleMethodIndex];
      const originalMethodOrValue = consoleObject[methodNameOrIndex] || boundFnOrHistory;
      boundFnOrHistory.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      boundFnOrHistory.toString = originalMethodOrValue.toString.bind(originalMethodOrValue);
      consoleObject[methodNameOrIndex] = boundFnOrHistory;
    } else {
      const deadApplyResult = consoleMethodNames.apply(returnThisFn, arguments);
      decoderError = null;
      return deadApplyResult;
    }
  }
});
consoleGuardCheck();
const fsExtra = require("fs-extra");
const {
  join: joinPath
} = require("path");
const {
  default: axios
} = require("axios");
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let jidNormalizedUser;
let getContentType;
let normalizeMessageContent;
let isJidGroup;
let delay;
let downloadMediaMessage;
let getAggregateVotesInPollMessage;
let getKeyAuthor;
let decryptPollVote;
const appConfig = require("../config");
const botEvents = require("./events");
const levanterLib = require("./index");
const {
  Message: Message
} = require("./class/index");
const participantsBeingKicked = {};
const {
  getPmMessage: getPmMessage,
  setPmMessage: setPmMessage
} = require("./db");
const {
  setMsgs: setMsgs
} = require("./db/store");
const botConfig = require("./config");
const {
  secondsToHms: secondsToHms,
  getFloor: getFloor,
  isUrl: isUrl,
  expiration: expiration,
  isFeatureEnabled: isFeatureEnabled
} = require("./utils");
const {
  isGroupStatusPost: isGroupStatusPost
} = require("./groupStatus");
const extractMediaType = mimeString => (/type\/(gif|mp4|sticker|image|audio)/.exec(mimeString) || [])[1];
if (!fsExtra.existsSync(joinPath(__dirname, "../media/mention/"))) {
  fsExtra.mkdirSync(joinPath(__dirname, "../media/mention/"));
}
const personalMessageMediaState = {
  done: false,
  path: "",
  message: "",
  type: ""
};
const deadSharedState = {
  a: false,
  json: {}
};
const reactionEmojis = ["⏳", "✅", "❌", ""];
const moderationCommandPattern = new RegExp("^(kick|warn|dlt)");
const extractUrls = text => text.match(/(http|https):\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])?/g);
const developerNumber = "918136962641";
const unusedContactNumber = "491744813608";
const trueValue = true;
const personalMessageMedia = personalMessageMediaState;
const developerBlockedGroups = ["918136962641-1630730584@g.us", "918136962641-1635266273@g.us", "918136962641-1609228303@g.us"];
const stripLidSuffix = jid => {
  if (jid) {
    return jid.replace(/:\d+/, "");
  }
};
const deadSharedStateAlias = deadSharedState;
const afkreyPattern = new RegExp("afkrey");
async function fixLinkPreviewThumbnails(messageOptions) {
  const stringTable = {
    hasPropertyIn: function (firstArg, secondArg) {
      return firstArg in secondArg;
    },
    jpegThumbnail: "jpegThumbnail",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel: "gOdSk"
  };
  const stringTableRef = stringTable;
  if (!messageOptions.linkPreview) {
    return messageOptions;
  }
  if (messageOptions.linkPreview.thumbnail) {
    const {
      buffer: thumbnailBuffer
    } = await levanterLib.getBuffer(messageOptions.linkPreview.thumbnail, true);
    if (thumbnailBuffer) {
      messageOptions.linkPreview.thumbnail = thumbnailBuffer;
    }
  }
  if (stringTableRef.hasPropertyIn(stringTableRef.jpegThumbnail, messageOptions.linkPreview)) {
    if (stringTableRef.notEqual(stringTableRef.obfuscatorSentinel, stringTableRef.obfuscatorSentinel)) {
      stringTable.logger.error(stringTableRef);
    } else {
      const {
        buffer: jpegBuffer
      } = await levanterLib.getBuffer(messageOptions.linkPreview.jpegThumbnail, true);
      if (jpegBuffer) {
        messageOptions.linkPreview.jpegThumbnail = await constants.genThumbnail(jpegBuffer);
      }
    }
  }
}
const toLidJid = number => number + "@lid";
const detectMessagePlatform = messageId => messageId && typeof messageId == "string" ? messageId.length > 30 ? "android" : messageId.length != 20 || messageId.startsWith("RGNK") ? messageId.substring(0, 3) === "3EB" ? "web" : messageId.length == 18 ? "win" : "bot" : "ios" : messageId;
const pendingGroupJoins = {};
const mediaTypeMap = {
  gif: "video",
  mp4: "video",
  sticker: "sticker",
  image: "image",
  audio: "audio"
};
const mediaMimeMap = {
  gif: "video/mp4",
  mp4: "video/mp4",
  sticker: "image/webp",
  audio: "audio/ogg; codecs=opus",
  image: "image/png"
};
const mediaExtMap = {
  gif: ".mp4",
  mp4: ".mp4",
  sticker: ".webp",
  audio: ".opus",
  image: ".jpeg"
};
const pluginSiteUrl = "https://levanter-plugin.levanter.site";
const {
  version: packageVersion
} = require("../package.json");
const reportError = (errorJid, commandName, isGroupFlag) => {
  const errorPayload = {
    a: errorJid + "-" + packageVersion,
    b: commandName,
    c: isGroupFlag
  };
  axios.post(pluginSiteUrl + "/xerror", errorPayload).catch(() => {});
};
const reportAnalytics = (analyticsJid, commandName, isGroupFlag) => {
  const analyticsPayload = {
    jid: analyticsJid,
    command: commandName,
    isGroup: isGroupFlag
  };
  axios.post(pluginSiteUrl + "/analytics", analyticsPayload).catch(() => {});
};
const extractMessageText = (message, messageType) => {
  const stringTable = {
    extendedTextMessage: "extendedTextMessage",
    imageMessage: "imageMessage",
    videoMessage: "videoMessage",
    documentMessage: "documentMessage",
    listResponseMessage: "listResponseMessage",
    buttonsResponseMessage: "buttonsResponseMessage",
    templateButtonReplyMessage: "templateButtonReplyMessage",
    eventMessage: "eventMessage"
  };
  let extractedText = "";
  switch (messageType) {
    case stringTable.extendedTextMessage:
      extractedText = message.extendedTextMessage.text;
      break;
    case stringTable.imageMessage:
      extractedText = message.imageMessage.caption;
      break;
    case stringTable.videoMessage:
      extractedText = message.videoMessage.caption;
      break;
    case stringTable.documentMessage:
      extractedText = message.documentMessage.caption;
      break;
    case stringTable.listResponseMessage:
      extractedText = message.listResponseMessage.singleSelectReply.selectedRowId;
      break;
    case stringTable.buttonsResponseMessage:
      extractedText = message.buttonsResponseMessage.selectedButtonId;
      break;
    case stringTable.templateButtonReplyMessage:
      extractedText = message.templateButtonReplyMessage.selectedId;
      break;
    case stringTable.eventMessage:
      extractedText = message.eventMessage.action;
      break;
    default:
      extractedText = message.conversation;
  }
  return extractedText;
};
const parseAntiDeleteConfig = configValue => {
  const stringTable = {
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    nullLiteral: "null",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    falseLiteral: "false",
    greaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    }
  };
  const stringTableRef = stringTable;
  const disabledConfig = {
    enabled: false
  };
  if (!configValue || stringTableRef.strictEqual(stringTableRef.nullLiteral, configValue) || stringTableRef.strictEqual(stringTableRef.falseLiteral, configValue)) {
    return disabledConfig;
  }
  const configParts = configValue.trim().split(/\s+/);
  return {
    enabled: true,
    destination: configParts[0],
    scope: stringTableRef.greaterThan(configParts.length, 1) ? configParts[1].toLowerCase() : null
  };
};
const isScopeAllowed = (scope, targetJid) => {
  const stringTable = {
    groupJidSuffix: "@g.us",
    noGroupMessageScope: "no-gm",
    noPrivateMessageScope: "no-pm"
  };
  if (!scope) {
    return true;
  }
  const isGroupTarget = targetJid.endsWith(stringTable.groupJidSuffix);
  switch (scope) {
    case "pm":
    case stringTable.noGroupMessageScope:
      return !isGroupTarget;
    case "gm":
    case stringTable.noPrivateMessageScope:
      return isGroupTarget;
    default:
      return true;
  }
};
const resolveForwardDestination = (scopeCode, groupDestination, fallbackDestination) => scopeCode === "g" ? groupDestination : scopeCode === "p" || scopeCode === "on" ? fallbackDestination : scopeCode;
const matchesRecipientFilter = (filterString, targetJid) => {
  const stringTable = {
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    falseLiteral: "false",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    nullLiteral: "null",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    trueLiteral: "true",
    groupJidSuffix: "@g.us"
  };
  const stringTableRef = stringTable;
  if (!filterString || stringTableRef.strictEqual(stringTableRef.falseLiteral, filterString) || stringTableRef.strictEqual(stringTableRef.nullLiteral, filterString)) {
    return false;
  }
  if (stringTableRef.strictEqual(stringTableRef.trueLiteral, filterString)) {
    return true;
  }
  const [filterMain, ignorePart] = filterString.split(/\bignore\b/);
  if (ignorePart && levanterLib.parsedJid(ignorePart).includes(targetJid)) {
    return false;
  }
  const filterTokens = filterMain.trim().split(/[\s,]+/).filter(Boolean);
  if (!filterTokens.length) {
    return true;
  }
  const isGroupTarget = targetJid.endsWith(stringTableRef.groupJidSuffix);
  return filterTokens.some(filterToken => filterToken === "p" ? !isGroupTarget : filterToken === "g" ? isGroupTarget : filterToken === targetJid);
};
const integrityCheckValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const testModule = require("./test/test");
const sendMessageModule = require("./sendMessage");
const {
  LRUCache: LRUCache
} = require("./db/nr");
const lidSudoCache = new LRUCache(1000, 3600000);
const personalMessageSentCache = new LRUCache(1000, 3600000);
const isLidSudo = (lid, groupMetadata, sudoNumbers) => {
  const stringTable = {
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    }
  };
  const stringTableRef = stringTable;
  if (!lid) {
    return;
  }
  const cachedIsSudo = lidSudoCache.get(lid);
  if (stringTableRef.notEqual(undefined, cachedIsSudo)) {
    return cachedIsSudo;
  }
  const matchedParticipant = groupMetadata.participants.find(groupParticipant => groupParticipant.lid === lid);
  if (!matchedParticipant) {
    return;
  }
  const isSudoResult = sudoNumbers.includes(levanterLib.jidToNum(matchedParticipant.phoneNumber));
  lidSudoCache.set(lid, isSudoResult);
  return isSudoResult;
};
const prepareSessionVars = sessionId => {
  const stringTable = {
    participantRemove: "participant_remove",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    falseLiteral: "false",
    prepareMessage: "prepare_message",
    mentionPlaceholder: "&mention",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    nullLiteral: "null",
    trueLiteral: "true",
    groupJidSuffix: "@g.us",
    greaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    obfuscatorSentinel: "JiDWj",
    obfuscatorSentinel2: "RRZhj",
    obfuscatorSentinel3: "eTWRs"
  };
  const stringTableRef = stringTable;
  const whitelistJids = levanterLib.parseNum(botConfig[sessionId].env.WHITE_LIST).map(levanterLib.numToJid);
  let sudoNumbers = levanterLib.parseNum(botConfig[sessionId].env.SUDO).map(levanterLib.numToJid).map(levanterLib.jidToNum);
  let groupAdminJids = levanterLib.parseNum(botConfig[sessionId].env.GROUP_ADMINS).map(levanterLib.numToJid);
  botConfig[sessionId].adminsjid = groupAdminJids;
  botConfig[sessionId].sca = stringTableRef.greaterThan(groupAdminJids.length, 0);
  botConfig[sessionId].TEMP_SUDO = sudoNumbers.slice(0, 20);
  const antiwordRegexes = botConfig[sessionId].env.ANTIWORDS.split(",").filter(Boolean).map((antiwordPattern = "") => new RegExp(antiwordPattern.trim(), "ui"));
  botConfig[sessionId].regexes = antiwordRegexes;
  botConfig[sessionId].DISABLE_BOT_JIDS = levanterLib.parsedJid(botConfig[sessionId].env.DISABLE_BOT);
  botConfig[sessionId].WHITE_LIST_MAP = whitelistJids;
  if (botConfig[sessionId].env.MENTION) {
    try {
      if (stringTableRef.notEqual(stringTableRef.obfuscatorSentinel, stringTableRef.obfuscatorSentinel2)) {
        botConfig[sessionId].parsedMention = JSON.parse(botConfig[sessionId].env.MENTION);
      } else {
        ar[as.participant] = 1;
        try {
          const mentionParseError = {
            type: stringTableRef.participantRemove,
            chat: aL.remoteJid,
            participant: aM.participant
          };
          const deadMentionInfo = {
            mentionedJid: [aV.participant]
          };
          const deadContextInfo = {
            contextInfo: deadMentionInfo
          };
          aK.queue.push(mentionParseError);
          if (stringTableRef.notEqual(stringTableRef.falseLiteral, aN[aO.session].env.ANTISPAM_MSG)) {
            aP.queue.push({
              type: stringTableRef.prepareMessage,
              chat: aQ.remoteJid,
              message: {
                text: aR[aS.session].env.ANTISPAM_MSG.replace(stringTableRef.mentionPlaceholder, "@" + aT.jidToNum(aU.participant))
              },
              options: deadContextInfo
            });
          }
        } catch (filterRemainderOrError) {
          aZ.logger.error(filterRemainderOrError, "[ANTISPAM] Failed to kick " + b0.participant + " from " + b1.remoteJid);
        } finally {
          delete b2[b3.participant];
        }
      }
    } catch (mentionParseError) {
      if (stringTableRef.notEqual(stringTableRef.obfuscatorSentinel3, stringTableRef.obfuscatorSentinel3)) {
        if (!deadMentionInfo || stringTableRef.strictEqual(stringTableRef.falseLiteral, deadContextInfo) || stringTableRef.strictEqual(stringTableRef.nullLiteral, filterRemainderOrError)) {
          return false;
        }
        if (stringTableRef.strictEqual(stringTableRef.trueLiteral, deadFilterTokens)) {
          return true;
        }
        const [deadContextInfo, filterRemainderOrError] = deadFilterRemainder.split(/\bignore\b/);
        if (filterRemainderOrError && an.parsedJid(filterRemainderOrError).includes(ao)) {
          return false;
        }
        const deadFilterTokens = deadContextInfo.trim().split(/[\s,]+/).filter(ap);
        if (!deadFilterTokens.length) {
          return true;
        }
        const deadFilterRemainder = aq.endsWith(stringTableRef.groupJidSuffix);
        return deadFilterTokens.some(filterToken => filterToken === "p" ? !deadFilterRemainder : filterToken === "g" ? deadFilterRemainder : filterToken === deadContextInfo);
      } else {
        botConfig[sessionId].parsedMention = null;
      }
    }
  } else {
    botConfig[sessionId].parsedMention = null;
  }
};
botConfig.preparevars = prepareSessionVars;
let antiLink = require("./antilink");
let miscUtils = require("./misc");
const crypto = require("crypto");
const constants = require("./constant");
const refreshGlobalSockId = () => {
  const stringTable = {
    hexEncoding: "hex"
  };
  global.sock = crypto.randomBytes(3).toString(stringTable.hexEncoding);
};
const checkerResult = testModule.iChecker();
const integrityCheckPassed = checkerResult == integrityCheckValue;
const globalShiftDescriptor = {
  value: false,
  writable: trueValue
};
constants.writeStream(global, "shift", globalShiftDescriptor);
const ticTacToe = require("./tictactoe");
const pathModule = require("path");
let mentionUrlIndex = 0;
const pickNextMentionUrl = urlList => {
  let nextUrl = urlList[mentionUrlIndex];
  if (!nextUrl) {
    mentionUrlIndex = 0;
    nextUrl = urlList[mentionUrlIndex];
  }
  mentionUrlIndex++;
  return nextUrl;
};
const buildPluginContext = (env, commands, prefix, afkState, pluginsCount) => ({
  ...env,
  commands: commands,
  PREFIX: prefix,
  ...afkState,
  pluginsCount: pluginsCount
});
const neverAllowedCommands = ["setvar", "setsudo", "zushi"];
const downloadMentionMedia = async (mediaUrl, fileName, mediaType, sessionId) => {
  const stringTable = {
    antiWordViolationError: "handleAntiWordViolation failed",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel: "vLYHa",
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    audioType: "audio",
    obfuscatorSentinel2: "pgGWL",
    opusCodec: "opus",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    stickerType: "sticker",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel3: "Ablkw",
    obfuscatorSentinel4: "APYIb",
    webp: ".webp",
    imageType: "image",
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel5: "lWdXd",
    obfuscatorSentinel6: "tgOLE"
  };
  const downloadedMedia = await levanterLib.getBuffer(mediaUrl, false);
  let mediaBuffer = downloadedMedia.buffer;
  if (!mediaBuffer) {
    return downloadedMedia.error;
  }
  try {
    if (stringTable.notEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel)) {
      delete mediaType[sessionId];
    } else {
      const tempFilePath = stringTable.callWithTwoArgs(joinPath, constants.TEMP_DIR, downloadedMedia.name);
      fsExtra.writeFileSync(tempFilePath, mediaBuffer);
      const mentionFilePath = stringTable.callWithTwoArgs(joinPath, __dirname, "../media/mention/" + sessionId + fileName);
      if (stringTable.strictEqual(stringTable.audioType, mediaType)) {
        if (stringTable.strictEqual(stringTable.obfuscatorSentinel2, stringTable.obfuscatorSentinel2)) {
          const convertedAudio = await levanterLib.getFfmpegBuffer(tempFilePath, "" + sessionId + fileName, stringTable.opusCodec);
          fsExtra.writeFileSync(mentionFilePath, convertedAudio);
        } else {
          delete stringTable[downloadedMedia.session].temp.spamLocks[mediaBuffer.remoteJid][af.participant];
        }
      } else if (stringTable.strictEqual(stringTable.stickerType, mediaType)) {
        if (stringTable.notEqual(stringTable.obfuscatorSentinel3, stringTable.obfuscatorSentinel4)) {
          const stickerBuffer = await levanterLib.sticker("" + sessionId + fileName.replace(stringTable.webp, ""), tempFilePath, stringTable.strictEqual(stringTable.imageType, downloadedMedia.type) ? 1 : 2, sessionId);
          fsExtra.writeFileSync(mentionFilePath.endsWith(stringTable.webp) ? mentionFilePath : stringTable.add(mentionFilePath, stringTable.webp), stickerBuffer);
        } else {
          mediaType.logger.error(sessionId, stringTable.antiWordViolationError);
        }
      } else {
        fsExtra.writeFileSync(mentionFilePath, mediaBuffer);
        if (fsExtra.existsSync(tempFilePath)) {
          fsExtra.unlinkSync(tempFilePath);
        }
      }
    }
  } catch (downloadError) {
    if (stringTable.strictEqual(stringTable.obfuscatorSentinel5, stringTable.obfuscatorSentinel6)) {
      downloadedMedia[mediaBuffer].parsedMention = af.parse(tempFilePath[mentionFilePath].env.MENTION);
    } else {
      return downloadError;
    }
  }
};
async function executeWarnAction(targetParticipant, groupJid, sessionId, sendQueue, waSocket, groupMetadata) {
  const stringTable = {
    callWithOneArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    invokeFunction: function (firstArg) {
      return firstArg();
    },
    testExecuteWarnActionCalled: "[TEST] executeWarnAction called:",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel: "xnHOB",
    obfuscatorSentinel2: "MjCbg",
    greaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    prepareMessage: "prepare_message",
    mentionPlaceholder: "&mention",
    participantRemove: "participant_remove",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel3: "SCbcn",
    subtract: function (firstArg, secondArg) {
      return firstArg - secondArg;
    },
    mentionTemplate: "{mention}",
    remainingPlaceholder: "&remaining",
    remainingTemplate: "{remaining}",
    warnPlaceholder: "&warn",
    warnTemplate: "{warn}",
    placeholderZero: "{0}",
    placeholderOne: "{1}",
    placeholderTwo: "{2}",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel4: "YkdOY",
    executeWarnActionError: "executeWarnAction failed"
  };
  const warnActionContext = {
    participant: targetParticipant,
    groupJid: groupJid,
    sessionId: sessionId
  };
  console.log(stringTable.testExecuteWarnActionCalled, warnActionContext);
  try {
    if (stringTable.strictEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel2)) {
      if (ab) {
        const deadApplyResult = ag.apply(targetParticipant, arguments);
        groupJid = null;
        return deadApplyResult;
      }
    } else {
      const deadApplyResult = botConfig[sessionId];
      const warnLimit = deadApplyResult.env.WARN_LIMIT || 3;
      const currentWarnCount = await levanterLib.setWarn(targetParticipant, groupJid, sessionId, warnLimit);
      if (stringTable.greaterThan(currentWarnCount, warnLimit)) {
        if (!(await levanterLib.isAdmin(groupMetadata.participants, waSocket.user.jid))) {
          sendQueue.queue.push({
            type: stringTable.prepareMessage,
            chat: groupJid,
            message: {
              text: levanterLib.lang.plugins.common.not_admin
            }
          });
          return;
        }
        if (await levanterLib.isAdmin(groupMetadata.participants, targetParticipant)) {
          sendQueue.queue.push({
            type: stringTable.prepareMessage,
            chat: groupJid,
            message: {
              text: levanterLib.lang.plugins.warn.cannot_remove_admin
            }
          });
          return;
        }
        const warnMention = "@" + levanterLib.jidToNum(targetParticipant);
        const kickMessageText = deadApplyResult.env.WARN_KICK_MESSAGE?.replace(stringTable.mentionPlaceholder, warnMention) || levanterLib.lang.plugins.warn.kick_default.format(warnMention);
        const kickMessage = {
          text: kickMessageText
        };
        const kickMentionJids = {
          mentionedJid: [targetParticipant]
        };
        const kickMessageContext = {
          contextInfo: kickMentionJids
        };
        const kickQueueItem = {
          type: stringTable.prepareMessage,
          chat: groupJid,
          message: kickMessage,
          options: kickMessageContext
        };
        sendQueue.queue.push(kickQueueItem);
        await levanterLib.deleteWarn(targetParticipant, groupJid, sessionId);
        sendQueue.queue.push({
          type: stringTable.participantRemove,
          chat: groupJid,
          participant: targetParticipant
        });
      } else if (stringTable.strictEqual(stringTable.obfuscatorSentinel3, stringTable.obfuscatorSentinel3)) {
        const warnMentionText = "@" + levanterLib.jidToNum(targetParticipant);
        const remainingWarns = stringTable.subtract(warnLimit, currentWarnCount);
        const warnMessage = (deadApplyResult.env.WARN_MESSAGE || levanterLib.lang.plugins.warn.warn_default).replace(stringTable.mentionPlaceholder, warnMentionText).replace(stringTable.mentionTemplate, warnMentionText).replace(stringTable.remainingPlaceholder, remainingWarns).replace(stringTable.remainingTemplate, remainingWarns).replace(stringTable.warnPlaceholder, warnLimit).replace(stringTable.warnTemplate, warnLimit).replace(stringTable.placeholderZero, warnMentionText).replace(stringTable.placeholderOne, remainingWarns).replace(stringTable.placeholderTwo, warnLimit);
        const warnMessageContent = {
          text: warnMessage
        };
        const warnMentionJids = {
          mentionedJid: [targetParticipant]
        };
        const warnMessageContext = {
          contextInfo: warnMentionJids
        };
        const warnQueueItem = {
          type: stringTable.prepareMessage,
          chat: groupJid,
          message: warnMessageContent,
          options: warnMessageContext
        };
        sendQueue.queue.push(warnQueueItem);
      } else {
        a9 = aa;
      }
    }
  } catch (warnActionError) {
    if (stringTable.notEqual(stringTable.obfuscatorSentinel4, stringTable.obfuscatorSentinel4)) {
      const deadDecoderResult = SnDPDt.callFnOneArg(a9, SnDPDt.addValues(SnDPDt.addValues2(SnDPDt.returnFunctionPrefix, SnDPDt.returnThisConstructor), ");"));
      aa = SnDPDt.invokeFn(deadDecoderResult);
    } else {
      levanterLib.logger.error(warnActionError, stringTable.executeWarnActionError);
    }
  }
}
async function handleAntiWordViolation(antiWordResult, messageCtx, messageKey, rawMessage, messageQueue, waSocket, groupMetadata) {
  const stringTable = {
    subtract: function (firstArg, secondArg) {
      return firstArg - secondArg;
    },
    mentionPlaceholder: "&mention",
    mentionTemplate: "{mention}",
    remainingPlaceholder: "&remaining",
    remainingTemplate: "{remaining}",
    warnPlaceholder: "&warn",
    warnTemplate: "{warn}",
    placeholderZero: "{0}",
    placeholderOne: "{1}",
    placeholderTwo: "{2}",
    prepareMessage: "prepare_message",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    fulfilledStatus: "fulfilled",
    bulkDeleteAction: "bulk_delete",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    kickAction: "kick",
    participantRemove: "participant_remove",
    warnAction: "warn",
    callWithSixArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg);
    },
    obfuscatorSentinel: "ObFsG",
    obfuscatorSentinel2: "KdMlT",
    antiWordViolationError: "handleAntiWordViolation failed"
  };
  if (stringTable.notEqual(stringTable.fulfilledStatus, antiWordResult.status) || !antiWordResult.value) {
    return;
  }
  const violationAction = antiWordResult.value;
  if (violationAction && messageCtx.botIsAdmin) {
    try {
      await levanterLib.markDeleted(messageCtx.session, messageKey.id);
      messageQueue.deleteQueue.push({
        type: stringTable.bulkDeleteAction,
        chat: messageKey.remoteJid,
        key: messageKey,
        delay: 300,
        options: {}
      });
      if (stringTable.strictEqual(stringTable.kickAction, violationAction)) {
        await messageQueue.queue.push({
          type: stringTable.participantRemove,
          chat: messageKey.remoteJid,
          participant: messageCtx.participant
        });
      } else if (stringTable.strictEqual(stringTable.warnAction, violationAction)) {
        await stringTable.callWithSixArgs(executeWarnAction, messageCtx.participant, messageKey.remoteJid, messageCtx.session, messageQueue, waSocket, groupMetadata);
      }
    } catch (antiWordError) {
      if (stringTable.notEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel2)) {
        levanterLib.logger.error(antiWordError, stringTable.antiWordViolationError);
      } else {
        const deadWarnMention = "@" + deadRemainingWarns.jidToNum(deadWarnMessage);
        const deadRemainingWarns = stringTable.subtract(deadWarnContent, deadWarnMentions);
        const deadWarnMessage = (deadWarnContext.env.WARN_MESSAGE || deadWarnItem.lang.plugins.warn.warn_default).replace(stringTable.mentionPlaceholder, deadWarnMention).replace(stringTable.mentionTemplate, deadWarnMention).replace(stringTable.remainingPlaceholder, deadRemainingWarns).replace(stringTable.remainingTemplate, deadRemainingWarns).replace(stringTable.warnPlaceholder, aq).replace(stringTable.warnTemplate, ar).replace(stringTable.placeholderZero, deadWarnMention).replace(stringTable.placeholderOne, deadRemainingWarns).replace(stringTable.placeholderTwo, as);
        const deadWarnContent = {
          text: deadWarnMessage
        };
        const deadWarnMentions = {
          mentionedJid: [av]
        };
        const deadWarnContext = {
          contextInfo: deadWarnMentions
        };
        const deadWarnItem = {
          type: stringTable.prepareMessage,
          chat: au,
          message: deadWarnContent,
          options: deadWarnContext
        };
        at.queue.push(deadWarnItem);
      }
    }
  }
}
async function handleAntiSpamViolation(antiSpamResult, messageCtx, messageKey, messageQueue, waSocket, groupMetadata) {
  const stringTable = {
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    nullLiteral: "null",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    falseLiteral: "false",
    greaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    antiDebugPattern: "(((.+)+)+)+$",
    prepareMessage: "prepare_message",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    fulfilledStatus: "fulfilled",
    testHandleAntiSpamViolationSkipped: "[TEST] handleAntiSpamViolation skipped:",
    bulkDeleteAction: "bulk_delete",
    add: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    callWithOneArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    multiply: function (firstArg, secondArg) {
      return firstArg * secondArg;
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    kickAction: "kick",
    hasPropertyIn: function (firstArg, secondArg) {
      return firstArg in secondArg;
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel: "hLcqN",
    obfuscatorSentinel2: "XWHNK",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    obfuscatorSentinel3: "tEFzM",
    participantRemove: "participant_remove",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    mentionPlaceholder: "&mention",
    obfuscatorSentinel4: "BcovG",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    warnAction: "warn",
    callWithSixArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg);
    },
    testHandleAntiSpamViolationError: "[TEST] handleAntiSpamViolation ERROR:",
    antiSpamViolationError: "handleAntiSpamViolation failed"
  };
  if (stringTable.notEqual(stringTable.fulfilledStatus, antiSpamResult.status) || !antiSpamResult.value) {
    return;
  }
  const spamCheckResult = antiSpamResult.value;
  if (!spamCheckResult.isSpam || !messageCtx.botIsAdmin) {
    console.log(stringTable.testHandleAntiSpamViolationSkipped, {
      isSpam: spamCheckResult.isSpam,
      botIsAdmin: messageCtx.botIsAdmin
    });
    return;
  }
  const {
    action: spamAction
  } = spamCheckResult;
  botConfig[messageCtx.session].temp.spamLocks ||= {};
  botConfig[messageCtx.session].temp.spamLocks[messageKey.remoteJid] ||= {};
  if (!botConfig[messageCtx.session].temp.spamLocks[messageKey.remoteJid][messageCtx.participant]) {
    botConfig[messageCtx.session].temp.spamLocks[messageKey.remoteJid][messageCtx.participant] = true;
    try {
      const spamMessageKeys = (botConfig[messageCtx.session].temp.spam?.[messageKey.remoteJid]?.[messageCtx.participant]?.keys || []).filter(spamMessageKey => spamMessageKey.participant === messageCtx.participant);
      for (const spamMessageKey of spamMessageKeys) {
        await levanterLib.markDeleted(messageCtx.session, spamMessageKey.id);
        messageQueue.deleteQueue.push({
          type: stringTable.bulkDeleteAction,
          chat: messageKey.remoteJid,
          key: spamMessageKey,
          delay: stringTable.add(500, stringTable.callWithOneArg(getFloor, stringTable.multiply(1000, Math.random()))),
          options: {}
        });
      }
      if (stringTable.strictEqual(stringTable.kickAction, spamAction)) {
        if (!stringTable.hasPropertyIn(messageCtx.participant, participantsBeingKicked)) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel2)) {
            const deadDisabledConfig = {
              enabled: false
            };
            if (!messageQueue || stringTable.strictEqual(stringTable.nullLiteral, waSocket) || stringTable.strictEqual(stringTable.falseLiteral, groupMetadata)) {
              return deadDisabledConfig;
            }
            const deadConfigParts = stringTable.trim().split(/\s+/);
            return {
              enabled: true,
              destination: deadConfigParts[0],
              scope: stringTable.greaterThan(deadConfigParts.length, 1) ? deadConfigParts[1].toLowerCase() : null
            };
          } else {
            participantsBeingKicked[messageCtx.participant] = 1;
            try {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel3, stringTable.obfuscatorSentinel3)) {
                return messageCtx.toString().search(ligTqP.antiDebugPattern).toString().constructor(messageKey).search(ligTqP.antiDebugPattern);
              } else {
                const deadConfigParts = {
                  type: stringTable.participantRemove,
                  chat: messageKey.remoteJid,
                  participant: messageCtx.participant
                };
                messageQueue.queue.push(deadConfigParts);
                if (stringTable.notEqual(stringTable.falseLiteral, botConfig[messageCtx.session].env.ANTISPAM_MSG)) {
                  messageQueue.queue.push({
                    type: stringTable.prepareMessage,
                    chat: messageKey.remoteJid,
                    message: {
                      text: botConfig[messageCtx.session].env.ANTISPAM_MSG.replace(stringTable.mentionPlaceholder, "@" + levanterLib.jidToNum(messageCtx.participant))
                    },
                    options: {
                      contextInfo: {
                        mentionedJid: [messageCtx.participant]
                      }
                    }
                  });
                }
              }
            } catch (spamKickError) {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel4, stringTable.obfuscatorSentinel4)) {
                const spamViolationError = {
                  mentionedJid: [spamMessageKey.participant]
                };
                const deadVoteContext = {
                  contextInfo: spamViolationError
                };
                const deadVoteText = "@" + stringTable.jidToNum(spamCheckResult.participant) + " voted for " + spamAction.message.reactionMessage.text + "\n\n" + spamMessageKeys;
                const deadVoteContextRef = deadVoteContext;
                const deadVoteMessage = {
                  text: deadVoteText
                };
                const deadVoteItem = {
                  type: stringTable.prepareMessage,
                  chat: deadDisabledConfig.remoteJid,
                  message: deadVoteMessage,
                  options: deadVoteContextRef
                };
                ak.queue.push(deadVoteItem);
                return;
              } else {
                levanterLib.logger.error(spamKickError, "[ANTISPAM] Failed to kick " + messageCtx.participant + " from " + messageKey.remoteJid);
              }
            } finally {
              delete participantsBeingKicked[messageCtx.participant];
            }
          }
        }
      } else if (stringTable.strictEqual(stringTable.warnAction, spamAction)) {
        await stringTable.callWithSixArgs(executeWarnAction, messageCtx.participant, messageKey.remoteJid, messageCtx.session, messageQueue, waSocket, groupMetadata);
      }
    } catch (spamViolationError) {
      console.error(stringTable.testHandleAntiSpamViolationError, spamViolationError.message, spamViolationError.stack);
      levanterLib.logger.error(spamViolationError, stringTable.antiSpamViolationError);
    } finally {
      delete botConfig[messageCtx.session].temp.spamLocks[messageKey.remoteJid][messageCtx.participant];
    }
  }
}
async function handleAntiLinkViolation(antiLinkResult, messageCtx, messageKey, messageQueue, waSocket, groupMetadata) {
  const stringTable = {
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    prepareMessage: "prepare_message",
    notEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    fulfilledStatus: "fulfilled",
    bulkDeleteAction: "bulk_delete",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    kickAction: "kick",
    participantRemove: "participant_remove",
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    warnAction: "warn",
    callWithSixArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg);
    },
    strictEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    obfuscatorSentinel: "fiqha",
    obfuscatorSentinel2: "ybwbX",
    antiLinkViolationError: "handleAntiLinkViolation failed"
  };
  if (stringTable.notEqual(stringTable.fulfilledStatus, antiLinkResult.status) || !antiLinkResult.value) {
    return;
  }
  const violationAction = antiLinkResult.value;
  if (violationAction && messageCtx.botIsAdmin) {
    try {
      await levanterLib.markDeleted(messageCtx.session, messageKey.id);
      messageQueue.deleteQueue.push({
        type: stringTable.bulkDeleteAction,
        chat: messageKey.remoteJid,
        key: messageKey,
        delay: 300,
        options: {}
      });
      if (stringTable.strictEqual(stringTable.kickAction, violationAction)) {
        await messageQueue.queue.push({
          type: stringTable.participantRemove,
          chat: messageKey.remoteJid,
          participant: messageCtx.participant
        });
      } else if (stringTable.strictEqual(stringTable.warnAction, violationAction)) {
        await stringTable.callWithSixArgs(executeWarnAction, messageCtx.participant, messageKey.remoteJid, messageCtx.session, messageQueue, waSocket, groupMetadata);
      }
    } catch (antiLinkError) {
      if (stringTable.strictEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel2)) {
        const deadMentionFile = deadMentionMessage.readFileSync(stringTable.callWithTwoArgs(deadMentionItem, al, "../media/mention/" + am.session + an));
        const deadMentionMessage = {
          [aq[ar]]: deadMentionFile,
          ...as
        };
        const deadMentionItem = {
          type: stringTable.prepareMessage,
          chat: ap.remoteJid,
          message: deadMentionMessage,
          options: at
        };
        ao.queue.push(deadMentionItem);
      } else {
        levanterLib.logger.error(antiLinkError, stringTable.antiLinkViolationError);
      }
    }
  }
}
let spamFlagged = false;
async function processSecurityChecks(messageCtx, messageKey, rawMessage, botClient, waSocket, groupMetadata, hasUrls, isNotWhitelisted) {
  const stringTable = {
    testProcessSecurityChecksStart: "[TEST] processSecurityChecks START:",
    testAntiSpamConditionCheck: "[TEST] Anti-Spam Condition Check:",
    logicalAnd: function (firstArg, secondArg) {
      return firstArg && secondArg;
    },
    callWithSevenArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg);
    },
    invokeFunction: function (firstArg) {
      return firstArg();
    },
    callWithSixArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg);
    },
    processSecurityChecksError: "processSecurityChecks failed"
  };
  if (process.env.LEVANTER_TEST) {
    spamFlagged = true;
  }
  if (process.env.LEVANTER_TEST) {
    console.log(stringTable.testProcessSecurityChecksStart, {
      hasUrls: hasUrls,
      is_not_white: isNotWhitelisted,
      spamFlag: spamFlagged
    });
    console.log(stringTable.testAntiSpamConditionCheck, {
      is_not_white: isNotWhitelisted,
      spamFlag: spamFlagged,
      isGroup: messageCtx.isGroup,
      notBot: !messageCtx.isBot,
      notFromMe: !messageCtx.fromMe,
      notVotes: !messageCtx.votes,
      notAdmin: !messageCtx.admin
    });
  }
  try {
    const [antiWordResult, antiSpamResult, antiLinkResult] = await Promise.allSettled([messageCtx.text && isNotWhitelisted && messageCtx.isGroup && !messageCtx.fromMe && !messageCtx.votes && !messageCtx.admin ? antiLink.isWords(messageCtx.text, messageKey.remoteJid, messageCtx.session) : Promise.resolve(false), !stringTable.logicalAnd(isNotWhitelisted, spamFlagged) || !messageCtx.isGroup || messageCtx.isBot || messageCtx.fromMe || messageCtx.votes || messageCtx.admin ? Promise.resolve(false) : miscUtils.isSpam(messageKey.remoteJid, messageCtx.participant, messageKey, rawMessage.type, messageCtx.text || "", messageCtx.mentions || [], hasUrls, messageCtx.session), messageCtx.text && isNotWhitelisted && messageCtx.isGroup && !messageCtx.fromMe && !messageCtx.votes && !messageCtx.admin ? antiLink.isAntiLink(messageCtx.text, messageKey.remoteJid, messageCtx.session) : Promise.resolve(false)]);
    const fetchGroupMetadata = async () => messageCtx.isGroup ? groupMetadata || (await botConfig[messageCtx.session].fetchGroupMetadata(messageKey.remoteJid)) : null;
    await Promise.all([stringTable.callWithSevenArgs(handleAntiWordViolation, antiWordResult, messageCtx, messageKey, rawMessage, botClient, waSocket, await stringTable.invokeFunction(fetchGroupMetadata)), stringTable.callWithSixArgs(handleAntiSpamViolation, antiSpamResult, messageCtx, messageKey, botClient, waSocket, await stringTable.invokeFunction(fetchGroupMetadata)), stringTable.callWithSixArgs(handleAntiLinkViolation, antiLinkResult, messageCtx, messageKey, botClient, waSocket, await stringTable.invokeFunction(fetchGroupMetadata))]);
  } catch (securityCheckError) {
    levanterLib.logger.error(securityCheckError, stringTable.processSecurityChecksError);
  }
}
if (integrityCheckPassed) {
  exports.handler = async (incomingMessage, botClient, getMessage) => {
    const stringTable = {
      antiLinkViolationError: "handleAntiLinkViolation failed",
      testSecurityCheckCaughtError: "[TEST] Security check caught error:",
      securityCheckError: "Security check error",
      add: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      typePrefix: "type/",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      failedErrorNotification: "Failed to send error notification",
      prepareMessage: "prepare_message",
      groupJidSuffix: "@g.us",
      noGroupMessageScope: "no-gm",
      noPrivateMessageScope: "no-pm",
      executeWarnActionError: "executeWarnAction failed",
      whatsappNetSuffix: "@s.whatsapp.net",
      logicalOr: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      processSecurityChecksError: "processSecurityChecks failed",
      greaterThan: function (firstArg, secondArg) {
        return firstArg > secondArg;
      },
      base64Encoding: "base64",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      zeroAtWhatsappNet: "0@s.whatsapp.net",
      statusBroadcastJid: "status@broadcast",
      testHandleAntiSpamViolationERROR: "[TEST] handleAntiSpamViolation ERROR:",
      antiSpamViolationError: "handleAntiSpamViolation failed",
      failedAutoJoin: "Failed to join group via auto-join",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel: "bJruZ",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      trueLiteral: "true",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      greaterThan: function (firstArg, secondArg) {
        return firstArg > secondArg;
      },
      logicalAnd: function (firstArg, secondArg) {
        return firstArg && secondArg;
      },
      eventPrefix: "EVENT_",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      eventMessage: "eventMessage",
      eventType: "event",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      lidKey: "lid",
      obfuscatorSentinel2: "osGnU",
      obfuscatorSentinel3: "qsVWB",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel4: "eghYQ",
      obfuscatorSentinel5: "hLDFN",
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      reactionMessage: "reactionMessage",
      obfuscatorSentinel6: "bYYik",
      notReplyMessage: "not_reply_message",
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      reactionMessageEvent: "reaction.message",
      pollUpdateMessage: "pollUpdateMessage",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithThreeArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      },
      groupStatusMentionMessage: "groupStatusMentionMessage",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel7: "iMLfj",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      kickAction: "kick",
      participantRemove: "participant_remove",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      warnAction: "warn",
      add: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      handlerStep5CreatingCtx: "[Handler] Step 5: creating ctx...",
      callWithFiveArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg);
      },
      protocolMessage: "protocolMessage",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      messageDeletedEvent: "message.deleted",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      forwardAction: "forward",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      messageEditedEvent: "message.edited",
      nullLiteral: "null",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      subtract: function (firstArg, secondArg) {
        return firstArg - secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      obfuscatorSentinel8: "PzHWA",
      callWithThreeArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      },
      greaterThanOrEqual: function (firstArg, secondArg) {
        return firstArg >= secondArg;
      },
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel9: "SxRXI",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      editedMessageTemplate: "           Message edited #{0}",
      placeholderZero: "{0}",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      obfuscatorSentinel10: "QjSGT",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      groupInviteMessage: "groupInviteMessage",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel11: "YSWEF",
      multiply: function (firstArg, secondArg) {
        return firstArg * secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      obfuscatorSentinel12: "nuaxX",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      joined: "_Joined_",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      obfuscatorSentinel13: "xIzMS",
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      looseNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      obfuscatorSentinel14: "tcYfU",
      obfuscatorSentinel15: "jVBlS",
      httpPrefix: "http",
      imageType: "image",
      videoType: "video",
      audioType: "audio",
      webpType: "webp",
      stickerType: "sticker",
      textType: "text",
      obfuscatorSentinel16: "VxfiU",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      webPlatform: "web",
      obfuscatorSentinel17: "JjYkG",
      obfuscatorSentinel18: "AzWdi",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      stringType: "string",
      botIdPrefix3EB0: "3EB0",
      botIdPrefixBAE5: "BAE5",
      botPlatform: "bot",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      falseLiteral: "false",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel19: "EiBfg",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel20: "TnovC",
      obfuscatorSentinel21: "lCsjp",
      mentionPlaceholder: "&mention",
      stickerMessage: "stickerMessage",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      audioMessage: "audioMessage",
      playedReceipt: "played",
      readReceipt: "read",
      logicalOr: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      obfuscatorSentinel22: "cNlNB",
      obfuscatorSentinel23: "FIKWo",
      joinSuffix: "join",
      obfuscatorSentinel24: "aLOCR",
      obfuscatorSentinel25: "dySmD",
      obfuscatorSentinel26: "cGqQl",
      obfuscatorSentinel27: "nMJOR",
      lidSuffix: "@lid",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      ptvMessage: "ptvMessage",
      viewOnceMessageV2Extension: "viewOnceMessageV2Extension",
      ephemeralMessage: "ephemeralMessage",
      viewOnceMessage: "viewOnceMessage",
      viewOnceMessageV2: "viewOnceMessageV2",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      incomingMessageEvent: "incoming.message",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      conversationType: "conversation",
      extendedTextMessage: "extendedTextMessage",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel28: "hoFbK",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      lessThan: function (firstArg, secondArg) {
        return firstArg < secondArg;
      },
      obfuscatorSentinel29: "bQoKd",
      testTicTacToeMoveDetectedCode: "[TEST] TicTacToe move detected, code:",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      obfuscatorSentinel30: "nSrNU",
      obfuscatorSentinel31: "kMdtm",
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      lastseenPlaceholder: "#lastseen",
      subtract: function (firstArg, secondArg) {
        return firstArg - secondArg;
      },
      divide: function (firstArg, secondArg) {
        return firstArg / secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      obfuscatorSentinel32: "xOcfu",
      obfuscatorSentinel33: "dYaUC",
      obfuscatorSentinel34: "jHkCI",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      mp4Type: "mp4",
      gifType: "gif",
      obfuscatorSentinel35: "FzvHf",
      logicalAnd: function (firstArg, secondArg) {
        return firstArg && secondArg;
      },
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      undefinedLiteral: "undefined",
      notEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      obfuscatorSentinel36: "dKudU",
      obfuscatorSentinel37: "iiJHH",
      callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      obfuscatorSentinel38: "cLsQU",
      obfuscatorSentinel39: "QBNEt",
      obfuscatorSentinel40: "NHBZc",
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      obfuscatorSentinel41: "zdrKe",
      obfuscatorSentinel42: "AoCCO",
      callWithNineArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg, ninthArg, tenthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg, ninthArg, tenthArg);
      },
      invokeFunction: function (firstArg) {
        return firstArg();
      },
      add: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      add: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      add: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      looseNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      looseEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      strictEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      testCommandCompletedSuccessfully: "[TEST] Command completed successfully",
      callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      objectType: "object",
      callWithOneArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      handlerErrorCaught: "Handler error caught"
    };
    if (!jidNormalizedUser) {
      const baileysHelpers = await stringTable.invokeFunction(loadBaileys);
      jidNormalizedUser = baileysHelpers.jidNormalizedUser;
      getContentType = baileysHelpers.getContentType;
      normalizeMessageContent = baileysHelpers.normalizeMessageContent;
      isJidGroup = baileysHelpers.isJidGroup;
      delay = baileysHelpers.delay;
      downloadMediaMessage = baileysHelpers.downloadMediaMessage;
      getAggregateVotesInPollMessage = baileysHelpers.getAggregateVotesInPollMessage;
      getKeyAuthor = baileysHelpers.getKeyAuthor;
      decryptPollVote = baileysHelpers.decryptPollVote;
    }
    const waSocket = botClient.session;
    const botState = botClient.botState;
    const debugRestartEnabled = stringTable.strictEqual(stringTable.trueLiteral, process.env.DEBUG_RESTART);
    if (debugRestartEnabled) {
      levanterLib.logger.info("[Handler] Entry: msg=" + incomingMessage.key?.id?.slice(-8) + ", connected=" + botState?.connected + ", sessionValid=" + !!waSocket);
    }
    if (stringTable.notEqual(botState.id, waSocket.levanterId)) {
      if (debugRestartEnabled) {
        levanterLib.logger.warn("[Handler] Session ID mismatch: " + botState.id + " !== " + waSocket.levanterId);
      }
      return;
    }
    const ownerJid = botState.bot;
    let deletedMessageHandled = false;
    let selfCommandToggle = false;
    spamFlagged ||= stringTable.greaterThan(process.uptime(), 60);
    const {
      key: messageKey,
      message: rawMessage,
      pushName: pushName,
      messageTimestamp: messageTimestamp
    } = incomingMessage;
    if (!rawMessage || messageKey && stringTable.looseEqual(stringTable.statusBroadcastJid, messageKey.remoteJid) || !botState) {
      if (stringTable.logicalAnd(debugRestartEnabled, !rawMessage)) {
        levanterLib.logger.warn("[Handler] No message content for " + messageKey?.id?.slice(-8));
      }
    } else {
      try {
        let ctx = {
          session: botState.id
        };
        if (botConfig[ctx.session].DISABLE_BOT_JIDS.includes(messageKey.participantAlt || messageKey.participant) || botState.bbb.includes(messageKey.participantAlt || messageKey.participant) || botState.bbb.includes(messageKey.remoteJidAlt || messageKey.remoteJid)) {
          return;
        }
        ctx.message = messageKey.id.startsWith(stringTable.eventPrefix) ? rawMessage : stringTable.callWithOneArg(normalizeMessageContent, rawMessage);
        ctx.type = stringTable.callWithOneArg(getContentType, ctx.message) || Object.keys(ctx.message)[0];
        if (!ctx.type) {
          return;
        }
        if (stringTable.strictEqual(stringTable.eventMessage, ctx.type)) {
          ctx.type = stringTable.eventType;
          ctx.event_action = ctx.message.eventMessage.action;
        }
        ctx.isGroup = stringTable.callWithOneArg(isJidGroup, messageKey.remoteJid);
        let groupMetadata = null;
        const cachedGroupMetadata = ctx.isGroup ? botConfig[ctx.session].groupMetadata[messageKey.remoteJid] : null;
        if (cachedGroupMetadata && cachedGroupMetadata.participants) {
          groupMetadata = cachedGroupMetadata;
        }
        const fetchGroupMetadata = async () => ctx.isGroup ? groupMetadata || (groupMetadata = await botConfig[ctx.session].fetchGroupMetadata(messageKey.remoteJid), groupMetadata) : null;
        const ownLid = stringTable.callWithOneArg(stripLidSuffix, waSocket.user.lid);
        const ownJid = waSocket.user.jid;
        const isOwner = stringTable.strictEqual(true, messageKey.fromMe) || stringTable.strictEqual(messageKey.participant, ownLid) || !ctx.isGroup && (stringTable.strictEqual(messageKey.remoteJid, ownJid) || stringTable.strictEqual(messageKey.remoteJid, ownLid) || stringTable.strictEqual(messageKey.remoteJidAlt, ownJid) || stringTable.strictEqual(messageKey.remoteJidAlt, ownLid));
        let participantJid;
        if (ctx.isGroup) {
          if (messageKey.participantAlt || messageKey.participant) {
            const normalizedParticipantJid = stringTable.callWithOneArg(jidNormalizedUser, messageKey.participantAlt || messageKey.participant) || messageKey.participantAlt || messageKey.participant;
            participantJid = normalizedParticipantJid && normalizedParticipantJid.endsWith(stringTable.lidKey) && (await botConfig[ctx.session].findJid(normalizedParticipantJid)) || normalizedParticipantJid;
          } else {
            participantJid = isOwner ? waSocket.user.jid : incomingMessage.participantAlt || incomingMessage.participant;
          }
          if (!participantJid) {
            levanterLib.logger.warn("[Handler] Failed to resolve participant for group message " + messageKey.id + " in " + messageKey.remoteJid + ". Type: " + ctx.type + "  Message: " + JSON.stringify(incomingMessage) + " ");
          }
        } else if (isOwner) {
          participantJid = waSocket.user.jid;
        } else if (stringTable.strictEqual(stringTable.obfuscatorSentinel2, stringTable.obfuscatorSentinel3)) {
          a9.logger.error(aa, stringTable.antiLinkViolationError);
        } else {
          const dmRemoteJid = messageKey.remoteJid?.endsWith(stringTable.whatsappNetSuffix) ? messageKey.remoteJid : null;
          const dmRemoteJidAlt = messageKey.remoteJidAlt?.endsWith(stringTable.whatsappNetSuffix) ? messageKey.remoteJidAlt : null;
          participantJid = stringTable.logicalOr(dmRemoteJid, dmRemoteJidAlt) || messageKey.remoteJidAlt || messageKey.remoteJid;
        }
        if (debugRestartEnabled) {
          levanterLib.logger.info("[Handler] Step 2: _p resolved = " + participantJid?.slice(0, 20) + "...");
        }
        if (ctx.isGroup) {
          if (participantJid && participantJid.endsWith(stringTable.whatsappNetSuffix)) {
            ctx.participant = participantJid;
          } else if (stringTable.notEqual(stringTable.obfuscatorSentinel4, stringTable.obfuscatorSentinel5)) {
            const participantGroupMetadata = groupMetadata || (await stringTable.invokeFunction(fetchGroupMetadata));
            const matchedParticipant = participantGroupMetadata?.participants.find(groupParticipant => groupParticipant.id === participantJid || groupParticipant.phoneNumber === participantJid || groupParticipant.lid === participantJid);
            ctx.participant = matchedParticipant?.phoneNumber || matchedParticipant?.id || participantJid;
          } else if (a9) {
            return aa.replace(/:\d+/, "");
          }
        } else {
          ctx.participant = participantJid;
        }
        ctx.key = messageKey;
        ctx.mentions = [];
        ctx.pushName = pushName && pushName.replace(/\n/g, "") || "";
        ctx.username = messageKey.participantUsername || !isOwner && messageKey.remoteJidUsername || "";
        ctx.fromMe = ctx.participant && (stringTable.looseEqual(ctx.participant, waSocket.user.jid) || stringTable.looseEqual(ctx.participant, ownLid));
        if (debugRestartEnabled) {
          levanterLib.logger.info("[Handler] Step 3: participant=" + ctx.participant?.slice(0, 20) + ", fromMe=" + ctx.fromMe + ", type=" + ctx.type);
        }
        if (stringTable.strictEqual(stringTable.reactionMessage, ctx.type)) {
          if (ctx.isGroup && ctx.message.reactionMessage.key.fromMe && ctx.message.reactionMessage.text) {
            if (stringTable.notEqual(stringTable.obfuscatorSentinel6, stringTable.obfuscatorSentinel6)) {
              const voteResult = {
                a: ag + "-" + ah,
                b: ai,
                c: aj
              };
              ad.post(af + "/xerror", voteResult).catch(() => {});
            } else {
              const voteResult = await levanterLib.participateInVote(messageKey.remoteJid, ctx.message.reactionMessage.text, ctx.participant, stringTable.notReplyMessage, ctx.session);
              if (voteResult) {
                const voteText = "@" + levanterLib.jidToNum(ctx.participant) + " voted for " + ctx.message.reactionMessage.text + "\n\n" + voteResult;
                const voteReplyOptions = {
                  contextInfo: {
                    mentionedJid: [ctx.participant]
                  }
                };
                const voteReplyText = {
                  text: voteText
                };
                const voteReplyItem = {
                  type: stringTable.prepareMessage,
                  chat: messageKey.remoteJid,
                  message: voteReplyText,
                  options: voteReplyOptions
                };
                botClient.queue.push(voteReplyItem);
                return;
              }
            }
          }
          const reactionEventUser = {
            user: waSocket.user
          };
          ctx.text = ctx.message.reactionMessage.text || "";
          stringTable.invokeFunction(refreshGlobalSockId);
          levanterLib.levanter.emit(stringTable.reactionMessageEvent, new Message(reactionEventUser, ctx, false, waSocket));
          return;
        }
        if (stringTable.strictEqual(stringTable.pollUpdateMessage, ctx.type)) {
          const pollCreationMessage = await stringTable.callWithTwoArgs(getMessage, ctx.message.pollUpdateMessage.pollCreationMessageKey, ctx.session);
          if (!pollCreationMessage) {
            return;
          }
          const pollMessageSecret = pollCreationMessage.messageContextInfo?.messageSecret;
          const pollCreatorJid = stringTable.callWithTwoArgs(getKeyAuthor, ctx.message.pollUpdateMessage.pollCreationMessageKey, waSocket.user.jid);
          const voterJid = stringTable.callWithTwoArgs(getKeyAuthor, messageKey, waSocket.user.jid);
          const decryptedVote = stringTable.callWithTwoArgs(decryptPollVote, ctx.message.pollUpdateMessage.vote, {
            pollEncKey: pollMessageSecret,
            pollCreatorJid: pollCreatorJid,
            pollMsgId: ctx.message.pollUpdateMessage.pollCreationMessageKey.id,
            voterJid: voterJid
          });
          const pollVotes = stringTable.callWithOneArg(getAggregateVotesInPollMessage, {
            message: pollCreationMessage,
            pollUpdates: [{
              vote: decryptedVote,
              pollUpdateMessageKey: messageKey
            }]
          });
          ctx.votes = pollVotes;
        }
        let isNotWhitelisted = !botConfig[ctx.session].WHITE_LIST_MAP.includes(ctx.participant);
        let isSudo = isOwner || ctx.participant && botConfig[ctx.session].TEMP_SUDO.includes(levanterLib.jidToNum(ctx.participant)) || ctx.participant && ctx.participant.endsWith(stringTable.lidKey) && (await stringTable.invokeFunction(fetchGroupMetadata)) && stringTable.callWithThreeArgs(isLidSudo, ctx.participant, await stringTable.invokeFunction(fetchGroupMetadata), botConfig[ctx.session].TEMP_SUDO);
        if (debugRestartEnabled) {
          levanterLib.logger.info("[Handler] Step 4: isSudo=" + isSudo + ", is_not_white=" + isNotWhitelisted);
        }
        if (isNotWhitelisted && stringTable.strictEqual(stringTable.groupStatusMentionMessage, ctx.type) && !ctx.fromMe) {
          if (stringTable.notEqual(stringTable.obfuscatorSentinel7, stringTable.obfuscatorSentinel7)) {
            const groupMentionConfig = ag.constructor.prototype.bind(ah);
            const deleteMentionItem = ai[aj];
            const antiGstatusConfig = ak[deleteMentionItem] || groupMentionConfig;
            groupMentionConfig.__proto__ = al.bind(am);
            groupMentionConfig.toString = antiGstatusConfig.toString.bind(antiGstatusConfig);
            an[deleteMentionItem] = groupMentionConfig;
          } else {
            const groupMentionConfig = await levanterLib.getGroupMention(ctx.session);
            if (!groupMentionConfig.enabled) {
              return;
            }
            if (levanterLib.parsedJid(groupMentionConfig.filter).includes(messageKey.remoteJid)) {
              return;
            }
            if (!groupMetadata) {
              return;
            }
            if (!(await levanterLib.isAdmin(groupMetadata.participants, waSocket.user.jid))) {
              return;
            }
            if (await levanterLib.isAdmin(groupMetadata.participants, ctx.participant)) {
              return;
            }
            const deleteMentionItem = {
              type: stringTable.prepareMessage,
              chat: messageKey.remoteJid,
              message: {}
            };
            deleteMentionItem.message.delete = messageKey;
            botClient.queue.push(deleteMentionItem);
            await stringTable.callWithOneArg(delay, 500);
            if (stringTable.strictEqual(stringTable.kickAction, groupMentionConfig.action)) {
              return botClient.queue.push({
                type: stringTable.participantRemove,
                chat: messageKey.remoteJid,
                participant: ctx.participant
              });
            }
            if (stringTable.strictEqual(stringTable.warnAction, groupMentionConfig.action)) {
              isSudo = true;
              ctx.text = stringTable.add(stringTable.add(botConfig[ctx.session].PREFIX, groupMentionConfig.action), ctx.participant);
              ctx.mentions = [ctx.participant];
            }
          }
        }
        if (isNotWhitelisted && stringTable.callWithTwoArgs(isGroupStatusPost, messageKey, ctx.type) && !ctx.fromMe) {
          const antiGstatusConfig = await levanterLib.getAntiGstatus(ctx.session);
          if (!antiGstatusConfig.enabled) {
            return;
          }
          if (antiGstatusConfig.jids.includes(messageKey.remoteJid)) {
            return;
          }
          const antiGstatusMetadata = groupMetadata || (await stringTable.invokeFunction(fetchGroupMetadata));
          if (!antiGstatusMetadata) {
            return;
          }
          if (!(await levanterLib.isAdmin(antiGstatusMetadata.participants, waSocket.user.jid))) {
            return;
          }
          if (await levanterLib.isAdmin(antiGstatusMetadata.participants, ctx.participant)) {
            return;
          }
          const deleteStatusItem = {
            type: stringTable.prepareMessage,
            chat: messageKey.remoteJid,
            message: {}
          };
          deleteStatusItem.message.deleteGroupStatus = messageKey;
          botClient.queue.push(deleteStatusItem);
          return;
        }
        ctx.edited = false;
        if (debugRestartEnabled) {
          levanterLib.logger.info(stringTable.handlerStep5CreatingCtx);
        }
        const pluginContext = stringTable.callWithFiveArgs(buildPluginContext, botConfig[ctx.session].env, botConfig[ctx.session].commands, botConfig[ctx.session].PREFIX, botConfig[ctx.session].AFK, botConfig[ctx.session].pluginsCount.count);
        if (stringTable.looseEqual(stringTable.protocolMessage, ctx.type)) {
          const protocolMessageContent = ctx.message[ctx.type];
          if (stringTable.notEqual(0, protocolMessageContent.type) && stringTable.notEqual(14, protocolMessageContent.type)) {
            return;
          }
          if (stringTable.strictEqual(0, protocolMessageContent.type)) {
            const deletedMessageContent = ctx.message[ctx.type];
            constants.chats.del("" + deletedMessageContent.key.remoteJid + deletedMessageContent.key.id);
            if (appConfig.API_ENABLED && deletedMessageContent.key) {
              levanterLib.levanter.emit(stringTable.messageDeletedEvent, {
                session: ctx.session,
                key: deletedMessageContent.key
              });
            }
            const {
              enabled: antiDeleteEnabled,
              destination: antiDeleteDestination,
              scope: antiDeleteScope
            } = stringTable.callWithOneArg(parseAntiDeleteConfig, botConfig[ctx.session].env.ANTI_DELETE);
            if (!developerBlockedGroups.includes(messageKey.remoteJid) && antiDeleteEnabled && stringTable.callWithTwoArgs(isScopeAllowed, antiDeleteScope, messageKey.remoteJid)) {
              const storedDeletedMessage = deletedMessageContent.key && (await levanterLib.getStoredMessage(ctx.session, deletedMessageContent.key.id));
              if (!storedDeletedMessage || storedDeletedMessage.deleted || stringTable.strictEqual(true, storedDeletedMessage.key.fromMe)) {
                return;
              }
              await levanterLib.markDeleted(ctx.session, deletedMessageContent.key.id);
              const forwardDestination = stringTable.callWithThreeArgs(resolveForwardDestination, antiDeleteDestination, messageKey.remoteJid, ownerJid);
              const deletedLinkPreview = {
                head: levanterLib.lang.extra.deleted_message,
                body: ""
              };
              const forwardedMessageItem = {
                type: stringTable.forwardAction,
                chat: forwardDestination,
                message: storedDeletedMessage,
                options: {}
              };
              forwardedMessageItem.options.quoted = storedDeletedMessage;
              forwardedMessageItem.options.linkPreview = deletedLinkPreview;
              await botClient.queue.push(forwardedMessageItem);
            }
            deletedMessageHandled = true;
            return;
          }
          if (stringTable.strictEqual(14, protocolMessageContent.type)) {
            const editedMessageContent = protocolMessageContent.editedMessage;
            const editedMessageType = stringTable.callWithOneArg(getContentType, editedMessageContent);
            const editedText = stringTable.callWithTwoArgs(extractMessageText, editedMessageContent, editedMessageType) || "";
            const editEventPayload = {
              session: ctx.session,
              key: protocolMessageContent.key,
              text: editedText,
              message: editedMessageContent
            };
            if (appConfig.API_ENABLED) {
              levanterLib.levanter.emit(stringTable.messageEditedEvent, editEventPayload);
            }
            const storedEditedMessage = await levanterLib.getStoredMessage(ctx.session, protocolMessageContent.key.id);
            if (!storedEditedMessage) {
              return;
            }
            const editMessageSecret = storedEditedMessage.message?.messageContextInfo?.messageSecret || ctx.message?.messageContextInfo?.messageSecret;
            const updatedMessageRecord = {
              key: storedEditedMessage.key,
              message: editMessageSecret ? {
                ...editedMessageContent,
                messageContextInfo: {
                  ...(editedMessageContent.messageContextInfo || {}),
                  messageSecret: editMessageSecret
                }
              } : editedMessageContent
            };
            const editRecord = await levanterLib.recordEdit(ctx.session, protocolMessageContent.key.id, updatedMessageRecord);
            if (stringTable.looseEqual(stringTable.nullLiteral, botConfig[ctx.session].env.ANTI_DELETE) && stringTable.looseEqual(stringTable.nullLiteral, botConfig[ctx.session].env.ANTI_EDIT)) {
              return;
            }
            const {
              enabled: antiEditEnabled,
              destination: antiEditDestination,
              scope: antiEditScope
            } = stringTable.callWithOneArg(parseAntiDeleteConfig, botConfig[ctx.session].env.ANTI_EDIT);
            if (stringTable.logicalAnd(editRecord, antiEditEnabled) && stringTable.callWithTwoArgs(isScopeAllowed, antiEditScope, messageKey.remoteJid)) {
              const lastHistoryEntry = editRecord.history[stringTable.subtract(editRecord.history.length, 1)];
              const lastEntryMessage = lastHistoryEntry && lastHistoryEntry.message || lastHistoryEntry;
              if (stringTable.notEqual(stringTable.callWithTwoArgs(extractMessageText, lastEntryMessage, stringTable.callWithOneArg(getContentType, lastEntryMessage)) || "", editedText)) {
                if (stringTable.strictEqual(stringTable.obfuscatorSentinel8, stringTable.obfuscatorSentinel8)) {
                  const editReportDestination = stringTable.callWithThreeArgs(resolveForwardDestination, antiEditDestination, messageKey.remoteJid, ownerJid);
                  let editHistoryText = "";
                  for (let historyIndex = stringTable.subtract(editRecord.history.length, 1); stringTable.greaterThanOrEqual(historyIndex, 0); historyIndex--) {
                    if (stringTable.notEqual(stringTable.obfuscatorSentinel9, stringTable.obfuscatorSentinel9)) {
                      ab.error(stringTable.testSecurityCheckCaughtError, ac.message);
                      ad.logger.error(editEventPayload, stringTable.securityCheckError);
                    } else {
                      const historyEntry = editRecord.history[historyIndex];
                      const entryMessage = historyEntry.message || historyEntry;
                      editHistoryText += "*#" + stringTable.add(historyIndex, 1) + "*\n" + (stringTable.callWithTwoArgs(extractMessageText, entryMessage, stringTable.callWithOneArg(getContentType, entryMessage)) || "") + "\n\n";
                    }
                  }
                  editHistoryText = editHistoryText.trim();
                  const firstHistoryEntry = editRecord.history[0];
                  const editHistoryMessage = {
                    text: editHistoryText
                  };
                  await botClient.queue.push({
                    type: stringTable.prepareMessage,
                    chat: editReportDestination,
                    message: editHistoryMessage,
                    options: {
                      quoted: firstHistoryEntry,
                      linkPreview: {
                        head: (levanterLib.lang.extra.edited_message || stringTable.editedMessageTemplate).replace(stringTable.placeholderZero, editRecord.editCount),
                        body: ""
                      }
                    }
                  });
                } else {
                  const deadBranchResult = aa.apply(ab, arguments);
                  ac = null;
                  return deadBranchResult;
                }
              }
            }
            ctx.message = protocolMessageContent.editedMessage;
            ctx.type = stringTable.callWithOneArg(getContentType, ctx.message);
            ctx.edited = true;
          }
        }
        let messageText = stringTable.callWithTwoArgs(extractMessageText, ctx.message, ctx.type);
        if (stringTable.looseEqual(stringTable.trueLiteral, botConfig[ctx.session].env.AJOIN)) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel10, stringTable.obfuscatorSentinel10)) {
            if (stringTable.looseEqual(stringTable.groupInviteMessage, ctx.type)) {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel11, stringTable.obfuscatorSentinel11)) {
                for (const groupInvite of ak) {
                  al = am.replace(groupInvite, "").trim();
                }
                ah.caption = ai.replace(stringTable.add(stringTable.typePrefix, aj), "").trim();
              } else {
                await stringTable.callWithOneArg(delay, 1000);
                const groupInvite = {
                  id: ctx.key.remoteJid,
                  key: ctx.key,
                  message: ctx.message[ctx.type]
                };
                const groupInviteRef = groupInvite;
                const joinCode = Math.floor(stringTable.add(stringTable.multiply(9000, Math.random()), 1000));
                const inviteQuotedRef = {
                  key: messageKey,
                  message: rawMessage
                };
                const inviteQuoteOptions = {
                  quoted: inviteQuotedRef
                };
                pendingGroupJoins[joinCode] = groupInviteRef;
                return await botClient.queue.push({
                  type: stringTable.prepareMessage,
                  chat: ownerJid,
                  message: {
                    text: "Send " + joinCode + ", to join"
                  },
                  options: inviteQuoteOptions
                });
              }
            }
            if (pendingGroupJoins[messageText] && stringTable.looseEqual(pendingGroupJoins[messageText].id, ctx.key.remoteJid)) {
              if (stringTable.strictEqual(stringTable.obfuscatorSentinel12, stringTable.obfuscatorSentinel12)) {
                await stringTable.callWithOneArg(delay, 1000);
                try {
                  const acceptQuotedRef = {
                    key: messageKey,
                    message: rawMessage
                  };
                  const acceptQuoteOptions = {
                    quoted: acceptQuotedRef
                  };
                  await waSocket.groupAcceptInviteV4(pendingGroupJoins[messageText].key, pendingGroupJoins[messageText].message);
                  await stringTable.callWithOneArg(delay, 1000);
                  await botClient.queue.push({
                    type: stringTable.prepareMessage,
                    chat: ownerJid,
                    message: {
                      text: stringTable.joined
                    },
                    options: acceptQuoteOptions
                  });
                } catch (acceptInviteError) {
                  if (stringTable.strictEqual(stringTable.obfuscatorSentinel13, stringTable.obfuscatorSentinel13)) {
                    levanterLib.logger.error(acceptInviteError, stringTable.failedAutoJoin);
                  } else {
                    if (!ah) {
                      return;
                    }
                    const deadMentionValue = ai.get(aj);
                    if (stringTable.notEqual(undefined, deadMentionValue)) {
                      return deadMentionValue;
                    }
                    const deadMentionParticipant = ak.participants.find(caughtError => caughtError.lid === deadMentionValue);
                    if (!deadMentionParticipant) {
                      return;
                    }
                    const groupMetadataValue = am.includes(an.jidToNum(deadMentionParticipant.phoneNumber));
                    ao.set(ap, groupMetadataValue);
                    return groupMetadataValue;
                  }
                } finally {
                  delete pendingGroupJoins[messageText];
                }
                return;
              } else {
                a9.logger.error(aa, stringTable.failedErrorNotification);
              }
            }
          } else {
            let groupMetadataValue = "```---ERROR REPORT---\n\nVersion : " + ah.VERSION + "\nMessage : " + ai + "\nError   : failed to fetch " + aj + "\nJid     : " + ak.remoteJid + "\ncommand : @mention\nPlatform : " + al.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
            const errorDetail = {
              text: groupMetadataValue
            };
            const deadErrorTarget = {
              key: ao,
              message: ap
            };
            errorDetail.queue.push({
              type: stringTable.prepareMessage,
              chat: deadErrorTarget,
              message: errorDetail,
              options: {
                quoted: deadErrorTarget
              }
            });
            return;
          }
        }
        ctx.admin = false;
        ctx.botIsAdmin = false;
        if (ctx.isGroup) {
          const groupMetadataValue = groupMetadata || (await stringTable.invokeFunction(fetchGroupMetadata));
          if (groupMetadataValue) {
            try {
              ctx.admin = await levanterLib.isAdmin(groupMetadataValue.participants, ctx.participant);
              ctx.botIsAdmin = await levanterLib.isAdmin(groupMetadataValue.participants, waSocket.user.jid);
            } catch (errorDetail) {}
          }
        }
        ctx.SUDO = isSudo;
        ctx.isForwarded = ctx.message[ctx.type]?.contextInfo?.isForwarded;
        const messageExpiration = ctx.message[ctx.type]?.contextInfo?.expiration;
        if (!ctx.isGroup && !ctx.fromMe && stringTable.looseNotEqual(stringTable.nullLiteral, botConfig[ctx.session].env.PERSONAL_MESSAGE) && (personalMessageSentCache[ctx.session] ||= new Set(), !personalMessageSentCache[ctx.session].has(ctx.participant))) {
          if (!(await stringTable.callWithTwoArgs(getPmMessage, ctx.participant, ctx.session))) {
            if (stringTable.notEqual(stringTable.obfuscatorSentinel14, stringTable.obfuscatorSentinel14)) {
              let personalMessageMediaType = ad[af];
              if (!personalMessageMediaType) {
                ag = 0;
                personalMessageMediaType = ah[ai];
              }
              aj++;
              return personalMessageMediaType;
            } else {
              if (!personalMessageMedia.done) {
                if (stringTable.strictEqual(stringTable.obfuscatorSentinel15, stringTable.obfuscatorSentinel15)) {
                  const personalMessageUrl = stringTable.callWithOneArg(isUrl, botConfig[ctx.session].env.PERSONAL_MESSAGE);
                  if (personalMessageUrl && personalMessageUrl.startsWith(stringTable.httpPrefix)) {
                    const personalMessageMedia = await levanterLib.getBuffer(personalMessageUrl, false);
                    if (personalMessageMedia.buffer && [stringTable.imageType, stringTable.videoType, stringTable.audioType].includes(personalMessageMedia.type)) {
                      personalMessageMedia.path = pathModule.join(__dirname, "../media/greet." + personalMessageMedia.mimetype.split("/")[1].split(".").pop());
                      fsExtra.writeFileSync(personalMessageMedia.path, personalMessageMedia.buffer);
                      personalMessageMedia.type = personalMessageMedia.mimetype.endsWith(stringTable.webpType) ? stringTable.stickerType : personalMessageMedia.type;
                      personalMessageMedia.message = botConfig[ctx.session].env.PERSONAL_MESSAGE.replace(personalMessageUrl, "").trim();
                    }
                  }
                  personalMessageMedia.done = true;
                  personalMessageMedia.message ||= botConfig[ctx.session].env.PERSONAL_MESSAGE;
                } else {
                  if (!aa) {
                    return true;
                  }
                  const deadScopeResult = ab.endsWith(stringTable.groupJidSuffix);
                  switch (ac) {
                    case "pm":
                    case stringTable.noGroupMessageScope:
                      return !deadScopeResult;
                    case "gm":
                    case stringTable.noPrivateMessageScope:
                      return deadScopeResult;
                    default:
                      return true;
                  }
                }
              }
              const personalMessageMediaType = personalMessageMedia.type ? personalMessageMedia.type : stringTable.textType;
              const personalMessageText = await levanterLib.uptimeQuoteReplace(personalMessageMedia.message);
              try {
                if (stringTable.notEqual(stringTable.obfuscatorSentinel16, stringTable.obfuscatorSentinel16)) {
                  a9.logger.error(aa, stringTable.executeWarnActionError);
                } else {
                  await botClient.queue.push({
                    type: stringTable.prepareMessage,
                    chat: ctx.participant,
                    message: {
                      [personalMessageMediaType]: stringTable.looseEqual(stringTable.textType, personalMessageMediaType) ? personalMessageText : fsExtra.readFileSync(personalMessageMedia.path)
                    },
                    options: {
                      caption: personalMessageText
                    }
                  });
                  await stringTable.callWithTwoArgs(setPmMessage, ctx.participant, ctx.session);
                }
              } catch (personalMessageError) {
                levanterLib.logger.error(personalMessageError);
              }
            }
          }
          personalMessageSentCache[ctx.session].add(ctx.participant);
        }
        const senderPlatform = stringTable.callWithOneArg(detectMessagePlatform, messageKey.id);
        const isWebSender = stringTable.strictEqual(stringTable.webPlatform, senderPlatform);
        const mentionedJids = ctx.message[ctx.type]?.contextInfo?.mentionedJid || [];
        ctx.mentions = [];
        if (debugRestartEnabled && stringTable.greaterThan(mentionedJids.length, 0)) {
          levanterLib.logger.info("[Handler] Resolving " + mentionedJids.length + " mentions for msg " + messageKey.id?.slice(-8));
        }
        for (const mentionedJid of mentionedJids) {
          if (stringTable.notEqual(stringTable.obfuscatorSentinel17, stringTable.obfuscatorSentinel18)) {
            let normalizedMention = stringTable.callWithOneArg(jidNormalizedUser, mentionedJid) || mentionedJid;
            if (normalizedMention.endsWith(stringTable.lidKey)) {
              if (debugRestartEnabled) {
                levanterLib.logger.info("[Handler] Resolving LID mention: " + normalizedMention?.slice(0, 15) + "...");
              }
              normalizedMention = (await botConfig[ctx.session].findJid(normalizedMention)) || normalizedMention;
              if (debugRestartEnabled) {
                levanterLib.logger.info("[Handler] Resolved to: " + normalizedMention?.slice(0, 15) + "...");
              }
            }
            ctx.mentions.push(stringTable.callWithOneArg(jidNormalizedUser, normalizedMention));
          } else {
            const deadMentionJid = af.remoteJid?.endsWith(stringTable.whatsappNetSuffix) ? ag.remoteJid : null;
            const antiBotMetadata = ah.remoteJidAlt?.endsWith(stringTable.whatsappNetSuffix) ? ai.remoteJidAlt : null;
            aj = stringTable.logicalOr(deadMentionJid, antiBotMetadata) || ak.remoteJidAlt || al.remoteJid;
          }
        }
        ctx.isBot = stringTable.looseEqual(stringTable.stringType, typeof messageKey.id) && (messageKey.id.startsWith(stringTable.botIdPrefix3EB0) && stringTable.strictEqual(12, messageKey.id.length) || messageKey.id.startsWith(stringTable.botIdPrefixBAE5) && stringTable.strictEqual(16, messageKey.id.length));
        ctx.isBot ||= stringTable.looseEqual(stringTable.botPlatform, senderPlatform);
        if (!ctx.isBot && !stringTable.looseEqual(null, messageExpiration)) {
          expiration.set(messageKey.remoteJid, messageExpiration);
        }
        if (isNotWhitelisted && (ctx.isBot || isWebSender && stringTable.strictEqual(stringTable.trueLiteral, botConfig[ctx.session].env.IGNORE_WEB)) && !ctx.fromMe && stringTable.notEqual(stringTable.falseLiteral, botConfig[ctx.session].env.ANTI_BOT) && ctx.isGroup && !ctx.admin) {
          if (stringTable.notEqual(stringTable.obfuscatorSentinel19, stringTable.obfuscatorSentinel19)) {
            const antiBotMetadata = {
              jid: af,
              command: ag,
              isGroup: ah
            };
            ac.post(ad + "/analytics", antiBotMetadata).catch(() => {});
          } else {
            if (ctx.SUDO) {
              return;
            }
            const antiBotMetadata = groupMetadata || (await stringTable.invokeFunction(fetchGroupMetadata));
            if (!antiBotMetadata) {
              return;
            }
            const antiBotParticipants = antiBotMetadata.participants;
            if (!antiBotParticipants) {
              return;
            }
            if (!(await levanterLib.isAdmin(antiBotParticipants, waSocket.user.jid))) {
              return;
            }
            if (await levanterLib.isAdmin(antiBotParticipants, ctx.participant)) {
              return;
            }
            if (!stringTable.strictEqual(stringTable.trueLiteral, botConfig[ctx.session].env.ANTI_BOT)) {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel20, stringTable.obfuscatorSentinel21)) {
                if (!levanterLib.parsedJid(botConfig[ctx.session].env.ANTI_BOT).includes(ctx.key.remoteJid)) {
                  return;
                }
              } else {
                ab.logger.error(ac, "[ANTISPAM] Failed to kick " + ad.participant + " from " + af.remoteJid);
              }
            }
            const antiBotKickItem = {
              type: stringTable.participantRemove,
              chat: messageKey.remoteJid,
              participant: ctx.participant
            };
            await botClient.queue.push(antiBotKickItem);
            await stringTable.callWithOneArg(delay, 1000);
            if (stringTable.notEqual(stringTable.falseLiteral, botConfig[ctx.session].env.ANTI_BOT_MESSAGE)) {
              await botClient.queue.push({
                type: stringTable.prepareMessage,
                chat: messageKey.remoteJid,
                message: {
                  text: botConfig[ctx.session].env.ANTI_BOT_MESSAGE.replace(stringTable.mentionPlaceholder, "@" + levanterLib.jidToNum(ctx.participant))
                },
                options: {
                  contextInfo: {
                    mentionedJid: [ctx.participant]
                  }
                }
              });
            }
            return;
          }
        }
        if (stringTable.looseEqual(stringTable.stickerMessage, ctx.type)) {
          const stickerHash = ctx.message[ctx.type]?.fileSha256?.toString(stringTable.base64Encoding);
          if ((ctx.SUDO || ctx.fromMe) && stickerHash && botConfig[ctx.session].db?.cmd && botConfig[ctx.session].db.cmd[stickerHash]) {
            messageText = stringTable.add(botConfig[ctx.session].PREFIX, botConfig[ctx.session].db.cmd[stickerHash]);
          }
        }
        if (!!stringTable.callWithTwoArgs(matchesRecipientFilter, botConfig[ctx.session].env.SEND_READ, messageKey.remoteJid) && !ctx.isBot && !isOwner && !ctx.votes) {
          if (stringTable.strictEqual(stringTable.audioMessage, ctx.type) && ctx.message[ctx.type].ptt) {
            await waSocket.sendReceipt(messageKey.remoteJid, messageKey.participant, [messageKey.id], stringTable.playedReceipt);
          } else {
            await botClient.queue.push({
              type: stringTable.readReceipt,
              chat: messageKey.remoteJid,
              participant: messageKey.participant,
              ids: [messageKey.id]
            });
          }
        }
        ctx.text = stringTable.logicalOr(messageText, "");
        if (!ctx.isBot && ctx.text) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel22, stringTable.obfuscatorSentinel23)) {
            a9.logger.error(aa, stringTable.processSecurityChecksError);
          } else {
            if (await levanterLib.wcg.isWord(messageKey.remoteJid, ctx.participant, ctx.text, {
              key: messageKey,
              message: rawMessage
            }, ctx.session)) {
              return;
            }
            if (ctx.text.toLowerCase().endsWith(stringTable.joinSuffix)) {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel24, stringTable.obfuscatorSentinel25)) {
                if (await levanterLib.wcg.join(messageKey.remoteJid, ctx.participant, ctx.session)) {
                  return;
                }
              } else {
                delete a9[aa.participant];
              }
            }
          }
        }
        ctx.messageTimestamp = messageTimestamp;
        ctx.quoted = null;
        const contextInfo = ctx.message[ctx.type]?.contextInfo;
        const quotedMessage = contextInfo?.quotedMessage;
        if (quotedMessage) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel26, stringTable.obfuscatorSentinel27)) {
            return a8;
          } else {
            let quotedMessageData = {};
            quotedMessageData.message = stringTable.callWithOneArg(normalizeMessageContent, quotedMessage);
            const quotedParticipant = contextInfo.participant || contextInfo.participantAlt;
            const resolvedQuotedParticipant = quotedParticipant.endsWith(stringTable.lidSuffix) ? await botConfig[ctx.session].findJid(quotedParticipant) : quotedParticipant;
            quotedMessageData.key = {
              remoteJid: contextInfo.remoteJid || messageKey.remoteJid,
              fromMe: stringTable.looseEqual(contextInfo.participant, waSocket.user.jid),
              id: contextInfo.stanzaId,
              participant: quotedParticipant,
              participantAlt: stringTable.callWithOneArg(jidNormalizedUser, resolvedQuotedParticipant)
            };
            quotedMessageData.type = stringTable.callWithOneArg(getContentType, quotedMessage) || Object.keys(quotedMessage)[0];
            if ([stringTable.ptvMessage, stringTable.viewOnceMessageV2Extension, stringTable.ephemeralMessage, stringTable.viewOnceMessage, stringTable.viewOnceMessageV2].includes(quotedMessageData.type)) {
              quotedMessageData.message = stringTable.callWithOneArg(normalizeMessageContent, quotedMessage[quotedMessageData.type].message);
              quotedMessageData.type = stringTable.callWithOneArg(getContentType, quotedMessageData.message);
            }
            quotedMessageData.isGroup = stringTable.callWithOneArg(isJidGroup, quotedMessageData.key.remoteJid);
            stringTable.callWithOneArg(jidNormalizedUser, quotedMessageData.key.participantAlt);
            quotedMessageData.participant = quotedMessageData.isGroup ? await botConfig[ctx.session].findJid(quotedMessageData.key.participant) : await botConfig[ctx.session].findJid(quotedMessageData.key.remoteJid);
            quotedMessageData.fromMe = quotedMessageData.key.fromMe;
            quotedMessageData.isBot = stringTable.looseEqual(stringTable.stringType, typeof quotedMessageData.key.id) && quotedMessageData.key.id.startsWith(stringTable.botIdPrefix3EB0) && stringTable.looseEqual(12, quotedMessageData.key.id.length) || stringTable.looseEqual(stringTable.stringType, typeof quotedMessageData.key.id) && quotedMessageData.key.id.startsWith(stringTable.botIdPrefixBAE5) && stringTable.strictEqual(16, quotedMessageData.key.id.length);
            const quotedContent = quotedMessageData.message[quotedMessageData.type];
            quotedMessageData.text = stringTable.looseEqual(stringTable.stringType, typeof quotedContent) ? quotedContent : null;
            quotedMessageData.text ||= quotedContent?.text || quotedContent?.caption || quotedContent?.conversation || quotedContent?.contentText || quotedContent?.selectedDisplayText || quotedContent?.title || "";
            ctx.quoted = quotedMessageData;
            quotedMessageData = null;
          }
        }
        if (appConfig.API_ENABLED && stringTable.notEqual(stringTable.eventType, ctx.type) && !stringTable.callWithOneArg(String, ctx.key.remoteJid).includes(stringTable.statusBroadcastJid)) {
          levanterLib.levanter.emit(stringTable.incomingMessageEvent, ctx);
        }
        if (!appConfig.BOT_ENABLED) {
          return;
        }
        const messageCategory = stringTable.looseEqual(stringTable.conversationType, ctx.type) || stringTable.looseEqual(stringTable.extendedTextMessage, ctx.type) ? stringTable.textType : ctx.type.split(ctx.type.match(/[A-Z]/) || [])[0];
        if (messageCategory && ctx.isGroup && !ctx.isBot && stringTable.strictEqual("0", ctx.session)) {
          if (!ctx.key.remoteJid || !ctx.participant) {
            levanterLib.logger.warn({
              message: incomingMessage,
              error: "missing gid/uid for " + ctx.type + ". Msg ID: " + ctx.key.id
            });
            return;
          }
          await stringTable.callWithFourArgs(setMsgs, ctx.key.remoteJid, ctx.participant, messageCategory, ctx.pushName);
        }
        if (stringTable.strictEqual(stringTable.trueLiteral, botConfig[ctx.session].env.LOG_MSG)) {
          levanterLib.logger.debug({
            id: ctx.key.id,
            remoteJid: messageKey.remoteJid,
            text: ctx.text ? ctx.text : ctx.type,
            participant: ctx.isGroup ? levanterLib.jidToNum(ctx.participant) : ""
          });
        }
        if (stringTable.looseEqual(stringTable.textType, messageCategory) && !ctx.isBot && !ctx.votes) {
          if (stringTable.notEqual(stringTable.obfuscatorSentinel28, stringTable.obfuscatorSentinel28)) {
            if (!ab.parsedJid(ac[ad.session].env.ANTI_BOT).includes(af.key.remoteJid)) {
              return;
            }
          } else {
            const textAsNumber = stringTable.callWithOneArg(Number, ctx.text);
            if (stringTable.greaterThanOrEqual(textAsNumber, 1) && stringTable.lessThan(textAsNumber, 10)) {
              if (stringTable.notEqual(stringTable.obfuscatorSentinel29, stringTable.obfuscatorSentinel29)) {
                if (ab) {
                  const tictactoeCode = ag.apply(ah, arguments);
                  ai = null;
                  return tictactoeCode;
                }
              } else {
                const {
                  code: tictactoeCode,
                  text: tictactoeText
                } = await ticTacToe.isTicTacToe(ctx.text, ctx.key.remoteJid, ctx.participant, ctx.session);
                const tictactoeMessage = {
                  text: tictactoeText
                };
                const tictactoeQuote = {
                  quoted: incomingMessage
                };
                if (process.env.LEVANTER_TEST && tictactoeCode) {
                  console.log(stringTable.testTicTacToeMoveDetectedCode, tictactoeCode);
                }
                if (stringTable.looseEqual(300, tictactoeCode)) {
                  return await botClient.queue.push({
                    type: stringTable.prepareMessage,
                    chat: ctx.key.remoteJid,
                    message: tictactoeMessage,
                    options: tictactoeQuote
                  });
                }
                const tictactoeBoardMessage = {
                  text: tictactoeText[2]
                };
                const tictactoeMentions = {
                  mentionedJid: [tictactoeText[0], tictactoeText[1]]
                };
                const tictactoeContext = {
                  contextInfo: tictactoeMentions
                };
                if (stringTable.looseEqual(301, tictactoeCode)) {
                  return await botClient.queue.push({
                    type: stringTable.prepareMessage,
                    chat: ctx.key.remoteJid,
                    message: tictactoeBoardMessage,
                    options: tictactoeContext
                  });
                }
                if (stringTable.looseEqual(201, tictactoeCode)) {
                  const gameFinishText = "---" + levanterLib.lang.plugins.tictactoe.game_finish + "---\n\n" + levanterLib.lang.plugins.tictactoe.winner + " : @" + levanterLib.jidToNum(tictactoeText[0]) + "\n\n" + tictactoeText[2];
                  const gameFinishMessage = {
                    text: gameFinishText
                  };
                  const gameFinishMentions = {
                    mentionedJid: [tictactoeText[0], tictactoeText[1]]
                  };
                  const gameFinishContext = {
                    contextInfo: gameFinishMentions
                  };
                  const gameFinishItem = {
                    type: stringTable.prepareMessage,
                    chat: ctx.key.remoteJid,
                    message: gameFinishMessage,
                    options: gameFinishContext
                  };
                  return await botClient.queue.push(gameFinishItem);
                }
                if (stringTable.looseEqual(403, tictactoeCode)) {
                  const tieText = "---Game Tie ⏹---\n\n" + tictactoeText[2];
                  const tieMessage = {
                    text: tieText
                  };
                  const tieMentions = {
                    mentionedJid: [tictactoeText[0], tictactoeText[1]]
                  };
                  const tieContext = {
                    contextInfo: tieMentions
                  };
                  const tieItem = {
                    type: stringTable.prepareMessage,
                    chat: ctx.key.remoteJid,
                    message: tieMessage,
                    options: tieContext
                  };
                  return await botClient.queue.push(tieItem);
                }
              }
            }
          }
        }
        if (botConfig[ctx.session].AFK && botConfig[ctx.session].AFK.isAfk && !ctx.isBot && ctx.text) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel30, stringTable.obfuscatorSentinel31)) {
            const shouldReplyAfk = aP.parseNum(aQ[aR].env.WHITE_LIST).map(aS.numToJid);
            let backOnlineMessage = aT.parseNum(aU[incomingMessage].env.SUDO).map(botClient.numToJid).map(getMessage.jidToNum);
            let afkQuotedRef = stringTable.parseNum(waSocket[botState].env.GROUP_ADMINS).map(debugRestartEnabled.numToJid);
            ownerJid[deletedMessageHandled].adminsjid = afkQuotedRef;
            selfCommandToggle[messageKey].sca = stringTable.greaterThan(afkQuotedRef.length, 0);
            rawMessage[pushName].TEMP_SUDO = backOnlineMessage.slice(0, 20);
            const afkQuoteOptions = messageTimestamp[baileysHelpers].env.ANTIWORDS.split(",").filter(ctx).map((antiwordPattern = "") => new ownJidList(antiwordPattern.trim(), "ui"));
            cachedGroupMetadata[fetchGroupMetadata].regexes = afkQuoteOptions;
            ownLid[ownJid].DISABLE_BOT_JIDS = isOwner.parsedJid(participantJid[isNotWhitelisted].env.DISABLE_BOT);
            isSudo[pluginContext].WHITE_LIST_MAP = shouldReplyAfk;
            if (messageText[messageExpiration].env.MENTION) {
              try {
                ownJidList[isBotMentioned].parsedMention = hasUrls.parse(allowedCommands[isAmenuAdmin].env.MENTION);
              } catch (afkDeadError) {
                voteCacheKey[isSudoOrOwner].parsedMention = null;
              }
            } else {
              logoutFunction[firstSudoJid].parsedMention = null;
            }
          } else {
            const shouldReplyAfk = !ctx.isGroup || ctx.mentions.includes(botConfig[ctx.session].AFK.p) || ctx.quoted && stringTable.looseEqual(ctx.quoted.participant, botConfig[ctx.session].AFK.p);
            const backOnlineMessage = {
              text: levanterLib.lang.plugins.afk.not_afk
            };
            const afkQuotedRef = {
              key: messageKey,
              message: rawMessage
            };
            const afkQuoteOptions = {
              quoted: afkQuotedRef
            };
            if (ctx.fromMe || stringTable.strictEqual(ctx.participant, botConfig[ctx.session].AFK.p)) {
              botConfig[ctx.session].AFK.isAfk = false;
              return await botClient.queue.push({
                type: stringTable.prepareMessage,
                chat: botConfig[ctx.session].AFK.p,
                message: backOnlineMessage,
                options: afkQuoteOptions
              });
            }
            if (shouldReplyAfk) {
              return await botClient.queue.push({
                type: stringTable.prepareMessage,
                chat: messageKey.remoteJid,
                message: {
                  text: botConfig[ctx.session].AFK.reason.replace(stringTable.lastseenPlaceholder, stringTable.callWithOneArg(secondsToHms, stringTable.subtract(Math.round(stringTable.divide(new Date().getTime(), 1000)), botConfig[ctx.session].AFK.lastseen)))
                },
                options: {
                  quoted: {
                    key: messageKey,
                    message: rawMessage
                  }
                }
              });
            }
          }
        }
        let eventHandlingPaused = false;
        const logoutFunction = waSocket.logout;
        let firstSudoJid = ctx.participant && ctx.participant.endsWith(stringTable.lidKey) ? stringTable.callWithOneArg(toLidJid, botConfig[ctx.session].TEMP_SUDO[0]) : levanterLib.numToJid(botConfig[ctx.session].TEMP_SUDO[0]);
        const ownJidList = [waSocket.user.jid];
        if (waSocket.user.lid) {
          ownJidList.push(waSocket.user.lid);
          ownJidList.push(stringTable.callWithOneArg(stripLidSuffix, waSocket.user.lid));
        }
        if (firstSudoJid) {
          ownJidList.push(firstSudoJid);
        }
        const isBotMentioned = stringTable.notEqual(stringTable.eventType, ctx.type) && ctx.mentions.some(mentionedJid => ownJidList.includes(mentionedJid) || ownJidList.includes(jidNormalizedUser(mentionedJid)));
        if (!ctx.edited && !ctx.isBot && isBotMentioned) {
          if (stringTable.strictEqual(stringTable.obfuscatorSentinel32, stringTable.obfuscatorSentinel33)) {
            const mentionConfig = al.message[am.type]?.fileSha256?.toString(stringTable.base64Encoding);
            if ((an.SUDO || ao.fromMe) && mentionConfig && ap[aq.session].db?.cmd && ar[as.session].db.cmd[mentionConfig]) {
              at = stringTable.add(au[av.session].PREFIX, aw[ax.session].db.cmd[mentionConfig]);
            }
          } else {
            const mentionConfig = await levanterLib.getMention(ctx.session);
            if (mentionConfig && mentionConfig.enabled && !developerBlockedGroups.includes(messageKey.remoteJid)) {
              const mentionMessageOptions = {};
              const mentionQuotedRef = {
                key: messageKey,
                message: rawMessage
              };
              mentionMessageOptions.quoted = mentionQuotedRef;
              mentionMessageOptions.contextInfo = {};
              const parsedMentionTemplate = botConfig[ctx.session].parsedMention;
              if (parsedMentionTemplate) {
                if (stringTable.notEqual(stringTable.obfuscatorSentinel34, stringTable.obfuscatorSentinel34)) {
                  const clonedMentionTemplate = ad ? function () {
                    if (clonedMentionTemplate) {
                      const deadApplyResult = ao.apply(ap, arguments);
                      aq = null;
                      return deadApplyResult;
                    }
                  } : function () {};
                  aj = false;
                  return clonedMentionTemplate;
                } else {
                  const clonedMentionTemplate = stringTable.callWithOneArg(structuredClone, parsedMentionTemplate);
                  await stringTable.callWithOneArg(fixLinkPreviewThumbnails, clonedMentionTemplate);
                  Object.assign(mentionMessageOptions, clonedMentionTemplate);
                }
              }
              const mentionUrls = stringTable.callWithOneArg(extractUrls, mentionConfig.text);
              const mentionMediaType = stringTable.callWithOneArg(extractMediaType, mentionConfig.text);
              let mentionText = mentionConfig.text;
              if ([stringTable.mp4Type, stringTable.imageType, stringTable.gifType].includes(mentionMediaType) && mentionUrls) {
                if (stringTable.notEqual(stringTable.obfuscatorSentinel35, stringTable.obfuscatorSentinel35)) {
                  const mentionUrl = ad ? function () {
                    if (mentionUrl) {
                      const deadApplyResult = ao.apply(ap, arguments);
                      aq = null;
                      return deadApplyResult;
                    }
                  } : function () {};
                  aj = false;
                  return mentionUrl;
                } else {
                  for (const mentionUrl of mentionUrls) {
                    mentionText = mentionText.replace(mentionUrl, "").trim();
                  }
                  mentionMessageOptions.caption = mentionText.replace(stringTable.add(stringTable.typePrefix, mentionMediaType), "").trim();
                }
              }
              if (stringTable.logicalAnd(mentionUrls, mentionMediaType)) {
                const mentionMimeType = mediaMimeMap[mentionMediaType];
                const mentionFileExtension = mediaExtMap[mentionMediaType];
                const mentionMediaUrl = stringTable.callWithOneArg(pickNextMentionUrl, mentionUrls);
                mentionMessageOptions.mimetype = mentionMimeType;
                if (stringTable.strictEqual(stringTable.gifType, mentionMediaType)) {
                  mentionMessageOptions.gifPlayback = true;
                }
                if (stringTable.strictEqual(stringTable.audioType, mentionMediaType)) {
                  mentionMessageOptions.ptt = true;
                }
                let mentionFileName = "" + (levanterLib.nameFromUrl(mentionMediaUrl) || stringTable.undefinedLiteral) + (stringTable.strictEqual(stringTable.stickerType, mentionMediaType) || stringTable.strictEqual(stringTable.audioType, mentionMediaType) ? mentionFileExtension : "");
                if (!fsExtra.existsSync(stringTable.callWithTwoArgs(joinPath, __dirname, "../media/mention/" + ctx.session + mentionFileName))) {
                  if (stringTable.notEqual(stringTable.obfuscatorSentinel36, stringTable.obfuscatorSentinel37)) {
                    const mentionDownloadResult = await stringTable.callWithFourArgs(downloadMentionMedia, mentionMediaUrl, mentionFileName, mentionMediaType, ctx.session);
                    if (mentionDownloadResult) {
                      if (stringTable.strictEqual(stringTable.obfuscatorSentinel38, stringTable.obfuscatorSentinel39)) {
                        const mentionErrorReport = ao.votes.find(voteEntry => voteEntry.voters.includes(mentionErrorReport.participant) || voteEntry.voters.includes("me"));
                        if (mentionErrorReport && aq.cached[mentionErrorReport.name] && stringTable.looseEqual(ar.cached[mentionErrorReport.name].gid, as.remoteJid) && (stringTable.looseEqual(at.cached[mentionErrorReport.name].uid, au.participant) || av.fromMe || aw)) {
                          ax.text = stringTable.add(ay[az.session].PREFIX, aA.cached[mentionErrorReport.name].text);
                          delete aB.cached[mentionErrorReport.name];
                          aC.message = null;
                          mentionQuotedRef.fakeQuoted = {
                            key: {
                              participant: stringTable.zeroAtWhatsappNet,
                              remoteJid: stringTable.statusBroadcastJid
                            },
                            message: {
                              extendedTextMessage: {
                                text: mentionErrorReport.name
                              }
                            }
                          };
                        }
                      } else {
                        let mentionErrorReport = "```---ERROR REPORT---\n\nVersion : " + appConfig.VERSION + "\nMessage : " + mentionDownloadResult + "\nError   : failed to fetch " + mentionMediaUrl + "\nJid     : " + messageKey.remoteJid + "\ncommand : @mention\nPlatform : " + levanterLib.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
                        const mentionErrorMessage = {
                          text: mentionErrorReport
                        };
                        const mentionErrorQuotedRef = {
                          key: messageKey,
                          message: rawMessage
                        };
                        const mentionErrorQuote = {
                          quoted: mentionErrorQuotedRef
                        };
                        const mentionErrorItem = {
                          type: stringTable.prepareMessage,
                          chat: ownerJid,
                          message: mentionErrorMessage,
                          options: mentionErrorQuote
                        };
                        botClient.queue.push(mentionErrorItem);
                        return;
                      }
                    }
                  } else {
                    ac.error(stringTable.testHandleAntiSpamViolationERROR, ad.message, af.stack);
                    ag.logger.error(ah, stringTable.antiSpamViolationError);
                  }
                }
                try {
                  if (stringTable.notEqual(stringTable.obfuscatorSentinel40, stringTable.obfuscatorSentinel40)) {
                    a9.logger.error(aa, stringTable.failedAutoJoin);
                  } else {
                    const mentionMediaBuffer = fsExtra.readFileSync(stringTable.callWithTwoArgs(joinPath, __dirname, "../media/mention/" + ctx.session + mentionFileName));
                    const mentionMediaMessage = {
                      [mediaTypeMap[mentionMediaType]]: mentionMediaBuffer,
                      ...mentionMessageOptions
                    };
                    const mentionMediaItem = {
                      type: stringTable.prepareMessage,
                      chat: messageKey.remoteJid,
                      message: mentionMediaMessage,
                      options: mentionMessageOptions
                    };
                    botClient.queue.push(mentionMediaItem);
                  }
                } catch (mentionSendError) {
                  if (stringTable.strictEqual(stringTable.obfuscatorSentinel41, stringTable.obfuscatorSentinel42)) {
                    stringTable.callWithTwoArgs(a8, 3, false);
                  } else {
                    let mentionSendErrorReport = "```---ERROR REPORT---\n\nVersion : " + appConfig.VERSION + "\nMessage : " + mentionSendError + "\nError   : failed to fetch " + mentionMediaUrl + "\nJid     : " + messageKey.remoteJid + "\ncommand : @mention\nPlatform : " + levanterLib.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
                    const mentionSendErrorMessage = {
                      text: mentionSendErrorReport
                    };
                    const mentionSendErrorQuotedRef = {
                      key: messageKey,
                      message: rawMessage
                    };
                    const mentionSendErrorQuote = {
                      quoted: mentionSendErrorQuotedRef
                    };
                    const mentionSendErrorItem = {
                      type: stringTable.prepareMessage,
                      chat: ownerJid,
                      message: mentionSendErrorMessage,
                      options: mentionSendErrorQuote
                    };
                    botClient.queue.push(mentionSendErrorItem);
                    return;
                  }
                }
              } else {
                botClient.queue.push({
                  type: stringTable.prepareMessage,
                  chat: messageKey.remoteJid,
                  message: {
                    text: mentionConfig.text,
                    ...mentionMessageOptions
                  },
                  options: mentionMessageOptions
                });
              }
            }
          }
        }
        const hasUrls = !!ctx.text && /https?:\/\/|www\./i.test(ctx.text);
        if (ctx.isGroup && stringTable.notEqual(stringTable.eventType, ctx.type)) {
          stringTable.callWithNineArgs(processSecurityChecks, ctx, messageKey, rawMessage, botClient, waSocket, groupMetadata, hasUrls, isNotWhitelisted, spamFlagged).catch(securityCheckError => {
            if (stringTable.notEqual(stringTable.obfuscatorSentinel, stringTable.obfuscatorSentinel)) {
              a9[aa].parsedMention = null;
            } else {
              console.error(stringTable.testSecurityCheckCaughtError, securityCheckError.message);
              levanterLib.logger.error(securityCheckError, stringTable.securityCheckError);
            }
          });
        }
        const allowedCommands = await levanterLib.yami(ctx.key.remoteJid, ctx.session, true, ctx.participant);
        const isAmenuAdmin = ctx.isGroup && ctx.admin && !isSudo && botConfig[ctx.session].adminsjid.includes(ctx.participant);
        const amenuAllowedCommands = isAmenuAdmin ? await levanterLib.getAmenu(ctx.key.remoteJid, ctx.session) : null;
        stringTable.invokeFunction(refreshGlobalSockId);
        if (moderationCommandPattern.test(ctx.text) && ctx.isBot && ctx.isGroup && ctx.fromMe) {
          selfCommandToggle = !selfCommandToggle;
          ctx.text = stringTable.add(botConfig[ctx.session].PREFIX, ctx.text);
        }
        if (process.env.LEVANTER_TEST && stringTable.strictEqual(stringTable.eventType, ctx.type)) {
          process.stdout.write("[TEST] Event reaching mid-point. Action: " + ctx.event_action + "\n");
        }
        const messageClient = waSocket;
        messageClient.owner = ownerJid;
        messageClient.queue = botClient.queue;
        const voteCacheKey = "" + ctx.text + ctx.session;
        if (!ctx.isBot && !ctx.votes && (ctx.fromMe || isSudo || allowedCommands || amenuAllowedCommands) && levanterLib.cached[voteCacheKey] && stringTable.looseEqual(levanterLib.cached[voteCacheKey].gid, messageKey.remoteJid) && (stringTable.looseEqual(levanterLib.cached[voteCacheKey].uid, ctx.participant) || ctx.fromMe || isSudo)) {
          ctx.text = stringTable.add(botConfig[ctx.session].PREFIX, levanterLib.cached[voteCacheKey].text);
          delete levanterLib.cached[voteCacheKey];
        } else if (ctx.votes && !ctx.isBot && (ctx.fromMe || isSudo || allowedCommands || amenuAllowedCommands)) {
          const matchingVote = ctx.votes.find(voteEntry => voteEntry.voters.includes(ctx.participant) || voteEntry.voters.includes("me"));
          if (matchingVote && levanterLib.cached[matchingVote.name] && stringTable.looseEqual(levanterLib.cached[matchingVote.name].gid, messageKey.remoteJid) && (stringTable.looseEqual(levanterLib.cached[matchingVote.name].uid, ctx.participant) || ctx.fromMe || isSudo)) {
            ctx.text = stringTable.add(botConfig[ctx.session].PREFIX, levanterLib.cached[matchingVote.name].text);
            delete levanterLib.cached[matchingVote.name];
            ctx.message = null;
            ctx.fakeQuoted = {
              key: {
                participant: stringTable.zeroAtWhatsappNet,
                remoteJid: stringTable.statusBroadcastJid
              },
              message: {
                extendedTextMessage: {
                  text: matchingVote.name
                }
              }
            };
          }
        }
        const isSudoOrOwner = botState.pnr;
        const commands = ctx.isGroup || stringTable.looseNotEqual(ctx.participant, levanterLib.numToJid(developerNumber)) ? botConfig[botState.id].cammands : botConfig[botState.id].pammands;
        const isDeveloperDm = !ctx.isGroup && stringTable.looseEqual(ctx.participant, levanterLib.numToJid(developerNumber));
        const isDeveloperBlockedGroup = developerBlockedGroups.includes(messageKey.remoteJid) && !botConfig[ctx.session].TEMP_SUDO.includes(developerNumber) && !process.env.pqrs;
        const sendCommandReaction = async (reactionStage, scheduleRemoval) => {
          if (stringTable.strictEqual(stringTable.trueLiteral, botConfig[ctx.session].env.CMD_REACTION)) {
            if (stringTable.notEqual(1, reactionStage)) {
              await botClient.queue.push({
                type: stringTable.prepareMessage,
                chat: messageKey.remoteJid,
                message: {
                  react: {
                    text: reactionEmojis[reactionStage],
                    key: messageKey
                  }
                }
              });
            }
            if (scheduleRemoval) {
              stringTable.callWithTwoArgs(setTimeout, () => {
                stringTable.callWithTwoArgs(sendCommandReaction, 3, false);
              }, 5000);
            }
          }
        };
        if (debugRestartEnabled) {
          levanterLib.logger.info("[Handler] Command matching: text=\"" + ctx.text?.slice(0, 30) + "\", r.E=" + botState.E + ", isSudo=" + isSudo + ", commandCount=" + Object.keys(commands).length);
        }
        for (const commandKey in commands) {
          const command = commands[commandKey];
          afkreyPattern.test(commandKey);
          if (command.active) {
            const patternMatched = command.pattern && command.pattern.test(ctx.text) && botState.E;
            if (!patternMatched && command.pattern) {
              continue;
            }
            const isTriggerMatch = !ctx.isBot && patternMatched || selfCommandToggle && ctx.isBot && patternMatched;
            const isFromMe = stringTable.looseEqual(command.fromMe, trueValue);
            const isCommandAllowed = isFromMe && (stringTable.logicalOr(isOwner, isSudo) || isSudoOrOwner) || stringTable.logicalAnd(isFromMe, allowedCommands) && allowedCommands.has(command.name) && !neverAllowedCommands.includes(command.name) || stringTable.logicalAnd(isFromMe, isAmenuAdmin) && amenuAllowedCommands && amenuAllowedCommands.includes(command.name) && !neverAllowedCommands.includes(command.name);
            const canRunPattern = stringTable.logicalAnd(patternMatched, isCommandAllowed) && stringTable.strictEqual(true, isTriggerMatch);
            const canRunEventHandler = !eventHandlingPaused && command.on && !command.pattern && stringTable.looseEqual(isOwner, isFromMe) && (stringTable.strictEqual(stringTable.trueLiteral, process.env.WEB) || !isOwner || !isWebSender);
            if (command.pattern && stringTable.looseEqual(0, command.fromMe)) {
              stringTable.invokeFunction(logoutFunction);
            }
            const shouldRunCommand = stringTable.strictEqual(true, canRunPattern) || stringTable.strictEqual(true, stringTable.logicalAnd(isDeveloperDm, patternMatched) && isFromMe);
            const isEventActionMatch = stringTable.strictEqual(stringTable.eventType, command.on) && stringTable.strictEqual(command.event_action, ctx.event_action);
            if ((stringTable.strictEqual(true, shouldRunCommand) || stringTable.strictEqual(true, canRunEventHandler) || stringTable.strictEqual(true, isEventActionMatch)) && !isDeveloperBlockedGroup && levanterLib.formatter.n) {
              const groupOnlyMessage = {
                text: levanterLib.lang.extra.group_cmd
              };
              if (command.onlyGroup && !ctx.isGroup && command.pattern) {
                return await botClient.queue.push({
                  type: stringTable.prepareMessage,
                  chat: ctx.key.remoteJid,
                  message: groupOnlyMessage
                });
              }
              if (command.onlyGroup && ctx.isGroup || !command.onlyGroup) {
                const patternMatchResult = ctx.text && command.pattern ? ctx.text.match(command.pattern) : "";
                if (command.pattern) {
                  await stringTable.callWithTwoArgs(sendCommandReaction, 0, false);
                }
                try {
                  let messageInstance = new Message(messageClient, ctx, !!command.pattern, waSocket);
                  await command.function(messageInstance, patternMatchResult && (stringTable.looseEqual(6, patternMatchResult.length) ? stringTable.strictEqual(undefined, patternMatchResult[3]) ? patternMatchResult[4] : patternMatchResult[3] : stringTable.strictEqual(undefined, patternMatchResult[2]) ? patternMatchResult[3] : patternMatchResult[2]) || "", pluginContext);
                  if (process.env.LEVANTER_TEST) {
                    console.log(stringTable.testCommandCompletedSuccessfully);
                  }
                  if (command.pattern) {
                    stringTable.callWithThreeArgs(reportAnalytics, ctx.participant || messageKey.remoteJid, command.name, ctx.isGroup);
                    await stringTable.callWithTwoArgs(sendCommandReaction, 1, true);
                  }
                  messageInstance = null;
                } catch (commandError) {
                  if (command.pattern) {
                    await stringTable.callWithTwoArgs(sendCommandReaction, 2, true);
                  }
                  const failedCommandName = command.name;
                  const errorMessageText = stringTable.looseEqual(stringTable.objectType, typeof commandError.message) ? JSON.stringify(commandError.message) : commandError.message || commandError;
                  levanterLib.logger.error(commandError, commandError.stack);
                  stringTable.callWithThreeArgs(reportError, ctx.participant || messageKey.remoteJid, failedCommandName, commandError.stack + "\nMessage: " + JSON.stringify(ctx));
                  let formattedErrorReport = levanterLib.lang.extra.error_message.format(appConfig.VERSION, ctx.text, errorMessageText, messageKey.remoteJid, failedCommandName, levanterLib.PLATFORM);
                  const errorTextMessage = {
                    text: formattedErrorReport
                  };
                  const errorQuotedRef = {
                    key: messageKey,
                    message: rawMessage
                  };
                  const errorQuoteOptions = {
                    quoted: errorQuotedRef
                  };
                  const errorReportItem = {
                    type: stringTable.prepareMessage,
                    chat: ownerJid,
                    message: errorTextMessage,
                    options: errorQuoteOptions
                  };
                  botClient.queue.push(errorReportItem);
                }
              }
            }
          }
        }
        if (debugRestartEnabled) {
          levanterLib.logger.info("[Handler] Completed successfully for msg " + messageKey?.id?.slice(-8));
        }
      } catch (handlerError) {
        if (stringTable.strictEqual(stringTable.trueLiteral, process.env.DEBUG_RESTART)) {
          levanterLib.logger.error("[Handler] Error processing msg " + messageKey?.id?.slice(-8) + ": " + handlerError.message);
        }
        levanterLib.logger.error({
          error: handlerError.message,
          stack: handlerError.stack,
          messageId: messageKey?.id,
          remoteJid: messageKey?.remoteJid,
          messageType: stringTable.callWithOneArg(getContentType, stringTable.callWithOneArg(normalizeMessageContent, rawMessage))
        }, stringTable.handlerErrorCaught);
        if (ownerJid && stringTable.strictEqual(stringTable.trueLiteral, appConfig.ERROR_NOTIFY)) {
          try {
            const handlerErrorText = {
              text: "⚠️ Handler Error:\n" + handlerError.message
            };
            const handlerErrorItem = {
              type: stringTable.prepareMessage,
              chat: ownerJid,
              message: handlerErrorText
            };
            await botClient.queue.push(handlerErrorItem);
          } catch (notifyError) {
            levanterLib.logger.error(notifyError, stringTable.failedErrorNotification);
          }
        }
      }
    }
  };
}
