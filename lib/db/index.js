const {
  getFake,
  setFake,
  addCode,
  removeCode
} = require("./fake");
const {
  getMention,
  enableMention,
  mentionMessage,
  setPmMessage,
  getPmMessage
} = require("./mention");
const expectedCheckValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkResult = iChecker();
const isCheckValid = checkResult == expectedCheckValue;
if (isCheckValid) {
  require("./team");
  const budgetModule = require("./budget");
  const {
    getCreds,
    setCreds,
    setKeys,
    restoreKeys,
    deleteCreds,
    deleteKeys,
    getGAuth,
    setGAuth,
    deleteGAuth,
    GAuthDB,
    KeysDB,
    CredsDB
  } = require("./session");
  const {
    getMessage,
    deleteMessage,
    setMessage
  } = require("./greetings");
  const {
    getPlugin,
    setPlugin,
    delPlugin
  } = require("./plugins");
  const nrModule = require("./nr");
  exports.zushi = nrModule.zushi;
  exports.yami = nrModule.yami;
  exports.ope = nrModule.ope;
  exports.logia = nrModule.logia;
  const {
    setAmenu,
    getAmenu,
    delAmenu
  } = require("./amenu");
  exports.setAmenu = setAmenu;
  exports.getAmenu = getAmenu;
  exports.delAmenu = delAmenu;
  const {
    setAntiLink,
    getAntiLink,
    setAntiSpam,
    getAntiSpam,
    setAntiSpamLevel,
    setAntiSpamAction,
    getWord,
    setWord,
    setAllowedUrl,
    addWord,
    removeWord
  } = require("./antilink");
  exports.setAntiLink = setAntiLink;
  exports.getAntiLink = getAntiLink;
  exports.setSpam = setAntiSpam;
  exports.getSpam = getAntiSpam;
  exports.setAntiSpamLevel = setAntiSpamLevel;
  exports.setAntiSpamAction = setAntiSpamAction;
  exports.setWord = setWord;
  exports.getWord = getWord;
  exports.setAllowedUrl = setAllowedUrl;
  exports.addWord = addWord;
  exports.removeWord = removeWord;
  const {
    setLydia,
    getTruecaller,
    setTruecaller,
    delTruecaller
  } = require("./lydia");
  exports.setLydia = setLydia;
  exports.getTruecaller = getTruecaller;
  exports.setTruecaller = setTruecaller;
  exports.delTruecaller = delTruecaller;
  const {
    getPdm,
    setPdm,
    setGroupMention,
    getGroupMention
  } = require("./pdm");
  const {
    getStoredMessage,
    recordEdit,
    markDeleted
  } = require("./msgstore");
  const {
    getData,
    setData,
    delData
  } = require("./data");
  const {
    getFilter,
    setFilter,
    delFilter
  } = require("./filter");
  const {
    deleteWarn,
    getWarnCount,
    setWarn
  } = require("./warn");
  const {
    getMute,
    setMute,
    delScheduleMessage,
    getScheduleMessage,
    delMute
  } = require("./mute");
  exports.getStoredMessage = getStoredMessage;
  exports.recordEdit = recordEdit;
  exports.markDeleted = markDeleted;
  if (process.env.XMESSAGE === "on") {
    const {
      setXMessage,
      getXMessage,
      delXMessage,
      initXTime,
      getXTime
    } = require("./pdm");
    exports.setXMessage = setXMessage;
    exports.getXMessage = getXMessage;
    exports.delXMessage = delXMessage;
    exports.initXTime = initXTime;
    exports.getXTime = getXTime;
  }
  exports.getFilter = getFilter;
  exports.setFilter = setFilter;
  exports.deleteFilter = delFilter;
  exports.deleteWarn = deleteWarn;
  exports.getMute = getMute;
  exports.setMute = setMute;
  exports.delMute = delMute;
  exports.getWarnCount = getWarnCount;
  exports.setWarn = setWarn;
  exports.setPdm = setPdm;
  exports.getPdm = getPdm;
  exports.delScheduleMessage = delScheduleMessage;
  exports.getScheduleMessage = getScheduleMessage;
  exports.getCreds = getCreds;
  exports.getMention = getMention;
  exports.setCreds = setCreds;
  exports.setKeys = setKeys;
  exports.restoreKeys = restoreKeys;
  exports.deleteCreds = deleteCreds;
  exports.deleteKeys = deleteKeys;
  exports.getGAuth = getGAuth;
  exports.setGAuth = setGAuth;
  exports.deleteGAuth = deleteGAuth;
  exports.GAuthDB = GAuthDB;
  exports.KeysDB = KeysDB;
  exports.CredsDB = CredsDB;
  exports.enableMention = enableMention;
  exports.mentionMessage = mentionMessage;
  exports.deleteMessage = deleteMessage;
  exports.setMessage = setMessage;
  exports.getMessage = getMessage;
  exports.getFake = getFake;
  exports.setFake = setFake;
  exports.addCode = addCode;
  exports.removeCode = removeCode;
  exports.getPlugin = getPlugin;
  exports.setPlugin = setPlugin;
  exports.delPlugin = delPlugin;
  exports.setBudget = budgetModule.setBudget;
  exports.getBudget = budgetModule.getBudget;
  exports.delBudget = budgetModule.detBudget;
  exports.setPmMessage = setPmMessage;
  exports.getPmMessage = getPmMessage;
  exports.setGroupMention = setGroupMention;
  exports.getGroupMention = getGroupMention;
  const {
    setAntiGstatus,
    getAntiGstatus,
    addAntiGstatusFilter,
    removeAntiGstatusFilter
  } = require("./antigstatus");
  exports.setAntiGstatus = setAntiGstatus;
  exports.getAntiGstatus = getAntiGstatus;
  exports.addAntiGstatusFilter = addAntiGstatusFilter;
  exports.removeAntiGstatusFilter = removeAntiGstatusFilter;
  const {
    getAntiVv,
    setAntiVv
  } = require("./antivv");
  exports.getAntiVv = getAntiVv;
  exports.setAntiVv = setAntiVv;
  exports.getData = getData;
  exports.setData = setData;
  exports.delData = delData;
}