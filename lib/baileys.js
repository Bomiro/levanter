let cachedBaileys;
const loadBaileys = async () => cachedBaileys || (cachedBaileys = (async () => {
  const lookupSource = {
    packageName: "baileys"
  };
  const importedBaileys = await import(lookupSource.packageName);
  const {
    default: makeWASocket,
    DisconnectReason: DisconnectReason,
    delay: delay,
    useMultiFileAuthState: useMultiFileAuthState,
    fetchLatestBaileysVersion: fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore: makeCacheableSignalKeyStore,
    makeInMemoryStore: makeInMemoryStore,
    proto: proto,
    jidNormalizedUser: jidNormalizedUser,
    WAMessageStubType: WAMessageStubType,
    generateWAMessageFromContent: generateWAMessageFromContent,
    getBinaryNodeChild: getBinaryNodeChild,
    getBinaryNodeChildren: getBinaryNodeChildren,
    areJidsSameUser: areJidsSameUser,
    downloadContentFromMessage: downloadContentFromMessage,
    generateWAMessageContent: generateWAMessageContent,
    jidDecode: jidDecode,
    prepareWAMessageMedia: prepareWAMessageMedia,
    WA_DEFAULT_EPHEMERAL: WA_DEFAULT_EPHEMERAL,
    isJidGroup: isJidGroup,
    isJidBroadcast: isJidBroadcast,
    normalizeMessageContent: normalizeMessageContent,
    downloadMediaMessage: downloadMediaMessage,
    BufferJSON: BufferJSON,
    initAuthCreds: initAuthCreds,
    WAProto: WAProto,
    getUrlInfo: getUrlInfo,
    extractUrlFromText: extractUrlFromText,
    getContentType: getContentType,
    getBinaryNodeChildString: getBinaryNodeChildString,
    getKeyAuthor: getKeyAuthor,
    decryptPollVote: decryptPollVote,
    getAggregateVotesInPollMessage: getAggregateVotesInPollMessage
  } = importedBaileys;
  return {
    makeWASocket: makeWASocket,
    DisconnectReason: DisconnectReason,
    delay: delay,
    useMultiFileAuthState: useMultiFileAuthState,
    fetchLatestBaileysVersion: fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore: makeCacheableSignalKeyStore,
    makeInMemoryStore: makeInMemoryStore,
    proto: proto,
    jidNormalizedUser: jidNormalizedUser,
    WAMessageStubType: WAMessageStubType,
    generateWAMessageFromContent: generateWAMessageFromContent,
    getBinaryNodeChild: getBinaryNodeChild,
    getBinaryNodeChildren: getBinaryNodeChildren,
    areJidsSameUser: areJidsSameUser,
    downloadContentFromMessage: downloadContentFromMessage,
    generateWAMessageContent: generateWAMessageContent,
    jidDecode: jidDecode,
    prepareWAMessageMedia: prepareWAMessageMedia,
    WA_DEFAULT_EPHEMERAL: WA_DEFAULT_EPHEMERAL,
    isJidGroup: isJidGroup,
    isJidUser: jid => !!jid && (jid.endsWith("@s.whatsapp.net") || jid.endsWith("@lid")),
    isJidBroadcast: isJidBroadcast,
    normalizeMessageContent: normalizeMessageContent,
    downloadMediaMessage: downloadMediaMessage,
    BufferJSON: BufferJSON,
    initAuthCreds: initAuthCreds,
    WAProto: WAProto,
    getUrlInfo: getUrlInfo,
    extractUrlFromText: extractUrlFromText,
    getContentType: getContentType,
    getBinaryNodeChildString: getBinaryNodeChildString,
    getKeyAuthor: getKeyAuthor,
    decryptPollVote: decryptPollVote,
    getAggregateVotesInPollMessage: getAggregateVotesInPollMessage
  };
})(), cachedBaileys);
const baileysExports = {
  loadBaileys: loadBaileys
};
module.exports = baileysExports;