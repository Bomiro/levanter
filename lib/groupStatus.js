const excludedMessageTypes = new Set(["protocolMessage", "reactionMessage", "encReactionMessage", "commentMessage", "encCommentMessage", "pollUpdateMessage", "encEventResponseMessage", "pinInChatMessage", "keepInChatMessage", "senderKeyDistributionMessage", "messageContextInfo", "secretEncryptedMessage", "rootSecretDistributeMessage", "groupStatusMentionMessage"]);
const isGroupStatusPost = (messageKey, messageType) => messageType === "groupStatusMessageV2" || messageType === "groupStatusMessage" || messageKey?.isGroupStatus === true && !!messageType && !excludedMessageTypes.has(messageType);
const groupStatusUtils = {
  isGroupStatusPost: isGroupStatusPost
};
module.exports = groupStatusUtils;
