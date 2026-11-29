const crypto = require("crypto");
const spamLevels = {
  low: {
    scoreThreshold: 15,
    messageThreshold: 10,
    timeWindow: 20,
    repeatPenalty: 3,
    description: "Relaxed - Good for active groups"
  },
  medium: {
    scoreThreshold: 10,
    messageThreshold: 6,
    timeWindow: 30,
    repeatPenalty: 4.5,
    description: "Balanced - Default, recommended"
  },
  high: {
    scoreThreshold: 7,
    messageThreshold: 5,
    timeWindow: 40,
    repeatPenalty: 6,
    description: "Strict - For problem groups"
  }
};
const validLevels = ["low", "medium", "high"];
const validActions = ["warn", "delete", "kick"];
const defaultLevel = "medium";
const defaultAction = "kick";
const baseScores = {
  textShort: 0.5,
  textMedium: 1,
  textLong: 300,
  sticker: 3,
  image: 2,
  video: 2,
  document: 1.5,
  audio: 2.5
};
const scoreModifiers = {
  allCaps: 1.3,
  mentions: 1.5,
  manyEmojis: 1.2,
  hasUrls: 1.4
};
const genForwardedHeaders = (extraHeaders = {}) => {
  const fakeIp = [10, crypto.randomInt(256), crypto.randomInt(256), crypto.randomInt(256)].join(".");
  const forwardedHeaders = {
    "x-forwarded-for": fakeIp,
    "x-real-ip": fakeIp,
    "client-ip": fakeIp,
    "x-client-ip": fakeIp,
    "x-cluster-client-ip": fakeIp,
    "x-original-forwarded-for": fakeIp
  };
  const mergedHeaders = {
    ...forwardedHeaders,
    ...extraHeaders
  };
  return mergedHeaders;
};
const genHeaders = () => ({
  "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36",
  Accept: "application/json",
  "Accept-Language": "en,ms;q=0.9,en;q=0.8",
  "Accept-Encoding": "gzip, deflate, br, zstd",
  Origin: "https://copilot.microsoft.com",
  Referer: "https://copilot.microsoft.com/",
  "Sec-Ch-Ua": "\"Chromium\";v=\"140\", \"Not=A?Brand\";v=\"24\", \"Google Chrome\";v=\"140\"",
  "Sec-Ch-Ua-Mobile": "?1",
  "Sec-Ch-Ua-Platform": "\"Android\"",
  "Sec-Fetch-Dest": "empty",
  "Sec-Fetch-Mode": "cors",
  "Sec-Fetch-Site": "same-origin",
  ...genForwardedHeaders()
});
const spamConfigExports = {
  SPAM_LEVELS: spamLevels,
  VALID_LEVELS: validLevels,
  VALID_ACTIONS: validActions,
  DEFAULT_LEVEL: defaultLevel,
  DEFAULT_ACTION: defaultAction,
  BASE_SCORES: baseScores,
  SCORE_MODIFIERS: scoreModifiers,
  genHeader: genHeaders
};
module.exports = spamConfigExports;
