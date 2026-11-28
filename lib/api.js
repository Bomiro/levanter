const crypto = require("crypto");
const net = require("net");
const appConfig = require("../config");
const botConfig = require("./config");
const {
  NodeCache: NodeCache
} = require("@cacheable/node-cache");
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let downloadMediaMessage;
let axiosClient;
const cacheOptions = {
  stdTTL: 600,
  useClones: !1,
  checkperiod: 120,
  maxKeys: 5000
};
const mediaTypes = ["image", "video", "audio", "document"];
const messageTypes = ["text", ...mediaTypes];
const messageTypeMap = {
  conversation: "text",
  extendedTextMessage: "text",
  imageMessage: "image",
  videoMessage: "video",
  audioMessage: "audio",
  documentMessage: "document"
};
const msgCache = new NodeCache(cacheOptions);
const resolveJid = jid => String(jid).includes("@") ? String(jid) : jid + "@s.whatsapp.net";
const jidPattern = /^[\w.+-]+(@[\w.-]+)?$/;
const isPrivateHost = host => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    localhostHost: "localhost",
    localhostSuffix: ".localhost",
    ipCheckOrder: "0|3|4|2|1",
    unspecifiedIpv4: "0.0.0.0",
    isEqual_2: function (left, right) {
      return left === right;
    },
    isEqual_3: function (left, right) {
      return left === right;
    },
    loopbackIpv6: "::1"
  };
  const normalizedHost = decoder.callFn(String, host).toLowerCase().replace(/^\[|\]$/g, "");
  if (!normalizedHost || decoder.isEqual(decoder.localhostHost, normalizedHost) || normalizedHost.endsWith(decoder.localhostSuffix)) {
    return !0;
  }
  if (net.isIP(normalizedHost)) {
    const caseLabels = decoder.ipCheckOrder.split("|");
    let caseIndex = 0;
    while (true) {
      switch (caseLabels[caseIndex++]) {
        case "0":
          if (decoder.isEqual(decoder.unspecifiedIpv4, normalizedHost) || decoder.isEqual_2("::", normalizedHost) || decoder.isEqual_3(decoder.loopbackIpv6, normalizedHost)) {
            return !0;
          }
          continue;
        case "1":
          if (/^(fc|fd|fe80)/.test(normalizedHost)) {
            return !0;
          }
          continue;
        case "2":
          if (/^172\.(1[6-9]|2\d|3[01])\./.test(normalizedHost)) {
            return !0;
          }
          continue;
        case "3":
          if (/^127\./.test(normalizedHost) || /^10\./.test(normalizedHost) || /^192\.168\./.test(normalizedHost)) {
            return !0;
          }
          continue;
        case "4":
          if (/^169\.254\./.test(normalizedHost)) {
            return !0;
          }
          continue;
      }
      break;
    }
  }
  return !1;
};
const isSafeUrl = url => {
  const decoder = {
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstOAAII: "oAAII",
    guardConstKnJlz: "knJlz",
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    guardConstNvzCa: "nvzCa",
    guardConstEQQkG: "EQQkG",
    httpProtocol: "http:",
    isEqual_2: function (left, right) {
      return left === right;
    },
    httpsProtocol: "https:"
  };
  let parsedUrl;
  try {
    if (decoder.isNotEqual(decoder.guardConstOAAII, decoder.guardConstKnJlz)) {
      parsedUrl = new URL(decoder.callFn_2(String, url));
    } else {
      decoder.callFn2(deadBranchFn, deadBranchArg, deadBranchRef.session);
    }
  } catch (parseError) {
    if (decoder.isEqual(decoder.guardConstNvzCa, decoder.guardConstEQQkG)) {
      parseError = new deadBranchRef(decoder.callFn(deadBranchFirstArg, deadBranchSecondArg));
    } else {
      return !1;
    }
  }
  return (decoder.isEqual(decoder.httpProtocol, parsedUrl.protocol) || decoder.isEqual_2(decoder.httpsProtocol, parsedUrl.protocol)) && !decoder.callFn(isPrivateHost, parsedUrl.hostname);
};
const buildContent = ({
  type: type,
  text: text,
  url: url,
  fileName: fileName,
  mimetype: mimetype,
  ptt: ptt
} = {}) => {
  const decoder = {
    isEqual: function (left, right) {
      return left === right;
    },
    textTypeName: "text",
    textRequiredMessage: "text is required for type text",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    invalidUrlMessage: "invalid or unsafe url"
  };
  if (decoder.isEqual(decoder.textTypeName, type)) {
    if (!text) {
      throw new Error(decoder.textRequiredMessage);
    }
    const textMessage = {
      text: text
    };
    const textPayload = {
      message: textMessage,
      options: {}
    };
    return textPayload;
  }
  if (mediaTypes.includes(type)) {
    if (!url) {
      throw new Error("url is required for type " + type);
    }
    if (!decoder.callFn(isSafeUrl, url)) {
      throw new Error(decoder.invalidUrlMessage);
    }
    const mediaOptions = {};
    const mediaContent = {
      url: url
    };
    if (text) {
      mediaOptions.caption = text;
    }
    if (fileName) {
      mediaOptions.fileName = fileName;
    }
    if (mimetype) {
      mediaOptions.mimetype = mimetype;
    }
    if (ptt) {
      mediaOptions.ptt = true;
    }
    return {
      message: {
        [type]: mediaContent,
        ...mediaOptions
      },
      options: mediaOptions
    };
  }
  throw new Error("unsupported type: " + type);
};
const toNumber = value => value == null ? 0 : typeof value == "number" ? value : typeof value.toNumber == "function" ? value.toNumber() : Number(value) || 0;
const buildWebhookPayload = (message, sessionId, baseUrl = "") => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  if (!message || message.fromMe || message.isBot) {
    return null;
  }
  const messageType = messageTypeMap[message.type];
  if (!messageType) {
    return null;
  }
  const messageId = message.key && message.key.id;
  const payload = {
    session: decoder.callFn(String, sessionId),
    id: messageId,
    from: message.key && message.key.remoteJid,
    sender: message.participant,
    pushName: message.pushName,
    isGroup: !!message.isGroup,
    timestamp: decoder.callFn(toNumber, message.messageTimestamp),
    type: messageType,
    text: message.text || "",
    media: undefined,
    quoted: message.quoted ? {
      id: message.quoted.key && message.quoted.key.id,
      sender: message.quoted.participant,
      text: message.quoted.text || ""
    } : null
  };
  if (mediaTypes.includes(messageType)) {
    const mediaMessage = message.message && message.message[message.type];
    payload.media = {
      mimetype: mediaMessage && mediaMessage.mimetype,
      fileName: mediaMessage && mediaMessage.fileName,
      url: baseUrl + "/api/media/" + payload.session + "/" + messageId
    };
  }
  return payload;
};
const authOk = req => {
  const decoder = {
    apiKeyHeaderName: "x-api-key",
    isNotEqualLoose: function (left, right) {
      return left != right;
    },
    stringTypeName: "string",
    isEqual: function (left, right) {
      return left === right;
    }
  };
  const decoderRef = decoder;
  const apiKey = req.headers[decoderRef.apiKeyHeaderName];
  if (!appConfig.API_KEY || decoderRef.isNotEqualLoose(decoderRef.stringTypeName, typeof apiKey)) {
    return !1;
  }
  const providedKeyBuffer = Buffer.from(apiKey);
  const expectedKeyBuffer = Buffer.from(appConfig.API_KEY);
  return decoderRef.isEqual(providedKeyBuffer.length, expectedKeyBuffer.length) && crypto.timingSafeEqual(providedKeyBuffer, expectedKeyBuffer);
};
let publicIp = null;
async function fetchPublicIp() {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    indexModulePath: "./index",
    isEqual: function (left, right) {
      return left === right;
    },
    guardConstXCTAy: "XCTAy",
    guardConstXesIp: "xesIp",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstKhJGP: "khJGP",
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    downloadFailedMessage: "download failed",
    isNotEqual_2: function (left, right) {
      return left !== right;
    },
    guardConstIVhrg: "iVhrg",
    guardConstTvOcb: "TvOcb",
    bodyTooLargeMessage: "body too large",
    guardConstSnVIX: "snVIX",
    devtoolsDetectPattern: "(((.+)+)+)+$",
    callFn_3: function (fn, arg) {
      return fn(arg);
    },
    isEqual_2: function (left, right) {
      return left === right;
    },
    guardConstLfuLj: "LfuLj",
    guardConstSJSMB: "sJSMB",
    callFn_4: function (fn, arg) {
      return fn(arg);
    },
    isEqual_3: function (left, right) {
      return left === right;
    },
    guardConstVsMgt: "vsMgt",
    callFn_5: function (fn, arg) {
      return fn(arg);
    },
    concatValues: function (left, right) {
      return left + right;
    },
    functionConstructorPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    guardConstSUngU: "SUngU",
    isNotEqual_3: function (left, right) {
      return left !== right;
    },
    guardConstQanTq: "qanTq",
    invokeFn: function (fn) {
      return fn();
    },
    consoleLogMethod: "log",
    consoleWarnMethod: "warn",
    consoleInfoMethod: "info",
    consoleErrorMethod: "error",
    consoleExceptionMethod: "exception",
    consoleTableMethod: "table",
    consoleTraceMethod: "trace",
    isLessThan: function (left, right) {
      return left < right;
    },
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    invokeFn_2: function (fn) {
      return fn();
    },
    callFn2_2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    axiosModuleName: "axios",
    callFn_6: function (fn, arg) {
      return fn(arg);
    },
    ipifyApiUrl: "https://api.ipify.org",
    callFn_7: function (fn, arg) {
      return fn(arg);
    }
  };
  const createDevtoolsCheckOnce = function () {
    const wrapperHelpers = {
      callFnAlias: function (arg1, arg2) {
        return decoder.callFn_2(arg1, arg2);
      },
      indexModulePathRef: decoder.indexModulePath,
      callFn3Alias: function (arg1, arg2, arg3, arg4) {
        return decoder.callFn3(arg1, arg2, arg3, arg4);
      },
      downloadFailedMessageRef: decoder.downloadFailedMessage
    };
    if (decoder.isNotEqual_2(decoder.guardConstIVhrg, decoder.guardConstTvOcb)) {
      let hasRun = true;
      return function (target, guardedFn) {
        const callHelpers = {
          callFnAlias: function (arg1, arg2) {
            return decoder.callFn(arg1, arg2);
          },
          indexModulePathRef: decoder.indexModulePath,
          isEqualAlias: function (arg1, arg2) {
            return decoder.isEqual(arg1, arg2);
          },
          guardConstXCTAyRef: decoder.guardConstXCTAy,
          guardConstXesIpRef: decoder.guardConstXesIp
        };
        if (decoder.isNotEqual(decoder.guardConstKhJGP, decoder.guardConstKhJGP)) {
          wrapperHelpers.callFnAlias(devtoolsCheckOnce, wrapperHelpers.indexModulePathRef).logger.debug("api webhook post failed: " + createDevtoolsCheckOnce.message);
        } else {
          const runOnceFn = hasRun ? function () {
            if (guardedFn) {
              if (callHelpers.isEqualAlias(callHelpers.guardConstXCTAyRef, callHelpers.guardConstXesIpRef)) {
                try {
                  callHelpers.callFnAlias(deadBranchRequire, callHelpers.indexModulePathRef).logger.debug("api webhook post failed: " + decoder.message);
                } catch (caughtError) {}
              } else {
                const guardResult = guardedFn.apply(target, arguments);
                guardedFn = null;
                return guardResult;
              }
            }
          } : function () {};
          hasRun = false;
          return runOnceFn;
        }
      };
    } else {
      wrapperHelpers.callFn3Alias(devtoolsCheckOnce, createDevtoolsCheckOnce, 500, {
        error: wrapperHelpers.downloadFailedMessageRef
      });
    }
  }();
  const devtoolsCheckOnce = decoder.callFn2(createDevtoolsCheckOnce, this, function () {
    const checkHelpers = {
      bodyTooLargeMessageRef: decoder.bodyTooLargeMessage,
      callFnAlias: function (arg1, arg2) {
        return decoder.callFn(arg1, arg2);
      }
    };
    if (decoder.isNotEqual_2(decoder.guardConstSnVIX, decoder.guardConstSnVIX)) {
      decoder = !0;
      const oversizeError = new createDevtoolsCheckOnce(checkHelpers.bodyTooLargeMessageRef);
      oversizeError.statusCode = 413;
      if (devtoolsCheckOnce.resume) {
        createConsoleGuardOnce.resume();
      }
      return checkHelpers.callFnAlias(consoleGuardOnce, oversizeError);
    } else {
      return devtoolsCheckOnce.toString().search(decoder.devtoolsDetectPattern).toString().constructor(devtoolsCheckOnce).search(decoder.devtoolsDetectPattern);
    }
  });
  decoder.invokeFn_2(devtoolsCheckOnce);
  const createConsoleGuardOnce = function () {
    const guardHelpers = {
      callFnAlias: function (arg1, arg2) {
        return decoder.callFn_3(arg1, arg2);
      },
      isEqualAlias: function (arg1, arg2) {
        return decoder.isEqual_2(arg1, arg2);
      },
      guardConstLfuLjRef: decoder.guardConstLfuLj,
      guardConstSJSMBRef: decoder.guardConstSJSMB
    };
    let hasRun = true;
    return function (target, guardedFn) {
      if (guardHelpers.isEqualAlias(guardHelpers.guardConstLfuLjRef, guardHelpers.guardConstSJSMBRef)) {
        const sessionEntry = createDevtoolsCheckOnce[devtoolsCheckOnce] || {};
        return {
          id: createConsoleGuardOnce,
          name: sessionEntry.env && sessionEntry.env.SESSION_NAME || consoleGuardOnce,
          connected: guardHelpers.callFnAlias(guardHelpers, sessionEntry),
          number: guardHelpers.callFnAlias(hasRun, sessionEntry)
        };
      } else {
        const runOnceFn = hasRun ? function () {
          if (guardedFn) {
            const guardResult = guardedFn.apply(target, arguments);
            guardedFn = null;
            return guardResult;
          }
        } : function () {};
        hasRun = false;
        return runOnceFn;
      }
    };
  }();
  const consoleGuardOnce = decoder.callFn2_2(createConsoleGuardOnce, this, function () {
    const guardHelpers = {
      callFnAlias: function (arg1, arg2) {
        return decoder.callFn_4(arg1, arg2);
      },
      isEqualAlias: function (arg1, arg2) {
        return decoder.isEqual_3(arg1, arg2);
      },
      guardConstVsMgtRef: decoder.guardConstVsMgt,
      callFnAlias_2: function (arg1, arg2) {
        return decoder.callFn_5(arg1, arg2);
      },
      concatValuesAlias: function (arg1, arg2) {
        return decoder.concatValues(arg1, arg2);
      },
      concatValuesAlias_2: function (arg1, arg2) {
        return decoder.concatValues(arg1, arg2);
      },
      functionConstructorPrefixRef: decoder.functionConstructorPrefix,
      returnThisConstructorRef: decoder.returnThisConstructor,
      isNotEqualAlias: function (arg1, arg2) {
        return decoder.isNotEqual_2(arg1, arg2);
      },
      guardConstSUngURef: decoder.guardConstSUngU
    };
    if (decoder.isNotEqual_3(decoder.guardConstQanTq, decoder.guardConstQanTq)) {
      const deadSessionLookup = decoder.callFn_4(decoder, createDevtoolsCheckOnce);
      const deadSessionsList = devtoolsCheckOnce.sessions;
      if (createConsoleGuardOnce.isArray(deadSessionsList) && deadSessionsList.includes(deadSessionLookup)) {
        return consoleGuardOnce[deadSessionLookup];
      }
    } else {
      const globalObjectGetter = function () {
        const callHelpers = {
          callFnAlias: function (arg1, arg2) {
            return guardHelpers.callFnAlias(arg1, arg2);
          }
        };
        let globalObject;
        try {
          if (guardHelpers.isEqualAlias(guardHelpers.guardConstVsMgtRef, guardHelpers.guardConstVsMgtRef)) {
            globalObject = guardHelpers.callFnAlias_2(Function, guardHelpers.concatValuesAlias(guardHelpers.concatValuesAlias_2(guardHelpers.functionConstructorPrefixRef, guardHelpers.returnThisConstructorRef), ");"))();
          } else {
            callHelpers.callFnAlias(devtoolsCheckOnce, createDevtoolsCheckOnce);
          }
        } catch (globalAccessError) {
          if (guardHelpers.isNotEqualAlias(guardHelpers.guardConstSUngURef, guardHelpers.guardConstSUngURef)) {
            const trimTrailingSlashes = url => trimTrailingSlashes(url).replace(/\/+$/, "");
            const port = deadBranchAppConfig.env.PORT || 3000;
            if (globalObjectGetter.API_PUBLIC_URL) {
              return callHelpers.callFnAlias(trimTrailingSlashes, globalObject.API_PUBLIC_URL);
            } else if (consoleObject.env.RENDER_EXTERNAL_URL) {
              return callHelpers.callFnAlias(trimTrailingSlashes, consoleMethods.env.RENDER_EXTERNAL_URL);
            } else if (callHelpers.HEROKU_APP_NAME) {
              return "https://" + globalObject.HEROKU_APP_NAME + ".herokuapp.com";
            } else if (deadBranchPublicIp) {
              return "http://" + globalAccessError + ":" + port;
            } else {
              return "http://localhost:" + port;
            }
          } else {
            globalObject = window;
          }
        }
        return globalObject;
      };
      const globalObject = decoder.invokeFn(globalObjectGetter);
      const consoleObject = globalObject.console = globalObject.console || {};
      const consoleMethods = [decoder.consoleLogMethod, decoder.consoleWarnMethod, decoder.consoleInfoMethod, decoder.consoleErrorMethod, decoder.consoleExceptionMethod, decoder.consoleTableMethod, decoder.consoleTraceMethod];
      for (let methodIndex = 0; decoder.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
        const boundMethod = createConsoleGuardOnce.constructor.prototype.bind(createConsoleGuardOnce);
        const methodName = consoleMethods[methodIndex];
        const originalMethod = consoleObject[methodName] || boundMethod;
        boundMethod.__proto__ = createConsoleGuardOnce.bind(createConsoleGuardOnce);
        boundMethod.toString = originalMethod.toString.bind(originalMethod);
        consoleObject[methodName] = boundMethod;
      }
    }
  });
  decoder.invokeFn(consoleGuardOnce);
  try {
    axiosClient ||= decoder.callFn_2(require, decoder.axiosModuleName).default || decoder.callFn_6(require, decoder.axiosModuleName);
    const {
      data: ipResponse
    } = await axiosClient.get(decoder.ipifyApiUrl, {
      timeout: 5000
    });
    if (ipResponse) {
      publicIp = decoder.callFn_7(String, ipResponse).trim();
    }
  } catch (ipFetchError) {}
}
const resolvePublicUrl = () => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn_2: function (fn, arg) {
      return fn(arg);
    }
  };
  const trimTrailingSlashes = url => String(url).replace(/\/+$/, "");
  const port = process.env.PORT || 3000;
  if (appConfig.API_PUBLIC_URL) {
    return decoder.callFn(trimTrailingSlashes, appConfig.API_PUBLIC_URL);
  } else if (process.env.RENDER_EXTERNAL_URL) {
    return decoder.callFn_2(trimTrailingSlashes, process.env.RENDER_EXTERNAL_URL);
  } else if (appConfig.HEROKU_APP_NAME) {
    return "https://" + appConfig.HEROKU_APP_NAME + ".herokuapp.com";
  } else if (publicIp) {
    return "http://" + publicIp + ":" + port;
  } else {
    return "http://localhost:" + port;
  }
};
const needsPublicIpFetch = appConfig.API_ENABLED && !appConfig.API_PUBLIC_URL && !process.env.RENDER_EXTERNAL_URL && !appConfig.HEROKU_APP_NAME;
const publicIpPromise = needsPublicIpFetch ? fetchPublicIp() : Promise.resolve();
let cachedPublicUrl = null;
const getPublicUrl = () => cachedPublicUrl ||= resolvePublicUrl();
const sendJson = (res, statusCode, payload) => {
  const decoder = {
    jsonContentType: "application/json"
  };
  const headers = {
    "Content-Type": decoder.jsonContentType
  };
  res.writeHead(statusCode, headers);
  res.end(JSON.stringify(payload));
};
const maxBodyBytes = 1048576;
const readJsonBody = req => new Promise((resolve, reject) => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concatValues: function (left, right) {
      return left + right;
    },
    functionConstructorPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    guardConstLDUmQ: "lDUmQ",
    guardConstIYQgP: "IYQgP",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    bodyTooLargeMessage: "body too large",
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    callFn_3: function (fn, arg) {
      return fn(arg);
    },
    indexModulePath: "./index",
    callFn_4: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstZYBMi: "zYBMi",
    guardConstJbmLP: "jbmLP",
    utf8Encoding: "utf8",
    callFn_5: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual_2: function (left, right) {
      return left !== right;
    },
    guardConstYjeqG: "YjeqG",
    callFn_6: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    incomingMessageEvent: "incoming.message",
    isNotEqual_3: function (left, right) {
      return left !== right;
    },
    guardConstTXrwW: "TXrwW",
    callFn_7: function (fn, arg) {
      return fn(arg);
    },
    dataEventName: "data",
    endEventName: "end",
    consoleErrorMethod: "error"
  };
  const chunks = [];
  let byteCount = 0;
  let isTooLarge = !1;
  req.on(decoder.dataEventName, chunk => {
    const chunkHelpers = {
      callFnAlias: function (arg1, arg2) {
        return decoder.callFn(arg1, arg2);
      },
      concatValuesAlias: function (arg1, arg2) {
        return decoder.concatValues(arg1, arg2);
      },
      concatValuesAlias_2: function (arg1, arg2) {
        return decoder.concatValues(arg1, arg2);
      },
      functionConstructorPrefixRef: decoder.functionConstructorPrefix,
      returnThisConstructorRef: decoder.returnThisConstructor
    };
    if (decoder.isEqual(decoder.guardConstLDUmQ, decoder.guardConstIYQgP)) {
      let deadGlobalFn;
      try {
        deadGlobalFn = deadCodeDecoder.callFnAlias(chunks, deadCodeDecoder.concatValuesAlias(deadCodeDecoder.concatValuesAlias_2(deadCodeDecoder.functionConstructorPrefixRef, deadCodeDecoder.returnThisConstructorRef), ");"))();
      } catch (deadGlobalFnError) {
        deadGlobalFn = isTooLarge;
      }
      return deadGlobalFn;
    } else {
      if (isTooLarge) {
        return;
      }
      const chunkBuffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(decoder.callFn(String, chunk));
      byteCount += chunkBuffer.length;
      if (decoder.isGreaterThan(byteCount, maxBodyBytes)) {
        isTooLarge = !0;
        const oversizeError = new Error(decoder.bodyTooLargeMessage);
        oversizeError.statusCode = 413;
        if (req.resume) {
          req.resume();
        }
        return decoder.callFn_2(reject, oversizeError);
      }
      chunks.push(chunkBuffer);
    }
  });
  req.on(decoder.endEventName, () => {
    if (decoder.isNotEqual(decoder.guardConstZYBMi, decoder.guardConstJbmLP)) {
      if (isTooLarge) {
        return;
      }
      isTooLarge = !0;
      const bodyText = Buffer.concat(chunks).toString(decoder.utf8Encoding);
      try {
        decoder.callFn_5(resolve, bodyText ? JSON.parse(bodyText) : {});
      } catch (parseError) {
        if (decoder.isNotEqual_2(decoder.guardConstYjeqG, decoder.guardConstYjeqG)) {
          const sessionEntry = bodyText && parseError.sock && deadBranchSocket.sock.user;
          const senderJid = sessionEntry && (sessionEntry.jid || sessionEntry.id);
          if (senderJid) {
            if (!sessionEntry) {
              senderJid = decoder.callFn_3(deadBranchRequire, decoder.indexModulePath).jidToNum;
            }
            return decoder.callFn_4(deadBranchGetNumber, senderJid).split(":")[0] || null;
          } else {
            return null;
          }
        } else {
          decoder.callFn_6(reject, parseError);
        }
      }
    } else {
      const boundMethod = deadBranchTarget.constructor.prototype.bind(deadBranchSocket);
      const methodKey = deadBranchMethods[boundMethod];
      const originalMethod = methodKey[methodKey] || boundMethod;
      boundMethod.__proto__ = originalMethod.bind(deadBranchBindTarget);
      boundMethod.toString = originalMethod.toString.bind(originalMethod);
      deadBranchConsole[methodKey] = boundMethod;
    }
  });
  req.on(decoder.consoleErrorMethod, streamError => {
    const errorHelpers = {
      callFn2Alias: function (arg1, arg2, arg3) {
        return decoder.callFn2(arg1, arg2, arg3);
      },
      incomingMessageEventRef: decoder.incomingMessageEvent
    };
    if (decoder.isNotEqual_3(decoder.guardConstTXrwW, decoder.guardConstTXrwW)) {
      const emitHelpers = {
        callFn2Alias: function (arg1, arg2, arg3) {
          return errorHelpers.callFn2Alias(arg1, arg2, arg3);
        }
      };
      reject.on(errorHelpers.incomingMessageEventRef, incomingMessage => {
        emitHelpers.callFn2Alias(chunks, incomingMessage, incomingMessage.session);
      });
    } else if (!isTooLarge) {
      isTooLarge = true;
      decoder.callFn_7(reject, streamError);
    }
  });
});
const getSession = sessionId => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  const normalizedId = decoder.callFn(String, sessionId);
  const sessions = botConfig.sessions;
  if (Array.isArray(sessions) && sessions.includes(normalizedId)) {
    return botConfig[normalizedId];
  }
};
const isSessionConnected = session => !!session && !!session.sock;
async function handleSend(req, res) {
  const decoder = {
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    internalErrorMessage: "internal error",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstHfcAH: "hfcAH",
    guardConstRkrwD: "rkrwD",
    callFn_3: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    callFn3_2: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    bodyTooLargeMaxMessage: "body too large (max 1MB)",
    invalidJsonMessage: "invalid json",
    isNotEqualLoose: function (left, right) {
      return left != right;
    },
    objectTypeName: "object",
    callFn3_3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    bodyMustBeObjectMessage: "body must be a json object",
    isEqual_2: function (left, right) {
      return left === right;
    },
    orValues: function (left, right) {
      return left || right;
    },
    toAndTypeRequiredMessage: "to and type are required",
    callFn_4: function (fn, arg) {
      return fn(arg);
    },
    invalidToMessage: "invalid to",
    botStartingMessage: "bot is starting, try again shortly",
    callFn3_4: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    sessionNotConnectedMessage: "session not connected",
    callFn_5: function (fn, arg) {
      return fn(arg);
    },
    isEqual_3: function (left, right) {
      return left === right;
    },
    guardConstKbGkZ: "kbGkZ",
    callFn3_5: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    callFn_6: function (fn, arg) {
      return fn(arg);
    },
    callFn_7: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual_2: function (left, right) {
      return left !== right;
    },
    guardConstVowhn: "vowhn",
    guardConstPQKVZ: "PQKVZ",
    prepareMessageType: "prepare_message",
    isNotEqual_3: function (left, right) {
      return left !== right;
    },
    guardConstZYQvl: "zYQvl",
    callFn3_6: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    sendFailedMessage: "send failed"
  };
  let requestBody;
  try {
    if (decoder.isNotEqual(decoder.guardConstHfcAH, decoder.guardConstRkrwD)) {
      requestBody = await decoder.callFn_3(readJsonBody, req);
    } else if (!successResponse.headersSent) {
      decoder.callFn3(req, res, 500, {
        error: decoder.internalErrorMessage
      });
    }
  } catch (bodyReadError) {
    if (decoder.isEqual(413, bodyReadError.statusCode)) {
      return decoder.callFn3_2(sendJson, res, 413, {
        error: decoder.bodyTooLargeMaxMessage
      });
    } else {
      return decoder.callFn3_2(sendJson, res, 400, {
        error: decoder.invalidJsonMessage
      });
    }
  }
  if (!requestBody || decoder.isNotEqualLoose(decoder.objectTypeName, typeof requestBody) || Array.isArray(requestBody)) {
    return decoder.callFn3_3(sendJson, res, 400, {
      error: decoder.bodyMustBeObjectMessage
    });
  }
  const {
    to: recipient,
    type: messageType,
    quoted: quotedMessageId
  } = requestBody;
  const sessionId = decoder.isEqual_2(undefined, requestBody.session) || decoder.isEqual_2(null, requestBody.session) ? "0" : requestBody.session;
  if (decoder.orValues(!recipient, !messageType)) {
    return decoder.callFn3(sendJson, res, 400, {
      error: decoder.toAndTypeRequiredMessage
    });
  }
  if (!jidPattern.test(decoder.callFn_4(String, recipient))) {
    return decoder.callFn3_3(sendJson, res, 400, {
      error: decoder.invalidToMessage
    });
  }
  if (!messageTypes.includes(messageType)) {
    return decoder.callFn3_3(sendJson, res, 400, {
      error: "unsupported type: " + messageType
    });
  }
  if (!Array.isArray(botConfig.sessions)) {
    return decoder.callFn3_3(sendJson, res, 503, {
      error: decoder.botStartingMessage
    });
  }
  const session = decoder.callFn(getSession, sessionId);
  const unknownSessionError = {
    error: "unknown session: " + sessionId
  };
  if (!session || !session.queue) {
    return decoder.callFn3_4(sendJson, res, 400, unknownSessionError);
  }
  if (!decoder.callFn_4(isSessionConnected, session)) {
    return decoder.callFn3_3(sendJson, res, 503, {
      error: decoder.sessionNotConnectedMessage
    });
  }
  let preparedMessage;
  try {
    preparedMessage = decoder.callFn_5(buildContent, requestBody);
  } catch (prepareError) {
    if (decoder.isEqual_3(decoder.guardConstKbGkZ, decoder.guardConstKbGkZ)) {
      const errorResponse = {
        error: prepareError.message
      };
      return decoder.callFn3_5(sendJson, res, 400, errorResponse);
    } else {
      deadBranchTarget = deadBranchSource;
    }
  }
  const sendOptions = preparedMessage.options;
  if (quotedMessageId) {
    const cachedMessage = msgCache.get(decoder.callFn_6(String, sessionId) + ":" + quotedMessageId);
    if (cachedMessage && cachedMessage.msg) {
      sendOptions.quoted = cachedMessage.msg;
    }
  }
  const recipientJid = decoder.callFn_7(resolveJid, recipient);
  let sentMessage;
  try {
    if (decoder.isNotEqual_2(decoder.guardConstVowhn, decoder.guardConstPQKVZ)) {
      const queueTask = {
        type: decoder.prepareMessageType,
        chat: recipientJid,
        message: preparedMessage.message,
        options: sendOptions
      };
      sentMessage = await session.queue.push(queueTask);
    } else {
      successResponse = decoder.callFn(req, res);
    }
  } catch (sendError) {
    if (decoder.isNotEqual_3(decoder.guardConstZYQvl, decoder.guardConstZYQvl)) {
      const cachedEntry = {
        key: preparedMessage.key,
        message: sendOptions.message
      };
      quotedMessageId.set(decoder.callFn_2(sessionId, session) + ":" + unknownSessionError, {
        msg: cachedEntry,
        mimetype: recipientJid.includes(sentMessage) ? successResponse && deadBranchMessage.mimetype : undefined
      });
    } else {
      return decoder.callFn3_6(sendJson, res, 500, {
        error: decoder.sendFailedMessage
      });
    }
  }
  const successResponse = {
    status: 200,
    id: sentMessage && sentMessage.key ? sentMessage.key.id : undefined
  };
  return decoder.callFn3(sendJson, res, 200, successResponse);
}
const mediaDownloadTimeoutMs = 30000;
async function handleMedia(req, res, sessionId, messageId) {
  const decoder = {
    jsonContentType: "application/json",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    mediaNotFoundMessage: "media not found or expired",
    invokeFn: function (fn) {
      return fn();
    },
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    bufferEncoding: "buffer",
    octetStreamContentType: "application/octet-stream",
    isEqual: function (left, right) {
      return left === right;
    },
    guardConstBeHDd: "BeHDd",
    downloadFailedMessage: "download failed"
  };
  const cachedEntry = msgCache.get(decoder.callFn(String, sessionId) + ":" + messageId);
  if (!cachedEntry || !cachedEntry.msg || !cachedEntry.mimetype) {
    return decoder.callFn3(sendJson, res, 404, {
      error: decoder.mediaNotFoundMessage
    });
  }
  try {
    downloadMediaMessage ||= (await decoder.invokeFn(loadBaileys)).downloadMediaMessage;
    const mediaBuffer = await Promise.race([decoder.callFn2(downloadMediaMessage, cachedEntry.msg, decoder.bufferEncoding), new Promise((resolve, reject) => setTimeout(() => reject(new Error("media download timeout")), mediaDownloadTimeoutMs))]);
    const responseHeaders = {
      "Content-Type": cachedEntry.mimetype || decoder.octetStreamContentType
    };
    res.writeHead(200, responseHeaders);
    res.end(mediaBuffer);
  } catch (downloadError) {
    if (decoder.isEqual(decoder.guardConstBeHDd, decoder.guardConstBeHDd)) {
      decoder.callFn3(sendJson, res, 500, {
        error: decoder.downloadFailedMessage
      });
    } else {
      const errorHeaders = {
        "Content-Type": decoder.jsonContentType
      };
      decoder.writeHead(cachedEntry, errorHeaders);
      deadBranchRes.end(deadBranchJson.stringify(downloadError));
    }
  }
}
let jidToNumFn;
const getBotNumber = session => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    indexModulePath: "./index"
  };
  const botUser = session && session.sock && session.sock.user;
  const botJid = botUser && (botUser.jid || botUser.id);
  if (botJid) {
    jidToNumFn ||= decoder.callFn(require, decoder.indexModulePath).jidToNum;
    return decoder.callFn(jidToNumFn, botJid).split(":")[0] || null;
  } else {
    return null;
  }
};
function handleSessions(req, res) {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    botStartingMessage: "bot is starting, try again shortly"
  };
  if (!Array.isArray(botConfig.sessions)) {
    return decoder.callFn3(sendJson, res, 503, {
      error: decoder.botStartingMessage
    });
  }
  const sessionList = (botConfig.sessions || []).map(sessionId => {
    const sessionEntry = botConfig[sessionId] || {};
    return {
      id: sessionId,
      name: sessionEntry.env && sessionEntry.env.SESSION_NAME || sessionId,
      connected: decoder.callFn(isSessionConnected, sessionEntry),
      number: decoder.callFn_2(getBotNumber, sessionEntry)
    };
  });
  const sessionsResponse = {
    count: sessionList.length,
    sessions: sessionList
  };
  decoder.callFn3(sendJson, res, 200, sessionsResponse);
}
async function handle(req, res) {
  const decoder = {
    isEqual: function (left, right) {
      return left === right;
    },
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    bodyTooLargeMaxMessage: "body too large (max 1MB)",
    callFn3_2: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    invalidJsonMessage: "invalid json",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    unauthorizedMessage: "Unauthorized",
    isEqual_2: function (left, right) {
      return left === right;
    },
    postMethod: "POST",
    sendRoute: "send",
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    getMethod: "GET",
    isEqual_3: function (left, right) {
      return left === right;
    },
    mediaRoute: "media",
    callFn4: function (fn, arg1, arg2, arg3, arg4) {
      return fn(arg1, arg2, arg3, arg4);
    },
    isEqual_4: function (left, right) {
      return left === right;
    },
    sessionsRoute: "sessions",
    callFn2_2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    notFoundMessage: "Not Found",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstEhCpY: "EhCpY",
    callFn3_3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    internalErrorMessage: "internal error"
  };
  try {
    if (!decoder.callFn(authOk, req)) {
      return decoder.callFn3(sendJson, res, 401, {
        status: 401,
        error: decoder.unauthorizedMessage
      });
    }
    const urlParts = req.url.split("?")[0].split("/").filter(Boolean);
    const route = urlParts[1];
    if (decoder.isEqual_2(decoder.postMethod, req.method) && decoder.isEqual_2(decoder.sendRoute, route)) {
      return await decoder.callFn2(handleSend, req, res);
    } else if (decoder.isEqual(decoder.getMethod, req.method) && decoder.isEqual_3(decoder.mediaRoute, route)) {
      return await decoder.callFn4(handleMedia, req, res, urlParts[2], urlParts[3]);
    } else if (decoder.isEqual(decoder.getMethod, req.method) && decoder.isEqual_4(decoder.sessionsRoute, route)) {
      return decoder.callFn2_2(handleSessions, req, res);
    } else {
      return decoder.callFn3_2(sendJson, res, 404, {
        error: decoder.notFoundMessage
      });
    }
  } catch (routeError) {
    if (decoder.isNotEqual(decoder.guardConstEhCpY, decoder.guardConstEhCpY)) {
      if (decoder.isEqual(413, routeError.statusCode)) {
        return decoder.callFn3(deadSendJson, deadRes, 413, {
          error: decoder.bodyTooLargeMaxMessage
        });
      } else {
        return decoder.callFn3_2(deadSendJsonAlt, deadResAlt, 400, {
          error: decoder.invalidJsonMessage
        });
      }
    } else if (!res.headersSent) {
      decoder.callFn3_3(sendJson, res, 500, {
        error: decoder.internalErrorMessage
      });
    }
  }
}
function onIncoming(message, sessionId) {
  const decoder = {
    utf8Encoding: "utf8",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn_2: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardConstAxZve: "AxZve",
    guardConstMCzmp: "MCzmp",
    guardConstVSBQU: "VSBQU",
    guardConstPUEbv: "PUEbv",
    indexModulePath: "./index",
    callFn3: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    invokeFn: function (fn) {
      return fn();
    },
    axiosModuleName: "axios",
    callFn_3: function (fn, arg) {
      return fn(arg);
    },
    isNotEqual_2: function (left, right) {
      return left !== right;
    },
    guardConstRUpaF: "rUPaF",
    callFn_4: function (fn, arg) {
      return fn(arg);
    }
  };
  try {
    if (!message || message.fromMe || message.isBot) {
      return;
    }
    const messageType = messageTypeMap[message.type];
    if (!messageType) {
      return;
    }
    const messageId = message.key && message.key.id;
    if (messageId && message.message) {
      const mediaMessage = message.message[message.type];
      try {
        if (decoder.isNotEqual_2(decoder.guardConstRUpaF, decoder.guardConstRUpaF)) {
          if (deadBranchValue) {
            return;
          }
          deadMessageText = !0;
          const deadMessageText = deadBranchChunks.concat(deadBranchChunk).toString(decoder.utf8Encoding);
          try {
            decoder.callFn(deadBranchParser, deadMessageText ? deadBranchJson.parse(deadMessageText) : {});
          } catch (deadParseError) {
            decoder.callFn(deadBranchTarget, deadParseError);
          }
        } else {
          const messageToCache = {
            key: message.key,
            message: message.message
          };
          msgCache.set(decoder.callFn_4(String, sessionId) + ":" + messageId, {
            msg: messageToCache,
            mimetype: mediaTypes.includes(messageType) ? mediaMessage && mediaMessage.mimetype : undefined
          });
        }
      } catch (cacheError) {}
    }
    if (!appConfig.API_WEBHOOK_URL) {
      return;
    }
    publicIpPromise.then(() => {
      const webhookHelpers = {
        callFnAlias: function (arg1, arg2) {
          return decoder.callFn_2(arg1, arg2);
        },
        isNotEqualAlias: function (arg1, arg2) {
          return decoder.isNotEqual(arg1, arg2);
        },
        guardConstAxZveRef: decoder.guardConstAxZve,
        guardConstMCzmpRef: decoder.guardConstMCzmp,
        guardConstVSBQURef: decoder.guardConstVSBQU,
        guardConstPUEbvRef: decoder.guardConstPUEbv,
        indexModulePathRef: decoder.indexModulePath
      };
      const webhookPayload = decoder.callFn3(buildWebhookPayload, message, sessionId, decoder.invokeFn(getPublicUrl));
      if (webhookPayload) {
        axiosClient ||= decoder.callFn_2(require, decoder.axiosModuleName).default || decoder.callFn_3(require, decoder.axiosModuleName);
        axiosClient.post(appConfig.API_WEBHOOK_URL, webhookPayload, {
          headers: {
            "x-api-key": appConfig.API_KEY
          },
          timeout: 15000
        }).catch(webhookError => {
          if (webhookHelpers.isNotEqualAlias(webhookHelpers.guardConstAxZveRef, webhookHelpers.guardConstMCzmpRef)) {
            try {
              if (webhookHelpers.isNotEqualAlias(webhookHelpers.guardConstVSBQURef, webhookHelpers.guardConstPUEbvRef)) {
                webhookHelpers.callFnAlias(require, webhookHelpers.indexModulePathRef).logger.debug("api webhook post failed: " + webhookError.message);
              } else {
                webhookHelpers.callFnAlias(messageType, messageId ? deadBranchMediaMessage.parse(deadBranchMessageText) : {});
              }
            } catch (webhookLogError) {}
          } else {
            const deadRunOnceFn = deadBranchMediaMessage ? function () {
              if (deadRunOnceFn) {
                const deadApplyResult = deadRunOnceFn.apply(deadBranchApplyTarget, arguments);
                deadBranchCallback = null;
                return deadApplyResult;
              }
            } : function () {};
            webhookPayload = false;
            return deadRunOnceFn;
          }
        });
      }
    });
  } catch (outerError) {}
}
function subscribe(sock) {
  const decoder = {
    callFn2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    incomingMessageEvent: "incoming.message"
  };
  sock.on(decoder.incomingMessageEvent, incomingMessage => {
    decoder.callFn2(onIncoming, incomingMessage, incomingMessage.session);
  });
}
const apiExports = {
  resolveJid: resolveJid,
  buildContent: buildContent,
  buildWebhookPayload: buildWebhookPayload,
  authOk: authOk,
  resolvePublicUrl: resolvePublicUrl,
  handle: handle,
  onIncoming: onIncoming,
  subscribe: subscribe,
  msgCache: msgCache
};
module.exports = apiExports;
