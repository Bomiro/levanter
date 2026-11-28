// CLEAN-P2 (slice C): import the published @whiskeysockets/baileys
// (7.0.0-rc14) instead of the private Bitbucket fork "baileys".
// All 24 wrapper symbols used by Levanter exist in 7.0.0-rc14
// (audit/10-baileys.md). yarn.lock regeneration + live smoke test TODO.
let I;
const J = async () => I || (I = (async () => {
  const v = {
    FIJNw: "@whiskeysockets/baileys"
  };
  const x = await import(v.FIJNw);
  const {
    default: z,
    DisconnectReason: L,
    delay: O,
    useMultiFileAuthState: Q,
    fetchLatestBaileysVersion: R,
    makeCacheableSignalKeyStore: V,
    makeInMemoryStore: X,
    proto: Y,
    jidNormalizedUser: Z,
    WAMessageStubType: a0,
    generateWAMessageFromContent: a1,
    getBinaryNodeChild: a2,
    getBinaryNodeChildren: a3,
    areJidsSameUser: a4,
    downloadContentFromMessage: a5,
    generateWAMessageContent: a6,
    jidDecode: a7,
    prepareWAMessageMedia: a8,
    WA_DEFAULT_EPHEMERAL: a9,
    isJidGroup: aa,
    isJidBroadcast: ab,
    normalizeMessageContent: ac,
    downloadMediaMessage: ad,
    BufferJSON: ae,
    initAuthCreds: af,
    WAProto: ag,
    getUrlInfo: ah,
    extractUrlFromText: ai,
    getContentType: aj,
    getBinaryNodeChildString: ak,
    getKeyAuthor: al,
    decryptPollVote: am,
    getAggregateVotesInPollMessage: an
  } = x;
  return {
    makeWASocket: z,
    DisconnectReason: L,
    delay: O,
    useMultiFileAuthState: Q,
    fetchLatestBaileysVersion: R,
    makeCacheableSignalKeyStore: V,
    makeInMemoryStore: X,
    proto: Y,
    jidNormalizedUser: Z,
    WAMessageStubType: a0,
    generateWAMessageFromContent: a1,
    getBinaryNodeChild: a2,
    getBinaryNodeChildren: a3,
    areJidsSameUser: a4,
    downloadContentFromMessage: a5,
    generateWAMessageContent: a6,
    jidDecode: a7,
    prepareWAMessageMedia: a8,
    WA_DEFAULT_EPHEMERAL: a9,
    isJidGroup: aa,
    isJidUser: ao => !!ao && (ao.endsWith("@s.whatsapp.net") || ao.endsWith("@lid")),
    isJidBroadcast: ab,
    normalizeMessageContent: ac,
    downloadMediaMessage: ad,
    BufferJSON: ae,
    initAuthCreds: af,
    WAProto: ag,
    getUrlInfo: ah,
    extractUrlFromText: ai,
    getContentType: aj,
    getBinaryNodeChildString: ak,
    getKeyAuthor: al,
    decryptPollVote: am,
    getAggregateVotesInPollMessage: an
  };
})(), I);
const K = {
  loadBaileys: J
};
module.exports = K;