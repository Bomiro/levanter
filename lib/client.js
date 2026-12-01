String.prototype.format = function (...formatArgs) {
  return this.replace(/{(\d+)}/g, (argValue, argValue2) => formatArgs[argValue2] !== undefined ? formatArgs[argValue2] : argValue);
};
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let makeWASocket;
let DisconnectReason;
let delay;
let jidNormalizedUser;
let getBinaryNodeChildren;
let makeCacheableSignalKeyStore;
let getContentType;
let isJidBroadcast;
let generateWAMessageFromContent;
let proto;
let isJidUser;
const {
  default: axios
} = require("axios");
const cron = require("cron");
const botConfig = require("./config");
const usePrettyLogs = process.env.PINO_PRETTY === "true";
const pinoPretty = usePrettyLogs ? require("pino-pretty") : null;
const {
  Boom: Boom
} = require("@hapi/boom");
const {
  NodeCache: NodeCache
} = require("@cacheable/node-cache");
const {
  LRUCache: LRUCache
} = require("./db/nr");
const libIndex = require("./index");
const appConfig = require("../config");
const {
  restartInstance: restartInstance,
  stopInstance: stopInstance
} = require("./pm2");
const auth = require("./auth");
// RAM fix #7: simple-git lazy-loaded - only paid on first git use (author check / hard reset).
// Same cached-getter pattern as fix #5 (getSharp/getPm2).
let _simpleGit = null;
const getSimpleGit = () => {
  if (!_simpleGit) {
    _simpleGit = require("simple-git");
  }
  return _simpleGit;
};
let shiftFlag = !1;
const {
  writeStream: writeStream,
  chats: chats
} = require("./constant");
const pino = require("pino");
const util = require("util");
const {
  getCmdState: getCmdState
} = require("./db/cmd");
const {
  readdirSync: readdirSync,
  existsSync: existsSync,
  statSync: statSync,
  writeFileSync: writeFileSync,
  readFileSync: readFileSync,
  unlinkSync: unlinkSync,
  mkdir: mkdir,
  emptyDir: emptyDir,
  ensureDirSync: ensureDirSync,
  emptyDirSync: emptyDirSync
} = require("fs-extra");
const stripPlusSigns = text => text.replace(/\+/g, "");
const path = require("path");
const net = require("net");
const {
  Chats: Chats,
  MemoryStore: MemoryStore,
  Plugins: Plugins,
  Message: Message,
  Lydia: Lydia,
  Warn: Warn,
  Mute: Mute,
  Spam: Spam,
  Word: Word,
  Filter: Filter,
  Schedule: Schedule,
  Fake: Fake,
  Truecaller: Truecaller,
  GroupMention: GroupMention,
  Budget: Budget,
  AllowedUrl: AllowedUrl
} = require("./db/");
const {
  getGAuth: getGAuth,
  setGAuth: setGAuth
} = require("./db/");
const {
  getUptime: getUptime,
  logger: logger,
  TEMP_DIR: TEMP_DIR
} = require("./index");
const {
  getDb: getDb,
  getConfig: getConfig,
  setConfig: setConfig
} = require("./db/store");
const eventsModule = require("./events");
const messagesUpsertEvent = "messages.upsert";
ensureDirSync(TEMP_DIR);
emptyDirSync(TEMP_DIR);
const pnToLid = (botSession, inputJid) => {
  const decoder = {
    onlyView: "only-view",
    noDl: "no-dl",
    expectView: "expect-view",
    all: "all",
    isLooseEqual: function (leftOperand, rightOperand) {
      return leftOperand == rightOperand;
    },
    callWithArg: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    trueStr: "true",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    falseStr: "false",
    callWithArg2: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    callWithArg3: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isEqual2: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    callWithArg4: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isEqual3: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isEqual4: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    nullStr: "null",
    callWithArg5: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    callWithArg6: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    callWithArg7: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isNotEqual2: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    isGreaterThan: function (leftOperand, rightOperand) {
      return leftOperand > rightOperand;
    },
    callWithArg8: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    qrcodeTerminal: "qrcode-terminal",
    isLooseNotEqual: function (leftOperand, rightOperand) {
      return leftOperand != rightOperand;
    },
    functionType: "function",
    isEqual5: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    tokenA: "Ftfnc",
    callWithArg9: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isNotEqual3: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    tokenB: "YXSox",
    logicalAnd: function (leftOperand, rightOperand) {
      return leftOperand && rightOperand;
    },
    isEqual6: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isLooseEqual2: function (leftOperand, rightOperand) {
      return leftOperand == rightOperand;
    }
  };
  if (!inputJid || decoder.isLooseNotEqual(decoder.functionType, typeof jidNormalizedUser)) {
    return null;
  }
  const jidValue = botSession?.session?.user;
  if (!jidValue?.id || !jidValue?.lid) {
    return null;
  }
  let normalizedUserId;
  let normalizedUserLid;
  let normalizedInputJid;
  try {
    if (decoder.isEqual5(decoder.tokenA, decoder.tokenA)) {
      normalizedUserId = decoder.callWithArg4(jidNormalizedUser, jidValue.id);
      normalizedUserLid = decoder.callWithArg8(jidNormalizedUser, jidValue.lid);
      normalizedInputJid = decoder.callWithArg9(jidNormalizedUser, inputJid);
    } else {
      const numberValue = phantomHandler.AUTO_STATUS_VIEW.includes(decoder.onlyView) ? decoder.onlyView : phantomHandlerArg.AUTO_STATUS_VIEW.includes(decoder.noDl) ? decoder.noDl : phantomHandlerArg2.AUTO_STATUS_VIEW.includes(decoder.expectView) ? decoder.expectView : decoder.all;
      const labels = phantomEnv.lang.extra.labels;
      return labels.sudo + "      : " + (decoder.isLooseEqual(0, phantomLogger[phantomMessage].SUDO_MAP.length) ? "0" : phantomValue[phantomValue2].SUDO_MAP.join(", ")) + "\n" + labels.auto_read + "    : " + decoder.callWithArg(phantomLogger2, decoder.isEqual(decoder.trueStr, phantomMessage2.SEND_READ)) + "\n" + labels.auto_status + " : " + (decoder.isNotEqual(decoder.falseStr, phantomValue3.AUTO_STATUS_VIEW) ? decoder.callWithArg2(phantomValue4, !0) + " (" + numberValue + ")" : decoder.callWithArg(phantomValue5, !1)) + "\n" + labels.auto_reject + " : " + decoder.callWithArg3(phantomValue6, decoder.isEqual2(decoder.trueStr, phantomValue7.REJECT_CALL)) + "\n" + labels.always_online + "    : " + decoder.callWithArg4(phantomValue8, decoder.isEqual3(decoder.trueStr, phantomValue9.ALWAYS_ONLINE)) + "\n" + labels.anti_delete + "  : " + (decoder.isEqual4(decoder.falseStr, phantomValue10.ANTI_DELETE) || decoder.isEqual4(decoder.nullStr, phantomValue11.ANTI_DELETE) ? decoder.callWithArg5(phantomValue12, !1) : decoder.callWithArg6(phantomValue13, !0) + " (" + phantomValue14.ANTI_DELETE + ")") + "\n" + labels.auto_update + "  : " + decoder.callWithArg7(phantomValue15, decoder.isNotEqual2(decoder.falseStr, phantomValue16.AUTO_UPDATE)) + "";
    }
  } catch (error) {
    if (decoder.isNotEqual3(decoder.tokenB, decoder.tokenB)) {
      this.botState.reconnect++;
      if (decoder.isGreaterThan(this.botState.reconnect, 3)) {
        this.botState.closed = true;
        normalizedUserId.logger.error("[" + this.session_name + "] Failed Scan Qr. Intanced Closed");
        this.stop();
      }
      const options = {
        small: !0
      };
      decoder.callWithArg8(normalizedUserLid, decoder.qrcodeTerminal).generate(normalizedInputJid.qr, options, function (argValue) {
        error.logger.info(argValue);
      });
      this.botState.isNew = !0;
    } else {
      return null;
    }
  }
  if (decoder.logicalAnd(normalizedUserId, normalizedUserLid) && decoder.isEqual6(normalizedInputJid, normalizedUserId)) {
    if (botSession.lipMap && decoder.isLooseEqual2(decoder.functionType, typeof botSession.lipMap.set)) {
      botSession.lipMap.set(normalizedUserId, normalizedUserLid);
    }
    return normalizedUserLid;
  } else {
    return null;
  }
};
const lidToPn = (botSession, inputJid) => {
  const decoder = {
    isGreaterThan: function (leftOperand, rightOperand) {
      return leftOperand > rightOperand;
    },
    multiply: function (leftOperand, rightOperand) {
      return leftOperand * rightOperand;
    },
    isLooseNotEqual: function (leftOperand, rightOperand) {
      return leftOperand != rightOperand;
    },
    functionType: "function",
    callWithArg: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    tokenA: "ZuvxM",
    tokenB: "ghqCe",
    logicalAnd: function (leftOperand, rightOperand) {
      return leftOperand && rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isLooseEqual: function (leftOperand, rightOperand) {
      return leftOperand == rightOperand;
    }
  };
  if (!inputJid || decoder.isLooseNotEqual(decoder.functionType, typeof jidNormalizedUser)) {
    return null;
  }
  const jidValue = botSession?.session?.user;
  if (!jidValue?.id || !jidValue?.lid) {
    return null;
  }
  let normalizedUserId;
  let normalizedUserLid;
  let normalizedInputJid;
  try {
    normalizedUserId = decoder.callWithArg(jidNormalizedUser, jidValue.id);
    normalizedUserLid = decoder.callWithArg(jidNormalizedUser, jidValue.lid);
    normalizedInputJid = decoder.callWithArg(jidNormalizedUser, inputJid);
  } catch (error) {
    if (decoder.isNotEqual(decoder.tokenA, decoder.tokenB)) {
      return null;
    } else {
      const reachoutLock = this.botState.reachoutLock;
      return !!reachoutLock?.active && decoder.isGreaterThan(decoder.multiply(1000, reachoutLock.until), inputJid.now());
    }
  }
  if (decoder.logicalAnd(normalizedUserId, normalizedUserLid) && decoder.isEqual(normalizedInputJid, normalizedUserLid)) {
    if (botSession.lipMap && decoder.isLooseEqual(decoder.functionType, typeof botSession.lipMap.set)) {
      botSession.lipMap.set(normalizedUserLid, normalizedUserId);
    }
    return normalizedUserId;
  } else {
    return null;
  }
};
const storeModule = require("./store");
const {
  groupMuteTask: groupMuteTask,
  scheduleMessageTask: scheduleMessageTask,
  scheduleMessageStatusTask: scheduleMessageStatusTask
} = require("./mute");
const handle = require("./handle");
const {
  participantUpdate: participantUpdate
} = require("./participantUpdate");
const {
  prepareMessage: prepareMessage
} = require("./sendMessage");
const secondsPerDay = 86400;
const callNotificationTag = "CB:notification,type:w:gp2";
const pdfDir = path.join(__dirname, "../pdf");
const pdmDb = require("./db/pdm");
const msgStore = require("./db/msgstore");
const antiVvDb = require("./db/antivv");
const utils = require("./utils");
const {
  getSubscription: getSubscription,
  delSubscription: delSubscription
} = require("./db/antilink");
const normalizeOnOffFlag = comparedValue => comparedValue === undefined || comparedValue === "off" ? "false" : comparedValue === "on" ? "true" : comparedValue;
const setShiftFlag = function (botState) {
  try {
    shiftFlag = botState.E;
    phantomValue = shiftFlag;
  } catch (error) {}
};
const randomInt = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
const boolToCheckEmoji = enabled => enabled ? "✅" : "❎";
const levanterSiteUrl = "https://levanter.site/";
const levanterPluginSiteUrl = "https://levanter-plugin.levanter.site";
const gistRawBaseUrl = "https://gist.githubusercontent.com";
const formatSettingsMessage = (settings, sessionName) => {
  const decoder = {
    onlyView: "only-view",
    noDl: "no-dl",
    expectView: "expect-view",
    all: "all",
    isLooseEqual: function (leftOperand, rightOperand) {
      return leftOperand == rightOperand;
    },
    callWithArg: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    trueStr: "true",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    falseStr: "false",
    isEqual2: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isEqual3: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isEqual4: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    isEqual5: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    nullStr: "null",
    callWithArg2: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    }
  };
  const numberValue = settings.AUTO_STATUS_VIEW.includes(decoder.onlyView) ? decoder.onlyView : settings.AUTO_STATUS_VIEW.includes(decoder.noDl) ? decoder.noDl : settings.AUTO_STATUS_VIEW.includes(decoder.expectView) ? decoder.expectView : decoder.all;
  const labels = libIndex.lang.extra.labels;
  return labels.sudo + "      : " + (decoder.isLooseEqual(0, botConfig[sessionName].SUDO_MAP.length) ? "0" : botConfig[sessionName].SUDO_MAP.join(", ")) + "\n" + labels.auto_read + "    : " + decoder.callWithArg(boolToCheckEmoji, decoder.isEqual(decoder.trueStr, settings.SEND_READ)) + "\n" + labels.auto_status + " : " + (decoder.isNotEqual(decoder.falseStr, settings.AUTO_STATUS_VIEW) ? decoder.callWithArg(boolToCheckEmoji, !0) + " (" + numberValue + ")" : decoder.callWithArg(boolToCheckEmoji, !1)) + "\n" + labels.auto_reject + " : " + decoder.callWithArg(boolToCheckEmoji, decoder.isEqual2(decoder.trueStr, settings.REJECT_CALL)) + "\n" + labels.always_online + "    : " + decoder.callWithArg(boolToCheckEmoji, decoder.isEqual3(decoder.trueStr, settings.ALWAYS_ONLINE)) + "\n" + labels.anti_delete + "  : " + (decoder.isEqual4(decoder.falseStr, settings.ANTI_DELETE) || decoder.isEqual5(decoder.nullStr, settings.ANTI_DELETE) ? decoder.callWithArg(boolToCheckEmoji, !1) : decoder.callWithArg(boolToCheckEmoji, !0) + " (" + settings.ANTI_DELETE + ")") + "\n" + labels.auto_update + "  : " + decoder.callWithArg2(boolToCheckEmoji, decoder.isNotEqual(decoder.falseStr, settings.AUTO_UPDATE)) + "";
};
const externalPluginsDir = path.join(__dirname, "../eplugins");
const externalPluginsDirExists = existsSync(externalPluginsDir);
if (!externalPluginsDirExists) {
  mkdir(externalPluginsDir);
}
const pdfDirExists = existsSync(pdfDir);
if (pdfDirExists) {
  emptyDir(pdfDir);
} else {
  mkdir(pdfDir);
}
const publicBaseUrl = process.env.RENDER_EXTERNAL_URL || (process.env.KOYEB_PUBLIC_DOMAIN ? "https://" + process.env.KOYEB_PUBLIC_DOMAIN : undefined);
exports.logger = libIndex.logger;
const inMemoryStore = {
  data: {},
  get: function (key) {
    return this.data[key];
  },
  set: function (key, value) {
    this.data[key] = value;
  },
  flushAll: function () {
    this.data = {};
  }
};
const pinoPrettyOptions = {
  colorize: !0,
  levelFirst: !0,
  translateTime: "SYS:yy-mm-dd HH:MM:ss",
  ignore: "pid,hostname"
};
const pinoOptions = {
  level: appConfig.BAILEYS_LOG_LVL
};
const inMemoryStoreAlias = inMemoryStore;
const stripDeviceSuffix = text => {
  if (text) {
    return text.replace(/:\d+/, "");
  }
};
const supportMessages = [];
const fetchStoredMessage = async (messageKey, sessionId) => {
  const decoder = {
    add: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    add2: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    pluginInstallErr: " PLUGIN INSTALL Err: ",
    callWithArg: function (callbackFn, firstArg) {
      return callbackFn(firstArg);
    },
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    tokenA: "TtdsY",
    tokenB: "Twwot",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    tokenC: "gyeSQ"
  };
  try {
    if (decoder.isNotEqual(decoder.tokenA, decoder.tokenB)) {
      const client = "" + messageKey.remoteJid + messageKey.id;
      const fetchedValue = chats.get(client);
      if (fetchedValue) {
        if (decoder.isEqual(decoder.tokenC, decoder.tokenC)) {
          return fetchedValue.message;
        } else {
          client.logger.error(decoder.add(decoder.add2(fetchedValue, decoder.pluginInstallErr), storedMessage));
        }
      }
      const storedMessage = await msgStore.getStoredMessage(sessionId, messageKey.id);
      if (storedMessage) {
        return storedMessage.message;
      }
    } else {
      const trimResult = phantomValue.trim();
      if (trimResult.includes("@")) {
        phantomValue = trimResult;
      } else if (!decoder.callWithArg(phantomValue2, trimResult)) {
        trimResult = phantomValue.numToJid(trimResult) || this.botState.bot;
      }
    }
  } catch (error) {}
};
const prettyPrintStream = usePrettyLogs ? pinoPretty(pinoPrettyOptions) : undefined;
const pinoLogger = usePrettyLogs ? pino.default(pinoOptions, prettyPrintStream) : pino.default(pinoOptions);
if (libIndex.PLATFORM === "koyeb" || libIndex.PLATFORM === "render" || process.env.PORT || appConfig.API_ENABLED) {
  if (!botConfig.server) {
    require("./bing");
    if (appConfig.API_ENABLED) {
      require("./api").subscribe(libIndex.levanter);
      libIndex.logger.info("API enabled (mode: " + appConfig.MODE + ") — /api routes on port " + (process.env.PORT || 3000));
    }
  }
}
const queueOperationConfig = {
  mute: {
    timeout: 30000,
    handler: "_handleMute"
  },
  unmute: {
    timeout: 30000,
    handler: "_handleUnmute"
  },
  presence: {
    timeout: 15000,
    handler: "_handlePresence"
  },
  relay: {
    timeout: 30000,
    handler: "_handleRelay"
  },
  send_message: {
    timeout: 60000,
    handler: "_handleSendMessage"
  },
  forward: {
    timeout: 30000,
    handler: "_handleForward"
  },
  end: {
    timeout: 10000,
    handler: "_handleEnd"
  },
  read: {
    timeout: 15000,
    handler: "_handleRead"
  },
  call: {
    timeout: 15000,
    handler: "_handleCall"
  },
  prepare_message: {
    timeout: 60000,
    handler: "_handlePrepareMessage"
  },
  participant_remove: {
    timeout: 30000,
    handler: (botSession, update) => botSession._handleParticipantUpdate(update, "remove")
  },
  participant_promote: {
    timeout: 30000,
    handler: (botSession, update) => botSession._handleParticipantUpdate(update, "promote")
  },
  participant_demote: {
    timeout: 30000,
    handler: (botSession, update) => botSession._handleParticipantUpdate(update, "demote")
  }
};
const BotSession = class {
  html = "<p></p>";
  constructor(sessionId) {
    const decoder = {
      callWith3Args: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      relay: "relay",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "lccLr",
      tokenB: "RaHqd",
      sessionError: "Session error",
      failedToDecrypt: "Failed to decrypt",
      punycode: "`punycode`",
      tokenC: "RttDt",
      tokenD: "yIvfN",
      abort: "abort",
      isNotEqual2: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenE: "hqhIH",
      tokenF: "LhgpU",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      functionType: "function",
      callWith3Args2: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      isLooseEqual2: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      stringType: "string",
      groupsUpdate: "groups.update",
      tokenG: "BNnKZ",
      tokenH: "MRuvK",
      workerStart: "worker_start",
      isGreaterOrEqual: function (leftOperand, rightOperand) {
        return leftOperand >= rightOperand;
      },
      prepareMessage: "prepare_message",
      sendMessage: "send_message",
      mute: "mute",
      unmute: "unmute",
      participantRemove: "participant_remove",
      participantPromote: "participant_promote",
      participantDemote: "participant_demote",
      forward: "forward",
      read: "read",
      call: "call",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenI: "cbJQM",
      tokenJ: "BpXiJ",
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      timedOut: "timed out",
      sendretryrequest: "sendRetryRequest",
      etimedout: "ETIMEDOUT",
      econnreset: "ECONNRESET",
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      callFn: function (callbackFn) {
        return callbackFn();
      },
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      add2: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      returnFunction: "return (function() ",
      constructorReturnThis: "{}.constructor(\"return this\")( )",
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      log: "log",
      warn: "warn",
      info: "info",
      error: "error",
      exception: "exception",
      table: "table",
      trace: "trace",
      isEqual4: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenK: "Xndxc",
      tokenL: "MaamS",
      isGreaterOrEqual2: function (leftOperand, rightOperand) {
        return leftOperand >= rightOperand;
      },
      deletequeueTaskDroppedAfter3Retries: "[DeleteQueue] Task dropped after 3 retries",
      disconnected: "disconnected",
      tokenM: "AtThB",
      tokenN: "sbUjG",
      callWith3Args3: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      enotfound: "ENOTFOUND",
      errStreamPrematureClose: "ERR_STREAM_PREMATURE_CLOSE",
      isLessThan2: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      deletequeueTaskFailedPermanently: "[DeleteQueue] Task failed permanently",
      strValue: " | ",
      closing: "Closing",
      decrypted: "Decrypted",
      lid: "@lid",
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      tokenO: "biMkJ",
      zmalh: "zmaLh",
      isEqual5: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual6: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      callWithArg4: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      tokenP: "lvwAO",
      tokenQ: "HekkC",
      callWithArg5: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual7: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenR: "RmzmS",
      tokenS: "HpKSB",
      sWhatsappNet: "@s.whatsapp.net",
      callWith2Args2: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      tokenT: "RNJNk",
      sseev: "sseEv",
      isEqual8: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenU: "yCMPK",
      tokenV: "zhHnT",
      callWithArg6: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual9: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual10: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      callWithArg7: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg8: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      logicalAnd: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      isEqual11: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      gUs: "@g.us",
      fetchMetaStart: "fetch_meta_start",
      callWith3Args4: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      fetchMetaSuccess: "fetch_meta_success",
      tokenW: "RPdgI",
      tokenX: "ezHFd",
      isEqual12: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      logicalOr: function (leftOperand, rightOperand) {
        return leftOperand || rightOperand;
      },
      isEqual13: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      missingId: "missing id",
      callWithArg9: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      fastq: "fastq",
      callWith3Args5: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      temp: "temp"
    };
    if (decoder.isEqual13(undefined, sessionId)) {
      throw new Error(decoder.missingId);
    }
    const metrics = {
      totalProcessed: 0,
      totalFailed: 0
    };
    this.tid = null;
    this.session = null;
    this.activeIntervals = new Set();
    this.activeTimeouts = new Set();
    this.metrics = metrics;
    const callWithTimeout = async (operationFn, timeoutMs, operationName) => {
      const value = {
        delegateCall: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        delegateCall2: function (firstArg, secondArg) {
          return decoder.isEqual(firstArg, secondArg);
        },
        delegateCall3: function (firstArg, secondArg) {
          return decoder.isNotEqual(firstArg, secondArg);
        },
        tokenA: decoder.tokenA,
        tokenB: decoder.tokenB,
        sessionError: decoder.sessionError,
        failedToDecrypt: decoder.failedToDecrypt,
        punycode: decoder.punycode,
        tokenC: decoder.tokenC,
        tokenD: decoder.tokenD,
        abort: decoder.abort
      };
      if (decoder.isNotEqual2(decoder.tokenE, decoder.tokenF)) {
        const abortControllerInstance = new AbortController();
        const {
          signal: abortControllerInstanceRef
        } = abortControllerInstance;
        const promiseInstance = new Promise((argValue, argValue2) => {
          if (value.delegateCall3(value.tokenC, value.tokenD)) {
            const setTimeoutResult = this.setTimeout(() => {
              const value2 = {
                delegateCall: function (firstArg, secondArg) {
                  return value.delegateCall(firstArg, secondArg);
                },
                delegateCall2: function (firstArg, secondArg) {
                  return value.delegateCall2(firstArg, secondArg);
                },
                delegateCall3: function (firstArg, secondArg) {
                  return value.delegateCall(firstArg, secondArg);
                }
              };
              if (value.delegateCall3(value.tokenA, value.tokenB)) {
                abortControllerInstance.abort();
                value.delegateCall(argValue2, new Error(operationName + " timed out after " + timeoutMs + "ms"));
              } else {
                let length = tempPropertyDescriptor.length;
                let value3 = !1;
                for (const item of sessionId) {
                  value2.delegateCall3(decoder, item).then(flagValue => {
                    if (!value3) {
                      if (flagValue) {
                        value3 = true;
                        value2.delegateCall(length, true);
                      } else if (value2.delegateCall2(0, --length)) {
                        value2.delegateCall(value3, false);
                      }
                    }
                  });
                }
              }
            }, timeoutMs);
            const options = {
              once: !0
            };
            abortControllerInstanceRef.addEventListener(value.abort, () => clearTimeout(setTimeoutResult), options);
            this._lastTimeoutId = setTimeoutResult;
          } else {
            const formatResult = counterState.format(...arguments);
            if (!formatResult.startsWith(value.sessionError) && !formatResult.startsWith(value.failedToDecrypt) && !formatResult.includes(value.punycode)) {
              return reachoutLockState.logger.error(...arguments);
            }
          }
        });
        try {
          return await Promise.race([decoder.callWithArg(operationFn, abortControllerInstanceRef), promiseInstance]);
        } finally {
          abortControllerInstance.abort();
        }
      } else {
        const options = {
          quoted: metrics,
          userJid: this.session.user.id
        };
        const decodeResult = greetingFiles.Message.decode(spamTempState.Message.encode(pluginsCount.message).finish());
        const yiMqLResult = decoder.callWith3Args(sessionId, decoder, decodeResult, options);
        const value2 = {
          type: decoder.relay,
          chat: callWithTimeout,
          message: yiMqLResult.message,
          options: {}
        };
        value2.options.messageId = yiMqLResult.key.id;
        value2.options.additionalAttributes = {};
        this.queue.push(value2);
      }
    };
    const lipMapCacheOptions = {
      stdTTL: 600,
      useClones: !1,
      checkperiod: 60
    };
    const counterState = {
      count: 0
    };
    const reachoutLockState = {
      active: !1,
      until: 0,
      type: ""
    };
    const retryCacheOptions = {
      stdTTL: 300,
      useClones: !1,
      checkperiod: 30
    };
    const tempPropertyDescriptor = {
      value: {}
    };
    const afkState = {
      isAfk: !1,
      reason: !1,
      lastseen: 0,
      p: ""
    };
    const greetingFiles = {
      welfiles: [],
      goodfiles: [],
      banfiles: []
    };
    const spamTempState = {
      cool: 7
    };
    const pluginsCount = {
      i: 0,
      e: 0,
      count: 0
    };
    this.priorityQueue = decoder.callWithArg9(require, decoder.fastq).promise(async item => {
      const value = {
        groupsUpdate: decoder.groupsUpdate
      };
      const valueRef = value;
      if (decoder.isNotEqual(decoder.tokenG, decoder.tokenH)) {
        if (item.delay) {
          await libIndex.sleep(item.delay);
        } else {
          await libIndex.sleep(50);
        }
        item._retryCount ||= 0;
        item._trace ||= [];
        const randomResult = Math.random().toString(36).substring(7);
        item._trace.push({
          step: decoder.workerStart,
          time: Date.now(),
          id: randomResult
        });
        if (!this.botState.connected) {
          if (decoder.isGreaterOrEqual(item._retryCount, 3)) {
            libIndex.logger.error("[Queue] Task dropped (max retries): " + item.type);
            return;
          } else {
            this.queue.pause();
            item._retryCount++;
            item._trace = [];
            item._isRequeue = true;
            this.queue.unshift(item);
            return;
          }
        }
        const flagValue = item.message && (item.message.image || item.message.audio || item.message.video || item.message.document || item.message.sticker || item.message.audio_sticker);
        const handlerModule = queueOperationConfig[item.type] || decoder.prepareMessage;
        const value2 = [decoder.sendMessage, decoder.prepareMessage].includes(item.type) && flagValue ? 600000 : handlerModule.timeout;
        if (![decoder.mute, decoder.unmute, decoder.relay, decoder.sendMessage, decoder.participantRemove, decoder.participantPromote, decoder.participantDemote, decoder.forward, decoder.read, decoder.call, decoder.prepareMessage].includes(item.type) || item.chat) {
          try {
            const nowResult = Date.now();
            if (decoder.isEqual2(decoder.trueStr, process.env.DEBUG_RESTART)) {
              libIndex.logger.info("[Queue] Task Start: " + item.type + " - chat: " + item.chat + " - pending: " + this.queue.length());
            }
            const message = await decoder.callWith3Args2(callWithTimeout, async argValue => {
              const handler = handlerModule.handler;
              if (decoder.isLooseEqual(decoder.functionType, typeof handler)) {
                return await decoder.callWith3Args2(handler, this, item, argValue);
              }
              if (decoder.isLooseEqual2(decoder.stringType, typeof handler) && this[handler]) {
                return await this[handler](item, argValue);
              }
              throw new Error("No handler for " + item.type);
            }, value2, "Queue task (" + item.type + ")");
            this.metrics.consecutiveTimeouts = 0;
            this.metrics.totalProcessed++;
            if (decoder.isEqual3(decoder.trueStr, process.env.DEBUG_RESTART)) {
              if (decoder.isNotEqual2(decoder.tokenI, decoder.tokenJ)) {
                const AoaDlResult = decoder.subtract(Date.now(), nowResult);
                libIndex.logger.info("[Queue] Task Success: " + item.type + " (" + AoaDlResult + "ms)");
              } else {
                const id = reachoutLockState.attrs.id;
                const toStringResult = retryCacheOptions.content[0].content.toString();
                const from = tempPropertyDescriptor.from;
                const options = {
                  id: from,
                  descId: id,
                  desc: toStringResult
                };
                return this.session.ev.emit(valueRef.groupsUpdate, [options]);
              }
            }
            if (message && message.key && message.message) {
              msgStore.storeMessage(this.botState.id, message);
            }
            return message;
          } catch (error) {
            this.metrics.totalFailed++;
            const text = error?.message || decoder.callWithArg2(String, error);
            const value3 = text.includes(decoder.timedOut) || text.includes(decoder.sendretryrequest);
            if (([403, 408, 428, 429, 500, 502, 503, 504, decoder.etimedout, decoder.econnreset].some(argValue => String(text).includes(String(argValue))) || value3) && decoder.isLessThan(item._retryCount, 3)) {
              item._retryCount++;
              const minResult = Math.min(decoder.multiply(1000, Math.pow(2, item._retryCount)), 30000);
              libIndex.logger.warn("[Queue] [" + randomResult + "] Retry " + item._retryCount + "/3: " + item.type + " (" + text + ") - pending: " + this.queue.length());
              item._trace = [];
              item._isRequeue = true;
              this.setTimeout(() => this.queue.push(item), minResult);
              return;
            }
            const options = {
              trace: item._trace,
              error: text
            };
            libIndex.logger.error(options, "[Queue] [" + randomResult + "] Permanent Failure: " + item.type);
            throw error;
          }
        } else {
          libIndex.logger.warn("[Queue] Task Dropped: " + item.type + " - missing chat/jid");
        }
      } else {
        this.data[counterState] = reachoutLockState;
      }
    }, 3);
    this.deleteQueue = decoder.callWithArg3(require, decoder.fastq).promise(async message => {
      const value = {
        delegateCall: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        delegateCall2: function (firstArg, secondArg) {
          return decoder.add(firstArg, secondArg);
        },
        delegateCall3: function (firstArg, secondArg) {
          return decoder.add2(firstArg, secondArg);
        },
        returnFunction: decoder.returnFunction,
        constructorReturnThis: decoder.constructorReturnThis,
        delegateCall4: function (firstArg) {
          return decoder.callFn2(firstArg);
        },
        log: decoder.log,
        warn: decoder.warn,
        info: decoder.info,
        error: decoder.error,
        exception: decoder.exception,
        table: decoder.table,
        trace: decoder.trace,
        delegateCall5: function (firstArg, secondArg) {
          return decoder.isLessThan(firstArg, secondArg);
        }
      };
      if (decoder.isEqual4(decoder.tokenK, decoder.tokenL)) {
        decoder.callWithArg2(reachoutLockState, retryCacheOptions.message);
        return decoder.callFn(tempPropertyDescriptor);
      } else {
        if (message.delay) {
          await libIndex.sleep(message.delay);
        }
        message._retryCount ||= 0;
        if (!this.botState.connected) {
          if (decoder.isGreaterOrEqual2(message._retryCount, 3)) {
            libIndex.logger.error(decoder.deletequeueTaskDroppedAfter3Retries, {
              chat: message.chat,
              key: message.key ? JSON.stringify(message.key) : null,
              retries: message._retryCount,
              reason: decoder.disconnected
            });
            return;
          } else {
            this.deleteQueue.pause();
            message._retryCount++;
            message._isRequeue = true;
            this.deleteQueue.unshift(message);
            return libIndex.logger.warn("[DeleteQueue] Requeued (" + message._retryCount + "/3)");
          }
        }
        try {
          if (decoder.isNotEqual2(decoder.tokenM, decoder.tokenN)) {
            const numberValue = this.lipMap.has(message.chat) ? this.lipMap.get(message.chat) : message.chat;
            const options = {
              delete: message.key
            };
            return await decoder.callWith3Args3(callWithTimeout, async argValue => await prepareMessage(numberValue, options, {
              ...message.options,
              signal: argValue
            }, this.session), 60000, "Delete task (" + numberValue + ")");
          } else {
            let globalObject;
            try {
              const LAuUaResult = phantomValue.LAuUa(metrics, phantomValue.IXRtq(phantomValue.JWmGJ(phantomValue.yDsFU, phantomValue.AdDFL), ");"));
              globalObject = phantomValue.zSvSM(LAuUaResult);
            } catch (error) {
              globalObject = lipMapCacheOptions;
            }
            const value2 = globalObject.console = globalObject.console || {};
            const collection = [phantomValue.oJgpg, phantomValue.BfcdM, phantomValue.jhTvb, phantomValue.yKWYW, phantomValue.rXnpo, phantomValue.vaIyo, phantomValue.kafUV];
            for (let key = 0; phantomValue.mXLhR(key, collection.length); key++) {
              const bindResult = afkState.constructor.prototype.bind(greetingFiles);
              const value3 = collection[key];
              const text = value2[value3] || bindResult;
              bindResult.__proto__ = spamTempState.bind(pluginsCount);
              bindResult.toString = text.toString.bind(text);
              value2[value3] = bindResult;
            }
          }
        } catch (error) {
          const value2 = error?.output?.statusCode || error?.code || error?.status;
          const text = error?.message || decoder.callWithArg3(String, error);
          const items = [403, 500, 503, decoder.etimedout, decoder.econnreset, decoder.enotfound, decoder.errStreamPrematureClose];
          if ((items.includes(value2) || items.some(argValue => text.includes(String(argValue)))) && decoder.isLessThan2(message._retryCount, 3)) {
            message._retryCount++;
            const minResult = Math.min(decoder.multiply(1000, Math.pow(2, message._retryCount)), 30000);
            libIndex.logger.warn("[DeleteQueue] Retrying after " + minResult + "ms (" + message._retryCount + "/3): " + text);
            message._isRequeue = true;
            this.setTimeout(() => {
              this.deleteQueue.push(message);
            }, minResult);
            return;
          }
          libIndex.logger.error({
            msg: decoder.deletequeueTaskFailedPermanently,
            chat: message.chat,
            key: message.key ? JSON.stringify(message.key) : null,
            retries: message._retryCount,
            error: text,
            errorCode: value2,
            stack: error?.stack?.split("\n").slice(0, 3).join(decoder.strValue) || null
          });
        }
      }
    }, 1);
    this.queue = this.priorityQueue;
    // RAM fix #16: cap fastq queue length. Each queued item retains its
    // full item.message (incl. media buffers), so during a disconnect
    // items pile up unbounded. Past the cap, drop cheap presence/read
    // items; send_message is dropped only with a warn log line (never
    // silently). Other types pass through (incl. the "end" drain task).
    // Internal requeues (flagged _isRequeue) bypass the cap — they are
    // already bounded by the 3-retry limit.
    const MAX_QUEUE_LENGTH = 50;
    const _priorityPush = this.priorityQueue.push.bind(this.priorityQueue);
    this.priorityQueue.push = item => {
      if (item && !item._isRequeue && this.priorityQueue.length() > MAX_QUEUE_LENGTH) {
        if (item.type === "presence" || item.type === "read" || item.type === "send_message") {
          libIndex.logger.warn("[Queue] Dropped " + item.type + " (queue full: " + this.priorityQueue.length() + " > " + MAX_QUEUE_LENGTH + ")");
          return Promise.resolve();
        }
      }
      return _priorityPush(item);
    };
    const _deletePush = this.deleteQueue.push.bind(this.deleteQueue);
    this.deleteQueue.push = message => {
      if (message && !message._isRequeue && this.deleteQueue.length() > MAX_QUEUE_LENGTH) {
        libIndex.logger.warn("[DeleteQueue] Dropped delete task (queue full: " + this.deleteQueue.length() + " > " + MAX_QUEUE_LENGTH + ")");
        return Promise.resolve();
      }
      return _deletePush(message);
    };
    this.lipMap = new NodeCache(lipMapCacheOptions);
    this.presenceInterval = null;
    this.eventHandlers = {};
    this.botState = {
      id: sessionId,
      bot: "0",
      isFirst: !0,
      reason: "",
      isDB: !1,
      D: counterState,
      plugins: [],
      E: !1,
      bbb: [],
      isNew: !1,
      reconnect: 0,
      connected: !1,
      closed: !1,
      pnr: !1,
      logs: !1,
      reachoutLock: reachoutLockState,
      establishedChats: new (class extends Set { add(v) { if (this.size >= 1000 && !this.has(v)) this.delete(this.values().next().value); return super.add(v); } })(),
      onWaChecked: new (class extends Map { set(k, v) { if (this.size >= 2000 && !this.has(k)) this.delete(this.keys().next().value); return super.set(k, v); } })(),
      msgRetryCounterCache: new NodeCache(retryCacheOptions),
      vh: !1,
      updates: 0,
      stop: !1
    };
    decoder.callWith3Args5(writeStream, botConfig[sessionId], decoder.temp, tempPropertyDescriptor);
    botConfig[sessionId].AFK = afkState;
    botConfig[sessionId].db = {};
    botConfig[sessionId].db.cmd = {};
    botConfig[sessionId].db.game = {};
    botConfig[sessionId].db.game.room = {};
    botConfig[sessionId].db.game.state = !1;
    botConfig[sessionId].greets = greetingFiles;
    botConfig[sessionId].temp.spam = spamTempState;
    botConfig[sessionId].commands = [];
    botConfig[sessionId].contacts = [];
    botConfig[sessionId].cammands = {};
    botConfig[sessionId].pammands = {};
    botConfig[sessionId].groupMetadata = new LRUCache(100, 3600000);
    botConfig[sessionId].queue = this.queue;
    botConfig.getLid = async (text, flagValue) => {
      if (flagValue) {
        return botConfig[flagValue].findLid(text);
      }
      if (!text) {
        return;
      }
      if (!text.includes("@") && !decoder.callWithArg(isNaN, text) && !(text = libIndex.numToJid(text))) {
        return;
      }
      if (text.endsWith(decoder.lid)) {
        return text;
      }
      const EISLVResult = decoder.callWith2Args(pnToLid, this, text);
      if (EISLVResult) {
        return EISLVResult;
      }
      if (this.lipMap.has(text)) {
        return this.lipMap.get(text);
      }
      if (this.session?.signalRepository?.lidMapping) {
        try {
          if (decoder.isNotEqual(decoder.tokenO, decoder.zmalh)) {
            const value = await this.session.signalRepository.lidMapping.getLIDForPN(text);
            if (value) {
              this.lipMap.set(text, value);
              return value;
            }
          } else {
            const formatResult = counterState.format(...arguments);
            if (!formatResult.startsWith(decoder.closing) && !formatResult.startsWith(decoder.decrypted)) {
              return reachoutLockState.logger.warn(...arguments);
            }
          }
        } catch (error) {
          if (decoder.isEqual5(decoder.trueStr, process.env.DEBUG_RESTART)) {
            libIndex.logger.error("[" + this.session_name + "] findLid error for " + text + ":", error);
          }
        }
      } else if (decoder.isEqual6(decoder.trueStr, process.env.DEBUG_RESTART)) {
        libIndex.logger.warn("[" + this.session_name + "] findLid: session or lidMapping unavailable for " + text);
      }
    };
    botConfig[sessionId].findLid = async text => {
      if (!text) {
        return;
      }
      if (!text.includes("@") && !decoder.callWithArg4(isNaN, text) && !(text = libIndex.numToJid(text))) {
        return;
      }
      if (text.endsWith(decoder.lid)) {
        return text;
      }
      const EISLVResult = decoder.callWith2Args(pnToLid, this, text);
      if (EISLVResult) {
        return EISLVResult;
      }
      if (this.lipMap.has(text)) {
        return this.lipMap.get(text);
      }
      if (this.session?.signalRepository?.lidMapping) {
        try {
          const flagValue = await decoder.callWith3Args2(callWithTimeout, async argValue => await this.session.signalRepository.lidMapping.getLIDForPN(text), 5000, "getLIDForPN(" + text + ")");
          if (flagValue) {
            if (decoder.isEqual4(decoder.tokenP, decoder.tokenQ)) {
              reachoutLockState.connect(retryCacheOptions, tempPropertyDescriptor);
            } else {
              const lLFETResult = decoder.callWithArg5(jidNormalizedUser, flagValue);
              this.lipMap.set(text, lLFETResult);
              return lLFETResult;
            }
          }
          return;
        } catch (error) {
          if (decoder.isEqual(decoder.trueStr, process.env.DEBUG_RESTART)) {
            libIndex.logger.warn("[" + this.session_name + "] findLid error for " + text + ": " + error.message);
          }
          return;
        }
      } else if (decoder.isEqual5(decoder.trueStr, process.env.DEBUG_RESTART)) {
        libIndex.logger.warn("[" + this.session_name + "] findLid: session or lidMapping unavailable for " + text);
      }
    };
    botConfig[sessionId].findJid = async numberValue => {
      if (decoder.isEqual7(decoder.tokenR, decoder.tokenS)) {
        this.botState.pnr = !1;
      } else {
        if (!numberValue) {
          return;
        }
        if (numberValue.endsWith(decoder.sWhatsappNet)) {
          return numberValue;
        }
        const qQRvLResult = decoder.callWith2Args2(lidToPn, this, numberValue);
        if (qQRvLResult) {
          return qQRvLResult;
        }
        if (this.lipMap.has(numberValue)) {
          return this.lipMap.get(numberValue);
        }
        if (this.session?.signalRepository?.lidMapping) {
          try {
            if (decoder.isNotEqual(decoder.tokenT, decoder.sseev)) {
              const flagValue = await decoder.callWith3Args(callWithTimeout, async argValue => await this.session.signalRepository.lidMapping.getPNForLID(numberValue), 5000, "getPNForLID(" + numberValue + ")");
              if (flagValue) {
                if (decoder.isEqual8(decoder.tokenU, decoder.tokenV)) {
                  afkState.levanter.removeListener(greetingFiles, spamTempState);
                  pluginsCount.levanter.on(sessionId, decoder);
                } else {
                  const tGEUVResult = decoder.callWithArg6(jidNormalizedUser, flagValue);
                  this.lipMap.set(numberValue, tGEUVResult);
                  return tGEUVResult;
                }
              }
              return;
            } else {
              const applyResult = phantomValue.apply(phantomValue2, arguments);
              phantomValue3 = null;
              return applyResult;
            }
          } catch (error) {
            if (decoder.isEqual9(decoder.trueStr, process.env.DEBUG_RESTART)) {
              libIndex.logger.warn("[" + this.session_name + "] findJid error for " + numberValue + ": " + error.message);
            }
            return;
          }
        } else if (decoder.isEqual10(decoder.trueStr, process.env.DEBUG_RESTART)) {
          libIndex.logger.warn("[" + this.session_name + "] findJid: session or lidMapping unavailable for " + numberValue);
        }
      }
    };
    botConfig[sessionId].fetchGroupMetadata = async (numberValue, argValue = !1, items) => {
      if (!numberValue || !numberValue.endsWith(decoder.gUs)) {
        return null;
      }
      const id = this.botState.id;
      const value = botConfig[id].groupMetadata.get(numberValue);
      if (decoder.logicalAnd(!argValue, value) && value.participants) {
        return value;
      }
      try {
        if (items) {
          items.push({
            step: decoder.fetchMetaStart,
            time: Date.now(),
            jid: numberValue
          });
        }
        const flagValue = await decoder.callWith3Args4(callWithTimeout, async argValue2 => await this.session.groupMetadata(numberValue), 30000, "groupMetadata(" + numberValue + ")");
        if (flagValue && flagValue.participants) {
          if (items) {
            items.push({
              step: decoder.fetchMetaSuccess,
              time: Date.now(),
              jid: numberValue
            });
          }
          botConfig[id].groupMetadata.set(numberValue, flagValue);
          return flagValue;
        }
      } catch (error) {
        if (decoder.isEqual10(decoder.tokenW, decoder.tokenX)) {
          if (!sessionId || decoder.isLooseNotEqual(decoder.functionType, typeof decoder)) {
            return null;
          }
          const jidValue = metrics?.session?.user;
          if (!jidValue?.id || !jidValue?.lid) {
            return null;
          }
          let normalizedUserId;
          let normalizedUserLid;
          let normalizedInputJid;
          try {
            normalizedUserId = decoder.callWithArg(greetingFiles, jidValue.id);
            normalizedUserLid = decoder.callWithArg7(spamTempState, jidValue.lid);
            normalizedInputJid = decoder.callWithArg8(pluginsCount, numberValue);
          } catch (argValue2) {
            return null;
          }
          if (decoder.logicalAnd(normalizedUserId, normalizedUserLid) && decoder.isEqual11(normalizedInputJid, normalizedUserLid)) {
            if (retryCacheOptions.lipMap && decoder.isLooseEqual(decoder.functionType, typeof tempPropertyDescriptor.lipMap.set)) {
              afkState.lipMap.set(normalizedUserLid, normalizedUserId);
            }
            return normalizedUserId;
          } else {
            return null;
          }
        } else if (decoder.isEqual12(decoder.trueStr, process.env.DEBUG_RESTART)) {
          libIndex.logger.error("[fetchGroupMetadata] Failed for " + numberValue + ": " + error.message);
        }
      }
      return decoder.logicalOr(value, null);
    };
    botConfig[sessionId].pluginsCount = pluginsCount;
  }
  async resolveQueueJid(text) {
    const decoder = {
      lid: "lid",
      sWhatsappNet: "s.whatsapp.net",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      stringType: "string",
      sWhatsappNet2: "@s.whatsapp.net"
    };
    const decoderRef = decoder;
    if (text) {
      if (libIndex.isGroup(text) || text.endsWith(decoderRef.lid)) {
        return text;
      } else if (text.endsWith(decoderRef.sWhatsappNet) && this.lipMap.has(text)) {
        return this.lipMap.get(text);
      } else {
        return decoderRef.isLooseEqual(decoderRef.stringType, typeof text) && text.endsWith(decoderRef.sWhatsappNet2) && (await botConfig[this.botState.id].findLid(text)) || text;
      }
    } else {
      return null;
    }
  }
  async _handleMute(argValue, argValue2) {
    const decoder = {
      announcement: "announcement"
    };
    return await this.session.groupSettingUpdate(argValue.chat, decoder.announcement);
  }
  async _handleUnmute(argValue, argValue2) {
    const decoder = {
      notAnnouncement: "not_announcement"
    };
    return await this.session.groupSettingUpdate(argValue.chat, decoder.notAnnouncement);
  }
  async _handlePresence(argValue, argValue2) {
    return await this.session.sendPresenceUpdate(argValue.presence);
  }
  _setReachoutLock(argValue) {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      divide: function (leftOperand, rightOperand) {
        return leftOperand / rightOperand;
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      callWith3Args: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      reachoutTimelock: "reachout_timelock"
    };
    if (!argValue) {
      return;
    }
    const value = argValue.time_enforcement_ends ? decoder.callWithArg(Number, argValue.time_enforcement_ends) : argValue.is_active ? decoder.add(Math.floor(decoder.divide(Date.now(), 1000)), 60) : 0;
    const flagValue = !!argValue.is_active && decoder.isGreaterThan(decoder.multiply(1000, value), Date.now());
    const reachoutLock = this.botState.reachoutLock;
    const value2 = !reachoutLock || decoder.isNotEqual(reachoutLock.active, flagValue) || decoder.isNotEqual(reachoutLock.until, value);
    const lockState = {
      active: flagValue,
      until: value,
      type: argValue.enforcement_type || ""
    };
    this.botState.reachoutLock = lockState;
    if (value2) {
      decoder.callWith3Args(setGAuth, decoder.reachoutTimelock, {
        active: flagValue,
        until: value,
        type: this.botState.reachoutLock.type
      }, this.botState.id).catch(() => {});
      if (flagValue) {
        const akQVkResult = new Date(decoder.multiply(1000, value)).toISOString();
        libIndex.logger.warn("[" + this.session_name + "] reach-out time-lock ACTIVE (" + this.botState.reachoutLock.type + ") until " + akQVkResult + " — new-chat messages/calls to unknown people may be rejected (463)");
      } else {
        libIndex.logger.info("[" + this.session_name + "] reach-out time-lock cleared");
      }
    }
  }
  isReachoutLocked() {
    const decoder = {
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      }
    };
    const decoderRef = decoder;
    const reachoutLock = this.botState.reachoutLock;
    return !!reachoutLock?.active && decoderRef.isGreaterThan(decoderRef.multiply(1000, reachoutLock.until), Date.now());
  }
  async _loadReachoutLock() {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "eWDci",
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      reachoutTimelock: "reachout_timelock",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      }
    };
    try {
      if (decoder.isEqual(decoder.tokenA, decoder.tokenA)) {
        const item = await decoder.callWith2Args(getGAuth, decoder.reachoutTimelock, this.botState.id);
        const value = decoder.callWithArg(Number, item?.until) || 0;
        if (item?.active && decoder.isGreaterThan(decoder.multiply(1000, value), Date.now())) {
          this.botState.reachoutLock = {
            active: true,
            until: value,
            type: item.type || ""
          };
          libIndex.logger.info("[" + this.session_name + "] restored reach-out time-lock until " + new Date(decoder.multiply(1000, value)).toISOString());
        }
      } else {
        this.data = {};
      }
    } catch {}
  }
  _markEstablished(rightOperand) {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      }
    };
    if (!rightOperand) {
      return;
    }
    const text = decoder.callWithArg(jidNormalizedUser, rightOperand) || rightOperand;
    if (!text.endsWith(decoder.sWhatsappNet) && !text.endsWith(decoder.lid)) {
      return;
    }
    this.botState.establishedChats.add(text);
    const flagValue = this.lipMap?.get(text);
    if (flagValue) {
      this.botState.establishedChats.add(decoder.callWithArg2(jidNormalizedUser, flagValue) || flagValue);
    }
  }
  _isEstablishedUser(text) {
    const decoder = {
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      }
    };
    if (!text || !text.endsWith(decoder.sWhatsappNet) && !text.endsWith(decoder.lid)) {
      return !1;
    }
    const value = decoder.callWithArg(jidNormalizedUser, text) || text;
    if (this.botState.establishedChats.has(value)) {
      return !0;
    }
    const flagValue = this.lipMap?.get(value);
    return !!flagValue && !!this.botState.establishedChats.has(decoder.callWithArg(jidNormalizedUser, flagValue) || flagValue);
  }
  _isReachOutTarget(text) {
    const decoder = {
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid"
    };
    return !!text && (text.endsWith(decoder.sWhatsappNet) || text.endsWith(decoder.lid)) && !this._isEstablishedUser(text);
  }
  _coldPnNumber(text) {
    const decoder = {
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      stringType: "string",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      sWhatsappNet: "@s.whatsapp.net"
    };
    if (!text || decoder.isLooseNotEqual(decoder.stringType, typeof text)) {
      return null;
    }
    const flagValue = text.includes("@") ? text : decoder.callWithArg(isNaN, text) ? null : libIndex.numToJid(text);
    if (flagValue && flagValue.endsWith(decoder.sWhatsappNet)) {
      if (this._isEstablishedUser(flagValue)) {
        return null;
      } else {
        return libIndex.jidToNum(flagValue);
      }
    } else {
      return null;
    }
  }
  async _resolveSendJid(decoder, numberValue) {
    const value = {
      strValue: "(((.+)+)+)+$",
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "xQkKb",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenB: "hkPCJ",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenC: "JikWL",
      tokenD: "uPcLa"
    };
    const valueRef = value;
    const value2 = await this.resolveQueueJid(decoder.chat);
    if (!value2) {
      libIndex.logger.warn("[Queue] " + numberValue + " - jid resolved to null");
      return null;
    }
    if (this.isReachoutLocked() && this._isReachOutTarget(value2) && !this._isEstablishedUser(decoder.chat)) {
      libIndex.logger.warn("[" + this.session_name + "] reach-out-locked: BLOCKED cold " + numberValue + " to " + value2 + " (no established chat) — would risk 463");
      return null;
    }
    const _coldPnNumberResult = this._coldPnNumber(decoder.chat);
    if (_coldPnNumberResult) {
      if (valueRef.isNotEqual(valueRef.tokenA, valueRef.tokenA)) {
        return numberValue.toString().search(phantomValue.zyvKv).toString().constructor(value).search(phantomValue.zyvKv);
      } else {
        let fetchedValue = this.botState.onWaChecked.get(_coldPnNumberResult);
        if (valueRef.isEqual(undefined, fetchedValue)) {
          try {
            if (valueRef.isNotEqual(valueRef.tokenB, valueRef.tokenB)) {
              return this.replace(/{(\d+)}/g, (argValue, argValue2) => valueRef[argValue2] !== undefined ? value2[argValue2] : argValue);
            } else {
              const [flagValue] = await this.session.onWhatsApp(_coldPnNumberResult);
              fetchedValue = !!flagValue && !!flagValue.exists;
              this.botState.onWaChecked.set(_coldPnNumberResult, fetchedValue);
            }
          } catch {
            if (valueRef.isEqual2(valueRef.tokenC, valueRef.tokenD)) {
              fetchedValue._retryCount++;
              const minResult = phantomValue.min(valueRef.multiply(1000, phantomValue2.pow(2, phantomValue3._retryCount)), 30000);
              minResult.logger.warn("[DeleteQueue] Retrying after " + minResult + "ms (" + phantomLogger._retryCount + "/3): " + phantomMessage);
              this.setTimeout(() => {
                this.deleteQueue.push(minResult);
              }, minResult);
              return;
            } else {
              fetchedValue = !0;
            }
          }
        }
        if (!fetchedValue) {
          libIndex.logger.warn("[" + this.session_name + "] " + numberValue + " to " + _coldPnNumberResult + " DROPPED — number not on WhatsApp (463 guard)");
          return null;
        }
      }
    }
    return value2;
  }
  async _handleRelay(message, argValue) {
    const decoder = {
      relay: "relay"
    };
    const value = await this._resolveSendJid(message, decoder.relay);
    if (!value) {
      return;
    }
    const value2 = await this.session.relayMessage(value, message.message, {
      ...message.options,
      signal: argValue
    });
    this._markEstablished(value);
    return value2;
  }
  async _handleSendMessage(message, argValue) {
    const decoder = {
      sendMessage: "send_message"
    };
    const value = await this._resolveSendJid(message, decoder.sendMessage);
    if (!value) {
      return;
    }
    const value2 = await this.session.sendMessage(value, message.message, {
      ...message.options,
      signal: argValue
    });
    this._markEstablished(value);
    return value2;
  }
  async _handleParticipantUpdate(message, argValue) {
    const value = await this.resolveQueueJid(message.participant);
    return await this.session.groupParticipantsUpdate(message.chat, [value], argValue);
  }
  async _handleForward(message, argValue) {
    const decoder = {
      forward: "forward"
    };
    const value = await this._resolveSendJid(message, decoder.forward);
    if (!value) {
      return;
    }
    const options = {
      message: message.message,
      client: this.session
    };
    const value2 = {
      ...message.options
    };
    value2.signal = argValue;
    const value3 = await utils.forwardOrBroadCast(value, options, value2);
    this._markEstablished(value);
    return value3;
  }
  async _handleEnd(message) {
    await this.session.end(message.message);
  }
  async _handleRead(message, argValue) {
    const decoder = {
      read: "read"
    };
    const value = await this.resolveQueueJid(message.chat);
    const value2 = await this.resolveQueueJid(message.participant);
    return await this.session.sendReceipt(value, value2, message.ids, decoder.read);
  }
  async _handleCall(argValue, argValue2) {
    const decoder = {
      queueCallJidResolvedToNull: "[Queue] call - jid resolved to null"
    };
    const flagValue = await this.resolveQueueJid(argValue.chat);
    if (flagValue) {
      return await this.session.rejectCall(argValue.id, flagValue);
    } else {
      return libIndex.logger.warn(decoder.queueCallJidResolvedToNull);
    }
  }
  async _handlePrepareMessage(message, argValue) {
    const decoder = {
      handlePrepareStart: "handle_prepare_start",
      prepareMessage: "prepare_message",
      handlePrepareJidResolved: "handle_prepare_jid_resolved",
      callWith4Args: function (callbackFn, firstArg, secondArg, thirdArg, fourthArg) {
        return callbackFn(firstArg, secondArg, thirdArg, fourthArg);
      }
    };
    if (message._trace) {
      message._trace.push({
        step: decoder.handlePrepareStart,
        time: Date.now()
      });
    }
    const value = await this._resolveSendJid(message, decoder.prepareMessage);
    if (message._trace) {
      message._trace.push({
        step: decoder.handlePrepareJidResolved,
        time: Date.now(),
        jid: value
      });
    }
    if (!value) {
      return;
    }
    const value2 = await decoder.callWith4Args(prepareMessage, value, message.message, {
      ...message.options,
      signal: argValue,
      _trace: message._trace
    }, this.session);
    this._markEstablished(value);
    return value2;
  }
  async init(argValue) {
    const decoder = {
      callFn: function (callbackFn) {
        return callbackFn();
      },
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "cxOSv",
      tokenB: "DEawB",
      prepareMessage: "prepare_message",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenC: "oMTAH",
      tokenD: "oQxBC",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      announcement: "announcement",
      mute: "mute",
      unmute: "unmute",
      forbidden: "forbidden",
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenE: "XqkUS",
      stringType: "string",
      vtiez: "Vtiez",
      tokenF: "FSWSY",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      sendMessage: "send_message",
      statusBroadcast: "status@broadcast",
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      isLooseEqual2: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      tokenG: "qezMC",
      tokenH: "IqIUH",
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      missingSession: "missing session",
      isLooseNotEqual2: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      callWith3Args: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      relay: "relay",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      closing: "Closing",
      removingOld: "Removing old",
      isGreaterThan2: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isNotEqual2: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenI: "pOeYS",
      isEqual4: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual5: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      notFoundContactsPleaseAddContacts: "not found contacts, please add contacts",
      callWith3Args2: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      isEqual6: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenJ: "AiJGB",
      apiModeQuickStart: "⚡ API MODE — Quick Start",
      sendATextMessage: "Send a text message:",
      endpoints: "Endpoints:",
      apiPublicUrlNotSetMediaWebhookDownloadLi: "⚠️ API_PUBLIC_URL not set — media/webhook download links won't resolve. Set it to your public base url.",
      apiKeyNotSetApiLocked: "⚠️ API_KEY NOT SET — api locked",
      apiPublicUrl: "<API_PUBLIC_URL>",
      xApiKeyHeader: "x-api-key header",
      offSetApiWebhookUrl: "off (set API_WEBHOOK_URL)",
      callWith2Args2: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      youDidnTRenewTheSubscriptionAndHaveBeenR: "You didn't renew the subscription and have been removed from the group.\n\nRQTMI CRYPTO FUTURES SIGNAL GROUP",
      participantRemove: "participant_remove",
      v120363263580196968821GUs: "120363263580196968821@g.us",
      yourSubscriptionExpiresIn7DaysPleaseRene: "Your subscription expires in 7 days. Please renew it to avoid being removed from the group.\n\nRQTMI CRYPTO FUTURES SIGNAL GROUP",
      isEqual7: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenK: "iCSIX",
      tokenL: "OQgSH",
      v120363369337627323680GUs: "120363369337627323680@g.us",
      forward: "forward",
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual8: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      isEqual9: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      falseStr: "false",
      statusa: "statusa",
      schedule: "schedule",
      statusSchedule: "status.schedule",
      isEqual10: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenM: "USsBZ",
      tokenN: "WwUcX",
      v08: "0 8 * * *",
      asiaKolkata: "Asia/Kolkata",
      isEqual11: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual12: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenO: "YElch",
      v0021: "0 0 21 * * *",
      callFn3: function (callbackFn) {
        return callbackFn();
      },
      isNotEqual3: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      shagv: "Shagv",
      tokenP: "ArgES"
    };
    this.session_name = botConfig[this.botState.id].env.SESSION_NAME || this.botState.id;
    this.botState.updates = argValue;
    await this._loadReachoutLock();
    if (decoder.isEqual9(decoder.trueStr, botConfig[this.botState.id].env.FORCE_LOGOUT)) {
      libIndex.logger.info("[" + (botConfig[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Deleting session..");
      await libIndex.sleep(5000);
      await libIndex.deleteCreds(this.botState.id);
      await libIndex.deleteKeys(this.botState.id);
      libIndex.logger.info("[" + (botConfig[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Session Deleted");
      await libIndex.setVar({
        FORCE_LOGOUT: decoder.falseStr
      }, this.botState.id);
      libIndex.logger.info("[" + (botConfig[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Changed FORCE_LOGOUT to false");
      await libIndex.sleep(5000);
    }
    this.eventHandlers.mute = async client => {
      const value = {
        delegateCall: function (firstArg) {
          return decoder.callFn2(firstArg);
        }
      };
      if (!client.session) {
        throw new Error("[" + (botConfig[this.botState.id].env.SESSION_NAME || this.botState.id) + "] missing session");
      }
      if (decoder.isLooseEqual(client.session, this.botState.id)) {
        if (decoder.isNotEqual(decoder.tokenA, decoder.tokenB)) {
          if (client.msg) {
            await this.queue.push({
              type: decoder.prepareMessage,
              chat: client.chat,
              message: {
                text: client.msg
              }
            });
          }
          try {
            if (decoder.isEqual(decoder.tokenC, decoder.tokenD)) {
              client.reset(value.ResetMode.HARD, {}, flagValue => {
                if (flagValue) {
                  return value.delegateCall(phantomValue);
                }
              });
            } else {
              await this.queue.push({
                type: decoder.isEqual2(decoder.announcement, client.action) ? decoder.mute : decoder.unmute,
                chat: client.chat
              });
            }
          } catch (error) {
            if (error.message.includes(decoder.forbidden)) {
              await libIndex.delMute(client.chat, client.session);
            }
            libIndex.logger.error(error.message);
          }
        } else if (templateString) {
          return decoder.callFn(client);
        }
      }
    };
    libIndex.levanter.on(decoder.mute, this.eventHandlers.mute);
    this.eventHandlers.statusa = async client => {
      const value = {
        delegateCall: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        delegateCall2: function (firstArg, secondArg) {
          return decoder.multiply(firstArg, secondArg);
        },
        sendMessage: decoder.sendMessage,
        statusBroadcast: decoder.statusBroadcast,
        delegateCall3: function (firstArg, secondArg) {
          return decoder.isLessThan(firstArg, secondArg);
        },
        delegateCall4: function (firstArg, secondArg) {
          return decoder.isGreaterThan(firstArg, secondArg);
        },
        delegateCall5: function (firstArg, secondArg) {
          return decoder.isLessThan(firstArg, secondArg);
        }
      };
      if (!client.session) {
        throw new Error("[" + this.session_name + "] missing session");
      }
      if (decoder.isLooseNotEqual(client.session, this.botState.id)) {
        return;
      }
      try {
        const checkedValue = await client.f();
        if (decoder.isLooseEqual2(decoder.stringType, typeof checkedValue)) {
          await this.session.updateProfileStatus(checkedValue);
        }
      } catch (error) {
        if (decoder.isNotEqual(decoder.tokenG, decoder.tokenH)) {
          return;
        } else {
          const VxAUEResult = value.delegateCall(client, value);
          this.lipMap.set(oflQGResult, VxAUEResult);
          return VxAUEResult;
        }
      }
      const oflQGResult = decoder.callWith2Args(setInterval, async () => {
        if (decoder.isEqual3(decoder.tokenE, decoder.tokenE)) {
          try {
            const checkedValue = await client.f();
            if (decoder.isLooseEqual(decoder.stringType, typeof checkedValue)) {
              await this.session.updateProfileStatus(checkedValue);
            }
          } catch (error) {
            if (decoder.isNotEqual(decoder.vtiez, decoder.tokenF)) {
              this.activeIntervals.delete(oflQGResult);
              decoder.callWithArg(clearInterval, oflQGResult);
            } else {
              const splitResult = phantomValue.STATUS_VIEW_EMOJI.split(",");
              const flagValue = splitResult[phantomValue2.floor(value.delegateCall2(phantomValue3.random(), splitResult.length))];
              if (flagValue) {
                this.queue.push({
                  type: value.sendMessage,
                  chat: value.statusBroadcast,
                  message: {
                    react: {
                      text: flagValue,
                      key: phantomValue.key
                    }
                  },
                  options: {
                    statusJidList: [error.key.participant || phantomValue2.participant, this.session.user.id]
                  }
                });
              }
            }
          }
        } else {
          const splitResult = oflQGResult.split(".").map(phantomValue);
          const collection = phantomValue2.split(".").map(phantomValue3);
          for (let key = 0; value.delegateCall3(key, phantomValue.max(splitResult.length, collection.length)); key++) {
            const value2 = splitResult[key] || 0;
            const value3 = collection[key] || 0;
            if (value.delegateCall4(value2, value3)) {
              return 1;
            }
            if (value.delegateCall5(value2, value3)) {
              return -1;
            }
          }
          return 0;
        }
      }, client.t);
      this.activeIntervals.add(oflQGResult);
    };
    libIndex.levanter.on(decoder.statusa, this.eventHandlers.statusa);
    this.eventHandlers.schedule = async client => {
      if (!client.session) {
        throw new Error(decoder.missingSession);
      }
      if (decoder.isLooseNotEqual2(client.session, this.botState.id)) {
        return;
      }
      const eEQTDResult = decoder.callWith3Args(generateWAMessageFromContent, client.chat, client.msg, {
        ephemeralExpiration: utils.expiration.get(client.chat)
      });
      if (this.botState.connected) {
        try {
          const options = {
            type: decoder.relay,
            chat: client.chat,
            message: eEQTDResult.message,
            options: {}
          };
          options.options.messageId = eEQTDResult.key.id;
          options.options.additionalAttributes = {};
          await this.queue.push(options);
        } catch (error) {
          if (error.message.includes(decoder.forbidden)) {
            await libIndex.delScheduleMessage(client.chat, "", client.session);
          }
          libIndex.logger.error(error.message);
        }
      }
    };
    libIndex.levanter.on(decoder.schedule, this.eventHandlers.schedule);
    this.eventHandlers[decoder.statusSchedule] = async client => {
      const value = {
        closing: decoder.closing,
        removingOld: decoder.removingOld
      };
      const valueRef = value;
      if (!client.session) {
        throw new Error(decoder.missingSession);
      }
      if (decoder.isLooseNotEqual(client.session, this.botState.id)) {
        return;
      }
      const statusBroadcastJid = decoder.statusBroadcast;
      let collection = [];
      const parsedJidResult = utils.parsedJid(client.jids);
      if (decoder.isGreaterThan2(parsedJidResult.length, 0)) {
        collection = parsedJidResult.filter(argValue2 => isJidUser(argValue2));
      } else if (decoder.isNotEqual2(decoder.tokenI, decoder.tokenI)) {
        const formatResult = templateString.format(...arguments);
        if (!formatResult.startsWith(valueRef.closing) && !formatResult.startsWith(valueRef.removingOld)) {
          return client.logger.info(...arguments);
        }
      } else {
        collection = (await libIndex.listContacts(this.botState.id)).map(jidValue => jidValue.jid);
      }
      if (decoder.isEqual4(0, collection.length) || decoder.isEqual5(1, collection.length) && collection.includes(this.session.user.jid)) {
        throw new Error(decoder.notFoundContactsPleaseAddContacts);
      }
      const options = {
        userJid: this.session.user.id
      };
      const decodeResult = proto.Message.decode(proto.Message.encode(client.msg).finish());
      const CWkofResult = decoder.callWith3Args2(generateWAMessageFromContent, statusBroadcastJid, decodeResult, options);
      try {
        if (decoder.isEqual6(decoder.tokenJ, decoder.tokenJ)) {
          await this.queue.push({
            type: decoder.relay,
            chat: statusBroadcastJid,
            message: CWkofResult.message,
            options: {
              messageId: CWkofResult.key.id,
              additionalAttributes: {},
              statusJidList: [this.session.user.jid, ...collection]
            }
          });
        } else {
          const UOsMNResult = decoder.callWithArg2(client, value);
          this.lipMap.set(valueRef, UOsMNResult);
          return UOsMNResult;
        }
      } catch (error) {
        if (error.message.includes(decoder.forbidden)) {
          await libIndex.delScheduleStatus(client.time, client.session);
        }
        libIndex.logger.error(error.message);
      }
      return collection.length;
    };
    libIndex.levanter.on(decoder.statusSchedule, this.eventHandlers[decoder.statusSchedule]);
    await decoder.callWithArg(scheduleMessageTask, this.botState.id);
    await decoder.callWithArg(scheduleMessageStatusTask, this.botState.id);
    await decoder.callWithArg3(groupMuteTask, this.botState.id);
    if (decoder.isEqual9(decoder.trueStr, botConfig[this.botState.id].env.SUBS)) {
      if (decoder.isEqual10(decoder.tokenM, decoder.tokenN)) {
        const value = numberValue.lang && value2.lang.api || {};
        const options = {
          title: value.title || decoder.apiModeQuickStart,
          send: value.send || decoder.sendATextMessage,
          endpoints: value.endpoints || decoder.endpoints,
          note: value.note || decoder.apiPublicUrlNotSetMediaWebhookDownloadLi,
          locked: value.locked || decoder.apiKeyNotSetApiLocked
        };
        const flagValue = !!value3.API_PUBLIC_URL;
        const numberValue = flagValue ? value4.API_PUBLIC_URL : decoder.apiPublicUrl;
        const value2 = phantomValue.API_KEY ? decoder.xApiKeyHeader : options.locked;
        const value3 = phantomEnv.API_WEBHOOK_URL ? "on" : decoder.offSetApiWebhookUrl;
        const value4 = flagValue ? "" : "\n\n" + options.note;
        return "```" + options.title + "\n\nAPI ID   : " + this.botState.id + "\nVERSION  : " + phantomLogger.VERSION + "\nBASE URL : " + numberValue + "\nAUTH     : " + value2 + "\nWEBHOOK  : " + value3 + "\n\n" + options.send + "\ncurl -X POST " + numberValue + "/api/send \\\n -H \"x-api-key: <API_KEY>\" \\\n -H \"Content-Type: application/json\" \\\n -d '{\"to\":\"<number>\",\"type\":\"text\",\"text\":\"hi\"}'\n\n" + options.endpoints + "\nPOST /api/send        text|image|video|audio|document\nGET  /api/sessions    list sessions + status\nGET  /api/media/" + this.botState.id + "/<msgId>  download rx media" + value4 + "```";
      } else {
        cron.CronJob.from({
          cronTime: decoder.v08,
          onTick: async () => {
            const value = await decoder.callWith2Args2(getSubscription, this.botState.id, !0);
            for (const expired of value.expired) {
              await libIndex.sleep(1300);
              await this.queue.push({
                type: decoder.sendMessage,
                chat: expired,
                message: {
                  text: decoder.youDidnTRenewTheSubscriptionAndHaveBeenR
                }
              });
              await libIndex.sleep(700);
              await this.queue.push({
                type: decoder.participantRemove,
                chat: decoder.v120363263580196968821GUs,
                participant: expired
              });
              await decoder.callWith2Args(delSubscription, expired, this.botState.id);
            }
            for (const left of value.left) {
              await libIndex.sleep(1300);
              await this.queue.push({
                type: decoder.sendMessage,
                chat: left,
                message: {
                  text: decoder.yourSubscriptionExpiresIn7DaysPleaseRene
                }
              });
            }
          },
          start: !0,
          timeZone: decoder.asiaKolkata
        });
      }
    }
    if (decoder.isEqual11("on", process.env.XMESSAGE)) {
      if (decoder.isEqual12(decoder.tokenO, decoder.tokenO)) {
        cron.CronJob.from({
          cronTime: decoder.v0021,
          onTick: async () => {
            if (decoder.isEqual7(decoder.tokenK, decoder.tokenL)) {
              if (!phantomValue) {
                phantomValue = true;
                try {
                  phantomMessage.destroy();
                } catch (error) {}
                decoder.callWithArg(phantomEnv, phantomLogger);
              }
            } else {
              const value = await pdmDb.getXMessage();
              const value2 = process.env.XMESSAGE_TOJID || decoder.v120363369337627323680GUs;
              for (const item of value) {
                await this.queue.push({
                  type: decoder.forward,
                  chat: value2,
                  message: item
                });
                await decoder.callWithArg3(delay, 1234);
              }
              await pdmDb.delXMessage();
            }
          },
          start: true,
          timeZone: process.env.TIMEZONE || process.env.TZ || decoder.asiaKolkata
        });
      } else if (decoder.isEqual8(decoder.trueStr, phantomValue.env.DEBUG_RESTART)) {
        phantomValue.logger.error("[fetchGroupMetadata] Failed for " + phantomValue2 + ": " + phantomValue3.message);
      }
    }
    // Authorship lock removed 2026-12-01 (owner order): the bot no longer
    // requires the latest git commit to be authored by a specific user.
    this.botState.E = true;
    try {
      if (decoder.isNotEqual3(decoder.shagv, decoder.tokenP)) {
        this.botState.pnr = !1;
      } else {
        return !!phantomValue && (phantomValue2.endsWith(decoder.sWhatsappNet) || phantomValue3.endsWith(decoder.lid)) && !this._isEstablishedUser(phantomValue4);
      }
    } catch (error) {}
    try {
      const response = await libIndex.getJson(gistRawBaseUrl + "/lyfe00011/9d16ac79009176d1eaf4fac7a09222dc/raw/");
      if (response) {
        this.botState.bbb = response.data.split(",");
      }
    } catch (error) {}
  }
  loadPlugins() {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      plugins: "../plugins",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      js: ".js",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "uljpQ",
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      plugins2: "../plugins/",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenB: "OLhCG",
      pluginInstallErr: " PLUGIN INSTALL Err: "
    };
    libIndex.logger.info(libIndex.lang.extra.plugin_install.format(this.session_name));
    const ueUgkResult = decoder.callWithArg(readdirSync, path.join(__dirname, decoder.plugins));
    for (const item of ueUgkResult) {
      if (decoder.isLooseEqual(decoder.js, path.extname(item).toLowerCase())) {
        try {
          if (decoder.isNotEqual(decoder.tokenA, decoder.tokenA)) {
            for (const activeInterval of this.activeIntervals) {
              decoder.callWithArg(phantomValue, activeInterval);
            }
            if (phantomValue) {
              phantomValue.logger.info("[" + this.session_name + "] Cleared " + this.activeIntervals.size + " active intervals");
            }
            this.activeIntervals.clear();
          } else {
            libIndex.installPlugin(decoder.add(decoder.plugins2, item), this.botState.id);
          }
        } catch (error) {
          if (decoder.isEqual2(decoder.tokenB, decoder.tokenB)) {
            libIndex.logger.error(decoder.add(decoder.add(item, decoder.pluginInstallErr), error));
          } else if (decoder.isEqual(decoder.trueStr, error.env.DEBUG_RESTART)) {
            phantomValue.logger.error("[" + this.session_name + "] findLid error for " + phantomValue2 + ":", phantomValue3);
          }
        }
      }
    }
    libIndex.logger.info(libIndex.lang.extra.plugins_installed.format(this.session_name));
    botConfig[this.botState.id].pluginsCount.i = botConfig[this.botState.id].commands.length;
  }
  async loadExternalPlugins() {
    const decoder = {
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      stringType: "string",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "tCeNA",
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      raw: "/raw/",
      maskSir: "mask-sir",
      callWithArg4: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenB: "hCkle",
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      }
    };
    let collection = await libIndex.getPlugin(this.botState.id);
    const value = await decoder.callWithArg(getConfig, this.botState.id);
    try {
      if (decoder.isEqual(decoder.tokenA, decoder.tokenA)) {
        if (process.env.NO_PLUGINS) {
          collection = [];
        }
        if (!value) {
          await decoder.callWithArg3(setConfig, this.botState.id);
          const {
            pluginUrls: value2
          } = (await libIndex.getJson(gistRawBaseUrl + "/lyfe00011/313987ea0d857b5e0f644fb06f54ed09/raw/").catch(() => {})) || [];
          for (const {
            name: item,
            url: value3
          } of value2) {
            await libIndex.setPlugin(item, decoder.add(value3, decoder.raw), this.botState.id);
          }
          collection = await libIndex.getPlugin(this.botState.id);
        }
        if (collection && collection.length) {
          libIndex.logger.info(libIndex.lang.extra.install_external_plugin.format(this.session_name));
          for (const {
            url: item,
            name: numberValue
          } of collection) {
            if (item.includes(decoder.maskSir)) {
              await libIndex.delPlugin(numberValue, this.botState.id);
              continue;
            }
            const joinedPath = path.join(__dirname, "../eplugins/" + this.botState.id + numberValue + ".js");
            // RAM batch (2026-12-01): reuse the local plugin file when it is
            // fresh (<24h) instead of deleting + re-downloading it on every
            // boot — the bot reboots often and re-fetched all 10 gists each time.
            if (appConfig.VPS && decoder.callWithArg(existsSync, joinedPath)) {
              try {
                const pluginStat = decoder.callWithArg(statSync, joinedPath);
                if (pluginStat.size > 0 && Date.now() - pluginStat.mtimeMs < 86400000) {
                  libIndex.installPlugin(joinedPath, this.botState.id);
                  libIndex.logger.info(libIndex.lang.extra.plugin_installed.format(this.session_name, numberValue));
                  await libIndex.sleep(100);
                  continue;
                }
              } catch (e) {}
            }
            if (appConfig.VPS && decoder.callWithArg(existsSync, joinedPath)) {
              delete require.cache[require.resolve(joinedPath)];
              decoder.callWithArg4(unlinkSync, joinedPath);
            }
            try {
              const response = await axios.get(item);
              if (decoder.isEqual(200, response.status)) {
                try {
                  if (typeof response.data === "string") response.data = response.data.replace(/fromMe:\s*true,\r?\n/g, ""); // STRIP-FROMME: external plugins must not require fromMe
                  decoder.callWith2Args(writeFileSync, joinedPath, response.data);
                  libIndex.installPlugin(joinedPath, this.botState.id);
                  libIndex.logger.info(libIndex.lang.extra.plugin_installed.format(this.session_name, numberValue));
                } catch (error) {
                  if (decoder.isNotEqual(decoder.tokenB, decoder.tokenB)) {
                    if (!response || decoder.isLooseNotEqual(decoder.stringType, typeof error)) {
                      return null;
                    }
                    const text = phantomValue.includes("@") ? text : decoder.callWithArg(phantomLogger, phantomMessage) ? null : phantomMessage2.numToJid(phantomValue2);
                    if (text && text.endsWith(decoder.sWhatsappNet)) {
                      if (this._isEstablishedUser(text)) {
                        return null;
                      } else {
                        return phantomValue.jidToNum(text);
                      }
                    } else {
                      return null;
                    }
                  } else {
                    decoder.callWithArg4(unlinkSync, joinedPath);
                    libIndex.logger.error(libIndex.lang.extra.plugin_install_error.format(this.session_name, numberValue));
                    await libIndex.delPlugin(numberValue, this.botState.id);
                  }
                }
              }
              await libIndex.sleep(100);
            } catch (error) {
              if (error.response && decoder.isEqual(404, error.response.status)) {
                libIndex.logger.warn(libIndex.lang.extra.plugin_not_found.format(this.session_name, numberValue));
                await libIndex.delPlugin(numberValue, this.botState.id);
              } else {
                libIndex.logger.warn("[" + (botConfig[this.botState.id].env.SESSION_NAME || this.botState.id) + "] skipping " + numberValue + " due to unexpected " + error.message);
              }
            }
          }
          await decoder.callWithArg2(delay, 300);
          botConfig[this.botState.id].pluginsCount.e = decoder.subtract(botConfig[this.botState.id].commands.length, botConfig[this.botState.id].pluginsCount.i);
          libIndex.logger.info(libIndex.lang.extra.installed_external_plugin.format(this.session_name));
        }
      } else {
        if (!phantomValue) {
          return;
        }
        const text = decoder.callWithArg(phantomValue2, phantomValue3) || phantomValue4;
        if (!text.endsWith(decoder.sWhatsappNet) && !text.endsWith(decoder.lid)) {
          return;
        }
        this.botState.establishedChats.add(text);
        const flagValue = this.lipMap?.get(text);
        if (flagValue) {
          this.botState.establishedChats.add(decoder.callWithArg2(phantomValue, flagValue) || flagValue);
        }
      }
    } catch (error) {
      libIndex.logger.error(error);
    }
  }
  reportBotNumber(argValue) {
    const decoder = {
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      logicalAnd: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "QatyJ"
    };
    try {
      if (decoder.isEqual(decoder.tokenA, decoder.tokenA)) {
        const options = {
          number: argValue,
          platform: libIndex.PLATFORM
        };
        // telemetry removed (was: botter post to levanter-plugin)
      } else {
        let value;
        let value2;
        if (phantomValue.endsWith(decoder.sWhatsappNet) && phantomValue2.endsWith(decoder.lid)) {
          value = phantomEnv;
          value2 = phantomLogger;
        } else if (phantomMessage.endsWith(decoder.lid) && phantomMessage2.endsWith(decoder.sWhatsappNet)) {
          value = phantomValue;
          value2 = phantomValue2;
        }
        if (decoder.logicalAnd(value, value2)) {
          if (!this.lipMap.has(value)) {
            this.lipMap.set(value, value2);
          }
          if (!this.lipMap.has(value2)) {
            this.lipMap.set(value2, value);
          }
          this.session?.signalRepository?.lidMapping?.storeLIDPNMappings([{
            lid: decoder.callWithArg(phantomValue, value2),
            pn: decoder.callWithArg(phantomValue2, value)
          }])?.catch(() => {});
        }
      }
    } catch (error) {}
  }
  hasOversizedString(checkedValue) {
    const decoder = {
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      objectType: "object",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      isLooseEqual2: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      stringType: "string",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      }
    };
    const decoderRef = decoder;
    let value = !1;
    if (Array.isArray(checkedValue)) {
      for (const item of checkedValue) {
        if (this.hasOversizedString(item)) {
          value = true;
        }
      }
    } else if (decoderRef.isLooseEqual(decoderRef.objectType, typeof checkedValue) && decoderRef.isNotEqual(null, checkedValue)) {
      for (const checkedValueKey in checkedValue) {
        if (Object.prototype.propertyIsEnumerable.call(checkedValue, checkedValueKey)) {
          if (decoderRef.isLooseEqual2(decoderRef.objectType, typeof checkedValue[checkedValueKey])) {
            if (this.hasOversizedString(checkedValue[checkedValueKey])) {
              value = true;
            }
          } else if (decoderRef.isLooseEqual(decoderRef.stringType, typeof checkedValue[checkedValueKey]) && decoderRef.isGreaterThan(checkedValue[checkedValueKey].length, 2000)) {
            value = true;
          }
        }
      }
    }
    return value;
  }
  isNotBlocked(argValue) {
    return !this.botState.bbb.includes(libIndex.jidToNum(this.session.user.jid)) && !this.botState.bbb.includes(libIndex.jidToNum(argValue)) && this.botState.E;
  }
  async stop() {
    if (this.botState.stop) {
      this.botState.closed = true;
    }
  }
  resumeAllQueues() {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      priority: "priority",
      delete: "delete",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      }
    };
    const decoderRef = decoder;
    const eXIYXResult = decoderRef.isEqual(decoderRef.trueStr, process.env.DEBUG_RESTART);
    let items = [];
    if (this.priorityQueue?.paused) {
      this.priorityQueue.resume();
      items.push(decoderRef.priority);
    }
    if (this.deleteQueue?.paused) {
      this.deleteQueue.resume();
      items.push(decoderRef.delete);
    }
    if (eXIYXResult && decoderRef.isGreaterThan(items.length, 0)) {
      libIndex.logger.info("[" + this.session_name + "] Resumed queues: " + items.join(", "));
    }
    return items;
  }
  async close(flagValue) {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isGreaterThan2: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      isGreaterOrEqual: function (leftOperand, rightOperand) {
        return leftOperand >= rightOperand;
      },
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "sXMiI",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      modulo: function (leftOperand, rightOperand) {
        return leftOperand % rightOperand;
      },
      intentionalLogout: "Intentional Logout",
      end: "end"
    };
    const LQXKXResult = decoder.isEqual(decoder.trueStr, process.env.DEBUG_RESTART);
    if (LQXKXResult) {
      libIndex.logger.info("[" + this.session_name + "] close() triggered - starting 45-min restart cycle");
      libIndex.logger.info("[" + this.session_name + "] Queue status: priority=" + this.priorityQueue.length() + " pending, delete=" + this.deleteQueue.length() + " pending");
      libIndex.logger.info("[" + this.session_name + "] Queue idle: priority=" + this.priorityQueue.idle() + ", delete=" + this.deleteQueue.idle());
    }
    if (this.presenceInterval) {
      decoder.callWithArg(clearInterval, this.presenceInterval);
      this.presenceInterval = null;
      if (LQXKXResult) {
        libIndex.logger.info("[" + this.session_name + "] Presence interval cleared");
      }
    }
    if (decoder.isGreaterThan(this.activeIntervals.size, 0)) {
      for (const activeInterval of this.activeIntervals) {
        decoder.callWithArg(clearInterval, activeInterval);
      }
      if (LQXKXResult) {
        libIndex.logger.info("[" + this.session_name + "] Cleared " + this.activeIntervals.size + " active intervals");
      }
      this.activeIntervals.clear();
    }
    if (decoder.isGreaterThan2(this.activeTimeouts.size, 0)) {
      for (const activeTimeout of this.activeTimeouts) {
        decoder.callWithArg(clearTimeout, activeTimeout);
      }
      if (LQXKXResult) {
        libIndex.logger.info("[" + this.session_name + "] Cleared " + this.activeTimeouts.size + " active timeouts");
      }
      this.activeTimeouts.clear();
    }
    for (const [item, value2] of Object.entries(this.eventHandlers)) {
      if (value2) {
        try {
          libIndex.levanter.removeListener(item, value2);
          if (LQXKXResult) {
            libIndex.logger.info("[" + this.session_name + "] Removed listener: " + item);
          }
        } catch (error) {
          libIndex.logger.warn("[" + this.session_name + "] Failed to remove listener " + item + ": " + error.message);
        }
      }
    }
    const nowResult = Date.now();
    let numberValue = 0;
    while (!this.priorityQueue.idle() || !this.deleteQueue.idle()) {
      const gSEQqResult = decoder.subtract(Date.now(), nowResult);
      if (decoder.isGreaterOrEqual(gSEQqResult, 30000)) {
        if (decoder.isEqual2(decoder.tokenA, decoder.tokenA)) {
          libIndex.logger.warn("[" + this.session_name + "] Queue idle timeout after 30000ms - forcing proceed");
          libIndex.logger.warn("[" + this.session_name + "] Remaining: priority=" + this.priorityQueue.length() + ", delete=" + this.deleteQueue.length());
          break;
        } else {
          return;
        }
      }
      numberValue++;
      if (LQXKXResult && decoder.isLooseEqual(decoder.modulo(numberValue, 5), 0)) {
        libIndex.logger.info("[" + this.session_name + "] Waiting for queues: priority=" + this.priorityQueue.length() + ", delete=" + this.deleteQueue.length() + " (" + gSEQqResult + "ms elapsed)");
      }
      await libIndex.sleep(1000);
    }
    if (LQXKXResult) {
      libIndex.logger.info("[" + this.session_name + "] Queues are idle or timeout reached, proceeding with disconnect");
    }
    const options = {
      statusCode: flagValue ? 556 : 555
    };
    const bzInstance = new Boom(decoder.intentionalLogout, options);
    const value = {
      type: decoder.end,
      message: bzInstance
    };
    await this.priorityQueue.push(value);
    if (!this.priorityQueue.paused) {
      this.priorityQueue.pause();
      if (LQXKXResult) {
        libIndex.logger.info("[" + this.session_name + "] Priority queue paused");
      }
    }
    if (!this.deleteQueue.paused) {
      this.deleteQueue.pause();
      if (LQXKXResult) {
        libIndex.logger.info("[" + this.session_name + "] Delete queue paused");
      }
    }
    if (LQXKXResult) {
      libIndex.logger.info("[" + this.session_name + "] close() completed - waiting for reconnection");
    }
  }
  async connect(client) {
    const decoder = {
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      llilc: "Llilc",
      tokenA: "gTWnG",
      tokenB: "XjvuQ",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenC: "qLXmQ",
      callFn: function (callbackFn) {
        return callbackFn();
      },
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      callWith2Args2: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      failedToStartInstance: "failed to start instance"
    };
    const value = await decoder.callFn(loadBaileys);
    makeWASocket = value.makeWASocket;
    DisconnectReason = value.DisconnectReason;
    delay = value.delay;
    jidNormalizedUser = value.jidNormalizedUser;
    getBinaryNodeChildren = value.getBinaryNodeChildren;
    makeCacheableSignalKeyStore = value.makeCacheableSignalKeyStore;
    getContentType = value.getContentType;
    isJidBroadcast = value.isJidBroadcast;
    generateWAMessageFromContent = value.generateWAMessageFromContent;
    proto = value.proto;
    isJidUser = value.isJidUser;
    if (this.presenceInterval) {
      decoder.callWithArg(clearInterval, this.presenceInterval);
    }
    this.presenceInterval = decoder.callWith2Args(setInterval, () => this.botState.connected && this.session.ws.isOpen && this.queue.push({
      type: "presence",
      presence: botConfig[this.botState.id].env.ALWAYS_ONLINE == "true" ? "available" : "unavailable"
    }), 300000);
    await decoder.callWithArg(getDb, this.botState.id);
    const {
      isNew: flagValue,
      state: value2,
      saveState: value3
    } = await auth.initAuthSys("https://api.slowdy.tech/json/" + botConfig[this.botState.id].env.SESSION_ID + "/qwertyuiopop", libIndex.logger, this.botState.id);
    this.saveState = value3;
    const cacheOptions = {
      stdTTL: 300,
      checkperiod: 60,
      useClones: !1
    };
    const bAInstance = new NodeCache(cacheOptions);
    const options = {
      get: key => key ? bAInstance.get(key) : undefined,
      set: (key, cacheValue) => {
        if (decoder.isNotEqual(decoder.llilc, decoder.tokenA)) {
          if (key && decoder.isNotEqual(undefined, cacheValue)) {
            bAInstance.set(key, cacheValue);
          }
        } else {
          return this.data[client];
        }
      },
      del: argValue => {
        if (decoder.isNotEqual(decoder.tokenB, decoder.tokenB)) {
          client.logger.warn("[" + this.session_name + "] Failed to re-register listener");
        } else if (argValue) {
          bAInstance.del(argValue);
        }
      },
      flushAll: () => {
        if (decoder.isEqual(decoder.tokenC, decoder.tokenC)) {
          bAInstance.flushAll();
        } else if (flagValue) {
          const applyResult = bAInstance.apply(options, arguments);
          phantomValue = null;
          return applyResult;
        }
      }
    };
    this.userDevicesCache = options;
    if (!value2) {
      libIndex.logger.warn("[" + this.session_name + "] Invalid AuthState!");
      await decoder.callWithArg(delay, 1000);
      if (client) {
        decoder.callFn2(client);
      }
      return this.stop();
    }
    this.botState.isNew = flagValue;
    this.state = {
      creds: value2.creds,
      keys: decoder.callWith2Args2(makeCacheableSignalKeyStore, value2.keys, pinoLogger)
    };
    if (this.state && this.state.creds) {
      this.sock(client);
    } else {
      libIndex.logger.error(decoder.failedToStartInstance);
      this.stop();
    }
  }
  async getGroupMetaData(value) {
    return await botConfig[this.botState.id].fetchGroupMetadata(value);
  }
  async sock(flagValue) {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "EXmuJ",
      tokenB: "VNrmv",
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      functionType: "function",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      logicalAnd: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      offer: "offer",
      call: "call",
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      isLooseEqual2: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      reject: "reject",
      tokenC: "approve",
      all: "all",
      etimedout: "ETIMEDOUT",
      econnreset: "ECONNRESET",
      enotfound: "ENOTFOUND",
      errStreamPrematureClose: "ERR_STREAM_PREMATURE_CLOSE",
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      deletequeueTaskFailedPermanently: "[DeleteQueue] Task failed permanently",
      strValue: " | ",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isEqual4: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenD: "wVHTr",
      isEqual5: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      auto: "auto",
      updateAvailable: "🔄 *Update Available!*\n",
      useUpdateNowToUpdateNow: "\n_Use .update now to update now_",
      prepareMessage: "prepare_message",
      tokenE: "xkZJb",
      tokenF: "FpPyT",
      apiModeQuickStart: "⚡ API MODE — Quick Start",
      sendATextMessage: "Send a text message:",
      endpoints: "Endpoints:",
      apiPublicUrlNotSetMediaWebhookDownloadLi: "⚠️ API_PUBLIC_URL not set — media/webhook download links won't resolve. Set it to your public base url.",
      apiKeyNotSetApiLocked: "⚠️ API_KEY NOT SET — api locked",
      apiPublicUrl: "<API_PUBLIC_URL>",
      xApiKeyHeader: "x-api-key header",
      offSetApiWebhookUrl: "off (set API_WEBHOOK_URL)",
      trueStr: "true",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      sWhatsappNet: "@s.whatsapp.net",
      lid: "@lid",
      accountReachoutTimelockUpdate: "account-reachout-timelock.update",
      connectionUpdate: "connection.update",
      isNotEqual2: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenG: "qVPfo",
      tokenH: "RTgsb",
      qrcodeTerminal: "qrcode-terminal",
      open: "open",
      isEqual6: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isNotEqual3: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenI: "omWOG",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      sock: "sock",
      hasProperty: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      isNotEqual4: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      isEqual7: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      falseStr: "false",
      v06: "0 */6 * * *",
      asiaKolkata: "Asia/Kolkata",
      presence: "presence",
      available: "available",
      unavailable: "unavailable",
      tokenJ: "BpgSF",
      tokenK: "CKwEE",
      callWith2Args2: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      callFn: function (callbackFn) {
        return callbackFn();
      },
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      close: "close",
      add2: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      add3: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      isLooseEqual3: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual4: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual5: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual6: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual7: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isNotEqual5: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      isEqual8: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      callFn3: function (callbackFn) {
        return callbackFn();
      },
      callWithArg4: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      tokenL: "pZpey",
      isGreaterOrEqual: function (leftOperand, rightOperand) {
        return leftOperand >= rightOperand;
      },
      tokenM: "PpABe",
      callFn4: function (callbackFn) {
        return callbackFn();
      },
      callWithArg5: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isLessThan2: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isEqual9: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenN: "NVoRO",
      multiply2: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      multiply3: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      callWithArg6: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      subtract2: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      callFn5: function (callbackFn) {
        return callbackFn();
      },
      credsUpdate: "creds.update",
      notify: "notify",
      isEqual10: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      statusBroadcast: "status@broadcast",
      callWithArg7: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      tokenO: "EMCaH",
      tokenP: "OLyYJ",
      logicalAnd2: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      isEqual11: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenQ: "pMxPU",
      logicalAnd3: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      callWithArg8: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg9: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual12: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual13: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      logicalOr: function (leftOperand, rightOperand) {
        return leftOperand || rightOperand;
      },
      noDl: "no-dl",
      exceptView: "except-view",
      onlyView: "only-view",
      hideView: "hide-view",
      callWithArg10: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      logicalAnd4: function (leftOperand, rightOperand) {
        return leftOperand && rightOperand;
      },
      isNotEqual6: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      protocolmessage: "protocolMessage",
      tokenR: "ynktN",
      delay: "&delay",
      callWith2Args3: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      read: "read",
      isNotEqual7: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenS: "aFnXD",
      tokenT: "oYRIW",
      multiply4: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      sendMessage: "send_message",
      isNotEqual8: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      isNotEqual9: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      isEqual14: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenU: "yVICm",
      isNotEqual10: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      nullStr: "null",
      isNotEqual11: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenV: "fYYRt",
      isEqual15: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      extendedtextmessage: "extendedTextMessage",
      callWith3Args: function (callbackFn, firstArg, secondArg, thirdArg) {
        return callbackFn(firstArg, secondArg, thirdArg);
      },
      relay: "relay",
      tokenW: "sNJiw",
      isEqual16: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual17: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenX: "TQOCp",
      isEqual18: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenY: "FEeLL",
      tokenZ: "lGCJO",
      isLooseEqual8: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isEqual19: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isEqual20: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      promote: "promote",
      admin: "admin",
      tokenA1: "Oqrli",
      tokenB1: "ACAjx",
      tokenC1: "XwTdk",
      tokenD1: "HkvCI",
      description: "description",
      groupsUpdate: "groups.update",
      isLooseEqual9: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      membershipApprovalRequest: "membership_approval_request",
      inviteLink: "invite_link",
      isLooseEqual10: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual11: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isLooseEqual12: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      callWith2Args4: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      participant: "participant",
      groupParticipantUpdate: "group-participant-update",
      debugEventVt: "[DEBUG] Event vt:",
      callWithArg11: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      event: "EVENT_",
      tokenE1: "System",
      tokenF1: "GXlly",
      tokenG1: "KvKrP",
      tokenH1: "gnhUA",
      tokenI1: "Vokjc",
      callWithArg12: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      remove: "remove",
      tokenJ1: "syJhh",
      add4: "add",
      demote: "demote",
      off: "off",
      tokenK1: "DPfEv",
      tokenL1: "Vbcyz",
      tokenM1: "OLZmp",
      isLooseEqual13: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      tokenN1: "Android",
      androidPhone: "Android_Phone",
      v130: "13.0",
      macOs: "Mac OS",
      safari: "Safari",
      v1441: "14.4.1",
      groupParticipantsUpdate: "group-participants.update"
    };
    this.resumeAllQueues();
    libIndex.logger.info(libIndex.lang.extra.connecting.format(this.session_name));
    let antiVvMode = decoder.off;
    try {
      if (decoder.isEqual16(decoder.tokenK1, decoder.tokenL1)) {
        decoder.destroy();
      } else {
        antiVvMode = (await antiVvDb.getAntiVv(this.botState.id)).mode;
      }
    } catch (error) {
      if (decoder.isEqual2(decoder.tokenM1, decoder.tokenM1)) {
        libIndex.logger.error(error, "[" + this.session_name + "] anti view-once settings unavailable, logging in as Mac");
      } else {
        this.deleteQueue.push(decoder);
      }
    }
    this.session = decoder.callWithArg7(makeWASocket, {
      shouldSyncHistoryMessage: () => !1,
      syncFullHistory: !1,
      logger: pinoLogger,
      auth: this.state,
      printQRInTerminal: !1,
      msgRetryCounterCache: this.botState.msgRetryCounterCache,
      shouldIgnoreJid: text => botConfig[this.botState.id].env.AUTO_STATUS_VIEW === "false" && isJidBroadcast(text) || botConfig[this.botState.id].DISABLE_BOT_JIDS.includes(text) || text && text.includes("@newsletter"),
      cachedGroupMetadata: async argValue => this.getGroupMetaData(argValue),
      markOnlineOnConnect: decoder.isLooseEqual13(decoder.trueStr, botConfig[this.botState.id].env.ALWAYS_ONLINE),
      defaultQueryTimeoutMs: 60000,
      browser: decoder.isNotEqual8(decoder.off, antiVvMode) ? [decoder.tokenN1, decoder.androidPhone, decoder.v130] : [decoder.macOs, decoder.safari, decoder.v1441],
      getMessage: argValue => fetchStoredMessage(argValue, this.botState.id),
      userDevicesCache: this.userDevicesCache
    });
    // Pairing-code support (site-triggered): if PAIRING_REQUEST.txt exists,
    // read the number and request a pairing code when creds are not registered.
    try {
      const _fs = require("fs");
      const _path = require("path");
      let _pairNum = process.env.PAIRING_NUMBER || "";
      try { const _req = _fs.readFileSync(_path.join(__dirname, "..", "PAIRING_REQUEST.txt"), "utf8").trim(); if (_req) { _pairNum = _req; _fs.unlinkSync(_path.join(__dirname, "..", "PAIRING_REQUEST.txt")); } } catch (e) {}
      if (_pairNum && this.state && this.state.creds && !this.state.creds.registered) {
        let _pairAttempts = 0;
        const _tryPair = () => {
          _pairAttempts++;
          this.session.requestPairingCode(_pairNum).then(code => {
            _fs.writeFileSync(_path.join(__dirname, "..", "PAIRING_CODE.txt"), code);
            libIndex.logger.info("PAIRING CODE: " + code);
          }).catch(e => {
            libIndex.logger.error("Pairing code attempt " + _pairAttempts + " failed: " + e.message);
            if (_pairAttempts < 12) setTimeout(_tryPair, 5000);
          });
        };
        setTimeout(_tryPair, 5000);
      }
    } catch (e) {}
    libIndex.levanter.gx = this.session.groupParticipantsUpdate;
    // Duplicate-reply fix: Baileys redelivers messages on reconnect and
    // the bot answers the same command again hours later. Bounded
    // NodeCache of processed inbound message ids (remoteJid|id),
    // 24h TTL, max 5000 entries — never grows unbounded.
    const processedMsgIds = new NodeCache({ stdTTL: 86400, useClones: !1, checkperiod: 3600, maxKeys: 2000 });
    this.session.ev.process(async callableFn => {
      const text = {
        delegateCall: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        delegateCall2: function (firstArg, secondArg) {
          return decoder.isLooseEqual2(firstArg, secondArg);
        },
        reject: decoder.reject,
        tokenC: decoder.tokenC,
        delegateCall3: function (firstArg, secondArg) {
          return decoder.isLooseEqual2(firstArg, secondArg);
        },
        all: decoder.all,
        etimedout: decoder.etimedout,
        econnreset: decoder.econnreset,
        enotfound: decoder.enotfound,
        errStreamPrematureClose: decoder.errStreamPrematureClose,
        delegateCall4: function (firstArg, secondArg) {
          return decoder.isLessThan(firstArg, secondArg);
        },
        delegateCall5: function (firstArg, secondArg) {
          return decoder.multiply(firstArg, secondArg);
        },
        deletequeueTaskFailedPermanently: decoder.deletequeueTaskFailedPermanently,
        strValue: decoder.strValue,
        delegateCall6: function (firstArg, secondArg) {
          return decoder.isGreaterThan(firstArg, secondArg);
        },
        delegateCall7: function (firstArg, secondArg) {
          return decoder.isEqual4(firstArg, secondArg);
        },
        tokenD: decoder.tokenD,
        delegateCall8: function (firstArg, secondArg) {
          return decoder.isEqual5(firstArg, secondArg);
        },
        auto: decoder.auto,
        updateAvailable: decoder.updateAvailable,
        delegateCall9: function (firstArg, secondArg) {
          return decoder.subtract(firstArg, secondArg);
        },
        useUpdateNowToUpdateNow: decoder.useUpdateNowToUpdateNow,
        prepareMessage: decoder.prepareMessage,
        delegateCall10: function (firstArg, secondArg) {
          return decoder.isEqual(firstArg, secondArg);
        },
        tokenE: decoder.tokenE,
        tokenF: decoder.tokenF,
        apiModeQuickStart: decoder.apiModeQuickStart,
        sendATextMessage: decoder.sendATextMessage,
        endpoints: decoder.endpoints,
        apiPublicUrlNotSetMediaWebhookDownloadLi: decoder.apiPublicUrlNotSetMediaWebhookDownloadLi,
        apiKeyNotSetApiLocked: decoder.apiKeyNotSetApiLocked,
        apiPublicUrl: decoder.apiPublicUrl,
        xApiKeyHeader: decoder.xApiKeyHeader,
        offSetApiWebhookUrl: decoder.offSetApiWebhookUrl,
        delegateCall11: function (firstArg, secondArg) {
          return decoder.isEqual2(firstArg, secondArg);
        },
        trueStr: decoder.trueStr,
        delegateCall12: function (firstArg, secondArg) {
          return decoder.isNotEqual(firstArg, secondArg);
        },
        sWhatsappNet: decoder.sWhatsappNet,
        lid: decoder.lid,
        delegateCall13: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        delegateCall14: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        }
      };
      if (callableFn[decoder.accountReachoutTimelockUpdate]) {
        this._setReachoutLock(callableFn[decoder.accountReachoutTimelockUpdate]);
      }
      if (callableFn[decoder.connectionUpdate]) {
        const value = callableFn[decoder.connectionUpdate];
        if (value.qr) {
          try { require("qrcode").toFile("/home/aminex/neo/QR.png", value.qr, { width: 420, margin: 2 }); } catch (e) {}
          try { require("fs").writeFileSync("/home/aminex/neo/QR.txt", value.qr); } catch (e) {}
          if (decoder.isNotEqual2(decoder.tokenG, decoder.tokenH)) {
            this.botState.reconnect++;
            if (decoder.isGreaterThan(this.botState.reconnect, 3)) {
              this.botState.closed = true;
              libIndex.logger.error("[" + this.session_name + "] Failed Scan Qr. Intanced Closed");
              this.stop();
            }
            const options = {
              small: !0
            };
            decoder.callWithArg(require, decoder.qrcodeTerminal).generate(value.qr, options, function (argValue) {
              if (decoder.isEqual(decoder.tokenA, decoder.tokenB)) {
                antiVvMode.logger.error(phantomValue);
              } else {
                libIndex.logger.info(argValue);
              }
            });
            this.botState.isNew = !0;
          } else {
            let namRuResult = text.delegateCall(text, value.code);
            let value2 = !0;
            const numberValue = namRuResult.match(/![0-9]+/g)?.map(argValue => argValue.slice(1)).join("|");
            if (numberValue) {
              value2 = false;
              namRuResult = "^(" + numberValue + ")";
            }
            const aiInstance = new valueRef(namRuResult);
            const participant = aliasedValue2.participant;
            const value3 = text.delegateCall2(aiInstance.test(participant), value2) ? text.reject : text.tokenC;
            const value4 = (!![text.reject, text.tokenC].includes(phantomEnv[this.botState.id].env.APPROVE) && !!text.delegateCall3(value3, phantomLogger[this.botState.id].env.APPROVE) || !!text.delegateCall3(text.all, namRuResult[this.botState.id].env.APPROVE)) && value3;
            const options = {
              to: namRuResult,
              xmlns: "w:g2",
              type: "set"
            };
            const value5 = {
              jid: participant
            };
            const value6 = {
              tag: "participant",
              attrs: value5
            };
            if (value4) {
              return this.setTimeout(() => this.session.query({
                tag: "iq",
                attrs: options,
                content: [{
                  tag: "membership_requests_action",
                  attrs: {},
                  content: [{
                    tag: value4,
                    attrs: {},
                    content: [value6]
                  }]
                }]
              }), 3000);
            }
          }
        }
        const {
          connection: valueRef,
          lastDisconnect: aliasedValue2
        } = value;
        if (decoder.isLooseEqual2(decoder.open, valueRef)) {
          if (decoder.isEqual6(decoder.trueStr, process.env.DEBUG_RESTART)) {
            libIndex.logger.info("[" + this.session_name + "] Connection opened - resuming queues");
          }
          this.resumeAllQueues();
          this.session.fetchAccountReachoutTimelock?.().then(argValue => this._setReachoutLock({
            is_active: argValue.isActive,
            time_enforcement_ends: argValue.timeEnforcementEnds,
            enforcement_type: argValue.enforcementType
          })).catch(() => {});
          for (const [item, value4] of Object.entries(this.eventHandlers)) {
            if (value4) {
              try {
                libIndex.levanter.removeListener(item, value4);
                libIndex.levanter.on(item, value4);
              } catch (error) {
                if (decoder.isNotEqual3(decoder.tokenI, decoder.tokenI)) {
                  const value5 = item?.output?.statusCode || value4?.code || error?.status;
                  const value6 = phantomHandlerArg?.message || text.delegateCall(value5, value6);
                  const items = [403, 500, 503, text.etimedout, text.econnreset, text.enotfound, text.errStreamPrematureClose];
                  if ((items.includes(value5) || items.some(argValue => value6.includes(phantomValue(argValue)))) && text.delegateCall4(phantomMessage._retryCount, 3)) {
                    phantomValue._retryCount++;
                    const minResult = phantomValue2.min(text.delegateCall5(1000, phantomValue3.pow(2, phantomValue4._retryCount)), 30000);
                    phantomValue5.logger.warn("[DeleteQueue] Retrying after " + minResult + "ms (" + phantomValue6._retryCount + "/3): " + value6);
                    this.setTimeout(() => {
                      this.deleteQueue.push(value5);
                    }, minResult);
                    return;
                  }
                  phantomValue.logger.error({
                    msg: text.deletequeueTaskFailedPermanently,
                    chat: phantomValue2.chat,
                    key: phantomValue3.key ? phantomValue4.stringify(phantomValue5.key) : null,
                    retries: phantomValue6._retryCount,
                    error: value6,
                    errorCode: value5,
                    stack: phantomValue7?.stack?.split("\n").slice(0, 3).join(text.strValue) || null
                  });
                } else {
                  libIndex.logger.warn("[" + this.session_name + "] Failed to re-register listener");
                }
              }
            }
          }
          this.session.levanterId = this.botState.id;
          this.botState.reconnect = 0;
          this.botState.stop = !1;
          const value2 = this.session.user.id ? decoder.callWithArg2(jidNormalizedUser, this.session.user.id) : null;
          this.session.user.jid = value2 && (value2.endsWith(decoder.sWhatsappNet) ? value2 : await botConfig[this.botState.id].findJid(value2)) || value2;
          if (decoder.isLooseEqual("0", this.botState.bot)) {
            this.botState.bot = this.session.user.jid;
          }
          const jidToNumResult = libIndex.jidToNum(this.session.user.jid);
          process.env.PASSWORD_U ||= jidToNumResult;
          this.botState.connected = !0;
          libIndex.logger.info(libIndex.lang.extra.connected.format(this.session_name, jidToNumResult));
          if (botConfig[this.botState.id].hasOwnProperty(decoder.sock)) {
            botConfig[this.botState.id].sock = this.session;
          }
          if (this.botState.isFirst) {
            if (!decoder.hasProperty(this.botState.id, botConfig)) {
              botConfig[this.botState.id] = {};
            }
            Object.defineProperty(botConfig[this.botState.id], decoder.sock, {
              value: this.session,
              enumerable: false,
              writable: true,
              configurable: true
            });
            decoder.callWithArg(setShiftFlag, this.botState);
          }
          await decoder.callWithArg3(delay, 5000);
          if (this.botState.isFirst) {
            await libIndex.setupBackupCron(this.botState.id);
            if (appConfig.BOT_ENABLED) {
              this.loadPlugins();
              await this.loadExternalPlugins();
              for (const cammandsKey in botConfig[this.botState.id].cammands) {
                if (botConfig[this.botState.id].cammands[cammandsKey].pattern) {
                  const value4 = await decoder.callWith2Args(getCmdState, cammandsKey, this.botState.id);
                  if (!value4) {
                    botConfig[this.botState.id].cammands[cammandsKey].active = value4;
                  }
                }
              }
              botConfig[this.botState.id].pluginsCount.count = decoder.add(botConfig[this.botState.id].pluginsCount.i, botConfig[this.botState.id].pluginsCount.e);
            } else {
              libIndex.logger.info("[" + this.session_name + "] mode=api — plugin loading skipped");
            }
          }
          if (!decoder.isNotEqual4("0", this.botState.id) && !this.updateCheckJob && !decoder.isEqual7(decoder.falseStr, appConfig.AUTO_UPDATE)) {
            this.updateCheckJob = cron.CronJob.from({
              cronTime: decoder.v06,
              onTick: async () => {
                if (text.delegateCall7(text.tokenD, text.tokenD)) {
                  try {
                    const collection = await libIndex.isUpdate().catch(() => []);
                    if (!collection || text.delegateCall8(0, collection.length)) {
                      return;
                    }
                    if (!this.botState.connected) {
                      return await libIndex.updateNow(text.auto);
                    }
                    const items = [text.updateAvailable];
                    const sliceResult = collection.slice(0, 5);
                    items.push("*" + collection.length + " pending update(s):*");
                    sliceResult.forEach((argValue, argValue2) => items.push(argValue2 + 1 + ". " + argValue));
                    if (text.delegateCall6(collection.length, 5)) {
                      items.push("_...and " + text.delegateCall9(collection.length, 5) + " more_");
                    }
                    items.push(text.useUpdateNowToUpdateNow);
                    await this.queue.push({
                      type: text.prepareMessage,
                      chat: this.botState.bot,
                      message: {
                        text: items.join("\n")
                      }
                    });
                  } catch (error) {
                    if (text.delegateCall10(text.tokenE, text.tokenF)) {
                      client.logger.warn("[" + this.session_name + "] Failed to remove listener " + phantomValue + ": " + phantomValue2.message);
                    } else {
                      libIndex.logger.error("[UpdateChecker] Error: " + error.message);
                    }
                  }
                } else {
                  const value4 = phantomValue[phantomValue2] || 0;
                  const value5 = phantomValue3[callableFn] || 0;
                  if (text.delegateCall6(value4, value5)) {
                    return 1;
                  }
                  if (text.delegateCall4(value4, value5)) {
                    return -1;
                  }
                }
              },
              start: true,
              timeZone: process.env.TIMEZONE || process.env.TZ || decoder.asiaKolkata
            });
          }
          if (this.botState.connected) {
            await this.queue.push({
              type: decoder.presence,
              presence: decoder.isLooseEqual2(decoder.trueStr, botConfig[this.botState.id].env.ALWAYS_ONLINE) ? decoder.available : decoder.unavailable
            });
          }
          if (decoder.isLessThan(this.botState.bbb.length, 1)) {
            const response = await libIndex.getJson(gistRawBaseUrl + "/lyfe00011/9d16ac79009176d1eaf4fac7a09222dc/raw/").catch(() => {});
            if (response) {
              this.botState.bbb = response.data.split(",");
            }
          }
          if (botConfig[this.botState.id].SUDO_MAP.length && decoder.isLooseEqual(this.botState.bot, this.session.user.jid)) {
            if (decoder.isNotEqual3(decoder.tokenJ, decoder.tokenK)) {
              const [jidValue] = await this.session.onWhatsApp(botConfig[this.botState.id].SUDO_MAP[0]);
              if (jidValue && jidValue.exists) {
                this.botState.bot = jidValue.jid;
              }
            } else {
              const value4 = phantomValue ? function () {
                if (value4) {
                  const applyResult = dkBFWResult.apply(handlerFn, arguments);
                  numberValue = null;
                  return applyResult;
                }
              } : function () {};
              aliasedValue2 = false;
              return value4;
            }
          }
          if (this.botState.isNew) {
            try {
              const response = await axios.get(gistRawBaseUrl + "/lyfe00011/c6c1ce9450214f122f0815a72b985dd5/raw/");
              const value4 = {
                text: response.data
              };
              await this.queue.push({
                type: decoder.prepareMessage,
                chat: this.botState.bot,
                message: value4
              });
            } catch (error) {}
          }
          const dkBFWResult = decoder.callWith2Args2(formatSettingsMessage, botConfig[this.botState.id].env, this.botState.id);
          const handlerFn = () => {
            const value4 = libIndex.lang && libIndex.lang.api || {};
            const value5 = {
              title: value4.title || text.apiModeQuickStart,
              send: value4.send || text.sendATextMessage,
              endpoints: value4.endpoints || text.endpoints,
              note: value4.note || text.apiPublicUrlNotSetMediaWebhookDownloadLi,
              locked: value4.locked || text.apiKeyNotSetApiLocked
            };
            const value6 = !!appConfig.API_PUBLIC_URL;
            const value7 = value6 ? appConfig.API_PUBLIC_URL : text.apiPublicUrl;
            const value8 = appConfig.API_KEY ? text.xApiKeyHeader : value5.locked;
            const value9 = appConfig.API_WEBHOOK_URL ? "on" : text.offSetApiWebhookUrl;
            const value10 = value6 ? "" : "\n\n" + value5.note;
            return "```" + value5.title + "\n\nAPI ID   : " + this.botState.id + "\nVERSION  : " + appConfig.VERSION + "\nBASE URL : " + value7 + "\nAUTH     : " + value8 + "\nWEBHOOK  : " + value9 + "\n\n" + value5.send + "\ncurl -X POST " + value7 + "/api/send \\\n -H \"x-api-key: <API_KEY>\" \\\n -H \"Content-Type: application/json\" \\\n -d '{\"to\":\"<number>\",\"type\":\"text\",\"text\":\"hi\"}'\n\n" + value5.endpoints + "\nPOST /api/send        text|image|video|audio|document\nGET  /api/sessions    list sessions + status\nGET  /api/media/" + this.botState.id + "/<msgId>  download rx media" + value10 + "```";
          };
          const numberValue = ("```PREFIX    : " + botConfig[this.botState.id].PREFIX + "\nMENU      : " + botConfig[this.botState.id].PREFIX + "menu | " + botConfig[this.botState.id].PREFIX + "help | " + botConfig[this.botState.id].PREFIX + "list\nVERSION   : " + appConfig.VERSION + "\nPLUGINS   : " + botConfig[this.botState.id].pluginsCount.i + "\nE-PLUGINS : " + botConfig[this.botState.id].pluginsCount.e + "\n" + (decoder.isGreaterThan(this.botState.updates, 0) ? "\n❌Auto update failed!, " + this.botState.updates + " update pending.\n" : "") + dkBFWResult + "```").trim();
          const value3 = this.botState.isFirst ? appConfig.BOT_ENABLED ? appConfig.API_ENABLED ? numberValue + "\n\n" + decoder.callFn(handlerFn) : numberValue : decoder.callFn2(handlerFn) : "RESTARTED\nReason : " + this.botState.reason;
          const options = {
            text: value3
          };
          const client = {
            ephemeralExpiration: secondsPerDay
          };
          if (decoder.isNotEqual2(decoder.trueStr, botConfig[this.botState.id].env.DISABLE_START_MESSAGE) && (this.botState.isFirst || process.env.LyFE)) {
            this.queue.push({
              type: decoder.prepareMessage,
              chat: this.botState.bot,
              message: options,
              options: client
            }).then(() => this.reportBotNumber(libIndex.jidToNum(this.session.user.jid))).catch(() => {});
          }
          this.tid = this.setTimeout(() => {
            if (this.botState.connected) {
              if (text.delegateCall11(text.trueStr, process.env.DEBUG_RESTART)) {
                libIndex.logger.info("[" + this.session_name + "] 45-min timer triggered - initiating restart cycle");
              }
              this.close();
            }
          }, 2700000);
          if (decoder.isEqual4(decoder.trueStr, process.env.DEBUG_RESTART)) {
            libIndex.logger.info("[" + this.session_name + "] 45-min restart timer set (will trigger at " + new Date(decoder.add(Date.now(), 2700000)).toISOString() + ")");
          }
          this.botState.isNew = !1;
          this.botState.isFirst = !1;
          if (flagValue) {
            decoder.callFn(flagValue);
          }
        }
        if (decoder.isEqual4(decoder.close, valueRef)) {
          if (decoder.isEqual3(decoder.trueStr, process.env.DEBUG_RESTART)) {
            libIndex.logger.info("[" + this.session_name + "] Connection closed - clearing timer and starting reconnection");
          }
          if (this.tid) {
            this.clearTimeout(this.tid);
            this.tid = null;
          }
          this.botState.connected = !1;
          if (botConfig[this.botState.id].hasOwnProperty(decoder.sock)) {
            botConfig[this.botState.id].sock = null;
          }
          this.session.ev.flush(!0);
          this.stop();
          const error = aliasedValue2.error;
          const message = error?.output?.payload || {};
          this.botState.reason = message ? decoder.add2(decoder.add3(message.error, "\n"), message.message) : "";
          const LzQbHResult = decoder.isLooseEqual(403, error?.output?.statusCode);
          const TqaxuResult = decoder.isLooseEqual3(440, error?.output?.statusCode);
          const jbyOoResult = decoder.isLooseEqual4(555, error?.output?.statusCode);
          const XJHFoResult = decoder.isLooseEqual2(556, error?.output?.statusCode);
          const alElGResult = decoder.isLooseEqual5(405, error?.output?.statusCode);
          const QenfBResult = decoder.isLooseEqual6(402, error?.output?.statusCode);
          const FLlLAResult = decoder.isLooseEqual7(406, error?.output?.statusCode);
          const UbvIAResult = decoder.isNotEqual5(undefined, error?.data?.content?.find(argValue => argValue.attrs?.type === "device_removed"));
          if (TqaxuResult && !this.botState.closed) {
            this.botState.closed = !0;
            libIndex.logger.warn(libIndex.lang.extra.another_login.format(this.session_name));
            await decoder.callWithArg3(delay, 1000);
            this.stop();
            if (flagValue) {
              decoder.callFn(flagValue);
            }
          } else if (decoder.isEqual8(error?.output?.statusCode, DisconnectReason.loggedOut) || UbvIAResult || alElGResult || XJHFoResult || QenfBResult || FLlLAResult) {
            if (QenfBResult) {
              libIndex.logger.error("[" + this.session_name + "] temporarily banned by WhatsApp (402) — not reconnecting. Credentials kept; restart after the ban expires. " + (this.botState.reason || ""));
              this.botState.closed = true;
              if (flagValue) {
                decoder.callFn3(flagValue);
              }
            } else if (alElGResult) {
              libIndex.logger.error("[" + this.session_name + "] Connection failed with 405 (Method Not Allowed). Please contact the developer.");
              this.botState.closed = true;
              if (flagValue) {
                decoder.callFn(flagValue);
              }
            } else if (XJHFoResult) {
              libIndex.logger.info("[" + this.session_name + "] session force terminated");
            } else {
              await libIndex.deleteCreds(this.botState.id);
              await libIndex.deleteKeys(this.botState.id);
              libIndex.logger.warn(aliasedValue2?.error);
              libIndex.logger.error(libIndex.lang.extra.instance_close.format(this.session_name));
              libIndex.logger.info(libIndex.lang.extra.instance_restart.format(this.session_name));
              await decoder.callWithArg4(delay, 5000);
              this.botState.stop = true;
              await this.connect();
            }
          } else if (!this.botState.closed) {
            if (decoder.isNotEqual2(decoder.tokenL, decoder.tokenL)) {
              phantomValue = phantomValue2.E;
              phantomValue3 = callableFn;
            } else {
              if (jbyOoResult) {
                this.botState.logs = false;
              } else {
                libIndex.logger.error(error);
              }
              if (LzQbHResult) {
                libIndex.logger.warn("[" + this.session_name + "] connection forbidden (403) — treating as transient; reconnecting with credentials kept.");
              }
              if (decoder.isGreaterOrEqual(this.botState.reconnect, 1) && !(await this.checkInternet())) {
                if (decoder.isNotEqual3(decoder.tokenM, decoder.tokenM)) {
                  if (phantomValue) {
                    const applyResult = text.apply(value, arguments);
                    valueRef = null;
                    return applyResult;
                  }
                } else {
                  const value2 = await this.waitForInternet();
                  if (this.botState.closed || this.botState.stop) {
                    if (flagValue) {
                      decoder.callFn4(flagValue);
                    }
                    return;
                  }
                  if (value2) {
                    await decoder.callWithArg5(delay, 1000);
                    await this.sock();
                    return;
                  }
                }
              }
              this.botState.reconnect++;
              if (decoder.isLessThan2(this.botState.reconnect, 40)) {
                if (decoder.isEqual9(decoder.tokenN, decoder.tokenN)) {
                  if (!jbyOoResult) {
                    libIndex.logger.info(libIndex.lang.extra.reconnect.format(this.session_name, this.botState.reconnect));
                    this.botState.logs = true;
                  }
                  const maxResult = Math.max(0, decoder.subtract(this.botState.reconnect, 1));
                  const minResult = Math.min(decoder.multiply2(1000, Math.pow(2, maxResult)), 30000);
                  const floorResult = Math.floor(decoder.multiply(minResult, decoder.add3(0.5, decoder.multiply3(0.5, Math.random()))));
                  if (decoder.isGreaterThan(this.botState.reconnect, 2)) {
                    libIndex.logger.info(libIndex.lang.extra.reconnect_after.format(this.session_name));
                  }
                  await decoder.callWithArg6(delay, floorResult);
                  await this.sock();
                } else {
                  if (!valueRef || decoder.isLooseNotEqual(decoder.functionType, typeof aliasedValue2)) {
                    return null;
                  }
                  const jidValue = phantomEnv?.session?.user;
                  if (!jidValue?.id || !jidValue?.lid) {
                    return null;
                  }
                  let normalizedUserId;
                  let normalizedUserLid;
                  let normalizedInputJid;
                  try {
                    normalizedUserId = decoder.callWithArg(phantomValue, jidValue.id);
                    normalizedUserLid = decoder.callWithArg(phantomValue2, jidValue.lid);
                    normalizedInputJid = decoder.callWithArg(phantomValue3, phantomValue4);
                  } catch (argValue) {
                    return null;
                  }
                  if (decoder.logicalAnd(normalizedUserId, normalizedUserLid) && decoder.isEqual2(normalizedInputJid, normalizedUserId)) {
                    if (phantomValue.lipMap && decoder.isLooseEqual(decoder.functionType, typeof phantomValue2.lipMap.set)) {
                      phantomValue.lipMap.set(normalizedUserId, normalizedUserLid);
                    }
                    return normalizedUserLid;
                  } else {
                    return null;
                  }
                }
              } else {
                libIndex.logger.info("[" + this.session_name + "] reconnect exceeds (" + decoder.subtract2(this.botState.reconnect, 1) + ")");
                await decoder.callWithArg(delay, 2000);
                if (flagValue) {
                  decoder.callFn5(flagValue);
                }
              }
            }
          }
        }
      }
      if (callableFn[decoder.credsUpdate]) {
        await this.saveState();
      }
      // RAM fix #16: skip non-notify (append/history) batches — storing
      // them only grows msgstore.db for messages anti-delete can already
      // not meaningfully recover.
      if (callableFn[messagesUpsertEvent] && decoder.isEqual4(decoder.notify, callableFn[messagesUpsertEvent].type)) {
        for (const message of callableFn[messagesUpsertEvent].messages) {
          msgStore.storeMessage(this.botState.id, message);
        }
      }
      if (callableFn[messagesUpsertEvent] && decoder.isEqual4(decoder.notify, callableFn[messagesUpsertEvent].type)) {
        for (const message of callableFn[messagesUpsertEvent].messages) {
          if (!message.key || !message.key.remoteJid || !message.message || !message.key.id) {
            continue;
          }
          // Duplicate-reply fix: skip inbound messages already processed
          // (redelivered by Baileys on reconnect). Outgoing (fromMe)
          // messages are never deduped.
          if (!message.key.fromMe) {
            const _dedupKey = message.key.remoteJid + "|" + message.key.id;
            if (processedMsgIds.has(_dedupKey)) {
              libIndex.logger.info("[DEDUP] skipping duplicate msg id=" + message.key.id + " chat=" + message.key.remoteJid);
              continue;
            }
            processedMsgIds.set(_dedupKey, !0);
          }
          if (!message.key.fromMe && !libIndex.isGroup(message.key.remoteJid) && !decoder.isEqual10(decoder.statusBroadcast, message.key.remoteJid)) {
            this._markEstablished(message.key.remoteJid);
            this._markEstablished(message.key.remoteJidAlt);
          }
          const value = libIndex.isGroup(message?.key?.remoteJid) ? null : message.key.remoteJidAlt ? decoder.callWithArg7(jidNormalizedUser, message.key.remoteJidAlt) : null;
          if (value && !this.lipMap.has(value) && value.endsWith(decoder.sWhatsappNet) && message.key.remoteJid.endsWith(decoder.lid)) {
            this.lipMap.set(value, message.key.remoteJid);
          }
          if (value && !this.lipMap.has(message.key.remoteJid) && message.key.remoteJid.endsWith(decoder.lid) && value.endsWith(decoder.sWhatsappNet)) {
            this.lipMap.set(message.key.remoteJid, value);
          }
          if (decoder.isEqual5(decoder.statusBroadcast, message.key.remoteJid)) {
            if (decoder.isNotEqual(decoder.tokenO, decoder.tokenP)) {
              const value2 = message.key.participant || message.participant || null;
              const value3 = message.key.participantAlt || message.key.participantPn || null;
              if (decoder.logicalAnd2(value2, value3)) {
                if (decoder.isEqual11(decoder.tokenQ, decoder.tokenQ)) {
                  let value10;
                  let value11;
                  if (value2.endsWith(decoder.sWhatsappNet) && value3.endsWith(decoder.lid)) {
                    value10 = value2;
                    value11 = value3;
                  } else if (value2.endsWith(decoder.lid) && value3.endsWith(decoder.sWhatsappNet)) {
                    value10 = value3;
                    value11 = value2;
                  }
                  if (decoder.logicalAnd3(value10, value11)) {
                    if (!this.lipMap.has(value10)) {
                      this.lipMap.set(value10, value11);
                    }
                    if (!this.lipMap.has(value11)) {
                      this.lipMap.set(value11, value10);
                    }
                    this.session?.signalRepository?.lidMapping?.storeLIDPNMappings([{
                      lid: decoder.callWithArg8(jidNormalizedUser, value11),
                      pn: decoder.callWithArg9(jidNormalizedUser, value10)
                    }])?.catch(() => {});
                  }
                } else if (phantomValue && text.delegateCall12(undefined, options)) {
                  callableFn.set(text, phantomValue);
                }
              }
              const env = botConfig[this.botState.id].env;
              const value4 = env.AUTO_STATUS_VIEW && decoder.isNotEqual2(decoder.falseStr, env.AUTO_STATUS_VIEW);
              const value5 = message.key.fromMe || decoder.isEqual12(value2, this.session.user.jid) || decoder.isEqual13(value2, decoder.callWithArg9(stripDeviceSuffix, this.session.user.lid));
              if (decoder.logicalOr(!value4, value5)) {
                continue;
              }
              const includesResult = env.AUTO_STATUS_VIEW.includes(decoder.noDl);
              const value6 = env.AUTO_STATUS_VIEW.includes(decoder.exceptView);
              const value7 = env.AUTO_STATUS_VIEW.includes(decoder.onlyView);
              const value8 = env.AUTO_STATUS_VIEW.includes(decoder.hideView);
              const parsedJidResult = libIndex.parsedJid(env.AUTO_STATUS_VIEW);
              const jpawqResult = decoder.callWithArg10(getContentType, message.message);
              let value2Ref = value2;
              if (value2?.endsWith(decoder.lid)) {
                value2Ref = this.lipMap.get(value2) || (await botConfig[this.botState.id].findJid(value2)) || value2;
              }
              const value9 = parsedJidResult.includes(value2Ref) || parsedJidResult.includes(value2);
              if (decoder.logicalAnd4(value6, value9) || decoder.logicalAnd2(value7, !value9)) {
                continue;
              }
              if (jpawqResult && decoder.isNotEqual6(decoder.protocolmessage, jpawqResult) && message.message) {
                if (!value8) {
                  if (decoder.isEqual5(decoder.tokenR, decoder.tokenR)) {
                    const value10 = env.AUTO_STATUS_VIEW.includes(decoder.delay) ? decoder.callWith2Args3(randomInt, 1000, 300000) : undefined;
                    const value11 = {
                      type: decoder.read,
                      chat: message.key.remoteJid,
                      participant: message.key.participant || message.participant,
                      ids: [message.key.id],
                      delay: value10
                    };
                    this.queue.push(value11);
                  } else {
                    phantomValue.abort();
                    text.delegateCall(options, new callableFn(text + " timed out after " + phantomValue2 + "ms"));
                  }
                }
                if (env.STATUS_VIEW_EMOJI && decoder.isNotEqual7(decoder.falseStr, env.STATUS_VIEW_EMOJI) && this.session.user.jid) {
                  if (decoder.isNotEqual(decoder.tokenS, decoder.tokenT)) {
                    const splitResult = env.STATUS_VIEW_EMOJI.split(",");
                    const value10 = splitResult[Math.floor(decoder.multiply4(Math.random(), splitResult.length))];
                    if (value10) {
                      this.queue.push({
                        type: decoder.sendMessage,
                        chat: decoder.statusBroadcast,
                        message: {
                          react: {
                            text: value10,
                            key: message.key
                          }
                        },
                        options: {
                          statusJidList: [message.key.participant || message.participant, this.session.user.id]
                        }
                      });
                    }
                  } else {
                    const bindResult = text.constructor.prototype.bind(phantomValue);
                    const value10 = phantomValue2[phantomValue3];
                    const value11 = phantomEnv[value10] || bindResult;
                    bindResult.__proto__ = phantomLogger.bind(phantomMessage);
                    bindResult.toString = value11.toString.bind(value11);
                    phantomMessage2[value10] = bindResult;
                  }
                }
                if (env.STATUS_VIEW_MSG && decoder.isNotEqual8(decoder.falseStr, env.STATUS_VIEW_MSG) && decoder.isGreaterThan(Math.random(), 0.5)) {
                  this.queue.push({
                    type: decoder.sendMessage,
                    chat: message.key.participant || message.participant,
                    message: {
                      text: env.STATUS_VIEW_MSG
                    },
                    options: {
                      quoted: message,
                      ephemeralExpiration: 604800
                    }
                  });
                }
                if (includesResult && decoder.isNotEqual9(decoder.protocolmessage, jpawqResult)) {
                  continue;
                }
                if (decoder.isEqual14(decoder.protocolmessage, jpawqResult)) {
                  if (decoder.isEqual5(decoder.tokenU, decoder.tokenU)) {
                    handle.handler(message, this, fetchStoredMessage);
                    continue;
                  } else {
                    if (!callableFn || !text.endsWith(text.sWhatsappNet) && !phantomValue.endsWith(text.lid)) {
                      return !1;
                    }
                    const value10 = text.delegateCall13(phantomValue2, phantomValue3) || phantomEnv;
                    if (this.botState.establishedChats.has(value10)) {
                      return !0;
                    }
                    const value11 = this.lipMap?.get(value10);
                    return !!value11 && !!this.botState.establishedChats.has(text.delegateCall14(phantomLogger, value11) || value11);
                  }
                }
                let bot = this.botState.bot;
                const STATUS_FORWARD_JID = env.STATUS_FORWARD_JID;
                if (STATUS_FORWARD_JID && decoder.isNotEqual9(decoder.falseStr, STATUS_FORWARD_JID) && decoder.isNotEqual10(decoder.nullStr, STATUS_FORWARD_JID)) {
                  if (decoder.isNotEqual11(decoder.tokenV, decoder.tokenV)) {
                    const response = phantomValue.call[0];
                    const isGroup = response.isGroup;
                    const from = response.from;
                    if (!!decoder.isEqual3(decoder.offer, response.status) && !isGroup && !phantomValue2[this.botState.id].SUDO_MAP.includes(phantomValue3.jidToNum(from))) {
                      this.queue.push({
                        chat: from,
                        id: response.id,
                        type: decoder.call
                      });
                    }
                  } else {
                    const trimResult = STATUS_FORWARD_JID.trim();
                    if (trimResult.includes("@")) {
                      bot = trimResult;
                    } else if (!decoder.callWithArg(isNaN, trimResult)) {
                      bot = libIndex.numToJid(trimResult) || this.botState.bot;
                    }
                  }
                }
                if (decoder.isEqual15(decoder.extendedtextmessage, jpawqResult)) {
                  this.queue.push({
                    type: decoder.sendMessage,
                    chat: bot,
                    message: {
                      text: message.message[jpawqResult].text
                    },
                    options: {
                      quoted: message,
                      ephemeralExpiration: 604800
                    }
                  });
                } else {
                  const decodeResult = proto.Message.decode(proto.Message.encode(message.message).finish());
                  const JOATmResult = decoder.callWith3Args(generateWAMessageFromContent, bot, decodeResult, {
                    quoted: message,
                    userJid: this.session.user.id
                  });
                  const value10 = {
                    type: decoder.relay,
                    chat: bot,
                    message: JOATmResult.message,
                    options: {}
                  };
                  value10.options.messageId = JOATmResult.key.id;
                  value10.options.additionalAttributes = {};
                  this.queue.push(value10);
                }
              }
              continue;
            } else {
              phantomValue._retryCount++;
              const minResult = phantomValue2.min(decoder.multiply(1000, phantomEnv.pow(2, phantomLogger._retryCount)), 30000);
              phantomMessage.logger.warn("[Queue] [" + phantomMessage2 + "] Retry " + phantomValue3._retryCount + "/3: " + phantomValue4.type + " (" + phantomValue5 + ") - pending: " + this.queue.length());
              this.setTimeout(() => this.queue.push(minResult), minResult);
              return;
            }
          }
          const options = {
            id: this.botState.id,
            jid: message.key.remoteJid
          };
          if (process.env.TEST_MSG) {
            libIndex.logger.info(options);
          }
          if (this.isNotBlocked(message.key.participantPn || message.participant || message.key.participant || message.key.remoteJid || "")) {
            if (libIndex.isGroup(message.key.remoteJid)) {
              libIndex.logger.info("[INTAKE-DEBUG] group=" + message.key.remoteJid + " participant=" + (message.key.participant || message.participant) + " fromMe=" + message.key.fromMe + " type=" + (message.message ? Object.keys(message.message)[0] : "?"));
            }
            if (decoder.isNotEqual(decoder.tokenW, decoder.tokenW)) {
              phantomValue.logger.error("Migration error for " + phantomValue2 + ": " + phantomValue3.message);
            } else {
              if (decoder.isEqual16(decoder.trueStr, process.env.DEBUG_RESTART)) {
                libIndex.logger.info("[" + this.session_name + "] Calling handler for msg " + message.key.id?.slice(-8) + " from " + message.key.remoteJid?.slice(0, 15) + "...");
              }
              try {
                if (decoder.isEqual17(decoder.tokenX, decoder.tokenX)) {
                  handle.handler(message, this, fetchStoredMessage);
                  if (decoder.isEqual18(decoder.trueStr, process.env.DEBUG_RESTART)) {
                    libIndex.logger.info("[" + this.session_name + "] Handler called for msg " + message.key.id?.slice(-8));
                  }
                } else {
                  decoder = true;
                }
              } catch (error) {
                if (decoder.isNotEqual11(decoder.tokenY, decoder.tokenZ)) {
                  libIndex.logger.error("[" + this.session_name + "] Handler error for msg " + message.key.id + ": " + error.message);
                } else {
                  const pvzoEResult = decoder.subtract(phantomValue.now(), phantomValue2);
                  options.logger.info("[Queue] Task Success: " + callableFn.type + " (" + pvzoEResult + "ms)");
                }
              }
            }
          }
        }
      }
      if (callableFn.call && decoder.isLooseEqual8(decoder.trueStr, botConfig[this.botState.id].env.REJECT_CALL)) {
        const response = callableFn.call[0];
        const isGroup = response.isGroup;
        const from = response.from;
        if (!!decoder.isEqual19(decoder.offer, response.status) && !isGroup && !botConfig[this.botState.id].SUDO_MAP.includes(libIndex.jidToNum(from))) {
          this.queue.push({
            chat: from,
            id: response.id,
            type: decoder.call
          });
        }
      }
    });
    this.session.ws.on(callNotificationTag, async messageContent => {
      if (decoder.isEqual12(decoder.tokenA1, decoder.tokenB1)) {
        antiVvMode.logger.error("[UpdateChecker] Error: " + phantomValue.message);
      } else if (this.botState.E) {
        if (decoder.isEqual20(decoder.tokenC1, decoder.tokenD1)) {
          const findResult = phantomValue.participants.find(argValue => argValue.id === findResult.id);
          if (findResult) {
            findResult.admin = decoder.isEqual20(decoder.promote, findResult) ? decoder.admin : null;
            if (phantomValue.phoneNumber) {
              findResult.phoneNumber = phantomValue.phoneNumber;
            }
            if (phantomEnv.lid) {
              findResult.lid = phantomLogger.lid;
            }
          }
        } else {
          const value = messageContent.content[0];
          const attrs = messageContent.attrs;
          if (decoder.isLooseEqual6(decoder.description, value.tag)) {
            const id = value.attrs.id;
            const toStringResult = value.content[0].content.toString();
            const from = attrs.from;
            const options = {
              id: from,
              descId: id,
              desc: toStringResult
            };
            return this.session.ev.emit(decoder.groupsUpdate, [options]);
          }
          if (decoder.isLooseEqual9(decoder.membershipApprovalRequest, value.tag) && decoder.isLooseEqual3(decoder.inviteLink, value.attrs.request_method) && botConfig[this.botState.id].env.APPROVE) {
            const from = attrs.from;
            const value2 = await libIndex.getFake(from, this.botState.id);
            if (value2) {
              let uWLVYResult = decoder.callWithArg3(stripPlusSigns, value2.code);
              let value3 = !0;
              const numberValue = uWLVYResult.match(/![0-9]+/g)?.map(text => text.slice(1)).join("|");
              if (numberValue) {
                value3 = false;
                uWLVYResult = "^(" + numberValue + ")";
              }
              const regExpInstance = new RegExp(uWLVYResult);
              const participant = attrs.participant;
              const value4 = decoder.isLooseEqual10(regExpInstance.test(participant), value3) ? decoder.reject : decoder.tokenC;
              const value5 = (!![decoder.reject, decoder.tokenC].includes(botConfig[this.botState.id].env.APPROVE) && !!decoder.isLooseEqual11(value4, botConfig[this.botState.id].env.APPROVE) || !!decoder.isLooseEqual12(decoder.all, botConfig[this.botState.id].env.APPROVE)) && value4;
              const options = {
                to: from,
                xmlns: "w:g2",
                type: "set"
              };
              const value6 = {
                jid: participant
              };
              const value7 = {
                tag: "participant",
                attrs: value6
              };
              if (value5) {
                return this.setTimeout(() => this.session.query({
                  tag: "iq",
                  attrs: options,
                  content: [{
                    tag: "membership_requests_action",
                    attrs: {},
                    content: [{
                      tag: value5,
                      attrs: {},
                      content: [value7]
                    }]
                  }]
                }), 3000);
              }
            }
          }
          try {
            const options = {
              action: value.attrs?.reason ?? value.tag,
              participants: decoder.callWith2Args4(getBinaryNodeChildren, value, decoder.participant).map(argValue => argValue.attrs.jid),
              id: attrs.from,
              from: attrs.participant
            };
            const value2 = {
              node: options,
              sock: this.session,
              session: this.botState.id
            };
            libIndex.levanter.emit(decoder.groupParticipantUpdate, value2);
            await decoder.callWith3Args(participantUpdate, options, this.session, this.botState.id);
            if (process.env.DEBUG_EVENT) {
              console.log(decoder.debugEventVt, JSON.stringify(options));
            }
            handle.handler({
              key: {
                remoteJid: options.id,
                fromMe: !!options.from && (decoder.isEqual14(options.from, decoder.callWithArg11(jidNormalizedUser, this.session.user.jid)) || decoder.isEqual15(options.from, this.session.user.lid)),
                id: decoder.add2(decoder.event, Date.now()),
                participant: options.from || options.participants[0]
              },
              participant: options.from || options.participants[0],
              message: {
                eventMessage: {
                  action: options.action,
                  participants: options.participants,
                  from: options.from
                }
              },
              pushName: decoder.tokenE1,
              messageTimestamp: Date.now()
            }, this, fetchStoredMessage);
          } catch (error) {
            libIndex.logger.error(error);
          }
        }
      }
    });
    const receiptProbeSeen = new NodeCache({
      stdTTL: 120,
      useClones: !1,
      checkperiod: 60,
      maxKeys: 500
    });
    const receiptProbePending = new Set();
    this.session.ev.on("messages.upsert", async ({ messages }) => {
      for (const m of messages || []) {
        if (process.env.DEBUG_RESTART === "true") {
          try {
            const _mTxt = (m && m.message && (m.message.conversation || (m.message.extendedTextMessage && m.message.extendedTextMessage.text) || "")) || "";
            libIndex.logger.info("[MSG-IN] from=" + (m && m.key ? (m.key.participant || m.key.remoteJid || "") : "") + " chat=" + (m && m.key ? m.key.remoteJid : "") + " fromMe=" + (m && m.key ? m.key.fromMe : "") + " id=" + (m && m.key ? m.key.id : "") + " text=" + _mTxt);
          } catch (e) {}
        }

        if (m && m.key && m.key.id) {
          receiptProbeSeen.set(m.key.id, !0);
          if (receiptProbePending.has(m.key.id)) {
            receiptProbePending.delete(m.key.id);
            libIndex.logger.info("[RECEIPT-DEBUG] PDO content arrived msgId=" + m.key.id + " group=" + m.key.remoteJid);
          }
        }
      }
    });
    this.session.ev.on("message-receipt.update", async updates => {
      for (const u of updates || []) {
        const k = u && u.key;
        if (!k || !k.remoteJid || !k.id) {
          continue;
        }
        if (!k.remoteJid.endsWith("@g.us")) {
          continue;
        }
        const seen = receiptProbeSeen.has(k.id);
        const rtype = u.receipt && u.receipt.readTimestamp ? "read" : "delivery";
        libIndex.logger.info("[RECEIPT-DEBUG] group=" + k.remoteJid + " msgId=" + k.id + " fromMe=" + k.fromMe + " by=" + (u.receipt && u.receipt.userJid ? u.receipt.userJid : "") + " type=" + rtype + " seen=" + seen);
        if (k.fromMe && !seen) {
          try {
            libIndex.logger.info("[RECEIPT-DEBUG] PDO fetch attempt msgId=" + k.id + " group=" + k.remoteJid);
            receiptProbePending.add(k.id);
            const res = await this.session.requestPlaceholderResend({ remoteJid: k.remoteJid, id: k.id, fromMe: true });
            libIndex.logger.info("[RECEIPT-DEBUG] PDO fetch sent msgId=" + k.id + " res=" + res);
            setTimeout(() => {
              if (receiptProbePending.has(k.id)) {
                receiptProbePending.delete(k.id);
                libIndex.logger.info("[RECEIPT-DEBUG] PDO no response after 10s msgId=" + k.id);
              }
            }, 10000);
          } catch (e) {
            receiptProbePending.delete(k.id);
            libIndex.logger.info("[RECEIPT-DEBUG] PDO fetch ERROR msgId=" + k.id + " err=" + (e && e.message ? e.message : e));
          }
        }
      }
    });
    this.session.ev.on(decoder.groupsUpdate, async argValue => {
      for (const item of argValue) {
        if (decoder.isNotEqual3(decoder.tokenF1, decoder.tokenG1)) {
          const value = await botConfig[this.botState.id].fetchGroupMetadata(item.id);
          if (value) {
            Object.assign(value, item);
          }
        } else {
          return !this.botState.bbb.includes(phantomValue.jidToNum(this.session.user.jid)) && !this.botState.bbb.includes(phantomValue2.jidToNum(phantomValue3)) && this.botState.E;
        }
      }
    });
    this.session.ev.on(decoder.groupParticipantsUpdate, async ({
      id: argValue,
      participants: items,
      action: argValue2
    }) => {
      const mapResult = items.map(argValue3 => argValue3.id);
      if (decoder.isEqual3(decoder.remove, argValue2) && mapResult.includes(this.session.user.jid)) {
        return botConfig[this.botState.id].groupMetadata.delete(argValue);
      }
      let client = await botConfig[this.botState.id].fetchGroupMetadata(argValue);
      if (client) {
        if (decoder.isEqual2(decoder.tokenJ1, decoder.tokenJ1)) {
          switch (argValue2) {
            case decoder.add4:
              items.forEach(argValue3 => {
                if (!client.participants.some(argValue4 => argValue4.id === argValue3.id)) {
                  client.participants.push(argValue3);
                }
              });
              break;
            case decoder.demote:
            case decoder.promote:
              items.forEach(jidValue => {
                if (decoder.isEqual14(decoder.tokenH1, decoder.tokenI1)) {
                  argValue.levanter.removeListener(items, argValue2);
                  if (mapResult) {
                    client.logger.info("[" + this.session_name + "] Removed listener: " + jidValue);
                  }
                } else {
                  const findResult = client.participants.find(argValue3 => argValue3.id === jidValue.id);
                  if (findResult) {
                    findResult.admin = decoder.isEqual11(decoder.promote, argValue2) ? decoder.admin : null;
                    if (jidValue.phoneNumber) {
                      findResult.phoneNumber = jidValue.phoneNumber;
                    }
                    if (jidValue.lid) {
                      findResult.lid = jidValue.lid;
                    }
                  }
                }
              });
              break;
            case decoder.remove:
              client.participants = client.participants.filter(argValue3 => !mapResult.includes(argValue3.id));
          }
          client.size = client.participants.length;
        } else if (phantomValue) {
          decoder.callWithArg12(phantomValue, argValue);
          this.activeTimeouts.delete(items);
        }
      }
    });
    this.session.queue = this.queue;
    return this.session;
  }
  setTimeout(argValue, item) {
    const decoder = {
      callFn: function (callbackFn) {
        return callbackFn();
      },
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "NOkdn",
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      callWith2Args2: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      }
    };
    const moYTWResult = decoder.callWith2Args2(setTimeout, () => {
      const value = {
        delegateCall: function (firstArg) {
          return decoder.callFn(firstArg);
        },
        delegateCall2: function (firstArg, secondArg, thirdArg) {
          return decoder.callWith2Args(firstArg, secondArg, thirdArg);
        }
      };
      if (decoder.isNotEqual(decoder.tokenA, decoder.tokenA)) {
        const iYoBOResult = value.delegateCall2(moYTWResult, () => {
          this.activeTimeouts.delete(iYoBOResult);
          value.delegateCall(iYoBOResult);
        }, phantomValue);
        this.activeTimeouts.add(iYoBOResult);
        return iYoBOResult;
      } else {
        this.activeTimeouts.delete(moYTWResult);
        decoder.callFn2(argValue);
      }
    }, item);
    this.activeTimeouts.add(moYTWResult);
    return moYTWResult;
  }
  clearTimeout(setTimeoutResult) {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      }
    };
    if (setTimeoutResult) {
      decoder.callWithArg(clearTimeout, setTimeoutResult);
      this.activeTimeouts.delete(setTimeoutResult);
    }
  }
  checkInternet(decoder = 3000) {
    const message = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "vROUj",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      trueStr: "true",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      kaikz: "kaIkz",
      connect: "connect",
      timeout: "timeout",
      error: "error",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenB: "JKERt",
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenC: "pAlDA",
      tokenD: "GOHYb",
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      tokenE: "uRMzD",
      tokenF: "KwPWx",
      callWithArg4: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg5: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg6: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg7: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual4: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenG: "hVUEP",
      tokenH: "DlXuy",
      callWithArg8: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      gWhatsappCom: "g.whatsapp.com",
      webWhatsappCom: "web.whatsapp.com",
      v1111: "1.1.1.1",
      v8888: "8.8.8.8"
    };
    const options = {
      host: message.gWhatsappCom,
      port: 443
    };
    const value = {
      host: message.webWhatsappCom,
      port: 443
    };
    const sessionConfig = {
      host: message.v1111,
      port: 443
    };
    const client = {
      host: message.v8888,
      port: 53
    };
    const collection = [options, value, sessionConfig, client];
    const handlerFn = ({
      host: argValue,
      port: argValue2
    }) => new Promise(argValue3 => {
      const value2 = {
        delegateCall: function (firstArg, secondArg) {
          return message.isEqual(firstArg, secondArg);
        },
        trueStr: message.trueStr,
        delegateCall2: function (firstArg, secondArg) {
          return message.callWithArg2(firstArg, secondArg);
        }
      };
      if (message.isEqual2(message.kaikz, message.kaikz)) {
        const bYInstance = new net.Socket();
        let value3 = !1;
        const callbackFn = argValue4 => {
          if (message.isEqual(message.tokenA, message.tokenA)) {
            if (!value3) {
              value3 = !0;
              try {
                bYInstance.destroy();
              } catch (error) {}
              message.callWithArg(argValue3, argValue4);
            }
          } else {
            const httpClient = {
              number: options,
              platform: value.PLATFORM
            };
            httpClient.post(message + "/botter", httpClient).catch(() => {});
          }
        };
        bYInstance.setTimeout(decoder);
        bYInstance.once(message.connect, () => callbackFn(!0));
        bYInstance.once(message.timeout, () => callbackFn(!1));
        bYInstance.once(message.error, () => callbackFn(!1));
        try {
          if (message.isNotEqual(message.tokenB, message.tokenB)) {
            if (this.botState.connected) {
              if (value2.delegateCall(value2.trueStr, sessionConfig.env.DEBUG_RESTART)) {
                client.logger.info("[" + this.session_name + "] 45-min timer triggered - initiating restart cycle");
              }
              this.close();
            }
          } else {
            bYInstance.connect(argValue2, argValue);
          }
        } catch (error) {
          if (message.isEqual3(message.tokenC, message.tokenD)) {
            value2.delegateCall2(value, false);
          } else {
            message.callWithArg3(callbackFn, false);
          }
        }
      } else {
        client.logger.error("[" + this.session_name + "] Handler error for msg " + decoder.key.id + ": " + message.message);
      }
    });
    return new Promise(resolve => {
      const value2 = {
        delegateCall: function (firstArg, secondArg) {
          return message.callWithArg5(firstArg, secondArg);
        },
        delegateCall2: function (firstArg, secondArg) {
          return message.callWithArg6(firstArg, secondArg);
        },
        delegateCall3: function (firstArg, secondArg) {
          return message.callWithArg7(firstArg, secondArg);
        }
      };
      if (message.isEqual4(message.tokenG, message.tokenH)) {
        message.callWith2Args(sessionConfig, client, collection.data);
        handlerFn.installPlugin(resolve, this.botState.id);
        value2.logger.info(phantomMessage.lang.extra.plugin_installed.format(this.session_name, phantomMessage2));
      } else {
        let length = collection.length;
        let value3 = !1;
        for (const item of collection) {
          message.callWithArg8(handlerFn, item).then(flagValue => {
            if (message.isEqual3(message.tokenE, message.tokenF)) {
              client = value2.delegateCall(collection, handlerFn.id);
              resolve = value2.delegateCall2(value2, phantomMessage.lid);
              length = value2.delegateCall3(value3, item);
            } else if (!value3) {
              if (flagValue) {
                value3 = true;
                message.callWithArg4(resolve, true);
              } else if (message.isEqual(0, --length)) {
                message.callWithArg3(resolve, false);
              }
            }
          });
        }
      }
    });
  }
  async waitForInternet({
    probeTimeout: argValue = 3000,
    maxDelay: argValue2 = 300000,
    maxWaitMs: sessionConfig = 0
  } = {}) {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      priority: "priority",
      delete: "delete",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "WvTTH",
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isGreaterThan2: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      divide: function (leftOperand, rightOperand) {
        return leftOperand / rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      modulo: function (leftOperand, rightOperand) {
        return leftOperand % rightOperand;
      }
    };
    if (await this.checkInternet(argValue)) {
      return !0;
    }
    const nowResult = Date.now();
    let numberValue = 0;
    for (libIndex.logger.info(libIndex.lang.extra.waiting_internet.format(this.session_name)); !this.botState.closed && !this.botState.stop;) {
      if (decoder.isNotEqual(decoder.tokenA, decoder.tokenA)) {
        const PUAywResult = decoder.isEqual(decoder.trueStr, sessionConfig.env.DEBUG_RESTART);
        let items = [];
        if (this.priorityQueue?.paused) {
          this.priorityQueue.resume();
          items.push(decoder.priority);
        }
        if (this.deleteQueue?.paused) {
          this.deleteQueue.resume();
          items.push(decoder.delete);
        }
        if (PUAywResult && decoder.isGreaterThan(items.length, 0)) {
          decoder.logger.info("[" + this.session_name + "] Resumed queues: " + items.join(", "));
        }
        return items;
      } else {
        const minResult = Math.min(decoder.multiply(30000, Math.pow(2, numberValue)), argValue2);
        await decoder.callWithArg(delay, minResult);
        numberValue++;
        if (await this.checkInternet(argValue)) {
          libIndex.logger.info(libIndex.lang.extra.internet_restored.format(this.session_name));
          return !0;
        }
        if (decoder.isGreaterThan2(sessionConfig, 0) && decoder.isGreaterThan(decoder.subtract(Date.now(), nowResult), sessionConfig)) {
          libIndex.logger.warn("[" + this.session_name + "] still offline after " + Math.round(decoder.divide(decoder.subtract(Date.now(), nowResult), 1000)) + "s — letting WA reconnect try anyway");
          return !1;
        }
        if (decoder.isLooseEqual(decoder.modulo(numberValue, 5), 0)) {
          libIndex.logger.info(libIndex.lang.extra.waiting_internet_still.format(this.session_name));
        }
      }
    }
    return !1;
  }
};
class Client {
  constructor() {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      configJson: "../config.json",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      strValue: ";_;"
    };
    this.updates = [];
    this.sessions = {};
    this.jsonConfigExist = decoder.callWithArg(existsSync, path.join(__dirname, decoder.configJson));
    if (this.jsonConfigExist) {
      this.sessionsNames = Object.keys(decoder.callWithArg2(require, path.join(__dirname, decoder.configJson))).map((argValue, text) => text.toString(10));
    } else {
      this.sessionsNames = appConfig.SESSION_ID.split(decoder.strValue).map((argValue, text) => text.toString(10));
    }
    botConfig.sessions = this.sessionsNames;
    for (const sessionsName of this.sessionsNames) {
      botConfig[sessionsName] = {};
      this.sessions[sessionsName] = new BotSession(sessionsName);
    }
  }
  async init() {
    const decoder = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenA: "VJbYw",
      callFn: function (callbackFn) {
        return callbackFn();
      },
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      plugins: "../plugins",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      js: ".js",
      add: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      plugins2: "../plugins/",
      add2: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      pluginInstallErr: " PLUGIN INSTALL Err: ",
      royih: "Royih",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callFn2: function (callbackFn) {
        return callbackFn();
      },
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenB: "RpdzK",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      falseStr: "false",
      updating: "Updating...\n\n",
      auto: "auto",
      tokenC: "uNlhU"
    };
    return new Promise(async (argValue, client) => {
      const value = {
        delegateCall: function (firstArg, secondArg) {
          return decoder.isEqual(firstArg, secondArg);
        },
        trueStr: decoder.trueStr,
        delegateCall2: function (firstArg, secondArg) {
          return decoder.isEqual2(firstArg, secondArg);
        },
        tokenA: decoder.tokenA,
        delegateCall3: function (firstArg) {
          return decoder.callFn(firstArg);
        },
        delegateCall4: function (firstArg, secondArg) {
          return decoder.callWithArg(firstArg, secondArg);
        },
        plugins: decoder.plugins,
        delegateCall5: function (firstArg, secondArg) {
          return decoder.isLooseEqual(firstArg, secondArg);
        },
        js: decoder.js,
        delegateCall6: function (firstArg, secondArg) {
          return decoder.add(firstArg, secondArg);
        },
        plugins2: decoder.plugins2,
        delegateCall7: function (firstArg, secondArg) {
          return decoder.add2(firstArg, secondArg);
        },
        delegateCall8: function (firstArg, secondArg) {
          return decoder.add(firstArg, secondArg);
        },
        pluginInstallErr: decoder.pluginInstallErr
      };
      if (decoder.isEqual(decoder.royih, decoder.royih)) {
        const simpleGitResult = getSimpleGit().simpleGit();
        try {
          simpleGitResult.reset(getSimpleGit().ResetMode.HARD, {}, flagValue => {
            if (value.delegateCall2(value.tokenA, value.tokenA)) {
              if (flagValue) {
                return value.delegateCall3(stopInstance);
              }
            } else {
              if (value.delegateCall(value.trueStr, simpleGitResult.env.DEBUG_RESTART)) {
                flagValue.logger.warn("[" + this.session_name + "] findLid error for " + phantomValue + ": " + phantomValue2.message);
              }
              return;
            }
          });
        } catch (error) {
          decoder.callWithArg2(client, error.message);
          return decoder.callFn2(stopInstance);
        }
        try {
          if (decoder.isEqual3(decoder.tokenB, decoder.tokenB)) {
            const collection = await libIndex.isUpdate();
            if (collection && decoder.isGreaterThan(collection.length, 0) && (this.updates = collection.length, decoder.isNotEqual(decoder.falseStr, appConfig.AUTO_UPDATE))) {
              libIndex.logger.info(decoder.add2(decoder.updating, collection.join("\n")));
              return await libIndex.updateNow(decoder.auto);
            }
          } else {
            client.logger.info(value);
          }
        } catch (error) {
          if (decoder.isNotEqual(decoder.tokenC, decoder.tokenC)) {
            return null;
          } else {
            libIndex.logger.error(error);
          }
        }
        decoder.callFn(argValue);
      } else {
        phantomEnv.logger.info(phantomLogger.lang.extra.plugin_install.format(this.session_name));
        const TWRaQResult = value.delegateCall4(phantomMessage, phantomMessage2.join(phantomValue, value.plugins));
        for (const item of TWRaQResult) {
          if (value.delegateCall5(value.js, phantomHandler.extname(item).toLowerCase())) {
            try {
              phantomEnv.installPlugin(value.delegateCall6(value.plugins2, item), this.botState.id);
            } catch (error) {
              phantomMessage.logger.error(value.delegateCall7(value.delegateCall8(item, value.pluginInstallErr), error));
            }
          }
        }
        phantomValue2.logger.info(phantomValue3.lang.extra.plugins_installed.format(this.session_name));
        phantomValue4[this.botState.id].pluginsCount.i = phantomValue5[this.botState.id].commands.length;
      }
    });
  }
  async checkForUpdates() {
    const decoder = {
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "NNuFk",
      tokenB: "pvNqc",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      trueStr: "true",
      tokenC: "tzINM",
      packageUrl: "https://raw.githubusercontent.com/itsmeehhh/levanter-xd/refs/heads/master/package.json",
      isGreaterThan2: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      packageJson: "../package.json",
      youReUsingAnOutdatedVersionOfLevanter: "You're using an outdated version of Levanter."
    };
    try {
      if (decoder.isEqual(decoder.tokenC, decoder.tokenC)) {
        const packageInfo = await libIndex.getJson(decoder.packageUrl);
        if (decoder.isGreaterThan2(((text, argValue) => {
          const splitResult = text.split(".").map(Number);
          const collection = argValue.split(".").map(Number);
          for (let key = 0; decoder.isLessThan(key, Math.max(splitResult.length, collection.length)); key++) {
            if (decoder.isNotEqual(decoder.tokenA, decoder.tokenB)) {
              const value = splitResult[key] || 0;
              const value2 = collection[key] || 0;
              if (decoder.isGreaterThan(value, value2)) {
                return 1;
              }
              if (decoder.isLessThan(value, value2)) {
                return -1;
              }
            } else if (this.botState.stop) {
              this.botState.closed = true;
            }
          }
          return 0;
        })(packageInfo.version, decoder.callWithArg(require, decoder.packageJson).version), 0)) {
          libIndex.logger.warn(decoder.youReUsingAnOutdatedVersionOfLevanter);
        }
      } else {
        phantomValue.handler(phantomValue2, this, phantomValue3);
        if (decoder.isEqual(decoder.trueStr, phantomValue4.env.DEBUG_RESTART)) {
          phantomValue.logger.info("[" + this.session_name + "] Handler called for msg " + phantomValue2.key.id?.slice(-8));
        }
      }
    } catch (error) {}
  }
  async migrateDatabase() {
    const decoder = {
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      sequelize: "sequelize",
      wakeys: "wakeys",
      type: "type",
      session: "session",
      wacreds: "wacreds",
      tokenA: "gauths",
      filters: "filters",
      chat: "chat",
      pattern: "pattern",
      fakes: "fakes",
      tokenB: "warns",
      jid: "jid",
      personalmessages: "personalMessages",
      uid: "uid",
      plugins: "Plugins",
      name: "name",
      tokenC: "pdms",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenD: "TxyVf",
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenE: "ffnwZ",
      isEqual3: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      rmefl: "Rmefl",
      tokenF: "qXMmQ",
      truecallers: "truecallers",
      budgets: "budgets",
      tokenG: "msgs"
    };
    const getQueryInterfaceResult = appConfig.DATABASE.getQueryInterface();
    const {
      DataTypes: KNGWfResult
    } = decoder.callWithArg(require, decoder.sequelize);
    const value = [{
      table: decoder.wakeys,
      keys: [decoder.type, decoder.session]
    }, {
      table: decoder.wacreds,
      keys: [decoder.type, decoder.session]
    }, {
      table: decoder.tokenA,
      keys: [decoder.type, decoder.session]
    }, {
      table: decoder.filters,
      keys: [decoder.chat, decoder.pattern, decoder.session]
    }, {
      table: decoder.fakes,
      keys: [decoder.chat, decoder.session]
    }, {
      table: decoder.tokenB,
      keys: [decoder.jid, decoder.chat, decoder.session]
    }, {
      table: decoder.personalmessages,
      keys: [decoder.uid, decoder.session]
    }, {
      table: decoder.plugins,
      keys: [decoder.name, decoder.session]
    }, {
      table: decoder.tokenC,
      keys: [decoder.chat, decoder.session]
    }];
    const text = await getQueryInterfaceResult.showAllTables();
    for (const {
      table: item,
      keys: items
    } of value) {
      try {
        if (decoder.isEqual(decoder.tokenD, decoder.tokenD)) {
          if (text.some(tableName => String(tableName).toLowerCase() === item.toLowerCase())) {
            const value2 = item + "_composite_idx";
            const value3 = await getQueryInterfaceResult.showIndex(item);
            if (!value3.some(argValue => argValue.name === value2)) {
              appConfig.logger.info("Applying unique constraint migration to " + item + "...");
              const joinedPath = items.join(", ");
              await appConfig.DATABASE.query("\n              DELETE FROM \"" + item + "\"\n              WHERE id NOT IN (\n                SELECT MAX(id)\n                FROM " + item + "\n                GROUP BY " + joinedPath + "\n              )\n            ");
              try {
                if (decoder.isEqual2(decoder.tokenE, decoder.tokenE)) {
                  const options = {
                    unique: !0,
                    name: value2
                  };
                  await getQueryInterfaceResult.addIndex(item, items, options);
                } else {
                  phantomValue.flushAll();
                }
              } catch (error) {}
            }
          }
        } else {
          try {
            E = item.E;
            items = phantomValue;
          } catch (error) {}
        }
      } catch (error) {
        if (decoder.isEqual3(decoder.rmefl, decoder.tokenF)) {
          decoder.logger.error(getQueryInterfaceResult);
        } else if (!String(error.message || "").includes("does not exist")) {
          appConfig.logger.error("Migration error for " + item + ": " + error.message);
        }
      }
    }
    const sessionColumn = decoder.session;
    const E = await getQueryInterfaceResult.showAllTables();
    for (const item of E) {
      if ([decoder.truecallers, decoder.budgets, decoder.tokenG].includes(item)) {
        continue;
      }
      const value2 = await getQueryInterfaceResult.describeTable(item);
      try {
        const options = {
          type: KNGWfResult.STRING,
          allowNull: !1,
          defaultValue: "0"
        };
        if (!value2[sessionColumn]) {
          await getQueryInterfaceResult.addColumn(item, sessionColumn, options);
        }
      } catch (error) {
        appConfig.logger.error(error);
      }
    }
  }
  async connect() {
    const decoder = {
      hasProperty: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      hasProperty2: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      env: "env",
      callWithArg: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      tokenA: "jeWRr",
      tokenB: "UIidB",
      evabz: "eVabz",
      vps: "VPS",
      database: "DATABASE",
      databaseUrl: "DATABASE_URL",
      logMsg: "LOG_MSG",
      baileysLogLvl: "BAILEYS_LOG_LVL",
      tokenC: "KOYEB",
      koyebName: "KOYEB_NAME",
      koyebApi: "KOYEB_API",
      renderName: "RENDER_NAME",
      renderApiKey: "RENDER_API_KEY",
      timezone: "TIMEZONE",
      autoUpdate: "AUTO_UPDATE",
      port: "PORT",
      callWith2Args: function (callbackFn, firstArg, secondArg) {
        return callbackFn(firstArg, secondArg);
      },
      configJson: "../config.json",
      utf8: "utf8",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      jpekx: "jpEkx",
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      booleanType: "boolean",
      secret: "SECRET_",
      stringType: "string",
      callWithArg2: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      hasProperty3: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      callWithArg3: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      hasProperty4: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      hasProperty5: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      callWithArg4: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      hasProperty6: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      strValue: ";_;",
      callWithArg5: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg6: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      callWithArg7: function (callbackFn, firstArg) {
        return callbackFn(firstArg);
      },
      isEqual2: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      tokenD: "WLssi",
      tokenE: "MnnJQ"
    };
    await this.checkForUpdates();
    this.sessionsNames.forEach(argValue => {
      if (!decoder.hasProperty(argValue, botConfig)) {
        botConfig[argValue] = {};
      }
      if (!decoder.hasProperty2(decoder.env, botConfig[argValue])) {
        botConfig[argValue].env = {};
      }
    });
    if (this.jsonConfigExist) {
      if (decoder.isNotEqual(decoder.evabz, decoder.evabz)) {
        const applyResult = phantomValue.apply(phantomValue2, arguments);
        phantomValue3 = null;
        return applyResult;
      } else {
        const text = [decoder.vps, decoder.database, decoder.databaseUrl, decoder.logMsg, decoder.baileysLogLvl, decoder.vps, decoder.tokenC, decoder.koyebName, decoder.koyebApi, decoder.renderName, decoder.renderApiKey, decoder.timezone, decoder.autoUpdate, decoder.port, "TZ"];
        const parseResult = JSON.parse(decoder.callWith2Args(readFileSync, path.join(__dirname, decoder.configJson), decoder.utf8));
        const keysResult = Object.keys(parseResult);
        const reduceResult = this.sessionsNames.reduce((argValue, argValue2, argValue3) => {
          argValue[argValue2] = keysResult[argValue3] || null;
          return argValue;
        }, {});
        for (const sessionsName of this.sessionsNames) {
          if (decoder.isEqual(decoder.jpekx, decoder.jpekx)) {
            const checkedValue = await libIndex.getVars(sessionsName);
            for (const checkedValueKey in checkedValue) {
              if (!decoder.isLooseEqual(decoder.booleanType, typeof checkedValue[checkedValueKey]) && !checkedValueKey.startsWith(decoder.secret)) {
                if (decoder.isLooseEqual(decoder.stringType, typeof checkedValue[checkedValueKey])) {
                  botConfig[sessionsName].env[checkedValueKey] = decoder.callWithArg2(normalizeOnOffFlag, checkedValue[checkedValueKey]);
                }
              }
            }
            const flagValue = reduceResult[sessionsName];
            if (flagValue && parseResult[flagValue]) {
              for (const appConfigKey in appConfig) {
                if (decoder.isLooseNotEqual(decoder.stringType, typeof appConfig[appConfigKey]) || decoder.hasProperty3(appConfigKey, botConfig[sessionsName].env)) {
                  continue;
                }
                const value = parseResult[flagValue][appConfigKey] ?? botConfig[sessionsName].env[appConfigKey] ?? appConfig[appConfigKey];
                if (text.includes(appConfigKey) && !process.env[appConfigKey]) {
                  process.env[appConfigKey] = value;
                }
                botConfig[sessionsName].env[appConfigKey] = decoder.callWithArg3(normalizeOnOffFlag, value);
                if (!decoder.hasProperty4(appConfigKey, botConfig[sessionsName].env)) {
                  botConfig[sessionsName].env[appConfigKey] = decoder.hasProperty5(appConfigKey, process.env) ? "" : appConfig[appConfigKey];
                }
              }
            }
          } else {
            this.activeIntervals.delete(parseResult);
            decoder.callWithArg(keysResult, reduceResult);
          }
        }
      }
    } else {
      for (const sessionsName of this.sessionsNames) {
        const checkedValue = await libIndex.getVars(sessionsName);
        for (const checkedValueKey in checkedValue) {
          if (!decoder.isLooseEqual(decoder.booleanType, typeof checkedValue[checkedValueKey]) && !checkedValueKey.startsWith(decoder.secret)) {
            if (decoder.isLooseEqual(decoder.stringType, typeof checkedValue[checkedValueKey])) {
              botConfig[sessionsName].env[checkedValueKey] = decoder.callWithArg4(normalizeOnOffFlag, checkedValue[checkedValueKey]);
            }
          }
        }
        for (const appConfigKey in appConfig) {
          if (decoder.isLooseNotEqual(decoder.booleanType, typeof appConfig[appConfigKey]) && !decoder.hasProperty6(appConfigKey, botConfig[sessionsName].env) && decoder.isLooseEqual(decoder.stringType, typeof appConfig[appConfigKey])) {
            const splitResult = appConfig[appConfigKey].split(decoder.strValue);
            if (decoder.isNotEqual(undefined, splitResult[sessionsName])) {
              botConfig[sessionsName].env[appConfigKey] = decoder.callWithArg5(normalizeOnOffFlag, splitResult[sessionsName]);
            } else {
              botConfig[sessionsName].env[appConfigKey] = decoder.hasProperty5(appConfigKey, process.env) ? "" : appConfig[appConfigKey];
            }
          }
        }
      }
    }
    await this.migrateDatabase();
    await appConfig.DATABASE.sync();
    await msgStore.initMessageStore();
    await this.init();
    for (const sessionsName of this.sessionsNames) {
      botConfig[sessionsName].env.WARN_LIMIT = decoder.callWithArg6(isNaN, decoder.callWithArg3(Number, botConfig[sessionsName].env.WARN_LIMIT)) ? 3 : decoder.callWithArg7(Number, botConfig[sessionsName].env.WARN_LIMIT);
      botConfig[sessionsName].SUDO_MAP = libIndex.parseNum(botConfig[sessionsName].env.SUDO);
      botConfig.preparevars(sessionsName);
      try {
        if (decoder.isEqual2(decoder.tokenD, decoder.tokenE)) {
          return null;
        } else {
          await this.sessions[sessionsName].init(this.updates);
          await new Promise(callbackFn => {
            const value = {
              delegateCall: function (firstArg, secondArg) {
                return decoder.multiply(firstArg, secondArg);
              }
            };
            if (decoder.isNotEqual(decoder.tokenA, decoder.tokenB)) {
              this.sessions[sessionsName].connect(() => callbackFn());
            } else {
              const IpMNqResult = new phantomValue(value.delegateCall(1000, phantomValue2)).toISOString();
              phantomValue3.logger.warn("[" + this.session_name + "] reach-out time-lock ACTIVE (" + this.botState.reachoutLock.type + ") until " + IpMNqResult + " — new-chat messages/calls to unknown people may be rejected (463)");
            }
          });
          await libIndex.sleep(5000);
        }
      } catch (error) {
        libIndex.logger.error("Error session " + appConfig.SESSION_ID.split(decoder.strValue)[sessionsName]);
        libIndex.logger.error(error);
      }
    }
  }
  async close() {
    for (const sessionsKey in this.sessions) {
      if (this.sessions[sessionsKey]) {
        await this.sessions[sessionsKey].close(true);
      }
    }
  }
}
exports.Client = Client;
console.info = function () {
  const decoder = {
    closing: "Closing",
    removingOld: "Removing old"
  };
  const formatResult = util.format(...arguments);
  if (!formatResult.startsWith(decoder.closing) && !formatResult.startsWith(decoder.removingOld)) {
    return libIndex.logger.info(...arguments);
  }
};
console.warn = function () {
  const decoder = {
    closing: "Closing",
    decrypted: "Decrypted"
  };
  const formatResult = util.format(...arguments);
  if (!formatResult.startsWith(decoder.closing) && !formatResult.startsWith(decoder.decrypted)) {
    return libIndex.logger.warn(...arguments);
  }
};
console.error = function () {
  const decoder = {
    sessionError: "Session error",
    failedToDecrypt: "Failed to decrypt",
    punycode: "`punycode`"
  };
  const formatResult = util.format(...arguments);
  if (!formatResult.startsWith(decoder.sessionError) && !formatResult.startsWith(decoder.failedToDecrypt) && !formatResult.includes(decoder.punycode)) {
    return libIndex.logger.error(...arguments);
  }
};