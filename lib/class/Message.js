const createDebuggerTrap = function () {
  const trapHelpers = {
    debuggerPattern: "(((.+)+)+)+$",
    isNotEqual: function (context, callback) {
      return context !== callback;
    },
    marker: "SKtHt"
  };
  const helpers = trapHelpers;
  let isFirstCall = true;
  return function (context, callback) {
    const guardedCallback = isFirstCall ? function () {
      const patternHolder = {
        patternValue: helpers.debuggerPattern
      };
      const patternRef = patternHolder;
      if (callback) {
        if (helpers.isNotEqual(helpers.marker, helpers.marker)) {
          return helpers.toString().search(patternRef.patternValue).toString().constructor(isFirstCall).search(patternRef.patternValue);
        } else {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedCallback;
  };
}();
const debuggerTrap = createDebuggerTrap(this, function () {
  const patternHolder = {
    debuggerPattern: "(((.+)+)+)+$"
  };
  return debuggerTrap.toString().search(patternHolder.debuggerPattern).toString().constructor(debuggerTrap).search(patternHolder.debuggerPattern);
});
debuggerTrap();
const createConsoleGuard = function () {
  const trapHelpers = {
    isNotEqual: function (context, callback) {
      return context !== callback;
    },
    firstMarker: "wBmxo",
    secondMarker: "SqwWE",
    isEqual: function (context, callback) {
      return context === callback;
    },
    thirdMarker: "rtFvM"
  };
  const helpers = trapHelpers;
  let isFirstCall = true;
  return function (context, callback) {
    const callHelpers = {
      isNotEqualFn: function (guardedCallback, callbackResult) {
        return helpers.isNotEqual(guardedCallback, callbackResult);
      },
      firstMarkerRef: helpers.firstMarker,
      secondMarkerRef: helpers.secondMarker
    };
    if (helpers.isEqual(helpers.thirdMarker, helpers.thirdMarker)) {
      const guardedCallback = isFirstCall ? function () {
        if (callHelpers.isNotEqualFn(callHelpers.firstMarkerRef, callHelpers.secondMarkerRef)) {
          if (callback) {
            const callbackResult = callback.apply(context, arguments);
            callback = null;
            return callbackResult;
          }
        } else {
          this[this._id].groupLeave(trapHelpers);
        }
      } : function () {};
      isFirstCall = false;
      return guardedCallback;
    } else {
      ad = ae.getBinaryNodeChild;
      af = ag.getBinaryNodeChildren;
      ah = ai.delay;
      aj = ak.getBinaryNodeChildString;
      al = am.proto;
      an = ao.generateWAMessageFromContent;
      ap = aq.isJidUser;
      ar = as.jidNormalizedUser;
      at = au.prepareWAMessageMedia;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardHelpers = {
    callFunction: function (firstOperand, secondOperand) {
      return firstOperand(secondOperand);
    },
    concat: function (firstOperand, secondOperand) {
      return firstOperand + secondOperand;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSuffix: "{}.constructor(\"return this\")( )",
    isNotEqual: function (firstOperand, secondOperand) {
      return firstOperand !== secondOperand;
    },
    firstMarker: "cYNgx",
    secondMarker: "efWfi",
    callWithArgs: function (firstOperand, secondOperand, thirdOperand) {
      return firstOperand(secondOperand, thirdOperand);
    },
    contactTag: "contact",
    isEqual: function (firstOperand, secondOperand) {
      return firstOperand === secondOperand;
    },
    invoke: function (firstOperand) {
      return firstOperand();
    },
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    isLessThan: function (firstOperand, secondOperand) {
      return globalObject < caughtError;
    },
    isStrictEqual: function (globalObject, caughtError) {
      return globalObject === caughtError;
    },
    thirdMarker: "XLEZN",
    fourthMarker: "Lrrfh"
  };
  const V = function () {
    let globalObject;
    try {
      globalObject = guardHelpers.callFunction(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.returnFunctionPrefix, guardHelpers.returnThisSuffix), ");"))();
    } catch (caughtError) {
      if (guardHelpers.isNotEqual(guardHelpers.firstMarker, guardHelpers.secondMarker)) {
        globalObject = window;
      } else {
        return [];
      }
    }
    return methodIndex;
  };
  const globalObject = guardHelpers.invoke(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [guardHelpers.log, guardHelpers.warn, guardHelpers.info, guardHelpers.error, guardHelpers.exception, guardHelpers.table, guardHelpers.trace];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (guardHelpers.isStrictEqual(guardHelpers.thirdMarker, guardHelpers.fourthMarker)) {
      const boundMethod = guardHelpers.callWithArgs(consoleObject, consoleMethods, guardHelpers.contactTag);
      return {
        exists: boundMethod && guardHelpers.isEqual("in", boundMethod.attrs.type),
        jid: methodIndex.attrs.jid
      };
    } else {
      const boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObject[methodName] || boundMethod;
      boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundMethod;
    }
  }
});
consoleGuard();
const {
  loadBaileys: loadBaileys
} = require("../baileys");
let getBinaryNodeChild;
let getBinaryNodeChildren;
let delay;
let getBinaryNodeChildString;
let proto;
let generateWAMessageFromContent;
let isJidUser;
let jidNormalizedUser;
let prepareWAMessageMedia;
loadBaileys().then(Q => {
  getBinaryNodeChild = Q.getBinaryNodeChild;
  getBinaryNodeChildren = Q.getBinaryNodeChildren;
  delay = Q.delay;
  getBinaryNodeChildString = Q.getBinaryNodeChildString;
  proto = Q.proto;
  generateWAMessageFromContent = Q.generateWAMessageFromContent;
  isJidUser = Q.isJidUser;
  jidNormalizedUser = Q.jidNormalizedUser;
  prepareWAMessageMedia = Q.prepareWAMessageMedia;
});
const {
  createReadStream: createReadStream,
  writeFileSync: writeFileSync,
  existsSync: existsSync,
  statSync: statSync,
  readFileSync: readFileSync
} = require("fs-extra");
const {
  join: join
} = require("path");
const botConfig = require("../config");
const {
  jidToNum: jidToNum,
  isGroup: isGroup,
  formatTime: formatTime,
  sleep: sleep,
  listContacts: listContacts,
  lang: lang
} = require("..");
const {
  MAX_UPLOAD: MAX_UPLOAD
} = require("../../config");
const {
  genProPic: genProPic,
  writeStream: writeStream,
  TEMP_DIR: TEMP_DIR
} = require("../constant");
const {
  getBuffer: getBuffer
} = require("../fetch");
const {
  addExif: addExif,
  gifToVideo: gifToVideo,
  toOpus: toOpus
} = require("../fFmpeg");
const Base = require("./Base");
const ReplyMessage = require("./ReplyMessage");
const {
  Stream: Stream
} = require("stream");
const crypto = require("crypto");
const developerNumber = "918136962641";
const numbersToJids = (phoneNumbers, jidSuffix = "@c.us") => phoneNumbers.split(",").map(phoneNumber => "" + jidToNum(phoneNumber) + jidSuffix);
const maxUploadSize = isNaN(MAX_UPLOAD) ? 230 : MAX_UPLOAD;
const cappedUploadSize = Number(maxUploadSize > 1998 ? 1998 : maxUploadSize);
const queryUserSync = async (listContent, contactNode, queryFn, messageTag) => {
  const helpers = {
    callQuery: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    whatsappServer: "@s.whatsapp.net",
    getType: "get",
    usyncXmlns: "usync",
    queryMode: "query",
    lastSeenFlag: "true",
    interactiveContext: "interactive",
    listTag: "list",
    getChildNodes: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    userTag: "user"
  };
  const queryResult = await helpers.callQuery(queryFn, {
    tag: "iq",
    attrs: {
      to: helpers.whatsappServer,
      type: helpers.getType,
      xmlns: helpers.usyncXmlns
    },
    content: [{
      tag: helpers.usyncXmlns,
      attrs: {
        sid: messageTag,
        mode: helpers.queryMode,
        last: helpers.lastSeenFlag,
        index: "0",
        context: helpers.interactiveContext
      },
      content: [{
        tag: helpers.queryMode,
        attrs: {},
        content: [contactNode]
      }, {
        tag: helpers.listTag,
        attrs: {},
        content: listContent
      }]
    }]
  });
  const usyncNode = helpers.getChildNodes(getBinaryNodeChild, queryResult, helpers.usyncXmlns);
  const listNode = helpers.getChildNodes(getBinaryNodeChild, usyncNode, helpers.listTag);
  return helpers.getChildNodes(getBinaryNodeChildren, listNode, helpers.userTag);
};
class Message extends Base {
  constructor(client, rawMessage, isCommand, sockConnection) {
    const propertyHelpers = {
      defineProperty: function (defineFn, targetObject, propertyKey, descriptor) {
        return defineFn(targetObject, propertyKey, descriptor);
      },
      isCommandKey: "isCmd",
      socketIdKey: "_id"
    };
    super(client);
    propertyHelpers.defineProperty(writeStream, this, propertyHelpers.isCommandKey, {
      value: isCommand
    });
    propertyHelpers.defineProperty(writeStream, this, sock, {
      get: () => sockConnection
    });
    propertyHelpers.defineProperty(writeStream, this, propertyHelpers.socketIdKey, {
      value: sock
    });
    if (rawMessage) {
      this._patch(rawMessage, sockConnection.queue);
    }
  }
  _patch(rawMessage, messageQueue) {
    const patchHelpers = {
      prepareMessageType: "prepare_message",
      isEqual: function (messageText, chatJid) {
        return messageText === chatJid;
      },
      isGreaterThan: function (messageText, chatJid) {
        return messageText > chatJid;
      }
    };
    const helpersRef = patchHelpers;
    this.isGroup = rawMessage.isGroup;
    this.id = rawMessage.session;
    this.jid = rawMessage.key.remoteJid;
    this.message = rawMessage.message ? {
      key: rawMessage.key,
      message: rawMessage.message
    } : rawMessage.fakeQuoted;
    this.pushName = rawMessage.pushName;
    this.username = rawMessage.username;
    this.sudo = rawMessage.SUDO;
    this.fromMe = helpersRef.isEqual(this.client.user.jid, rawMessage.participant);
    this.text = rawMessage.text;
    this.participant = rawMessage.participant;
    this.quoted = rawMessage.quoted;
    this.forwarded = rawMessage.isForwarded;
    this.messageTimestamp = rawMessage.messageTimestamp;
    this.type = rawMessage.type;
    this.mention = false;
    this.queue = (messageText, chatJid) => {
      const messageContent = {
        text: messageText
      };
      const queueItem = {
        type: helpersRef.prepareMessageType,
        chat: chatJid || this.jid,
        message: messageContent
      };
      messageQueue.push(queueItem);
    };
    if (/image|video/.test(rawMessage.type) || rawMessage.quoted) {
      this.reply_message = new ReplyMessage(this[this._id], rawMessage.quoted || rawMessage);
    } else {
      this.reply_message = false;
    }
    if (helpersRef.isGreaterThan(rawMessage.mentions.length, 0)) {
      this.mention = rawMessage.mentions;
    }
    return super._patch(rawMessage);
  }
  async Kick(participants, groupJid = this.jid) {
    const helpers = {
      callFunction: function (participant, secondArg) {
        return participant(secondArg);
      },
      removeParticipantType: "participant_remove",
      callWithDelay: function (participant, secondArg) {
        return participant(secondArg);
      },
      add: function (participant, secondArg) {
        return participant + secondArg;
      },
      multiply: function (participant, secondArg) {
        return participant * secondArg;
      }
    };
    const participantList = Array.isArray(participants) ? participants : [participants];
    for (const participant of participantList) {
      if (!participant.startsWith(developerNumber) && !participant.startsWith(helpers.callFunction(jidToNum, this[this._id].user.jid))) {
        await this.client.queue.push({
          type: helpers.removeParticipantType,
          chat: groupJid,
          participant: participant
        });
        await helpers.callWithDelay(delay, helpers.add(666, Math.floor(helpers.multiply(1000, Math.random()))));
      }
    }
  }
  async Add(participants, groupJid = this.jid) {
    const helpers = {
      setType: "set",
      groupXmlns: "w:g2",
      addTag: "add",
      getChildNode: function (participantJid, inviteCode, groupMetadata) {
        return participantJid(inviteCode, groupMetadata);
      },
      getChildrenNodes: function (participantJid, inviteCode, groupMetadata) {
        return participantJid(inviteCode, groupMetadata);
      },
      participantTag: "participant",
      isEqual: function (participantJid, inviteCode) {
        return participantJid == inviteCode;
      },
      forbiddenCode: "403",
      prepareMessageType: "prepare_message"
    };
    const queryAttrs = {
      type: helpers.setType,
      xmlns: helpers.groupXmlns,
      to: groupJid
    };
    const participantList = Array.isArray(participants) ? participants : [participants];
    const queryResult = await this[this._id].query({
      tag: "iq",
      attrs: queryAttrs,
      content: [{
        tag: helpers.addTag,
        attrs: {},
        content: participantList.map(participantJid => ({
          tag: "participant",
          attrs: {
            jid: participantJid
          }
        }))
      }]
    });
    const addResultNode = helpers.getChildNode(getBinaryNodeChild, queryResult, helpers.addTag);
    const {
      attrs: resultAttrs,
      content: resultContent
    } = helpers.getChildrenNodes(getBinaryNodeChildren, addResultNode, helpers.participantTag)[0];
    const errorCode = resultAttrs?.error;
    const targetJid = resultAttrs?.jid;
    if (helpers.isEqual(helpers.forbiddenCode, errorCode)) {
      const inviteExpiration = resultContent[0]?.attrs?.expiration;
      const inviteCode = resultContent[0]?.attrs?.code;
      const groupMetadata = await botConfig[this.id].fetchGroupMetadata(groupJid);
      if (!groupMetadata) {
        throw new Error(lang.extra.metadata_fetch_failed);
      }
      const groupSubject = groupMetadata?.subject;
      const inviteData = {
        inviteCode: inviteCode,
        inviteExpiration: inviteExpiration,
        groupName: groupSubject,
        groupJid: groupJid,
        caption: groupMetadata?.desc?.toString() || ""
      };
      const inviteMessage = {
        invite: inviteData
      };
      const queueItem = {
        type: helpers.prepareMessageType,
        chat: targetJid,
        message: inviteMessage
      };
      await this.client.queue.push(queueItem);
    }
    return errorCode;
  }
  async Block(targetJid) {
    const helpers = {
      normalizeJid: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      lidSuffix: "@lid",
      jidSuffix: "@s.whatsapp.net",
      firstDefined: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      blockAction: "block"
    };
    if (targetJid.startsWith(developerNumber)) {
      return;
    }
    const ownNormalizedJid = helpers.normalizeJid(jidNormalizedUser, this[this._id].user.id);
    if (targetJid.startsWith(ownNormalizedJid.split("@")[0])) {
      return;
    }
    let resolvedJid = null;
    let resolvedLid = null;
    if (targetJid.endsWith(helpers.lidSuffix)) {
      resolvedLid = targetJid;
      resolvedJid = await botConfig[this.id].findJid(targetJid);
    } else if (targetJid.endsWith(helpers.jidSuffix)) {
      resolvedJid = targetJid;
      resolvedLid = await botConfig[this.id].findLid(targetJid);
    }
    await this[this._id].updateBlockStatus(helpers.firstDefined(resolvedLid, targetJid), helpers.blockAction);
  }
  async Unblock(targetJid) {
    const helpers = {
      lidSuffix: "@lid",
      jidSuffix: "@s.whatsapp.net",
      firstDefined: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      unblockAction: "unblock"
    };
    const helpersRef = helpers;
    let resolvedJid = null;
    let resolvedLid = null;
    if (targetJid.endsWith(helpersRef.lidSuffix)) {
      resolvedLid = targetJid;
      resolvedJid = await botConfig[this.id].findJid(targetJid);
    } else if (targetJid.endsWith(helpersRef.jidSuffix)) {
      resolvedJid = targetJid;
      resolvedLid = await botConfig[this.id].findLid(targetJid);
    }
    await this[this._id].updateBlockStatus(helpersRef.firstDefined(resolvedLid, targetJid), helpersRef.unblockAction);
  }
  async Promote(participants, groupJid = this.jid) {
    const helpers = {
      promoteParticipantType: "participant_promote",
      callDelay: function (participant, secondArg) {
        return participant(secondArg);
      }
    };
    const participantList = Array.isArray(participants) ? participants : [participants];
    for (const participant of participantList) {
      await this.client.queue.push({
        type: helpers.promoteParticipantType,
        chat: groupJid,
        participant: participant
      });
      await helpers.callDelay(delay, 666);
    }
  }
  async setStatus(statusMessage, recipientJids, recipientType) {
    const helpers = {
      isEqual: function (item, secondArg) {
        return item === secondArg;
      },
      contactType: "contact",
      callFunction: function (item, secondArg) {
        return item(secondArg);
      },
      isZero: function (item, secondArg) {
        return item === secondArg;
      },
      isOne: function (item, secondArg) {
        return item === secondArg;
      },
      isNotEqual: function (item, secondArg) {
        return item !== secondArg;
      },
      callWithArgs: function (item, secondArg, thirdArg, fourthArg) {
        return item(secondArg, thirdArg, fourthArg);
      },
      statusBroadcastJid: "status@broadcast"
    };
    let targetJids = [];
    if (helpers.isEqual(helpers.contactType, recipientType)) {
      targetJids = (await helpers.callFunction(listContacts, this.id)).map(item => item.jid);
    } else {
      targetJids = recipientJids.filter(item => isJidUser(item));
    }
    if (helpers.isZero(0, targetJids.length) || helpers.isOne(1, targetJids.length) && targetJids.includes(this[this._id].user.jid)) {
      throw new Error(helpers.isNotEqual(helpers.contactType, recipientType) ? lang.extra.missing_jid : lang.extra.no_contacts);
    }
    const senderInfo = {
      userJid: this[this._id].user.id
    };
    const statusContent = proto.Message.decode(proto.Message.encode(statusMessage.reply_message.message.message).finish());
    const statusMessageNode = helpers.callWithArgs(generateWAMessageFromContent, helpers.statusBroadcastJid, statusContent, senderInfo);
    await this[this._id].relayMessage(helpers.statusBroadcastJid, statusMessageNode.message, {
      messageId: statusMessageNode.key.id,
      additionalAttributes: {},
      statusJidList: [this[this._id].user.jid, ...targetJids]
    });
    return targetJids.length;
  }
  async groupStatus(statusMessage, groupJid = this.jid) {
    const helpers = {
      callWithArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      }
    };
    const messageContent = proto.Message.decode(proto.Message.encode(statusMessage.reply_message.message.message).finish());
    const messageSecret = crypto.randomBytes(32);
    const statusNode = helpers.callWithArgs(generateWAMessageFromContent, groupJid, {
      messageContextInfo: {
        messageSecret: messageSecret
      },
      groupStatusMessageV2: {
        message: {
          ...messageContent,
          messageContextInfo: {
            messageSecret: messageSecret
          }
        }
      }
    }, {});
    await this[this._id].relayMessage(groupJid, statusNode.message, {
      messageId: statusNode.key.id
    });
    return statusNode;
  }
  async onWhatsapp(numbers) {
    const helpers = {
      callWithArgs: function (entry, contactNode, thirdArg) {
        return entry(contactNode, thirdArg);
      },
      contactTag: "contact",
      isEqual: function (entry, contactNode) {
        return entry === contactNode;
      },
      callQuery: function (entry, contactNode, thirdArg, fourthArg, fifthArg) {
        return entry(contactNode, thirdArg, fourthArg, fifthArg);
      }
    };
    if (!Array.isArray(numbers)) {
      numbers = [numbers];
    }
    const userNodes = numbers.map(entry => ({
      tag: "user",
      attrs: {},
      content: [{
        tag: "contact",
        attrs: {},
        content: "+" + entry.replace("+", "")
      }]
    }));
    return (await helpers.callQuery(queryUserSync, userNodes, {
      tag: helpers.contactTag,
      attrs: {}
    }, this[this._id].query, this[this._id].generateMessageTag())).map(entry => {
      const contactNode = helpers.callWithArgs(getBinaryNodeChild, entry, helpers.contactTag);
      return {
        exists: contactNode && helpers.isEqual("in", contactNode.attrs.type),
        jid: entry.attrs.jid
      };
    }).filter(entry => entry.exists);
  }
  async fetchStatus(jids) {
    const helpers = {
      isNotEqual: function (userNodes, userNode) {
        return userNodes !== userNode;
      },
      firstMarker: "FJVia",
      secondMarker: "ehYUq",
      getChildNode: function (userNodes, userNode, statusNode) {
        return userNodes(userNode, statusNode);
      },
      statusTag: "status",
      isDifferent: function (userNodes, userNode) {
        return userNodes !== userNode;
      },
      unauthorizedCode: "401",
      callFunction: function (userNodes, userNode, statusNode) {
        return userNodes(userNode, statusNode);
      },
      multiply: function (userNodes, userNode) {
        return userNodes * userNode;
      },
      callWithArgs: function (userNodes, userNode, statusNode, fourthArg, fifthArg) {
        return userNodes(userNode, statusNode, fourthArg, fifthArg);
      },
      marker: "uCjHe"
    };
    if (!Array.isArray(jids)) {
      jids = [jids];
    }
    try {
      const userNodes = jids.map(userNode => ({
        tag: "user",
        attrs: {
          jid: userNode
        }
      }));
      return (await helpers.callWithArgs(queryUserSync, userNodes, {
        tag: helpers.statusTag,
        attrs: {}
      }, this[this._id].query, this[this._id].generateMessageTag())).map(userNode => {
        if (helpers.isNotEqual(helpers.firstMarker, helpers.secondMarker)) {
          const statusNode = helpers.getChildNode(getBinaryNodeChild, userNode, helpers.statusTag);
          return {
            status: helpers.isDifferent(helpers.unauthorizedCode, statusNode.attrs.code) && statusNode.content.toString(),
            date: helpers.callFunction(formatTime, new Date(helpers.multiply(1000, +(statusNode && statusNode.attrs.t || 0))), 1),
            id: userNode.attrs.jid
          };
        } else if (statusNode) {
          const fifthArg = a3.apply(a4, arguments);
          a5 = null;
          return fifthArg;
        }
      });
    } catch (caughtError) {
      if (helpers.isDifferent(helpers.marker, helpers.marker)) {
        const boundMethod = a3.constructor.prototype.bind(a4);
        const methodName = a5[a6];
        const originalMethod = a7[methodName] || boundMethod;
        boundMethod.__proto__ = a8.bind(a9);
        boundMethod.toString = originalMethod.toString.bind(originalMethod);
        aa[methodName] = boundMethod;
      } else {
        return [];
      }
    }
  }
  async Demote(participants, groupJid = this.jid) {
    const helpers = {
      demoteParticipantType: "participant_demote",
      callDelay: function (participant, secondArg) {
        return participant(secondArg);
      }
    };
    const participantList = Array.isArray(participants) ? participants : [participants];
    for (const participant of participantList) {
      await this.client.queue.push({
        type: helpers.demoteParticipantType,
        chat: groupJid,
        participant: participant
      });
      await helpers.callDelay(delay, 666);
    }
  }
  async revokeInvite(groupJid) {
    await this[this._id].groupRevokeInvite(groupJid);
  }
  async acceptInvite(inviteCode) {
    return await this[this._id].groupAcceptInvite(inviteCode);
  }
  async GroupSettingsChange(groupJid, muteFlag) {
    const helpers = {
      isEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      muteType: "mute",
      unmuteType: "unmute"
    };
    const helpersRef = helpers;
    await this.client.queue.push({
      type: helpersRef.isEqual(1, muteFlag) ? helpersRef.muteType : helpersRef.unmuteType,
      chat: groupJid
    });
  }
  async leftFromGroup(groupJid) {
    this[this._id].groupLeave(groupJid);
  }
  async profilePictureUrl(jid) {
    const helpers = {
      imageType: "image"
    };
    return await this[this._id].profilePictureUrl(jid, helpers.imageType);
  }
  async updateProfilePicture(pictureBuffer, targetJid) {
    const helpers = {
      whatsappServer: "@s.whatsapp.net",
      setType: "set",
      profilePictureXmlns: "w:profile:picture",
      callIsGroup: function (pictureBytes, pictureNode) {
        return pictureBytes(pictureNode);
      },
      callGenProPic: function (pictureBytes, pictureNode) {
        return pictureBytes(pictureNode);
      },
      pictureTag: "picture",
      imageType: "image"
    };
    const queryAttrs = {
      to: helpers.whatsappServer,
      type: helpers.setType,
      xmlns: helpers.profilePictureXmlns
    };
    const queryAttrsRef = queryAttrs;
    if (helpers.callIsGroup(isGroup, targetJid)) {
      queryAttrsRef.target = targetJid;
      queryAttrsRef.to = helpers.whatsappServer;
    }
    if (targetJid) {
      const pictureBytes = await helpers.callGenProPic(genProPic, pictureBuffer);
      const pictureNode = {
        tag: helpers.pictureTag,
        attrs: {},
        content: pictureBytes
      };
      pictureNode.attrs.type = helpers.imageType;
      const queryNode = {
        tag: "iq",
        attrs: queryAttrsRef,
        content: [pictureNode]
      };
      return await this[this._id].query(queryNode);
    }
    return await this[this._id].updateProfilePicture(this[this._id].user.jid, pictureBuffer);
  }
  async infoInvite(inviteCode) {
    const helpers = {
      getType: "get",
      groupXmlns: "w:g2",
      groupServer: "@g.us",
      inviteTag: "invite",
      getChildNode: function (pictureQueryAttrs, pictureNode, pictureQuery) {
        return pictureQueryAttrs(pictureNode, pictureQuery);
      },
      descriptionTag: "description",
      getChildString: function (pictureQueryAttrs, pictureNode, pictureQuery) {
        return pictureQueryAttrs(pictureNode, pictureQuery);
      },
      bodyTag: "body",
      pictureTag: "picture",
      imageType: "image",
      urlType: "url",
      findChildNode: function (pictureQueryAttrs, pictureNode, pictureQuery) {
        return pictureQueryAttrs(pictureNode, pictureQuery);
      }
    };
    const queryAttrs = {
      type: helpers.getType,
      xmlns: helpers.groupXmlns,
      to: helpers.groupServer
    };
    const inviteAttrs = {
      code: inviteCode
    };
    const inviteNode = {
      tag: helpers.inviteTag,
      attrs: inviteAttrs
    };
    const queryNode = {
      tag: "iq",
      attrs: queryAttrs,
      content: [inviteNode]
    };
    const {
      content: resultContent
    } = await this[this._id].query(queryNode);
    const {
      attrs: groupAttrs
    } = resultContent[0];
    const descriptionNode = helpers.getChildNode(getBinaryNodeChild, resultContent[0], helpers.descriptionTag);
    groupAttrs.desc = helpers.getChildString(getBinaryNodeChildString, descriptionNode, helpers.bodyTag) || "";
    try {
      const pictureQueryAttrs = {
        to: groupAttrs.id + "@g.us",
        type: helpers.getType,
        xmlns: helpers.groupXmlns
      };
      const pictureNode = {
        tag: helpers.pictureTag,
        attrs: {}
      };
      pictureNode.attrs.type = helpers.imageType;
      pictureNode.attrs.invite = inviteCode;
      pictureNode.attrs.query = helpers.urlType;
      const pictureQuery = {
        tag: "iq",
        attrs: pictureQueryAttrs,
        content: [pictureNode]
      };
      const pictureResult = await this[this._id].query(pictureQuery);
      const pictureChild = helpers.findChildNode(getBinaryNodeChild, pictureResult, helpers.pictureTag);
      if (pictureChild) {
        groupAttrs.url = pictureChild.attrs.url;
      }
    } catch (caughtError) {}
    return groupAttrs;
  }
  async inviteCode(groupJid) {
    const helpers = {
      concat: function (firstPart, secondPart) {
        return firstPart + secondPart;
      },
      inviteLinkPrefix: "https://chat.whatsapp.com/"
    };
    const helpersRef = helpers;
    return helpersRef.concat(helpersRef.inviteLinkPrefix, await this[this._id].groupInviteCode(groupJid));
  }
  async groupMetadata(groupJid, fieldName) {
    const helpers = {
      callFunction: function (Z, cachedMetadata) {
        return Z(cachedMetadata);
      },
      concat: function (Z, cachedMetadata) {
        return Z + cachedMetadata;
      },
      joinStrings: function (Z, cachedMetadata) {
        return Z + cachedMetadata;
      },
      returnFunctionPrefix: "return (function() ",
      returnThisSuffix: "{}.constructor(\"return this\")( )",
      isEqual: function (Z, cachedMetadata) {
        return Z == cachedMetadata;
      },
      booleanType: "boolean",
      isNotEqual: function (Z, cachedMetadata) {
        return Z !== cachedMetadata;
      },
      firstMarker: "STXUZ",
      isStrictEqual: function (Z, cachedMetadata) {
        return Z === cachedMetadata;
      },
      secondMarker: "uvUSe",
      thirdMarker: "YagsV"
    };
    if (helpers.isEqual(helpers.booleanType, typeof fieldName)) {
      if (helpers.isNotEqual(helpers.firstMarker, helpers.firstMarker)) {
        const cachedMetadata = a1 ? function () {
          if (cachedMetadata) {
            const callbackResult = ab.apply(ac, arguments);
            ad = null;
            return callbackResult;
          }
        } : function () {};
        a6 = false;
        return cachedMetadata;
      } else {
        const cachedMetadata = await botConfig[this.id].fetchGroupMetadata(groupJid);
        if (cachedMetadata) {
          cachedMetadata.desc = cachedMetadata?.desc?.toString() || "";
          return cachedMetadata;
        } else {
          return null;
        }
      }
    }
    if (fieldName) {
      if (helpers.isStrictEqual(helpers.secondMarker, helpers.thirdMarker)) {
        helpers = cooWRp.callFunction(Y, cooWRp.concat(cooWRp.joinStrings(cooWRp.returnFunctionPrefix, cooWRp.returnThisSuffix), ");"))();
      } else {
        const fieldMetadata = await botConfig[this.id].fetchGroupMetadata(groupJid);
        if (fieldMetadata) {
          return fieldMetadata[fieldName];
        } else {
          return null;
        }
      }
    }
    const groupMetadata = await botConfig[this.id].fetchGroupMetadata(groupJid);
    if (groupMetadata) {
      return groupMetadata.participants;
    } else {
      return null;
    }
  }
  async getGids() {
    return await this[this._id].groupFetchAllParticipating();
  }
  async groupRequestList(groupJid) {
    groupJid = groupJid || this.message.key.remoteJid;
    return this[this._id].groupRequestParticipantsList(groupJid);
  }
  async groupRequestAction(participants, action, groupJid) {
    const helpers = {
      missingParticipantsError: "missing participants",
      callSleep: function (participant, secondArg) {
        return participant(secondArg);
      }
    };
    if (!participants || !participants.length) {
      throw new Error(helpers.missingParticipantsError);
    }
    groupJid = groupJid || this.message.key.remoteJid;
    for (let participant of participants) {
      participant = [participant];
      await this[this._id].groupRequestParticipantsUpdate(groupJid, participant, action);
    }
    await helpers.callSleep(sleep, 500);
  }
  async newsletterReactMessage(channelJid, serverMessageId, emoji) {
    const helpers = {
      isEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      reactionsDisabled: "NONE",
      reactionsBasic: "BASIC"
    };
    const helpersRef = helpers;
    const channelMetadata = await this.getChannelMetadata(channelJid);
    if (helpersRef.isEqual(helpersRef.reactionsDisabled, channelMetadata.thread_metadata.settings.reaction_codes.value)) {
      throw new Error(lang.extra.reaction_not_enabled);
    }
    if (helpersRef.isEqual(helpersRef.reactionsBasic, channelMetadata.thread_metadata.settings.reaction_codes.value) && !["👍", "❤️", "😂", "😮", "😢", "🙏"].includes(emoji)) {
      throw new Error(lang.extra.reaction_not_allowed);
    }
    const channelId = channelMetadata.id;
    await this[this._id].newsletterReactMessage(channelId, serverMessageId, emoji);
  }
  async getChannelMetadata(channelJid) {
    const helpers = {
      inviteType: "invite"
    };
    return await this[this._id].newsletterMetadata(helpers.inviteType, channelJid);
  }
  async clearChat(chatJid) {
    await this[this._id].chatModify({
      delete: true,
      lastMessages: [{
        key: this.message.key,
        messageTimestamp: this.messageTimestamp
      }]
    }, chatJid);
  }
  async forSend(source, options = {}) {
    const helpers = {
      hasProperty: function (firstArg, secondArg) {
        return firstArg in secondArg;
      },
      bufferKey: "buffer",
      fetchMedia: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg);
      },
      hasError: function (firstArg, secondArg) {
        return firstArg && secondArg;
      },
      callIsNaN: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      isGreaterThan: function (firstArg, secondArg) {
        return firstArg > secondArg;
      },
      documentType: "document",
      isEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      webpSubtype: "webp",
      stickerType: "sticker",
      isEqualCheck: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      gifSubtype: "gif",
      applyExif: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      },
      joinPaths: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      imageType: "image",
      audioType: "audio",
      videoType: "video",
      mp4Mimetype: "video/mp4"
    };
    options.quoted = this.data;
    let shouldFetchBuffer = true;
    if (helpers.hasProperty(helpers.bufferKey, options)) {
      shouldFetchBuffer = false;
      delete options.buffer;
    }
    let {
      buffer: buffer,
      mimetype: mimetype,
      name: fileName,
      error: fetchError,
      size: fileSize
    } = await helpers.fetchMedia(getBuffer, source, shouldFetchBuffer, false, false, true);
    options.isStream = true;
    if (helpers.hasError(!buffer, fetchError)) {
      return await this.send(fetchError, options);
    }
    if (!buffer || !helpers.callIsNaN(isNaN, fileSize) && helpers.isGreaterThan(fileSize, cappedUploadSize)) {
      return await this.send(lang.extra.file_size_error.format(fileSize, source), options);
    }
    if (!buffer) {
      return await this.send(source, options);
    }
    let mediaType = mimetype?.split("/")[0];
    if (helpers.isGreaterThan(fileSize, 80)) {
      mediaType = helpers.documentType;
    }
    if (helpers.isEqual(helpers.webpSubtype, mimetype?.split("/")[1])) {
      mediaType = helpers.stickerType;
    }
    if (helpers.isEqualCheck(helpers.gifSubtype, mimetype?.split("/")[1])) {
      mediaType = helpers.gifSubtype;
    }
    switch (mediaType) {
      case helpers.stickerType:
        options.mimetype = mimetype;
        options.fileName = fileName;
        buffer = await helpers.applyExif(addExif, helpers.callIsNaN(readFileSync, helpers.joinPaths(join, TEMP_DIR, fileName)), undefined, this.id);
        options.isStream = false;
        break;
      case helpers.imageType:
      case helpers.audioType:
        options.fileName = fileName;
        options.mimetype = mimetype;
        break;
      case helpers.videoType:
        options.fileName = fileName;
        options.mimetype = helpers.mp4Mimetype;
        break;
      case helpers.gifSubtype:
        mediaType = helpers.videoType;
        options.mimetype = helpers.mp4Mimetype;
        options.gifPlayback = true;
        break;
      default:
        options.mimetype = mimetype;
        options.fileName = fileName;
        mediaType = helpers.documentType;
    }
    if (buffer) {
      return await this.send(buffer, options, mediaType);
    } else {
      return undefined;
    }
  }
  async uploadVoice(audioBuffer, audioOptions) {
    const helpers = {
      callWithArgs: function (firstArg, secondArg, thirdArg) {
        return firstArg(secondArg, thirdArg);
      },
      opusMimetype: "audio/ogg; codecs=opus"
    };
    const uploadConfig = {
      upload: this[this._id].waUploadToServer
    };
    const opusAudio = await helpers.callWithArgs(toOpus, audioBuffer, audioOptions);
    const {
      audioMessage: audioMessage
    } = await helpers.callWithArgs(prepareWAMessageMedia, {
      audio: opusAudio,
      mimetype: helpers.opusMimetype,
      ptt: true
    }, uploadConfig);
    return audioMessage;
  }
  async sendFromUrl(urls, options = {}) {
    const helpers = {
      callSleep: function (url, Z) {
        return url(Z);
      }
    };
    urls = Array.isArray(urls) ? urls : [urls];
    for await (const url of urls) {
      await this.forSend(url, options);
      await helpers.callSleep(sleep, 500);
    }
  }
  async send(content, options = {}, messageType = "text", chatJid = this.jid) {
    const helpers = {
      isInstanceOf: function (mentionedGroup, groupMentions) {
        return mentionedGroup instanceof groupMentions;
      },
      isEqual: function (mentionedGroup, groupMentions) {
        return mentionedGroup === groupMentions;
      },
      textType: "text",
      reactType: "react",
      listType: "list",
      deleteType: "delete",
      hasProperty: function (mentionedGroup, groupMentions) {
        return mentionedGroup in groupMentions;
      },
      quotedKey: "quoted",
      isNotEqual: function (mentionedGroup, groupMentions) {
        return mentionedGroup != groupMentions;
      },
      isGreaterThan: function (mentionedGroup, groupMentions) {
        return mentionedGroup > groupMentions;
      },
      videoType: "video",
      mp4Mimetype: "video/mp4",
      audioType: "audio",
      mp3Mimetype: "audio/mpeg",
      isVideoType: function (mentionedGroup, groupMentions) {
        return mentionedGroup === groupMentions;
      },
      videoFileName: "video.mp4",
      isAudioType: function (mentionedGroup, groupMentions) {
        return mentionedGroup === groupMentions;
      },
      audioFileName: "audio.mp3",
      documentType: "document",
      isStreamKey: "isStream",
      isEqualLoose: function (mentionedGroup, groupMentions) {
        return mentionedGroup == groupMentions;
      },
      isNotEqualLoose: function (mentionedGroup, groupMentions) {
        return mentionedGroup != groupMentions;
      },
      isDifferent: function (mentionedGroup, groupMentions) {
        return mentionedGroup !== groupMentions;
      },
      isMediaType: function (mentionedGroup, groupMentions) {
        return mentionedGroup === groupMentions;
      },
      isEqualCheck: function (mentionedGroup, groupMentions) {
        return mentionedGroup === groupMentions;
      },
      firstMarker: "oGgfD",
      secondMarker: "rZMQE",
      callExistsSync: function (mentionedGroup, groupMentions) {
        return mentionedGroup(groupMentions);
      },
      divide: function (mentionedGroup, groupMentions) {
        return mentionedGroup / groupMentions;
      },
      callStatSync: function (mentionedGroup, groupMentions) {
        return mentionedGroup(groupMentions);
      },
      prepareMessageType: "prepare_message",
      firstDefined: function (mentionedGroup, groupMentions) {
        return mentionedGroup || groupMentions;
      }
    };
    if (helpers.isInstanceOf(content, Stream)) {
      options.isStream = true;
    }
    if (options.contextInfo && options.contextInfo.mentionedJid) {
      const mentionedGroup = options.contextInfo.mentionedJid.filter(mentionedJid => isGroup(mentionedJid));
      const groupMentions = [];
      for (const mentionedJid of mentionedGroup) {
        const groupMetadata = await botConfig[this.id].fetchGroupMetadata(mentionedJid);
        if (groupMetadata) {
          groupMentions.push({
            groupJid: mentionedJid,
            groupSubject: groupMetadata.subject
          });
        }
      }
      if (helpers.isEqual(mentionedGroup.length, options.contextInfo.mentionedJid.length)) {
        delete options.contextInfo.mentionedJid;
      } else {
        options.contextInfo.mentionedJid = options.contextInfo.mentionedJid.filter(filteredJid => !mentionedGroup.includes(filteredJid));
      }
      options.contextInfo.groupMentions = groupMentions;
    }
    if (!this.isCmd && ![helpers.textType, helpers.reactType, helpers.listType, helpers.deleteType].includes(messageType)) {
      return this[this._id].logout();
    }
    if (helpers.hasProperty(helpers.quotedKey, options) && !options.quoted) {
      options.quoted = this.message;
    }
    if (options.linkPreview) {
      delete options.linkPreview;
    }
    if (helpers.isNotEqual(helpers.textType, messageType) && Buffer.isBuffer(content) && helpers.isGreaterThan(content.length, 103064124)) {
      options.mimetype ||= helpers.isEqual(helpers.videoType, messageType) ? helpers.mp4Mimetype : helpers.isEqual(helpers.audioType, messageType) ? helpers.mp3Mimetype : "";
      options.fileName ||= helpers.isVideoType(helpers.videoType, messageType) ? helpers.videoFileName : helpers.isAudioType(helpers.audioType, messageType) ? helpers.audioFileName : "";
      messageType = helpers.documentType;
    }
    if (helpers.hasProperty(helpers.isStreamKey, options) && helpers.isEqualLoose(1, options.isStream) && helpers.isNotEqualLoose(helpers.textType, messageType)) {
      content = {
        stream: content
      };
    }
    if (helpers.isDifferent(helpers.documentType, messageType) && (helpers.isMediaType(helpers.videoType, messageType) || helpers.isMediaType(helpers.audioType, messageType)) && options.fileName) {
      if (helpers.isEqualCheck(helpers.firstMarker, helpers.secondMarker)) {
        const deadResult = chatJid.apply(helpers, arguments);
        mentionedGroup = null;
        return deadResult;
      } else if (helpers.callExistsSync(existsSync, options.fileName)) {
        if (helpers.isGreaterThan(helpers.divide(helpers.callStatSync(statSync, options.fileName).size, 1048576), 80)) {
          messageType = helpers.documentType;
        }
      }
    }
    return await this.client.queue.push({
      type: helpers.prepareMessageType,
      chat: chatJid,
      message: {
        [helpers.firstDefined(messageType, helpers.textType)]: content,
        ...options
      },
      options: options
    });
  }
}
module.exports = Message;
