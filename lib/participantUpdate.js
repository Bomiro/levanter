const createOneShotGuard = function () {
  const guardTable = {
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "ruKyQ",
    checkKeyB: "pWNSD"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const oneShotFn = isFirstCall ? function () {
      if (guardedFn) {
        if (guardTableRef.isNotEqual(guardTableRef.checkKeyA, guardTableRef.checkKeyB)) {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        } else {
          return null;
        }
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runTamperCheck = createOneShotGuard(this, function () {
  const tamperPattern = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return runTamperCheck.toString().search(tamperPattern.antiDebugPattern).toString().constructor(runTamperCheck).search(tamperPattern.antiDebugPattern);
});
runTamperCheck();
const createConsoleGuard = function () {
  const guardTable = {
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    httpPrefix: "http",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKey: "fwZFK"
  };
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const oneShotFn = isFirstCall ? function () {
      const guardChecks = {
        applyFn: function (fnToCall, arg) {
          return guardTable.callWithArg(fnToCall, arg);
        },
        httpPrefix: guardTable.httpPrefix
      };
      if (guardTable.isEqual(guardTable.checkKey, guardTable.checkKey)) {
        if (guardedFn) {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        }
      } else {
        let callResult = guardChecks.applyFn(thisArg, guardedFn);
        return !!callResult && !!callResult.startsWith(guardChecks.httpPrefix) && callResult;
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runConsoleGuard = createConsoleGuard(this, function () {
  const consoleGuardTable = {
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFnPrefix: "return (function() ",
    returnThisExpr: "{}.constructor(\"return this\")( )",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "PWefy",
    checkKeyB: "QcKfW",
    checkKeyC: "lpJbr",
    concatStrings: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyD: "NfUlI",
    invokeFn: function (fnToCall) {
      return fnToCall();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    }
  };
  const getGlobalObject = function () {
    if (consoleGuardTable.isEqual(consoleGuardTable.checkKeyA, consoleGuardTable.checkKeyB)) {
      globalObject = consoleGuardTable.callWithArg(consoleObject, consoleGuardTable.concatStr(consoleGuardTable.concatStr(consoleGuardTable.returnFnPrefix, consoleGuardTable.returnThisExpr), ");"))();
    } else {
      let globalCandidate;
      try {
        if (consoleGuardTable.isEqual(consoleGuardTable.checkKeyC, consoleGuardTable.checkKeyC)) {
          globalCandidate = consoleGuardTable.callWithArg(Function, consoleGuardTable.concatStr(consoleGuardTable.concatStrings(consoleGuardTable.returnFnPrefix, consoleGuardTable.returnThisExpr), ");"))();
        } else {
          const oneShotFn = globalCandidate ? function () {
            if (oneShotFn) {
              const fnResult = guardedFn.apply(thisArg, arguments);
              guardedFn = null;
              return fnResult;
            }
          } : function () {};
          isFirstCall = false;
          return oneShotFn;
        }
      } catch (caughtError) {
        if (consoleGuardTable.isNotEqual(consoleGuardTable.checkKeyD, consoleGuardTable.checkKeyD)) {
          if (consoleMethodNames) {
            const fnResult = caughtError.apply(thisArg, arguments);
            fnResult = null;
            return fnResult;
          }
        } else {
          globalCandidate = window;
        }
      }
      return globalCandidate;
    }
  };
  const globalObject = consoleGuardTable.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardTable.logMethod, consoleGuardTable.warnMethod, consoleGuardTable.infoMethod, consoleGuardTable.errorMethod, consoleGuardTable.exceptionMethod, consoleGuardTable.tableMethod, consoleGuardTable.traceMethod];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundGuardFn = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalFn = consoleObject[methodName] || boundGuardFn;
    boundGuardFn.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundGuardFn.toString = originalFn.toString.bind(originalFn);
    consoleObject[methodName] = boundGuardFn;
  }
});
runConsoleGuard();
const {
  isAdmin: isAdmin,
  jidToNum: jidToNum,
  logger: logger,
  lang: lang
} = require(".");
const botConfig = require("./config");
const {
  getMessage: getMessage,
  getFake: getFake,
  getPdm: getPdm
} = require("./db");
const {
  resetMsgs: resetMsgs
} = require("./db/store");
const {
  download: download,
  getBuffer: getBuffer
} = require("./fetch");
const {
  genGreetings: genGreetings
} = require("./greetings");
const {
  isUrl: isUrl
} = require("./utils");
const path = require("path");
const fsExtra = require("fs-extra");
const {
  setSubscription: setSubscription
} = require("./db/antilink");
const stripPlusSign = value => value.replace(/\+/g, "");
const sendSubscriptionNotice = async (groupId, participantJid, client, botKey) => {
  const subscriptionCheck = {
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    rqtmiGroupJid: "120363400231018732@g.us",
    subsEnabledValue: "true",
    callWith3Args: function (fnToCall, firstArg, secondArg, thirdArg) {
      return fnToCall(firstArg, secondArg, thirdArg);
    }
  };
  if (subscriptionCheck.isNotEqual(subscriptionCheck.rqtmiGroupJid, groupId) || subscriptionCheck.isNotEqual(subscriptionCheck.subsEnabledValue, botConfig[botKey].env.SUBS)) {
    return;
  }
  const noticeText = "Hello, your subscription has now started and will expire on " + (await subscriptionCheck.callWith3Args(setSubscription, participantJid, botKey, false)) + ". Please remember to renew before then to avoid being removed from the group.\n\nRQTMI CRYPTO FUTURES SIGNAL GROUP";
  const noticeMessage = {
    text: noticeText
  };
  await client.sendMessage(participantJid, noticeMessage);
};
exports.participantUpdate = async (update, client, botKey) => {
  const actionTable = {
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKey: "OsAFs",
    addAction: "add",
    callWith4Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg);
    },
    inviteAction: "invite",
    linkedGroupJoinAction: "linked_group_join",
    invokeWith4Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg);
    },
    removeAction: "remove",
    promoteAction: "promote",
    demoteAction: "demote",
    callWith3Args: function (fnToCall, firstArg, secondArg, thirdArg) {
      return fnToCall(firstArg, secondArg, thirdArg);
    }
  };
  if (actionTable.isEqual(0, update.participants.length)) {
    return;
  }
  const participantJid = await botConfig[botKey].findJid(update.participants[0]);
  try {
    if (actionTable.isEqual(actionTable.checkKey, actionTable.checkKey)) {
      switch (update.action) {
        case actionTable.addAction:
          await actionTable.callWith4Args(handleParticipantAdd, update, client, botKey, participantJid);
          break;
        case actionTable.inviteAction:
        case actionTable.linkedGroupJoinAction:
          actionTable.invokeWith4Args(sendSubscriptionNotice, update.id, participantJid, client, botKey);
          await actionTable.invokeWith4Args(handleParticipantAdd, update, client, botKey, participantJid);
          break;
        case actionTable.removeAction:
          await actionTable.callWith4Args(handleParticipantRemove, update, client, botKey, participantJid);
          break;
        case actionTable.promoteAction:
        case actionTable.demoteAction:
          await actionTable.callWith3Args(handlePromoteDemote, update, client, botKey);
      }
    } else {
      botKey = actionTable;
    }
  } catch (error) {
    logger.error(error);
  }
};
const handleParticipantAdd = async (update, client, botKey, participantJid) => {
  const helperTable = {
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    concatStrings: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFnPrefix: "return (function() ",
    returnThisExpr: "{}.constructor(\"return this\")( )",
    invokeWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    emptyGroupPattern: "^()",
    callWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    addAction: "add",
    areEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    isNotEqualTo: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "RGyrI",
    checkKeyB: "tMqvG",
    invokeWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    applyWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    isEqualCheck: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyC: "GwhYy",
    checkKeyD: "dQkOe",
    participantRemoveType: "participant_remove",
    callWith3Args: function (fnToCall, firstArg, secondArg, thirdArg) {
      return fnToCall(firstArg, secondArg, thirdArg);
    }
  };
  const fakeConfig = await helperTable.callWith2Args(getFake, update.id, botKey);
  if (helperTable.isNotEqual(helperTable.addAction, update.action) && shift && fakeConfig?.enabled && helperTable.areEqual(true, fakeConfig.enabled)) {
    if (helperTable.isNotEqualTo(helperTable.checkKeyA, helperTable.checkKeyB)) {
      const groupMetadata = await helperTable.invokeWith2Args(fetchGroupMetadata, update.id, botKey);
      if (!groupMetadata) {
        return;
      }
      const {
        participants: participants
      } = groupMetadata;
      const addedParticipant = update.participants[0];
      if (helperTable.applyWith2Args(shouldRemoveParticipant, fakeConfig, participantJid)) {
        if (helperTable.isEqualCheck(helperTable.checkKeyC, helperTable.checkKeyD)) {
          let globalCandidate;
          try {
            globalCandidate = bjrpRH.callWithArg(participantJid, bjrpRH.concatStr(bjrpRH.concatStrings(bjrpRH.returnFnPrefix, bjrpRH.returnThisExpr), ");"))();
          } catch (caughtError) {
            globalCandidate = fakeConfig;
          }
          return globalCandidate;
        } else {
          if (!(await helperTable.callWith2Args(isAdmin, participants, client.user.jid))) {
            return;
          }
          const removeRequest = {
            type: helperTable.participantRemoveType,
            chat: update.id,
            participant: addedParticipant
          };
          return await client.queue.push(removeRequest);
        }
      }
    } else {
      let codePattern = helperTable.invokeWithArg(helperTable, fakeConfig.code);
      let isExactMatch = true;
      const excludedNumbers = codePattern.match(/![0-9]+/g)?.map(matchedToken => matchedToken.slice(1)).join("|");
      if (excludedNumbers) {
        isExactMatch = false;
        codePattern = "^(" + excludedNumbers + ")";
      }
      if (!codePattern || helperTable.isEqual(helperTable.emptyGroupPattern, codePattern)) {
        return false;
      }
      const codeRegex = new groupMetadata(codePattern, "g");
      return participants.enabled && helperTable.isEqual(codeRegex.test(addedParticipant), isExactMatch);
    }
  }
  await helperTable.callWith3Args(sendWelcomeMessage, update, client, botKey);
};
const handleParticipantRemove = async (update, client, botKey, participantJid) => {
  const helperTable = {
    antiDebugPattern: "(((.+)+)+)+$",
    callWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    callWith3Args: function (fnToCall, firstArg, secondArg, thirdArg) {
      return fnToCall(firstArg, secondArg, thirdArg);
    },
    goodbyeKey: "goodbye",
    callWith4Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg);
    },
    callWith5Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg, fifthArg);
    },
    goodbyeFolder: "goodFolder",
    invokeWith5Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg, fifthArg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKey: "wQHZk",
    prepareMessageType: "prepare_message",
    textType: "text",
    isNotEqualCheck: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyB: "IOHvL"
  };
  participantJid = participantJid || update.participants[0];
  helperTable.callWith2Args(resetMsgs, update.id, helperTable.isEqual(participantJid, client.user.jid) ? undefined : participantJid);
  const goodbyeConfig = await helperTable.callWith3Args(getMessage, update.id, helperTable.goodbyeKey, botKey);
  if (!goodbyeConfig?.enabled) {
    return;
  }
  const groupMetadata = await helperTable.callWith2Args(fetchGroupMetadata, update.id, botKey);
  if (!groupMetadata) {
    return;
  }
  const {
    participants: participants,
    subject: groupSubject,
    desc: groupDesc
  } = groupMetadata;
  let goodbyeText = goodbyeConfig.message;
  goodbyeText = helperTable.callWith4Args(formatGreetingTemplate, goodbyeText, groupDesc, groupSubject, participants.length);
  const mediaResult = await helperTable.callWith5Args(resolveGreetingMedia, goodbyeText, helperTable.goodbyeFolder, goodbyeConfig.chat, update.participants[0], client);
  const greetingResult = await helperTable.invokeWith5Args(genGreetings, mediaResult.buff, mediaResult.text, update.participants[0], mediaResult.mtype, client);
  try {
    if (helperTable.isNotEqual(helperTable.checkKey, helperTable.checkKey)) {
      client.error(botKey);
    } else {
      const queueMessage = {
        type: helperTable.prepareMessageType,
        chat: update.id,
        message: {
          [greetingResult.type || helperTable.textType]: greetingResult.msg,
          ...greetingResult.options
        },
        options: greetingResult.options
      };
      await client.queue.push(queueMessage);
    }
  } catch (error) {
    if (helperTable.isNotEqualCheck(helperTable.checkKeyB, helperTable.checkKeyB)) {
      return client.toString().search(shcWcv.antiDebugPattern).toString().constructor(botKey).search(shcWcv.antiDebugPattern);
    } else {
      logger.error(error);
    }
  }
};
const handlePromoteDemote = async (update, client, botKey) => {
  const helperTable = {
    callWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    prepareMessageType: "prepare_message",
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    demoteAction: "demote",
    invokeWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    checkKey: "TwNPP"
  };
  if (!(await helperTable.callWith2Args(getPdm, update.id, botKey))) {
    return;
  }
  const groupMetadata = await botConfig[botKey].fetchGroupMetadata(update.id);
  if (!groupMetadata.announce || !!(await helperTable.callWith2Args(isAdmin, groupMetadata.participants, client.user.jid))) {
    try {
      await client.queue.push({
        type: helperTable.prepareMessageType,
        chat: update.id,
        message: {
          text: "_@" + helperTable.callWithArg(jidToNum, update.from) + " " + (helperTable.isEqual(helperTable.demoteAction, update.action) ? lang.extra.demoted : lang.extra.promoted) + " @" + helperTable.invokeWithArg(jidToNum, update.participants[0]) + "_",
          contextInfo: {
            mentionedJid: [update.from, update.participants[0]]
          }
        }
      });
    } catch (error) {
      if (helperTable.isEqual(helperTable.checkKey, helperTable.checkKey)) {
        logger.error(error);
      } else {
        const fnResult = helperTable.apply(groupMetadata, arguments);
        error = null;
        return fnResult;
      }
    }
  }
};
const fetchGroupMetadata = async (groupId, botKey) => {
  const errorMessages = {
    fetchErrorMessage: "error fetching group metadata:"
  };
  try {
    let groupMetadata = await botConfig[botKey].fetchGroupMetadata(groupId);
    groupMetadata ||= await botConfig[botKey].fetchGroupMetadata(groupId);
    return groupMetadata;
  } catch (error) {
    logger.error(errorMessages.fetchErrorMessage, groupId);
    return null;
  }
};
const shouldRemoveParticipant = (fakeConfig, participantJid) => {
  const helperTable = {
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    emptyGroupPattern: "^()"
  };
  let codePattern = helperTable.callWithArg(stripPlusSign, fakeConfig.code);
  let isExactMatch = true;
  const excludedNumbers = codePattern.match(/![0-9]+/g)?.map(matchedToken => matchedToken.slice(1)).join("|");
  if (excludedNumbers) {
    isExactMatch = false;
    codePattern = "^(" + excludedNumbers + ")";
  }
  if (!codePattern || helperTable.isEqual(helperTable.emptyGroupPattern, codePattern)) {
    return false;
  }
  const codeRegex = new RegExp(codePattern, "g");
  return fakeConfig.enabled && helperTable.isEqual(codeRegex.test(participantJid), isExactMatch);
};
exports.shouldRemoveParticipant = shouldRemoveParticipant;
const sendWelcomeMessage = async (update, client, botKey) => {
  const helperTable = {
    callWith3Args: function (fnToCall, firstArg, secondArg, thirdArg) {
      return fnToCall(firstArg, secondArg, thirdArg);
    },
    welcomeKey: "welcome",
    callWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    callWith4Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg);
    },
    callWith5Args: function (fnToCall, firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return fnToCall(firstArg, secondArg, thirdArg, fourthArg, fifthArg);
    },
    welcomeFolder: "welFolder",
    prepareMessageType: "prepare_message",
    textType: "text"
  };
  const welcomeConfig = await helperTable.callWith3Args(getMessage, update.id, helperTable.welcomeKey, botKey);
  if (!welcomeConfig?.enabled) {
    return;
  }
  const groupMetadata = await helperTable.callWith2Args(fetchGroupMetadata, update.id, botKey);
  if (!groupMetadata) {
    return;
  }
  const {
    participants: participants,
    subject: groupSubject,
    desc: groupDesc
  } = groupMetadata;
  let welcomeText = welcomeConfig.message;
  welcomeText = helperTable.callWith4Args(formatGreetingTemplate, welcomeText, groupDesc, groupSubject, participants.length);
  const mediaResult = await helperTable.callWith5Args(resolveGreetingMedia, welcomeText, helperTable.welcomeFolder, welcomeConfig.chat, update.participants[0], client);
  const greetingResult = await helperTable.callWith5Args(genGreetings, mediaResult.buff, mediaResult.text, update.participants[0], mediaResult.mtype, client);
  const queueMessage = {
    type: helperTable.prepareMessageType,
    chat: update.id,
    message: {
      [greetingResult.type || helperTable.textType]: greetingResult.msg,
      ...greetingResult.options
    },
    options: greetingResult.options
  };
  if (shift) {
    await client.queue.push(queueMessage);
  }
};
const formatGreetingTemplate = (template, description, groupName, memberCount) => template.replace("&desc", description?.toString() || "").replace("&name", groupName).replace("&size", memberCount);
const resolveGreetingMedia = async (text, mediaFolder, filePrefix, participantJid, client) => {
  const helperTable = {
    mediaDir: "../media",
    textType: "text",
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    mp4Ext: "mp4",
    videoType: "video",
    imageType: "image",
    callWith2Args: function (fnToCall, firstArg, secondArg) {
      return fnToCall(firstArg, secondArg);
    },
    profilePicPlaceholder: "&pp",
    invokeWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    }
  };
  let mediaFile = fsExtra.readdirSync(path.join(__dirname, helperTable.mediaDir, mediaFolder)).find(fileName => fileName.startsWith(filePrefix));
  let mediaBuffer = null;
  let mediaType = helperTable.textType;
  let hasProfilePicPlaceholder = /&pp/.test(text);
  const mediaUrl = !hasProfilePicPlaceholder && helperTable.callWithArg(extractUrl, text);
  if (mediaUrl) {
    text = text.replace(mediaUrl, "");
    if (mediaFile) {
      mediaBuffer = fsExtra.readFileSync(path.join(__dirname, "../media/" + mediaFolder + "/" + mediaFile));
      mediaType = mediaFile.endsWith(helperTable.mp4Ext) ? helperTable.videoType : helperTable.imageType;
    } else {
      const downloadedMedia = await helperTable.callWith2Args(download, mediaUrl, filePrefix);
      if (!downloadedMedia.error) {
        text = text.replace(mediaUrl, "");
        fsExtra.writeFileSync(path.join(__dirname, helperTable.mediaDir, mediaFolder, filePrefix + "." + downloadedMedia.ext), downloadedMedia.buffer);
        mediaType = downloadedMedia.type;
        mediaBuffer = downloadedMedia.buffer;
      }
    }
  }
  if (hasProfilePicPlaceholder) {
    text = text.replace(helperTable.profilePicPlaceholder, "");
    try {
      const profilePicUrl = await client.profilePictureUrl(participantJid, helperTable.imageType);
      const {
        buffer: profilePicBuffer
      } = await helperTable.invokeWithArg(getBuffer, profilePicUrl);
      if (profilePicBuffer) {
        mediaBuffer = profilePicBuffer;
        mediaType = helperTable.imageType;
      }
    } catch (error) {}
  }
  const result = {
    buff: mediaBuffer,
    mtype: mediaType,
    text: text
  };
  return result;
};
const extractUrl = text => {
  const helperTable = {
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    httpPrefix: "http"
  };
  let url = helperTable.callWithArg(isUrl, text);
  return !!url && !!url.startsWith(helperTable.httpPrefix) && url;
};
const fetchProfilePictureBuffer = async (client, participantJid) => {
  const helperTable = {
    imageType: "image",
    callWithArg: function (fnToCall, arg) {
      return fnToCall(arg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKey: "wRPHS"
  };
  try {
    const profilePicUrl = await client.profilePictureUrl(participantJid, helperTable.imageType);
    const {
      buffer: profilePicBuffer
    } = await helperTable.callWithArg(getBuffer, profilePicUrl);
    return profilePicBuffer;
  } catch (error) {
    if (helperTable.isNotEqual(helperTable.checkKey, helperTable.checkKey)) {
      helperTable.error(profilePicUrl);
    } else {
      return null;
    }
  }
};
