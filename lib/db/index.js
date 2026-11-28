const {
  getFake: f6,
  setFake: f7,
  addCode: f8,
  removeCode: f9
} = require("./fake");
const {
  getMention: fa,
  enableMention: fb,
  mentionMessage: fc,
  setPmMessage: fd,
  getPmMessage: fe
} = require("./mention");
const ff = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: fg
} = require("../test/test");
const fh = fg();
const fi = fh == ff;
if (fi) {
  require("./team");
  const fj = require("./budget");
  const {
    getCreds: fk,
    setCreds: fl,
    setKeys: fm,
    restoreKeys: fn,
    deleteCreds: fo,
    deleteKeys: fp,
    getGAuth: fq,
    setGAuth: fr,
    deleteGAuth: fs,
    GAuthDB: ft,
    KeysDB: fu,
    CredsDB: fv
  } = require("./session");
  const {
    getMessage: fw,
    deleteMessage: fx,
    setMessage: fy
  } = require("./greetings");
  const {
    getPlugin: fz,
    setPlugin: fA,
    delPlugin: fB
  } = require("./plugins");
  const fC = require("./nr");
  exports.zushi = fC.zushi;
  exports.yami = fC.yami;
  exports.ope = fC.ope;
  exports.logia = fC.logia;
  const {
    setAmenu: fD,
    getAmenu: fE,
    delAmenu: fF
  } = require("./amenu");
  exports.setAmenu = fD;
  exports.getAmenu = fE;
  exports.delAmenu = fF;
  const {
    setAntiLink: fG,
    getAntiLink: fH,
    setAntiSpam: fI,
    getAntiSpam: fJ,
    setAntiSpamLevel: fK,
    setAntiSpamAction: fL,
    getWord: fM,
    setWord: fN,
    setAllowedUrl: fO,
    addWord: fP,
    removeWord: fQ
  } = require("./antilink");
  exports.setAntiLink = fG;
  exports.getAntiLink = fH;
  exports.setSpam = fI;
  exports.getSpam = fJ;
  exports.setAntiSpamLevel = fK;
  exports.setAntiSpamAction = fL;
  exports.setWord = fN;
  exports.getWord = fM;
  exports.setAllowedUrl = fO;
  exports.addWord = fP;
  exports.removeWord = fQ;
  const {
    setLydia: fR,
    getTruecaller: fS,
    setTruecaller: fT,
    delTruecaller: fU
  } = require("./lydia");
  exports.setLydia = fR;
  exports.getTruecaller = fS;
  exports.setTruecaller = fT;
  exports.delTruecaller = fU;
  const {
    getPdm: fV,
    setPdm: fW,
    setGroupMention: fX,
    getGroupMention: fY
  } = require("./pdm");
  const {
    getStoredMessage: fZ,
    recordEdit: g0,
    markDeleted: g1
  } = require("./msgstore");
  const {
    getData: g2,
    setData: g3,
    delData: g4
  } = require("./data");
  const {
    getFilter: g5,
    setFilter: g6,
    delFilter: g7
  } = require("./filter");
  const {
    deleteWarn: g8,
    getWarnCount: g9,
    setWarn: ga
  } = require("./warn");
  const {
    getMute: gb,
    setMute: gc,
    delScheduleMessage: gd,
    getScheduleMessage: gf,
    delMute: gg
  } = require("./mute");
  exports.getStoredMessage = fZ;
  exports.recordEdit = g0;
  exports.markDeleted = g1;
  if (process.env.XMESSAGE === "on") {
    const {
      setXMessage: gn,
      getXMessage: go,
      delXMessage: gp,
      initXTime: gq,
      getXTime: gr
    } = require("./pdm");
    exports.setXMessage = gn;
    exports.getXMessage = go;
    exports.delXMessage = gp;
    exports.initXTime = gq;
    exports.getXTime = gr;
  }
  exports.getFilter = g5;
  exports.setFilter = g6;
  exports.deleteFilter = g7;
  exports.deleteWarn = g8;
  exports.getMute = gb;
  exports.setMute = gc;
  exports.delMute = gg;
  exports.getWarnCount = g9;
  exports.setWarn = ga;
  exports.setPdm = fW;
  exports.getPdm = fV;
  exports.delScheduleMessage = gd;
  exports.getScheduleMessage = gf;
  exports.getCreds = fk;
  exports.getMention = fa;
  exports.setCreds = fl;
  exports.setKeys = fm;
  exports.restoreKeys = fn;
  exports.deleteCreds = fo;
  exports.deleteKeys = fp;
  exports.getGAuth = fq;
  exports.setGAuth = fr;
  exports.deleteGAuth = fs;
  exports.GAuthDB = ft;
  exports.KeysDB = fu;
  exports.CredsDB = fv;
  exports.enableMention = fb;
  exports.mentionMessage = fc;
  exports.deleteMessage = fx;
  exports.setMessage = fy;
  exports.getMessage = fw;
  exports.getFake = f6;
  exports.setFake = f7;
  exports.addCode = f8;
  exports.removeCode = f9;
  exports.getPlugin = fz;
  exports.setPlugin = fA;
  exports.delPlugin = fB;
  exports.setBudget = fj.setBudget;
  exports.getBudget = fj.getBudget;
  exports.delBudget = fj.detBudget;
  exports.setPmMessage = fd;
  exports.getPmMessage = fe;
  exports.setGroupMention = fX;
  exports.getGroupMention = fY;
  const {
    setAntiGstatus: gh,
    getAntiGstatus: gi,
    addAntiGstatusFilter: gj,
    removeAntiGstatusFilter: gk
  } = require("./antigstatus");
  exports.setAntiGstatus = gh;
  exports.getAntiGstatus = gi;
  exports.addAntiGstatusFilter = gj;
  exports.removeAntiGstatusFilter = gk;
  const {
    getAntiVv: gl,
    setAntiVv: gm
  } = require("./antivv");
  exports.getAntiVv = gl;
  exports.setAntiVv = gm;
  exports.getData = g2;
  exports.setData = g3;
  exports.delData = g4;
}