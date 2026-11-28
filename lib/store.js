const decoderFactory = function () {
  const decoderTable = {
    tamperRegex: "(((.+)+)+)+$",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concatA: function (a, b) {
      return a + b;
    },
    concatB: function (a, b) {
      return a + b;
    },
    returnFnPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    notEqual: function (a, b) {
      return a !== b;
    },
    unusedMarkerA: "VUZZr",
    isEqual: function (a, b) {
      return a === b;
    },
    unusedMarkerB: "nCFoT",
    notEqualCheck: function (a, b) {
      return a !== b;
    },
    unusedMarkerC: "BeXmN"
  };
  let firstCall = true;
  return function (thisArg, callback) {
    const decoder = {
      searchPattern: decoderTable.tamperRegex,
      invokeCallback: function (fn, arg) {
        return decoderTable.callFn(fn, arg);
      },
      concatStringsA: function (a, b) {
        return decoderTable.concatA(a, b);
      },
      concatStringsB: function (a, b) {
        return decoderTable.concatB(a, b);
      },
      returnFnPrefixRef: decoderTable.returnFnPrefix,
      returnThisSnippetRef: decoderTable.returnThisSnippet,
      notEqualFn: function (a, b) {
        return decoderTable.notEqual(a, b);
      },
      markerARef: decoderTable.unusedMarkerA,
      isEqualFn: function (a, b) {
        return decoderTable.isEqual(a, b);
      },
      markerBRef: decoderTable.unusedMarkerB
    };
    if (decoderTable.notEqualCheck(decoderTable.unusedMarkerC, decoderTable.unusedMarkerC)) {
      return thisArg.toString().search(decoder.searchPattern).toString().constructor(callback).search(decoder.searchPattern);
    } else {
      const guardedFn = firstCall ? function () {
        if (decoder.notEqualFn(decoder.markerARef, decoder.markerARef)) {
          if (decoder) {
            const deadResult = deadFn.apply(deadCtx, arguments);
            deadValue = null;
            return deadResult;
          }
        } else if (callback) {
          if (decoder.isEqualFn(decoder.markerBRef, decoder.markerBRef)) {
            const result = callback.apply(thisArg, arguments);
            callback = null;
            return result;
          } else {
            thisArg = decoder.invokeCallback(callback, decoder.concatStringsA(decoder.concatStringsB(decoder.returnFnPrefixRef, decoder.returnThisSnippetRef), ");"))();
          }
        }
      } : function () {};
      firstCall = false;
      return guardedFn;
    }
  };
}();
const tamperCheck = decoderFactory(this, function () {
  const patternHolder = {
    searchPattern: "(((.+)+)+)+$"
  };
  return tamperCheck.toString().search(patternHolder.searchPattern).toString().constructor(tamperCheck).search(patternHolder.searchPattern);
});
tamperCheck();
const consoleGuardFactory = function () {
  const guardTable = {
    notEqual: function (a, b) {
      return a !== b;
    },
    unusedMarkerA: "sLetL",
    unusedMarkerB: "GWcdO",
    notEqualCheck: function (a, b) {
      return a !== b;
    },
    unusedMarkerC: "ntcjq",
    unusedMarkerD: "eKNtL",
    unusedMarkerE: "ydgmQ",
    unusedMarkerF: "KRMJp"
  };
  const table = guardTable;
  let firstCall = true;
  return function (thisArg, callback) {
    if (table.notEqualCheck(table.unusedMarkerE, table.unusedMarkerF)) {
      const guardedFn = firstCall ? function () {
        if (table.notEqual(table.unusedMarkerA, table.unusedMarkerB)) {
          if (callback) {
            if (table.notEqualCheck(table.unusedMarkerC, table.unusedMarkerD)) {
              const result = callback.apply(thisArg, arguments);
              callback = null;
              return result;
            } else {
              const deadBoundFn = deadFn.constructor.prototype.bind(deadBoundFn);
              const deadKey = deadKey[deadMethod];
              const deadMethod = deadTable[deadKey] || deadBoundFn;
              deadBoundFn.__proto__ = deadBinder.bind(deadTarget);
              deadBoundFn.toString = deadMethod.toString.bind(deadMethod);
              deadConsole[deadKey] = deadBoundFn;
            }
          }
        } else {
          const deadGuard = guardedFn ? function () {
            if (deadGuard) {
              const deadResult = deadFn2.apply(deadCtx, arguments);
              deadFlag = null;
              return deadResult;
            }
          } : function () {};
          deadState = false;
          return deadGuard;
        }
      } : function () {};
      firstCall = false;
      return guardedFn;
    } else {
      const deadResult = firstCall.apply(thisArg, arguments);
      callback = null;
      return deadResult;
    }
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleTable = {
    notEqual: function (a, b) {
      return a !== b;
    },
    unusedMarkerA: "IZTAY",
    isEqual: function (a, b) {
      return a === b;
    },
    unusedMarkerB: "IzTsn",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (a, b) {
      return a + b;
    },
    returnFnPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    unusedMarkerC: "CpoKv",
    unusedMarkerD: "GTvMX",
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
    lessThan: function (a, b) {
      return a < b;
    },
    notEqualCheck: function (a, b) {
      return a !== b;
    },
    unusedMarkerE: "QBcMz",
    unusedMarkerF: "EgRdf"
  };
  const getGlobalObject = function () {
    if (consoleTable.notEqual(consoleTable.unusedMarkerA, consoleTable.unusedMarkerA)) {
      const deadGuard = deadGuard ? function () {
        if (deadGuard) {
          const deadResult = deadFn.apply(deadCtx, arguments);
          deadFlag = null;
          return deadResult;
        }
      } : function () {};
      deadState = false;
      return deadGuard;
    } else {
      let globalObject;
      try {
        if (consoleTable.isEqual(consoleTable.unusedMarkerB, consoleTable.unusedMarkerB)) {
          globalObject = consoleTable.callFn(Function, consoleTable.concat(consoleTable.concat(consoleTable.returnFnPrefix, consoleTable.returnThisSnippet), ");"))();
        } else {
          throw getGlobalObject;
        }
      } catch (error) {
        if (consoleTable.isEqual(consoleTable.unusedMarkerC, consoleTable.unusedMarkerD)) {
          globalScope = consoleObj;
        } else {
          globalObject = window;
        }
      }
      return globalObject;
    }
  };
  const globalScope = consoleTable.invokeFn(getGlobalObject);
  const consoleObj = globalScope.console = globalScope.console || {};
  const consoleMethods = [consoleTable.logMethod, consoleTable.warnMethod, consoleTable.infoMethod, consoleTable.errorMethod, consoleTable.exceptionMethod, consoleTable.tableMethod, consoleTable.traceMethod];
  for (let methodIndex = 0; consoleTable.lessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (consoleTable.notEqualCheck(consoleTable.unusedMarkerE, consoleTable.unusedMarkerF)) {
      const boundFn = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundFn;
      boundFn.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      boundFn.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundFn;
    } else if (consoleMethods) {
      const deadResult = deadFn.apply(deadCtx, arguments);
      deadResult = null;
      return deadResult;
    }
  }
});
consoleGuard();
const groupMetadataCache = {};
function bindGroupStore(sock) {
  const storeTable = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concatA: function (a, b) {
      return a + b;
    },
    concatB: function (a, b) {
      return a + b;
    },
    returnFnPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    hasCachedGroup: function (key, obj) {
      return key in obj;
    },
    hasParticipants: function (key, obj) {
      return key in obj;
    },
    participantsKey: "participants",
    notEqual: function (a, b) {
      return a !== b;
    },
    notEqualCheck: function (a, b) {
      return a !== b;
    },
    unusedMarkerA: "kWqWm",
    notEqualFn: function (a, b) {
      return a !== b;
    },
    unusedMarkerB: "lwjNA",
    callFetch: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (a, b) {
      return a === b;
    },
    removeAction: "remove",
    addAction: "add",
    demoteAction: "demote",
    promoteAction: "promote",
    isEqualCheck: function (a, b) {
      return a === b;
    },
    adminRole: "admin",
    groupsUpdateEvent: "groups.update",
    groupParticipantsUpdateEvent: "group-participants.update"
  };
  const fetchGroupMetadata = async groupId => {
    if (storeTable.hasCachedGroup(groupId, groupMetadataCache) && storeTable.hasParticipants(storeTable.participantsKey, groupMetadataCache[groupId]) && storeTable.notEqual(undefined, groupMetadataCache[groupId].participants)) {
      return groupMetadataCache[groupId];
    }
    try {
      if (storeTable.notEqualCheck(storeTable.unusedMarkerA, storeTable.unusedMarkerA)) {
        let deadResult;
        try {
          deadResult = deadCodeDecoder.callFn(groupId, deadCodeDecoder.concatA(deadCodeDecoder.concatB(deadCodeDecoder.returnFnPrefix, deadCodeDecoder.returnThisSnippet), ");"))();
        } catch (deadError) {
          deadResult = deadResult;
        }
        return deadResult;
      } else {
        groupMetadataCache[groupId] = await sock.groupMetadata(groupId);
      }
    } catch (error) {
      if (storeTable.notEqualFn(storeTable.unusedMarkerB, storeTable.unusedMarkerB)) {
        const deadResult = fetchGroupMetadata.apply(groupId, arguments);
        deadValue = null;
        return deadResult;
      } else {
        throw error;
      }
    }
    return groupMetadataCache[groupId];
  };
  sock.ev.on(storeTable.groupsUpdateEvent, async updates => {
    for (const update of updates) {
      const cachedGroup = await storeTable.callFetch(fetchGroupMetadata, update.id);
      if (cachedGroup) {
        Object.assign(cachedGroup, update);
      }
    }
  });
  sock.ev.on(storeTable.groupParticipantsUpdateEvent, async ({
    id: groupId,
    participants: updatedParticipants,
    action
  }) => {
    if (storeTable.isEqual(storeTable.removeAction, action) && updatedParticipants.includes(sock.user.jid)) {
      return delete groupMetadataCache[groupId];
    }
    let cachedGroup = await storeTable.callFetch(fetchGroupMetadata, groupId);
    if (cachedGroup) {
      switch (action) {
        case storeTable.addAction:
          cachedGroup.participants.push(...updatedParticipants.map(participantId => ({
            id: participantId,
            admin: null
          })));
          break;
        case storeTable.demoteAction:
        case storeTable.promoteAction:
          for (const participant of cachedGroup.participants) {
            if (updatedParticipants.includes(participant.id)) {
              participant.admin = storeTable.isEqualCheck(storeTable.promoteAction, action) ? storeTable.adminRole : null;
            }
          }
          break;
        case storeTable.removeAction:
          cachedGroup.participants = cachedGroup.participants.filter(participant => !updatedParticipants.includes(participant.id));
      }
      cachedGroup.size = cachedGroup.participants.length;
    }
  });
  return {
    groupMetadata: groupMetadataCache,
    fetchGroupMetadata: fetchGroupMetadata,
    sync: false
  };
}
exports.bind = bindGroupStore;
