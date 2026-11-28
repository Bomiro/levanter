const createAntiTamperGuard = function () {
  const decoder = {
    isEqual: function (left, right) {
      return left === right;
    },
    checkToken: "qRfDv",
    descPlaceholder: "&desc",
    namePlaceholder: "&name",
    sizePlaceholder: "&size",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkTokenB: "jeTCd"
  };
  const decoderAlias = decoder;
  let isFirstCall = true;
  return function (context, callback) {
    const placeholders = {
      descPlaceholder: decoderAlias.descPlaceholder,
      namePlaceholder: decoderAlias.namePlaceholder,
      sizePlaceholder: decoderAlias.sizePlaceholder
    };
    const placeholdersAlias = placeholders;
    if (decoderAlias.isNotEqual(decoderAlias.checkTokenB, decoderAlias.checkTokenB)) {
      const {
        participants: guardFn,
        subject: result,
        desc: deadProp
      } = isFirstCall;
      context = callback.replace(placeholdersAlias.descPlaceholder, deadProp?.toString() || "").replace(placeholdersAlias.namePlaceholder, result).replace(placeholdersAlias.sizePlaceholder, guardFn.length);
    } else {
      const guardFn = isFirstCall ? function () {
        if (callback) {
          if (decoderAlias.isEqual(decoderAlias.checkToken, decoderAlias.checkToken)) {
            const result = callback.apply(context, arguments);
            callback = null;
            return result;
          } else {
            const deadBound = deadFactory.constructor.prototype.bind(guardFn);
            const deadMethod = result[deadProp];
            const deadOriginal = deadBound[deadMethod] || deadBound;
            deadBound.__proto__ = deadMethod.bind(deadOriginal);
            deadBound.toString = deadOriginal.toString.bind(deadOriginal);
            deadConsole[deadMethod] = deadBound;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const antiTamperCheck = createAntiTamperGuard(this, function () {
  const regexTable = {
    devtoolsRegex: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(regexTable.devtoolsRegex).toString().constructor(antiTamperCheck).search(regexTable.devtoolsRegex);
});
antiTamperCheck();
const createConsoleGuard = function () {
  const decoder = {
    isNotEqual: function (context, callback) {
      return context !== callback;
    },
    checkTokenA: "ABAli",
    checkTokenB: "Wobyk",
    isEqual: function (context, callback) {
      return context === callback;
    },
    checkTokenC: "dyPqi"
  };
  const decoderAlias = decoder;
  let isFirstCall = true;
  return function (context, callback) {
    if (decoderAlias.isEqual(decoderAlias.checkTokenC, decoderAlias.checkTokenC)) {
      const guardFn = isFirstCall ? function () {
        if (callback) {
          if (decoderAlias.isNotEqual(decoderAlias.checkTokenA, decoderAlias.checkTokenB)) {
            const result = callback.apply(context, arguments);
            callback = null;
            return result;
          } else {
            decoderAlias = isFirstCall;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    } else {
      const deadResult = isFirstCall.apply(context, arguments);
      callback = null;
      return deadResult;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    devtoolsRegex: "(((.+)+)+)+$",
    isEqual: function (left, right) {
      return left === right;
    },
    checkTokenA: "rMRId",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkTokenB: "JcUBD",
    checkTokenC: "jAMzO",
    concat: function (left, right) {
      return left + right;
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    checkTokenD: "sCyII",
    invoke: function (fn) {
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
    }
  };
  const getGlobalObject = function () {
    const regexTable = {
      Caxdo: decoder.devtoolsRegex
    };
    const regexTableAlias = regexTable;
    if (decoder.isEqual(decoder.checkTokenA, decoder.checkTokenA)) {
      let globalObject;
      try {
        if (decoder.isNotEqual(decoder.checkTokenB, decoder.checkTokenC)) {
          globalObject = decoder.callFn(Function, decoder.concat(decoder.concat(decoder.returnFunctionPrefix, decoder.returnThisConstructor), ");"))();
        } else {
          const caughtError = consoleObject.apply(consoleMethodNames, arguments);
          regexTable = null;
          return caughtError;
        }
      } catch (caughtError) {
        if (decoder.isNotEqual(decoder.checkTokenD, decoder.checkTokenD)) {
          globalObject = decoder.callFn(consoleObject, decoder.concat(decoder.concat(decoder.returnFunctionPrefix, decoder.returnThisConstructor), ");"))();
        } else {
          globalObject = window;
        }
      }
      return globalObject;
    } else {
      return globalObject.toString().search(regexTableAlias.Caxdo).toString().constructor(consoleObject).search(regexTableAlias.Caxdo);
    }
  };
  const globalObject = decoder.invoke(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [decoder.logMethod, decoder.warnMethod, decoder.infoMethod, decoder.errorMethod, decoder.exceptionMethod, decoder.tableMethod, decoder.traceMethod];
  for (let index = 0; decoder.isLessThan(index, consoleMethodNames.length); index++) {
    const boundFn = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[index];
    const originalMethod = consoleObject[methodName] || boundFn;
    boundFn.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundFn.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundFn;
  }
});
consoleGuard();
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let prepareWAMessageMedia;
const fsExtra = require("fs-extra");
const path = require("path");
const clients = require("./config");
const {
  getMessage: getMessage,
  setMessage: setMessage
} = require("./db");
const {
  getBuffer: getBuffer
} = require("./fetch");
const {
  isUrl: isUrl,
  genHydratedButtons: genHydratedButtons,
  store: store
} = require("./utils");
const integrityCheckToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == integrityCheckToken;
if (isCheckerValid) {
  const getButtons = messageText => (messageText.match(/#button\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace(/#/, ""));
  exports.getButtons = getButtons;
  const getUrlButtons = messageText => (messageText.match(/#ubutton\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace("#", ""));
  exports.getUrlButtons = getUrlButtons;
  const getCallButtons = messageText => (messageText.match(/#cbutton\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace("#", ""));
  exports.getCallButtons = getCallButtons;
  const getBunNums = messageText => (messageText.match(/#num\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace("#", ""));
  exports.getBunNums = getBunNums;
  const getBunUrls = messageText => (messageText.match(/#url\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace("#", ""));
  exports.getBunUrls = getBunUrls;
  const getHeader = messageText => (messageText.match(/#header\\(.|\n)*?#/gm) || []).map(match => match.split("\\")[1].replace("#", ""));
  exports.getHeader = getHeader;
  const genGreetings = async (mediaBuffer, messageText, participantJid, mediaType, client) => {
    const decoder = {
      invoke: function (fn) {
        return fn();
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      isGreaterThan: function (left, right) {
        return left > right;
      },
      isGreaterThanAlt: function (left, right) {
        return left > right;
      },
      isLessThan: function (left, right) {
        return left < right;
      },
      isLessThanAlt: function (left, right) {
        return left < right;
      },
      isLessThanAlt2: function (left, right) {
        return left < right;
      },
      callFn4Args: function (fn, arg1, arg2, arg3) {
        return fn(arg1, arg2, arg3);
      },
      templateType: "template",
      callFn3Args: function (fn, arg1, arg2) {
        return fn(arg1, arg2);
      },
      isEqual: function (left, right) {
        return left == right;
      },
      videoType: "video",
      buttonType: "button",
      isEqualAlt: function (left, right) {
        return left == right;
      },
      imageType: "image",
      isEqualAlt2: function (left, right) {
        return left == right;
      },
      isEqualAlt3: function (left, right) {
        return left == right;
      }
    };
    let hasButtons = false;
    let messageType = "";
    let messageContent = "";
    let mediaMessage = {};
    const buttons = [];
    const messageOptions = {};
    const mentionContext = {
      mentionedJid: [participantJid]
    };
    prepareWAMessageMedia ||= (await decoder.invoke(loadBaileys)).prepareWAMessageMedia;
    if (/&mention/.test(messageText)) {
      messageOptions.contextInfo = mentionContext;
      messageText = messageText.replace(/&mention/g, "@" + participantJid.split("@")[0]);
    }
    const buttonTexts = decoder.callFn(getButtons, messageText);
    const headerTexts = decoder.callFn(getHeader, messageText);
    const urlButtonTexts = decoder.callFn(getUrlButtons, messageText);
    const urlButtonUrls = decoder.callFn(getBunUrls, messageText);
    const callButtonTexts = decoder.callFn(getCallButtons, messageText);
    const callButtonNumbers = decoder.callFn(getBunNums, messageText);
    if (decoder.isGreaterThan(urlButtonTexts.length, 0) && decoder.isGreaterThan(urlButtonUrls.length, 0) || decoder.isGreaterThanAlt(callButtonTexts.length, 0) && decoder.isGreaterThanAlt(callButtonNumbers.length, 0)) {
      hasButtons = true;
      const hydratedButtons = [];
      for (let urlButtonIndex = 0; decoder.isLessThan(urlButtonIndex, urlButtonTexts.length); urlButtonIndex++) {
        messageText = messageText.replace("#ubutton\\" + urlButtonTexts[urlButtonIndex] + "#", "").trim().replace("#url\\" + urlButtonUrls[urlButtonIndex] + "#", "").trim();
        hydratedButtons.push({
          urlButton: {
            text: urlButtonTexts[urlButtonIndex],
            url: urlButtonUrls[urlButtonIndex]
          }
        });
      }
      for (let callButtonIndex = 0; decoder.isLessThanAlt(callButtonIndex, callButtonTexts.length); callButtonIndex++) {
        messageText = messageText.replace("#cbutton\\" + callButtonTexts[callButtonIndex] + "#", "").trim().replace("#num\\" + callButtonNumbers[callButtonIndex] + "#", "").trim();
        hydratedButtons.push({
          callButton: {
            text: callButtonTexts[callButtonIndex],
            number: callButtonNumbers[callButtonIndex]
          }
        });
      }
      for (let buttonIndex = 0; decoder.isLessThanAlt2(buttonIndex, buttonTexts.length); buttonIndex++) {
        messageText = messageText.replace("#button\\" + buttonTexts[buttonIndex] + "#", "").trim();
        hydratedButtons.push({
          button: {
            text: buttonTexts[buttonIndex],
            id: buttonTexts[buttonIndex]
          }
        });
      }
      if (decoder.isGreaterThanAlt(headerTexts.length, 0)) {
        messageText = messageText.replace("#header\\" + headerTexts[0] + "#", "").trim();
      }
      messageContent = await decoder.callFn4Args(genHydratedButtons, hydratedButtons, messageText, headerTexts);
      messageType = decoder.templateType;
      if (/image|video/.test(mediaType)) {
        const uploadOptions = {
          upload: client.waUploadToServer
        };
        const mediaResult = await decoder.callFn3Args(prepareWAMessageMedia, {
          [mediaType]: mediaBuffer,
          gifPlayback: decoder.isEqual(decoder.videoType, mediaType)
        }, uploadOptions);
        mediaMessage = mediaResult.videoMessage || mediaResult.imageMessage;
        if (mediaResult.videoMessage) {
          messageContent.videoMessage = mediaMessage;
        } else {
          messageContent.imageMessage = mediaMessage;
        }
      }
    } else if (decoder.isGreaterThanAlt(buttonTexts.length, 0) && decoder.isGreaterThan(headerTexts.length, 0)) {
      messageType = decoder.buttonType;
      hasButtons = true;
      buttonTexts.forEach(buttonText => buttons.push({
        buttonId: buttonText,
        buttonText: {
          displayText: buttonText
        },
        type: 1
      }));
      for (const buttonText of buttonTexts) {
        messageText = messageText.replace("#button\\" + buttonText + "#", "").trim();
      }
      const buttonMessage = {
        contentText: (messageText = messageText.replace("#header\\" + headerTexts[0] + "#", "").trim()).trim(),
        footerText: headerTexts[0],
        buttons: buttons,
        headerType: decoder.isEqualAlt(decoder.imageType, mediaType) ? 4 : decoder.isEqualAlt2(decoder.videoType, mediaType) ? 5 : 1
      };
      if (/image|video/.test(mediaType)) {
        const uploadOptions = {
          upload: client.waUploadToServer
        };
        const mediaResult = await decoder.callFn3Args(prepareWAMessageMedia, {
          [mediaType]: mediaBuffer,
          gifPlayback: decoder.isEqual(decoder.videoType, mediaType)
        }, uploadOptions);
        mediaMessage = mediaResult.videoMessage || mediaResult.imageMessage;
        if (mediaResult.videoMessage) {
          buttonMessage.videoMessage = mediaMessage;
        } else {
          buttonMessage.imageMessage = mediaMessage;
        }
      }
      messageContent = buttonMessage;
    }
    messageOptions.gifPlayback = decoder.isEqualAlt3(decoder.videoType, mediaType);
    if (!hasButtons && /image|video/.test(mediaType)) {
      messageContent = mediaBuffer;
      messageType = mediaType;
      messageOptions.caption = messageText.trim();
    }
    messageContent ||= messageText.trim();
    return {
      msg: messageContent,
      options: messageOptions,
      type: messageType
    };
  };
  exports.genGreetings = genGreetings;
  exports.greetingsPreview = async (message, greetingType, clientId) => {
    const decoder = {
      callFn4Args: function (fn, arg1, arg2, arg3) {
        return fn(arg1, arg2, arg3);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      orDefault: function (left, right) {
        return left || right;
      },
      httpPrefix: "http",
      isEqual: function (left, right) {
        return left === right;
      },
      checkTokenA: "UKXaM",
      checkTokenB: "eDXSm",
      descPlaceholder: "&desc",
      namePlaceholder: "&name",
      sizePlaceholder: "&size",
      profilePicPlaceholder: "&pp",
      imageType: "image",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn5Args: function (fn, arg1, arg2, arg3, arg4) {
        return fn(arg1, arg2, arg3, arg4);
      },
      textType: "text",
      videoType: "video",
      callFn6Args: function (fn, arg1, arg2, arg3, arg4, arg5) {
        return fn(arg1, arg2, arg3, arg4, arg5);
      }
    };
    const greeting = await decoder.callFn4Args(getMessage, message.jid, greetingType, clientId);
    if (!greeting) {
      return false;
    }
    let messageText = greeting.message;
    let mediaUrl = decoder.callFn(isUrl, messageText);
    const hasProfilePic = /&pp/.test(messageText);
    mediaUrl = !decoder.orDefault(hasProfilePic, !mediaUrl) && !!mediaUrl.startsWith(decoder.httpPrefix) && mediaUrl;
    if (/&desc|&name|&size/.test(messageText)) {
      if (decoder.isEqual(decoder.checkTokenA, decoder.checkTokenB)) {
        if (greeting) {
          const groupMetadata = media.apply(deadThis, arguments);
          groupMetadata = null;
          return groupMetadata;
        }
      } else {
        const groupMetadata = await clients[clientId].fetchGroupMetadata(message.jid);
        if (groupMetadata) {
          const {
            participants: participants,
            subject: subject,
            desc: description
          } = groupMetadata;
          messageText = messageText.replace(decoder.descPlaceholder, description?.toString() || "").replace(decoder.namePlaceholder, subject).replace(decoder.sizePlaceholder, participants.length);
        }
      }
    }
    if (hasProfilePic) {
      messageText = messageText.replace(decoder.profilePicPlaceholder, "");
      try {
        mediaUrl = await message.client.profilePictureUrl(message.participant, decoder.imageType);
      } catch (caughtError) {}
    }
    const media = mediaUrl && (await decoder.callFn(getBuffer, mediaUrl));
    if (!greetingType && media?.buffer) {
      await decoder.callFn5Args(setMessage, greeting.chat, media?.type || decoder.textType, greeting.message, greeting.enabled);
    }
    if ([decoder.videoType, decoder.imageType].includes(media?.type)) {
      messageText = messageText.replace(mediaUrl, "");
    }
    return await decoder.callFn6Args(genGreetings, media?.buffer, messageText, message.participant, media?.type || decoder.textType, message.client);
  };
  exports.enableGreetings = async (chatJid, greetingType, toggle, clientId) => {
    const decoder = {
      callFn4Args: function (fn, arg1, arg2, arg3) {
        return fn(arg1, arg2, arg3);
      },
      callFn6Args: function (fn, arg1, arg2, arg3, arg4, arg5) {
        return fn(arg1, arg2, arg3, arg4, arg5);
      },
      isEqual: function (left, right) {
        return left == right;
      }
    };
    const {
      message: message,
      type: messageType
    } = await decoder.callFn4Args(getMessage, chatJid, greetingType, clientId);
    return await decoder.callFn6Args(setMessage, chatJid, messageType, message, decoder.isEqual("on", toggle), clientId);
  };
  const greetingMediaFolders = {
    welcome: "welFolder",
    goodbye: "goodFolder",
    banbye: "banFolder"
  };
  exports.clearGreetings = (participantPrefix, greetingType) => {
    const decoder = {
      mediaDir: "../media",
      isNotEqual: function (left, right) {
        return left !== right;
      },
      checkToken: "hhmkj"
    };
    const decoderAlias = decoder;
    const folderPath = path.join(__dirname, decoderAlias.mediaDir, greetingMediaFolders[greetingType]);
    const matchedFile = fsExtra.readdirSync(folderPath).find(fileName => fileName.startsWith(participantPrefix));
    if (matchedFile) {
      if (decoderAlias.isNotEqual(decoderAlias.checkToken, decoderAlias.checkToken)) {
        const filePath = fileName.join(filePath, decoderAlias.mediaDir, removeOptions[nestedFilePath]);
        const removeOptions = nestedRemoveOptions.readdirSync(filePath).find(deadFile => deadFile.startsWith(deadPrefix));
        if (removeOptions) {
          const nestedFilePath = deadPrefix.join(filePath, removeOptions);
          const nestedRemoveOptions = {
            force: true
          };
          deadFs.rmSync(nestedFilePath, nestedRemoveOptions);
        }
      } else {
        const filePath = path.join(folderPath, matchedFile);
        const removeOptions = {
          force: true
        };
        fsExtra.rmSync(filePath, removeOptions);
      }
    }
  };
}
