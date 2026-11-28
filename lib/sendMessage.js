const createDevtoolsCheck = function () {
  const guardHelpers = {
    fallback: function (left, right) {
      return left || right;
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerA: "jbjev",
    isNotStrictEqual: function (left, right) {
      return left !== right;
    },
    markerB: "Bghbz",
    markerC: "jLQkq"
  };
  const guardHelpersAlias = guardHelpers;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      fallback: function (left, right) {
        return guardHelpersAlias.fallback(left, right);
      },
      isStrictEqual: function (left, right) {
        return guardHelpersAlias.isStrictEqual(left, right);
      },
      markerA: guardHelpersAlias.markerA,
      isNotStrictEqual: function (left, right) {
        return guardHelpersAlias.isNotStrictEqual(left, right);
      },
      markerB: guardHelpersAlias.markerB,
      markerC: guardHelpersAlias.markerC
    };
    const guardFn = isFirstCall ? function () {
      const guardState = {
        fallback: function (left, right) {
          return checkState.fallback(left, right);
        }
      };
      if (checkState.isStrictEqual(checkState.markerA, checkState.markerA)) {
        if (callback) {
          if (checkState.isNotStrictEqual(checkState.markerB, checkState.markerC)) {
            const callbackResult = callback.apply(thisArg, arguments);
            callback = null;
            return callbackResult;
          } else {
            const [firstKey] = callback.keys(checkState);
            guardFn[firstKey].contextInfo = guardState.fallback({
              ...guardState[firstKey]?.contextInfo,
              ...J.contextInfo
            }, {});
          }
        }
      } else {
        const listMessageFallback = {
          listMessage: isFirstCall.list
        };
        guardHelpersAlias = listMessageFallback;
      }
    } : function () {};
    isFirstCall = false;
    return guardFn;
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const patternConfig = {
    devtoolsPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(patternConfig.devtoolsPattern).toString().constructor(devtoolsCheck).search(patternConfig.devtoolsPattern);
});
devtoolsCheck();
const createConsoleGuard = function () {
  const guardHelpers = {
    requireContactError: "require atleast 1 contact",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerA: "xjQOl",
    markerB: "ouiDL",
    isNotStrictEqual: function (left, right) {
      return left !== right;
    },
    markerC: "OmlDn"
  };
  const guardHelpersAlias = guardHelpers;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      requireContactError: guardHelpersAlias.requireContactError,
      isStrictEqual: function (left, right) {
        return guardHelpersAlias.isStrictEqual(left, right);
      },
      markerA: guardHelpersAlias.markerA,
      markerB: guardHelpersAlias.markerB
    };
    if (guardHelpersAlias.isNotStrictEqual(guardHelpersAlias.markerC, guardHelpersAlias.markerC)) {
      const deadBoundFn = deadBoundFn.constructor.prototype.bind(deadKey);
      const deadKey = deadMethod[L];
      const deadMethod = N[deadKey] || deadBoundFn;
      deadBoundFn.__proto__ = O.bind(P);
      deadBoundFn.toString = deadMethod.toString.bind(deadMethod);
      Q[deadKey] = deadBoundFn;
    } else {
      const guardFn = isFirstCall ? function () {
        const guardState = {
          requireContactError: checkState.requireContactError,
          isStrictEqual: function (left, right) {
            return checkState.isStrictEqual(left, right);
          }
        };
        if (callback) {
          if (checkState.isStrictEqual(checkState.markerA, checkState.markerB)) {
            const contactCount = guardFn.contacts.contacts.length;
            if (!contactCount) {
              throw new guardState(guardState.requireContactError);
            }
            if (guardState.isStrictEqual(1, contactCount)) {
              K.contactMessage = contactCount.Message.ContactMessage.create(N.contacts.contacts[0]);
            } else {
              O.contactsArrayMessage = P.Message.ContactsArrayMessage.create(Q.contacts);
            }
          } else {
            const callbackResult = callback.apply(thisArg, arguments);
            callback = null;
            return callbackResult;
          }
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const consoleGuardConfig = {
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerA: "zZwZM",
    markerB: "PFjrE",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    concat: function (left, right) {
      return left + right;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerC: "nNLTj",
    invokeFn: function (fn) {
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
    isNotStrictEqual: function (left, right) {
      return left !== right;
    },
    markerD: "IbKHL",
    markerE: "XmPmU"
  };
  const getGlobalObject = function () {
    let globalRef;
    try {
      if (consoleGuardConfig.isStrictEqual(consoleGuardConfig.markerA, consoleGuardConfig.markerB)) {
        const deadGuardFn = G ? function () {
          if (deadGuardFn) {
            const deadCallbackResult = R.apply(S, arguments);
            T = null;
            return deadCallbackResult;
          }
        } : function () {};
        L = false;
        return deadGuardFn;
      } else {
        globalRef = consoleGuardConfig.callFn(Function, consoleGuardConfig.concat(consoleGuardConfig.concat(consoleGuardConfig.functionPrefix, consoleGuardConfig.returnThisSnippet), ");"))();
      }
    } catch (caughtError) {
      if (consoleGuardConfig.isStrictEqual(consoleGuardConfig.markerC, consoleGuardConfig.markerC)) {
        globalRef = window;
      } else {
        globalObject.logger.error(consoleObject);
      }
    }
    return globalRef;
  };
  const globalObject = consoleGuardConfig.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [consoleGuardConfig.logMethod, consoleGuardConfig.warnMethod, consoleGuardConfig.infoMethod, consoleGuardConfig.errorMethod, consoleGuardConfig.exceptionMethod, consoleGuardConfig.tableMethod, consoleGuardConfig.traceMethod];
  for (let methodIndex = 0; consoleGuardConfig.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (consoleGuardConfig.isNotStrictEqual(consoleGuardConfig.markerD, consoleGuardConfig.markerE)) {
      const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObject[methodName] || boundNoop;
      boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundNoop.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundNoop;
    } else if (consoleMethods) {
      const deadCallbackResult = I.apply(J, arguments);
      deadCallbackResult = null;
      return deadCallbackResult;
    }
  }
});
consoleGuard();
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let WAProto;
let generateWAMessageFromContent;
let prepareWAMessageMedia;
let extractUrlFromText;
let isJidGroup;
let getUrlInfo;
const previewCacheOptions = {
  stdTTL: 3600,
  useClones: false
};
const {
  NodeCache: NodeCache
} = require("@cacheable/node-cache");
const {
  randomBytes: randomBytes
} = require("crypto");
const {
  genThumbnail: genThumbnail,
  extractVideoThumb: extractVideoThumb,
  chats: chats,
  TEMP_DIR: TEMP_DIR
} = require("./constant");
const {
  join: join
} = require("path");
const botConfig = require("./config");
const linkPreviewCache = new NodeCache(previewCacheOptions);
const utils = require("./utils");
const appConfig = require("../config");
const fetchGroupEphemeralDuration = async (groupJid, clientId, trace) => {
  const helpers = {
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  if (!helpers.callFn(isJidGroup, groupJid) || !clientId) {
    return "0";
  }
  const groupMetadata = await botConfig[clientId].fetchGroupMetadata(groupJid, false, trace);
  return groupMetadata?.ephemeralDuration;
};
const buildMessageContent = async (messageContent, sendOptions) => {
  const helpers = {
    linkPreviewFetchError: "link_preview_fetch_error",
    devtoolsPattern: "(((.+)+)+)+$",
    canonicalUrlKey: "canonical-url",
    matchedTextKey: "matched-text",
    clientSendMessageError: "client_send_message_error",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerA: "bhjCX",
    markerB: "pZNrL",
    invokeFn: function (fn) {
      return fn();
    },
    hasProperty: function (left, right) {
      return left in right;
    },
    textKey: "text",
    isNotStrictEqual: function (left, right) {
      return left !== right;
    },
    markerC: "NVInb",
    markerD: "lsJKc",
    isLooseEqual: function (left, right) {
      return left == right;
    },
    stringType: "string",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    bothPresent: function (left, right) {
      return left && right;
    },
    markerE: "NvfYt",
    markerF: "JRTWr",
    callUrlInfo: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    markerG: "xgcwb",
    markerH: "YiUhV",
    markerI: "fYrWE",
    markerJ: "SQKxX",
    contactsKey: "contacts",
    isSingleContact: function (left, right) {
      return left === right;
    },
    markerK: "mYkha",
    markerL: "IkHwc",
    requireContactError: "require atleast 1 contact",
    locationKey: "location",
    buttonKey: "button",
    markerM: "yZKdQ",
    reactKey: "react",
    listKey: "list",
    isNotStrictEqualSelf: function (left, right) {
      return left !== right;
    },
    markerN: "xLJfu",
    templateKey: "template",
    isNotStrictEqualValue: function (left, right) {
      return left !== right;
    },
    markerO: "uXIzt",
    markerP: "BKyWo",
    hasKey: function (left, right) {
      return left in right;
    },
    inviteKey: "invite",
    hasAudioSticker: function (left, right) {
      return left in right;
    },
    audioStickerKey: "audio_sticker",
    isStrictEqualSelf: function (left, right) {
      return left === right;
    },
    markerQ: "oCONc",
    hasDelete: function (left, right) {
      return left in right;
    },
    deleteKey: "delete",
    editKey: "edit",
    hasImage: function (left, right) {
      return left in right;
    },
    imageKey: "image",
    callThumbnailGenerator: function (fn, arg) {
      return fn(arg);
    },
    hasVideo: function (left, right) {
      return left in right;
    },
    videoKey: "video",
    callVideoThumbExtractor: function (fn, arg) {
      return fn(arg);
    },
    callMediaPreparer: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    hasViewOnce: function (left, right) {
      return left in right;
    },
    viewOnceKey: "viewOnce",
    contextInfoKey: "contextInfo",
    fallback: function (left, right) {
      return left || right;
    }
  };
  if (!WAProto) {
    if (helpers.isStrictEqual(helpers.markerA, helpers.markerB)) {
      if (messageContent._trace) {
        sendOptions._trace.push({
          step: helpers.linkPreviewFetchError,
          time: helpers.now(),
          error: builtMessage.message
        });
      }
      K.set(L, null);
    } else {
      const baileysModule = await helpers.invokeFn(loadBaileys);
      WAProto = baileysModule.WAProto;
      generateWAMessageFromContent = baileysModule.generateWAMessageFromContent;
      prepareWAMessageMedia = baileysModule.prepareWAMessageMedia;
      extractUrlFromText = baileysModule.extractUrlFromText;
      isJidGroup = baileysModule.isJidGroup;
      getUrlInfo = baileysModule.getUrlInfo;
    }
  }
  if (sendOptions.linkPreview) {
    delete sendOptions.linkPreview;
  }
  let builtMessage = {};
  if (helpers.hasProperty(helpers.textKey, messageContent)) {
    if (helpers.isNotStrictEqual(helpers.markerC, helpers.markerD)) {
      const extractedUrl = helpers.isLooseEqual(helpers.stringType, typeof messageContent.text) ? helpers.callFn(extractUrlFromText, messageContent.text) : undefined;
      const extendedText = {
        ...messageContent
      };
      let linkPreview = sendOptions?.LinkPreview || linkPreviewCache.get(extractedUrl);
      if (helpers.bothPresent(!linkPreview, extractedUrl) && !linkPreviewCache.has(extractedUrl)) {
        try {
          if (helpers.isNotStrictEqual(helpers.markerE, helpers.markerF)) {
            const previewRequest = {
              uploadImage: sendOptions.upload
            };
            linkPreview = await helpers.callUrlInfo(getUrlInfo, extractedUrl, previewRequest);
          } else {
            return C.toString().search(bLaxAU.devtoolsPattern).toString().constructor(D).search(bLaxAU.devtoolsPattern);
          }
        } catch (previewError) {
          if (helpers.isNotStrictEqual(helpers.markerG, helpers.markerH)) {
            linkPreviewCache.set(extractedUrl, null);
          } else {
            C.set(D, null);
          }
        }
      }
      if (linkPreview && linkPreview.title) {
        if (helpers.isStrictEqual(helpers.markerI, helpers.markerJ)) {
          const highQualityThumbnail = E.button;
          F.assign(highQualityThumbnail, messageContent);
          sendOptions = {
            buttonsMessage: highQualityThumbnail
          };
        } else {
          extendedText.canonicalUrl = linkPreview[helpers.canonicalUrlKey];
          extendedText.matchedText = linkPreview[helpers.matchedTextKey];
          extendedText.jpegThumbnail = linkPreview.jpegThumbnail;
          extendedText.description = linkPreview.description;
          extendedText.title = linkPreview.title;
          extendedText.previewType = 0;
          const deadHighQualityThumbnail = linkPreview.highQualityThumbnail;
          if (deadHighQualityThumbnail) {
            extendedText.thumbnailDirectPath = deadHighQualityThumbnail.directPath;
            extendedText.mediaKey = deadHighQualityThumbnail.mediaKey;
            extendedText.mediaKeyTimestamp = deadHighQualityThumbnail.mediaKeyTimestamp;
            extendedText.thumbnailWidth = deadHighQualityThumbnail.width;
            extendedText.thumbnailHeight = deadHighQualityThumbnail.height;
            extendedText.thumbnailSha256 = deadHighQualityThumbnail.fileSha256;
            extendedText.thumbnailEncSha256 = deadHighQualityThumbnail.fileEncSha256;
          }
        }
      }
      builtMessage.extendedTextMessage = extendedText;
    } else {
      const deadTemplateContent = {
        hydratedTemplate: D.template
      };
      const deadTemplateMessage = {
        templateMessage: deadTemplateContent
      };
      deadTemplateMessage = deadTemplateMessage;
    }
  } else if (helpers.hasProperty(helpers.contactsKey, messageContent)) {
    if (helpers.isSingleContact(helpers.markerK, helpers.markerL)) {
      U.canonicalUrl = V[helpers.canonicalUrlKey];
      W.matchedText = X[helpers.matchedTextKey];
      contactCount.jpegThumbnail = Z.jpegThumbnail;
      a0.description = a1.description;
      a2.title = a3.title;
      a4.previewType = 0;
      const contactCount = a5.highQualityThumbnail;
      if (contactCount) {
        a6.thumbnailDirectPath = contactCount.directPath;
        a7.mediaKey = contactCount.mediaKey;
        a8.mediaKeyTimestamp = contactCount.mediaKeyTimestamp;
        a9.thumbnailWidth = contactCount.width;
        aa.thumbnailHeight = contactCount.height;
        ab.thumbnailSha256 = contactCount.fileSha256;
        ac.thumbnailEncSha256 = contactCount.fileEncSha256;
      }
    } else {
      const deadHighQualityThumbnail = messageContent.contacts.contacts.length;
      if (!deadHighQualityThumbnail) {
        throw new Error(helpers.requireContactError);
      }
      if (helpers.isSingleContact(1, deadHighQualityThumbnail)) {
        builtMessage.contactMessage = WAProto.Message.ContactMessage.create(messageContent.contacts.contacts[0]);
      } else {
        builtMessage.contactsArrayMessage = WAProto.Message.ContactsArrayMessage.create(messageContent.contacts);
      }
    }
  } else if (helpers.hasProperty(helpers.locationKey, messageContent)) {
    builtMessage.locationMessage = WAProto.Message.LocationMessage.create(messageContent.location);
  } else if (helpers.hasProperty(helpers.buttonKey, messageContent)) {
    if (helpers.isStrictEqual(helpers.markerM, helpers.markerM)) {
      const buttonMessage = messageContent.button;
      Object.assign(buttonMessage, builtMessage);
      builtMessage = {
        buttonsMessage: buttonMessage
      };
    } else {
      if (F._trace) {
        messageContent._trace.push({
          step: helpers.clientSendMessageError,
          time: sendOptions.now(),
          error: helpers.message
        });
      }
      throw builtMessage;
    }
  } else if (helpers.hasProperty(helpers.reactKey, messageContent)) {
    messageContent.react.senderTimestampMs = Date.now();
    builtMessage.reactionMessage = WAProto.Message.ReactionMessage.create(messageContent.react);
  } else if (helpers.hasProperty(helpers.listKey, messageContent)) {
    if (helpers.isNotStrictEqualSelf(helpers.markerN, helpers.markerN)) {
      if (E) {
        const deadCallbackResult = helpers.apply(builtMessage, arguments);
        K = null;
        return deadCallbackResult;
      }
    } else {
      const listMessageWrapper = {
        listMessage: messageContent.list
      };
      builtMessage = listMessageWrapper;
    }
  } else if (helpers.hasProperty(helpers.templateKey, messageContent)) {
    if (helpers.isNotStrictEqualValue(helpers.markerO, helpers.markerP)) {
      const templateContent = {
        hydratedTemplate: messageContent.template
      };
      const templateMessageWrapper = {
        templateMessage: templateContent
      };
      builtMessage = templateMessageWrapper;
    } else {
      const deadCallbackResult = D.apply(E, arguments);
      F = null;
      return deadCallbackResult;
    }
  } else if (helpers.hasKey(helpers.inviteKey, messageContent)) {
    builtMessage = {
      groupInviteMessage: WAProto.Message.GroupInviteMessage.create(messageContent.invite)
    };
  } else if (helpers.hasAudioSticker(helpers.audioStickerKey, messageContent)) {
    if (helpers.isStrictEqualSelf(helpers.markerQ, helpers.markerQ)) {
      const {
        sticker: stickerContent,
        audio: stickerAudio
      } = messageContent.audio_sticker;
      const stickerMediaInput = {
        sticker: stickerContent,
        isAnimated: sendOptions.isAnimated
      };
      builtMessage = await helpers.callUrlInfo(prepareWAMessageMedia, stickerMediaInput, sendOptions);
      builtMessage.stickerMessage.audioMessage = stickerAudio;
    } else {
      const deadGuardFn = messageContent ? function () {
        if (deadGuardFn) {
          const deadCallbackResult = R.apply(S, arguments);
          T = null;
          return deadCallbackResult;
        }
      } : function () {};
      L = false;
      return deadGuardFn;
    }
  } else if (helpers.hasDelete(helpers.deleteKey, messageContent)) {
    builtMessage.protocolMessage = {
      key: messageContent.delete,
      type: 0
    };
  } else if (helpers.hasKey(helpers.editKey, messageContent)) {
    builtMessage = {
      protocolMessage: {
        key: messageContent.edit.key,
        type: 14,
        editedMessage: messageContent.edit.message ? messageContent.edit.message : {
          conversation: messageContent.edit.text
        }
      }
    };
  } else {
    if (helpers.hasImage(helpers.imageKey, messageContent)) {
      messageContent.jpegThumbnail = await helpers.callThumbnailGenerator(genThumbnail, messageContent.image);
    } else if (helpers.hasVideo(helpers.videoKey, messageContent)) {
      const {
        thumbnail: videoThumbnail,
        duration: videoDuration
      } = await helpers.callVideoThumbExtractor(extractVideoThumb, messageContent.video);
      messageContent.jpegThumbnail = videoThumbnail;
      messageContent.seconds = videoDuration;
    }
    const mergedContent = {
      ...messageContent,
      ...sendOptions
    };
    builtMessage = await helpers.callMediaPreparer(prepareWAMessageMedia, mergedContent, sendOptions);
  }
  if (helpers.hasViewOnce(helpers.viewOnceKey, sendOptions)) {
    builtMessage = {
      viewOnceMessage: {
        message: builtMessage
      }
    };
  }
  if (helpers.hasProperty(helpers.contextInfoKey, sendOptions)) {
    const [firstMessageKey] = Object.keys(builtMessage);
    builtMessage[firstMessageKey].contextInfo = helpers.fallback({
      ...builtMessage[firstMessageKey]?.contextInfo,
      ...sendOptions.contextInfo
    }, {});
  }
  return builtMessage;
};
const getEphemeralExpiration = async (targetJid, clientId, trace) => {
  const helpers = {
    isStrictEqual: function (left, right) {
      return left === right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isMarkerEqual: function (left, right) {
      return left === right;
    },
    markerA: "SuAKY",
    markerB: "qhyzX",
    callWith3Args: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    }
  };
  if (!targetJid) {
    return;
  }
  let cachedExpiration = utils.expiration.get(targetJid);
  if (helpers.isStrictEqual(undefined, cachedExpiration) && helpers.callFn(isJidGroup, targetJid)) {
    if (helpers.isMarkerEqual(helpers.markerA, helpers.markerB)) {
      const deadNotifyPayload = {
        messages: [H],
        type: "notify"
      };
      helpers.processingMutex.mutex(() => deadNotifyPayload.ev.emit("messages.upsert", deadNotifyPayload));
    } else {
      const fetchedExpiration = await helpers.callWith3Args(fetchGroupEphemeralDuration, targetJid, clientId, trace);
      utils.expiration.set(targetJid, fetchedExpiration);
      return fetchedExpiration;
    }
  }
  return cachedExpiration;
};
exports.prepareMessage = async (targetJid, messageContent, sendOptions = {}, client) => {
  const helpers = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    concat: function (left, right) {
      return left + right;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    prepareMessageStart: "prepare_msg_start",
    hasProperty: function (key, obj) {
      return key in obj;
    },
    textKey: "text",
    loadBaileysStart: "load_baileys_start",
    invokeFn: function (fn) {
      return fn();
    },
    loadBaileysEnd: "load_baileys_end",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    markerA: "uhyHI",
    hasKey: function (key, obj) {
      return key in obj;
    },
    markerB: "lhxtz",
    markerC: "WKcsi",
    isLooseEqual: function (left, right) {
      return left == right;
    },
    stringType: "string",
    isNotStrictEqual: function (left, right) {
      return left !== right;
    },
    markerD: "KdEWS",
    linkPreviewFetchStart: "link_preview_fetch_start",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    linkPreviewFetchSuccess: "link_preview_fetch_success",
    markerE: "qrDCD",
    markerF: "jNcsK",
    linkPreviewFetchError: "link_preview_fetch_error",
    pollKey: "poll",
    fetchExpirationStart: "fetch_expiration_start",
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    fetchExpirationEnd: "fetch_expiration_end",
    containsKey: function (key, obj) {
      return key in obj;
    },
    imageKey: "image",
    processImageStart: "process_image_start",
    callMediaProcessor: function (fn, arg) {
      return fn(arg);
    },
    processImageEnd: "process_image_end",
    hasVideo: function (key, obj) {
      return key in obj;
    },
    videoKey: "video",
    isNotStrictEqualSelf: function (left, right) {
      return left !== right;
    },
    markerG: "gHrWN",
    processVideoStart: "process_video_start",
    invokeWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    processVideoEnd: "process_video_end",
    clientSendMessageStart: "client_send_message_start",
    clientSendMessageSuccess: "client_send_message_success",
    clientSendMessageError: "client_send_message_error",
    deleteGroupStatusKey: "deleteGroupStatus",
    metaTag: "meta",
    trueString: "true",
    deleteKey: "delete",
    isStrictEqualSelf: function (left, right) {
      return left === right;
    },
    markerH: "xDdNV",
    divide: function (dividend, divisor) {
      return dividend / divisor;
    },
    multiply: function (left, right) {
      return left * right;
    },
    groupSuffix: "@g.us",
    templateKey: "template",
    hasPoll: function (key, obj) {
      return key in obj;
    },
    hasAudioSticker: function (key, obj) {
      return key in obj;
    },
    audioStickerKey: "audio_sticker"
  };
  if (sendOptions._trace) {
    sendOptions._trace.push({
      step: helpers.prepareMessageStart,
      time: Date.now(),
      type: helpers.hasProperty(helpers.textKey, messageContent) ? helpers.textKey : Object.keys(messageContent)[0]
    });
  }
  if (!WAProto) {
    if (sendOptions._trace) {
      sendOptions._trace.push({
        step: helpers.loadBaileysStart,
        time: Date.now()
      });
    }
    const baileysModule = await helpers.invokeFn(loadBaileys);
    WAProto = baileysModule.WAProto;
    generateWAMessageFromContent = baileysModule.generateWAMessageFromContent;
    prepareWAMessageMedia = baileysModule.prepareWAMessageMedia;
    extractUrlFromText = baileysModule.extractUrlFromText;
    isJidGroup = baileysModule.isJidGroup;
    getUrlInfo = baileysModule.getUrlInfo;
    if (sendOptions._trace) {
      sendOptions._trace.push({
        step: helpers.loadBaileysEnd,
        time: Date.now()
      });
    }
  }
  if (sendOptions.linkPreview) {
    delete sendOptions.linkPreview;
  }
  if (!messageContent.contacts && !messageContent.react && !messageContent.invite && !messageContent.delete && !messageContent.deleteGroupStatus && !messageContent.edit && !messageContent.audio_sticker) {
    if (helpers.isStrictEqual(helpers.markerA, helpers.markerA)) {
      if (helpers.hasKey(helpers.textKey, messageContent) && !sendOptions.linkPreview) {
        if (helpers.isStrictEqual(helpers.markerB, helpers.markerC)) {
          D = {
            groupInviteMessage: E.Message.GroupInviteMessage.create(targetJid.invite)
          };
        } else {
          const extractedUrl = helpers.isLooseEqual(helpers.stringType, typeof messageContent.text) ? helpers.callFn(extractUrlFromText, messageContent.text) : undefined;
          if (extractedUrl) {
            if (helpers.isNotStrictEqual(helpers.markerD, helpers.markerD)) {
              let deadLinkPreview;
              try {
                deadLinkPreview = hLstrd.callFn(E, hLstrd.concat(hLstrd.concat(hLstrd.functionPrefix, hLstrd.returnThisSnippet), ");"))();
              } catch (deadPreviewError) {
                deadLinkPreview = messageContent;
              }
              return deadLinkPreview;
            } else {
              let linkPreview = linkPreviewCache.get(extractedUrl);
              if (!linkPreview && !linkPreviewCache.has(extractedUrl)) {
                if (sendOptions._trace) {
                  sendOptions._trace.push({
                    step: helpers.linkPreviewFetchStart,
                    time: Date.now(),
                    url: extractedUrl
                  });
                }
                try {
                  const previewTimeout = new Promise((resolve, reject) => setTimeout(() => reject(new Error("Link preview timeout")), 15000));
                  const previewRequest = {
                    uploadImage: client.waUploadToServer
                  };
                  linkPreview = await Promise.race([helpers.callWithTwoArgs(getUrlInfo, extractedUrl, previewRequest), previewTimeout]);
                  if (linkPreview) {
                    if (sendOptions._trace) {
                      sendOptions._trace.push({
                        step: helpers.linkPreviewFetchSuccess,
                        time: Date.now()
                      });
                    }
                    linkPreviewCache.set(extractedUrl, linkPreview);
                  }
                } catch (previewError) {
                  if (helpers.isNotStrictEqual(helpers.markerE, helpers.markerF)) {
                    if (sendOptions._trace) {
                      sendOptions._trace.push({
                        step: helpers.linkPreviewFetchError,
                        time: Date.now(),
                        error: previewError.message
                      });
                    }
                    linkPreviewCache.set(extractedUrl, null);
                  } else {
                    const deadCallbackResult = D.apply(E, arguments);
                    targetJid = null;
                    return deadCallbackResult;
                  }
                }
              }
              messageContent.linkPreview = linkPreview;
            }
          }
        }
      }
      if (helpers.hasProperty(helpers.pollKey, messageContent)) {
        messageContent.poll.selectableCount = messageContent.poll.selectableOptionsCount;
        messageContent.poll.values = messageContent.poll.options.map(({
          optionName: optionName
        }) => optionName);
      }
      messageContent.mentions = !!sendOptions.contextInfo && sendOptions.contextInfo.mentionedJid || [];
      messageContent.caption = !!sendOptions.caption && sendOptions.caption || undefined;
      messageContent.gifPlayback = !!sendOptions.gifPlayback && sendOptions.gifPlayback || undefined;
      if (!sendOptions.ephemeralExpiration) {
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.fetchExpirationStart,
            time: Date.now()
          });
        }
        sendOptions.ephemeralExpiration = await helpers.callWithThreeArgs(getEphemeralExpiration, targetJid, client.levanterId, sendOptions._trace);
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.fetchExpirationEnd,
            time: Date.now()
          });
        }
      }
      if (helpers.containsKey(helpers.imageKey, messageContent)) {
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.processImageStart,
            time: Date.now()
          });
        }
        const imageInput = messageContent.image.stream ? helpers.callWithTwoArgs(join, TEMP_DIR, sendOptions.fileName) : messageContent.image;
        if (Buffer.isBuffer(imageInput) || helpers.isLooseEqual(helpers.stringType, typeof imageInput)) {
          messageContent.jpegThumbnail = await helpers.callMediaProcessor(genThumbnail, imageInput);
        }
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.processImageEnd,
            time: Date.now()
          });
        }
      } else if (helpers.hasVideo(helpers.videoKey, messageContent)) {
        if (helpers.isNotStrictEqualSelf(helpers.markerG, helpers.markerG)) {
          const deadNotifyPayload = {
            messages: [sendOptions],
            type: "notify"
          };
          D.processingMutex.mutex(() => messageContent.ev.emit("messages.upsert", deadNotifyPayload));
        } else {
          if (sendOptions._trace) {
            sendOptions._trace.push({
              step: helpers.processVideoStart,
              time: Date.now()
            });
          }
          const videoInput = messageContent.video.stream ? helpers.invokeWithTwoArgs(join, TEMP_DIR, sendOptions.fileName) : messageContent.video;
          if (Buffer.isBuffer(videoInput) || helpers.isLooseEqual(helpers.stringType, typeof videoInput)) {
            const {
              thumbnail: videoThumbnail,
              duration: videoDuration
            } = await helpers.callMediaProcessor(extractVideoThumb, videoInput);
            messageContent.jpegThumbnail = videoThumbnail;
            messageContent.seconds = videoDuration;
          }
          if (sendOptions._trace) {
            sendOptions._trace.push({
              step: helpers.processVideoEnd,
              time: Date.now()
            });
          }
        }
      }
      sendOptions.getUrlInfo = null;
      try {
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.clientSendMessageStart,
            time: Date.now()
          });
        }
        const sentMessage = await client.sendMessage(targetJid, messageContent, sendOptions);
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.clientSendMessageSuccess,
            time: Date.now()
          });
        }
        if (sentMessage) {
          chats.set("" + sentMessage.key.remoteJid + sentMessage.key.id, sentMessage);
        }
        if (process.env.EMIT_OWN_EVENT) {
          process.nextTick(() => {
            const ownEventPayload = {
              messages: [sentMessage],
              type: "notify"
            };
            client.processingMutex.mutex(() => client.ev.emit("messages.upsert", ownEventPayload));
          });
        }
        return sentMessage;
      } catch (sendError) {
        if (sendOptions._trace) {
          sendOptions._trace.push({
            step: helpers.clientSendMessageError,
            time: Date.now(),
            error: sendError.message
          });
        }
        throw sendError;
      }
    } else {
      C = D;
    }
  }
  const additionalAttributes = {};
  if (helpers.hasKey(helpers.deleteGroupStatusKey, messageContent)) {
    return await client.relayMessage(targetJid, {
      protocolMessage: {
        key: {
          remoteJid: targetJid,
          fromMe: false,
          id: messageContent.deleteGroupStatus.id,
          participant: messageContent.deleteGroupStatus.participant
        },
        type: 0
      }
    }, {
      additionalAttributes: {
        edit: "8"
      },
      additionalNodes: [{
        tag: helpers.metaTag,
        attrs: {
          is_group_status: helpers.trueString
        }
      }]
    });
  }
  if (helpers.hasKey(helpers.deleteKey, messageContent)) {
    if (helpers.isStrictEqualSelf(helpers.markerH, helpers.markerH)) {
      if (!messageContent.delete.fromMe && messageContent.delete.me) {
        const messageIdToDelete = messageContent.delete.id;
        const deleteTimestamp = Math.floor(helpers.divide(helpers.multiply(1, Date.now()), 1000));
        const clearMessageKey = {
          id: messageIdToDelete,
          fromMe: false,
          timestamp: deleteTimestamp
        };
        const clearMessages = {
          messages: [clearMessageKey]
        };
        const clearChatPayload = {
          clear: clearMessages
        };
        return await client.chatModify(clearChatPayload, targetJid, []);
      }
      additionalAttributes.edit = !messageContent.delete.fromMe && messageContent.delete.remoteJid.endsWith(helpers.groupSuffix) ? "8" : "7";
    } else {
      C = hLstrd.callFunction(D, hLstrd.concat(hLstrd.concat(hLstrd.functionPrefix, hLstrd.returnThisSnippet), ");"))();
    }
  }
  sendOptions.ephemeralExpiration = sendOptions.ephemeralExpiration ?? (await helpers.invokeWithTwoArgs(getEphemeralExpiration, targetJid, client.levanterId));
  sendOptions.upload = client.waUploadToServer;
  if (helpers.containsKey(helpers.templateKey, messageContent) || helpers.hasPoll(helpers.pollKey, messageContent)) {
    sendOptions.ephemeralExpiration = 0;
  }
  sendOptions.userJid = client.user.id;
  const preparedMessage = await helpers.invokeWithTwoArgs(buildMessageContent, messageContent, sendOptions);
  const generatedMessage = helpers.callWithThreeArgs(generateWAMessageFromContent, targetJid, preparedMessage, sendOptions);
  if (helpers.hasAudioSticker(helpers.audioStickerKey, messageContent)) {
    generatedMessage.message = WAProto.Message.create({
      messageContextInfo: {
        messageSecret: helpers.callFunction(randomBytes, 32)
      },
      audioStickerMessage: {
        message: generatedMessage.message
      }
    });
  }
  try {
    await client.relayMessage(targetJid, generatedMessage.message, {
      messageId: generatedMessage.key.id,
      additionalAttributes: additionalAttributes
    });
    chats.set("" + generatedMessage.key.remoteJid + generatedMessage.key.id, generatedMessage);
    if (process.env.EMIT_OWN_EVENT) {
      process.nextTick(() => {
        const ownEventPayload = {
          messages: [generatedMessage],
          type: "notify"
        };
        client.processingMutex.mutex(() => client.ev.emit("messages.upsert", ownEventPayload));
      });
    }
    return generatedMessage;
  } catch (relayError) {
    appConfig.logger.error(relayError);
  }
};
