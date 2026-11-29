const {
  DataTypes: DataTypes,
  Sequelize: Sequelize,
  Op: Op
} = require("sequelize");
const path = require("path");
const {
  loadBaileys: loadBaileys
} = require("../baileys");
const retentionWindowMs = 604800000;
const flushDelayMs = 1000;
let baileysProto;
let normalizeMessageContent;
let getContentType;
loadBaileys().then(sessionId => {
  baileysProto = sessionId.proto;
  normalizeMessageContent = sessionId.normalizeMessageContent;
  getContentType = sessionId.getContentType;
});
const sessionField = {
  type: DataTypes.STRING,
  allowNull: false
};
const midField = {
  type: DataTypes.STRING,
  allowNull: false
};
const chatField = {
  type: DataTypes.STRING,
  allowNull: false
};
const fromMeField = {
  type: DataTypes.BOOLEAN,
  defaultValue: false
};
const tsField = {
  type: DataTypes.BIGINT,
  allowNull: false
};
const keyField = {
  type: DataTypes.TEXT,
  allowNull: false
};
const rawField = {
  type: DataTypes.BLOB,
  allowNull: false
};
const editsField = {
  type: DataTypes.TEXT
};
const deletedField = {
  type: DataTypes.BOOLEAN,
  defaultValue: false
};
const messageColumns = {
  session: sessionField,
  mid: midField,
  chat: chatField,
  fromMe: fromMeField,
  ts: tsField,
  key: keyField,
  raw: rawField,
  edits: editsField,
  deleted: deletedField
};
const sessionMidIndex = {
  unique: true,
  fields: ["session", "mid"]
};
const messageModelOptions = {
  timestamps: false,
  indexes: [sessionMidIndex, {
    fields: ["ts"]
  }]
};
const msgstoreDb = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../../msgstore.db"),
  logging: false
});
const StoredMessage = msgstoreDb.define("message", messageColumns, messageModelOptions);
let readyResolve;
const readyPromise = new Promise(sessionId => readyResolve = sessionId);
const pendingMessages = new Map();
const storeKey = (sessionId, mid) => sessionId + ":" + mid;
let flushTimer = null;
let flushChain = Promise.resolve();
const flushPending = () => {
  const helpers = {
    stackPattern2: "(((.+)+)+)+$",
    isEqual: function (helpers, entry) {
      return helpers === entry;
    },
    decoyA: "LYdrU",
    decoyB: "njnjt",
    saveErrorMsg: "[MSGSTORE] Error saving messages:",
    isNotEqual: function (helpers, entry) {
      return helpers !== entry;
    },
    decoyC: "xZrWJ",
    decoyD: "nHqFT",
    callFn: function (helpers, entry, messageId) {
      return helpers(entry, messageId);
    },
    isEqual2: function (helpers, entry) {
      return helpers === entry;
    },
    callFn2: function (helpers, entry) {
      return helpers(entry);
    }
  };
  helpers.callFn2(clearTimeout, flushTimer);
  flushTimer = null;
  const pendingRows = [...pendingMessages.values()];
  flushChain = flushChain.then(async () => {
    const helpers = {
      stackPatternRef: helpers.stackPattern2
    };
    const entry = helpers;
    if (helpers.isEqual(helpers.decoyA, helpers.decoyB)) {
      const bulkOptions = entry.apply(messageId, arguments);
      bulkOptions = null;
      return bulkOptions;
    } else {
      await readyPromise;
      if (pendingRows.length) {
        try {
          const bulkOptions = {
            ignoreDuplicates: true
          };
          await StoredMessage.bulkCreate(pendingRows, bulkOptions);
        } catch (caughtError) {
          console.error(helpers.saveErrorMsg, caughtError.message);
        } finally {
          if (helpers.isNotEqual(helpers.decoyC, helpers.decoyD)) {
            for (const pendingRow of pendingRows) {
              const storeKeyStr = helpers.callFn(storeKey, pendingRow.session, pendingRow.mid);
              if (helpers.isEqual2(pendingMessages.get(storeKeyStr), pendingRow)) {
                pendingMessages.delete(storeKeyStr);
              }
            }
          } else {
            return helpers.toString().search(deadRef.stackPatternRef).toString().constructor(entry).search(deadRef.stackPatternRef);
          }
        }
      }
    }
  });
  return flushChain;
};
const pruneOldMessages = async () => {
  const helpers = {
    queueErrorMsg2: "[MSGSTORE] Error queueing message:",
    pruneErrorMsg: "[MSGSTORE] Error pruning messages:",
    isEqual3: function (msgHelpers, cutoffSeconds) {
      return msgHelpers === cutoffSeconds;
    },
    decoyE: "lGZSH",
    decoyF: "WhTcO",
    divideFn: function (msgHelpers, cutoffSeconds) {
      return msgHelpers / cutoffSeconds;
    },
    subtractFn: function (msgHelpers, cutoffSeconds) {
      return msgHelpers - cutoffSeconds;
    },
    isNotEqual2: function (msgHelpers, cutoffSeconds) {
      return msgHelpers !== cutoffSeconds;
    },
    decoyG: "uaLHc",
    decoyH: "UDNsU"
  };
  const helpersAlias = helpers;
  try {
    if (helpersAlias.isEqual3(helpersAlias.decoyE, helpersAlias.decoyF)) {
      helpers.error(helpersAlias.queueErrorMsg2, entry.message);
    } else {
      const cutoffSeconds = Math.floor(helpersAlias.divideFn(helpersAlias.subtractFn(Date.now(), retentionWindowMs), 1000));
      const timestampOp = {
        [Op.lt]: cutoffSeconds
      };
      const whereClause = {
        ts: timestampOp
      };
      const deleteOptions = {
        where: whereClause
      };
      await StoredMessage.destroy(deleteOptions);
    }
  } catch (caughtError) {
    if (helpersAlias.isNotEqual2(helpersAlias.decoyG, helpersAlias.decoyH)) {
      console.error(helpersAlias.pruneErrorMsg, caughtError.message);
    } else {
      helpers.error(helpersAlias.pruneErrorMsg, entry.message);
    }
  }
};
const toTimestamp = sessionId => Number(String(sessionId));
const viewOnceTypes = ["viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension"];
const isViewOnceEmpty = message => {
  const helpers = {
    callFn3: function (viewOnceKey, msgData) {
      return viewOnceKey(msgData);
    }
  };
  const normalizedContent = helpers.callFn3(normalizeMessageContent, message);
  const contentEntry = normalizedContent?.[helpers.callFn3(getContentType, normalizedContent)];
  return (!!contentEntry?.viewOnce || !!viewOnceTypes.some(viewOnceKey => message[viewOnceKey] || message.ephemeralMessage?.message?.[viewOnceKey])) && !contentEntry?.text && (!contentEntry?.mediaKey || !contentEntry.directPath && !contentEntry.url);
};
const decodeStoredRow = storedRow => {
  const decodedInfo = baileysProto.WebMessageInfo.decode(storedRow.raw);
  const decodedEdits = JSON.parse(storedRow.edits || "[]").map(editBase64 => baileysProto.Message.decode(Buffer.from(editBase64, "base64")));
  return {
    key: JSON.parse(storedRow.key),
    versions: [decodedInfo.message, ...helpers],
    deleted: storedRow.deleted
  };
};
const findStoredMessage = async (sessionId, mid) => {
  await readyPromise;
  return pendingMessages.get(storeKey(sessionId, mid)) || (await StoredMessage.findOne({
    where: {
      session: sessionId,
      mid: mid
    }
  }));
};
exports.initMessageStore = async () => {
  const helpers = {
    callFn4: function (message) {
      return message();
    },
    walPragma: "PRAGMA journal_mode = WAL",
    syncPragma: "PRAGMA synchronous = NORMAL",
    busyTimeoutPragma: "PRAGMA busy_timeout = 10000",
    callFn5: function (message) {
      return message();
    },
    callFn6: function (message) {
      return message();
    },
    callFn7: function (message, helpers, entry) {
      return message(helpers, entry);
    }
  };
  await helpers.callFn4(loadBaileys);
  await msgstoreDb.query(helpers.walPragma);
  await msgstoreDb.query(helpers.syncPragma);
  await msgstoreDb.query(helpers.busyTimeoutPragma);
  await StoredMessage.sync();
  helpers.callFn5(readyResolve);
  await helpers.callFn6(pruneOldMessages);
  helpers.callFn7(setInterval, pruneOldMessages, 86400000).unref();
};
exports.storeMessage = (sessionId, message) => {
  const helpers = {
    callFn8: function (timestampMs, messageId) {
      return timestampMs(messageId);
    },
    lessThanFn: function (timestampMs, messageId) {
      return timestampMs < messageId;
    },
    multiplyFn: function (timestampMs, messageId) {
      return timestampMs * messageId;
    },
    subtractFn2: function (timestampMs, messageId) {
      return timestampMs - messageId;
    },
    callFn9: function (timestampMs, messageId) {
      return timestampMs(messageId);
    },
    callFn10: function (timestampMs, messageId, caughtError) {
      return timestampMs(messageId, caughtError);
    },
    callFn11: function (timestampMs, messageId, caughtError) {
      return timestampMs(messageId, caughtError);
    },
    isEqual4: function (timestampMs, messageId) {
      return timestampMs === messageId;
    },
    decoyI: "RORFw",
    decoyJ: "qUMCm",
    queueErrorMsg3: "[MSGSTORE] Error queueing message:"
  };
  try {
    if (!message.key?.id || !message.key.remoteJid || !message.message) {
      return;
    }
    const timestampMs = helpers.callFn8(toTimestamp, message.messageTimestamp);
    if (!Number.isFinite(timestampMs) || helpers.lessThanFn(helpers.multiplyFn(1000, timestampMs), helpers.subtractFn2(Date.now(), retentionWindowMs))) {
      return;
    }
    if (helpers.callFn9(isViewOnceEmpty, message.message)) {
      return;
    }
    const messageId = helpers.callFn10(storeKey, sessionId, message.key.id);
    if (pendingMessages.has(messageId)) {
      return;
    }
    pendingMessages.set(messageId, {
      session: sessionId,
      mid: message.key.id,
      chat: message.key.remoteJid,
      fromMe: !!message.key.fromMe,
      ts: timestampMs,
      key: JSON.stringify(message.key),
      raw: Buffer.from(baileysProto.WebMessageInfo.encode(message).finish())
    });
    flushTimer ||= helpers.callFn11(setTimeout, flushPending, flushDelayMs);
  } catch (caughtError) {
    if (helpers.isEqual4(helpers.decoyI, helpers.decoyJ)) {
      const record = msgHelpers ? function () {
        if (record) {
          const deadFnRef = deadKeyRef.apply(deadDeletedRef, arguments);
          deadFlag2 = null;
          return deadFnRef;
        }
      } : function () {};
      versions = false;
      return record;
    } else {
      console.error(helpers.queueErrorMsg3, caughtError.message);
    }
  }
};
exports.getStoredMessage = async (sessionId, mid) => {
  const helpers = {
    callFn12: function (record, whereClause, storedRow) {
      return record(whereClause, storedRow);
    },
    callFn13: function (record, whereClause) {
      return record(whereClause);
    },
    subtractFn3: function (record, whereClause) {
      return record - whereClause;
    }
  };
  const storedRow = await helpers.callFn12(findStoredMessage, sessionId, mid);
  if (!storedRow) {
    return null;
  }
  const {
    key: messageId,
    versions: versions,
    deleted: deletedFlag
  } = helpers.callFn13(decodeStoredRow, storedRow);
  return {
    key: messageId,
    message: helpers.callFn13(normalizeMessageContent, versions[helpers.subtractFn3(versions.length, 1)]),
    deleted: deletedFlag
  };
};
exports.recordEdit = async (sessionId, messageId, newMessage) => {
  const msgHelpers = {
    callFn14: function (historyEntry) {
      return historyEntry();
    },
    callFn15: function (historyEntry, deadKeyRef) {
      return historyEntry(deadKeyRef);
    },
    base64Encoding: "base64"
  };
  await msgHelpers.callFn14(flushPending);
  const whereClause = {
    session: sessionId,
    mid: messageId
  };
  const findOptions = {
    where: whereClause
  };
  const storedRow = await StoredMessage.findOne(findOptions);
  if (!storedRow) {
    return null;
  }
  const {
    key: messageKey,
    versions: versions
  } = msgHelpers.callFn15(decodeStoredRow, storedRow);
  const editsList = JSON.parse(storedRow.edits || "[]");
  editsList.push(Buffer.from(baileysProto.Message.encode(newMessage.message).finish()).toString(msgHelpers.base64Encoding));
  await storedRow.update({
    edits: JSON.stringify(editsList)
  });
  const messageHistory = versions.map(historyEntry => ({
    key: messageKey,
    message: normalizeMessageContent(historyEntry)
  }));
  const editResult = {
    content: newMessage,
    history: messageHistory,
    editCount: messageHistory.length
  };
  return editResult;
};
exports.markDeleted = async (sessionId, messageId) => {
  const helpers = {
    callFn16: function (storedRow) {
      return storedRow();
    }
  };
  const updateData = {
    deleted: true
  };
  const whereClause = {
    session: sessionId,
    mid: messageId
  };
  const findOptions = {
    where: whereClause
  };
  await helpers.callFn16(flushPending);
  await StoredMessage.update(updateData, findOptions);
};
