const createAntiDebugGuard = function () {
  const guardStrings = {
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    multiply: function (leftOperand, rightOperand) {
      return leftOperand * rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "Gbnov",
    guardTokenB: "kzgZe"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    const guardWrapper = isFirstCall ? function () {
      const guardHelpers = {
        callIfNotEqual: function (leftOperand, rightOperand) {
          return guardStringsAlias.isNotEqual(leftOperand, rightOperand);
        },
        concat: function (leftOperand, rightOperand) {
          return guardStringsAlias.concat(leftOperand, rightOperand);
        },
        multiply: function (leftOperand, rightOperand) {
          return guardStringsAlias.multiply(leftOperand, rightOperand);
        }
      };
      if (callback) {
        if (guardStringsAlias.isEqual(guardStringsAlias.guardTokenA, guardStringsAlias.guardTokenB)) {
          if (guardHelpers.callIfNotEqual(-1, deadHaystack.indexOf(deadNeedle))) {
            return guardHelpers.concat(deadBase, guardHelpers.multiply(deadDigits.indexOf(deadDigit), deadMath.pow(deadBaseValue, deadExponent)));
          }
        } else {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardWrapper;
  };
}();
const antiDebugGuard = createAntiDebugGuard(this, function () {
  const patternHolder = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(patternHolder.antiDebugPattern).toString().constructor(antiDebugGuard).search(patternHolder.antiDebugPattern);
});
antiDebugGuard();
const createConsoleGuard = function () {
  const guardStrings = {
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    multiply: function (leftOperand, rightOperand) {
      return leftOperand * rightOperand;
    },
    base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
    isGreaterThan: function (leftOperand, rightOperand) {
      return leftOperand > rightOperand;
    },
    modulo: function (leftOperand, rightOperand) {
      return leftOperand % rightOperand;
    },
    divide: function (leftOperand, rightOperand) {
      return leftOperand / rightOperand;
    },
    subtract: function (leftOperand, rightOperand) {
      return leftOperand - rightOperand;
    },
    orDefault: function (leftOperand, rightOperand) {
      return leftOperand || rightOperand;
    },
    guardTokenA: "BNmmo",
    guardTokenB: "CkKzr"
  };
  const guardStringsAlias = guardStrings;
  let isFirstCall = true;
  return function (context, callback) {
    const guardWrapper = isFirstCall ? function () {
      const guardHelpers = {
        callIfNotEqual: function (leftOperand, rightOperand) {
          return guardStringsAlias.isNotEqual(leftOperand, rightOperand);
        },
        concat: function (leftOperand, rightOperand) {
          return guardStringsAlias.concat(leftOperand, rightOperand);
        },
        multiply: function (leftOperand, rightOperand) {
          return guardStringsAlias.multiply(leftOperand, rightOperand);
        },
        base64Alphabet: guardStringsAlias.base64Alphabet,
        isGreaterThan: function (leftOperand, rightOperand) {
          return guardStringsAlias.isGreaterThan(leftOperand, rightOperand);
        },
        modulo: function (leftOperand, rightOperand) {
          return guardStringsAlias.modulo(leftOperand, rightOperand);
        },
        divide: function (leftOperand, rightOperand) {
          return guardStringsAlias.divide(leftOperand, rightOperand);
        },
        subtract: function (leftOperand, rightOperand) {
          return guardStringsAlias.subtract(leftOperand, rightOperand);
        },
        orDefault: function (leftOperand, rightOperand) {
          return guardStringsAlias.orDefault(leftOperand, rightOperand);
        }
      };
      if (guardStringsAlias.isNotEqual(guardStringsAlias.guardTokenA, guardStringsAlias.guardTokenB)) {
        if (callback) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } else {
        const deadAlphabet = guardHelpers.base64Alphabet.split("");
        const deadFromDigits = deadAlphabet.slice(0, deadFromBase);
        const deadToDigits = deadAlphabet.slice(0, deadToBase);
        let deadValue = deadAlphabet.split("").reverse().reduce(function (accumulator, char, index) {
          if (guardHelpers.callIfNotEqual(-1, deadFromDigits.indexOf(char))) {
            return guardHelpers.concat(accumulator, guardHelpers.multiply(deadFromDigits.indexOf(char), deadAlphabet.pow(deadFromDigits, index)));
          }
        }, 0);
        let deadDecoded = "";
        while (guardHelpers.isGreaterThan(deadValue, 0)) {
          deadDecoded = guardHelpers.concat(deadToDigits[guardHelpers.modulo(deadValue, deadValue)], deadDecoded);
          deadValue = guardHelpers.divide(guardHelpers.subtract(deadValue, guardHelpers.modulo(deadValue, deadDecoded)), deadBase);
        }
        return guardHelpers.orDefault(deadDecoded, "0");
      }
    } : function () {};
    isFirstCall = false;
    return guardWrapper;
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardStrings = {
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    storiesPath: "/stories/",
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "Nttgk",
    callFn: function (fn, arg) {
      return fn(arg);
    },
    concatAlt: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    globalGetterPrefix: "return (function() ",
    globalGetterSuffix: "{}.constructor(\"return this\")( )",
    guardTokenB: "HGJxV",
    guardTokenC: "sXwLn",
    concatAlt2: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    concatAlt3: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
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
    guardTokenD: "TPyWl",
    guardTokenE: "GgzHS"
  };
  const getGlobalObject = function () {
    let globalObject;
    try {
      if (guardStrings.isEqual(guardStrings.guardTokenA, guardStrings.guardTokenA)) {
        globalObject = guardStrings.callFn(Function, guardStrings.concat(guardStrings.concatAlt(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"))();
      } else if (consoleMethodNames) {
        const deadResult = deadFn.apply(deadContext, arguments);
        deadCallback = null;
        return deadResult;
      }
    } catch (catchError) {
      if (guardStrings.isEqual(guardStrings.guardTokenB, guardStrings.guardTokenC)) {
        const deadStartIndex = guardStrings.concat(consoleMethodNames.indexOf(guardStrings.storiesPath), 9);
        const deadLastSlash = globalObject.lastIndexOf("/");
        deadUsername = catchError.substring(deadStartIndex, deadLastSlash);
      } else {
        globalObject = window;
      }
    }
    return globalObject;
  };
  const globalObject = guardStrings.runFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [guardStrings.logMethod, guardStrings.warnMethod, guardStrings.infoMethod, guardStrings.errorMethod, guardStrings.exceptionMethod, guardStrings.tableMethod, guardStrings.traceMethod];
  for (let methodIndex = 0; guardStrings.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (guardStrings.isEqual(guardStrings.guardTokenD, guardStrings.guardTokenE)) {
      let deadGlobal;
      try {
        deadGlobal = guardStrings.callFn(consoleMethodNames, guardStrings.concatAlt2(guardStrings.concatAlt3(guardStrings.globalGetterPrefix, guardStrings.globalGetterSuffix), ");"))();
      } catch (deadError) {
        deadGlobal = deadGlobalFallback;
      }
      return deadGlobal;
    } else {
      const boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundMethod;
      boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundMethod;
    }
  }
});
consoleGuard();
const axios = require("axios");
const cheerio = require("cheerio");
const checkerGateValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("../test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerGateValue;
const FormData = require("form-data");
function decodeSnapsaveResponse(...encodedParts) {
  const helperStrings = {
    isStrictEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenA: "LGLFo",
    guardTokenB: "OERUd",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    multiply: function (leftOperand, rightOperand) {
      return leftOperand * rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardTokenC: "oYkkG",
    guardTokenD: "OZyqf",
    base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
    isGreaterThan: function (leftOperand, rightOperand) {
      return leftOperand > rightOperand;
    },
    concatAlt: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    modulo: function (leftOperand, rightOperand) {
      return leftOperand % rightOperand;
    },
    divide: function (leftOperand, rightOperand) {
      return leftOperand / rightOperand;
    },
    subtract: function (leftOperand, rightOperand) {
      return leftOperand - rightOperand;
    },
    moduloAlt: function (leftOperand, rightOperand) {
      return leftOperand % rightOperand;
    },
    orDefault: function (leftOperand, rightOperand) {
      return leftOperand || rightOperand;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    downloadButtonSelector: ".download-items__btn > a[href]",
    hrefAttribute: "href",
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenE: "MvTLf",
    isLessThan: function (leftOperand, rightOperand) {
      return leftOperand < rightOperand;
    },
    callFn3Args: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    callFnAlt: function (fn, arg) {
      return fn(arg);
    },
    callFnAlt2: function (fn, arg) {
      return fn(arg);
    }
  };
  function decodeBaseN(encodedString, fromBase, toBase) {
    if (helperStrings.isEqual(helperStrings.guardTokenC, helperStrings.guardTokenD)) {
      return [];
    } else {
      const alphabetChars = helperStrings.base64Alphabet.split("");
      const fromDigits = alphabetChars.slice(0, fromBase);
      const toDigits = alphabetChars.slice(0, toBase);
      let decodedValue = encodedString.split("").reverse().reduce(function (accumulator, char, index) {
        if (helperStrings.isStrictEqual(helperStrings.guardTokenA, helperStrings.guardTokenB)) {
          const deadBoundMethod = fromDigits.constructor.prototype.bind(toDigits);
          const deadKey = decodedValue[deadKeyIndex];
          const deadOriginalMethod = accumulator[deadKey] || deadBoundMethod;
          deadBoundMethod.__proto__ = char.bind(index);
          deadBoundMethod.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
          deadConsoleObject[deadKey] = deadBoundMethod;
        } else if (helperStrings.isNotEqual(-1, fromDigits.indexOf(char))) {
          return helperStrings.concat(accumulator, helperStrings.multiply(fromDigits.indexOf(char), Math.pow(fromBase, index)));
        }
      }, 0);
      let decodedText = "";
      while (helperStrings.isGreaterThan(decodedValue, 0)) {
        decodedText = helperStrings.concatAlt(toDigits[helperStrings.modulo(decodedValue, toBase)], decodedText);
        decodedValue = helperStrings.divide(helperStrings.subtract(decodedValue, helperStrings.moduloAlt(decodedValue, toBase)), toBase);
      }
      return helperStrings.orDefault(decodedText, "0");
    }
  }
  return function (encodedString, unusedParam, digitMap, charCodeOffset, sourceBase, decodedText) {
    if (helperStrings.isNotEqual(helperStrings.guardTokenE, helperStrings.guardTokenE)) {
      let deadLink = helperStrings.callFn(decodeBaseN, this).find(helperStrings.downloadButtonSelector).attr(helperStrings.hrefAttribute);
      if (deadLink) {
        encodedString.push(deadLink);
      }
    } else {
      decodedText = "";
      for (let charIndex = 0, encodedLength = encodedString.length; helperStrings.isLessThan(charIndex, encodedLength); charIndex++) {
        let decodedChunk = "";
        while (helperStrings.isNotEqual(encodedString[charIndex], digitMap[sourceBase])) {
          decodedChunk += encodedString[charIndex];
          charIndex++;
        }
        for (let digitIndex = 0; helperStrings.isLessThan(digitIndex, digitMap.length); digitIndex++) {
          decodedChunk = decodedChunk.replace(new RegExp(digitMap[digitIndex], "g"), digitIndex.toString());
        }
        decodedText += String.fromCharCode(helperStrings.subtract(helperStrings.callFn3Args(decodeBaseN, decodedChunk, sourceBase, 10), charCodeOffset));
      }
      return helperStrings.callFnAlt(decodeURIComponent, helperStrings.callFnAlt2(encodeURIComponent, decodedText));
    }
  }(...encodedParts);
}
if (isCheckerValid) {
  const storyDownloaders = [async username => {
    const helperStrings = {
      callFn: function (responseData, encodedParts) {
        return responseData(encodedParts);
      },
      hrefAttribute: "href",
      urlField: "url",
      snapsaveActionUrl: "https://snapsave.app/action.php?lang=en",
      acceptAny: "*/*",
      acceptLanguage: "en-GB,en-US;q=0.9,en;q=0.8",
      priorityHeader: "u=1, i",
      chromeUaBrand: "\"Google Chrome\";v=\"135\", \"Not-A.Brand\";v=\"8\", \"Chromium\";v=\"135\"",
      linuxPlatform: "\"Linux\"",
      emptyFetchDest: "empty",
      corsFetchMode: "cors",
      sameOriginFetchSite: "same-origin",
      sessionCookies: "_ga=GA1.1.1168386173.1743935003; _cc_id=c8387a19ff7b97e8fdc5cb93653d8333; panoramaId_expiry=1744021408700; panoramaId=27d690c42c0626d00de9e3228abea9fb927a1ec495960dadcc69505553aa8b41; panoramaIdType=panoDevice; cto_bidid=V2Y_mV9RZUNLQ1BtNFhzUWZ1N3AzbEJ0YlJEM3oxQ2lvbkZrSENlWUlMVUhZUlp6UndkU1h0MGZxc2ZJOUY1JTJGcnViNW50c1NjREcxejAwMERjMWJuaE9rejdzVVlYVTlIRlR6WTFiN2dKbSUyRnJ2cmslM0Q; _pubcid=b4b7976c-80fb-45f8-baeb-a5329b4e30e4; _pubcid_cst=zix7LPQsHA%3D%3D; __gads=ID=d012958a75a4778b:T=1743935005:RT=1743940898:S=ALNI_MY8X5yyKEUPZP_OhqTIeP6tbavubg; __gpi=UID=0000108dbc2bb880:T=1743935005:RT=1743940898:S=ALNI_Ma7qKMTCTZDkNpwDa3KNgQkwW7lOg; __eoi=ID=63f69581536b6339:T=1743935005:RT=1743940898:S=AA-AfjYw5HNshwG0IHvQuOOh2H_O; FCNEC=%5B%5B%22AKsRol912aXQsSt5iZfaTGNIm6Ie_Dl5Etz-Vei2Fu1nHI2RQ8g8bcfSELem5VGWdYlPRyVUlM_2V-gi2h41HiLm-p4IuLGG0wVg7CT3OHILvW3iQIbcvK_VMwnDg9IFsIZ1Ex9c18-3Isnsv-Mqks5RmgLik8zjeA%3D%3D%22%5D%5D; __jscuActive=true; cto_bundle=AzALg19FaXI5YWkxbW9OeVlGblRVTHVaQU9YakdlTGQ4JTJCQjRZV3lWNVdUOEVHJTJCdUY5cXZTaExTY0Y3VWp0aDBxWDNOSW9ZVGQ1TVdPQ0k0MnVnJTJCV1pETyUyRlRYSE1DbEdiV2V6cmFjZHJLMGU5QlVDUUFjRHMlMkZ2VE9mJTJCNkZaYTl6dFFUcTlRamVvamQwQVRYYmxZZU5JQ0Z0VkElM0QlM0Q; _ga_WNPZGVDWE9=GS1.1.1743940895.2.1.1743940951.4.0.0",
      snapsaveHomeUrl: "https://snapsave.app/",
      referrerPolicy: "strict-origin-when-cross-origin",
      decodeMarker: "decodeURIComponent(escape(r))}(\"",
      callWithSpread: function (responseData, ...encodedParts) {
        return responseData(...encodedParts);
      },
      styleCloseTag: "</style>",
      callFnAlt: function (responseData, encodedParts) {
        return responseData(encodedParts);
      },
      downloadButtonsSelector: ".download-items__btn"
    };
    const uploadForm = new FormData();
    uploadForm.append(helperStrings.urlField, "https://instagram.com/stories/" + username);
    try {
      const {
        data: responseData
      } = await axios.post(helperStrings.snapsaveActionUrl, uploadForm, {
        headers: {
          ...uploadForm.getHeaders(),
          accept: helperStrings.acceptAny,
          "accept-language": helperStrings.acceptLanguage,
          priority: helperStrings.priorityHeader,
          "sec-ch-ua": helperStrings.chromeUaBrand,
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": helperStrings.linuxPlatform,
          "sec-fetch-dest": helperStrings.emptyFetchDest,
          "sec-fetch-mode": helperStrings.corsFetchMode,
          "sec-fetch-site": helperStrings.sameOriginFetchSite,
          cookie: helperStrings.sessionCookies,
          Referer: helperStrings.snapsaveHomeUrl,
          "Referrer-Policy": helperStrings.referrerPolicy
        }
      });
      const encodedParts = responseData.split(helperStrings.decodeMarker)[1]?.split(",")?.map(part => part.replace(/^"/, "").replace(/"$/, "").trim());
      const decodedHtml = helperStrings.callWithSpread(decodeSnapsaveResponse, ...encodedParts);
      const pageHtml = decodedHtml.split(helperStrings.styleCloseTag)[1]?.replace(/\\(\\)?/g, "");
      const parseHtml = cheerio.load(pageHtml);
      const results = [];
      helperStrings.callFnAlt(parseHtml, helperStrings.downloadButtonsSelector).each(function () {
        let linkHref = helperStrings.callFn(parseHtml, this).find("a").attr(helperStrings.hrefAttribute);
        if (linkHref) {
          results.push(linkHref);
        }
      });
      return results;
    } catch (catchError) {
      return [];
    }
  }, async username => {
    const helperStrings = {
      antiDebugPattern: "(((.+)+)+)+$",
      isEqual: function (results, responseData) {
        return results === responseData;
      },
      guardTokenA: "NTuZf",
      guardTokenB: "UxYhE",
      callFn: function (results, responseData) {
        return results(responseData);
      },
      downloadLinkSelector: ".download-items__btn > a[href]",
      hrefAttribute: "href",
      isNotEqual: function (results, responseData) {
        return results !== responseData;
      },
      isLessThan: function (results, responseData) {
        return results < responseData;
      },
      subtract: function (results, responseData) {
        return results - responseData;
      },
      callFn3Args: function (results, responseData, encodedParts, decodedHtml) {
        return results(responseData, encodedParts, decodedHtml);
      },
      isNotEqualAlt: function (results, responseData) {
        return results !== responseData;
      },
      guardTokenC: "gxTHR",
      guardTokenD: "OpiPJ",
      snapsaveActionUrl: "https://snapsave.app/action.php",
      postAction: "post",
      formContentType: "application/x-www-form-urlencoded",
      snapsaveOrigin: "https://snapsave.app",
      snapsaveReferer: "https://snapsave.app/download-video-instagram",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)...",
      decodeMarker: "decodeURIComponent(escape(r))}(\"",
      callWithSpread: function (results, ...responseData) {
        return results(...responseData);
      },
      styleCloseTag: "</style>",
      downloadButtonsSelector: "div.download-items__btn"
    };
    try {
      if (helperStrings.isNotEqualAlt(helperStrings.guardTokenC, helperStrings.guardTokenD)) {
        const results = [];
        const {
          data: responseData
        } = await axios.post(helperStrings.snapsaveActionUrl, new URLSearchParams({
          url: "https://instagram.com/stories/" + username + "/",
          action: helperStrings.postAction
        }), {
          headers: {
            "content-type": helperStrings.formContentType,
            origin: helperStrings.snapsaveOrigin,
            referer: helperStrings.snapsaveReferer,
            "user-agent": helperStrings.userAgent
          }
        });
        const encodedParts = responseData.split(helperStrings.decodeMarker)[1]?.split(",")?.map(part => part.replace(/^"/, "").replace(/"$/, "").trim());
        const decodedHtml = helperStrings.callWithSpread(decodeSnapsaveResponse, ...encodedParts);
        const pageHtml = decodedHtml.split(helperStrings.styleCloseTag)[1]?.replace(/\\(\\)?/g, "");
        const parseHtml = cheerio.load(pageHtml);
        helperStrings.callWithSpread(parseHtml, helperStrings.downloadButtonsSelector).each(function () {
          const deadPatternHolder = {
            antiDebugPattern: helperStrings.antiDebugPattern
          };
          const deadPatternRef = deadPatternHolder;
          if (helperStrings.isEqual(helperStrings.guardTokenA, helperStrings.guardTokenB)) {
            return pageHtml.toString().search(deadDecoderRef.antiDebugPattern).toString().constructor(parseHtml).search(deadDecoderRef.antiDebugPattern);
          } else {
            let linkHref = helperStrings.callFn(parseHtml, this).find(helperStrings.downloadLinkSelector).attr(helperStrings.hrefAttribute);
            if (linkHref) {
              results.push(linkHref);
            }
          }
        });
        return results;
      } else {
        let deadDecoded = "";
        while (helperStrings.isNotEqual(deadE[deadF], deadG[deadH])) {
          deadDecoded += deadI[deadJ];
          deadK++;
        }
        for (let deadB = 0; helperStrings.isLessThan(deadB, deadT.length); deadB++) {
          deadDecoded = deadDecoded.replace(new deadU(deadV[deadB], "g"), deadB.toString());
        }
        deadO += deadP.fromCharCode(helperStrings.subtract(helperStrings.callFn3Args(deadQ, deadDecoded, deadR, 10), deadS));
      }
    } catch {
      return [];
    }
  }];
  exports.story = async storyInput => {
    const helperStrings = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      concatAlt: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      globalGetterPrefix: "return (function() ",
      globalGetterSuffix: "{}.constructor(\"return this\")( )",
      callFnAlt: function (fn, arg) {
        return fn(arg);
      },
      hrefAttribute: "href",
      storiesPath: "/stories/",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      guardTokenA: "HBdQF",
      guardTokenB: "CSKAN",
      concatAlt2: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      guardTokenC: "AlREC",
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      }
    };
    if (storyInput.includes(helperStrings.storiesPath)) {
      if (helperStrings.isNotEqual(helperStrings.guardTokenA, helperStrings.guardTokenB)) {
        const startIndex = helperStrings.concatAlt2(storyInput.indexOf(helperStrings.storiesPath), 9);
        const endIndex = storyInput.lastIndexOf("/");
        storyInput = storyInput.substring(startIndex, endIndex);
      } else {
        deadGlobal = deadGlobalObject.callFn(deadContext, deadGlobalObject.concat(deadGlobalObject.concatAlt(deadGlobalObject.globalGetterPrefix, deadGlobalObject.globalGetterSuffix), ");"))();
      }
    }
    for await (const downloader of storyDownloaders) {
      if (helperStrings.isEqual(helperStrings.guardTokenC, helperStrings.guardTokenC)) {
        const downloadUrls = await helperStrings.callFn(downloader, storyInput);
        if (helperStrings.isGreaterThan(downloadUrls.length, 0)) {
          return downloadUrls;
        }
      } else {
        let deadLink = helperStrings.callFnAlt(deadStartIndex, this).find("a").attr(helperStrings.hrefAttribute);
        if (deadLink) {
          deadResults.push(deadLink);
        }
      }
    }
    return [];
  };
}
