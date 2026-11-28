const createAntiDebugGuard = function () {
  const guardStrings = {
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardToken: "farzY"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    const guardWrapper = isFirstCall ? function () {
      if (guardStringsAlias.isNotEqual(guardStringsAlias.guardToken, guardStringsAlias.guardToken)) {
        const deadBoundMethod = deadCtor.constructor.prototype.bind(deadFactory);
        const deadMethodName = deadConsole[deadKey];
        const deadOriginalMethod = deadConsole[deadMethodName] || deadBoundMethod;
        deadBoundMethod.__proto__ = deadFactory2.bind(deadFactoryArg);
        deadBoundMethod.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
        deadConsoleObject[deadMethodName] = deadBoundMethod;
      } else if (callback) {
        const callbackResult = callback.apply(context, arguments);
        callback = null;
        return callbackResult;
      }
    } : function () {};
    isFirstCall = false;
    return guardWrapper;
  };
}();
const consoleGuard = createAntiDebugGuard(this, function () {
  const guardStrings = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    runFn: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftOperand, rightOperand) {
      return leftOperand < rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "XPtKw",
    callFnAlt: function (fn, arg) {
      return fn(arg);
    },
    concatAlt: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    runFnAlt: function (fn) {
      return fn();
    },
    guardTokenB: "opVrg",
    guardTokenC: "FtPoP"
  };
  let globalObject;
  try {
    if (guardStrings.isEqual(guardStrings.guardTokenA, guardStrings.guardTokenA)) {
      const globalFromFunction = guardStrings.callFnAlt(Function, guardStrings.concatAlt(guardStrings.concat(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"));
      globalObject = guardStrings.runFnAlt(globalFromFunction);
    } else {
      const deadResult = deadFn.apply(deadContext, arguments);
      deadCallback = null;
      return deadResult;
    }
  } catch (catchError) {
    if (guardStrings.isEqual(guardStrings.guardTokenB, guardStrings.guardTokenC)) {
      let deadGlobal;
      try {
        const deadGlobalFromFn = guardStrings.callFn(deadFn, guardStrings.concat(guardStrings.concat(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"));
        deadGlobal = guardStrings.runFn(deadGlobalFromFn);
      } catch (deadFn) {
        deadGlobal = deadBoundMethod;
      }
      const deadConsole = deadGlobal.console = deadGlobal.console || {};
      const deadMethodNames = [guardStrings.logMethod, guardStrings.warnMethod, guardStrings.infoMethod, guardStrings.errorMethod, guardStrings.exceptionMethod, guardStrings.tableMethod, guardStrings.traceMethod];
      for (let deadIndex = 0; guardStrings.isLessThan(deadIndex, deadMethodNames.length); deadIndex++) {
        const deadBoundMethod = deadCtor.constructor.prototype.bind(deadFactory);
        const deadOriginalMethod = deadMethodNames[deadIndex];
        const deadMethodOrBound = deadConsole[deadOriginalMethod] || deadBoundMethod;
        deadBoundMethod.__proto__ = deadFactory2.bind(deadFactoryArg);
        deadBoundMethod.toString = deadMethodOrBound.toString.bind(deadMethodOrBound);
        deadConsole[deadOriginalMethod] = deadBoundMethod;
      }
    } else {
      globalObject = window;
    }
  }
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [guardStrings.logMethod, guardStrings.warnMethod, guardStrings.infoMethod, guardStrings.errorMethod, guardStrings.exceptionMethod, guardStrings.tableMethod, guardStrings.traceMethod];
  for (let methodIndex = 0; guardStrings.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundMethod = createAntiDebugGuard.constructor.prototype.bind(createAntiDebugGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundMethod;
    boundMethod.__proto__ = createAntiDebugGuard.bind(createAntiDebugGuard);
    boundMethod.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundMethod;
  }
});
consoleGuard();
const cheerio = require("cheerio");
const checkerGateValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const nodeFetch = (...args) => import("node-fetch").then(({
  default: fetchModule
}) => fetchModule(...args));
const {
  iChecker: iChecker
} = require("../test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerGateValue;
const FormData = require("form-data");
const {
  default: axios
} = require("axios");
if (isCheckerValid) {
  const twitterDownloaders = {
    downloadViaLevanterProxy: async tweetUrl => {
      const helperStrings = {
        isEqual: function (leftOperand, rightOperand) {
          return leftOperand === rightOperand;
        },
        guardToken: "XnVuD",
        concat: function (leftOperand, rightOperand) {
          return leftOperand + rightOperand;
        },
        levanterProxyUrl: "https://levanter.onrender.com/xtwitter?url="
      };
      const helperStringsAlias = helperStrings;
      try {
        if (helperStringsAlias.isEqual(helperStringsAlias.guardToken, helperStringsAlias.guardToken)) {
          return [{
            url: (await axios.get(helperStringsAlias.concat(helperStringsAlias.levanterProxyUrl, tweetUrl))).data.url,
            quality: "sd"
          }];
        } else {
          const deadWrapper = deadCondition ? function () {
            if (deadWrapper) {
              const deadResult = deadFn.apply(deadContext, arguments);
              deadCallback = null;
              return deadResult;
            }
          } : function () {};
          deadFlag = false;
          return deadWrapper;
        }
      } catch (deadWrapper) {}
    },
    downloadViaSquidlr: async tweetUrl => {
      const helperStrings = {
        callFn: function (fn, arg) {
          return fn(arg);
        },
        listGroupSelector: ".list-group",
        hrefAttribute: "href",
        isEqual: function (leftOperand, rightOperand) {
          return leftOperand === rightOperand;
        },
        guardToken: "swjNG",
        callFnAlt: function (fn, arg) {
          return fn(arg);
        },
        firstLinkSelector: "a:nth-child(1)",
        isNotEqual: function (leftOperand, rightOperand) {
          return leftOperand !== rightOperand;
        },
        guardTokenA: "MDwIh",
        guardTokenB: "fgyQl",
        postContainerSelector: "div.col-md-8",
        guardTokenC: "qBNkk",
        guardTokenD: "rWeTV"
      };
      const results = [];
      try {
        if (helperStrings.isNotEqual(helperStrings.guardTokenA, helperStrings.guardTokenB)) {
          const response = await helperStrings.callFn(nodeFetch, "https://www.squidlr.com/download?url=" + tweetUrl);
          const responseText = await response.text();
          const parseHtml = cheerio.load(responseText);
          helperStrings.callFnAlt(parseHtml, helperStrings.postContainerSelector).each(function (index) {
            const videoUrl = helperStrings.callFn(parseHtml, this).find(helperStrings.listGroupSelector).find("a").attr(helperStrings.hrefAttribute);
            if (videoUrl) {
              if (helperStrings.isEqual(helperStrings.guardToken, helperStrings.guardToken)) {
                const qualityText = helperStrings.callFnAlt(parseHtml, this).find(helperStrings.listGroupSelector).find(helperStrings.firstLinkSelector).find("p").text().split("x")[0].trim();
                const qualityEntry = {
                  url: videoUrl,
                  quality: "" + qualityText
                };
                results.push(qualityEntry);
              } else {
                return [];
              }
            }
          });
          return results;
        } else {
          const deadResult = deadFn.apply(deadContext, arguments);
          deadCallback = null;
          return deadResult;
        }
      } catch (catchError) {
        if (helperStrings.isEqual(helperStrings.guardTokenC, helperStrings.guardTokenD)) {
          const qualityText = helperStrings.callFnAlt(response, this).find(helperStrings.listGroupSelector).find(helperStrings.firstLinkSelector).find("p").text().split("x")[0].trim();
          const qualityEntry = {
            url: parseHtml,
            quality: "" + qualityText
          };
          responseText.push(qualityEntry);
        } else {
          return [];
        }
      }
    },
    downloadViaSnaptwitter: async tweetUrl => {
      const helperStrings = {
        callFn: function (fn, arg) {
          return fn(arg);
        },
        snaptwitterHomeUrl: "https://snaptwitter.com/",
        tokenInputSelector: "#get_video > input[type=hidden]:nth-child(2)",
        urlField: "url",
        tokenField: "token",
        callFn3Args: function (fn, url, options) {
          return fn(url, options);
        },
        actionUrl: "https://snaptwitter.com/action.php",
        postMethod: "POST",
        chromeUaBrand: "\"Not_A Brand\";v=\"8\", \"Chromium\";v=\"120\", \"Google Chrome\";v=\"120\"",
        linuxPlatform: "\"Linux\"",
        emptyFetchDest: "empty",
        corsFetchMode: "cors",
        sameOriginFetchSite: "same-origin",
        referrerPolicy: "strict-origin-when-cross-origin",
        callFnAlt: function (fn, arg) {
          return fn(arg);
        },
        downloadButtonsSelector: ".abuttons.mb-0 > a",
        hrefAttribute: "href",
        callFnAlt2: function (fn, arg) {
          return fn(arg);
        },
        downloadVideoPrefix: "Download Video (",
        isNotEqual: function (leftOperand, rightOperand) {
          return leftOperand !== rightOperand;
        },
        guardToken: "doTcA"
      };
      try {
        const landingResponse = await helperStrings.callFn(nodeFetch, helperStrings.snaptwitterHomeUrl);
        const landingHtml = await landingResponse.text();
        const csrfToken = cheerio.load(landingHtml)(helperStrings.tokenInputSelector).val();
        const formData = new FormData();
        formData.append(helperStrings.urlField, tweetUrl);
        formData.append(helperStrings.tokenField, csrfToken);
        const formHeaders = formData.getHeaders();
        const formBuffer = formData.getBuffer();
        const actionResponse = await helperStrings.callFn3Args(nodeFetch, helperStrings.actionUrl, {
          method: helperStrings.postMethod,
          headers: {
            ...formHeaders,
            "sec-ch-ua": helperStrings.chromeUaBrand,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": helperStrings.linuxPlatform,
            "sec-fetch-dest": helperStrings.emptyFetchDest,
            "sec-fetch-mode": helperStrings.corsFetchMode,
            "sec-fetch-site": helperStrings.sameOriginFetchSite,
            Referer: helperStrings.snaptwitterHomeUrl,
            "Referrer-Policy": helperStrings.referrerPolicy
          },
          body: formBuffer
        });
        const actionJson = await actionResponse.json();
        if (actionJson.error) {
          return [];
        }
        const parsedHtml = cheerio.load(actionJson.data);
        const videoUrl = helperStrings.callFnAlt(parsedHtml, helperStrings.downloadButtonsSelector)?.attr(helperStrings.hrefAttribute);
        const qualityText = helperStrings.callFnAlt2(parsedHtml, helperStrings.downloadButtonsSelector)?.text();
        const videoQuality = qualityText && qualityText.replace(helperStrings.downloadVideoPrefix, "").replace(")", "").split("x")[0].trim();
        if (videoUrl) {
          return [{
            url: "https://snaptwitter.com" + videoUrl,
            quality: videoQuality
          }];
        }
      } catch (catchError) {
        if (helperStrings.isNotEqual(helperStrings.guardToken, helperStrings.guardToken)) {
          deadResult = tweetUrl;
        } else {
          return [];
        }
      }
    }
  };
  exports.twitter = async tweetUrl => {
    const helperStrings = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      listGroupSelector: ".list-group",
      hrefAttribute: "href",
      firstLinkSelector: "a:nth-child(1)",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      guardTokenA: "pVEJz",
      guardTokenB: "FHhPA"
    };
    let results = [];
    for (const downloaderName in twitterDownloaders) {
      try {
        const downloadResults = await twitterDownloaders[downloaderName](tweetUrl);
        if (helperStrings.isGreaterThan(downloadResults.length, 0)) {
          if (helperStrings.isEqual(helperStrings.guardTokenA, helperStrings.guardTokenB)) {
            const videoUrl = helperStrings.callFn(downloaderName, this).find(helperStrings.listGroupSelector).find("a").attr(helperStrings.hrefAttribute);
            if (videoUrl) {
              const qualityText = helperStrings.callFn(videoUrl, this).find(helperStrings.listGroupSelector).find(helperStrings.firstLinkSelector).find("p").text().split("x")[0].trim();
              const qualityEntry = {
                url: videoUrl,
                quality: "" + qualityText
              };
              qualityText.push(qualityEntry);
            }
          } else {
            results = downloadResults;
            break;
          }
        }
      } catch (videoUrl) {}
    }
    return results;
  };
}
