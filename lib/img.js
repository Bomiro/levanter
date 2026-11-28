const cheerio = require("cheerio");
const googleImageSearchUrl = "http://images.google.com/search";
const imageExtensions = [".jpg", ".jpeg", ".png"];
const imageUrlPattern = /\["https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)"/gm;
const stripQuotesAndBrackets = matchedUrl => matchedUrl.replace(/\"|\[/g, "");
const integritySentinel = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const hasImageExtension = url => /\.\w{3,4}($|\?)/.test(url) && !url.includes(".html") && !url.includes(".svg");
const {
  iChecker
} = require("./test/test");
const {
  default: axios
} = require("axios");
const checkerResult = iChecker();
const isIntegrityValid = checkerResult == integritySentinel;
const defaultRequestHeaders = {
  accept: "text/html",
  "accept-encoding": "gzip, deflate",
  "accept-language": "en-US,en",
  referer: "https://www.google.com/",
  "upgrade-insecure-requests": 1,
  "user-agent": "Mozilla/5.0 (Linux; Android 12; SAMSUNG SM-S908B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/17.0 Chrome/96.0.4664.104 Mobile Safari/537.36"
};
if (isIntegrityValid) {
  async function searchImagesByTerm(searchTerm) {
    const stringTable = {
      strictEqual: function (left, right) {
        return left === right;
      },
      obfuscatorSentinelA: "Tvmte",
      obfuscatorSentinelB: "kXBHq",
      obfuscatorSentinelC: "dIsFd",
      obfuscatorSentinelD: "KiOhf",
      antiDebugPattern: "(((.+)+)+)+$",
      callWithOneArg: function (fn, arg) {
        return fn(arg);
      },
      callWithOneArg: function (predicate, value) {
        return predicate(value);
      },
      callWithTwoArgs: function (fn, context, callback) {
        return fn(context, callback);
      },
      invokeFunction: function (fn) {
        return fn();
      },
      missingSearchTermMessage: "searchTerm is missing.",
      strictEqual: function (left, right) {
        return left === right;
      },
      deadCheckLeft: "UxTgF",
      deadCheckRight: "vQUxs",
      htmlAcceptType: "text/html",
      gzipDeflateEncoding: "gzip, deflate",
      usEnglishLanguage: "en-US,en",
      googleReferer: "https://www.google.com/",
      desktopUserAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/101.0.0.0 Safari/537.36",
      scriptTag: "script",
      notEqual: function (left, right) {
        return left !== right;
      },
      catchCheckValue: "xFnAU"
    };
    const antiDebugGuard = function () {
      const guardTable = {
        strictEqual: function (left, right) {
          return stringTable.strictEqual(left, right);
        },
        obfuscatorSentinelA: stringTable.obfuscatorSentinelA,
        obfuscatorSentinelB: stringTable.obfuscatorSentinelB,
        obfuscatorSentinelC: stringTable.obfuscatorSentinelC,
        obfuscatorSentinelD: stringTable.obfuscatorSentinelD
      };
      let isFirstCall = true;
      return function (callerContext, callback) {
        if (guardTable.strictEqual(guardTable.obfuscatorSentinelC, guardTable.obfuscatorSentinelD)) {
          const guardWrapper = antiDebugGuard ? function () {
            if (guardWrapper) {
              const deadApplyResult = H.apply(I, arguments);
              J = null;
              return deadApplyResult;
            }
          } : function () {};
          callback = false;
          return guardWrapper;
        } else {
          const guardWrapper = isFirstCall ? function () {
            if (guardTable.strictEqual(guardTable.obfuscatorSentinelA, guardTable.obfuscatorSentinelB)) {
              const deadApplyResult = q.apply(searchTerm, arguments);
              stringTable = null;
              return deadApplyResult;
            } else if (callback) {
              const callbackResult = callback.apply(callerContext, arguments);
              callback = null;
              return callbackResult;
            }
          } : function () {};
          isFirstCall = false;
          return guardWrapper;
        }
      };
    }();
    const antiDebugCheck = stringTable.callWithTwoArgs(antiDebugGuard, this, function () {
      return antiDebugCheck.toString().search(stringTable.antiDebugPattern).toString().constructor(antiDebugCheck).search(stringTable.antiDebugPattern);
    });
    stringTable.invokeFunction(antiDebugCheck);
    if (!searchTerm) {
      throw new TypeError(stringTable.missingSearchTermMessage);
    }
    try {
      if (stringTable.strictEqual(stringTable.deadCheckLeft, stringTable.deadCheckRight)) {
        if (searchTerm) {
          const deadApplyResult = z.apply(deadApplyResult, arguments);
          B = null;
          return deadApplyResult;
        }
      } else {
        const requestHeaders = {
          accept: stringTable.htmlAcceptType,
          "accept-encoding": stringTable.gzipDeflateEncoding,
          "accept-language": stringTable.usEnglishLanguage,
          referer: stringTable.googleReferer,
          "upgrade-insecure-requests": 1,
          "user-agent": stringTable.desktopUserAgent
        };
        const requestConfig = {
          headers: requestHeaders
        };
        const imageSearchUrl = googleImageSearchUrl + "?tbm=isch&q=" + searchTerm;
        const {
          data: responseData
        } = await axios.get(imageSearchUrl, requestConfig).catch(() => {});
        const scriptElements = cheerio.load(responseData)(stringTable.scriptTag);
        const candidateScriptTexts = [];
        const foundImageUrls = [];
        for (const scriptElement of scriptElements) {
          if (scriptElement.children?.length) {
            const scriptText = scriptElement.children[0].data;
            if (imageExtensions.some(extension => scriptText.toLowerCase().includes(extension))) {
              candidateScriptTexts.push(scriptText);
            }
          }
        }
        for (const candidateText of candidateScriptTexts) {
          candidateText.match(imageUrlPattern)?.map(matchedUrlText => {
            const cleanedUrl = stringTable.callWithOneArg(stripQuotesAndBrackets, matchedUrlText);
            if (cleanedUrl && stringTable.callWithOneArg(hasImageExtension, cleanedUrl) && !/gstatic\.com|encrypted-/.test(cleanedUrl)) {
              foundImageUrls.push(cleanedUrl);
            }
          });
        }
        return foundImageUrls;
      }
    } catch (caughtError) {
      if (stringTable.notEqual(stringTable.catchCheckValue, stringTable.catchCheckValue)) {
        if (searchTerm) {
          const deadCatchResult = z.apply(A, arguments);
          B = null;
          return deadCatchResult;
        }
      } else {
        throw new Error(caughtError);
      }
    }
  }
  async function searchByImageUrl(imageUrl) {
    const guardStringTable = {
      isNotEqual: function (left, right) {
        return left !== right;
      },
      guardSentinelA: "BSLIg",
      guardSentinelB: "AVSRw",
      callFunction: function (fn, arg) {
        return fn(arg);
      },
      concatStrings: function (left, right) {
        return left + right;
      },
      globalGetterPrefix: "return (function() ",
      globalGetterSuffix: "{}.constructor(\"return this\")( )",
      invokeFunction: function (fn) {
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
      globalCheckValue: "Gaani",
      applyFunction: function (fn, arg) {
        return fn(arg);
      },
      appendStrings: function (left, right) {
        return left + right;
      },
      joinStrings: function (left, right) {
        return left + right;
      },
      invokeGetter: function (fn) {
        return fn();
      },
      isIndexLessThan: function (left, right) {
        return left < right;
      },
      callWithContext: function (fn, context, callback) {
        return fn(context, callback);
      },
      isDifferent: function (left, right) {
        return left !== right;
      },
      selfCheckValue: "JoPkm",
      classYdynvb: "yDYNvb",
      classMuxgbdYdynvb: "MUxGbd yDYNvb",
      classC8nzqBmP5tf: "C8nzq BmP5tf",
      classYutmjFull: "yUTMj MBeuO ynAwRc gsrt PpBGzd YcUVQe",
      classPpbgzdYcuvqe: "PpBGzd YcUVQe",
      classYutmjMbeuo: "yUTMj MBeuO",
      classYnawrcGsrtPpbgzd: "ynAwRc gsrt PpBGzd",
      resultLinkSelector: "a.C8nzq.BmP5tf",
      catchCheckLeft: "WvcIX",
      catchCheckRight: "saDxg"
    };
    const devtoolsGuard = function () {
      const guardTable = {
        isNotEqual: function (left, right) {
          return guardStringTable.isNotEqual(left, right);
        },
        guardSentinelA: guardStringTable.guardSentinelA
      };
      if (guardStringTable.isNotEqual(guardStringTable.guardSentinelB, guardStringTable.guardSentinelB)) {
        const deadApplyResult = imageUrl.apply(guardStringTable, arguments);
        devtoolsGuard = null;
        return deadApplyResult;
      } else {
        let isFirstCall = true;
        return function (callerContext, callback) {
          const innerGuardTable = {
            isNotEqual: function (left, right) {
              return guardTable.isNotEqual(left, right);
            },
            guardSentinelA: guardTable.guardSentinelA
          };
          const guardWrapper = isFirstCall ? function () {
            if (callback) {
              if (innerGuardTable.isNotEqual(innerGuardTable.guardSentinelA, innerGuardTable.guardSentinelA)) {
                throw new m(imageUrl);
              } else {
                const callbackResult = callback.apply(callerContext, arguments);
                callback = null;
                return callbackResult;
              }
            }
          } : function () {};
          isFirstCall = false;
          return guardWrapper;
        };
      }
    }();
    const consoleGuard = guardStringTable.callWithContext(devtoolsGuard, this, function () {
      const consoleTable = {
        callFunction: function (fn, arg) {
          return guardStringTable.callFunction(fn, arg);
        },
        concatStrings: function (left, right) {
          return guardStringTable.concatStrings(left, right);
        },
        globalGetterPrefix: guardStringTable.globalGetterPrefix,
        globalGetterSuffix: guardStringTable.globalGetterSuffix,
        invokeFunction: function (fn) {
          return guardStringTable.invokeFunction(fn);
        },
        logMethod: guardStringTable.logMethod,
        warnMethod: guardStringTable.warnMethod,
        infoMethod: guardStringTable.infoMethod,
        errorMethod: guardStringTable.errorMethod,
        exceptionMethod: guardStringTable.exceptionMethod,
        tableMethod: guardStringTable.tableMethod,
        traceMethod: guardStringTable.traceMethod,
        isLessThan: function (left, right) {
          return guardStringTable.isLessThan(left, right);
        }
      };
      let globalObject;
      try {
        if (guardStringTable.isEqual(guardStringTable.globalCheckValue, guardStringTable.globalCheckValue)) {
          const globalGetterFactory = guardStringTable.applyFunction(Function, guardStringTable.appendStrings(guardStringTable.joinStrings(guardStringTable.globalGetterPrefix, guardStringTable.globalGetterSuffix), ");"));
          globalObject = guardStringTable.invokeGetter(globalGetterFactory);
        } else {
          let fallbackGlobal;
          try {
            const globalGetterResult = deadConsoleTable.callFunction(D, deadConsoleTable.concatStrings(deadConsoleTable.concatStrings(deadConsoleTable.globalGetterPrefix, deadConsoleTable.globalGetterSuffix), ");"));
            fallbackGlobal = deadConsoleTable.invokeFunction(globalGetterResult);
          } catch (caughtError) {
            fallbackGlobal = fallbackConsole;
          }
          const fallbackConsole = fallbackGlobal.console = fallbackGlobal.console || {};
          const consoleMethodNames = [deadConsoleTable.logMethod, deadConsoleTable.warnMethod, deadConsoleTable.infoMethod, deadConsoleTable.errorMethod, deadConsoleTable.exceptionMethod, deadConsoleTable.tableMethod, deadConsoleTable.traceMethod];
          for (let methodIndex = 0; deadConsoleTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
            const boundConsoleFn = boundConsoleFn.constructor.prototype.bind(methodName);
            const methodName = consoleMethodNames[methodIndex];
            const originalMethod = fallbackConsole[methodName] || boundConsoleFn;
            boundConsoleFn.__proto__ = originalMethod.bind(N);
            boundConsoleFn.toString = originalMethod.toString.bind(originalMethod);
            fallbackConsole[methodName] = boundConsoleFn;
          }
        }
      } catch (caughtError) {
        globalObject = window;
      }
      const consoleObject = globalObject.console = globalObject.console || {};
      const consoleMethodNames = [guardStringTable.logMethod, guardStringTable.warnMethod, guardStringTable.infoMethod, guardStringTable.errorMethod, guardStringTable.exceptionMethod, guardStringTable.tableMethod, guardStringTable.traceMethod];
      for (let methodIndex = 0; guardStringTable.isIndexLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
        const boundGuardFn = devtoolsGuard.constructor.prototype.bind(devtoolsGuard);
        const methodName = consoleMethodNames[methodIndex];
        const originalMethod = consoleObject[methodName] || boundGuardFn;
        boundGuardFn.__proto__ = devtoolsGuard.bind(devtoolsGuard);
        boundGuardFn.toString = originalMethod.toString.bind(originalMethod);
        consoleObject[methodName] = boundGuardFn;
      }
    });
    guardStringTable.invokeFunction(consoleGuard);
    try {
      if (guardStringTable.isDifferent(guardStringTable.selfCheckValue, guardStringTable.selfCheckValue)) {
        const deadGuardResult = consoleGuard ? function () {
          if (deadGuardResult) {
            const deadApplyResult = H.apply(I, arguments);
            J = null;
            return deadApplyResult;
          }
        } : function () {};
        C = false;
        return deadGuardResult;
      } else {
        const requestConfig = {
          headers: defaultRequestHeaders
        };
        const searchResponse = await axios.get("https://www.google.com/searchbyimage?image_url=" + imageUrl, requestConfig);
        const cheerioRoot = cheerio.load(searchResponse.data.replace(/N6jJud MUxGbd lyLwlc/g, "").replace(/YjtGef ExmHv MUxGbd/g, "").replace(/MUxGbd lyLwlc aLF0Z/g, "").replace(/yDYNvb lEBKkf/g, guardStringTable.classYdynvb).replace(/VwiC3b MUxGbd yDYNvb/g, guardStringTable.classMuxgbdYdynvb).replace(/cz3goc BmP5tf/g, guardStringTable.classC8nzqBmP5tf).replace(/yUTMj MBeuO ynAwRc PpBGzd YcUVQe/g, guardStringTable.classYutmjFull).replace(/oewGkc LeUQr/g, guardStringTable.classPpbgzdYcuvqe).replace(/q8U8x MBeuO/g, guardStringTable.classYutmjMbeuo).replace(/ynAwRc PpBGzd/g, guardStringTable.classYnawrcGsrtPpbgzd));
        return guardStringTable.applyFunction(cheerioRoot, guardStringTable.resultLinkSelector).map((resultIndex, linkElement) => cheerioRoot(linkElement).attr("href")).get();
      }
    } catch (caughtError) {
      if (guardStringTable.isDifferent(guardStringTable.catchCheckLeft, guardStringTable.catchCheckRight)) {
        return [];
      } else {
        const deadBoundFn = z.constructor.prototype.bind(A);
        const deadMethodKey = B[caughtError];
        const deadOriginalFn = D[deadMethodKey] || deadBoundFn;
        deadBoundFn.__proto__ = deadBoundFn.bind(deadMethodKey);
        deadBoundFn.toString = deadOriginalFn.toString.bind(deadOriginalFn);
        deadOriginalFn[deadMethodKey] = deadBoundFn;
      }
    }
  }
  exports.img = async (query, isReverseSearch) => isReverseSearch ? await searchByImageUrl(query) : await searchImagesByTerm(query);
}
