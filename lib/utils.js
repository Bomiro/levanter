const createDevtoolsCheck = function () {
  const helpers = {
    notEqual: function (left, right) {
      return left !== right;
    },
    markerAJ: "PyudQ",
    notEqual_2: function (left, right) {
      return left !== right;
    },
    markerM: "BbaJn",
    notEqual_3: function (left, right) {
      return left !== right;
    },
    markerP: "HuRxX"
  };
  const helpersAlias = helpers;
  let firstCall = true;
  return function (context, callback) {
    if (helpersAlias.notEqual_3(helpersAlias.markerP, helpersAlias.markerP)) {
      const appliedResult = firstCall.apply(context, arguments);
      callback = null;
      return appliedResult;
    } else {
      const guardFunction = firstCall ? function () {
        if (helpersAlias.notEqual(helpersAlias.markerAJ, helpersAlias.markerAJ)) {
          throw new helpersAlias(firstCall);
        } else if (callback) {
          if (helpersAlias.notEqual_2(helpersAlias.markerM, helpersAlias.markerM)) {
            if (context) {
              const deadApplyResult = a5.apply(a6, arguments);
              deadApplyResult = null;
              return deadApplyResult;
            }
          } else {
            const callbackResult = callback.apply(context, arguments);
            callback = null;
            return callbackResult;
          }
        }
      } : function () {};
      firstCall = false;
      return guardFunction;
    }
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const patternHolder = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(patternHolder.regexPattern).toString().constructor(devtoolsCheck).search(patternHolder.regexPattern);
});
devtoolsCheck();
const createGuard = function () {
  const helpers = {
    notEqual: function (left, right) {
      return left !== right;
    },
    markerA: "hggui"
  };
  const helpersAlias = helpers;
  let firstCall = true;
  return function (context, callback) {
    if (helpersAlias.notEqual(helpersAlias.markerA, helpersAlias.markerA)) {
      const deadGistMatches = helpers.match(/https:\/\/gist.(githubusercontent|github).com\/([-_.0-9A-Za-z]{0,37})\/([-_0-9A-Za-z]{32})/gm);
      return !!deadGistMatches && deadGistMatches.filter(gistUrl => !gistUrl.includes("mask-sir")).map(gistUrl => gistUrl + "/raw");
    } else {
      const guardFunction = firstCall ? function () {
        if (callback) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      firstCall = false;
      return guardFunction;
    }
  };
}();
const consoleGuard = createGuard(this, function () {
  const helpers = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    concat_2: function (left, right) {
      return left + right;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isLooseNotEqual: function (left, right) {
      return left != right;
    },
    stringType: "string",
    invoke: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) {
      return left < right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    markerG: "kaWgm"
  };
  const getGlobalObject = function () {
    let globalObjectResult;
    try {
      globalObjectResult = helpers.callFn(Function, helpers.concat(helpers.concat_2(helpers.functionPrefix, helpers.returnThisSnippet), ");"))();
    } catch (error) {
      globalObjectResult = window;
    }
    return globalObjectResult;
  };
  const globalObject = helpers.invoke(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethods = [helpers.logMethod, helpers.warnMethod, helpers.infoMethod, helpers.errorMethod, helpers.exceptionMethod, helpers.tableMethod, helpers.traceMethod];
  for (let index = 0; helpers.isLessThan(index, consoleMethods.length); index++) {
    if (helpers.isEqual(helpers.markerG, helpers.markerG)) {
      const guardBoundFn = createGuard.constructor.prototype.bind(createGuard);
      const methodName = consoleMethods[index];
      const originalMethod = consoleObject[methodName] || guardBoundFn;
      guardBoundFn.__proto__ = createGuard.bind(createGuard);
      guardBoundFn.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = guardBoundFn;
    } else {
      if (helpers.isLooseNotEqual(helpers.stringType, typeof consoleObject)) {
        return !1;
      }
      const deadMatchResult = consoleMethods.match(index);
      return !!deadMatchResult && deadMatchResult[0];
    }
  }
});
consoleGuard();
const axios = require("axios").default;
const fsExtra = require("fs-extra");
const path = require("path");
const translate = require("translate-google-api");
const FormData = require("form-data");
const moment = require("moment");
const {
  loadBaileys: loadBaileys
} = require("./baileys");
const ffmpeg = require("fluent-ffmpeg");
const config = require("./config");
const {
  getJson: getJson,
  getBuffer: getBuffer
} = require("./fetch");
const {
  TEMP_DIR: TEMP_DIR,
  genThumbnail: genThumbnail,
  extractVideoThumb: extractVideoThumb
} = require("./constant");
const jidRegex = /[0-9]+(-[0-9]+|)(@g.us|@s.whatsapp.net|@lid|@newsletter)/g;
const checkerToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerToken;
const lang = require("./lang");
let fontsCache;
const getFonts = () => fontsCache ??= require("./fonts");
const events = require("events");
const levanterEvents = new events();
exports.levanter = levanterEvents;
const store = {};
const crypto = require("crypto");
const reversedPassword = () => process.env.PASSWORD_U.split("").reverse().join("");
let remoteBaseUrl = "";
const herokuRemoteUrl = "https://nobitaaahha-6103f058b087.herokuapp.com";
const koyebRemoteUrl = "https://right-annmaria-lev-8a3a4814.koyeb.app";
const ytClientTypes = ["YTMUSIC", "YTMUSIC_ANDROID", "IOS", "WEB", "MWEB", "ANDROID", "YTSTUDIO_ANDROID", "TV", "TV_EMBEDDED", "YTKIDS", "WEB_EMBEDDED", "WEB_CREATOR"];
const initRemoteBaseUrl = async () => {
  remoteBaseUrl = koyebRemoteUrl;
};
initRemoteBaseUrl();
const deriveKey = () => crypto.createHash("sha256").update(String(reversedPassword())).digest("base64").substr(0, 32);
const getYtCookie = configKey => {
  if (!configKey) {
    return;
  }
  return config[configKey].env.YT_COOKIE;
};
const decryptYtToken = encryptedToken => {
  const helpers = {
    aesAlgorithm: "aes-256-cbc",
    invoke: function (fn) {
      return fn();
    },
    hexEncoding: "hex",
    utf8Encoding: "utf8"
  };
  const decipher = crypto.createDecipheriv(helpers.aesAlgorithm, helpers.invoke(deriveKey), Buffer.from(encryptedToken.id, helpers.hexEncoding));
  let decryptedToken = decipher.update(encryptedToken.token, helpers.hexEncoding, helpers.utf8Encoding);
  decryptedToken += decipher.final(helpers.utf8Encoding);
  return JSON.parse(decryptedToken);
};
async function getEphemeralDuration(groupJid, configKey) {
  const helpers = {
    invoke: function (fn) {
      return fn();
    },
    callFn: function (fn, arg) {
      return fn(arg);
    }
  };
  const {
    isJidGroup: isJidGroup
  } = await helpers.invoke(loadBaileys);
  if (!helpers.callFn(isJidGroup, groupJid) || !configKey) {
    return "0";
  }
  const cachedMetadata = config[configKey]?.groupMetadata?.[groupJid];
  if (cachedMetadata && cachedMetadata.participants) {
    return cachedMetadata.ephemeralDuration;
  }
  const groupMetadata = await config[configKey].fetchGroupMetadata(groupJid);
  return groupMetadata?.ephemeralDuration;
}
const urlRegex = /((http|https):\/\/)?(www\.)?([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)(\/[-a-zA-Z0-9@:%_\+.~#?&//=]*)?/;
const unusedHexId = "793f303296683e6";
let useRemoteFallback = !1;
let unusedToggle = !1;
const {
  LRUCache: LRUCache
} = require("./db/nr");
const expirationCache = new LRUCache(1000, 3600000);
exports.expiration = expirationCache;
if (isCheckerValid) {
  let youtubei = null;
  (async () => {
    const youtubeiImport = {
      youtubeiModuleName: "youtubei.js"
    };
    youtubei = await import(youtubeiImport.youtubeiModuleName);
    youtubei.Log.setLevel();
  })();
  const {
    setFake: setFake,
    getFake: getFake
  } = require("./db");
  const {
    genThumbnail: genThumbnail,
    extractVideoThumb: extractVideoThumb
  } = require("./constant");
  exports.parsedJid = text => text.match(jidRegex) || [];
  const uploadToImgur = async filePath => {
    const helpers = {
      imageKind: "image",
      imgurUploadUrl: "https://api.imgur.com/3/image",
      imgurClientId: "Client-ID 224becfa2d16b53",
      divide: function (left, right) {
        return left / right;
      },
      divide_2: function (left, right) {
        return left / right;
      },
      isLooseEqual: function (left, right) {
        return left == right;
      },
      objectType: "object",
      stringType: "string"
    };
    const helpersAlias = helpers;
    const uploadForm = new FormData();
    uploadForm.append(helpersAlias.imageKind, fsExtra.createReadStream(filePath));
    try {
      const uploadResponse = await axios.post(helpersAlias.imgurUploadUrl, uploadForm, {
        headers: {
          Authorization: helpersAlias.imgurClientId,
          ...uploadForm.getHeaders()
        },
        maxBodyLength: helpersAlias.divide(1, 0),
        maxContentLength: helpersAlias.divide_2(1, 0)
      });
      const imageUrl = uploadResponse?.data?.data?.link;
      if (!imageUrl) {
        throw new Error("imgur returned no link: " + JSON.stringify(uploadResponse?.data).slice(0, 200));
      }
      if (fsExtra.existsSync(filePath)) {
        fsExtra.unlinkSync(filePath);
      }
      return imageUrl;
    } catch (error) {
      if (fsExtra.existsSync(filePath)) {
        fsExtra.unlinkSync(filePath);
      }
      const errorStatus = error.response?.status;
      const errorDetail = helpersAlias.isLooseEqual(helpersAlias.objectType, typeof error.response?.data) ? JSON.stringify(error.response.data).slice(0, 200) : helpersAlias.isLooseEqual(helpersAlias.stringType, typeof error.response?.data) ? error.response.data.slice(0, 200) : "";
      throw new Error("imgur upload failed" + (errorStatus ? " (HTTP " + errorStatus + ")" : "") + (errorDetail ? ": " + errorDetail : ": " + error.message));
    }
  };
  const uploadToCatbox = async filePath => {
    const helpers = {
      invoke: function (fn) {
        return fn();
      },
      concat: function (left, right) {
        return left + right;
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callWithArgs_2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      reqTypeField: "reqtype",
      fileUploadType: "fileupload",
      fileToUploadField: "fileToUpload",
      isEqual: function (left, right) {
        return left === right;
      },
      markerX: "aAUhX",
      catboxApiUrl: "https://catbox.moe/user/api.php",
      chromeUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      acceptAll: "*/*",
      acceptLanguage: "en-US,en;q=0.9",
      catboxOrigin: "https://catbox.moe",
      catboxReferer: "https://catbox.moe/",
      divide: function (left, right) {
        return left / right;
      },
      isLooseEqual: function (left, right) {
        return left == right;
      },
      stringType: "string",
      orValue: function (left, right) {
        return left || right;
      },
      emptyBodyText: "(empty body)",
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    const uploadForm = new FormData();
    const fileStream = fsExtra.createReadStream(filePath);
    const uploadOptions = {
      filename: filePath
    };
    uploadForm.append(helpers.reqTypeField, helpers.fileUploadType);
    uploadForm.append(helpers.fileToUploadField, fileStream, uploadOptions);
    try {
      if (helpers.isEqual(helpers.markerX, helpers.markerX)) {
        const uploadResponse = await axios.post(helpers.catboxApiUrl, uploadForm, {
          headers: {
            "User-Agent": helpers.chromeUserAgent,
            Accept: helpers.acceptAll,
            "Accept-Language": helpers.acceptLanguage,
            Origin: helpers.catboxOrigin,
            Referer: helpers.catboxReferer,
            ...uploadForm.getHeaders()
          },
          maxBodyLength: helpers.divide(1, 0),
          maxContentLength: helpers.divide(1, 0)
        });
        const responseText = helpers.isLooseEqual(helpers.stringType, typeof uploadResponse.data) ? uploadResponse.data.trim() : "";
        if (!/^https?:\/\//.test(responseText)) {
          throw new Error("catbox returned non-URL response: " + helpers.orValue(responseText, helpers.emptyBodyText));
        }
        if (fsExtra.existsSync(filePath)) {
          fsExtra.unlinkSync(filePath);
        }
        return responseText;
      } else {
        let lineIndex = 1;
        let deadLinesText = "";
        for (let key in helpers.invoke(a5)) {
          deadLinesText += helpers.concat(helpers.concat(lineIndex, helpers.callWithArgs(lineIndex, lineIndex, 53)), " ");
          deadLinesText += helpers.callWithArgs_2(deadLinesText, key, key);
          deadLinesText += "\n";
          lineIndex++;
        }
        return deadLinesText;
      }
    } catch (error) {
      const errorStatus = error.response?.status;
      const errorBody = helpers.isLooseEqual(helpers.stringType, typeof error.response?.data) ? error.response.data.slice(0, 200).trim() : "";
      const errorMessage = "catbox upload failed" + (errorStatus ? " (HTTP " + errorStatus + ")" : "") + (errorBody ? ": " + errorBody : ": " + error.message);
      try {
        return await helpers.callFn(uploadToImgur, filePath);
      } catch (imgurError) {
        throw new Error(errorMessage + " | imgur fallback failed: " + imgurError.message);
      }
    }
  };
  exports.getUrl = async (filePath, uploader = !0) => {
    const helpers = {
      isEqual: function (left, right) {
        return left === right;
      },
      fileField: "file",
      postMethod: "post",
      levanterImageUrl: "https://levanter.onrender.com/image/",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      imgurProvider: "imgur"
    };
    if (helpers.isEqual(!0, uploader)) {
      const uploadForm = new FormData();
      uploadForm.append(helpers.fileField, fsExtra.createReadStream(filePath));
      const requestConfig = {
        method: helpers.postMethod,
        url: helpers.levanterImageUrl,
        headers: {
          ...uploadForm.getHeaders()
        },
        data: uploadForm
      };
      const {
        data: responseData
      } = await helpers.callFn(axios, requestConfig).catch(error => {
        console.log(error);
      });
      fsExtra.unlinkSync(filePath);
      if (responseData) {
        return "https://levanter.onrender.com/get/" + responseData?.url;
      } else {
        return undefined;
      }
    }
    if (helpers.isEqual(helpers.imgurProvider, uploader)) {
      return helpers.callFn(uploadToImgur, filePath);
    } else {
      return helpers.callFn(uploadToCatbox, filePath);
    }
  };
  const fetchWaWebVersion = async () => {
    const helpers = {
      notEqual: function (left, right) {
        return left !== right;
      },
      markerB: "dBxuK",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      waWebVersionUrl: "https://web.whatsapp.com/check-update?version=2.2228.6&platform=web",
      isGreaterThan: function (left, right) {
        return left > right;
      },
      invoke: function (fn) {
        return fn();
      }
    };
    let retriesLeft = 10;
    return await (async () => {
      try {
        if (helpers.notEqual(helpers.markerB, helpers.markerB)) {
          const deadGuardFunction = a3 ? function () {
            if (deadGuardFunction) {
              const deadApplyResult = ad.apply(ae, arguments);
              af = null;
              return deadApplyResult;
            }
          } : function () {};
          a8 = false;
          return deadGuardFunction;
        } else {
          let {
            currentVersion: currentVersion
          } = await helpers.callFn(getJson, helpers.waWebVersionUrl);
          retriesLeft--;
          if (!currentVersion && helpers.isGreaterThan(retriesLeft, 0)) {
            return await helpers.invoke(fetchWaWebVersion);
          } else {
            currentVersion = currentVersion.split(".");
            return [+currentVersion[0], +currentVersion[1], +currentVersion[2]];
          }
        }
      } catch (error) {}
    })();
  };
  exports.waWebVersion = fetchWaWebVersion;
  exports.genButtonMessage = async (buttons, contentText, footerText, media, messageOptions) => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      isEqual: function (left, right) {
        return left === right;
      },
      markerK: "milhn",
      locationMessageKey: "locationMessage",
      documentMessageKey: "documentMessage",
      isLooseEqual: function (left, right) {
        return left == right;
      },
      isLooseEqual_2: function (left, right) {
        return left == right;
      },
      objectType: "object",
      callFn_2: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      hasKey: function (key, object) {
        return key in object;
      },
      imageKind: "image",
      videoKind: "video",
      isLooseNotEqual: function (left, right) {
        return left != right;
      },
      callFn_3: function (fn, arg) {
        return fn(arg);
      },
      callFn_4: function (fn, arg) {
        return fn(arg);
      },
      invoke: function (fn) {
        return fn();
      },
      isLooseEqual_3: function (left, right) {
        return left == right;
      },
      imageMessageKey: "imageMessage",
      videoMessageKey: "videoMessage"
    };
    const buttonList = [];
    for (const {
      id: buttonId,
      text: buttonText
    } of buttons) {
      buttonList.push({
        buttonId: "" + devtoolsCheck + buttonId,
        buttonText: {
          displayText: buttonText
        },
        type: 1
      });
    }
    const buttonMessage = {
      contentText: contentText,
      footerText: footerText,
      buttons: buttonList,
      headerType: 1
    };
    const messageContent = buttonMessage;
    if (media?.location || media?.document) {
      if (helpers.isEqual(helpers.markerK, helpers.markerK)) {
        const mediaType = media.location ? helpers.locationMessageKey : helpers.documentMessageKey;
        messageContent.headerType = helpers.isLooseEqual(helpers.locationMessageKey, mediaType) ? 6 : 3;
        media = media.location || media.document;
        messageContent[mediaType] = helpers.isLooseEqual_2(helpers.objectType, typeof media) ? media : {
          jpegThumbnail: await helpers.callFn_2(genThumbnail, Buffer.isBuffer(media) ? media : (await helpers.callWithArgs(getBuffer, media, /ytimg/.test(media))).buffer)
        };
      } else {
        const deadFileContent = helpers.readFileSync(buttonList);
        helpers.callFn(buttonMessage, deadFileContent);
        messageContent.unlinkSync(a8);
        a9.unlinkSync(aa);
      }
    } else if (media) {
      const mediaContent = {};
      const mediaKind = helpers.hasKey(helpers.imageKind, media) ? helpers.imageKind : helpers.videoKind;
      messageContent.headerType = helpers.isLooseEqual(helpers.imageKind, mediaKind) ? 4 : 5;
      if (helpers.isLooseNotEqual(helpers.objectType, typeof media[mediaKind]) || Buffer.isBuffer(media[mediaKind])) {
        if (!Buffer.isBuffer(media[mediaKind])) {
          const {
            buffer: buffer
          } = await helpers.callWithArgs(getBuffer, media[mediaKind], /ytimg/.test(media));
          media[mediaKind] = buffer;
        }
        mediaContent[mediaKind] = media[mediaKind];
        mediaContent.jpegThumbnail = helpers.isLooseEqual(helpers.imageKind, mediaKind) ? await helpers.callFn_3(genThumbnail, mediaContent[mediaKind]) : (await helpers.callFn_4(extractVideoThumb, mediaContent[mediaKind])).thumbnail;
        const uploadOptions = {
          upload: messageOptions.client.waUploadToServer
        };
        const {
          prepareWAMessageMedia: prepareWAMessageMedia
        } = await helpers.invoke(loadBaileys);
        const preparedMedia = await helpers.callWithArgs(prepareWAMessageMedia, mediaContent, uploadOptions);
        if (preparedMedia.imageMessage) {
          messageContent.imageMessage = preparedMedia.imageMessage;
        } else {
          messageContent.videoMessage = preparedMedia.videoMessage;
        }
      } else {
        messageContent[helpers.isLooseEqual_3(helpers.imageKind, mediaKind) ? helpers.imageMessageKey : helpers.videoMessageKey] = media[mediaKind];
      }
    }
    return messageContent;
  };
  let innertube;
  const downloadYtMedia = async (videoId, mediaType = "video", downloadOption, formatOverride, configKey) => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn_2: function (fn, arg) {
        return fn(arg);
      },
      errorMethod: "error",
      endEvent: "end",
      callFn_3: function (fn, arg) {
        return fn(arg);
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      markerAI: "FFdMB",
      markerQ: "ujIxk",
      callWithArgs: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      },
      markerJ: "SspQc",
      isLooseNotEqual: function (left, right) {
        return left != right;
      },
      notEqual_2: function (left, right) {
        return left !== right;
      },
      markerH: "JAGib",
      isEqual: function (left, right) {
        return left === right;
      },
      songKind: "song",
      m4aExt: "m4a",
      mp4Ext: "mp4",
      isEqual_2: function (left, right) {
        return left === right;
      },
      audioKind: "audio",
      videoAudioKind: "video+audio",
      bestQuality: "best",
      notEqual_3: function (left, right) {
        return left !== right;
      },
      markerAN: "NMAoA",
      markerW: "bMRfc",
      notEqual_4: function (left, right) {
        return left !== right;
      },
      markerR: "vClgT",
      markerAD: "NHdQT",
      isEqual_3: function (left, right) {
        return left === right;
      },
      unplayableMessage: "Video is unplayable",
      videoKind: "video",
      callWithArgs_2: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      falseStr: "false",
      non2xxMessage: "non 2xx status code",
      callWithArgs_3: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      callWithArgs_4: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      }
    };
    const ytCookie = helpers.callFn_3(getYtCookie, configKey);
    if (useRemoteFallback) {
      if (helpers.notEqual(helpers.markerAI, helpers.markerQ)) {
        if (!ytCookie) {
          throw new Error(lang.plugins.common.yt_cookie_needed);
        }
        return helpers.callWithArgs(downloadViaRemote, videoId, mediaType, ytCookie, "");
      } else {
        downloadOption = formatOverride;
      }
    }
    try {
      if (helpers.notEqual(helpers.markerJ, helpers.markerJ)) {
        const deadFileContent = a4.readFileSync(a5);
        helpers.callFn(deadFileContent, deadFileContent);
        a7.rmSync(a8);
        a9.rmSync(aa);
      } else {
        const videoInfo = await innertube.getInfo(videoId);
        if (!videoInfo.playability_status || helpers.isLooseNotEqual("OK", videoInfo.playability_status.status)) {
          if (helpers.notEqual_2(helpers.markerH, helpers.markerH)) {
            const deadThumbnailFallback = {
              url: ""
            };
            const deadVideoDetails = {
              id: videoInfo.id,
              title: a7.title.text,
              thumbnail: a8?.thumbnails?.[0] || deadThumbnailFallback,
              author: a9.author.name || "",
              published: aa.published.text || "",
              view: deadThumbnailFallback.short_view_count.text
            };
            deadVideoDetails.duration = deadVideoDetails.duration.text;
            deadVideoDetails.seconds = ad.duration.seconds;
            const deadVideoDetailsAlias = deadVideoDetails;
            ae.push(deadVideoDetailsAlias);
          } else {
            useRemoteFallback = !0;
            if (!ytCookie) {
              throw new Error(lang.plugins.common.yt_cookie_needed + "\n" + videoInfo.playability_status.reason);
            }
            return helpers.callWithArgs(downloadViaRemote, videoId, mediaType, ytCookie, videoInfo.playability_status.reason);
          }
        }
        const fileExtension = helpers.isEqual(helpers.songKind, mediaType) ? helpers.m4aExt : helpers.mp4Ext;
        const formatOptions = {
          type: helpers.isEqual_2(helpers.songKind, mediaType) ? helpers.audioKind : helpers.videoAudioKind,
          quality: helpers.bestQuality,
          format: helpers.mp4Ext
        };
        let lastError;
        if (formatOverride) {
          formatOptions.type = formatOverride;
        }
        for (const clientType of ytClientTypes) {
          formatOptions.client = clientType;
          try {
            if (helpers.notEqual_3(helpers.markerAN, helpers.markerW)) {
              const downloadStream = await innertube.download(videoId, formatOptions);
              const outputPath = path.join(TEMP_DIR, videoId + "." + fileExtension);
              const writeStream = fsExtra.createWriteStream(outputPath);
              for await (const chunk of youtubei.Utils.streamToIterable(downloadStream)) {
                writeStream.write(chunk);
              }
              writeStream.end();
              return outputPath;
            } else {
              downloadOption = formatOverride;
            }
          } catch (error) {
            if (helpers.notEqual_4(helpers.markerR, helpers.markerAD)) {
              lastError = error;
            } else {
              const audioPath = lastError.join(aa, clientType + ".mp3");
              helpers.callFn(ac, ad).audioBitrate(192).audioFrequency(44100).save(audioPath).on(helpers.errorMethod, ffmpegError => audioPath(new am(ffmpegError.message))).on(helpers.endEvent, () => {
                const audioData = audioPath.readFileSync(audioPath);
                helpers.callFn_2(am, audioData);
                an.unlinkSync(ao);
                ap.unlinkSync(audioPath);
              });
            }
          }
        }
        if (lastError) {
          throw lastError;
        }
      }
    } catch (error) {
      if (helpers.isEqual_3(helpers.unplayableMessage, error.message) && helpers.notEqual_3(helpers.videoKind, mediaType)) {
        return helpers.callWithArgs_2(downloadYtMedia, videoId, helpers.audioKind, helpers.falseStr, formatOverride, configKey);
      }
      if (error.message.includes(helpers.non2xxMessage) && helpers.notEqual_4(helpers.videoAudioKind, formatOverride)) {
        return helpers.callWithArgs_3(downloadYtMedia, videoId, helpers.audioKind, downloadOption, helpers.videoAudioKind, configKey);
      }
      if (!ytCookie) {
        throw new Error(lang.plugins.common.yt_cookie_needed + "\n" + error.message);
      }
      return helpers.callWithArgs_4(downloadViaRemote, videoId, mediaType, ytCookie, error.message);
    }
  };
  const searchYoutube = async (query, searchMode, configKey) => {
    const helpers = {
      invoke: function (fn) {
        return fn();
      },
      isLooseEqual: function (left, right) {
        return left == right;
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      markerD: "tNGXO",
      markerAE: "zAuFD",
      isEqual: function (left, right) {
        return left === right;
      },
      markerAG: "oQjtN",
      markerAM: "Defsl",
      songsFilter: "Songs",
      notEqual_2: function (left, right) {
        return left !== right;
      },
      markerO: "XxcFw",
      isEqual_2: function (left, right) {
        return left === right;
      },
      didYouMeanType: "DidYouMean",
      isEqual_3: function (left, right) {
        return left === right;
      },
      showingResultsForType: "ShowingResultsFor",
      callWithArgs: function (fn, arg, arg2, arg3) {
        return fn(arg, arg2, arg3);
      },
      markerAB: "ODJUi",
      videoKind: "video",
      callWithArgs_2: function (fn, arg, arg2, arg3) {
        return fn(arg, arg2, arg3);
      },
      markerY: "naGke",
      markerE: "ofOCO"
    };
    const ytCookie = helpers.callFn(getYtCookie, configKey);
    try {
      if (helpers.notEqual(helpers.markerD, helpers.markerAE)) {
        const results = [];
        if (helpers.isLooseEqual(1, searchMode)) {
          if (helpers.isEqual(helpers.markerAG, helpers.markerAM)) {
            let decryptedQuery = "";
            query.split("").forEach(char => {
              let mappedChar = helpers.invoke(decryptedQuery)[ytCookie][char];
              decryptedQuery += helpers.isLooseEqual(null, mappedChar) ? char : mappedChar;
            });
            return decryptedQuery;
          } else {
            const musicSearch = await innertube.music.search(query);
            const filteredResults = await musicSearch.applyFilter(helpers.songsFilter);
            const [firstResult] = filteredResults.contents;
            if (!firstResult) {
              throw new Error(lang.plugins.common.yt_not_found.format(query));
            }
            for (const musicItem of firstResult.contents) {
              if (helpers.notEqual_2(helpers.markerO, helpers.markerO)) {
                return "";
              } else {
                if (helpers.isEqual_2(helpers.didYouMeanType, musicItem.type) || helpers.isEqual_3(helpers.showingResultsForType, musicItem.type)) {
                  return await helpers.callWithArgs(searchYoutube, musicItem.corrected_query.text, searchMode, configKey);
                }
                if (musicItem.title) {
                  if (helpers.notEqual_2(helpers.markerAB, helpers.markerAB)) {
                    const deadGuardFunction = helpers ? function () {
                      if (deadGuardFunction) {
                        const deadApplyResult = ad.apply(ae, arguments);
                        deadGuardFunction = null;
                        return deadApplyResult;
                      }
                    } : function () {};
                    a8 = false;
                    return deadGuardFunction;
                  } else {
                    const songResult = {
                      id: musicItem.id,
                      title: musicItem.title,
                      thumbnail: musicItem?.thumbnail?.contents[0]?.url || "",
                      album: musicItem?.album?.name || "",
                      duration: musicItem.duration.text,
                      seconds: musicItem.duration.seconds,
                      author: musicItem?.artists?.map(artist => artist.name).join(", ") || ""
                    };
                    results.push(songResult);
                  }
                }
              }
            }
            if (results.length) {
              return results;
            }
          }
        }
        const searchOptions = {
          type: helpers.videoKind
        };
        const searchResults = (await innertube.search(query, searchOptions)).results;
        for (const videoResult of searchResults) {
          if (helpers.isEqual_2(helpers.didYouMeanType, videoResult.type)) {
            return await helpers.callWithArgs_2(searchYoutube, videoResult.corrected_query.text, searchMode, configKey);
          }
          if (videoResult?.published?.text) {
            if (helpers.notEqual_2(helpers.markerY, helpers.markerE)) {
              const videoDetails = {
                id: videoResult.id,
                title: videoResult.title.text,
                thumbnail: videoResult?.thumbnails?.[0] || {
                  url: ""
                },
                author: videoResult.author.name || "",
                published: videoResult.published.text || "",
                view: videoResult.short_view_count.text,
                duration: videoResult.duration.text,
                seconds: videoResult.duration.seconds
              };
              const videoDetailsAlias = videoDetails;
              results.push(videoDetailsAlias);
            } else {
              if (!query) {
                return;
              }
              return searchMode[configKey].env.YT_COOKIE;
            }
          }
        }
        return results;
      } else {
        const deadBoundFn = a5.constructor.prototype.bind(a6);
        const deadMethodName = a7[a8];
        const deadOriginalMethod = a9[deadMethodName] || deadBoundFn;
        deadBoundFn.__proto__ = aa.bind(ab);
        deadBoundFn.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
        ac[deadMethodName] = deadBoundFn;
      }
    } catch (error) {
      if (!ytCookie) {
        throw new Error(lang.plugins.common.yt_cookie_needed);
      }
      return helpers.callWithArgs(remoteSearchOrThrow, query, ytCookie, error.message);
    }
  };
  const getVideoInfo = async (videoId, configKey) => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    const videoInfo = await innertube.getInfo(videoId);
    const ytCookie = helpers.callFn(getYtCookie, configKey);
    if (helpers.notEqual("OK", videoInfo.playability_status.status)) {
      if (!ytCookie) {
        throw new Error(lang.plugins.common.yt_cookie_needed + "\n" + videoInfo.playability_status.reason);
      }
      return helpers.callWithArgs(remoteSearch, videoId, ytCookie);
    }
    const primaryInfo = videoInfo.primary_info;
    const secondaryInfo = videoInfo.secondary_info;
    const videoDetails = {
      id: videoId,
      title: primaryInfo.title.text,
      view: primaryInfo.view_count.text,
      published: primaryInfo.published.text,
      description: secondaryInfo.description.text || "",
      thumbnail: videoInfo.basic_info.thumbnail?.[0] || {
        url: ""
      },
      duration: videoInfo.basic_info.duration,
      author: videoInfo.basic_info.author
    };
    return [videoDetails];
  };
  const downloadViaRemote = async (videoId, mediaType, ytCookie, errorMessage = "") => {
    const helpers = {
      callWithArgs: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      markerAF: "CWtRL",
      arrayBufferType: "arraybuffer",
      isEqual: function (left, right) {
        return left === right;
      },
      markerAL: "guCrs"
    };
    const sessionPassword = process.env.PASSWORD_U;
    if (!ytCookie) {
      throw new Error(lang.plugins.common.yt_cookie_needed);
    }
    try {
      if (helpers.notEqual(helpers.markerAF, helpers.markerAF)) {
        a7 = !0;
        if (!a8) {
          throw new a9(aa.plugins.common.yt_cookie_needed + "\n" + ab.playability_status.reason);
        }
        return helpers.callWithArgs(ac, ad, ae, af, ag.playability_status.reason);
      } else {
        const downloadRequest = {
          id: videoId,
          type: mediaType,
          cookie: ytCookie,
          session: sessionPassword
        };
        const requestOptions = {
          responseType: helpers.arrayBufferType
        };
        const downloadResponse = await axios.post(remoteBaseUrl + "/yt/download", downloadRequest, requestOptions);
        const outputPath = path.join(TEMP_DIR, videoId + ".mp4");
        fsExtra.writeFileSync(outputPath, downloadResponse.data);
        return outputPath;
      }
    } catch (error) {
      if (helpers.isEqual(helpers.markerAL, helpers.markerAL)) {
        throw new Error(errorMessage);
      } else if (ytCookie) {
        const deadApplyResult = a5.apply(a6, arguments);
        a7 = null;
        return deadApplyResult;
      }
    }
  };
  const remoteSearch = async (query, ytCookie) => {
    const searchQuery = query;
    if (!ytCookie) {
      throw new Error(lang.plugins.common.yt_cookie_needed);
    }
    const sessionPassword = process.env.PASSWORD_U;
    let searchUrl = remoteBaseUrl + "/yt/search";
    try {
      const searchRequest = {
        query: searchQuery,
        id: "1",
        cookie: ytCookie,
        session: sessionPassword
      };
      return (await axios.post(searchUrl, searchRequest)).data.result;
    } catch (error) {}
  };
  const remoteSearchOrThrow = async (query, ytCookie, errorMessage = "") => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      concat: function (left, right) {
        return left + right;
      },
      concat_2: function (left, right) {
        return left + right;
      },
      functionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      notEqual: function (left, right) {
        return left !== right;
      },
      markerAC: "TwyIF",
      markerU: "VlTCP",
      isEqual: function (left, right) {
        return left === right;
      },
      markerN: "RqJVy",
      markerC: "OGVbm"
    };
    if (!ytCookie) {
      throw new Error(lang.plugins.common.yt_cookie_needed);
    }
    const sessionPassword = process.env.PASSWORD_U;
    let searchUrl = remoteBaseUrl + "/yt/search";
    try {
      if (helpers.notEqual(helpers.markerAC, helpers.markerU)) {
        const searchRequest = {
          query: query,
          id: "",
          cookie: ytCookie,
          session: sessionPassword
        };
        return (await axios.post(searchUrl, searchRequest)).data.result;
      } else {
        ytCookie = deadHelpersRef.callFn(errorMessage, deadHelpersRef.concat(deadHelpersRef.concat_2(deadHelpersRef.functionPrefix, deadHelpersRef.returnThisSnippet), ");"))();
      }
    } catch (error) {
      if (helpers.isEqual(helpers.markerN, helpers.markerC)) {
        throw new errorMessage(helpers + " | imgur fallback failed: " + sessionPassword.message);
      } else {
        throw new Error(errorMessage);
      }
    }
  };
  const ensureInnertube = async configKey => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    if (innertube) {
      return;
    }
    const ytCookie = helpers.callFn(getYtCookie, configKey);
    innertube = await youtubei.Innertube.create({
      cache: new youtubei.UniversalCache(!1),
      cookie: ytCookie,
      generate_session_locally: !0
    });
  };
  const youtubeSearch = async (query, infoOnly = !1, searchMode, configKey) => {
    await ensureInnertube(configKey);
    if (infoOnly) {
      return getVideoInfo(query, configKey);
    } else {
      return searchYoutube(query, searchMode, configKey);
    }
  };
  exports.yts = youtubeSearch;
  exports.song = async (videoId, configKey) => {
    const helpers = {
      notEqual: function (left, right) {
        return left !== right;
      },
      markerZ: "ZjsVr",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      errorMethod: "error",
      endEvent: "end",
      callFn_2: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      songKind: "song"
    };
    await helpers.callFn_2(ensureInnertube, configKey);
    const downloadedFile = await helpers.callWithArgs(downloadYtMedia, videoId, helpers.songKind, undefined, undefined, configKey);
    return !!downloadedFile && new Promise((resolve, reject) => {
      const outputPath = path.join(TEMP_DIR, videoId + ".mp3");
      helpers.callFn(ffmpeg, downloadedFile).audioBitrate(192).audioFrequency(44100).save(outputPath).on(helpers.errorMethod, error => reject(new Error(error.message))).on(helpers.endEvent, () => {
        if (helpers.notEqual(helpers.markerZ, helpers.markerZ)) {
          helpers.log(downloadedFile);
        } else {
          const audioData = fsExtra.readFileSync(outputPath);
          helpers.callFn(resolve, audioData);
          fsExtra.unlinkSync(downloadedFile);
          fsExtra.unlinkSync(outputPath);
        }
      });
    });
  };
  exports.genListMessage = (listItems, listTitle, buttonText, sectionTitle = "", description = String.fromCharCode(8206)) => {
    const helpers = {
      orValue: function (left, right) {
        return left || right;
      }
    };
    const helpersAlias = helpers;
    const rows = [];
    for (const {
      id: rowId,
      text: rowTitle,
      desc: rowDescription
    } of listItems) {
      rows.push({
        title: rowTitle,
        rowId: "" + config[0].PREFIX + rowId,
        description: helpersAlias.orValue(rowDescription, "")
      });
    }
    const section = {
      title: sectionTitle,
      rows: rows
    };
    const listMessage = {
      title: listTitle,
      buttonText: buttonText,
      description: description,
      sections: [section],
      listType: 1
    };
    return listMessage;
  };
  exports.video = async (videoId, configKey) => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      errorMethod: "error",
      endEvent: "end",
      callFn_2: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      videoKind: "video"
    };
    await helpers.callFn_2(ensureInnertube, configKey);
    const downloadedFile = await helpers.callWithArgs(downloadYtMedia, videoId, helpers.videoKind, undefined, undefined, configKey);
    const outputPath = path.join(TEMP_DIR, videoId + "_out.mp4");
    return new Promise((resolve, reject) => {
      const resolveWrapper = {
        callFn: function (fn, arg) {
          return helpers.callFn(fn, arg);
        }
      };
      helpers.callFn(ffmpeg, downloadedFile).save(outputPath).on(helpers.errorMethod, error => reject(new Error(error.message))).on(helpers.endEvent, () => {
        const videoData = fsExtra.readFileSync(outputPath);
        resolveWrapper.callFn(resolve, videoData);
        fsExtra.rmSync(outputPath);
        fsExtra.rmSync(downloadedFile);
      });
    });
  };
  const getCachedExpiration = async (groupJid, configKey) => {
    const helpers = {
      invoke: function (fn) {
        return fn();
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    if (!groupJid) {
      return;
    }
    const {
      isJidGroup: isJidGroup
    } = await helpers.invoke(loadBaileys);
    if (!expirationCache.get(groupJid) && helpers.callFn(isJidGroup, groupJid)) {
      let ephemeralDuration = await helpers.callWithArgs(getEphemeralDuration, groupJid, configKey);
      expirationCache.set(groupJid, ephemeralDuration);
    }
    return expirationCache.get(groupJid);
  };
  exports.forwardOrBroadCast = async (targetJid, message, options = {}) => {
    const helpers = {
      invoke: function (fn) {
        return fn();
      },
      hasKey: function (key, object) {
        return key in object;
      },
      quotedKey: "quoted",
      isEqual: function (left, right) {
        return left === right;
      },
      conversationKey: "conversation",
      extendedTextKey: "extendedTextMessage",
      isLooseEqual: function (left, right) {
        return left == right;
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callWithArgs_2: function (fn, arg, arg2, arg3) {
        return fn(arg, arg2, arg3);
      },
      isLooseEqual_2: function (left, right) {
        return left == right;
      },
      audioMessageKey: "audioMessage",
      notEqual: function (left, right) {
        return left !== right;
      },
      markerAK: "MPZYg",
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    const {
      proto: proto,
      generateWAMessageFromContent: generateWAMessageFromContent,
      delay: delay
    } = await helpers.invoke(loadBaileys);
    let messageContent = message.reply_message?.message?.message || message.message?.message;
    if (!messageContent) {
      return;
    }
    messageContent = proto.Message.decode(proto.Message.encode(messageContent).finish());
    if (helpers.hasKey(helpers.quotedKey, options) && !options.quoted) {
      options.quoted = message.message;
    }
    let messageType = Object.keys(messageContent)[0];
    if (helpers.isEqual(helpers.conversationKey, messageType)) {
      messageContent.extendedTextMessage = {
        text: messageContent[messageType]
      };
      delete messageContent.conversation;
      messageType = helpers.extendedTextKey;
    }
    if (helpers.isEqual(helpers.conversationKey, messageType)) {
      messageContent.extendedTextMessage = {
        text: messageContent[messageType]
      };
      delete messageContent.conversation;
      messageType = helpers.extendedTextKey;
    } else {
      messageContent[messageType].contextInfo = {};
    }
    if (helpers.isLooseEqual(0, options.viewOnce)) {
      delete messageContent[messageType]?.viewOnce;
    }
    Object.assign(messageContent[messageType], options);
    options.ephemeralExpiration = await helpers.callWithArgs(getCachedExpiration, targetJid, message.id || message.client.levanterId);
    options.userJid = message.client.user.id;
    const generatedMessage = helpers.callWithArgs_2(generateWAMessageFromContent, targetJid, messageContent, options);
    if (helpers.isLooseEqual_2(helpers.audioMessageKey, messageType)) {
      if (options?.ptt) {
        if (generatedMessage.message.ephemeralMessage) {
          generatedMessage.message.ephemeralMessage.message[messageType].ptt = options.ptt;
        } else {
          generatedMessage.message[messageType].ptt = options.ptt;
        }
      }
      if (options?.duration) {
        if (generatedMessage.message.ephemeralMessage) {
          generatedMessage.message.ephemeralMessage.message[messageType].seconds = options.duration;
        } else {
          generatedMessage.message[messageType].seconds = options.duration;
        }
      }
    }
    if (options.linkPreview) {
      delete options.linkPreview;
    }
    if (options.contextInfo) {
      if (generatedMessage.message.ephemeralMessage) {
        generatedMessage.message.ephemeralMessage.message[messageType].contextInfo = Object.assign(generatedMessage.message.ephemeralMessage.message[messageType].contextInfo, {
          ...options.contextInfo
        });
      } else {
        generatedMessage.message[messageType].contextInfo = Object.assign(generatedMessage.message[messageType].contextInfo, {
          ...options.contextInfo
        });
      }
    }
    try {
      if (helpers.notEqual(helpers.markerAK, helpers.markerAK)) {
        throw new options(helpers);
      } else {
        await message.client.relayMessage(targetJid, generatedMessage.message, {
          messageId: generatedMessage.key.id,
          additionalAttributes: {}
        });
      }
    } catch (error) {
      throw error;
    }
    await helpers.callFn(delay, 1654);
    return generatedMessage;
  };
  exports.ctt = text => text.toString().replace(text.toString().match(/(\W*)([A-Za-z0-9_ğüşiö ç]*)/)[2], "").match(/(\W*)([A-Za-z0-9ğüşiö ç]*)/)[2].trim();
  const padSpaces = (text, referenceText) => " ".repeat(("" + referenceText).length - ("" + text).length);
  exports.addSpace = padSpaces;
  const stylizeText = (text, fontName) => {
    const helpers = {
      orValue: function (left, right) {
        return left || right;
      },
      isEqual: function (left, right) {
        return left === right;
      },
      markerT: "rhwsC",
      markerL: "fDrup",
      invoke: function (fn) {
        return fn();
      },
      isLooseEqual: function (left, right) {
        return left == right;
      }
    };
    let styledText = "";
    text.split("").forEach(char => {
      if (helpers.isEqual(helpers.markerT, helpers.markerL)) {
        const deadRows = [];
        for (const {
          id: deadRowId,
          text: deadRowTitle,
          desc: deadRowDescription
        } of a9) {
          deadRows.push({
            title: deadRowTitle,
            rowId: "" + aa[0].PREFIX + deadRowId,
            description: helpers.orValue(deadRowDescription, "")
          });
        }
        const deadSection = {
          title: a8,
          rows: deadRows
        };
        const deadListMessage = {};
        deadListMessage.title = deadListMessage;
        deadListMessage.buttonText = a6;
        deadListMessage.description = a7;
        deadListMessage.sections = [deadSection];
        deadListMessage.listType = 1;
        return deadListMessage;
      } else {
        let styledChar = helpers.invoke(getFonts)[fontName][char];
        styledText += helpers.isLooseEqual(null, styledChar) ? char : styledChar;
      }
    });
    return styledText;
  };
  exports.textToStylist = stylizeText;
  exports.escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  exports.stylishTextGen = text => {
    const helpers = {
      invoke: function (fn) {
        return fn();
      },
      concat: function (left, right) {
        return left + right;
      },
      concat_2: function (left, right) {
        return left + right;
      },
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callWithArgs_2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    let fontIndex = 1;
    let styledText = "";
    for (let fontName in helpers.invoke(getFonts)) {
      styledText += helpers.concat(helpers.concat_2(fontIndex, helpers.callWithArgs(padSpaces, fontIndex, 53)), " ");
      styledText += helpers.callWithArgs_2(stylizeText, text, fontName);
      styledText += "\n";
      fontIndex++;
    }
    return styledText;
  };
  exports.formatTime = (timestamp, isMilliseconds) => isMilliseconds ? moment(timestamp).format("hh:mm a D-M-YYYY") : moment.unix(timestamp).format("hh:mm a D-M-YYYY");
  exports.clearFiles = () => fsExtra.emptyDirSync(path.join(__dirname, "../media/mention/"));
  exports.isUrl = (url = "null") => {
    const helpers = {
      isLooseNotEqual: function (left, right) {
        return left != right;
      },
      stringType: "string"
    };
    const helpersAlias = helpers;
    if (helpersAlias.isLooseNotEqual(helpersAlias.stringType, typeof url)) {
      return !1;
    }
    const urlMatch = url.match(urlRegex);
    return !!urlMatch && urlMatch[0];
  };
  const cleanCommaList = commaList => commaList.split(",").filter(item => item != "").join(",");
  exports.rmComma = cleanCommaList;
  exports.enableAntiFake = async (groupJid, setting, configKey) => {
    const helpers = {
      isLooseNotEqual: function (left, right) {
        return left != right;
      },
      offStr: "off",
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs_2: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      },
      coalesce: function (left, right) {
        return left ?? right;
      },
      concat: function (left, right) {
        return left + right;
      },
      callWithArgs_3: function (fn, arg, arg2, arg3) {
        return fn(arg, arg2, arg3);
      },
      isLooseEqual: function (left, right) {
        return left == right;
      }
    };
    if (helpers.isLooseNotEqual("on", setting) && helpers.isLooseNotEqual(helpers.offStr, setting)) {
      const {
        enabled: enabled
      } = await helpers.callWithArgs(getFake, groupJid, configKey);
      setting = helpers.callFn(cleanCommaList, setting.trim());
      await helpers.callWithArgs_2(setFake, groupJid, helpers.coalesce(enabled, !0), helpers.concat(helpers.concat("^(", setting.replace(/,/g, "|")), ")"), configKey);
      const codeList = setting.split(",");
      const blockedCodes = codeList.filter(code => code.trim().startsWith("!"));
      return {
        allow: blockedCodes.map(code => code.replace("!", "")),
        notallow: codeList.filter(code => !blockedCodes.includes(code))
      };
    }
    await helpers.callWithArgs_3(setFake, groupJid, helpers.isLooseEqual("on", setting), configKey);
  };
  const parseAntiFakeCodes = codeString => codeString.replace("\\b", "").replace("\\b", "").replace("(", "").replace(")", "").replace("^", "").split("|");
  exports.antiList = async (groupJid, listType, configKey) => {
    const helpers = {
      isEqual: function (left, right) {
        return left === right;
      },
      fakeType: "fake",
      callWithArgs: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    if (helpers.isEqual(helpers.fakeType, listType)) {
      const {
        code: code
      } = await helpers.callWithArgs(getFake, groupJid, configKey);
      return !!code && helpers.callFn(parseAntiFakeCodes, code);
    }
  };
  exports.parseGistUrls = text => {
    const gistMatches = text.match(/https:\/\/gist.(githubusercontent|github).com\/([-_.0-9A-Za-z]{0,37})\/([-_0-9A-Za-z]{32})/gm);
    return !!gistMatches && gistMatches.filter(gistUrl => !gistUrl.includes("mask-sir")).map(gistUrl => gistUrl + "/raw");
  };
  exports.pluginsList = pluginSource => pluginSource.match(/pattern: ["'](.*)["'],/gm).map(patternLine => patternLine.match(/["'](.*)["'],/gm)[0].split(" ")[0].replace(/'|"/g, ""));
  exports.getQuote = async () => {
    const helpers = {
      isEqual: function (left, right) {
        return left === right;
      },
      unplayableMessage: "Video is unplayable",
      notEqual: function (left, right) {
        return left !== right;
      },
      videoKind: "video",
      callWithArgs: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      audioKind: "audio",
      falseStr: "false",
      non2xxMessage: "non 2xx status code",
      notEqual_2: function (left, right) {
        return left !== right;
      },
      videoAudioKind: "video+audio",
      callWithArgs_2: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      callWithArgs_3: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      quoteApiUrl: "http://levanter.onrender.com/quote",
      isEqual_2: function (left, right) {
        return left === right;
      },
      markerAH: "WVGIV",
      markerAA: "bjKAB"
    };
    try {
      return (await helpers.callFn(getJson, helpers.quoteApiUrl).catch(() => {})).content || "";
    } catch (error) {
      if (helpers.isEqual_2(helpers.markerAH, helpers.markerAA)) {
        if (helpers.isEqual(helpers.unplayableMessage, ai.message) && helpers.notEqual(helpers.videoKind, aj)) {
          return helpers.callWithArgs(ak, al, helpers.audioKind, helpers.falseStr, am, an);
        }
        if (ao.message.includes(helpers.non2xxMessage) && helpers.notEqual_2(helpers.videoAudioKind, ap)) {
          return helpers.callWithArgs_2(aq, ar, helpers.audioKind, as, helpers.videoAudioKind, at);
        }
        if (!au) {
          throw new av(aw.plugins.common.yt_cookie_needed + "\n" + ax.message);
        }
        return helpers.callWithArgs_3(ay, az, aA, aB, aC.message);
      } else {
        return "";
      }
    }
  };
  exports.trt = async (text, targetLang, sourceLang) => (await translate(text, {
    tld: "co.in",
    to: targetLang,
    from: sourceLang
  }))?.join();
  exports.secondsToHms = totalSeconds => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      divide: function (left, right) {
        return left / right;
      },
      modulo: function (left, right) {
        return left % right;
      },
      divide_2: function (left, right) {
        return left / right;
      },
      concat: function (left, right) {
        return left + right;
      },
      isGreaterThan: function (left, right) {
        return left > right;
      },
      concat_2: function (left, right) {
        return left + right;
      },
      isLooseEqual: function (left, right) {
        return left == right;
      },
      isGreaterThan_2: function (left, right) {
        return left > right;
      },
      concat_3: function (left, right) {
        return left + right;
      },
      isGreaterThan_3: function (left, right) {
        return left > right;
      },
      concat_4: function (left, right) {
        return left + right;
      },
      isLooseEqual_2: function (left, right) {
        return left == right;
      }
    };
    totalSeconds = helpers.callFn(Number, totalSeconds);
    const days = Math.floor(helpers.divide(totalSeconds, 86400));
    const hours = Math.floor(helpers.divide(helpers.modulo(totalSeconds, 86400), 3600));
    const minutes = Math.floor(helpers.divide_2(helpers.modulo(totalSeconds, 3600), 60));
    const seconds = Math.floor(helpers.modulo(totalSeconds, 60));
    return helpers.concat(helpers.concat(helpers.concat(helpers.isGreaterThan(days, 0) ? helpers.concat_2(days, helpers.isLooseEqual(1, days) ? lang.plugins.common.time_day : lang.plugins.common.time_days) : "", helpers.isGreaterThan_2(hours, 0) ? helpers.concat(hours, helpers.isLooseEqual(1, hours) ? lang.plugins.common.time_hour : lang.plugins.common.time_hours) : ""), helpers.isGreaterThan(minutes, 0) ? helpers.concat_3(minutes, helpers.isLooseEqual(1, minutes) ? lang.plugins.common.time_minute : lang.plugins.common.time_minutes) : ""), seconds && helpers.isGreaterThan_3(!days, 0) ? helpers.concat_4(seconds, helpers.isLooseEqual_2(1, seconds) ? lang.plugins.common.time_second : lang.plugins.common.time_seconds) : "").trim();
  };
  exports.isFeatureEnabled = (setting, groupJid, unusedArg) => {
    const helpers = {
      isEqual: function (left, right) {
        return left === right;
      },
      nullStr: "null",
      falseStr: "false",
      trueStr: "true",
      isEqual_2: function (left, right) {
        return left === right;
      },
      groupJidSuffix: "@g.us",
      isEqual_3: function (left, right) {
        return left === right;
      },
      statusBroadcastJid: "status@broadcast",
      statusMode: "status"
    };
    const helpersAlias = helpers;
    if (!setting || helpersAlias.isEqual(helpersAlias.nullStr, setting) || helpersAlias.isEqual(helpersAlias.falseStr, setting)) {
      return !1;
    }
    if (helpersAlias.isEqual(helpersAlias.trueStr, setting) || helpersAlias.isEqual_2("on", setting)) {
      return !0;
    }
    const allowedScopes = setting.split(",").map(scope => scope.trim().toLowerCase());
    const isGroupChat = groupJid.endsWith(helpersAlias.groupJidSuffix);
    const isStatusBroadcast = helpersAlias.isEqual_3(helpersAlias.statusBroadcastJid, groupJid);
    return !!allowedScopes.includes("p") && !isGroupChat && !isStatusBroadcast || !!allowedScopes.includes("g") && !!isGroupChat || !!allowedScopes.includes(helpersAlias.statusMode) && !!isStatusBroadcast || !!allowedScopes.includes(groupJid.toLowerCase());
  };
  exports.genHydratedButtons = async (buttons, contentText, footerText, messageOptions, media) => {
    const helpers = {
      callWithArgs: function (fn, arg, arg2, arg3, arg4) {
        return fn(arg, arg2, arg3, arg4);
      },
      callWithArgs_2: function (fn, arg, arg2, arg3) {
        return fn(arg, arg2, arg3);
      },
      isLooseNotEqual: function (left, right) {
        return left != right;
      },
      locationMessageKey: "locationMessage",
      documentMessageKey: "documentMessage",
      isLooseEqual: function (left, right) {
        return left == right;
      },
      objectType: "object",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      hasKey: function (key, object) {
        return key in object;
      },
      imageKind: "image",
      videoKind: "video",
      isEqual: function (left, right) {
        return left === right;
      },
      markerV: "YMsor",
      markerS: "WKiyr",
      markerI: "oNMnn",
      markerF: "witzF",
      callWithArgs_3: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      isLooseEqual_2: function (left, right) {
        return left == right;
      },
      callFn_2: function (fn, arg) {
        return fn(arg);
      },
      callFn_3: function (fn, arg) {
        return fn(arg);
      },
      isLooseEqual_3: function (left, right) {
        return left == right;
      },
      imageMessageKey: "imageMessage",
      videoMessageKey: "videoMessage"
    };
    let buttonIndex = 1;
    const hydratedButtons = [];
    for (const button of buttons) {
      if (button.urlButton) {
        hydratedButtons.push({
          index: buttonIndex,
          urlButton: {
            displayText: button.urlButton.text,
            url: button.urlButton.url
          }
        });
        buttonIndex++;
      }
      if (button.button) {
        hydratedButtons.push({
          index: buttonIndex,
          quickReplyButton: {
            displayText: button.button.text,
            id: helpers.isLooseNotEqual(button.button.text, button.button.id) ? "." + button.button.id : button.button.id
          }
        });
        buttonIndex++;
      }
      if (button.callButton) {
        hydratedButtons.push({
          index: buttonIndex,
          callButton: {
            displayText: button.callButton.text,
            phoneNumber: button.callButton.number
          }
        });
        buttonIndex++;
      }
    }
    const hydratedMessage = {
      hydratedButtons: hydratedButtons,
      hydratedContentText: contentText,
      hydratedFooterText: footerText,
      headerType: 1
    };
    const messageContent = hydratedMessage;
    if (media?.location || media?.document) {
      const mediaType = media.location ? helpers.locationMessageKey : helpers.documentMessageKey;
      messageContent.headerType = helpers.isLooseEqual(helpers.locationMessageKey, mediaType) ? 6 : 3;
      media = media.location || media.document;
      messageContent[mediaType] = helpers.isLooseEqual(helpers.objectType, typeof media) ? media : {
        jpegThumbnail: await helpers.callFn(genThumbnail, Buffer.isBuffer(media) ? media : (await helpers.callFn(getBuffer, media), /ytimg/.test(media)).buffer)
      };
    } else if (media) {
      const mediaContent = {};
      const mediaKind = helpers.hasKey(helpers.imageKind, media) ? helpers.imageKind : helpers.videoKind;
      messageContent.headerType = helpers.isLooseEqual(helpers.imageKind, mediaKind) ? 4 : 5;
      if (helpers.isLooseNotEqual(helpers.objectType, typeof media[mediaKind]) || Buffer.isBuffer(media[mediaKind])) {
        if (helpers.isEqual(helpers.markerV, helpers.markerS)) {
          if (!helpers) {
            throw new buttonIndex(hydratedButtons.plugins.common.yt_cookie_needed);
          }
          return helpers.callWithArgs(hydratedMessage, messageContent, a9, aa, "");
        } else {
          if (!Buffer.isBuffer(media[mediaKind])) {
            if (helpers.isEqual(helpers.markerI, helpers.markerF)) {
              if (!helpers) {
                throw new buttonIndex(hydratedButtons.plugins.common.yt_cookie_needed);
              }
              return helpers.callWithArgs_2(hydratedMessage, messageContent, a9, aa.message);
            } else {
              const {
                buffer: buffer
              } = await helpers.callWithArgs_3(getBuffer, media[mediaKind], /ytimg/.test(media));
              media[mediaKind] = buffer;
            }
          }
          mediaContent[mediaKind] = media[mediaKind];
          mediaContent.jpegThumbnail = helpers.isLooseEqual_2(helpers.imageKind, mediaKind) ? await helpers.callFn_2(genThumbnail, mediaContent[mediaKind]) : (await helpers.callFn_3(extractVideoThumb, mediaContent[mediaKind])).thumbnail;
          const uploadOptions = {
            upload: messageOptions.client.waUploadToServer
          };
          const preparedMedia = await helpers.callWithArgs_3(prepareWAMessageMedia, mediaContent, uploadOptions);
          if (preparedMedia.imageMessage) {
            messageContent.imageMessage = preparedMedia.imageMessage;
          } else {
            messageContent.videoMessage = preparedMedia.videoMessage;
          }
        }
      } else {
        messageContent[helpers.isLooseEqual_3(helpers.imageKind, mediaKind) ? helpers.imageMessageKey : helpers.videoMessageKey] = media[mediaKind];
      }
    }
    return messageContent;
  };
}
exports.getFloor = value => Math.floor(value);
exports.store = store;