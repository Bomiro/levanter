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
