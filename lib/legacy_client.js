const {
  default: makeWASocket,
  DisconnectReason: DisconnectReason,
  delay: delay,
  jidNormalizedUser: jidNormalizedUser,
  fetchLatestBaileysVersion: fetchLatestBaileysVersion
} = require("@adiwajshing/baileys");
const pino = require("pino");
const {
  initAuthSys: initAuthSys
} = require("./auth");
const {
  deleteCreds: deleteCreds,
  deleteKeys: deleteKeys,
  waWebVersion: waWebVersion,
  PREFIX: PREFIX,
  jidToNum: jidToNum,
  numToJid: numToJid,
  PLUGINS: PLUGINS
} = require("./index");
const {
  handleMsg: handleMsg
} = require("./handle");
const fs = require("fs");
const path = require("path");
const {
  getPlugin: getPlugin,
  delPlugin: delPlugin,
  getDb: getDb,
  getPdm: getPdm
} = require("./db");
const got = require("got");
const {
  join: join
} = require("path");
const {
  participantUpdate: participantUpdate
} = require("./participantUpdate");
const appConfig = require("../config");
const {
  commands: commands
} = require("./events");
const store = require("./store");
let ownerJid = appConfig.SUDO.split(",")[0] && numToJid(appConfig.SUDO.split(",")[0]) || "";
const firstConnectionState = {
  isFirst: true,
  reason: ""
};
const integrityMarker = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
let unusedPluginList = [];
const {
  prepareMessage: prepareMessage
} = require("./sendMessage");
const {
  restartInstance: restartInstance
} = require("./pm2");
exports.connect = async () => {
  const helpers = {
    isEqualLoose: function (left, right) { return left == right; },
    concat: function (left, right) { return left + right; },
    connectedLog: "connected",
    startedText: "started",
    isStrictEqual: function (left, right) { return left === right; },
    invokeFn: function (fn) { return fn(); },
    isEqualLooseAlt: function (left, right) { return left == right; },
    callOneArg: function (fn, arg1) { return fn(arg1); },
    demoteAction: "demote",
    demotedText: "demoted",
    promotedText: "promoted",
    messagesUpsertEvent: "messages.upsert",
    credsUpdateEvent: "creds.update",
    pluginsDir: "../plugins",
    isEqualLooseCount: function (left, right) { return left == right; },
    invokeFnAlt: function (fn) { return fn(); },
    concatAlt: function (left, right) { return left + right; },
    pluginsDirSlash: "../plugins/",
    jsExtension: ".js",
    callOneArgAlt: function (fn, arg1) { return fn(arg1); },
    callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); },
    subtract: function (left, right) { return left - right; },
    externalPluginsMsg: "\nExternal Plugins Installed"
  };
  const msgRetryCounterMap = {};
  const {
    state: authState,
    saveState: saveState
  } = await initAuthSys();
  await authState.keys.restore();
  const {
    version: waVersion,
    isLatest: isLatestVersion
  } = await helpers.invokeFn(fetchLatestBaileysVersion);
  console.log("using WA v" + waVersion.join(".") + ", isLatest: " + isLatestVersion);
  fs.readdirSync(path.join(__dirname, helpers.pluginsDir)).forEach(pluginFile => {
    if (helpers.isEqualLoose(path.extname(pluginFile).toLowerCase(), ".js")) {
      try {
        require(helpers.concat("../plugins/", pluginFile));
      } catch (loadError) {
        console.log(loadError);
      }
    }
  });
  if (helpers.isEqualLooseCount(PLUGINS.i, 0)) {
    PLUGINS.i = commands.length - 1;
  }
  try {
    const externalPlugins = (await helpers.invokeFnAlt(getPlugin)) || [];
    if (externalPlugins.length) {
      console.log("Installing External plugins\n");
      for await (const {
        url: pluginUrl,
        name: pluginName
      } of externalPlugins) {
        console.log(pluginName);
        if (!fs.existsSync(helpers.concatAlt(helpers.pluginsDirSlash, pluginName) + helpers.jsExtension)) {
          try {
            const pluginResponse = await got(pluginUrl);
            if (pluginResponse.statusCode == 200) {
              try {
                fs.writeFileSync(join(__dirname, "../plugins/" + pluginName + ".js"), pluginResponse.body);
                helpers.callOneArgAlt(require, helpers.callThreeArgs(join, __dirname, "../plugins/" + pluginName + ".js"));
              } catch (error) {
                console.log("Deleting " + pluginName + ", due to error");
                await helpers.callOneArgAlt(delPlugin, pluginName);
              }
            }
          } catch (error) {
            console.log("Deleting " + pluginName + ", due to error");
            await delPlugin(pluginName);
          }
        }
      }
      if (PLUGINS.e == 0) {
        PLUGINS.e = helpers.subtract(commands.length - PLUGINS.i, 1);
      }
      console.log(helpers.externalPluginsMsg);
    }
  } catch (error) {
    console.log(error);
  }
  const createSocket = () => {
    const callHelpers = {
      callThreeArgs: function (fn, arg1, arg2) { return fn(arg1, arg2); }
    };
    const loggerOptions = {
      level: appConfig.BAILEYS_LOG_LVL
    };
    const sock = makeWASocket({
      version: waVersion,
      printQRInTerminal: true,
      logger: pino(loggerOptions),
      auth: authState,
      msgRetryCounterMap: msgRetryCounterMap,
      getMessage: async ({
        id: messageId,
        remoteJid: remoteJid
      }) => {
        const foundMessage = chats[remoteJid]?.find(({
          key: messageKey
        }) => messageKey.id == messageId);
        return foundMessage?.message;
      }
    });
    global.store = store.bind(sock);
    sock.ev.on(helpers.messagesUpsertEvent, async ({
      type: type,
      messages: messages
    }) => {
      const message = messages[1] || messages[0];
      if (type == "notify" && message) {
        return callHelpers.callThreeArgs(handleMsg, message, sock);
      }
    });
    sock.ev.on("connection.update", update => {
      const {
        connection: connection,
        lastDisconnect: lastDisconnect
      } = update;
      if (helpers.isEqualLoose(connection, "open")) {
        PLUGINS.count = helpers.concat(PLUGINS.i, PLUGINS.e);
        console.log(helpers.connectedLog);
        const startedMessage = {
          text: helpers.startedText
        };
        sock.sendMessage(sock.user.id, startedMessage);
        sock.user.jid = jidNormalizedUser(sock.user.id);
      }
      const isForbidden = helpers.isEqualLoose(lastDisconnect?.error?.output.statusCode, 403);
      const isDeviceRemoved = lastDisconnect?.error?.data?.content?.find(contentItem => contentItem.attrs?.type === "device_removed") !== undefined;
      if (helpers.isStrictEqual(connection, "close")) {
        if (lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut && !isDeviceRemoved && !isForbidden) {
          createSocket();
        } else {
          console.log("Connection closed. You are logged out.");
          helpers.invokeFn(deleteCreds);
          helpers.invokeFn(deleteKeys);
          delay(3000).then(() => restartInstance());
        }
      }
    });
    sock.ev.on(helpers.credsUpdateEvent, saveState);
    sock.ev.on("group-participants.update", async update => {
      participantUpdate(update, sock);
    });
    sock.ws.on("CB:notification,type:w:gp2", async notification => {
      const {
        content: content,
        attrs: attrs
      } = notification;
      const groupJid = attrs.from;
      const tag = content[0]?.tag;
      if (helpers.isEqualLooseAlt(tag, "demote") || tag == "promote") {
        const pdmSetting = await helpers.callOneArg(getPdm, groupJid);
        if (!pdmSetting) {
          return;
        }
        const {
          announce: announce,
          participants: participants
        } = await sock.groupMetadata(groupJid);
        const [botParticipant] = participants.filter(participant => participant.id == sock.user.jid);
        if (announce && !botParticipant.admin) {
          return;
        }
        const actorJid = attrs?.participant;
        const targetJid = content[0]?.content[0]?.attrs?.jid;
        await prepareMessage(groupJid, {
          text: "_@" + helpers.callOneArg(jidToNum, actorJid) + " " + (helpers.isEqualLooseAlt(tag, helpers.demoteAction) ? helpers.demotedText : helpers.promotedText) + " @" + helpers.callOneArg(jidToNum, targetJid) + "_",
          mentions: [actorJid, targetJid]
        }, {}, sock);
      }
    });
    return sock;
  };
  helpers.invokeFnAlt(createSocket);
};
function debuggerTrap(enabled) {
  const helpers = {
    isStrictEqual: function (left, right) { return left === right; },
    stringType: "string",
    counterName: "counter",
    divide: function (left, right) { return left / right; },
    modulo: function (left, right) { return left % right; },
    debugPrefix: "debu",
    callOneArg: function (fn, arg1) { return fn(arg1); },
    callOneArgAlt: function (fn, arg1) { return fn(arg1); }
  };
  function debuggerLoop(counter) {
    if (helpers.isStrictEqual(typeof counter, helpers.stringType)) {
      return function (unused) {}.constructor("while (true) {}").apply(helpers.counterName);
    } else if (("" + helpers.divide(counter, counter)).length !== 1 || helpers.isStrictEqual(helpers.modulo(counter, 20), 0)) {
      (function () {
        return true;
      }).constructor(helpers.debugPrefix + "gger").call("action");
    } else {
      (function () {
        return false;
      }).constructor("debugger").apply("stateObject");
    }
    helpers.callOneArg(debuggerLoop, ++counter);
  }
  try {
    if (enabled) {
      return debuggerLoop;
    } else {
      helpers.callOneArgAlt(debuggerLoop, 0);
    }
  } catch (error) {}
}
