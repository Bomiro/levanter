const I = new Set(["protocolMessage", "reactionMessage", "encReactionMessage", "commentMessage", "encCommentMessage", "pollUpdateMessage", "encEventResponseMessage", "pinInChatMessage", "keepInChatMessage", "senderKeyDistributionMessage", "messageContextInfo", "secretEncryptedMessage", "rootSecretDistributeMessage", "groupStatusMentionMessage"]);
const J = (i, j) => j === "groupStatusMessageV2" || j === "groupStatusMessage" || i?.isGroupStatus === true && !!j && !I.has(j);
const K = {
  isGroupStatusPost: J
};
module.exports = K;
