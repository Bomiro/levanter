const createAntiTamperChecker = function () {
  const stringOps = {
    notEqual: function (left, right) {
      return left !== right;
    },
    sentinel: "vbZWH"
  };
  const ops = stringOps;
  let firstRun = true;
  return function (targetFn, callback) {
    const ops2 = {
      helperFn: function (left, right) {
        return ops.notEqual(left, right);
      },
      alias: ops.sentinel
    };
    const guardFn = firstRun ? function () {
      if (callback) {
        if (ops2.helperFn(ops2.alias, ops2.alias)) {
          const callbackResult = firstRun.apply(targetFn, arguments);
          callback = null;
          return callbackResult;
        } else {
          const callbackResult = callback.apply(targetFn, arguments);
          callback = null;
          return callbackResult;
        }
      }
    } : function () {};
    firstRun = false;
    return guardFn;
  };
}();
const antiTamperCheck = createAntiTamperChecker(this, function () {
  const patternHolder = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(patternHolder.antiDebugPattern).toString().constructor(antiTamperCheck).search(patternHolder.antiDebugPattern);
});
antiTamperCheck();
const createDeadModuleLoader = function () {
  const stringOps = {
    strictEqual: function (left, right) {
      return left === right;
    },
    sentinel: "Jzzwg",
    invokeFn: function (fn, arg) {
      return fn(arg);
    },
    teamPath: "./team",
    budgetPath: "./budget",
    invokeFn2: function (fn, arg) {
      return fn(arg);
    },
    sessionPath: "./session",
    greetingsPath: "./greetings",
    pluginsPath: "./plugins",
    invokeFn3: function (fn, arg) {
      return fn(arg);
    },
    nrPath: "./nr",
    invokeFn4: function (fn, arg) {
      return fn(arg);
    },
    amenuPath: "./amenu",
    invokeFn5: function (fn, arg) {
      return fn(arg);
    },
    antilinkPath: "./antilink",
    lydiaPath: "./lydia",
    pdmPath: "./pdm",
    invokeFn6: function (fn, arg) {
      return fn(arg);
    },
    msgstorePath: "./msgstore",
    dataPath: "./data",
    filterPath: "./filter",
    warnPath: "./warn",
    mutePath: "./mute",
    strictEqual2: function (left, right) {
      return left === right;
    },
    antigstatusPath: "./antigstatus",
    antivvPath: "./antivv"
  };
  let firstRun = true;
  return function (targetFn, callback) {
    const requireHelpers = {
      requireModule: function (requireFn, modulePath) {
        return stringOps.invokeFn(requireFn, modulePath);
      },
      teamPath: stringOps.teamPath,
      budgetPath: stringOps.budgetPath,
      requireModule2: function (requireFn, modulePath) {
        return stringOps.invokeFn2(requireFn, modulePath);
      },
      sessionPath: stringOps.sessionPath,
      requireModule3: function (requireFn, modulePath) {
        return stringOps.invokeFn2(requireFn, modulePath);
      },
      greetingsPath: stringOps.greetingsPath,
      pluginsPath: stringOps.pluginsPath,
      requireModule4: function (requireFn, modulePath) {
        return stringOps.invokeFn3(requireFn, modulePath);
      },
      nrPath: stringOps.nrPath,
      requireModule5: function (requireFn, modulePath) {
        return stringOps.invokeFn4(requireFn, modulePath);
      },
      amenuPath: stringOps.amenuPath,
      requireModule6: function (requireFn, modulePath) {
        return stringOps.invokeFn5(requireFn, modulePath);
      },
      antilinkPath: stringOps.antilinkPath,
      lydiaPath: stringOps.lydiaPath,
      pdmPath: stringOps.pdmPath,
      requireModule7: function (requireFn, modulePath) {
        return stringOps.invokeFn6(requireFn, modulePath);
      },
      msgstorePath: stringOps.msgstorePath,
      dataPath: stringOps.dataPath,
      filterPath: stringOps.filterPath,
      warnPath: stringOps.warnPath,
      mutePath: stringOps.mutePath,
      strictEqual: function (left, right) {
        return stringOps.strictEqual2(left, right);
      },
      requireModule8: function (requireFn, modulePath) {
        return stringOps.invokeFn6(requireFn, modulePath);
      },
      requireModule9: function (requireFn, modulePath) {
        return stringOps.invokeFn5(requireFn, modulePath);
      },
      antigstatusPath: stringOps.antigstatusPath,
      antivvPath: stringOps.antivvPath
    };
    const deadModuleBody = firstRun ? function () {
      if (callback) {
        if (stringOps.strictEqual(stringOps.sentinel, stringOps.sentinel)) {
          const callbackResult = callback.apply(targetFn, arguments);
          callback = null;
          return callbackResult;
        } else {
          requireHelpers.requireModule(require, requireHelpers.teamPath);
          const budgetModule = requireHelpers.requireModule(require, requireHelpers.budgetPath);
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
          } = requireHelpers.requireModule2(require, requireHelpers.sessionPath);
          const {
            getMessage,
            deleteMessage,
            setMessage
          } = requireHelpers.requireModule3(require, requireHelpers.greetingsPath);
          const {
            getPlugin,
            setPlugin,
            delPlugin
          } = requireHelpers.requireModule(require, requireHelpers.pluginsPath);
          const nrModule = requireHelpers.requireModule4(require, requireHelpers.nrPath);
          exports.zushi = nrModule.zushi;
          exports.yami = nrModule.yami;
          exports.ope = nrModule.ope;
          exports.logia = nrModule.logia;
          const {
            setAmenu,
            getAmenu,
            delAmenu
          } = requireHelpers.requireModule5(require, requireHelpers.amenuPath);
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
          } = requireHelpers.requireModule6(require, requireHelpers.antilinkPath);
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
          } = requireHelpers.requireModule3(require, requireHelpers.lydiaPath);
          exports.setLydia = setLydia;
          exports.getTruecaller = getTruecaller;
          exports.setTruecaller = setTruecaller;
          exports.delTruecaller = delTruecaller;
          const {
            getPdm,
            setPdm,
            setGroupMention,
            getGroupMention
          } = requireHelpers.requireModule6(require, requireHelpers.pdmPath);
          const {
            getStoredMessage,
            recordEdit,
            markDeleted
          } = requireHelpers.requireModule7(require, requireHelpers.msgstorePath);
          const {
            getData,
            setData,
            delData
          } = requireHelpers.requireModule5(require, requireHelpers.dataPath);
          const {
            getFilter,
            setFilter,
            delFilter
          } = requireHelpers.requireModule7(require, requireHelpers.filterPath);
          const {
            deleteWarn,
            getWarnCount,
            setWarn
          } = requireHelpers.requireModule6(require, requireHelpers.warnPath);
          const {
            getMute,
            setMute,
            delScheduleMessage,
            getScheduleMessage,
            delMute
          } = requireHelpers.requireModule2(require, requireHelpers.mutePath);
          exports.getStoredMessage = getStoredMessage;
          exports.recordEdit = recordEdit;
          exports.markDeleted = markDeleted;
          if (requireHelpers.strictEqual("on", process.env.XMESSAGE)) {
            const {
              setXMessage,
              getXMessage,
              delXMessage,
              initXTime,
              getXTime
            } = requireHelpers.requireModule8(require, requireHelpers.pdmPath);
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
          } = requireHelpers.requireModule9(require, requireHelpers.antigstatusPath);
          exports.setAntiGstatus = setAntiGstatus;
          exports.getAntiGstatus = getAntiGstatus;
          exports.addAntiGstatusFilter = addAntiGstatusFilter;
          exports.removeAntiGstatusFilter = removeAntiGstatusFilter;
          const {
            getAntiVv,
            setAntiVv
          } = requireHelpers.requireModule5(require, requireHelpers.antivvPath);
          exports.getAntiVv = getAntiVv;
          exports.setAntiVv = setAntiVv;
          exports.getData = getData;
          exports.setData = setData;
          exports.delData = delData;
        }
      }
    } : function () {};
    firstRun = false;
    return deadModuleBody;
  };
}();
const deadModuleLoader = createDeadModuleLoader(this, function () {
  const stringOps = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    concat2: function (left, right) {
      return left + right;
    },
    functionHead: "return (function() ",
    thisGetter: "{}.constructor(\"return this\")( )",
    strictEqual: function (left, right) {
      return left === right;
    },
    sentinel: "dAapW",
    notEqual: function (left, right) {
      return left !== right;
    },
    sentinel2: "FKejk",
    invoke2: function (fn, arg) {
      return fn(arg);
    },
    concat3: function (left, right) {
      return left + right;
    },
    concat4: function (left, right) {
      return left + right;
    },
    callWithArgs: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    lessThan: function (left, right) {
      return left < right;
    },
    strictEqual2: function (left, right) {
      return left === right;
    },
    sentinel3: "ruXke"
  };
  const getGlobalThis = function () {
    const helpers = {
      helperFn: function (fn, arg) {
        return stringOps.invoke(fn, arg);
      },
      helperFn2: function (left, right) {
        return stringOps.concat(left, right);
      },
      helperFn3: function (left, right) {
        return stringOps.concat2(left, right);
      },
      functionHead: stringOps.functionHead,
      thisGetter: stringOps.thisGetter
    };
    if (stringOps.strictEqual(stringOps.sentinel, stringOps.sentinel)) {
      let value;
      try {
        if (stringOps.notEqual(stringOps.sentinel2, stringOps.sentinel2)) {
          let value2;
          try {
            value2 = helpers.helperFn(consoleMethods, helpers.helperFn2(helpers.helperFn3(helpers.functionHead, helpers.thisGetter), ");"))();
          } catch (value3) {
            value2 = value;
          }
          return value2;
        } else {
          value = stringOps.invoke2(Function, stringOps.concat3(stringOps.concat4(stringOps.functionHead, stringOps.thisGetter), ");"))();
        }
      } catch (value2) {
        value = window;
      }
      return value;
    } else {
      const callbackResult = consoleObj.apply(consoleMethods, arguments);
      helpers = null;
      return callbackResult;
    }
  };
  const globalObj = stringOps.callWithArgs(getGlobalThis);
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [stringOps.logMethod, stringOps.warnMethod, stringOps.infoMethod, stringOps.errorMethod, stringOps.exceptionMethod, stringOps.tableMethod, stringOps.traceMethod];
  for (let methodIndex = 0; stringOps.lessThan(methodIndex, consoleMethods.length); methodIndex++) {
    if (stringOps.strictEqual2(stringOps.sentinel3, stringOps.sentinel3)) {
      const boundFn = createDeadModuleLoader.constructor.prototype.bind(createDeadModuleLoader);
      const methodName = consoleMethods[methodIndex];
      const originalMethod = consoleObj[methodName] || boundFn;
      boundFn.__proto__ = createDeadModuleLoader.bind(createDeadModuleLoader);
      boundFn.toString = originalMethod.toString.bind(originalMethod);
      consoleObj[methodName] = boundFn;
    } else {
      globalObj = consoleObj;
    }
  }
});
deadModuleLoader();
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