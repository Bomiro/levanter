const createDevtoolsGuard = function () {
  const decoder = {
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "fAOVp"
  };
  const decoderAlias = decoder;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const decoder2 = {
      notEqual: function (left, right) {
        return decoderAlias.notEqual(left, right);
      },
      hiddenValue1: decoderAlias.hiddenValue1
    };
    const af = isFirstCall ? function () {
      if (decoder2.notEqual(decoder2.hiddenValue1, decoder2.hiddenValue1)) {
        return null;
      } else if (callback) {
        const ah = callback.apply(thisArg, arguments);
        callback = null;
        return ah;
      }
    } : function () {};
    isFirstCall = false;
    return af;
  };
}();
const devtoolsGuard = createDevtoolsGuard(this, function () {
  const decoder3 = {
    hiddenValue1: "(((.+)+)+)+$"
  };
  return devtoolsGuard.toString().search(decoder3.hiddenValue1).toString().constructor(devtoolsGuard).search(decoder3.hiddenValue1);
});
devtoolsGuard();
const createConsoleGuard = function () {
  const decoder4 = {
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "bAoPl",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "xwnsE",
    hiddenValue3: "YqJgT",
    hiddenValue4: "ErMZh"
  };
  const decoderAlias2 = decoder4;
  let isFirstCall = true;
  return function (thisArg, callback) {
    const decoder5 = {
      isEqual: function (left, right) {
        return decoderAlias2.isEqual(left, right);
      },
      hiddenValue1: decoderAlias2.hiddenValue1,
      notEqual: function (left, right) {
        return decoderAlias2.notEqual(left, right);
      },
      hiddenValue2: decoderAlias2.hiddenValue2,
      hiddenValue3: decoderAlias2.hiddenValue3
    };
    if (decoderAlias2.isEqual(decoderAlias2.hiddenValue4, decoderAlias2.hiddenValue4)) {
      const af = isFirstCall ? function () {
        if (decoder5.isEqual(decoder5.hiddenValue1, decoder5.hiddenValue1)) {
          if (callback) {
            if (decoder5.notEqual(decoder5.hiddenValue2, decoder5.hiddenValue3)) {
              const ag = callback.apply(thisArg, arguments);
              callback = null;
              return ag;
            } else {
              decoderAlias2.emptyDirSync(isFirstCall);
            }
          }
        } else {
          const aj = decoder5 ? function () {
            if (aj) {
              const aw = ap.apply(aq, arguments);
              au = null;
              return aw;
            }
          } : function () {};
          aj = false;
          return aj;
        }
      } : function () {};
      isFirstCall = false;
      return af;
    } else {
      throw new isFirstCall(thisArg.message || callback);
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const decoder6 = {
    isEqual: function (left, right) {
      return left === right;
    },
    rcxsb: "RCXSB",
    hiddenValue1: "jOCAT",
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue2: "FVIeR",
    hiddenValue3: "RnHpK",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    add2: function (left, right) {
      return left + right;
    },
    hiddenValue4: "return (function() ",
    hiddenValue5: "{}.constructor(\"return this\")( )",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue6: "ErPyN",
    invokeFn: function (fn) {
      return fn();
    },
    log: "log",
    warn: "warn",
    info: "info",
    error: "error",
    exception: "exception",
    table: "table",
    trace: "trace",
    isLessThan: function (left, right) {
      return left < right;
    }
  };
  const a8 = function () {
    if (decoder6.isEqual(decoder6.rcxsb, decoder6.hiddenValue1)) {
      try {
        ad.emptyDirSync(af);
      } catch (error) {
        ah.logger.error("Failed to clear temp directory: " + error.message);
      }
    } else {
      let ad;
      try {
        if (decoder6.isEqual2(decoder6.hiddenValue2, decoder6.hiddenValue3)) {
          ab[ac] = ad[af];
        } else {
          ad = decoder6.callFn(Function, decoder6.add(decoder6.add2(decoder6.hiddenValue4, decoder6.hiddenValue5), ");"))();
        }
      } catch (error) {
        if (decoder6.notEqual(decoder6.hiddenValue6, decoder6.hiddenValue6)) {
          const ai = ad ? function () {
            if (ai) {
              const aw = ap.apply(aq, arguments);
              au = null;
              return aw;
            }
          } : function () {};
          aj = false;
          return ai;
        } else {
          ad = window;
        }
      }
      return ad;
    }
  };
  const a9 = decoder6.invokeFn(a8);
  const aa = a9.console = a9.console || {};
  const ab = [decoder6.log, decoder6.warn, decoder6.info, decoder6.error, decoder6.exception, decoder6.table, decoder6.trace];
  for (let index = 0; decoder6.isLessThan(index, ab.length); index++) {
    const ad = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const af = ab[index];
    const ag = aa[af] || ad;
    ad.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    ad.toString = ag.toString.bind(ag);
    aa[af] = ad;
  }
});
consoleGuard();
const browserId3Writer = require("browser-id3-writer");
const {
  loadBaileys: loadBaileys
} = require("./baileys");
let delay;
let isJidGroup;
let isJidUser;
let getBinaryNodeChild;
let getBinaryNodeChildren;
loadBaileys().then(baileys => {
  delay = baileys.delay;
  isJidGroup = baileys.isJidGroup;
  isJidUser = baileys.isJidUser;
  getBinaryNodeChild = baileys.getBinaryNodeChild;
  getBinaryNodeChildren = baileys.getBinaryNodeChildren;
}).catch(error => {
  process.stderr.write("lib/index.js top-level load failed: " + error.message + "\n");
});
const {
  default: axios
} = require("axios");
const childProcess = require("child_process");
const pinoPretty = require("pino-pretty");
const os = require("os");
const path = require("path");
const simpleGit = require("simple-git");
const pino = require("pino");
const fsExtra = require("fs-extra");
const moment = require("moment");
const formData = require("form-data");
const stripMarkdownMarkers = text => text.replace(/\^/g, "").replace(/\*\*/g, "*");
exports.sleep = async (ms = 1) => {
  const decoder7 = {
    invokeFn: function (fn) {
      return fn();
    },
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  delay ||= (await decoder7.invokeFn(loadBaileys)).delay;
  await decoder7.callFn(delay, ms);
};
const appConfig = require("../config");
exports.getDate = () => {
  const decoder8 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    timezoneModule: "moment-timezone",
    defaultTimezone: "UTC",
    timeFormat: "hh:mm A",
    dateFormat: "DD/MM/YYYY"
  };
  const momentTimezone = decoder8.callFn(require, decoder8.timezoneModule);
  const timezone = appConfig.TIMEZONE || process.env.TZ || decoder8.defaultTimezone;
  const zonedDate = momentTimezone.tz(new Date(), timezone);
  return [zonedDate.toDate(), zonedDate.format(decoder8.timeFormat), zonedDate.format(decoder8.dateFormat)];
};
const prettyPrintOptions = {
  colorize: !0,
  levelFirst: !0,
  translateTime: "SYS:HH:MM:ss dd-mm-yy",
  ignore: "pid,hostname"
};
const prettyPrintStream = pinoPretty(prettyPrintOptions);
exports.logger = pino.pino({
  level: "trace"
}, prettyPrintStream);
process.on("uncaughtException", error => {
  const decoder9 = {
    uncaughtException: "Uncaught Exception",
    eaddrinuse: "EADDRINUSE"
  };
  const errorMessage = error.message || error;
  exports.logger.error(error, decoder9.uncaughtException);
  if (!errorMessage.includes(decoder9.eaddrinuse)) {
    process.exit(1);
  }
});
process.on("unhandledRejection", (reason, promise) => {
  const decoder10 = {
    unhandledRejection: "Unhandled Rejection"
  };
  exports.logger.error(reason, decoder10.unhandledRejection);
});
exports.lang = require("./lang");
const parseNewsLetterJid = url => {
  const match = url.match(/^https:\/\/whatsapp\.com\/channel\/([^\/]+)(?:\/([^\/]+))?\/?$/);
  if (match) {
    return {
      channelId: match[1],
      serverId: match[2]
    };
  } else {
    return null;
  }
};
exports.parseNewsLetterJId = parseNewsLetterJid;
const botConfig = require("./config");
const {
  getMention: getMention,
  enableMention: enableMention,
  getMessage: getMessage,
  setMessage: setMessage,
  deleteMessage: deleteMessage,
  mentionMessage: mentionMessage,
  deleteCreds: deleteCreds,
  deleteKeys: deleteKeys,
  setPlugin: setPlugin,
  getPlugin: getPlugin,
  delPlugin: delPlugin,
  setPdm: setPdm,
  setWarn: setWarn,
  setMute: setMute,
  getMute: getMute,
  deleteWarn: deleteWarn,
  getFilter: getFilter,
  setFilter: setFilter,
  deleteFilter: deleteFilter,
  setLydia: setLydia,
  getAntiLink: getAntiLink,
  setAntiLink: setAntiLink,
  getMsg: getMsg,
  getSpam: getSpam,
  setSpam: setSpam,
  setAntiSpamLevel: setAntiSpamLevel,
  setAntiSpamAction: setAntiSpamAction,
  setWord: setWord,
  getWord: getWord,
  addWord: addWord,
  removeWord: removeWord,
  getGids: getGids,
  getFake: getFake,
  setFake: setFake,
  getStoredMessage: getStoredMessage,
  recordEdit: recordEdit,
  markDeleted: markDeleted,
  getBudget: getBudget,
  setBudget: setBudget,
  delBudget: delBudget,
  delScheduleMessage: delScheduleMessage,
  getScheduleMessage: getScheduleMessage,
  zushi: zushi,
  yami: yami,
  ope: ope,
  logia: logia,
  setAmenu: setAmenu,
  getAmenu: getAmenu,
  delAmenu: delAmenu,
  getTruecaller: getTruecaller,
  setTruecaller: setTruecaller,
  delTruecaller: delTruecaller,
  setGroupMention: setGroupMention,
  getGroupMention: getGroupMention,
  setAntiGstatus: setAntiGstatus,
  getAntiGstatus: getAntiGstatus,
  addAntiGstatusFilter: addAntiGstatusFilter,
  removeAntiGstatusFilter: removeAntiGstatusFilter,
  getAntiVv: getAntiVv,
  setAntiVv: setAntiVv,
  setAllowedUrl: setAllowedUrl,
  addCode: addCode,
  removeCode: removeCode
} = require("./db/");
const backup = require("./backup");
const {
  getScheduleStatus: getScheduleStatus,
  delScheduleStatus: delScheduleStatus
} = require("./db/mute");
const stripWhitespace = text => text.replace(/\s/g, "");
const {
  getName: getName,
  resetMsgs: resetMsgs,
  getMsgs: getMsgs,
  getContact: getContact,
  setContact: setContact,
  delContact: delContact
} = require("./db/store");
exports.zushi = zushi;
exports.yami = yami;
exports.ope = ope;
exports.logia = logia;
exports.setAmenu = setAmenu;
exports.getAmenu = getAmenu;
exports.delAmenu = delAmenu;
exports.getTruecaller = getTruecaller;
appConfig.logger = exports.logger;
const repoUrl = "https://github.com/lyfe00011/levanter.git";
exports.sortObject = object => {
  const sortedKeys = Object.keys(object).sort();
  const sortedObject = {};
  sortedKeys.forEach(key => {
    sortedObject[key] = object[key];
  });
  return sortedObject;
};
const {
  parsedJid: parsedJid,
  getUrl: getUrl,
  waWebVersion: waWebVersion,
  genButtonMessage: genButtonMessage,
  yts: yts,
  forwardOrBroadCast: forwardOrBroadCast,
  ctt: ctt,
  addSpace: addSpace,
  textToStylist: textToStylist,
  stylishTextGen: stylishTextGen,
  formatTime: formatTime,
  clearFiles: clearFiles,
  isUrl: isUrl,
  rmComma: rmComma,
  enableAntiFake: enableAntiFake,
  antiList: antiList,
  parseGistUrls: parseGistUrls,
  pluginsList: pluginsList,
  getQuote: getQuote,
  secondsToHms: secondsToHms,
  genHydratedButtons: genHydratedButtons,
  genListMessage: genListMessage,
  trt: trt,
  getFloor: getFloor,
  levanter: levanter,
  store: store,
  song: song,
  escapeRegExp: escapeRegExp
} = require("./utils");
const {
  downloadVideo: downloadVideo,
  downloadAudio: downloadAudio,
  getVideoInfo: getVideoInfo
} = require("./youtube");
const {
  startYtLogin: startYtLogin,
  clearYtCreds: clearYtCreds,
  isYtLoggedIn: isYtLoggedIn
} = require("./yt-auth");
exports.startYtLogin = startYtLogin;
exports.clearYtCreds = clearYtCreds;
exports.isYtLoggedIn = isYtLoggedIn;
const ytUrlRegex = /(?:http(?:s|):\/\/|)(?:(?:www\.|)youtube(?:\-nocookie|)\.com\/(?:watch\?.*(?:|\&)v=|embed|shorts\/|v\/)|youtu\.be\/)([-_0-9A-Za-z]{11})/;
exports.YT_URL_REGEX = ytUrlRegex;
const parseFilenameFromHeader = header => {
  const decoder11 = {
    hiddenValue1: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
    looseNotEqual: function (left, right) {
      return left != right;
    }
  };
  const decoderAlias3 = decoder11;
  const filenameMatch = new RegExp(decoderAlias3.hiddenValue1).exec(header);
  if (decoderAlias3.looseNotEqual(null, filenameMatch) && filenameMatch[1]) {
    return filenameMatch[1].replace(/['"]/g, "");
  } else {
    return header;
  }
};
exports.takeScreenshot = async (url, fullPage) => {
  const decoder12 = {
    httpPrefix: "http",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    fullPageParam: "&full=true",
    arrayBufferType: "arraybuffer",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "lWWQW"
  };
  if (!url.startsWith(decoder12.httpPrefix)) {
    url = "https://" + url;
  }
  let screenshotUrl = "https://levanter.onrender.com/ss?url=" + decoder12.callFn(encodeURIComponent, url);
  if (fullPage) {
    screenshotUrl += decoder12.fullPageParam;
  }
  try {
    const requestOptions = {
      responseType: decoder12.arrayBufferType
    };
    return (await axios.get(screenshotUrl, requestOptions)).data;
  } catch (error) {
    if (decoder12.isEqual(decoder12.hiddenValue1, decoder12.hiddenValue1)) {
      throw new Error(exports.lang.extra.screenshot_error);
    } else {
      throw new decoder12(screenshotUrl.message || ac);
    }
  }
};
exports.secondsToHms = secondsToHms;
exports.getQuote = getQuote;
exports.isUrl = isUrl;
exports.levanter = levanter;
exports.fetch = (...args) => import("node-fetch").then(({
  default: fetchModule
}) => fetchModule(...args));
const {
  nameFromUrl: nameFromUrl,
  getBuffer: getBuffer,
  getJson: getJson,
  download: download
} = require("./fetch");
exports.download = download;
const mute = require("./mute");
const events = require("./events");
const {
  stopInstance: stopInstance,
  restartInstance: restartInstance
} = require("./pm2");
const {
  removeBg: removeBg
} = require("./rmbg");
const {
  iChecker: iChecker
} = require("./test/test");
const truecallerClient = {};
const bingBaseUrl = "https://www.bing.com";
const createBingConversation = async headers => {
  const decoder13 = {
    isGreaterThan: function (left, right) {
      return left > right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    multiply: function (left, right) {
      return left * right;
    },
    looseEqual: function (left, right) {
      return left == right;
    },
    looseEqual2: function (left, right) {
      return left == right;
    },
    add: function (left, right) {
      return left + right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    blackColor: "black",
    greenColor: "green",
    redColor: "red",
    justifyAlign: "justify",
    isLessThan: function (left, right) {
      return left < right;
    },
    add2: function (left, right) {
      return left + right;
    },
    helveticaFont: "Helvetica",
    add3: function (left, right) {
      return left + right;
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    fdrlt: "FDRLT",
    conversationSignatureHeader: "x-sydney-encryptedconversationsignature",
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue1: "nSfJw",
    hiddenValue2: "tqQpx",
    responseParseError: "failed to parse response body"
  };
  const requestOptions = {
    headers: headers
  };
  const response = await decoder13.callWithTwoArgs(fetch, bingBaseUrl + "/turing/conversation/create?bundleVersion=1.864.15", requestOptions);
  const responseText = await response.text();
  try {
    if (decoder13.isEqual(decoder13.fdrlt, decoder13.fdrlt)) {
      const parsedResponse = JSON.parse(responseText);
      parsedResponse.encryptedConversationSignature = response.headers.get(decoder13.conversationSignatureHeader) ?? null;
      return parsedResponse;
    } else if (response) {
      const ag = ag.apply(ah, arguments);
      ai = null;
      return ag;
    }
  } catch (error) {
    if (decoder13.isEqual2(decoder13.hiddenValue1, decoder13.hiddenValue2)) {
      const decoder14 = {
        isGreaterThan: function (left, right) {
          return decoder13.isGreaterThan(left, right);
        },
        subtract: function (left, right) {
          return decoder13.subtract(left, right);
        },
        multiply: function (left, right) {
          return decoder13.multiply(left, right);
        },
        looseEqual: function (left, right) {
          return decoder13.looseEqual(left, right);
        },
        looseEqual2: function (arg1, arg2) {
          return decoder13.looseEqual2(arg1, arg2);
        },
        add: function (left, right) {
          return decoder13.add(left, right);
        },
        callFn: function (fn, arg) {
          return decoder13.callFn(fn, arg);
        },
        blackColor: decoder13.blackColor,
        greenColor: decoder13.greenColor,
        looseEqual22: function (arg1, arg2) {
          return decoder13.looseEqual2(arg1, arg2);
        },
        redColor: decoder13.redColor,
        justifyAlign: decoder13.justifyAlign
      };
      let aj = decoder13.callFn(az, aA);
      if (decoder13.isLessThan(decoder13.add(aB, decoder13.multiply(3, aj)), aC)) {
        aD = decoder13.add2(aE, 5);
      } else {
        this.addPage();
      }
      this.font(decoder13.helveticaFont).fontSize(11);
      aF.forEach((item, index) => {
        const ba = decoder14.isGreaterThan(item.length, 20) ? 20 : decoder14.subtract(25, decoder14.multiply(3, item.length));
        const bb = decoder14.looseEqual(0, index) ? aj : decoder14.looseEqual(1, index) ? 120 : decoder14.looseEqual2(2, index) ? 210 : decoder14.add(450, ba);
        aX = decoder14.looseEqual2(2, index) ? 220 : aY;
        aj = decoder14.callFn(aZ, b0);
        let bc = decoder14.blackColor;
        if (decoder14.looseEqual(3, index) && item.startsWith("+")) {
          bc = decoder14.greenColor;
          item = item.replace("+", "");
        } else if (decoder14.looseEqual22(3, index) && item.startsWith("-")) {
          bc = decoder14.redColor;
          item = item.replace("-", "");
        }
        this.fillColor(bc);
        this.text(item, bb, b1, {
          width: b2,
          align: decoder14.justifyAlign
        });
      });
      aN = aO.max(decoder13.add(aP, aj), aQ);
      this.moveTo(aR, decoder13.subtract(aS, 2.5)).lineTo(decoder13.add3(aT, aU), decoder13.subtract(aV, 2.5)).lineWidth(1).dash(1, {
        space: 0.5
      }).opacity(0.1).stroke().opacity(1);
    } else {
      throw new Error(decoder13.responseParseError);
    }
  }
};
const copilot = require("./copilot");
let bingConversations = {};
let bingConversationTimeouts = {};
const bingConversationTtlMs = 900000;
exports.bing = async (message, clientId) => {
  const decoder15 = {
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "GfKZP",
    invokeFn: function (fn) {
      return fn();
    },
    notEqual2: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "EZkVL",
    hiddenValue3: "XplKc",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  try {
    if (decoder15.notEqual2(decoder15.hiddenValue2, decoder15.hiddenValue3)) {
      bingConversations[clientId] ||= new copilot(botConfig[clientId].env.BING_COOKIE);
      if (bingConversationTimeouts[clientId]) {
        decoder15.callFn(clearTimeout, bingConversationTimeouts[clientId]);
      }
      bingConversationTimeouts[clientId] = decoder15.callWithTwoArgs(setTimeout, () => {
        if (decoder15.notEqual(decoder15.hiddenValue1, decoder15.hiddenValue1)) {
          if (!decoder15) {
            return [];
          }
          const af = (chatRequest = ac.replace(/[+\s]+/g, "")).match(/\d+/g);
          return af || [];
        } else if (bingConversations[clientId]) {
          bingConversations[clientId].resetConversation();
          delete bingConversations[clientId];
          delete bingConversationTimeouts[clientId];
        }
      }, bingConversationTtlMs);
      const chatRequest = {
        prompt: message
      };
      return (await bingConversations[clientId].chat(chatRequest)).result;
    } else {
      ab.logger.error(ac);
      if (ad) {
        decoder15.invokeFn(af);
      }
      return !1;
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
const matchSpotifyUrl = url => {
  const decoder16 = {
    hiddenValue1: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?"
  };
  const spotifyPattern = new RegExp(decoder16.hiddenValue1);
  const match = url.match(spotifyPattern);
  return !!match && !!match[2] && match[1];
};
exports.IsSpotify = a7 => matchSpotifyUrl(a7);
const truecallerAuthState = {
  number: "",
  otp: "",
  login: !1,
  id: "",
  token: ""
};
const truecallerAuth = truecallerAuthState;
const koyebApiBaseUrl = "https://right-annmaria-lev-8a3a4814.koyeb.app";
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
exports.dowloadTrack = async a8 => {
  const decoder17 = {
    arraybuffer: "arraybuffer",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    contentDisposition: "content-disposition",
    http: "http",
    hiddenValue1: "track.mp3",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "dfWWk"
  };
  try {
    const aa = {
      responseType: decoder17.arraybuffer
    };
    const ab = await axios.get(koyebApiBaseUrl + "/spotify/download/?url=" + a8, aa);
    return {
      title: decoder17.callFn(parseFilenameFromHeader, ab.headers[decoder17.contentDisposition]) || (a8.startsWith(decoder17.http) ? decoder17.hiddenValue1 : a8 + ".mp3"),
      buffer: ab.data
    };
  } catch (error) {
    if (decoder17.notEqual(decoder17.hiddenValue2, decoder17.hiddenValue2)) {
      throw new decoder17(aa.message);
    } else {
      throw new Error(exports.lang.plugins.common.spotify_download_failed);
    }
  }
};
exports.getSpotifyPlaylist = async a7 => {
  try {
    return (await axios.get(koyebApiBaseUrl + "/spotify/playlist/?url=" + a7)).data.result;
  } catch (error) {
    throw new Error(exports.lang.plugins.common.spotify_playlist_failed);
  }
};
exports.parseSchedule = a8 => {
  const decoder18 = {
    add: function (left, right) {
      return left + right;
    },
    onceSchedule: "once",
    repeatSchedule: "repeat",
    everySchedule: "every"
  };
  const decoderAlias4 = decoder18;
  const ab = /[\w-]+@(s\.whatsapp\.net|g\.us)/g;
  const ac = a8.match(ab) || [];
  const ad = a8.replace(ab, "").trim().replace(/^,|,$/g, "").trim();
  const af = ad.match(/^([0-9*\/\- ,:]+)/);
  const ag = af ? af[0].trim() : null;
  let ah = ag ? ad.slice(decoderAlias4.add(ad.indexOf(ag), ag.length))?.replace(/^[, ]+/, "").trim() : null;
  let ai = decoderAlias4.onceSchedule;
  if (ah && (ah.includes(decoderAlias4.repeatSchedule) || ah.includes(decoderAlias4.everySchedule))) {
    ai = decoderAlias4.repeatSchedule;
  }
  return {
    jids: ac,
    time: ag,
    once: ai
  };
};
exports.nlpSchedule = async (a8, a9) => {
  const decoder19 = {
    utf8: "utf8",
    looseEqual: function (left, right) {
      return left == right;
    },
    object: "object",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "WTTav",
    hiddenValue2: "AuYBs",
    once: "once"
  };
  const [ab, ac] = exports.getDate();
  const ad = "You are a helpful assistant that extracts schedule details from natural language for a WhatsApp bot.\nCurrent local time: " + ac + " (" + new Date(ab).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Time Format**: Convert the schedule to a dash-separated string: \"minute-hour-day-month-dayOfWeek\".\n   - minute: 0-59\n   - hour: 0-23 (24-hour format)\n   - day: 1-31\n   - month: 1-12\n   - dayOfWeek: 0-6 (0 is Sunday)\n   - Use '*' for any field that repeats (e.g., \"every day at 10am\" -> \"0-10-*-*-*\").\n2. **JIDs**: Extract mentioned WhatsApp JIDs.\n   - User JIDs: Often look like \"919876543210@s.whatsapp.net\".\n   - Group JIDs: Often look like \"1234567890-5678@g.us\" or \"1234567890@g.us\".\n3. **Repetition**: Detect if it's a one-time thing (\"once\") or recurring (\"repeat\").\n   - Recurring keywords: every, daily, weekly, each, always\n     Hindi/Urdu: har din, har roz, haftay mein, har hafte\n     Arabic: يومياً, أسبوعياً, كل يوم, كل أسبوع\n     Bengali: প্রতিদিন, প্রতি সপ্তাহে, সবসময়\n     Spanish: cada día, diariamente, semanalmente, siempre\n     French: chaque jour, quotidien, hebdomadaire, toujours\n     Turkish: her gün, günlük, haftalık, her zaman\n     Indonesian: setiap hari, harian, mingguan, selalu\n     Russian: каждый день, ежедневно, еженедельно, всегда\n   - One-time keywords: once, tomorrow, next, on (date)\n     Hindi/Urdu: kal, agla, ek baar, sirf ek baar\n     Arabic: مرة واحدة, غداً, القادم\n     Bengali: একবার, আগামীকাল, পরের\n     Spanish: una vez, mañana, próximo\n     French: une fois, demain, prochain\n     Turkish: bir kez, yarın, gelecek\n     Indonesian: sekali, besok, depan\n     Russian: один раз, завтра, следующий\n\nRespond ONLY with a JSON object:\n{\n  \"time\": \"min-hour-day-month-dayOfWeek\",\n  \"jids\": [\"jid1\", \"jid2\"],\n  \"once\": \"once\" | \"repeat\"\n}";
  try {
    if (decoder19.isEqual(decoder19.hiddenValue1, decoder19.hiddenValue2)) {
      let ag = ac.response.data;
      ag = ad.isBuffer(ag) ? ag.toString(decoder19.utf8) : ag && decoder19.looseEqual(decoder19.object, typeof ag) ? ag.error?.message || af.stringify(ag) : decoder19.looseEqual(null, ag) ? "" : decoder19.callFn(ag, ag);
      return ("" + ah.response.status + (ag ? decoder19.add(" ", ag) : "")).slice(0, 240);
    } else {
      const ag = (await exports.nlpComplete(ad + "\n\nUser input: \"" + a8 + "\"", a9)).data.replace(/```json/g, "").replace(/```/g, "").trim();
      const ah = JSON.parse(ag);
      const ai = {
        time: ah.time,
        jids: ah.jids || [],
        once: ah.once || decoder19.once
      };
      return ai;
    }
  } catch (error) {
    return null;
  }
};
exports.nlpBudget = async (a7, a8) => {
  const decoder20 = {
    hiddenValue1: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
    looseNotEqual: function (left, right) {
      return left != right;
    },
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "tHdPc",
    hiddenValue3: "qahAV",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    income: "income",
    expense: "expense"
  };
  const [aa,, ab] = exports.getDate();
  const ac = "You are a helpful assistant that extracts budget/financial transaction details from natural language for a WhatsApp bot.\nCurrent date: " + ab + " (" + new Date(aa).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi (Romanized or Devanagari), Urdu, Arabic, Bengali, Malayalam (Romanized or script), Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Type**: Determine if the transaction is \"income\" or \"expense\".\n   - Income: salary, earned, received, got paid, freelance, bonus, refund, cashback, sold, profit\n     Hindi/Urdu: mili, aaya, kamaya, tankhwah, salary mili\n     Arabic: راتب, استلمت, دخل, بعت\n     Bengali: পেয়েছি, বেতন, আয়\n     Spanish: recibí, salario, ingreso, gané\n     French: reçu, salaire, revenu, gagné\n     Turkish: aldım, maaş, gelir\n     Indonesian: dapat, gaji, terima\n     Russian: получил, зарплата, доход\n   - Expense: spent, paid, bought, cost, bill, rent, food, taxi, coffee, subscription, fee\n     Hindi/Urdu: kharch, diya, liya, kharida, bhara\n     Arabic: صرفت, دفعت, اشتريت, حساب\n     Bengali: খরচ, দিয়েছি, কিনেছি\n     Spanish: gasté, pagué, compré\n     French: dépensé, payé, acheté\n     Turkish: harcadım, ödedim, aldım\n     Indonesian: habis, bayar, beli\n     Russian: потратил, заплатил, купил\n   - If ambiguous, default to \"expense\".\n\n2. **Amount**: Extract the numeric amount. Must be a positive number.\n   - Handle currency symbols ($, Rs, ₹, USD, ر.س, ₽, €, ₺, Rp, etc.) — extract only the number.\n\n3. **Category**: Classify into one of these categories:\n   food, transport, shopping, entertainment, bills, rent, salary, freelance, investment, health, education, groceries, subscriptions, travel, gifts, utilities, other\n   - Pick the most specific match. If none fits, use \"other\".\n\n4. **Remark**: A brief description (max 5 words) in the SAME language the user used.\n   - If no extra context, use empty string \"\".\n\nRespond ONLY with a JSON object:\n{\n  \"type\": \"income\" | \"expense\",\n  \"amount\": <number>,\n  \"category\": \"<string>\",\n  \"remark\": \"<string>\"\n}";
  try {
    if (decoder20.notEqual(decoder20.hiddenValue2, decoder20.hiddenValue3)) {
      const ad = (await exports.nlpComplete(ac + "\n\nUser input: \"" + a7 + "\"", a8)).data.replace(/```json/g, "").replace(/```/g, "").trim();
      const af = JSON.parse(ad);
      if (af.type && af.amount && !decoder20.callFn(isNaN, af.amount) && af.category) {
        return {
          type: decoder20.isEqual(decoder20.income, af.type) ? decoder20.income : decoder20.expense,
          amount: Math.abs(decoder20.callFn(Number, af.amount)),
          category: af.category.toLowerCase(),
          remark: af.remark || ""
        };
      } else {
        return null;
      }
    } else {
      const ah = new aa(decoder20.hiddenValue1).exec(ab);
      if (decoder20.looseNotEqual(null, ah) && ah[1]) {
        return ah[1].replace(/['"]/g, "");
      } else {
        return ac;
      }
    }
  } catch (error) {
    return null;
  }
};
const {
  addExif: addExif,
  getFfmpegBuffer: getFfmpegBuffer,
  cropsticker: cropsticker,
  sticker: sticker,
  audioCut: audioCut,
  avm: avm,
  videoHeightWidth: videoHeightWidth,
  videoTrim: videoTrim,
  mergeVideo: mergeVideo,
  blackVideo: blackVideo,
  cropVideo: cropVideo,
  SpeachToText: SpeachToText,
  videoToGif: videoToGif,
  circleSticker: circleSticker,
  hasAudioStream: hasAudioStream,
  addAudioToVideo: addAudioToVideo
} = require("./fFmpeg");
const {
  aliveMessage: aliveMessage,
  getUptime: getUptime,
  uptimeQuoteReplace: uptimeQuoteReplace
} = require("./alive");
const {
  setCmd: setCmd,
  getCmd: getCmd,
  delCmd: delCmd,
  phonesList: phonesList
} = require("./cmd");
const {
  participateInVote: participateInVote,
  newVote: newVote
} = require("./vote");
const {
  greetingsPreview: greetingsPreview,
  genGreetings: genGreetings,
  enableGreetings: enableGreetings,
  clearGreetings: clearGreetings
} = require("./greetings");
const {
  getImgUrl: getImgUrl,
  buttonMessage: buttonMessage,
  toPdf: toPdf,
  getCommon: getCommon,
  getGPTResponse: getGPTResponse,
  getDallEResponse: getDallEResponse
} = require("./misc");
const phoneNumberParser = {};
const pdfkit = require("pdfkit");
const {
  setVar: setVar,
  getVars: getVars,
  delVar: delVar,
  upKoyeb: upKoyeb,
  updateRender: updateRender
} = require("./vars");
const {
  setData: setData,
  getData: getData,
  delData: delData
} = require("./db");
const {
  fontType: fontType
} = require("./fancy");
const {
  ticTacToe: ticTacToe,
  isGameActive: isGameActive,
  deleteTicTacToe: deleteTicTacToe
} = require("./tictactoe");
const {
  setCmdState: setCmdState
} = require("./db/cmd");
const {
  textMaker: textMaker
} = require("./textmaker");
const {
  genThumbnail: genThumbnail,
  extractVideoThumb: extractVideoThumb,
  TEMP_DIR: TEMP_DIR
} = require("./constant");
exports.genThumbnail = genThumbnail;
exports.extractVideoThumb = extractVideoThumb;
exports.TEMP_DIR = TEMP_DIR;
exports.setBudget = setBudget;
exports.delBudget = delBudget;
const {
  photoEditor: photoEditor
} = require("./editors");
const {
  img: img
} = require("./img");
exports.isValidDate = date => moment(date, "D MMMM YYYY").isValid();
const truecallerLoginPrompt = exports.lang.plugins.common.truecaller_login_prompt;
const {
  instagram: instagram,
  facebook: facebook,
  story: story,
  tiktok: tiktok,
  twitter: twitter,
  y2mate: y2mate,
  pinterest: pinterest,
  pinterestSearch: pinterestSearch,
  webpToMp4: webpToMp4,
  mediafire: mediafire,
  apkMirror: apkMirror,
  reddit: reddit
} = require("./ss/");
const {
  lydia: lydia,
  chatBot: chatBot
} = require("./lydia");
exports.bot = events.addCommand;
exports.chainCmd = async (commandName, message, extraArgs) => {
  if (events.cammands[commandName]) {
    await events.cammands[commandName].function(message, extraArgs);
  }
};
const extractPluginTriggers = a8 => {
  const decoder21 = {
    isGreaterThan: function (left, right) {
      return left > right;
    }
  };
  const decoderAlias5 = decoder21;
  const ab = [...a8.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
  if (decoderAlias5.isGreaterThan(ab.length, 0)) {
    return ab.map((item, index) => ({
      on: item[1],
      type: item[2]
    }));
  } else {
    return [];
  }
};
exports.removePlugin = (pluginName, clientId) => {
  const decoder22 = {
    add: function (left, right) {
      return left + right;
    },
    add2: function (left, right) {
      return left + right;
    },
    hiddenValue1: "../eplugins/",
    hiddenValue2: ".js",
    utf8: "utf-8",
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  const pluginPath = path.join(__dirname, decoder22.add(decoder22.add2(decoder22.add(decoder22.hiddenValue1, clientId), pluginName), decoder22.hiddenValue2));
  if (!fsExtra.existsSync(pluginPath)) {
    return;
  }
  const readOptions = {
    encoding: decoder22.utf8
  };
  const pluginSource = fsExtra.readFileSync(pluginPath, readOptions);
  const pluginCommands = decoder22.callFn(pluginsList, pluginSource);
  const pluginTriggers = decoder22.callFn(extractPluginTriggers, pluginSource);
  for (const commandName of pluginCommands) {
    if (botConfig[clientId]?.cammands) {
      delete botConfig[clientId].cammands[commandName];
    }
  }
  for (const trigger of pluginTriggers) {
    if (botConfig[clientId]?.cammands) {
      delete botConfig[clientId].cammands["" + trigger.on + trigger.type];
    }
  }
  delete require.cache[require.resolve(pluginPath)];
  fsExtra.unlinkSync(pluginPath);
};
exports.installPlugin = (pluginPath, pluginClient) => {
  const decoder23 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    timezoneModule: "moment-timezone",
    defaultTimezone: "UTC",
    timeFormat: "hh:mm A",
    dateFormat: "DD/MM/YYYY",
    epluginPath: "/eplugin",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "ejPXp"
  };
  try {
    botConfig.plc = pluginClient;
    botConfig.pt = pluginPath.includes(decoder23.epluginPath);
    decoder23.callFn(require, pluginPath);
  } finally {
    if (decoder23.notEqual(decoder23.hiddenValue1, decoder23.hiddenValue1)) {
      const ab = decoder23.callFn(ab, decoder23.timezoneModule);
      const ac = ac.TIMEZONE || ad.env.TZ || decoder23.defaultTimezone;
      const ad = ab.tz(new af(), ac);
      return [ad.toDate(), ad.format(decoder23.timeFormat), ad.format(decoder23.dateFormat)];
    } else {
      botConfig.plc = null;
      botConfig.pt = null;
    }
  }
};
exports.addTask = mute.addTask;
exports.getGPTResponse = getGPTResponse;
const expectedCheckerToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
exports.getDallEResponse = getDallEResponse;
exports.setupBackupCron = backup.setupBackupCron;
exports.escapeRegExp = escapeRegExp;
const checkerResult = iChecker();
const fallbackGroqApiKey = Buffer.from("Z3NrX0NNWHpRTXRwSVlSODNIRDhxWmsxV0dkeWIzRllzWjEydFBYN0xhTFpRMlVNUTVmSW9aWU0=", "base64").toString("utf-8");
class PdfTableDocument extends pdfkit {
  constructor(a7) {
    super(a7);
  }
  create(a7) {
    const decoder24 = {
      justifyAlign: "justify",
      callWithTwoArgs: function (fn, arg1, arg2) {
        return fn(arg1, arg2);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      hiddenValue1: "XAjGY",
      hiddenValue2: "OCasQ",
      add: function (left, right) {
        return left + right;
      },
      looseEqual: function (left, right) {
        return left == right;
      },
      looseEqual2: function (left, right) {
        return left == right;
      },
      hiddenValue3: "/eplugin",
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      isEqual: function (left, right) {
        return left === right;
      },
      hiddenValue4: "YkXzq",
      hiddenValue5: "eAYvy",
      isGreaterThan: function (left, right) {
        return left > right;
      },
      subtract: function (left, right) {
        return left - right;
      },
      multiply: function (left, right) {
        return left * right;
      },
      looseEqual3: function (left, right) {
        return left == right;
      },
      looseEqual4: function (left, right) {
        return left == right;
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      black: "black",
      green: "green",
      red: "red",
      hiddenValue6: "VnIfw",
      hiddenValue7: "bJMzl",
      isLessThan: function (left, right) {
        return left < right;
      },
      multiply2: function (left, right) {
        return left * right;
      },
      helvetica: "Helvetica",
      add2: function (left, right) {
        return left + right;
      },
      subtract2: function (left, right) {
        return left - right;
      },
      subtract3: function (left, right) {
        return left - right;
      },
      divide: function (left, right) {
        return left / right;
      },
      subtract4: function (left, right) {
        return left - right;
      },
      pageadded: "pageAdded",
      helveticaBold: "Helvetica-Bold",
      multiply3: function (left, right) {
        return left * right;
      },
      add3: function (left, right) {
        return left + right;
      },
      callFn4: function (fn, arg) {
        return fn(arg);
      },
      add4: function (left, right) {
        return left + right;
      },
      subtract5: function (left, right) {
        return left - right;
      }
    };
    let a9 = this.page.margins.left;
    let aa = this.y;
    const ab = a7.headers.length;
    const ac = decoder24.subtract(decoder24.subtract3(this.page.width, this.page.margins.left), this.page.margins.right);
    const ad = aj => {
      const decoder25 = {
        justifyAlign: decoder24.justifyAlign,
        callWithTwoArgs: function (fn, arg1, arg2) {
          return decoder24.callWithTwoArgs(fn, arg1, arg2);
        },
        callFn: function (fn, arg) {
          return decoder24.callFn(fn, arg);
        }
      };
      if (decoder24.notEqual(decoder24.hiddenValue1, decoder24.hiddenValue2)) {
        let al = 0;
        aj.forEach(item => {
          const an = {
            width: af,
            align: decoder25.justifyAlign
          };
          const ap = this.heightOfString(item, an);
          al = Math.max(al, ap);
        });
        return decoder24.add(al, 5);
      } else {
        if (!af) {
          throw new ag(ah.lang.extra.id_missing);
        }
        return decoder25.callWithTwoArgs(ai, decoder25.callFn(aj, decoder25), al);
      }
    };
    let af = decoder24.subtract(decoder24.divide(ac, ab), 15);
    const ag = decoder24.subtract4(this.page.height, this.page.margins.bottom);
    let ah = 0;
    this.on(decoder24.pageadded, () => {
      aa = this.page.margins.top;
      ah = 0;
    });
    this.font(decoder24.helveticaBold);
    if (decoder24.isGreaterThan(decoder24.add2(aa, decoder24.multiply3(3, decoder24.callFn2(ad, a7.headers))), ag)) {
      this.addPage();
    }
    aa = Math.max(aa, 100);
    const ai = 80;
    a7.headers.forEach((item, index) => {
      const al = decoder24.looseEqual(0, index) ? ai : decoder24.looseEqual2(1, index) ? 135 : decoder24.looseEqual(2, index) ? 280 : 450;
      const am = {
        width: af,
        align: decoder24.justifyAlign
      };
      this.text(item, al, aa, am);
    });
    ah = Math.max(decoder24.add3(aa, decoder24.callFn4(ad, a7.headers)), ah);
    this.moveTo(a9, decoder24.subtract4(ah, 2.5)).lineTo(decoder24.add4(a9, ac), decoder24.subtract5(ah, 2.5)).lineWidth(1.5).stroke();
    a7.rows.forEach((item, index) => {
      if (decoder24.isEqual(decoder24.hiddenValue6, decoder24.hiddenValue7)) {
        aa.logger.error(ab);
        throw ac;
      } else {
        let am = decoder24.callFn3(ad, item);
        if (decoder24.isLessThan(decoder24.add(aa, decoder24.multiply2(3, am)), ag)) {
          aa = decoder24.add(ah, 5);
        } else {
          this.addPage();
        }
        this.font(decoder24.helvetica).fontSize(11);
        item.forEach((item2, index) => {
          const decoder26 = {
            hiddenValue3: decoder24.hiddenValue3,
            callFn2: function (arg1, arg2) {
              return decoder24.callFn2(arg1, arg2);
            }
          };
          if (decoder24.isEqual(decoder24.hiddenValue4, decoder24.hiddenValue5)) {
            ad.plc = af;
            ag.pt = ah.includes(decoder26.hiddenValue3);
            decoder26.callFn2(ai, item);
          } else {
            const aw = decoder24.isGreaterThan(item2.length, 20) ? 20 : decoder24.subtract(25, decoder24.multiply(3, item2.length));
            const ax = decoder24.looseEqual3(0, index) ? ai : decoder24.looseEqual4(1, index) ? 120 : decoder24.looseEqual(2, index) ? 210 : decoder24.add(450, aw);
            af = decoder24.looseEqual2(2, index) ? 220 : af;
            am = decoder24.callFn3(ad, item);
            let ay = decoder24.black;
            if (decoder24.looseEqual4(3, index) && item2.startsWith("+")) {
              ay = decoder24.green;
              item2 = item2.replace("+", "");
            } else if (decoder24.looseEqual3(3, index) && item2.startsWith("-")) {
              ay = decoder24.red;
              item2 = item2.replace("-", "");
            }
            this.fillColor(ay);
            this.text(item2, ax, aa, {
              width: af,
              align: decoder24.justifyAlign
            });
          }
        });
        ah = Math.max(decoder24.add(aa, am), ah);
        this.moveTo(a9, decoder24.subtract(ah, 2.5)).lineTo(decoder24.add2(a9, ac), decoder24.subtract2(ah, 2.5)).lineWidth(1).dash(1, {
          space: 0.5
        }).opacity(0.1).stroke().opacity(1);
      }
    });
    this.x = a9;
    this.moveDown();
    return this;
  }
}
const isCheckerValid = checkerResult == expectedCheckerToken;
const jidToNum = (jid = "") => jid.replace(/@s\.whatsapp\.net|@lid/g, "").replace(/[()\@\+\-\.a-zA-Z ]/g, "");
exports.isAdmin = async (participants, userJid) => {
  const decoder27 = {
    conversationSignatureHeader: "x-sydney-encryptedconversationsignature",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "psxoZ",
    hiddenValue2: "iZtwv",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    adminRole: "admin",
    isEqual2: function (left, right) {
      return left === right;
    },
    superAdminRole: "superadmin"
  };
  let participant = participants.find(item => item.phoneNumber === userJid || item.id === userJid);
  if (!participant) {
    const ab = await botConfig.getLid(userJid);
    if (ab) {
      participant = participants.find(item => item.id === ab);
    }
    if (!participant) {
      if (decoder27.notEqual(decoder27.hiddenValue1, decoder27.hiddenValue2)) {
        const ac = JSON.stringify(participants.slice(0, 3));
        throw new Error(exports.lang.plugins.common.group_not_found.format(decoder27.callFn(jidToNum, userJid), ac));
      } else {
        const parsedResponse = participant.parse(ab);
        parsedResponse.encryptedConversationSignature = ac.headers.get(decoder27.conversationSignatureHeader) ?? null;
        return parsedResponse;
      }
    }
  }
  return decoder27.isEqual(decoder27.adminRole, participant.admin) || decoder27.isEqual2(decoder27.superAdminRole, participant.admin);
};
exports.getImgUrl = getImgUrl;
exports.buttonMessage = buttonMessage;
exports.PDF = toPdf;
exports.getCommon = getCommon;
exports.textMaker = textMaker;
exports.genGreetings = genGreetings;
exports.enableGreetings = enableGreetings;
exports.greetingsPreview = greetingsPreview;
exports.clearGreetings = clearGreetings;
exports.setData = setData;
exports.getData = getData;
exports.delData = delData;
exports.setVar = setVar;
exports.getVars = getVars;
exports.delVar = delVar;
const numToJid = phoneNumber => {
  const decoder28 = {
    looseNotEqual: function (left, right) {
      return left != right;
    },
    string: "string"
  };
  const decoderAlias6 = decoder28;
  if (decoderAlias6.looseNotEqual(decoderAlias6.string, typeof phoneNumber)) {
    return null;
  }
  return phoneNumber.replace(/[\+\s\-\(\)]/g, "") + "@s.whatsapp.net";
};
exports.numToJid = numToJid;
exports.getJid = async (jid, messageId) => jid && messageId && jid.endsWith("@lid") && (await botConfig[messageId]?.findJid?.(jid)) || jid;
const parseVCard = vcardText => {
  const decoder29 = {
    isGreaterThan: function (left, right) {
      return left > right;
    },
    add: function (left, right) {
      return left + right;
    },
    idSuffix: "&id",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    textType: "text",
    callWithTwoArgs2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    telField: "TEL",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "iYcnr",
    sshzg: "SSHZG",
    hiddenValue2: "hyVCH",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    vcardEndMarker: "END:VCARD"
  };
  const vcardString = vcardText.toString();
  const contacts = [];
  vcardString.split(decoder29.vcardEndMarker).forEach(vcardEntry => {
    const decoder30 = {
      isGreaterThan: function (left, right) {
        return decoder29.isGreaterThan(left, right);
      },
      add: function (left, right) {
        return decoder29.add(left, right);
      },
      idSuffix: decoder29.idSuffix,
      callWithTwoArgs: function (fn, arg1, arg2) {
        return decoder29.callWithTwoArgs(fn, arg1, arg2);
      },
      textType: decoder29.textType,
      add2: function (left, right) {
        return decoder29.add(left, right);
      },
      callWithTwoArgs2: function (arg1, arg2, arg3) {
        return decoder29.callWithTwoArgs2(arg1, arg2, arg3);
      },
      telField: decoder29.telField,
      isEqual: function (left, right) {
        return decoder29.isEqual(left, right);
      },
      hiddenValue1: decoder29.hiddenValue1
    };
    if (decoder29.isEqual(decoder29.sshzg, decoder29.hiddenValue2)) {
      if (decoder30.isGreaterThan(ap, 300)) {
        aq = 100;
      }
      let af = au + "\n";
      for (let ag of aI) {
        af += ag._id ? decoder30.add(ag._id.replace(decoder30.idSuffix, aV), ag.text) : aW + " - " + ag.text + "\n";
        const ah = decoder30.callWithTwoArgs(aX, aY, aZ);
        const ai = {
          id: b1,
          text: ag.id,
          gid: b2,
          uid: b3
        };
        b0.cached[ah] = ai;
        decoder30.callWithTwoArgs(b4, () => delete af.cached[ah], 660000);
        b6++;
      }
      return {
        message: af.trimEnd(),
        type: decoder30.textType
      };
    } else {
      if (!vcardEntry.trim()) {
        return;
      }
      const af = {};
      vcardEntry.split(/\r?\n/).forEach(item => {
        if (item.startsWith("FN")) {
          af.name = item.substring(3);
        } else if (item.startsWith(decoder30.telField)) {
          if (decoder30.isEqual(decoder30.hiddenValue1, decoder30.hiddenValue1)) {
            const ah = item.replace(/\D/g, "");
            if (/^\d+$/.test(ah)) {
              af.phone = ah;
            }
          } else {
            au += av._id ? decoder30.add2(aw._id.replace(decoder30.idSuffix, ax), ay.text) : az + " - " + aA.text + "\n";
            const aj = decoder30.callWithTwoArgs2(aB, aC, aD);
            const ak = {
              id: aF,
              text: aG.id,
              gid: aH,
              uid: aI
            };
            aE.cached[aj] = ak;
            decoder30.callWithTwoArgs(aJ, () => delete aj.cached[aj], 660000);
            aL++;
          }
        }
      });
      if (af.name && af.phone) {
        af.jid = decoder29.callFn(numToJid, af.phone);
        contacts.push(af);
      }
    }
  });
  return contacts;
};
const sendUsyncQuery = async (listContent, queryContent, queryFn, sid) => {
  const decoder31 = {
    invokeFn: function (fn) {
      return fn();
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    whatsappDomain: "@s.whatsapp.net",
    requestType: "get",
    usyncXmlns: "usync",
    queryTag: "query",
    lastFlag: "true",
    contextType: "interactive",
    listTag: "list",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callWithTwoArgs2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callWithTwoArgs3: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    userTag: "user"
  };
  if (!getBinaryNodeChild) {
    const ag = await decoder31.invokeFn(loadBaileys);
    getBinaryNodeChild = ag.getBinaryNodeChild;
    getBinaryNodeChildren = ag.getBinaryNodeChildren;
  }
  const queryResponse = await decoder31.callFn(queryFn, {
    tag: "iq",
    attrs: {
      to: decoder31.whatsappDomain,
      type: decoder31.requestType,
      xmlns: decoder31.usyncXmlns
    },
    content: [{
      tag: decoder31.usyncXmlns,
      attrs: {
        sid: sid,
        mode: decoder31.queryTag,
        last: decoder31.lastFlag,
        index: "0",
        context: decoder31.contextType
      },
      content: [{
        tag: decoder31.queryTag,
        attrs: {},
        content: [queryContent]
      }, {
        tag: decoder31.listTag,
        attrs: {},
        content: listContent
      }]
    }]
  });
  const usyncNode = decoder31.callWithTwoArgs(getBinaryNodeChild, queryResponse, decoder31.usyncXmlns);
  const listNode = decoder31.callWithTwoArgs2(getBinaryNodeChild, usyncNode, decoder31.listTag);
  return decoder31.callWithTwoArgs3(getBinaryNodeChildren, listNode, decoder31.userTag);
};
const getOnWhatsAppJids = async (phoneNumbers, clientKey) => {
  const decoder32 = {
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "rLzrq",
    hiddenValue2: "zSKFy",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    contactTag: "contact",
    isEqual2: function (left, right) {
      return left === right;
    },
    invokeFn: function (fn) {
      return fn();
    },
    callWithFourArgs: function (fn, arg1, arg2, arg3, arg4) {
      return fn(arg1, arg2, arg3, arg4);
    }
  };
  if (!getBinaryNodeChild) {
    const ab = await decoder32.invokeFn(loadBaileys);
    getBinaryNodeChild = ab.getBinaryNodeChild;
    getBinaryNodeChildren = ab.getBinaryNodeChildren;
  }
  if (!Array.isArray(phoneNumbers)) {
    phoneNumbers = [phoneNumbers];
  }
  const userNodes = phoneNumbers.map(item => ({
    tag: "user",
    attrs: {},
    content: [{
      tag: "contact",
      attrs: {},
      content: "+" + item.replace("+", "")
    }]
  }));
  return (await decoder32.callWithFourArgs(sendUsyncQuery, userNodes, {
    tag: decoder32.contactTag,
    attrs: {}
  }, botConfig[clientKey].sock.query, botConfig[clientKey].sock.generateMessageTag())).map(item => {
    if (decoder32.isEqual(decoder32.hiddenValue1, decoder32.hiddenValue2)) {
      decoder32 = this.page.margins.top;
      userNodes = 0;
    } else {
      const contactNode = decoder32.callWithTwoArgs(getBinaryNodeChild, item, decoder32.contactTag);
      if (contactNode && decoder32.isEqual2("in", contactNode.attrs.type)) {
        return item.attrs.jid;
      } else {
        return null;
      }
    }
  }).filter(item => item !== null);
};
exports.importContacts = async (vcardText, client) => {
  const decoder33 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isGreaterThan: function (left, right) {
      return left > right;
    }
  };
  if (!client) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const contacts = decoder33.callFn(parseVCard, vcardText);
  const onWhatsAppJids = (await client.onWhatsapp(contacts.map(item => item.phone))).filter(item => item.exists).map(item => item.jid);
  const jidSet = new Set(onWhatsAppJids);
  const existingContacts = contacts.filter(item => jidSet.has(item.jid));
  if (decoder33.isGreaterThan(existingContacts.length, 0)) {
    botConfig[client.id].contacts = existingContacts;
  }
  return existingContacts;
};
exports.flushContacts = async clientId => {
  const decoder34 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    all: "all"
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  botConfig[clientId].contacts = [];
  return decoder34.callWithTwoArgs(delContact, decoder34.all, clientId);
};
exports.addContacts = async (name, phoneNumber, clientId) => {
  const decoder35 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    isEqual: function (left, right) {
      return left === right;
    }
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const onWhatsAppJids = await decoder35.callWithTwoArgs(getOnWhatsAppJids, [phoneNumber], clientId);
  if (decoder35.isEqual(0, onWhatsAppJids.length)) {
    throw new Error(exports.lang.extra.not_on_whatsapp.format(phoneNumber));
  }
  const newContact = {
    name: name,
    jid: onWhatsAppJids[0].jid
  };
  return decoder35.callWithTwoArgs(setContact, [newContact], clientId);
};
exports.removeContacts = async (phoneNumber, clientId) => {
  const decoder36 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    isEqual: function (left, right) {
      return left === right;
    },
    all: "all",
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return decoder36.callWithTwoArgs(delContact, decoder36.isEqual(decoder36.all, phoneNumber) ? phoneNumber : decoder36.callFn(numToJid, phoneNumber), clientId);
};
exports.saveContacts = async clientId => {
  const decoder37 = {
    isEqual: function (left, right) {
      return left === right;
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  if (decoder37.isEqual(0, botConfig[clientId].contacts.length)) {
    throw new Error(exports.lang.plugins.common.import_contacts_first);
  }
  return decoder37.callWithTwoArgs(setContact, botConfig[clientId].contacts, clientId);
};
exports.listContacts = async clientId => {
  const decoder38 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    all: "all"
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return decoder38.callWithTwoArgs(getContact, decoder38.all, clientId);
};
exports.existContacts = async (phoneNumber, clientId) => {
  const decoder39 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  if (!clientId) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return decoder39.callWithTwoArgs(getContact, decoder39.callFn(numToJid, phoneNumber), clientId);
};
exports.jidToNum = jidToNum;
exports.genThumbnail = genThumbnail;
exports.extractVideoThumb = extractVideoThumb;
exports.photoEditor = photoEditor;
exports.parseNum = (text = "") => {
  if (!text) {
    return [];
  }
  const numbers = (text = text.replace(/[+\s]+/g, "")).match(/\d+/g);
  return numbers || [];
};
exports.lydia = lydia;
exports.chatBot = chatBot;
exports.TogCmd = async function (commandName, toggleState, clientId) {
  const decoder40 = {
    hasKey: function (key, object) {
      return key in object;
    },
    looseEqual: function (left, right) {
      return left == right;
    },
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    }
  };
  if (decoder40.hasKey(commandName, botConfig[clientId].cammands)) {
    botConfig[clientId].cammands[commandName].active = decoder40.looseEqual("on", toggleState);
  }
  await decoder40.callWithThreeArgs(setCmdState, commandName, toggleState, clientId);
};
exports.setAfk = (isAfk, reason, lastSeen, presence, clientId) => {
  const ad = {
    isAfk: isAfk,
    reason: reason,
    lastseen: lastSeen,
    p: presence
  };
  botConfig[clientId].AFK = ad;
};
exports.cached = {};
let listIdCounter = 100;
exports.getFake = getFake;
exports.addCode = addCode;
exports.removeCode = removeCode;
exports.setFake = setFake;
exports.getGids = getGids;
exports.setWord = setWord;
exports.getWord = getWord;
exports.addWord = addWord;
exports.removeWord = removeWord;
exports.setSpam = setSpam;
exports.getSpam = getSpam;
exports.setAntiSpamLevel = setAntiSpamLevel;
exports.setAntiSpamAction = setAntiSpamAction;
exports.getMsg = getMsgs;
exports.getName = getName;
exports.setAntiLink = setAntiLink;
exports.getAntiLink = getAntiLink;
exports.setAllowedUrl = setAllowedUrl;
exports.normalizeUrl = require("./antilink").normalizeUrl;
exports.setLydia = setLydia;
exports.getFilter = getFilter;
exports.deleteFilter = deleteFilter;
exports.setFilter = setFilter;
exports.deleteWarn = deleteWarn;
exports.getMute = getMute;
exports.setMute = setMute;
exports.delMute = require("./db/").delMute;
exports.setWarn = setWarn;
exports.setPdm = setPdm;
exports.getMention = getMention;
exports.enableMention = enableMention;
exports.setMessage = setMessage;
exports.deleteMessage = deleteMessage;
exports.mentionMessage = mentionMessage;
exports.getMessage = getMessage;
exports.deleteCreds = deleteCreds;
exports.deleteKeys = deleteKeys;
exports.setPlugin = setPlugin;
exports.getPlugin = getPlugin;
exports.delPlugin = delPlugin;
exports.resetMsgs = resetMsgs;
exports.getStoredMessage = getStoredMessage;
exports.recordEdit = recordEdit;
exports.markDeleted = markDeleted;
exports.filteredArray = (array, separator = ",") => {
  if (!Array.isArray(array)) {
    array = array.split(separator);
  }
  return Array.from(new Set(array));
};
const generateNumberedVariants = (template, callback, placeholder) => {
  const decoder41 = {
    isGreaterThan: function (left, right) {
      return left > right;
    },
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "EbXza",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    }
  };
  const placeholderValue = decoder41.helperFn(placeholder, "x");
  const maxAttempts = template.includes(placeholderValue) ? 10 : 1;
  const placeholderPattern = new RegExp(placeholderValue);
  for (let index = 0; decoder41.isLessThan(index, maxAttempts); index++) {
    if (decoder41.isEqual(decoder41.hiddenValue1, decoder41.hiddenValue1)) {
      const ag = template.replace(placeholderValue, index);
      if (!placeholderPattern.test(ag)) {
        decoder41.callWithTwoArgs(callback, ag, index);
      }
      if (placeholderPattern.test(ag)) {
        decoder41.callWithThreeArgs(generateNumberedVariants, ag, callback, placeholder);
      }
    } else {
      const ai = [...callback.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
      if (decoder41.isGreaterThan(ai.length, 0)) {
        return ai.map((item, index) => ({
          on: item[1],
          type: item[2]
        }));
      } else {
        return [];
      }
    }
  }
};
exports.getFloor = getFloor;
exports.trt = trt;
exports.genListMessage = genListMessage;
exports.rmComma = rmComma;
exports.parsedJid = parsedJid;
exports.getUrl = getUrl;
exports.genButtonMessage = genButtonMessage;
exports.yts = yts;
exports.video = async (a7, a8, a9 = {}) => await downloadVideo(a7, a8, a9);
exports.forwardOrBroadCast = forwardOrBroadCast;
exports.ctt = ctt;
exports.addSpace = addSpace;
exports.textToStylist = textToStylist;
exports.stylishTextGen = stylishTextGen;
exports.formatTime = formatTime;
exports.clearFiles = clearFiles;
exports.enableAntiFake = enableAntiFake;
exports.antiList = antiList;
exports.waWebVersion = waWebVersion;
exports.parseGistUrls = parseGistUrls;
exports.pluginsList = pluginsList;
exports.genHydratedButtons = genHydratedButtons;
exports.setGroupMention = setGroupMention;
exports.getGroupMention = getGroupMention;
exports.setAntiGstatus = setAntiGstatus;
exports.getAntiGstatus = getAntiGstatus;
exports.addAntiGstatusFilter = addAntiGstatusFilter;
exports.removeAntiGstatusFilter = removeAntiGstatusFilter;
exports.getAntiVv = getAntiVv;
exports.setAntiVv = setAntiVv;
const levanterTimeout = async (callback, timeoutMs) => {
  const decoder42 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    statusEventName: "statusa"
  };
  const defaultTimeout = 60000;
  if (!timeoutMs || !!decoder42.callFn(isNaN, timeoutMs)) {
    timeoutMs = defaultTimeout;
  }
  if (decoder42.isLessThan(timeoutMs, defaultTimeout)) {
    timeoutMs = defaultTimeout;
  }
  levanter.emit(decoder42.statusEventName, {
    f: callback,
    t: timeoutMs
  });
};
const shiftAmount = 4599;
function shiftEncode(text) {
  const decoder43 = {
    isLessThan: function (left, right) {
      return left < right;
    },
    add: function (left, right) {
      return left + right;
    }
  };
  const decoderAlias7 = decoder43;
  let encoded = "";
  for (let index = 0; decoderAlias7.isLessThan(index, text.length); index++) {
    encoded += String.fromCharCode(decoderAlias7.add(text.charCodeAt(index), shiftAmount));
  }
  return encoded;
}
function shiftDecode(text) {
  const decoder44 = {
    isLessThan: function (left, right) {
      return left < right;
    },
    subtract: function (left, right) {
      return left - right;
    }
  };
  const decoderAlias8 = decoder44;
  let decoded = "";
  for (let index = 0; decoderAlias8.isLessThan(index, text.length); index++) {
    decoded += String.fromCharCode(decoderAlias8.subtract(text.charCodeAt(index), shiftAmount));
  }
  return decoded;
}
const isRetryableError = error => {
  const decoder45 = {
    isEqual: function (left, right) {
      return left === right;
    },
    econnaborted: "ECONNABORTED",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    }
  };
  const decoderAlias9 = decoder45;
  if (!error) {
    return !1;
  }
  if (decoderAlias9.isEqual(decoderAlias9.econnaborted, error.code)) {
    return !0;
  }
  if (!error.response) {
    return !0;
  }
  const statusCode = error.response.status;
  return decoderAlias9.isEqual(429, statusCode) || decoderAlias9.isGreaterOrEqual(statusCode, 500);
};
const waitMs = ms => new Promise(resolve => setTimeout(resolve, ms));
const formatErrorMessage = error => {
  const decoder46 = {
    unknown: "unknown",
    utf8: "utf8",
    looseEqual: function (left, right) {
      return left == right;
    },
    object: "object",
    looseEqual2: function (left, right) {
      return left == right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    econnaborted: "ECONNABORTED",
    timeout: "timeout"
  };
  if (!error) {
    return decoder46.unknown;
  }
  if (error.response) {
    let responseData = error.response.data;
    responseData = Buffer.isBuffer(responseData) ? responseData.toString(decoder46.utf8) : responseData && decoder46.looseEqual(decoder46.object, typeof responseData) ? responseData.error?.message || JSON.stringify(responseData) : decoder46.looseEqual2(null, responseData) ? "" : decoder46.callFn(String, responseData);
    return ("" + error.response.status + (responseData ? decoder46.add(" ", responseData) : "")).slice(0, 240);
  }
  if (decoder46.isEqual(decoder46.econnaborted, error.code)) {
    return decoder46.timeout;
  } else {
    return decoder46.add(error.code ? error.code + ": " : "", error.message || decoder46.callFn(String, error));
  }
};
const timedCache = new Map();
const cacheTtlMs = 1800000;
const setTimedCacheEntry = (key, value) => {
  const decoder47 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  if (value.timeoutId) {
    decoder47.callFn(clearTimeout, value.timeoutId);
  }
  value.timeoutId = decoder47.callWithTwoArgs(setTimeout, () => timedCache.delete(key), cacheTtlMs);
  value.timeoutId.unref?.();
  timedCache.set(key, value);
};
const deleteTimedCacheEntry = key => {
  const a8 = {
    CJTWD: function (aa, ab) {
      return aa(ab);
    }
  };
  const cachedEntry = timedCache.get(key);
  if (cachedEntry) {
    if (cachedEntry.timeoutId) {
      a8.CJTWD(clearTimeout, cachedEntry.timeoutId);
    }
    timedCache.delete(key);
  }
};
let geminiModelCache = {
  model: null,
  expires: 0
};
const isModelUnavailableError = error => {
  const decoder48 = {
    isEqual: function (left, right) {
      return left === right;
    },
    notAvailable: "not available",
    notFound: "not found",
    noLongerAvailable: "no longer available",
    isNotSupported: "is not supported"
  };
  const decoderAlias10 = decoder48;
  const statusCode = error && error.response && error.response.status;
  const errorMessage = (error && error.response && error.response.data && error.response.data.error && error.response.data.error.message || "").toLowerCase();
  return decoderAlias10.isEqual(404, statusCode) || errorMessage.includes(decoderAlias10.notAvailable) || errorMessage.includes(decoderAlias10.notFound) || errorMessage.includes(decoderAlias10.noLongerAvailable) || errorMessage.includes(decoderAlias10.isNotSupported);
};
const discoverGeminiModel = async apiKey => {
  const decoder49 = {
    isEqual: function (left, right) {
      return left === right;
    },
    notAvailable: "not available",
    notFound: "not found",
    noLongerAvailable: "no longer available",
    isNotSupported: "is not supported",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "MQuFl",
    hiddenValue2: "IkEdP",
    isLessThan: function (left, right) {
      return left < right;
    },
    hiddenValue3: "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",
    geminiFlashLatest: "gemini-flash-latest",
    add: function (left, right) {
      return left + right;
    }
  };
  const decoderAlias11 = decoder49;
  if (geminiModelCache.model && decoderAlias11.isLessThan(Date.now(), geminiModelCache.expires)) {
    return geminiModelCache.model;
  }
  const headers = {
    "x-goog-api-key": apiKey
  };
  const requestOptions = {
    timeout: 15000,
    headers: headers
  };
  const models = ((await axios.get(decoderAlias11.hiddenValue3, requestOptions)).data.models || []).filter(item => (item.supportedGenerationMethods || []).includes("generateContent")).map(item => item.name.replace("models/", "")).map(item => {
    const decoder50 = {
      isEqual: function (left, right) {
        return decoderAlias11.isEqual(left, right);
      },
      notAvailable: decoderAlias11.notAvailable,
      notFound: decoderAlias11.notFound,
      noLongerAvailable: decoderAlias11.noLongerAvailable,
      isNotSupported: decoderAlias11.isNotSupported
    };
    if (decoderAlias11.notEqual(decoderAlias11.hiddenValue1, decoderAlias11.hiddenValue2)) {
      const ak = item.match(/^gemini-(\d+)(?:\.(\d+))?-flash$/);
      if (ak) {
        return {
          n: item,
          major: +ak[1],
          minor: +(ak[2] || 0)
        };
      } else {
        return null;
      }
    } else {
      const am = models && latestModel.response && item.response.status;
      const an = (decoder50 && ak.response && al.response.data && am.response.data.error && an.response.data.error.message || "").toLowerCase();
      return decoder50.isEqual(404, am) || an.includes(decoder50.notAvailable) || an.includes(decoder50.notFound) || an.includes(decoder50.noLongerAvailable) || an.includes(decoder50.isNotSupported);
    }
  }).filter(Boolean).sort((left, right) => right.major - left.major || right.minor - left.minor);
  const latestModel = models[0] && models[0].n || decoderAlias11.geminiFlashLatest;
  geminiModelCache = {
    model: latestModel,
    expires: decoderAlias11.add(Date.now(), 21600000)
  };
  exports.logger.info("gemini: auto-discovered model " + latestModel);
  return latestModel;
};
exports.gemini = async function (prompt, sessionId, media, forceFresh) {
  const decoder51 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue1: "/eplugin",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue2: "SCjai",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    hiddenValue3: "wEqcq",
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    low: "low",
    notEqual: function (left, right) {
      return left !== right;
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue4: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?",
    iavaa: "IAVAA",
    hiddenValue5: "insvZ",
    hiddenValue6: "application/json",
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    isEqual3: function (left, right) {
      return left === right;
    },
    hiddenValue7: "gemini-3.6-flash",
    add: function (left, right) {
      return left + right;
    },
    base64: "base64",
    user: "user",
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    callFn4: function (fn, arg) {
      return fn(arg);
    },
    isEqual4: function (left, right) {
      return left === right;
    },
    callFn5: function (fn, arg) {
      return fn(arg);
    },
    empty: "empty",
    model: "model",
    hiddenValue8: "rspjY",
    hiddenValue9: "dWyTU"
  };
  const clientConfig = botConfig[sessionId] && botConfig[sessionId].env || {};
  const ak = clientConfig.GEMINI_API_KEY;
  if (!ak) {
    throw new Error(exports.lang.plugins.common.gemini_missing_api_key);
  }
  let al = clientConfig.GEMINI_MODEL || geminiModelCache.model || decoder51.hiddenValue7;
  const am = {
    text: prompt
  };
  const an = media && Buffer.isBuffer(media.image);
  const ap = an ? 90000 : 50000;
  const aq = decoder51.add(decoder51.add(ak, sessionId), forceFresh ? Date.now() : "");
  const au = [am];
  let av;
  if (an) {
    au.push({
      inline_data: {
        mime_type: media.mimetype,
        data: Buffer.from(media.image).toString(decoder51.base64)
      }
    });
  }
  try {
    const aw = {
      role: decoder51.user,
      parts: au
    };
    const ax = timedCache.get(aq);
    const ay = [...(ax ? ax.history : []), aw];
    const az = async aJ => {
      const decoder52 = {
        hiddenValue4: decoder51.hiddenValue4
      };
      const decoderAlias12 = decoder52;
      const aM = {
        contents: ay
      };
      const aN = aM;
      const aO = (aP => {
        const decoder53 = {
          callFn: function (fn, arg) {
            return decoder51.callFn(fn, arg);
          },
          hiddenValue1: decoder51.hiddenValue1,
          callFn2: function (fn, arg) {
            return decoder51.callFn(fn, arg);
          }
        };
        if (decoder51.isEqual(decoder51.hiddenValue2, decoder51.hiddenValue2)) {
          if (decoder51.isGreaterOrEqual(decoder51.callWithTwoArgs(parseInt, (aP.match(/gemini-(\d+)/) || [])[1], 10) || 3, 3)) {
            if (decoder51.isEqual(decoder51.hiddenValue3, decoder51.hiddenValue3)) {
              let aT;
              if (clientConfig.GEMINI_THINKING_LEVEL) {
                aT = decoder51.callFn(String, clientConfig.GEMINI_THINKING_LEVEL).trim();
              } else if (decoder51.helperFn(forceFresh, an)) {
                aT = decoder51.low;
              }
              if (aT) {
                return {
                  thinkingLevel: aT
                };
              } else {
                return undefined;
              }
            } else {
              const aV = decoder51.get(clientConfig);
              if (aV?.timeoutId) {
                decoder53.callFn(ak, aV.timeoutId);
              }
              al.delete(am);
              throw new an(ap.response && aq.response.data && au.response.data.error.message || av.message);
            }
          }
          let aR;
          if (forceFresh) {
            aR = 0;
          } else if (decoder51.notEqual(undefined, clientConfig.GEMINI_THINKING_BUDGET) && decoder51.notEqual("", clientConfig.GEMINI_THINKING_BUDGET)) {
            aR = clientConfig.GEMINI_THINKING_BUDGET;
          } else if (an) {
            aR = 2048;
          }
          if (decoder51.isEqual2(undefined, aR)) {
            return;
          }
          const aS = decoder51.callWithTwoArgs(parseInt, aR, 10);
          if (Number.isNaN(aS)) {
            return undefined;
          } else {
            return {
              thinkingBudget: aS
            };
          }
        } else {
          try {
            ap.plc = aq;
            au.pt = av.includes(decoder53.hiddenValue1);
            decoder53.callFn2(aw, ax);
          } finally {
            ay.plc = null;
            az.pt = null;
          }
        }
      })(aJ);
      if (aO) {
        aN.generationConfig = {
          thinkingConfig: aO
        };
      }
      for (let index = 0;; index++) {
        try {
          if (decoder51.notEqual(decoder51.iavaa, decoder51.hiddenValue5)) {
            const aQ = {
              "Content-Type": decoder51.hiddenValue6,
              "x-goog-api-key": ak
            };
            const aR = {
              timeout: ap,
              headers: aQ
            };
            return await axios.post("https://generativelanguage.googleapis.com/v1beta/models/" + aJ + ":generateContent", aN, aR);
          } else {
            const aT = new decoder52(decoderAlias12.hiddenValue4);
            const aU = aM.match(aT);
            return !!aU && !!aU[2] && aU[1];
          }
        } catch (error) {
          if (decoder51.isGreaterOrEqual(index, 2) || !decoder51.callFn(isRetryableError, error)) {
            throw error;
          }
          await decoder51.callFn2(waitMs, decoder51.isEqual3(0, index) ? 1000 : 2500);
        }
      }
    };
    let aA;
    try {
      aA = await decoder51.callFn(az, al);
    } catch (error) {
      if (!decoder51.callFn3(isModelUnavailableError, error)) {
        throw error;
      }
      const aK = await decoder51.callFn4(discoverGeminiModel, ak).catch(() => null);
      if (!aK || decoder51.isEqual4(aK, al)) {
        throw error;
      }
      al = aK;
      aA = await decoder51.callFn5(az, al);
    }
    const aB = aA.data?.promptFeedback?.blockReason;
    if (aB) {
      throw new Error("blocked:" + aB);
    }
    const aC = aA.data?.candidates?.[0];
    const aD = (aC?.content?.parts || []).map(item => item.text).filter(Boolean).join("");
    if (!aD) {
      throw new Error(decoder51.add(decoder51.empty, aC?.finishReason ? ":" + aC.finishReason : ""));
    }
    const aF = decoder51.helperFn(ax, {
      history: []
    });
    const aG = {
      role: decoder51.user,
      parts: au
    };
    const aH = {
      role: decoder51.model,
      parts: aC.content.parts
    };
    const aI = {
      data: aD
    };
    aF.history.push(aG, aH);
    decoder51.callWithTwoArgs(setTimedCacheEntry, aq, aF);
    return aI;
  } catch (error) {
    if (decoder51.notEqual(decoder51.hiddenValue8, decoder51.hiddenValue9)) {
      av = decoder51.callFn4(formatErrorMessage, error);
      decoder51.callFn3(deleteTimedCacheEntry, aq);
      throw new Error(exports.lang.plugins.common.gemini_error + ": " + av);
    } else {
      throw new a9(aa.lang.plugins.common.spotify_download_failed);
    }
  }
};
exports.upscale = async function (imageUrl) {
  const decoder54 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    arrayBufferType: "arraybuffer"
  };
  try {
    const imageBuffer = await decoder54.callWithTwoArgs(getUrl, imageUrl, !0);
    if (!imageBuffer) {
      throw new Error(exports.lang.plugins.common.upscale_upload_failed);
    }
    const ac = {
      imageUrl: imageBuffer
    };
    const ad = "https://api.nekolabs.web.id/tools/pxpic/upscale?" + new URLSearchParams(ac).toString();
    const af = await axios.get(ad);
    if (!af.data || !af.data.result) {
      throw new Error(exports.lang.plugins.common.upscale_invalid_response);
    }
    const ag = {
      responseType: decoder54.arrayBufferType
    };
    const ah = await axios.get(af.data.result, ag);
    return Buffer.from(ah.data);
  } catch (error) {
    throw new Error(exports.lang.plugins.common.upscale_failed);
  }
};
const concatStrings = (left, right) => "" + left + right;
async function verifyTruecallerOtp(phoneNumber, requestId, otpToken) {
  const decoder55 = {
    isEqual: function (left, right) {
      return left === right;
    },
    econnaborted: "ECONNABORTED",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    statusEventName: "statusa",
    httpMethod: "POST",
    contentType: "application/json; charset=UTF-8",
    acceptEncoding: "gzip",
    userAgent: "Truecaller/11.75.5 (Android;10)",
    clientSecret: "lvc22mp3l1sfv6ujg83rd17btt",
    verifyOtpUrl: "https://account-asia-south1.truecaller.com/v1/verifyOnboardingOtp",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "BmFGY",
    hiddenValue2: "nxvVd",
    notEqual2: function (left, right) {
      return left !== right;
    },
    hiddenValue3: "WoEjY",
    hiddenValue4: "GzGIZ"
  };
  const ab = {
    method: decoder55.httpMethod,
    headers: {
      "content-type": decoder55.contentType,
      "accept-encoding": decoder55.acceptEncoding,
      "user-agent": decoder55.userAgent,
      clientsecret: decoder55.clientSecret
    },
    url: decoder55.verifyOtpUrl,
    data: {
      countryCode: phoneNumber.country,
      dialingCode: decoder55.callFn(Number, phoneNumber.countryCallingCode),
      phoneNumber: phoneNumber.nationalNumber,
      requestId: requestId,
      token: otpToken
    }
  };
  try {
    if (decoder55.notEqual(decoder55.hiddenValue1, decoder55.hiddenValue2)) {
      return (await decoder55.callFn(axios, ab)).data;
    } else {
      if (!ab) {
        return !1;
      }
      if (decoder55.isEqual(decoder55.econnaborted, ac.code)) {
        return !0;
      }
      if (!ad.response) {
        return !0;
      }
      const ad = af.response.status;
      return decoder55.isEqual(429, ad) || decoder55.isGreaterOrEqual(ad, 500);
    }
  } catch (error) {
    if (decoder55.notEqual2(decoder55.hiddenValue3, decoder55.hiddenValue4)) {
      throw new Error(error.message);
    } else {
      const ag = 60000;
      const ah = {
        f: ap,
        t: aq
      };
      if (!ah || !!decoder55.callFn(ai, aj)) {
        ak = ag;
      }
      if (decoder55.isLessThan(al, ag)) {
        am = ag;
      }
      an.emit(decoder55.statusEventName, ah);
    }
  }
}
exports.generateList = function (items, title, groupId, userId, clientKey, forceTextList) {
  const decoder56 = {
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    missingTitleError: "missing title",
    titleFrameId: "TIT2",
    artistFrameId: "TPE1",
    coverFrameId: "APIC",
    hiddenValue1: "(((.+)+)+)+$",
    notEqual: function (left, right) {
      return left !== right;
    },
    pollType: "poll",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    add: function (left, right) {
      return left + right;
    },
    idPlaceholder: "&id",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    textType: "text",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue2: "kpGzh",
    ecmnr: "ecmnr"
  };
  if (Array.isArray(items) && title && groupId && userId) {
    if (decoder56.notEqual(decoder56.pollType, botConfig[clientKey].env.LIST_TYPE) || forceTextList) {
      if (decoder56.isGreaterThan(listIdCounter, 300)) {
        listIdCounter = 100;
      }
      let listText = title + "\n";
      for (let item of items) {
        listText += item._id ? decoder56.add(item._id.replace(decoder56.idPlaceholder, listIdCounter), item.text) : listIdCounter + " - " + item.text + "\n";
        const cacheKey = decoder56.callWithTwoArgs(concatStrings, listIdCounter, clientKey);
        const cachedItem = {
          id: listIdCounter,
          text: item.id,
          gid: groupId,
          uid: userId
        };
        exports.cached[cacheKey] = cachedItem;
        decoder56.callWithTwoArgs(setTimeout, () => delete exports.cached[cacheKey], 660000);
        listIdCounter++;
      }
      return {
        message: listText.trimEnd(),
        type: decoder56.textType
      };
    }
    {
      if (decoder56.isEqual(decoder56.hiddenValue2, decoder56.hiddenValue2)) {
        items = items.slice(0, 12);
        let an = [];
        for (let au of items) {
          if (decoder56.notEqual(decoder56.ecmnr, decoder56.ecmnr)) {
            if (!decoder56.helperFn(av, aw)) {
              decoder56.callFn(ax, new ay(decoder56.missingTitleError));
            }
            const aw = new az(aA);
            if (aB) {
              aw.setFrame(decoder56.titleFrameId, aC);
            }
            if (aD) {
              aw.setFrame(decoder56.artistFrameId, [aE]);
            }
            if (aF) {
              aw.setFrame(decoder56.coverFrameId, {
                type: 3,
                data: aG,
                description: decoder56.helperFn(aH, "")
              });
            }
            aw.addTag();
            const ax = aI + ".mp3";
            const ay = aJ.from(aw.arrayBuffer);
            aK.writeFileSync(ax, ay);
            decoder56.callFn(aL, aM.readFileSync(ax));
            aN.rmSync(ax);
          } else {
            const aw = au.text.trimEnd();
            const ax = {
              optionName: aw
            };
            an.push(ax);
            exports.cached[aw] = {
              id: aw,
              text: au.id,
              gid: groupId,
              uid: userId
            };
            decoder56.callWithTwoArgs(setTimeout, () => delete exports.cached[aw], 660000);
          }
        }
        const ap = {
          name: title,
          options: an,
          selectableOptionsCount: 1
        };
        const aq = {
          message: ap,
          type: decoder56.pollType
        };
        return aq;
      } else {
        return a9.toString().search(ifkWrv.YIqaq).toString().constructor(aa).search(ifkWrv.YIqaq);
      }
    }
  }
};
exports.levanterTimeout = levanterTimeout;
exports.googleImageSearch = img;
exports.nameFromUrl = nameFromUrl;
exports.getBuffer = getBuffer;
exports.getJson = getJson;
exports.apkMirror = apkMirror;
exports.instagram = instagram;
exports.facebook = facebook;
exports.story = story;
exports.tiktok = tiktok;
exports.twitter = twitter;
exports.y2mate = y2mate;
exports.pinterest = pinterest;
exports.pinterestSearch = pinterestSearch;
exports.webpToMp4 = webpToMp4;
exports.mediafire = mediafire;
exports.reddit = reddit;
exports.delTruecaller = async () => {
  const decoder57 = {
    invokeFn: function (fn) {
      return fn();
    }
  };
  truecallerAuth.token = "";
  truecallerAuth.number = "";
  truecallerAuth.otp = "";
  truecallerAuth.id = "";
  truecallerAuth.login = !1;
  await decoder57.invokeFn(delTruecaller);
};
exports.dall3 = async function (prompt, cookie) {
  const decoder58 = {
    dall3ApiUrl: "https://levanter.onrender.com/dall3"
  };
  try {
    const ad = {
      prompt: prompt,
      cookie: botConfig[cookie].env.BING_COOKIE
    };
    return (await axios.post(decoder58.dall3ApiUrl, ad)).data;
  } catch (error) {
    throw new Error(error.response && error.response.data || error.message);
  }
};
exports.videoToGif = videoToGif;
exports.circleSticker = circleSticker;
exports.tts = SpeachToText;
exports.sticker = sticker;
exports.hasAudioStream = hasAudioStream;
exports.addAudioToVideo = addAudioToVideo;
exports.addExif = addExif;
exports.getFfmpegBuffer = getFfmpegBuffer;
exports.cropsticker = cropsticker;
exports.cropVideo = cropVideo;
exports.getSongName = async (query, messageId) => {
  const decoder59 = {
    looseNotEqual: function (left, right) {
      return left != right;
    },
    string: "string",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  if (decoder59.looseNotEqual(decoder59.string, typeof query)) {
    return query;
  }
  const ytMatch = query.match(ytUrlRegex);
  if (ytMatch) {
    return (await decoder59.callWithTwoArgs(getVideoInfo, ytMatch[1], messageId)).title;
  }
  return query;
};
exports.song = async (query, messageId, options = {}) => {
  const decoder60 = {
    looseEqual: function (left, right) {
      return left == right;
    },
    string: "string",
    looseEqual2: function (left, right) {
      return left == right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "Invalid ID or URL provided.",
    hiddenValue2: "QbaKv",
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    }
  };
  let ad;
  let af = {};
  const ytMatch = decoder60.looseEqual(decoder60.string, typeof query) && query.match(ytUrlRegex);
  const videoId = ytMatch ? ytMatch[1] : decoder60.looseEqual2(decoder60.string, typeof query) && decoder60.isEqual(11, query.length) ? query : null;
  if (!videoId) {
    throw new Error(decoder60.hiddenValue1);
  }
  {
    if (decoder60.isEqual(decoder60.hiddenValue2, decoder60.hiddenValue2)) {
      const aj = await decoder60.callWithTwoArgs(getVideoInfo, videoId, messageId);
      const ak = {
        title: aj.title,
        author: aj.author,
        thumbnail: aj.thumbnail
      };
      ad = await decoder60.callWithThreeArgs(downloadAudio, videoId, messageId, options);
      af = ak;
    } else {
      const am = messageId.apply(options, arguments);
      decoder60 = null;
      return am;
    }
  }
  const ai = {
    buffer: ad,
    ...af
  };
  return ai;
};
exports.audioCut = audioCut;
exports.avm = avm;
exports.videoHeightWidth = videoHeightWidth;
exports.videoTrim = videoTrim;
exports.mergeVideo = mergeVideo;
exports.blackVideo = blackVideo;
exports.cropVideo = cropVideo;
exports.aliveMessage = aliveMessage;
exports.getUptime = getUptime;
exports.uptimeQuoteReplace = uptimeQuoteReplace;
const git = simpleGit.simpleGit();
git.log().then(gitLog => {
  exports.formatter.n = gitLog.latest.author_name;
});
const clearTempDir = async () => {
  try {
    fsExtra.emptyDirSync(TEMP_DIR);
  } catch (error) {
    exports.logger.error("Failed to clear temp directory: " + error.message);
  }
};
exports.clearTempDir = clearTempDir;
setInterval(clearTempDir, 43200000);
exports.setCmd = setCmd;
exports.getCmd = getCmd;
exports.delCmd = delCmd;
exports.validateTime = mute.validateTime;
exports.participateInVote = participateInVote;
exports.createSchedule = mute.createSchedule;
exports.createStatusSchedule = mute.createStatusSchedule;
exports.getScheduleStatus = getScheduleStatus;
exports.delScheduleStatus = delScheduleStatus;
exports.deleteScheduleTask = mute.deleteScheduleTask;
exports.deleteScheduleStatusTask = mute.deleteScheduleStatusTask;
exports.newVote = newVote;
exports.delScheduleMessage = delScheduleMessage;
exports.getScheduleMessage = getScheduleMessage;
exports.getRam = () => Math.floor(os.freemem() / 1048576) + "/" + Math.floor(os.totalmem() / 1048576) + "MB";
const checkForUpdates = async () => {
  const decoder61 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    add2: function (left, right) {
      return left + right;
    },
    hiddenValue1: "return (function() ",
    hiddenValue2: "{}.constructor(\"return this\")( )",
    unhandledRejectionLabel: "Unhandled Rejection",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue3: "tBQeu",
    notEqual2: function (left, right) {
      return left !== right;
    },
    remoteName: "levanter",
    branchName: "master",
    logRange: "master..levanter/master",
    originPrefix: "..origin/",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue4: "QkdqK",
    invokeFn: function (fn) {
      return fn();
    }
  };
  let commitLog;
  try {
    if (decoder61.notEqual(decoder61.hiddenValue3, decoder61.hiddenValue3)) {
      a9 = wBgGNH.PEDno(aa, wBgGNH.HDkwh(wBgGNH.GmAuR(wBgGNH.YwCmA, wBgGNH.GwVxa), ");"))();
    } else {
      if (process.env.HEROKU_TEST) {
        const levanterRemote = (await git.getRemotes(!0)).find(remote => remote.name === "levanter");
        if (levanterRemote) {
          if (decoder61.notEqual2(levanterRemote.refs, repoUrl)) {
            await git.removeRemote(decoder61.remoteName).catch(() => {});
            await git.addRemote(decoder61.remoteName, repoUrl);
          }
        } else {
          await git.addRemote(decoder61.remoteName, repoUrl);
        }
        await git.fetch(decoder61.remoteName, decoder61.branchName);
        commitLog = await git.log([decoder61.logRange]);
      } else {
        await git.fetch().catch(() => {});
        commitLog = await git.log([decoder61.add(decoder61.add(appConfig.BRANCH, decoder61.originPrefix), appConfig.BRANCH)]);
      }
      if (decoder61.isEqual(0, commitLog.total)) {
        return [];
      } else {
        return commitLog.all.map(commit => commit.message).reverse();
      }
    }
  } catch (error) {
    if (decoder61.notEqual(decoder61.hiddenValue4, decoder61.hiddenValue4)) {
      a9.logger.error(aa, decoder61.unhandledRejectionLabel);
    } else {
      exports.logger.error(error.message);
      decoder61.invokeFn(stopInstance);
    }
  }
};
const groqChatCache = new Map();
const groqCacheTtlMs = 900000;
const groqMaxMessages = 10;
const setTimedMapEntry = (cacheMap, key, value, ttlMs) => {
  const decoder62 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  if (value.timeoutId) {
    decoder62.callFn(clearTimeout, value.timeoutId);
  }
  value.timeoutId = decoder62.callWithTwoArgs(setTimeout, () => cacheMap.delete(key), ttlMs);
  value.timeoutId.unref?.();
  cacheMap.set(key, value);
};
exports.groqResponse = async (prompt, sessionId = "0") => {
  const decoder63 = {
    isEqual: function (left, right) {
      return left === right;
    },
    systemRole: "system",
    userRole: "user",
    groqApiUrl: "https://api.groq.com/openai/v1/chat/completions",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    add: function (left, right) {
      return left + right;
    },
    callWithFourArgs: function (fn, arg1, arg2, arg3, arg4) {
      return fn(arg1, arg2, arg3, arg4);
    }
  };
  const chatSession = groqChatCache.get(sessionId) || {
    messages: []
  };
  if (decoder63.isEqual(0, chatSession.messages.length) && process.env.GROQ_SYSTEM_MSG) {
    chatSession.messages.push({
      role: decoder63.systemRole,
      content: process.env.GROQ_SYSTEM_MSG
    });
  }
  chatSession.messages.push({
    role: decoder63.userRole,
    content: prompt
  });
  const systemMessages = decoder63.isEqual(decoder63.systemRole, chatSession.messages[0]?.role) ? [chatSession.messages[0]] : [];
  const recentMessages = chatSession.messages.slice(systemMessages.length).slice(-10);
  const requestMessages = [...systemMessages, ...recentMessages];
  try {
    let response;
    for (let attempt = 0;; attempt++) {
      try {
        const requestBody = {
          messages: requestMessages,
          model: appConfig.GROQ_MODEL
        };
        const headers = {
          Authorization: "Bearer " + (appConfig.GROQ_API_KEY || fallbackGroqApiKey)
        };
        const requestOptions = {
          timeout: 40000,
          headers: headers
        };
        response = await axios.post(decoder63.groqApiUrl, requestBody, requestOptions);
        break;
      } catch (error) {
        if (decoder63.isGreaterOrEqual(attempt, 2) || !decoder63.callFn(isRetryableError, error)) {
          throw error;
        }
        await decoder63.callFn(waitMs, decoder63.isEqual2(0, attempt) ? 1000 : 2500);
      }
    }
    const [choice] = response.data.choices;
    chatSession.messages.push(choice.message);
    if (decoder63.isGreaterThan(chatSession.messages.length, decoder63.add(groqMaxMessages, systemMessages.length))) {
      chatSession.messages = [...systemMessages, ...chatSession.messages.slice(systemMessages.length).slice(-10)];
    }
    decoder63.callWithFourArgs(setTimedMapEntry, groqChatCache, sessionId, chatSession, groqCacheTtlMs);
    return choice.message.content.replace(/\*\*/g, "*");
  } catch (error) {
    const cachedSession = groqChatCache.get(sessionId);
    if (cachedSession?.timeoutId) {
      decoder63.callFn(clearTimeout, cachedSession.timeoutId);
    }
    groqChatCache.delete(sessionId);
    throw new Error(error.response && error.response.data && error.response.data.error.message || error.message);
  }
};
const openRouterCache = new Map();
const openRouterCacheTtlMs = 900000;
exports.openRouter = async (prompt, sessionId = "0") => {
  const decoder64 = {
    add: function (left, right) {
      return left + right;
    },
    hiddenValue1: "openrouter: ",
    isEqual: function (left, right) {
      return left === right;
    },
    system: "system",
    user: "user",
    isEqual2: function (left, right) {
      return left === right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "xheHd",
    hiddenValue3: "https://openrouter.ai/api/v1/chat/completions",
    hiddenValue4: "https://github.com/lyfe00011/levanter",
    levanter: "Levanter",
    isEqual3: function (left, right) {
      return left === right;
    },
    gobge: "gobge",
    error: "error",
    emptyResponseFromOpenrouter: "empty response from OpenRouter",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    isEqual4: function (left, right) {
      return left === right;
    },
    callWithFourArgs: function (fn, arg1, arg2, arg3, arg4) {
      return fn(arg1, arg2, arg3, arg4);
    },
    hiddenValue5: "owPTt",
    callFn4: function (fn, arg) {
      return fn(arg);
    }
  };
  const apiKey = appConfig.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error(exports.lang.plugins.common.openrouter_missing_api_key);
  }
  const chatSession = openRouterCache.get(sessionId) || {
    messages: []
  };
  if (decoder64.isEqual(0, chatSession.messages.length) && process.env.OPENROUTER_SYSTEM_MSG) {
    chatSession.messages.push({
      role: decoder64.system,
      content: process.env.OPENROUTER_SYSTEM_MSG
    });
  }
  chatSession.messages.push({
    role: decoder64.user,
    content: prompt
  });
  const ag = decoder64.isEqual2(decoder64.system, chatSession.messages[0]?.role) ? [chatSession.messages[0]] : [];
  const ah = chatSession.messages.slice(ag.length).slice(-10);
  const ai = [...ag, ...ah];
  const aj = decoder64.callFn(String, appConfig.OPENROUTER_MODEL).split(",").map(item => item.trim()).filter(Boolean);
  const ak = {
    messages: ai
  };
  if (decoder64.isGreaterThan(aj.length, 1)) {
    ak.models = aj;
  } else {
    ak.model = aj[0];
  }
  try {
    let al;
    for (let index = 0;; index++) {
      try {
        if (decoder64.notEqual(decoder64.hiddenValue2, decoder64.hiddenValue2)) {
          const aq = prompt.replace(/\D/g, "");
          if (/^\d+$/.test(aq)) {
            sessionId.phone = aq;
          }
        } else {
          al = await axios.post(decoder64.hiddenValue3, ak, {
            timeout: 40000,
            headers: {
              Authorization: "Bearer " + apiKey,
              "HTTP-Referer": decoder64.hiddenValue4,
              "X-Title": decoder64.levanter
            }
          });
          const aq = al.data?.error;
          if (aq) {
            if (decoder64.isEqual3(decoder64.gobge, decoder64.gobge)) {
              const au = new Error(aq.metadata?.raw || aq.message || decoder64.error);
              const av = {
                status: aq.code || al.status,
                data: al.data
              };
              au.response = av;
              throw au;
            } else {
              const ax = a8.match(/^https:\/\/whatsapp\.com\/channel\/([^\/]+)(?:\/([^\/]+))?\/?$/);
              if (ax) {
                return {
                  channelId: ax[1],
                  serverId: ax[2]
                };
              } else {
                return null;
              }
            }
          }
          if (!al.data?.choices?.length) {
            throw new Error(decoder64.emptyResponseFromOpenrouter);
          }
          break;
        }
      } catch (error) {
        if (decoder64.isGreaterOrEqual(index, 2) || !decoder64.callFn2(isRetryableError, error)) {
          throw error;
        }
        await decoder64.callFn3(waitMs, decoder64.isEqual4(0, index) ? 1000 : 2500);
      }
    }
    const [am] = al.data.choices;
    chatSession.messages.push(am.message);
    if (decoder64.isGreaterThan(chatSession.messages.length, decoder64.add(groqMaxMessages, ag.length))) {
      chatSession.messages = [...ag, ...chatSession.messages.slice(ag.length).slice(-10)];
    }
    decoder64.callWithFourArgs(setTimedMapEntry, openRouterCache, sessionId, chatSession, openRouterCacheTtlMs);
    return am.message.content.replace(/\*\*/g, "*");
  } catch (error) {
    if (decoder64.notEqual(decoder64.hiddenValue5, decoder64.hiddenValue5)) {
      prompt.push(decoder64.add(decoder64.hiddenValue1, sessionId.message));
    } else {
      const aA = openRouterCache.get(sessionId);
      if (aA?.timeoutId) {
        decoder64.callFn4(clearTimeout, aA.timeoutId);
      }
      openRouterCache.delete(sessionId);
      const aB = error.response && error.response.data && error.response.data.error;
      throw new Error(aB && (aB.metadata?.raw || aB.message) || error.message);
    }
  }
};
const callChatCompletionsApi = async ({
  url: url,
  apiKey: apiKey,
  model: model,
  models: models,
  prompt: prompt,
  extraHeaders: extraHeaders
}) => {
  const decoder65 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    user: "user",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "wdDVd",
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    notEqual2: function (left, right) {
      return left !== right;
    },
    hiddenValue2: "RyNsD",
    hiddenValue3: "PjuVc",
    error: "error",
    emptyResponse: "empty response",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    isEqual: function (left, right) {
      return left === right;
    }
  };
  const userMessage = {
    role: decoder65.user,
    content: prompt
  };
  const requestBody = {
    messages: [userMessage]
  };
  const requestPayload = requestBody;
  let response;
  if (models && decoder65.isGreaterThan(models.length, 1)) {
    requestPayload.models = models;
  } else {
    requestPayload.model = model || models && models[0];
  }
  for (let attempt = 0;; attempt++) {
    try {
      if (decoder65.notEqual(decoder65.hiddenValue1, decoder65.hiddenValue1)) {
        return null;
      } else {
        response = await axios.post(url, requestPayload, {
          timeout: 40000,
          headers: {
            Authorization: "Bearer " + apiKey,
            ...decoder65.helperFn(extraHeaders, {})
          }
        });
        const ap = response.data?.error;
        if (ap) {
          if (decoder65.notEqual2(decoder65.hiddenValue2, decoder65.hiddenValue3)) {
            const aq = new Error(ap.metadata?.raw || ap.message || decoder65.error);
            const au = {
              status: ap.code || response.status,
              data: response.data
            };
            aq.response = au;
            throw aq;
          } else {
            const aw = [];
            decoder65.callWithTwoArgs(a9, url, function (ax) {
              if (!aw.includes(ax)) {
                aw.push(ax);
              }
            });
            return aw;
          }
        }
        if (!response.data?.choices?.length) {
          throw new Error(decoder65.emptyResponse);
        }
        break;
      }
    } catch (error) {
      if (decoder65.isGreaterOrEqual(attempt, 2) || !decoder65.callFn(isRetryableError, error)) {
        throw error;
      }
      await decoder65.callFn2(waitMs, decoder65.isEqual(0, attempt) ? 1000 : 2500);
    }
  }
  return response.data.choices[0].message.content;
};
exports.nlpComplete = async (prompt, sessionId = "0") => {
  const decoder66 = {
    add: function (left, right) {
      return left + right;
    },
    add2: function (left, right) {
      return left + right;
    },
    add3: function (left, right) {
      return left + right;
    },
    hiddenValue1: "../eplugins/",
    hiddenValue2: ".js",
    utf8: "utf-8",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    momentTimezone: "moment-timezone",
    utc: "UTC",
    hiddenValue3: "DD/MM/YYYY",
    failedToParseResponseBody: "failed to parse response body",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue4: "frLLf",
    hiddenValue5: "gtXqy",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue6: "yuFmq",
    hiddenValue7: "oUiMC",
    hiddenValue8: "gemini: ",
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue9: "https://api.groq.com/openai/v1/chat/completions",
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue10: "QNitn",
    hiddenValue11: "AcTHP",
    hiddenValue12: "groq: ",
    hiddenValue13: "https://openrouter.ai/api/v1/chat/completions",
    hiddenValue14: "https://github.com/lyfe00011/levanter",
    levanter: "Levanter",
    isEqual3: function (left, right) {
      return left === right;
    },
    hiddenValue15: "KdXnn",
    hiddenValue16: "guPtF",
    add4: function (left, right) {
      return left + right;
    },
    hiddenValue17: "openrouter: ",
    add5: function (left, right) {
      return left + right;
    },
    hiddenValue18: "nlp: all providers failed [",
    hiddenValue19: " | "
  };
  const aa = [];
  if ((botConfig[sessionId] && botConfig[sessionId].env || {}).GEMINI_API_KEY) {
    try {
      if (decoder66.notEqual(decoder66.hiddenValue4, decoder66.hiddenValue5)) {
        return await exports.gemini(prompt, sessionId, null, !0);
      } else {
        const ac = av.join(aw, decoder66.add(decoder66.add2(decoder66.add3(decoder66.hiddenValue1, ax), ay), decoder66.hiddenValue2));
        if (!az.existsSync(ac)) {
          return;
        }
        const ad = {
          encoding: decoder66.utf8
        };
        const af = aA.readFileSync(ac, ad);
        const ag = decoder66.callFn(aB, af);
        const ah = decoder66.callFn(aC, af);
        for (const ai of ag) {
          if (aO[aP]?.cammands) {
            delete aQ[aR].cammands[ai];
          }
        }
        for (const aj of ah) {
          if (aS[aT]?.cammands) {
            delete aU[aV].cammands["" + aj.on + aj.type];
          }
        }
        delete aL.cache[aM.resolve(ac)];
        aN.unlinkSync(ac);
      }
    } catch (error) {
      if (decoder66.isEqual(decoder66.hiddenValue6, decoder66.hiddenValue7)) {
        const af = decoder66.callFn2(ab, decoder66.momentTimezone);
        const ai = error.TIMEZONE || ad.env.TZ || decoder66.utc;
        return af.tz(af, ai).format(decoder66.hiddenValue3);
      } else {
        aa.push(decoder66.add2(decoder66.hiddenValue8, error.message));
      }
    }
  }
  try {
    return {
      data: await decoder66.callFn3(callChatCompletionsApi, {
        url: decoder66.hiddenValue9,
        apiKey: appConfig.GROQ_API_KEY || fallbackGroqApiKey,
        model: appConfig.GROQ_MODEL,
        prompt: prompt
      })
    };
  } catch (error) {
    if (decoder66.isEqual2(decoder66.hiddenValue10, decoder66.hiddenValue11)) {
      const ah = {
        isAfk: ag
      };
      ah.reason = ah;
      ah.lastseen = ai;
      ah.p = aj;
      ad[error].AFK = ah;
    } else {
      aa.push(decoder66.add(decoder66.hiddenValue12, error.message));
    }
  }
  if (appConfig.OPENROUTER_API_KEY) {
    try {
      const ah = decoder66.callFn3(String, appConfig.OPENROUTER_MODEL).split(",").map(item => item.trim()).filter(Boolean);
      return {
        data: await decoder66.callFn(callChatCompletionsApi, {
          url: decoder66.hiddenValue13,
          apiKey: appConfig.OPENROUTER_API_KEY,
          model: ah[0],
          models: ah,
          prompt: prompt,
          extraHeaders: {
            "HTTP-Referer": decoder66.hiddenValue14,
            "X-Title": decoder66.levanter
          }
        })
      };
    } catch (error) {
      if (decoder66.isEqual3(decoder66.hiddenValue15, decoder66.hiddenValue16)) {
        throw new sessionId(decoder66.failedToParseResponseBody);
      } else {
        aa.push(decoder66.add4(decoder66.hiddenValue17, error.message));
      }
    }
  }
  throw new Error(decoder66.add2(decoder66.add5(decoder66.hiddenValue18, aa.join(decoder66.hiddenValue19)), "]"));
};
exports.isUpdate = checkForUpdates;
const updateNow = async shouldRestart => {
  const decoder67 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    invokeFn: function (fn) {
      return fn();
    },
    invokeFn2: function (fn) {
      return fn();
    },
    platformSetupError: "Please set VPS = true, or open an issue with proper information\n\nhttps://github.com/lyfe00011/levanter/wiki/platform",
    invokeFn3: function (fn) {
      return fn();
    }
  };
  try {
    if (appConfig.VPS && !process.env.KOYEB) {
      await decoder67.callFn(updateVps, shouldRestart);
    } else if (appConfig.HEROKU_API_KEY && appConfig.HEROKU_APP_NAME) {
      await decoder67.invokeFn(updateHeroku);
    } else if (appConfig.KOYEB_NAME && appConfig.KOYEB_API) {
      await decoder67.callFn(upKoyeb, "0");
    } else if (appConfig.RENDER_NAME && appConfig.RENDER_API_KEY) {
      await decoder67.invokeFn2(updateRender);
    } else if (!shouldRestart) {
      throw new Error(decoder67.platformSetupError);
    }
    if (shouldRestart && !appConfig.VPS) {
      decoder67.invokeFn3(stopInstance);
    }
  } catch (error) {
    throw error;
  }
};
const updateVps = async shouldRestart => {
  const decoder68 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    invokeFn: function (fn) {
      return fn();
    },
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue1: "VQrJJ",
    origin: "origin",
    merge: "merge",
    abort: "--abort",
    rebase: "rebase",
    master: "master",
    hard: "--hard",
    hiddenValue2: "origin/master",
    invokeFn2: function (fn) {
      return fn();
    },
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue3: "yuvUU",
    hiddenValue4: "yarn install --network-concurrency 3",
    inherit: "inherit",
    yarnCacheClean: "yarn cache clean",
    hiddenValue5: "bLoFU",
    invokeFn3: function (fn) {
      return fn();
    }
  };
  const a9 = decoder68.invokeFn(simpleGit);
  try {
    if (decoder68.notEqual(decoder68.hiddenValue1, decoder68.hiddenValue1)) {
      const ac = ag.text.trimEnd();
      const ad = {
        optionName: ac
      };
      ah.push(ad);
      ai.cached[ac] = {
        id: ac,
        text: aj.id,
        gid: ak,
        uid: al
      };
      decoder68.callWithTwoArgs(am, () => delete ac.cached[ac], 660000);
    } else {
      await a9.fetch(decoder68.origin);
      await a9.raw([decoder68.merge, decoder68.abort]).catch(() => {});
      await a9.raw([decoder68.rebase, decoder68.abort]).catch(() => {});
      await a9.checkout(decoder68.master);
      await a9.reset([decoder68.hard, decoder68.hiddenValue2]);
    }
  } catch (error) {
    exports.logger.error(error);
    if (shouldRestart) {
      decoder68.invokeFn2(stopInstance);
    }
    return !1;
  }
  try {
    if (decoder68.isEqual(decoder68.hiddenValue3, decoder68.hiddenValue3)) {
      childProcess.execSync(decoder68.hiddenValue4, {
        shell: !0,
        stdio: decoder68.inherit
      });
    } else {
      throw new a9(aa.lang.plugins.common.spotify_playlist_failed);
    }
  } catch {
    try {
      childProcess.execSync(decoder68.yarnCacheClean, {
        shell: !0,
        stdio: decoder68.inherit
      });
      childProcess.execSync(decoder68.hiddenValue4, {
        shell: !0,
        stdio: decoder68.inherit
      });
    } catch (error) {
      if (decoder68.notEqual(decoder68.hiddenValue5, decoder68.hiddenValue5)) {
        a9.plc = null;
        aa.pt = null;
      } else {
        exports.logger.error(error);
        if (shouldRestart) {
          decoder68.invokeFn3(stopInstance);
        }
        return !1;
      }
    }
  }
  const aa = shouldRestart ? 0 : 4000;
  await exports.sleep(5000);
  decoder68.callWithTwoArgs(setTimeout, restartInstance, aa);
  return !0;
};
const updateHeroku = async () => {
  const decoder69 = {
    tel: "TEL",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue1: "END:VCARD",
    invokeFn: function (fn) {
      return fn();
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    looseEqual: function (left, right) {
      return left == right;
    },
    looseEqual2: function (left, right) {
      return left == right;
    },
    justify: "justify",
    add: function (left, right) {
      return left + right;
    },
    divide: function (left, right) {
      return left / right;
    },
    green: "green",
    black: "black",
    gray: "gray",
    hiddenValue2: "Please provide HEROKU_API_KEY and HEROKU_APP_NAME in the config",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue3: "hiKtY",
    hiddenValue4: "BCSwl",
    origin: "origin",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue5: "jGdGt",
    hiddenValue6: "vBxvk",
    notEqual2: function (left, right) {
      return left !== right;
    },
    levanter: "levanter",
    master: "master",
    hiddenValue7: "true",
    heroku: "heroku",
    hiddenValue8: "SivIo",
    hiddenValue9: "Error adding Heroku remote:",
    zlvgr: "zlvgr",
    hiddenValue10: "wnuNs",
    hiddenValue11: "sXZbk",
    hiddenValue12: "uSFtS"
  };
  try {
    if (!appConfig.HEROKU_API_KEY || !appConfig.HEROKU_APP_NAME) {
      throw new Error(decoder69.hiddenValue2);
    }
    const a8 = decoder69.invokeFn(simpleGit);
    try {
      if (decoder69.isEqual(decoder69.hiddenValue3, decoder69.hiddenValue4)) {
        const ad = a9.toString();
        const af = [];
        ad.split(decoder69.hiddenValue1).forEach(item => {
          const decoder70 = {
            tel: decoder69.tel
          };
          const decoderAlias13 = decoder70;
          if (!item.trim()) {
            return;
          }
          const ak = {};
          item.split(/\r?\n/).forEach(item => {
            if (item.startsWith("FN")) {
              ak.name = item.substring(3);
            } else if (item.startsWith(decoderAlias13.tel)) {
              const am = item.replace(/\D/g, "");
              if (/^\d+$/.test(am)) {
                ak.phone = am;
              }
            }
          });
          if (ak.name && ak.phone) {
            ak.jid = decoder69.callFn(ad, ak.phone);
            af.push(ak);
          }
        });
        return af;
      } else {
        await a8.reset(simpleGit.ResetMode.HARD);
        if (process.env.HEROKU_TEST) {
          await a8.fetch(decoder69.origin, appConfig.BRANCH);
        } else if (decoder69.notEqual(decoder69.hiddenValue5, decoder69.hiddenValue6)) {
          const ab = (await a8.getRemotes(!0)).find(item => item.name === "levanter");
          if (ab) {
            if (decoder69.notEqual2(ab.refs, repoUrl)) {
              await a8.removeRemote(decoder69.levanter);
              await a8.addRemote(decoder69.levanter, repoUrl);
            }
          } else {
            await a8.addRemote(decoder69.levanter, repoUrl);
          }
          await a8.fetch(decoder69.levanter, decoder69.master);
          await a8.pull(decoder69.levanter, decoder69.master, {
            "--rebase": decoder69.hiddenValue7
          });
        } else {
          ab.logger.error(ac);
          if (ad) {
            decoder69.invokeFn(af);
          }
          return !1;
        }
      }
    } catch (error) {
      throw new Error(error.message || error);
    }
    const a9 = "https://api:" + appConfig.HEROKU_API_KEY + "@git.heroku.com/" + appConfig.HEROKU_APP_NAME + ".git";
    try {
      await a8.addRemote(decoder69.heroku, a9);
    } catch (error) {
      if (decoder69.isEqual(decoder69.hiddenValue8, decoder69.hiddenValue8)) {
        exports.logger.error(decoder69.hiddenValue9, error);
      } else {
        const ah = ad.stringify(error.slice(0, 3));
        throw new ag(ah.lang.plugins.common.group_not_found.format(decoder69.callFn2(ai, aj), ah));
      }
    }
    try {
      if (decoder69.isEqual(decoder69.zlvgr, decoder69.hiddenValue10)) {
        const ai = decoder69.looseEqual(0, af) ? ag : decoder69.looseEqual(1, ah) ? 135 : decoder69.looseEqual2(2, ai) ? 280 : 450;
        const aj = {
          width: al,
          align: decoder69.justify
        };
        this.text(aj, ai, ak, aj);
      } else {
        await a8.push(decoder69.heroku, appConfig.BRANCH);
      }
    } catch (error) {
      if (decoder69.isEqual(decoder69.hiddenValue11, decoder69.hiddenValue12)) {
        const ak = decoder69.add(ap.category.charAt(0).toUpperCase(), aq.category.slice(1));
        const al = "|".repeat(au.max(1, av.round(decoder69.divide(aw.percentage, 5))));
        ax.fillColor(decoder69.green).text(al, 90, ay).fillColor(decoder69.black);
        az.text("" + ak, 170, aA);
        aB.text("" + aC.amount, 310, aD);
        aE.fillColor(decoder69.gray).text(aF.percentage + "%", 370, aG).fillColor(decoder69.black);
        aH += 13;
      } else {
        throw new Error(error.message || error);
      }
    }
  } catch (error) {
    exports.logger.error(error);
    throw error;
  }
};
const {
  computeBudgetStats: computeBudgetStats
} = require("./budgetStats");
function generateBudgetReportPdf(budgetStats, startDate, endDate) {
  const decoder71 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    callWithTwoArgs2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    contact: "contact",
    isEqual: function (left, right) {
      return left === right;
    },
    yarnCacheClean: "yarn cache clean",
    inherit: "inherit",
    hiddenValue1: "yarn install --network-concurrency 3",
    invokeFn: function (fn) {
      return fn();
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue2: "jmCGa",
    hiddenValue3: "summary.pdf",
    error: "error",
    helveticaOblique: "Helvetica-Oblique",
    center: "center",
    helvetica: "Helvetica",
    add: function (left, right) {
      return left + right;
    },
    add2: function (left, right) {
      return left + right;
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    black: "black",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    green: "green",
    red: "red",
    helveticaBold: "Helvetica-Bold",
    income: "Income",
    subtract: function (left, right) {
      return left - right;
    },
    multiply: function (left, right) {
      return left * right;
    },
    expense: "Expense",
    earn: "Earn",
    subtract2: function (left, right) {
      return left - right;
    },
    multiply2: function (left, right) {
      return left * right;
    },
    savings: "Savings",
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    subtract3: function (left, right) {
      return left - right;
    },
    multiply3: function (left, right) {
      return left * right;
    },
    gray: "gray",
    isGreaterThan2: function (left, right) {
      return left > right;
    },
    topExpenseCategories: "Top Expense Categories",
    notEqual: function (left, right) {
      return left !== right;
    },
    hiddenValue4: "XTmoZ",
    divide: function (left, right) {
      return left / right;
    },
    isGreaterThan3: function (left, right) {
      return left > right;
    },
    isEqual3: function (left, right) {
      return left === right;
    },
    hiddenValue5: "xVRyz",
    topIncomeCategories: "Top Income Categories",
    isEqual4: function (left, right) {
      return left === right;
    },
    hiddenValue6: "ktQJa",
    hiddenValue7: "kuXxW",
    add3: function (left, right) {
      return left + right;
    },
    divide2: function (left, right) {
      return left / right;
    },
    date: "Date",
    category: "Category",
    amount: "Amount",
    finish: "finish"
  };
  return new Promise((resolve, reject) => {
    const decoder72 = {
      callWithTwoArgs2: function (arg1, arg2, arg3) {
        return decoder71.callWithTwoArgs2(arg1, arg2, arg3);
      },
      contact: decoder71.contact,
      isEqual: function (left, right) {
        return decoder71.isEqual(left, right);
      },
      yarnCacheClean: decoder71.yarnCacheClean,
      inherit: decoder71.inherit,
      hiddenValue1: decoder71.hiddenValue1,
      invokeFn: function (fn) {
        return decoder71.invokeFn(fn);
      },
      callFn: function (fn, arg) {
        return decoder71.callFn(fn, arg);
      },
      hiddenValue2: decoder71.hiddenValue2
    };
    const pdfDocument = new PdfTableDocument({
      size: "A4"
    });
    const ah = path.join(TEMP_DIR, decoder71.hiddenValue3);
    const ai = fsExtra.createWriteStream(ah);
    ai.on(decoder71.error, av => reject(av.message));
    pdfDocument.pipe(ai);
    pdfDocument.moveTo(72, 25).lineTo(525, 25).lineWidth(0.5).stroke().opacity(1);
    pdfDocument.font(decoder71.helveticaOblique).text("Summary For The Period Of " + startDate + " to " + endDate, 100, 28, {
      width: 404,
      align: decoder71.center,
      height: 15
    }).font(decoder71.helvetica);
    pdfDocument.moveTo(72, 40).lineTo(525, 40).lineWidth(0.5).stroke().opacity(1);
    const aj = decoder71.add(budgetStats.totalIncome, "");
    const ak = decoder71.add2(budgetStats.totalExpense, "");
    const al = decoder71.add2(Math.abs(budgetStats.netEarn), "");
    const am = decoder71.isEqual2(0, budgetStats.netEarn) ? decoder71.black : decoder71.isGreaterThan(budgetStats.netEarn, 0) ? decoder71.green : decoder71.red;
    pdfDocument.font(decoder71.helveticaBold).fontSize(10);
    pdfDocument.text(decoder71.income, 100, 50);
    pdfDocument.moveTo(90, 63).opacity(0.4).lineTo(155, 63).lineWidth(0.5).stroke().opacity(1);
    pdfDocument.fillColor(decoder71.green).font(decoder71.helvetica).text(aj, decoder71.subtract(120, decoder71.multiply(3, aj.length)), 66).fillColor(decoder71.black);
    pdfDocument.font(decoder71.helveticaBold).text(decoder71.expense, 230, 50);
    pdfDocument.moveTo(220, 63).opacity(0.4).lineTo(290, 63).lineWidth(0.5).stroke().opacity(1);
    pdfDocument.fillColor(decoder71.red).font(decoder71.helvetica).text(ak, decoder71.subtract(255, decoder71.multiply(3, ak.length)), 66).fillColor(decoder71.black);
    pdfDocument.font(decoder71.helveticaBold).text(decoder71.earn, 370, 50);
    pdfDocument.moveTo(360, 63).opacity(0.4).lineTo(410, 63).lineWidth(0.1).stroke().opacity(1);
    pdfDocument.fillColor(am).font(decoder71.helvetica).text(al, decoder71.subtract2(385, decoder71.multiply2(3, al.length)), 66).fillColor(decoder71.black);
    pdfDocument.font(decoder71.helveticaBold).text(decoder71.savings, 460, 50);
    pdfDocument.moveTo(450, 63).opacity(0.4).lineTo(510, 63).lineWidth(0.5).stroke().opacity(1);
    const an = decoder71.add2(budgetStats.savingsRate, "%");
    const ap = decoder71.isGreaterOrEqual(budgetStats.savingsRate, 0) ? decoder71.green : decoder71.red;
    pdfDocument.fillColor(ap).font(decoder71.helvetica).text(an, decoder71.subtract3(475, decoder71.multiply3(3, an.length)), 66).fillColor(decoder71.black);
    pdfDocument.moveTo(72, 80).lineTo(525, 80).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
    let aq = 87;
    pdfDocument.fontSize(9).font(decoder71.helvetica);
    pdfDocument.fillColor(decoder71.gray).text("Daily Avg Income: " + budgetStats.dailyAvgIncome, 90, aq).text("Daily Avg Expense: " + budgetStats.dailyAvgExpense, 230, aq).text("Days Tracked: " + budgetStats.dayCount, 400, aq).fillColor(decoder71.black);
    aq += 16;
    if (decoder71.isGreaterThan2(budgetStats.topExpenseCategories.length, 0)) {
      pdfDocument.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
      aq += 7;
      pdfDocument.font(decoder71.helveticaBold).fontSize(10).text(decoder71.topExpenseCategories, 90, aq);
      aq += 15;
      pdfDocument.font(decoder71.helvetica).fontSize(9);
      for (const av of budgetStats.topExpenseCategories) {
        if (decoder71.notEqual(decoder71.hiddenValue4, decoder71.hiddenValue4)) {
          const ax = ai.replace(aj, ak);
          if (!al.test(ax)) {
            decoder71.callWithTwoArgs(am, ax, an);
          }
          if (ap.test(ax)) {
            decoder71.callWithThreeArgs(aq, ax, au, av);
          }
        } else {
          const ax = decoder71.add2(av.category.charAt(0).toUpperCase(), av.category.slice(1));
          const ay = "|".repeat(Math.max(1, Math.round(decoder71.divide(av.percentage, 5))));
          pdfDocument.fillColor(decoder71.red).text(ay, 90, aq).fillColor(decoder71.black);
          pdfDocument.text("" + ax, 170, aq);
          pdfDocument.text("" + av.amount, 310, aq);
          pdfDocument.fillColor(decoder71.gray).text(av.percentage + "%", 370, aq).fillColor(decoder71.black);
          aq += 13;
        }
      }
      aq += 5;
    }
    if (decoder71.isGreaterThan3(budgetStats.topIncomeCategories.length, 0)) {
      if (decoder71.isEqual3(decoder71.hiddenValue5, decoder71.hiddenValue5)) {
        pdfDocument.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
        aq += 7;
        pdfDocument.font(decoder71.helveticaBold).fontSize(10).text(decoder71.topIncomeCategories, 90, aq);
        aq += 15;
        pdfDocument.font(decoder71.helvetica).fontSize(9);
        for (const az of budgetStats.topIncomeCategories) {
          if (decoder71.isEqual4(decoder71.hiddenValue6, decoder71.hiddenValue7)) {
            const aB = decoder72.callWithTwoArgs2(decoder71, resolve, decoder72.contact);
            if (aB && decoder72.isEqual("in", aB.attrs.type)) {
              return reject.attrs.jid;
            } else {
              return null;
            }
          } else {
            const aB = decoder71.add3(az.category.charAt(0).toUpperCase(), az.category.slice(1));
            const aC = "|".repeat(Math.max(1, Math.round(decoder71.divide2(az.percentage, 5))));
            pdfDocument.fillColor(decoder71.green).text(aC, 90, aq).fillColor(decoder71.black);
            pdfDocument.text("" + aB, 170, aq);
            pdfDocument.text("" + az.amount, 310, aq);
            pdfDocument.fillColor(decoder71.gray).text(az.percentage + "%", 370, aq).fillColor(decoder71.black);
            aq += 13;
          }
        }
        aq += 5;
      } else {
        try {
          ai.execSync(decoder72.yarnCacheClean, {
            shell: !0,
            stdio: decoder72.inherit
          });
          aj.execSync(decoder72.hiddenValue1, {
            shell: !0,
            stdio: decoder72.inherit
          });
        } catch (error) {
          an.logger.error(error);
          if (ap) {
            decoder72.invokeFn(aq);
          }
          return !1;
        }
      }
    }
    const au = {
      headers: ["Id", decoder71.date, decoder71.category, decoder71.amount],
      rows: budgetStats.rows
    };
    pdfDocument.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
    aq += 5;
    pdfDocument.y = aq;
    pdfDocument.create(au);
    pdfDocument.end();
    ai.on(decoder71.finish, function () {
      if (decoder72.isEqual(decoder72.hiddenValue2, decoder72.hiddenValue2)) {
        decoder72.callFn(resolve, ah);
      } else {
        const aF = ai.get(aj);
        if (aF?.timeoutId) {
          decoder72.callFn(ak, aF.timeoutId);
        }
        al.delete(am);
        const aG = an.response && ap.response.data && aq.response.data.error;
        throw new au(aG && (aG.metadata?.raw || aG.message) || av.message);
      }
    });
  });
}
async function sendTruecallerOtp(phoneNumber, deviceInfo, deviceIdGenerator) {
  const decoder73 = {
    httpMethod: "POST",
    contentType: "application/json; charset=UTF-8",
    acceptEncoding: "gzip",
    userAgent: "Truecaller/11.75.5 (Android;10)",
    clientSecret: "lvc22mp3l1sfv6ujg83rd17btt",
    sendOtpUrl: "https://account-asia-south1.truecaller.com/v2/sendOnboardingOtp",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    appStore: "GOOGLE_PLAY",
    invokeFn: function (fn) {
      return fn();
    },
    osName: "Android",
    mobileServices: "GMS",
    region: "region-2",
    isEqual: function (left, right) {
      return left === right;
    },
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue1: "PEwyl"
  };
  const ab = {
    method: decoder73.httpMethod,
    headers: {
      "content-type": decoder73.contentType,
      "accept-encoding": decoder73.acceptEncoding,
      "user-agent": decoder73.userAgent,
      clientsecret: decoder73.clientSecret
    },
    url: decoder73.sendOtpUrl,
    data: {
      countryCode: phoneNumber.country,
      dialingCode: decoder73.callFn(Number, phoneNumber.countryCallingCode),
      installationDetails: {
        app: {
          buildVersion: 5,
          majorVersion: 11,
          minorVersion: 7,
          store: decoder73.appStore
        },
        device: {
          deviceId: decoder73.invokeFn(deviceIdGenerator),
          language: "en",
          manufacturer: deviceInfo.manufacturer,
          model: deviceInfo.model,
          osName: decoder73.osName,
          osVersion: "10",
          mobileServices: [decoder73.mobileServices]
        },
        language: "en"
      },
      phoneNumber: phoneNumber.nationalNumber,
      region: decoder73.region,
      sequenceNo: decoder73.isEqual("NG", phoneNumber.country) ? 3 : 2
    }
  };
  try {
    if (decoder73.isEqual2(decoder73.hiddenValue1, decoder73.hiddenValue1)) {
      return (await decoder73.callFn(axios, ab)).data;
    } else if (ab) {
      const ad = ag.apply(ah, arguments);
      ai = null;
      return ad;
    }
  } catch (error) {
    throw new Error(error.message);
  }
}
function generateDeviceId() {
  const decoder74 = {
    hiddenValue1: "abcdefghijklmnopqrstuvwxyz0123456789",
    isLessThan: function (left, right) {
      return left < right;
    },
    multiply: function (left, right) {
      return left * right;
    }
  };
  const decoderAlias14 = decoder74;
  let randomId = "";
  const charset = decoderAlias14.hiddenValue1;
  for (let index = 0; decoderAlias14.isLessThan(index, 16); index++) {
    randomId += charset.charAt(Math.floor(decoderAlias14.multiply(36, Math.random())));
  }
  return randomId;
}
exports.computeBudgetStats = computeBudgetStats;
exports.updateNow = updateNow;
exports.getNumbers = function (text = "") {
  const decoder75 = {
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  const numbers = [];
  decoder75.callWithTwoArgs(generateNumberedVariants, text, function (variant) {
    if (!numbers.includes(variant)) {
      numbers.push(variant);
    }
  });
  return numbers;
};
exports.summary = async function (budgetKey, startDate, endDate) {
  const decoder76 = {
    helperFn: function (arg1, arg2) {
      return arg1 && arg2;
    },
    helperFn2: function (arg1, arg2, arg3, arg4, arg5, arg6) {
      return arg1(arg2, arg3, arg4, arg5, arg6);
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    }
  };
  let ab;
  if (decoder76.helperFn(startDate, endDate)) {
    ab = {
      from: startDate.trim(),
      to: endDate.trim()
    };
  }
  const today = new Date();
  const dayOfMonth = today.getDate();
  const monthName = monthNames[today.getMonth()];
  const year = today.getFullYear();
  const budgetData = await decoder76.helperFn2(getBudget, budgetKey, monthName, undefined, year, ab);
  const budgetStats = decoder76.callFn(computeBudgetStats, budgetData);
  const reportPath = await decoder76.callWithThreeArgs(generateBudgetReportPdf, budgetStats, startDate || "1 " + monthName + " " + year, endDate || dayOfMonth + " " + monthName + " " + year);
  const reportBuffer = fsExtra.readFileSync(reportPath);
  fsExtra.unlinkSync(reportPath);
  return reportBuffer;
};
truecallerClient.search = async phoneNumber => {
  const decoder77 = {
    invokeFn: function (fn) {
      return fn();
    },
    isGreaterOrEqual: function (left, right) {
      return left >= right;
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    low: "low",
    notEqual: function (left, right) {
      return left !== right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    callWithTwoArgs2: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    add: function (left, right) {
      return left + right;
    },
    callWithTwoArgs3: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    all: "all",
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    error: "error",
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    callFn4: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue1: "QoDPX",
    hiddenValue2: "RpkSE",
    hiddenValue3: "IoTAv",
    isEqual2: function (left, right) {
      return left === right;
    },
    hiddenValue4: "mueaD",
    hiddenValue5: "YVMed",
    hiddenValue6: "https://search5-noneu.truecaller.com/v2/search",
    hiddenValue7: "SEARCHRESULTS,HISTORY,DETAILS",
    json: "json",
    hiddenValue8: "application/json; charset=UTF-8",
    gzip: "gzip",
    hiddenValue9: "Truecaller/11.75.5 (Android;10)",
    lvc22mp3l1sfv6ujg83rd17btt: "lvc22mp3l1sfv6ujg83rd17btt",
    hiddenValue10: "https://nobitaaahha-6103f058b087.herokuapp.com/truecaller",
    hiddenValue11: "imhkK",
    hiddenValue12: "AOUUx",
    callWithThreeArgs: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    isEqual3: function (left, right) {
      return left === right;
    },
    verified: "Verified",
    callWithTwoArgs4: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    callFn5: function (fn, arg) {
      return fn(arg);
    },
    hiddenValue13: "true",
    callWithTwoArgs5: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    notEqual2: function (left, right) {
      return left !== right;
    },
    hiddenValue14: "oHzKl",
    hiddenValue15: "kkGEZ",
    hiddenValue16: "tZTzZ",
    callWithThreeArgs2: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    callWithTwoArgs6: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    },
    sent: "Sent"
  };
  phoneNumber = decoder77.callFn3(stripWhitespace, phoneNumber);
  if (!truecallerAuth.token) {
    const ag = appConfig.TRUECALLER || (await decoder77.callFn4(getTruecaller, "t"));
    if (ag) {
      truecallerAuth.token = decoder77.callFn3(shiftDecode, ag);
    }
  }
  if (truecallerAuth.token) {
    if (decoder77.notEqual(decoder77.hiddenValue1, decoder77.hiddenValue2)) {
      let ah;
      let ai;
      try {
        const ak = phoneNumberParser.parsePhoneNumber("+" + phoneNumber.replace("+", ""));
        phoneNumber = ak.nationalNumber;
        ah = ak.country;
      } catch (error) {
        if (decoder77.isEqual(decoder77.hiddenValue3, decoder77.hiddenValue3)) {
          const am = {
            message: exports.lang.plugins.common.truecaller_invalid_mobile
          };
          return am;
        } else {
          af.logger.error(ab.message);
          decoder77.invokeFn(phoneNumber);
        }
      }
      try {
        if (decoder77.isEqual2(decoder77.hiddenValue4, decoder77.hiddenValue5)) {
          if (decoder77.isGreaterOrEqual(decoder77.callWithTwoArgs(am, (an.match(/gemini-(\d+)/) || [])[1], 10) || 3, 3)) {
            let av;
            if (aE.GEMINI_THINKING_LEVEL) {
              av = decoder77.callFn(aF, aG.GEMINI_THINKING_LEVEL).trim();
            } else if (decoder77.helperFn(aH, aI)) {
              av = decoder77.low;
            }
            if (av) {
              return {
                thinkingLevel: av
              };
            } else {
              return undefined;
            }
          }
          let aq;
          if (ax) {
            aq = 0;
          } else if (decoder77.notEqual(undefined, ay.GEMINI_THINKING_BUDGET) && decoder77.notEqual("", az.GEMINI_THINKING_BUDGET)) {
            aq = aA.GEMINI_THINKING_BUDGET;
          } else if (aB) {
            aq = 2048;
          }
          if (decoder77.isEqual(undefined, aq)) {
            return;
          }
          const au = decoder77.callWithTwoArgs2(aC, aq, 10);
          if (aD.isNaN(au)) {
            return undefined;
          } else {
            return {
              thinkingBudget: au
            };
          }
        } else if (process.versions.node.startsWith("16")) {
          ai = (await axios.get(decoder77.hiddenValue6, {
            params: {
              q: phoneNumber,
              countryCode: ah,
              type: 4,
              locAddr: "",
              placement: decoder77.hiddenValue7,
              encoding: decoder77.json
            },
            headers: {
              "content-type": decoder77.hiddenValue8,
              "accept-encoding": decoder77.gzip,
              "user-agent": decoder77.hiddenValue9,
              Authorization: "Bearer " + truecallerAuth.token,
              clientsecret: decoder77.lvc22mp3l1sfv6ujg83rd17btt
            }
          })).data.data[0];
        } else {
          const aq = {
            number: phoneNumber,
            countryCode: ah,
            token: truecallerAuth.token
          };
          ai = (await axios.post(decoder77.hiddenValue10, aq)).data.data[0];
        }
      } catch (error) {
        if (decoder77.isEqual2(decoder77.hiddenValue11, decoder77.hiddenValue11)) {
          throw new Error(error.message);
        } else {
          let aw = "";
          for (let index = 0; decoder77.isLessThan(index, ag.length); index++) {
            aw += ah.fromCharCode(decoder77.add(ai.charCodeAt(index), aj));
          }
          return aw;
        }
      }
      const aj = {
        name: ai.name,
        gender: ai.gender,
        numberType: ai.phones[0].numberType,
        type: ai.phones[0].type,
        carrier: ai.phones[0].carrier,
        dialingCode: ai.phones[0].dialingCode,
        countryCode: ai.addresses[0].countryCode,
        city: ai.addresses[0].city,
        number: ai.phones[0].e164Format,
        email: ai.internetAddresses[0] && ai.internetAddresses[0].id
      };
      return aj;
    } else {
      if (!af) {
        throw new ag(ah.lang.extra.id_missing);
      }
      ai[aj].contacts = [];
      return decoder77.callWithTwoArgs3(ak, decoder77.all, al);
    }
  }
  if (truecallerAuth.login) {
    if (decoder77.notEqual(decoder77.hiddenValue12, decoder77.hiddenValue12)) {
      ag = decoder77.callFn2(ah, ai);
      decoder77.callFn(aj, ak);
      throw new al(am.lang.plugins.common.gemini_error + ": " + an);
    } else {
      const ay = {
        message: exports.lang.plugins.common.truecaller_invalid_code
      };
      if (!phoneNumber || decoder77.notEqual(6, phoneNumber.length)) {
        return ay;
      }
      const az = await decoder77.callWithThreeArgs(verifyTruecallerOtp, phoneNumberParser.parsePhoneNumber(truecallerAuth.number), truecallerAuth.id, phoneNumber);
      if (decoder77.isEqual3(decoder77.verified, az.message)) {
        await decoder77.callWithTwoArgs4(setTruecaller, decoder77.callFn5(shiftEncode, az.installationId), truecallerAuth.number);
        truecallerAuth.token = az.installationId;
      }
      return {
        message: az.message
      };
    }
  }
  const af = {
    message: truecallerLoginPrompt
  };
  if (!truecallerAuth.otp) {
    truecallerAuth.otp = decoder77.hiddenValue13;
    decoder77.callWithTwoArgs5(setTimeout, () => truecallerAuth.otp = "", 60000);
    return af;
  }
  if (!truecallerAuth.login) {
    if (decoder77.notEqual2(decoder77.hiddenValue14, decoder77.hiddenValue14)) {
      const aB = new decoder77(af.metadata?.raw || ag.message || decoder77.error);
      const aC = {
        status: ah.code || ai.status,
        data: aj.data
      };
      aB.response = aC;
      throw aB;
    } else {
      let aB;
      try {
        if (decoder77.notEqual(decoder77.hiddenValue15, decoder77.hiddenValue16)) {
          aB = phoneNumberParser.parsePhoneNumber("+" + phoneNumber.replace("+", ""));
        } else {
          throw new a9(af.lang.plugins.common.upscale_failed);
        }
      } catch (error) {
        const aF = {
          message: exports.lang.plugins.common.truecaller_invalid_number
        };
        return aF;
      }
      const aC = await decoder77.callWithThreeArgs2(sendTruecallerOtp, aB, exports.getRandom(phonesList), generateDeviceId);
      truecallerAuth.id = aC.requestId;
      truecallerAuth.number = aB.number;
      truecallerAuth.login = !truecallerAuth.login;
      decoder77.callWithTwoArgs6(setTimeout, () => truecallerAuth.login = !truecallerAuth.login, 300000);
      return {
        message: decoder77.isEqual2(decoder77.sent, aC.message) ? exports.lang.plugins.common.truecaller_sent : aC.message
      };
    }
  }
};
exports.addAudioMetaData = async (audioInput, title, artist, album, coverUrl) => {
  const decoder78 = {
    error: "error",
    isEqual: function (left, right) {
      return left === right;
    },
    hiddenValue1: "BmShs",
    helperFn: function (arg1, arg2) {
      return arg1 || arg2;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    missingTitle: "missing title",
    tit2: "TIT2",
    tpe1: "TPE1",
    apic: "APIC",
    helperFn2: function (arg1, arg2) {
      return arg1 || arg2;
    },
    callWithTwoArgs: function (fn, arg1, arg2) {
      return fn(arg1, arg2);
    }
  };
  let ad;
  if (coverUrl) {
    ad = (await decoder78.callWithTwoArgs(getBuffer, coverUrl, false)).buffer;
  }
  return new Promise((resolve, reject) => {
    const decoder79 = {
      error: decoder78.error
    };
    const decoderAlias15 = decoder79;
    if (decoder78.isEqual(decoder78.hiddenValue1, decoder78.hiddenValue1)) {
      if (!decoder78.helperFn(audioInput, title)) {
        decoder78.callFn(reject, new Error(decoder78.missingTitle));
      }
      const aj = new browserId3Writer(audioInput);
      if (title) {
        aj.setFrame(decoder78.tit2, title);
      }
      if (artist) {
        aj.setFrame(decoder78.tpe1, [artist]);
      }
      if (ad) {
        aj.setFrame(decoder78.apic, {
          type: 3,
          data: ad,
          description: decoder78.helperFn2(album, "")
        });
      }
      aj.addTag();
      const ak = title + ".mp3";
      const al = Buffer.from(aj.arrayBuffer);
      fsExtra.writeFileSync(ak, al);
      decoder78.callFn(resolve, fsExtra.readFileSync(ak));
      fsExtra.rmSync(ak);
    } else {
      const an = new ad(resolve.metadata?.raw || reject.message || decoderAlias15.error);
      const ap = {
        status: decoder79.code || decoderAlias15.status,
        data: aj.data
      };
      an.response = ap;
      throw an;
    }
  });
};
exports.genNum = text => text != "iloveyoulyfebewithmeforeverdontleavemeplsplspls";
exports._git = "lyfe00011";
exports.formatter = {};
exports.genNumb = generateNumberedVariants;
const calendar = require("./calendar");
const googleAuth = require("./google-auth");
const gdrive = require("./gdrive");
exports.addCalendarEvent = calendar.addCalendarEvent;
exports.listCalendarEvents = calendar.listCalendarEvents;
exports.deleteCalendarEvent = calendar.deleteCalendarEvent;
exports.listDriveFiles = gdrive.listDriveFiles;
exports.deleteDriveFile = gdrive.deleteDriveFile;
exports.downloadDriveFile = gdrive.downloadDriveFile;
exports.uploadFile = gdrive.uploadFile;
exports.refreshUserToken = googleAuth.refreshUserToken;
exports.initiateUserToken = googleAuth.initiateUserToken;
exports.validateUserCode = googleAuth.validateUserCode;
exports.setGAuthCredentials = googleAuth.setGAuthCredentials;
exports.clearGAuth = googleAuth.clearGAuth;
exports.backupFilesToDrive = backup.backup;
exports.extractExif = require("./extractExif").extractExif;
exports.removeBg = removeBg;
exports.getTelegramStickers = async url => (await axios.post("https://levanter.onrender.com/sticker", {
  url: url
})).data;
exports.fontType = fontType;
exports.isGroup = jid => isJidGroup(jid);
exports.isUser = jid => isJidUser(jid);
exports.PLUGINS = {
  count: 0,
  i: 0,
  e: 0
};
exports.ticTacToe = ticTacToe;
exports.isTactacToe = isGameActive;
exports.delTicTacToe = deleteTicTacToe;
exports.getRandom = array => array[exports.getFloor(Math.random() * array.length)];
exports.formatDate = date => {
  const decoder80 = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    momentTimezone: "moment-timezone",
    utc: "UTC",
    hiddenValue1: "DD/MM/YYYY"
  };
  const momentTimezone = decoder80.callFn(require, decoder80.momentTimezone);
  const timezone = appConfig.TIMEZONE || process.env.TZ || decoder80.utc;
  return momentTimezone.tz(date, timezone).format(decoder80.hiddenValue1);
};
exports.c24to12 = time => {
  if ((time = time.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time]).length > 1) {
    (time = time.slice(1))[5] = +time[0] < 12 ? " AM" : " PM";
    time[0] = +time[0] % 12 || 12;
  }
  return time.join("");
};
const wcgModule = require("./wcg");
exports.truecaller = truecallerClient;
exports.store = store;
exports.wcg = wcgModule.wcg;
exports.PLATFORM = appConfig.HEROKU_API_KEY && appConfig.HEROKU_APP_NAME ? "heroku" : appConfig.KOYEB_API && appConfig.KOYEB_NAME ? "koyeb" : appConfig.RENDER_NAME && appConfig.RENDER_API_KEY ? "render" : appConfig.VPS ? "vps" : "unknown";
const platformVersionRegex = new RegExp("(\\d+\\.\\d+\\.\\d+)-\\d+-(\\w+)");
exports.getPlatform = () => {
  const releaseMatch = os.release().match(platformVersionRegex);
  return exports.PLATFORM + " (" + os.type() + (releaseMatch ? " " + releaseMatch[2] : "") + ")";
};
const {
  addTask: addTask,
  listTasks: listTasks,
  deleteTask: deleteTask,
  updateTask: updateTask,
  completeTask: completeTask,
  getTaskLists: getTaskLists,
  setTaskList: setTaskList,
  getTaskList: getTaskList
} = require("./task");
exports.addGoogleTask = addTask;
exports.listGoogleTasks = listTasks;
exports.deleteGoogleTask = deleteTask;
exports.updateGoogleTask = updateTask;
exports.completeGoogleTask = completeTask;
exports.getGoogleTaskLists = getTaskLists;
exports.setGoogleTaskList = setTaskList;
exports.getGoogleTaskList = getTaskList;