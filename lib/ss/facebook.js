const tamperGuardFactory = function () {
  const tamperHelpers = {
    callSpread: function (fn, ...args) {
      return fn(...args);
    },
    styleCloseMarker: "</style>",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    guardTokenA: "dpNeW",
    guardTokenB: "hmyRR"
  };
  let isFirstCall = true;
  return function (context, installCallback) {
    const guardHelpers = {
      callSpread: function (fn, ...args) {
        return tamperHelpers.callSpread(fn, ...args);
      },
      styleCloseMarker: tamperHelpers.styleCloseMarker,
      isNotEqual: function (leftValue, rightValue) {
        return tamperHelpers.isNotEqual(leftValue, rightValue);
      },
      guardTokenA: tamperHelpers.guardTokenA,
      guardTokenB: tamperHelpers.guardTokenB
    };
    const guardedInstaller = isFirstCall ? function () {
      if (guardHelpers.isNotEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenB)) {
        if (installCallback) {
          const installResult = installCallback.apply(context, arguments);
          installCallback = null;
          return installResult;
        }
      } else {
        const deadDecoded = guardHelpers.callSpread(installCallback, ...guardHelpers);
        guardedInstaller = deadDecoded.split(guardHelpers.styleCloseMarker)[1]?.replace(/\\(\\)?/g, "");
      }
    } : function () {};
    isFirstCall = false;
    return guardedInstaller;
  };
}();
const tamperGuardRunner = tamperGuardFactory(this, function () {
  const tamperHelpers = {
    tamperPattern: "(((.+)+)+)+$",
    callFn: function (value, callback) {
      return value(callback);
    },
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenA: "PbYNF",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    concatStrings2: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    multiply: function (leftValue, rightValue) {
      return leftValue * rightValue;
    },
    invokeFn: function (value) {
      return value();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    },
    isEqualCheck: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenB: "Rlbjk",
    guardTokenC: "IixrL"
  };
  const getGlobalObject = function () {
    let globalRef;
    try {
      globalRef = tamperHelpers.callFn(Function, tamperHelpers.concatStrings(tamperHelpers.concatStrings(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"))();
    } catch (globalError) {
      if (tamperHelpers.isEqual(tamperHelpers.guardTokenA, tamperHelpers.guardTokenA)) {
        globalRef = window;
      } else {
        return globalObject.toString().search(tamperHelpers.tamperPattern).toString().constructor(consoleObject).search(tamperHelpers.tamperPattern);
      }
    }
    return globalRef;
  };
  const globalObject = tamperHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [tamperHelpers.logMethod, tamperHelpers.warnMethod, tamperHelpers.infoMethod, tamperHelpers.errorMethod, tamperHelpers.exceptionMethod, tamperHelpers.tableMethod, tamperHelpers.traceMethod];
  for (let methodIndex = 0; tamperHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperHelpers.isEqualCheck(tamperHelpers.guardTokenB, tamperHelpers.guardTokenC)) {
      if (tamperHelpers.isNotEqual(-1, deadHaystack.indexOf(deadNeedle))) {
        return tamperHelpers.concatStrings2(deadPrefix, tamperHelpers.multiply(deadAlphabet.indexOf(deadChar), deadMath.pow(deadBase, deadExponent)));
      }
    } else {
      const boundConsoleMethod = tamperGuardFactory.constructor.prototype.bind(tamperGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundConsoleMethod;
      boundConsoleMethod.__proto__ = tamperGuardFactory.bind(tamperGuardFactory);
      boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundConsoleMethod;
    }
  }
});
tamperGuardRunner();
const cheerio = require("cheerio");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const {
  default: axios
} = require("axios");
const checkerValue = iChecker();
const gatePassed = checkerValue == gateHash;
if (gatePassed) {
  function decodeEncodedResponse(...encodedParts) {
    const helpers = {
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      guardTokenA: "DfbmE",
      isNotEqualCheck: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      concatStrings: function (leftValue, rightValue) {
        return leftValue + rightValue;
      },
      multiply: function (leftValue, rightValue) {
        return leftValue * rightValue;
      },
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      guardTokenB: "iTepc",
      guardTokenC: "HTXYm",
      base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
      isGreaterThan: function (leftValue, rightValue) {
        return leftValue > rightValue;
      },
      concatStrings2: function (leftValue, rightValue) {
        return leftValue + rightValue;
      },
      modulo: function (leftValue, rightValue) {
        return leftValue % rightValue;
      },
      divide: function (leftValue, rightValue) {
        return leftValue / rightValue;
      },
      subtract: function (leftValue, rightValue) {
        return leftValue - rightValue;
      },
      orDefault: function (leftValue, rightValue) {
        return leftValue || rightValue;
      },
      isLessThan: function (leftValue, rightValue) {
        return leftValue < rightValue;
      },
      callConverter: function (converterFn, value, fromBase, toBase) {
        return converterFn(value, fromBase, toBase);
      },
      callFn: function (value, callback) {
        return value(callback);
      },
      callFn2: function (value, callback) {
        return value(callback);
      }
    };
    function convertBase(encodedValue, fromBase, toBase) {
      if (helpers.isEqual(helpers.guardTokenB, helpers.guardTokenC)) {
        convertBase = encodedValue;
      } else {
        const alphabetChars = helpers.base64Alphabet.split("");
        const fromAlphabet = alphabetChars.slice(0, fromBase);
        const toAlphabet = alphabetChars.slice(0, toBase);
        let numericValue = encodedValue.split("").reverse().reduce(function (accumulator, char, position) {
          if (helpers.isNotEqual(helpers.guardTokenA, helpers.guardTokenA)) {
            return [];
          } else if (helpers.isNotEqualCheck(-1, fromAlphabet.indexOf(char))) {
            return helpers.concatStrings(accumulator, helpers.multiply(fromAlphabet.indexOf(char), Math.pow(fromBase, position)));
          }
        }, 0);
        let convertedString = "";
        while (helpers.isGreaterThan(numericValue, 0)) {
          convertedString = helpers.concatStrings2(toAlphabet[helpers.modulo(numericValue, toBase)], convertedString);
          numericValue = helpers.divide(helpers.subtract(numericValue, helpers.modulo(numericValue, toBase)), toBase);
        }
        return helpers.orDefault(convertedString, "0");
      }
    }
    return function (encodedString, unusedSecondArg, charMap, charCodeOffset, radix, decodedOutput) {
      decodedOutput = "";
      for (let charIndex = 0, stringLength = encodedString.length; helpers.isLessThan(charIndex, stringLength); charIndex++) {
        let tokenText = "";
        while (helpers.isNotEqual(encodedString[charIndex], charMap[radix])) {
          tokenText += encodedString[charIndex];
          charIndex++;
        }
        for (let digitIndex = 0; helpers.isLessThan(digitIndex, charMap.length); digitIndex++) {
          tokenText = tokenText.replace(new RegExp(charMap[digitIndex], "g"), digitIndex.toString());
        }
        decodedOutput += String.fromCharCode(helpers.subtract(helpers.callConverter(convertBase, tokenText, radix, 10), charCodeOffset));
      }
      return helpers.callFn(decodeURIComponent, helpers.callFn2(encodeURIComponent, decodedOutput));
    }(...encodedParts);
  }
  const providers = {
    fget: async videoUrl => {
      const helpers = {
        callFn: function (value, callback) {
          return value(callback);
        },
        hrefAttr: "href",
        callFn2: function (value, callback) {
          return value(callback);
        },
        classAttr: "class",
        isLessThan: function (leftValue, rightValue) {
          return leftValue < rightValue;
        },
        isNotEqual: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        isLessThan2: function (leftValue, rightValue) {
          return leftValue < rightValue;
        },
        subtract: function (leftValue, rightValue) {
          return leftValue - rightValue;
        },
        callConverter: function (converterFn, value, fromBase, toBase) {
          return converterFn(value, fromBase, toBase);
        },
        localeParam: "locale",
        fgetProcessUrl: "https://fget.io/process",
        acceptAny: "*/*",
        formContentType: "application/x-www-form-urlencoded",
        fgetBaseUrl: "https://fget.io/",
        trueFlag: "true",
        targetHeader: "target",
        formTrigger: "form",
        chromeUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        callFn3: function (value, callback) {
          return value(callback);
        },
        downloadResultSelector: "a[class*=\"download-result\"]",
        isEqual: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        guardTokenA: "QFsdJ",
        guardTokenB: "JgxAy",
        dataIdAttr: "data-id",
        callFn4: function (value, callback) {
          return value(callback);
        },
        andValues: function (leftValue, rightValue) {
          return leftValue && rightValue;
        },
        guardTokenC: "QzEGW",
        guardTokenD: "tkzlj",
        base64Encoding: "base64",
        mp3ConvertUrl: "https://r.ssstik.top/fb_mp3.sh",
        concatStrings: function (leftValue, rightValue) {
          return leftValue + rightValue;
        },
        urlParam: "url=",
        formContentTypeUtf8: "application/x-www-form-urlencoded; charset=UTF-8",
        fgetOrigin: "https://fget.io",
        fbConvertTarget: "fb_convert",
        redirectHeader: "hx-redirect",
        audioQuality: "Audio",
        guardTokenE: "ZqVCo",
        guardTokenF: "mmwZl"
      };
      try {
        const formParams = new URLSearchParams();
        formParams.append("id", videoUrl);
        formParams.append(helpers.localeParam, "en");
        const fgetResponse = await axios.post(helpers.fgetProcessUrl, formParams, {
          headers: {
            accept: helpers.acceptAny,
            "content-type": helpers.formContentType,
            "hx-current-url": helpers.fgetBaseUrl,
            "hx-request": helpers.trueFlag,
            "hx-target": helpers.targetHeader,
            "hx-trigger": helpers.formTrigger,
            referer: helpers.fgetBaseUrl,
            "user-agent": helpers.chromeUserAgent
          }
        });
        const cheerioRoot = cheerio.load(fgetResponse.data);
        const downloadLinks = [];
        let mp3Element;
        helpers.callFn3(cheerioRoot, helpers.downloadResultSelector).each((rowIndex, rowElement) => {
          const linkHref = helpers.callFn(cheerioRoot, rowElement).attr(helpers.hrefAttr);
          const linkClass = helpers.callFn2(cheerioRoot, rowElement).attr(helpers.classAttr) || "";
          if (linkHref && /^https?:\/\//.test(linkHref)) {
            if (/\bhd\b/.test(linkClass)) {
              downloadLinks.push({
                url: linkHref,
                quality: "HD"
              });
            } else if (/\bsd\b/.test(linkClass)) {
              downloadLinks.push({
                url: linkHref,
                quality: "SD"
              });
            } else if (/\bmp3\b/.test(linkClass)) {
              mp3Element = rowElement;
            }
          }
        });
        if (mp3Element) {
          try {
            if (helpers.isEqual(helpers.guardTokenA, helpers.guardTokenB)) {
              deadOutput = "";
              for (let deadCharIndex = 0, deadLength = deadEncoded.length; helpers.isLessThan(deadCharIndex, deadLength); deadCharIndex++) {
                let deadTokenText = "";
                while (helpers.isNotEqual(deadCharMap[deadCharIndex], deadRadix[deadOffset])) {
                  deadTokenText += deadChars[deadCharIndex];
                  deadCharIndex++;
                }
                for (let deadDigitIndex = 0; helpers.isLessThan2(deadDigitIndex, deadAlphabet.length); deadDigitIndex++) {
                  deadTokenText = deadTokenText.replace(new deadRegExp(deadMap[deadDigitIndex], "g"), deadDigitIndex.toString());
                }
                deadDecoded += deadString.fromCharCode(helpers.subtract(helpers.callConverter(deadConverter, deadTokenText, deadBase, 10), deadOffset2));
              }
              return helpers.callFn2(deadFn, helpers.callFn2(deadFn2, deadArg));
            } else {
              const dataId = helpers.callFn3(cheerioRoot, mp3Element).attr(helpers.dataIdAttr);
              const videoUrl = helpers.callFn4(cheerioRoot, mp3Element).attr(helpers.hrefAttr);
              if (helpers.andValues(dataId, videoUrl)) {
                if (helpers.isNotEqual(helpers.guardTokenC, helpers.guardTokenD)) {
                  const mp3Payload = {
                    id: dataId,
                    video: videoUrl
                  };
                  const base64Payload = Buffer.from(JSON.stringify(mp3Payload)).toString(helpers.base64Encoding);
                  const audioUrl = (await axios.post(helpers.mp3ConvertUrl, helpers.concatStrings(helpers.urlParam, helpers.callFn3(encodeURIComponent, base64Payload)), {
                    headers: {
                      accept: helpers.acceptAny,
                      "content-type": helpers.formContentTypeUtf8,
                      "hx-current-url": helpers.fgetOrigin,
                      "hx-request": helpers.trueFlag,
                      "hx-target": helpers.fbConvertTarget,
                      "hx-trigger": helpers.fbConvertTarget,
                      origin: helpers.fgetOrigin,
                      referer: helpers.fgetBaseUrl,
                      "user-agent": helpers.chromeUserAgent
                    },
                    timeout: 30000,
                    validateStatus: () => true
                  })).headers[helpers.redirectHeader];
                  if (audioUrl) {
                    downloadLinks.push({
                      url: audioUrl,
                      quality: helpers.audioQuality
                    });
                  }
                } else if (fgetResponse) {
                  const deadResult = deadTarget.apply(dataId, arguments);
                  deadFlag = null;
                  return deadResult;
                }
              }
            }
          } catch (mp3Error) {}
        }
        return downloadLinks;
      } catch (requestError) {
        if (helpers.isEqual(helpers.guardTokenE, helpers.guardTokenF)) {
          return [];
        } else {
          return [];
        }
      }
    },
    fbdown: async videoUrl => {
      const helpers = {
        callFn: function (value, callback) {
          return value(callback);
        },
        linkSelector: "a[href]",
        hrefAttr: "href",
        callFn2: function (value, callback) {
          return value(callback);
        },
        classAttr: "class",
        isNotEqual: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        guardTokenA: "VuHWn",
        callFn3: function (value, callback) {
          return value(callback);
        },
        isLessThan: function (leftValue, rightValue) {
          return leftValue < rightValue;
        },
        downloadLinkSelector: "a.download-link-fb",
        isNotEqualCheck: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        guardTokenB: "EUGLY",
        fbdownHomeUrl: "https://fbdown.to/",
        chromeUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        orDefault: function (leftValue, rightValue) {
          return leftValue || rightValue;
        },
        callFn4: function (value, callback) {
          return value(callback);
        },
        ajaxSearchUrl: "https://fbdown.to/api/ajaxSearch",
        acceptAny: "*/*",
        formContentTypeUtf8: "application/x-www-form-urlencoded; charset=UTF-8",
        xmlHttpRequest: "XMLHttpRequest",
        isNotEqualCheck2: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        tableRowSelector: "table tr",
        isEqual: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        guardTokenC: "UiMiW"
      };
      try {
        if (helpers.isNotEqualCheck(helpers.guardTokenB, helpers.guardTokenB)) {
          const deadRowCells = helpers.callFn(helpers, this).find("td");
          if (/tidak|no/i.test(deadRowCells.eq(1).text())) {
            const deadQuality = deadRowCells.eq(0).text().split("(")?.[0]?.trim();
            const deadUrl = deadRowCells.eq(2).find(helpers.linkSelector).attr(helpers.hrefAttr);
            if (deadUrl) {
              deadResults.push({
                quality: deadQuality,
                url: deadUrl
              });
            }
          }
        } else {
          const homeResponse = await axios.get(helpers.fbdownHomeUrl, {
            headers: {
              "user-agent": helpers.chromeUserAgent
            }
          });
          const tokenMatch = homeResponse.data.match(/k_token\s*=\s*['"]([a-f0-9]{32,})['"]/);
          const expiryMatch = homeResponse.data.match(/k_exp\s*=\s*['"](\d{10})['"]/);
          if (helpers.orDefault(!tokenMatch, !expiryMatch)) {
            return [];
          }
          const tokenValue = tokenMatch[1];
          const searchBody = "k_exp=" + expiryMatch[1] + "&k_token=" + tokenValue + "&p=home&q=" + helpers.callFn4(encodeURIComponent, videoUrl) + "&lang=en&v=v2&w=";
          const searchResponse = await axios.post(helpers.ajaxSearchUrl, searchBody, {
            headers: {
              accept: helpers.acceptAny,
              "content-type": helpers.formContentTypeUtf8,
              "x-requested-with": helpers.xmlHttpRequest,
              referer: helpers.fbdownHomeUrl,
              "user-agent": helpers.chromeUserAgent
            }
          });
          if (!searchResponse.data || helpers.isNotEqualCheck2("ok", searchResponse.data.status) || !searchResponse.data.data) {
            return [];
          }
          const cheerioRoot = cheerio.load(searchResponse.data.data);
          const downloadLinks = [];
          helpers.callFn(cheerioRoot, helpers.tableRowSelector).each((rowIndex, rowElement) => {
            if (helpers.isNotEqual(helpers.guardTokenA, helpers.guardTokenA)) {
              const deadLinkHref = helpers.callFn2(tokenValue, searchBody).attr(helpers.hrefAttr);
              const deadLinkClass = helpers.callFn(searchResponse, cheerioRoot).attr(helpers.classAttr) || "";
              if (deadLinkHref && /^https?:\/\//.test(deadLinkHref)) {
                if (/\bhd\b/.test(deadLinkClass)) {
                  downloadLinks.push({
                    url: deadLinkHref,
                    quality: "HD"
                  });
                } else if (/\bsd\b/.test(deadLinkClass)) {
                  deadSdList.push({
                    url: deadLinkHref,
                    quality: "SD"
                  });
                } else if (/\bmp3\b/.test(deadLinkClass)) {
                  deadMp3Target = deadMp3Element;
                }
              }
            } else {
              const rowCells = helpers.callFn3(cheerioRoot, rowElement).find("td");
              if (helpers.isLessThan(rowCells.length, 3)) {
                return;
              }
              const qualityText = helpers.callFn2(cheerioRoot, rowCells[0]).text().trim();
              const downloadHref = helpers.callFn(cheerioRoot, rowCells[2]).find(helpers.downloadLinkSelector).first().attr(helpers.hrefAttr);
              if (!downloadHref || !/^https?:\/\//.test(downloadHref)) {
                return;
              }
              let qualityLabel = qualityText;
              if (/HD/i.test(qualityText)) {
                qualityLabel = "HD";
              } else if (/SD/i.test(qualityText)) {
                qualityLabel = "SD";
              }
              downloadLinks.push({
                url: downloadHref,
                quality: qualityLabel
              });
            }
          });
          return downloadLinks;
        }
      } catch (requestError) {
        if (helpers.isEqual(helpers.guardTokenC, helpers.guardTokenC)) {
          return [];
        } else if (deadCondition) {
          const deadResult = deadTarget.apply(deadContext, arguments);
          deadFlag = null;
          return deadResult;
        }
      }
    },
    dl1: async videoUrl => {
      const helpers = {
        isNotEqual: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        concatStrings: function (leftValue, rightValue) {
          return leftValue + rightValue;
        },
        multiply: function (leftValue, rightValue) {
          return leftValue * rightValue;
        },
        base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
        isGreaterThan: function (leftValue, rightValue) {
          return leftValue > rightValue;
        },
        modulo: function (leftValue, rightValue) {
          return leftValue % rightValue;
        },
        divide: function (leftValue, rightValue) {
          return leftValue / rightValue;
        },
        subtract: function (leftValue, rightValue) {
          return leftValue - rightValue;
        },
        orDefault: function (leftValue, rightValue) {
          return leftValue || rightValue;
        },
        callFn: function (value, callback) {
          return value(callback);
        },
        linkSelector: "a[href]",
        hrefAttr: "href",
        isLessThan: function (leftValue, rightValue) {
          return leftValue < rightValue;
        },
        callFn2: function (value, callback) {
          return value(callback);
        },
        downloadLinkSelector: "a.download-link-fb",
        isNotEqualCheck: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        guardTokenA: "zCesF",
        guardTokenB: "UPWtx",
        langParam: "lang",
        urlParam: "url",
        snapsaveApiUrl: "https://snapsave.app/action.php",
        acceptHeader: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
        acceptEncoding: "gzip, deflate, br",
        acceptLanguage: "en-US,en;q=0.9",
        formContentType: "application/x-www-form-urlencoded",
        snapsaveOrigin: "https://snapsave.app",
        snapsaveReferer: "https://snapsave.app/",
        chromeUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/96.0.4664.110 Safari/537.36",
        decoderPrefix: "decodeURIComponent(escape(r))}(\"",
        isEqual: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        guardTokenC: "nJolZ",
        guardTokenD: "SYinZ",
        styleCloseMarker: "</style>",
        isEqualLoose: function (leftValue, rightValue) {
          return leftValue == rightValue;
        },
        stringType: "string",
        qualityTableSelector: "table.table > tbody > tr"
      };
      try {
        if (helpers.isNotEqualCheck(helpers.guardTokenA, helpers.guardTokenB)) {
          const formParams = new URLSearchParams();
          formParams.append(helpers.langParam, "en");
          formParams.append(helpers.urlParam, helpers.callFn2(encodeURI, videoUrl));
          const responseData = (await axios.post(helpers.snapsaveApiUrl, formParams, {
            headers: {
              accept: helpers.acceptHeader,
              "accept-encoding": helpers.acceptEncoding,
              "accept-language": helpers.acceptLanguage,
              "content-type": helpers.formContentType,
              origin: helpers.snapsaveOrigin,
              referer: helpers.snapsaveReferer,
              "user-agent": helpers.chromeUserAgent
            }
          })).data;
          const encodedParts = responseData.split(helpers.decoderPrefix)[1]?.split(",")?.map(partText => partText.replace(/^"/, "").replace(/"$/, "").trim());
          let decodedHtml;
          if (Array.isArray(encodedParts) && helpers.isEqual(6, encodedParts.length)) {
            if (helpers.isEqual(helpers.guardTokenC, helpers.guardTokenD)) {
              const deadConverters = {
                isNotEqual: function (leftValue, rightValue) {
                  return helpers.isNotEqual(leftValue, rightValue);
                },
                concatStrings: function (leftValue, rightValue) {
                  return helpers.concatStrings(leftValue, rightValue);
                },
                multiply: function (leftValue, rightValue) {
                  return helpers.multiply(leftValue, rightValue);
                }
              };
              const deadAlphabet = helpers.base64Alphabet.split("");
              const deadFromAlphabet = deadAlphabet.slice(0, deadFromBase);
              const deadToAlphabet = deadAlphabet.slice(0, deadToBase);
              let deadNumericValue = deadConverters.split("").reverse().reduce(function (deadAccumulator, deadChar, deadPosition) {
                if (deadConverters.isNotEqual(-1, deadFromAlphabet.indexOf(deadChar))) {
                  return deadConverters.concatStrings(deadAccumulator, deadConverters.multiply(deadFromAlphabet.indexOf(deadChar), deadAlphabet.pow(deadFromAlphabet, deadPosition)));
                }
              }, 0);
              let deadConvertedString = "";
              while (helpers.isGreaterThan(deadNumericValue, 0)) {
                deadConvertedString = helpers.concatStrings(deadToAlphabet[helpers.modulo(deadNumericValue, deadToAlphabet)], deadConvertedString);
                deadNumericValue = helpers.divide(helpers.subtract(deadNumericValue, helpers.modulo(deadNumericValue, deadNumericValue)), deadConvertedString);
              }
              return helpers.orDefault(deadConvertedString, "0");
            } else {
              const decodedResponse = helpers.callFn2(decodeEncodedResponse, ...encodedParts);
              decodedHtml = decodedResponse.split(helpers.styleCloseMarker)[1]?.replace(/\\(\\)?/g, "");
            }
          } else {
            decodedHtml = (helpers.isEqualLoose(helpers.stringType, typeof responseData) ? JSON.parse(responseData) : responseData)?.data;
          }
          const downloadLinks = [];
          if (!decodedHtml) {
            return downloadLinks;
          }
          const cheerioRoot = cheerio.load(decodedHtml);
          helpers.callFn(cheerioRoot, helpers.qualityTableSelector).each(function () {
            const rowCells = helpers.callFn(cheerioRoot, this).find("td");
            if (/tidak|no/i.test(rowCells.eq(1).text())) {
              const qualityText = rowCells.eq(0).text().split("(")?.[0]?.trim();
              const linkHref = rowCells.eq(2).find(helpers.linkSelector).attr(helpers.hrefAttr);
              if (linkHref) {
                downloadLinks.push({
                  quality: qualityText,
                  url: linkHref
                });
              }
            }
          });
          return downloadLinks;
        } else {
          const deadRowCells = helpers.callFn(deadCheerio, deadHtml).find("td");
          if (helpers.isLessThan(deadRowCells.length, 3)) {
            return;
          }
          const deadQuality = helpers.callFn2(deadFn, deadRowCells[0]).text().trim();
          const deadUrl = helpers.callFn2(deadFn2, deadRowCells[2]).find(helpers.downloadLinkSelector).first().attr(helpers.hrefAttr);
          if (!deadUrl || !/^https?:\/\//.test(deadUrl)) {
            return;
          }
          let deadQualityLabel = deadQuality;
          if (/HD/i.test(deadQuality)) {
            deadQualityLabel = "HD";
          } else if (/SD/i.test(deadQuality)) {
            deadQualityLabel = "SD";
          }
          deadResults.push({
            url: deadUrl,
            quality: deadQualityLabel
          });
        }
      } catch (requestError) {
        return [];
      }
    }
  };
  exports.facebook = async videoUrl => {
    const helpers = {
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      isLessThan: function (leftValue, rightValue) {
        return leftValue < rightValue;
      },
      subtract: function (leftValue, rightValue) {
        return leftValue - rightValue;
      },
      callConverter: function (converterFn, value, fromBase, toBase) {
        return converterFn(value, fromBase, toBase);
      },
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      guardTokenA: "GNAvV",
      guardTokenB: "bfWeX",
      isGreaterThan: function (leftValue, rightValue) {
        return leftValue > rightValue;
      },
      guardTokenC: "HrrnF"
    };
    let downloadLinks = [];
    for (const providerName in providers) {
      if (helpers.isEqual(helpers.guardTokenA, helpers.guardTokenB)) {
        let deadDecoded = "";
        while (helpers.isNotEqual(deadChars[deadIndex], deadMap[deadKey])) {
          deadDecoded += deadAlphabet[deadPos];
          deadCounter++;
        }
        for (let deadIndex2 = 0; helpers.isLessThan(deadIndex2, deadEncoded.length); deadIndex2++) {
          deadDecoded = deadDecoded.replace(new deadRegExp(deadMap2[deadIndex2], "g"), deadIndex2.toString());
        }
        deadOutput += deadString.fromCharCode(helpers.subtract(helpers.callConverter(deadConverter, deadDecoded, deadBase, 10), deadOffset));
      } else {
        const providerResults = await providers[providerName](videoUrl);
        if (helpers.isGreaterThan(providerResults.length, 0)) {
          if (helpers.isNotEqual(helpers.guardTokenC, helpers.guardTokenC)) {
            const deadGuard = deadFlag ? function () {
              if (deadGuard) {
                const deadResult = deadTarget.apply(deadContext, arguments);
                deadFlag2 = null;
                return deadResult;
              }
            } : function () {};
            deadFirstCall = false;
            return deadGuard;
          } else {
            downloadLinks = providerResults;
            break;
          }
        }
      }
    }
    return downloadLinks;
  };
}
