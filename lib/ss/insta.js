const tamperGuardFactory = function () {
  const tamperHelpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    hrefAttr: "href",
    httpPrefix: "http",
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardToken: "cjHry"
  };
  let isFirstCall = true;
  return function (context, installCallback) {
    const guardHelpers = {
      callFn: function (value, callback) {
        return tamperHelpers.callFn(value, callback);
      },
      hrefAttr: tamperHelpers.hrefAttr,
      httpPrefix: tamperHelpers.httpPrefix
    };
    if (tamperHelpers.isEqual(tamperHelpers.guardToken, tamperHelpers.guardToken)) {
      const guardedInstaller = isFirstCall ? function () {
        if (installCallback) {
          const installResult = installCallback.apply(context, arguments);
          installCallback = null;
          return installResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardedInstaller;
    } else {
      const deadLinkHref = guardHelpers.callFn(context, this).attr(guardHelpers.hrefAttr);
      if (deadLinkHref && deadLinkHref.startsWith(guardHelpers.httpPrefix)) {
        installCallback.push(deadLinkHref);
      }
    }
  };
}();
const tamperGuardRunner = tamperGuardFactory(this, function () {
  const tamperHelpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    guardTokenA: "ijiQv",
    guardTokenB: "YZWdp",
    guardTokenC: "KOSJR",
    guardTokenD: "fHXDs",
    concatStrings2: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    concatStrings3: function (leftValue, rightValue) {
      return leftValue + rightValue;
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
    guardTokenE: "JJhwJ",
    guardTokenF: "WNjkm"
  };
  const getGlobalObject = function () {
    if (tamperHelpers.isNotEqual(tamperHelpers.guardTokenA, tamperHelpers.guardTokenB)) {
      let globalRef;
      try {
        if (tamperHelpers.isNotEqual(tamperHelpers.guardTokenC, tamperHelpers.guardTokenD)) {
          globalRef = tamperHelpers.callFn(Function, tamperHelpers.concatStrings2(tamperHelpers.concatStrings3(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"))();
        } else {
          let deadGlobalFn;
          try {
            deadGlobalFn = tamperHelpers.callFn(deadGlobalTarget, tamperHelpers.concatStrings(tamperHelpers.concatStrings(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"))();
          } catch (deadGlobalError) {
            deadGlobalFn = deadGlobalValue;
          }
          return deadGlobalFn;
        }
      } catch (globalError) {
        globalRef = window;
      }
      return globalRef;
    } else {
      return [];
    }
  };
  const globalObject = tamperHelpers.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [tamperHelpers.logMethod, tamperHelpers.warnMethod, tamperHelpers.infoMethod, tamperHelpers.errorMethod, tamperHelpers.exceptionMethod, tamperHelpers.tableMethod, tamperHelpers.traceMethod];
  for (let methodIndex = 0; tamperHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperHelpers.isNotEqual(tamperHelpers.guardTokenE, tamperHelpers.guardTokenF)) {
      const boundConsoleMethod = tamperGuardFactory.constructor.prototype.bind(tamperGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundConsoleMethod;
      boundConsoleMethod.__proto__ = tamperGuardFactory.bind(tamperGuardFactory);
      boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundConsoleMethod;
    } else {
      const deadGuard = deadGuardFlag ? function () {
        if (deadGuard) {
          const deadResult = deadTarget.apply(deadContext, arguments);
          deadFlag = null;
          return deadResult;
        }
      } : function () {};
      deadFirstCall = false;
      return deadGuard;
    }
  }
});
tamperGuardRunner();
const cheerio = require("cheerio");
const {
  default: axios
} = require("axios");
const cryptoJs = require("crypto-js");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue == gateHash;
if (gatePassed) {
  const aesEncryptionKey = "qwertyuioplkjhgf";
  function encryptRequestUrl(plainUrl) {
    const aesKeyBytes = cryptoJs.enc.Utf8.parse(aesEncryptionKey);
    const urlBytes = cryptoJs.enc.Utf8.parse(plainUrl);
    return cryptoJs.AES.encrypt(urlBytes, aesKeyBytes, {
      mode: cryptoJs.mode.ECB,
      padding: cryptoJs.pad.Pkcs7
    }).ciphertext.toString(cryptoJs.enc.Hex);
  }
  function decodeEncodedResponse(...encodedParts) {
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
      isLessThan: function (leftValue, rightValue) {
        return leftValue < rightValue;
      },
      isNotEqualCheck: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      isLessThanCheck: function (leftValue, rightValue) {
        return leftValue < rightValue;
      },
      callConverter: function (converterFn, value, fromBase, toBase) {
        return converterFn(value, fromBase, toBase);
      },
      callFn: function (value, callback) {
        return value(callback);
      }
    };
    function convertBase(encodedValue, fromBase, toBase) {
      const converters = {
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
      const alphabetChars = helpers.base64Alphabet.split("");
      const fromAlphabet = alphabetChars.slice(0, fromBase);
      const toAlphabet = alphabetChars.slice(0, toBase);
      let numericValue = encodedValue.split("").reverse().reduce(function (accumulator, char, position) {
        if (converters.isNotEqual(-1, fromAlphabet.indexOf(char))) {
          return converters.concatStrings(accumulator, converters.multiply(fromAlphabet.indexOf(char), Math.pow(fromBase, position)));
        }
      }, 0);
      let convertedString = "";
      while (helpers.isGreaterThan(numericValue, 0)) {
        convertedString = helpers.concatStrings(toAlphabet[helpers.modulo(numericValue, toBase)], convertedString);
        numericValue = helpers.divide(helpers.subtract(numericValue, helpers.modulo(numericValue, toBase)), toBase);
      }
      return helpers.orDefault(convertedString, "0");
    }
    return function (encodedString, unusedSecondArg, charMap, charCodeOffset, radix, decodedOutput) {
      decodedOutput = "";
      for (let charIndex = 0, stringLength = encodedString.length; helpers.isLessThan(charIndex, stringLength); charIndex++) {
        let tokenText = "";
        while (helpers.isNotEqualCheck(encodedString[charIndex], charMap[radix])) {
          tokenText += encodedString[charIndex];
          charIndex++;
        }
        for (let digitIndex = 0; helpers.isLessThanCheck(digitIndex, charMap.length); digitIndex++) {
          tokenText = tokenText.replace(new RegExp(charMap[digitIndex], "g"), digitIndex.toString());
        }
        decodedOutput += String.fromCharCode(helpers.subtract(helpers.callConverter(convertBase, tokenText, radix, 10), charCodeOffset));
      }
      return helpers.callFn(decodeURIComponent, helpers.callFn(encodeURIComponent, decodedOutput));
    }(...encodedParts);
  }
  const downloaders = {
    dl13: async mediaUrl => {
      const helpers = {
        videodropperApiUrl: "https://api.videodropper.app/allinone",
        acceptAny: "*/*",
        acceptLanguage: "en-GB,en;q=0.9",
        priority: "u=1, i",
        chromeBrand: "\"Not)A;Brand\";v=\"99\", \"Google Chrome\";v=\"127\", \"Chromium\";v=\"127\"",
        linuxPlatform: "\"Linux\"",
        emptyFetchDest: "empty",
        corsMode: "cors",
        crossSite: "cross-site",
        callFn: function (value, callback) {
          return value(callback);
        },
        refererUrl: "https://instavideosave.net/",
        referrerPolicy: "strict-origin-when-cross-origin",
        hasKey: function (key, container) {
          return key in container;
        },
        imageKey: "image",
        hasKey2: function (key, container) {
          return key in container;
        },
        videoKey: "video"
      };
      try {
        const {
          data: responseData
        } = await axios.get(helpers.videodropperApiUrl, {
          headers: {
            accept: helpers.acceptAny,
            "accept-language": helpers.acceptLanguage,
            priority: helpers.priority,
            "sec-ch-ua": helpers.chromeBrand,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": helpers.linuxPlatform,
            "sec-fetch-dest": helpers.emptyFetchDest,
            "sec-fetch-mode": helpers.corsMode,
            "sec-fetch-site": helpers.crossSite,
            url: helpers.callFn(encryptRequestUrl, mediaUrl),
            Referer: helpers.refererUrl,
            "Referrer-Policy": helpers.referrerPolicy
          }
        });
        const mediaUrls = [];
        if (helpers.hasKey(helpers.imageKey, responseData)) {
          for (const imageUrl of responseData.image) {
            mediaUrls.push(imageUrl);
          }
        }
        if (helpers.hasKey2(helpers.videoKey, responseData)) {
          for (const videoEntry of responseData.video) {
            mediaUrls.push(videoEntry.video);
          }
        }
        return mediaUrls;
      } catch (requestError) {
        return [];
      }
    },
    dl1: async mediaUrl => {
      const helpers = {
        callFn: function (value, callback) {
          return value(callback);
        },
        downloadButtonSelector: ".download-items__btn > a[href]",
        hrefAttr: "href",
        urlParam: "url",
        actionParam: "action",
        postAction: "post",
        snapsaveApiUrl: "https://snapsave.app/action.php?lang=en",
        formContentType: "application/x-www-form-urlencoded",
        snapsaveOrigin: "https://snapsave.app",
        snapsaveReferer: "https://snapsave.app/",
        chromeUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.93 Safari/537.36",
        callSpread: function (fn, ...args) {
          return fn(...args);
        },
        scriptEndMarker: "))</script>",
        decoderPrefix: "decodeURIComponent(escape(r))}(",
        downloadSectionMarker: "(\"download-section\").innerHTML = \"",
        removeInputMarker: "\"; parent.document.getElementById(\"inputData\").remove();",
        sectionStartMarker: "</style><section class=\\\"section\\\">",
        sectionEndMarker: "</section>",
        downloadItemsSelector: "div.download-items__btn"
      };
      try {
        const mediaUrls = [];
        const formParams = new URLSearchParams();
        formParams.append(helpers.urlParam, mediaUrl);
        formParams.append(helpers.actionParam, helpers.postAction);
        const {
          data: responseData
        } = await axios.post(helpers.snapsaveApiUrl, formParams, {
          headers: {
            "content-type": helpers.formContentType,
            origin: helpers.snapsaveOrigin,
            referer: helpers.snapsaveReferer,
            "user-agent": helpers.chromeUserAgent
          }
        });
        const decodedHtml = helpers.callSpread(decodeEncodedResponse, ...responseData.split(helpers.scriptEndMarker)[0].split(helpers.decoderPrefix)[1].split(",").map(encodedPart => encodedPart.replace(/^"/, "").replace(/"$/, "").trim()));
        const downloadSectionHtml = decodedHtml.split(helpers.downloadSectionMarker)[1]?.split(helpers.removeInputMarker)[0]?.split(helpers.sectionStartMarker)[1]?.split(helpers.sectionEndMarker)[0]?.replace(/\\(\\)?/g, "") || "";
        const cheerioRoot = cheerio.load(downloadSectionHtml);
        helpers.callFn(cheerioRoot, helpers.downloadItemsSelector).each(function () {
          let mediaHref = helpers.callFn(cheerioRoot, this).find(helpers.downloadButtonSelector).attr(helpers.hrefAttr);
          if (mediaHref) {
            mediaUrls.push(mediaHref);
          }
        });
        return mediaUrls;
      } catch (requestError) {
        return [];
      }
    },
    dl2: async mediaUrl => {
      const helpers = {
        callFn: function (leftValue, rightValue) {
          return leftValue(rightValue);
        },
        hrefAttr: "href",
        httpPrefix: "http",
        isNotEqual: function (leftValue, rightValue) {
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
        guardToken: "wGmoK",
        callFn2: function (leftValue, rightValue) {
          return leftValue(rightValue);
        },
        downloadgramApiUrl: "https://api.downloadgram.org/media",
        acceptAny: "*/*",
        acceptLanguage: "en-GB,en;q=0.9",
        noCache: "no-cache",
        formContentType: "application/x-www-form-urlencoded",
        priority: "u=1, i",
        chromeBrand: "\"Chromium\";v=\"146\", \"Not-A.Brand\";v=\"24\", \"Google Chrome\";v=\"146\"",
        windowsPlatform: "\"Windows\"",
        emptyFetchDest: "empty",
        corsMode: "cors",
        sameSite: "same-site",
        downloadgramReferer: "https://downloadgram.org/",
        innerHtmlMarker: "['innerHTML']='",
        downloadMoreMarker: "',downloadMore()",
        callFn3: function (leftValue, rightValue) {
          return leftValue(rightValue);
        }
      };
      try {
        if (helpers.isEqual(helpers.guardToken, helpers.guardToken)) {
          const encodedUrl = helpers.callFn2(encodeURIComponent, mediaUrl);
          const {
            data: responseData
          } = await axios.post(helpers.downloadgramApiUrl, "url=" + encodedUrl + "&v=3&lang=en", {
            headers: {
              accept: helpers.acceptAny,
              "accept-language": helpers.acceptLanguage,
              "cache-control": helpers.noCache,
              "content-type": helpers.formContentType,
              pragma: helpers.noCache,
              priority: helpers.priority,
              "sec-ch-ua": helpers.chromeBrand,
              "sec-ch-ua-mobile": "?0",
              "sec-ch-ua-platform": helpers.windowsPlatform,
              "sec-fetch-dest": helpers.emptyFetchDest,
              "sec-fetch-mode": helpers.corsMode,
              "sec-fetch-site": helpers.sameSite,
              Referer: helpers.downloadgramReferer
            }
          });
          const innerHtml = (responseData.split(helpers.innerHtmlMarker)[1]?.split(helpers.downloadMoreMarker)[0] || "").replace(/\\x20/g, " ").replace(/\\x22/g, "\"").replace(/\\'/g, "'");
          const cheerioRoot = cheerio.load(innerHtml);
          const mediaUrls = [];
          helpers.callFn3(cheerioRoot, "a").each(function () {
            const linkHref = helpers.callFn(cheerioRoot, this).attr(helpers.hrefAttr);
            if (linkHref && linkHref.startsWith(helpers.httpPrefix)) {
              mediaUrls.push(linkHref);
            }
          });
          return mediaUrls;
        } else if (helpers.isNotEqual(-1, deadHaystack.indexOf(deadNeedle))) {
          return helpers.concatStrings(deadPrefix, helpers.multiply(deadAlphabet.indexOf(deadChar), deadMath.pow(deadBase, deadExponent)));
        }
      } catch (requestError) {
        return [];
      }
    },
    dl4: async mediaUrl => {
      const helpers = {
        base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
        isGreaterThan: function (leftValue, rightValue) {
          return leftValue > rightValue;
        },
        concatStrings: function (leftValue, rightValue) {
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
        isNotEqual: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        multiply: function (leftValue, rightValue) {
          return leftValue * rightValue;
        },
        isNotEqualCheck: function (leftValue, rightValue) {
          return leftValue !== rightValue;
        },
        guardTokenA: "XNPAW",
        callFn: function (leftValue, rightValue) {
          return leftValue(rightValue);
        },
        hrefAttr: "href",
        httpPrefix: "http",
        callFn2: function (leftValue, rightValue) {
          return leftValue(rightValue);
        },
        downloadgramAppApiUrl: "https://api.downloadgram.app/media",
        formContentType: "application/x-www-form-urlencoded",
        chromeBrand: "\"Chromium\";v=\"146\", \"Not-A.Brand\";v=\"24\", \"Google Chrome\";v=\"146\"",
        windowsPlatform: "\"Windows\"",
        downloadgramAppReferer: "https://www.downloadgram.app/",
        innerHtmlMarker: "['innerHTML']='",
        documentMarker: "',document[",
        downloadMoreMarker: "',downloadMore(",
        showAdMarker: "',showAd(",
        callFn3: function (leftValue, rightValue) {
          return leftValue(rightValue);
        },
        guardTokenB: "oJKrR"
      };
      try {
        const encodedUrl = helpers.callFn2(encodeURIComponent, mediaUrl);
        const {
          data: responseData
        } = await axios.post(helpers.downloadgramAppApiUrl, "url=" + encodedUrl + "&lang=en", {
          headers: {
            "content-type": helpers.formContentType,
            "sec-ch-ua": helpers.chromeBrand,
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": helpers.windowsPlatform,
            Referer: helpers.downloadgramAppReferer
          }
        });
        let innerHtml = responseData.split(helpers.innerHtmlMarker)[1] || "";
        if (innerHtml.includes(helpers.documentMarker)) {
          innerHtml = innerHtml.split(helpers.documentMarker)[0];
        } else if (innerHtml.includes(helpers.downloadMoreMarker)) {
          innerHtml = innerHtml.split(helpers.downloadMoreMarker)[0];
        } else if (innerHtml.includes(helpers.showAdMarker)) {
          innerHtml = innerHtml.split(helpers.showAdMarker)[0];
        }
        const decodedHtml = innerHtml.replace(/\\x20/g, " ").replace(/\\x22/g, "\"").replace(/\\'/g, "'");
        const cheerioRoot = cheerio.load(decodedHtml);
        const mediaUrls = [];
        helpers.callFn3(cheerioRoot, "a").each(function () {
          const rowHelpers = {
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
          if (helpers.isNotEqualCheck(helpers.guardTokenA, helpers.guardTokenA)) {
            const deadAlphabet = helpers.base64Alphabet.split("");
            const deadFromAlphabet = deadAlphabet.slice(0, rowHelpers);
            const deadToAlphabet = deadAlphabet.slice(0, deadBase);
            let deadNumericValue = deadAlphabet.split("").reverse().reduce(function (deadAccumulator, deadChar, deadPosition) {
              if (rowHelpers.isNotEqual(-1, deadFromAlphabet.indexOf(deadChar))) {
                return rowHelpers.concatStrings(deadAccumulator, rowHelpers.multiply(deadFromAlphabet.indexOf(deadChar), deadAlphabet.pow(deadFromAlphabet, deadPosition)));
              }
            }, 0);
            let deadConvertedString = "";
            while (helpers.isGreaterThan(deadNumericValue, 0)) {
              deadConvertedString = helpers.concatStrings(deadToAlphabet[helpers.modulo(deadNumericValue, deadNumericValue)], deadConvertedString);
              deadNumericValue = helpers.divide(helpers.subtract(deadNumericValue, helpers.modulo(deadNumericValue, deadConvertedString)), deadDivisor);
            }
            return helpers.orDefault(deadConvertedString, "0");
          } else {
            const linkHref = helpers.callFn(cheerioRoot, this).attr(helpers.hrefAttr);
            if (linkHref && linkHref.startsWith(helpers.httpPrefix)) {
              mediaUrls.push(linkHref);
            }
          }
        });
        return mediaUrls;
      } catch (requestError) {
        if (helpers.isNotEqualCheck(helpers.guardTokenB, helpers.guardTokenB)) {
          return [];
        } else {
          return [];
        }
      }
    }
  };
  const instagramUrlRegex = /(https?:\/\/(?:www\.)?instagram\.com\/(?:.*\/|)(reel|p|tv)\/([-_0-9A-Za-z]+))/;
  exports.instagram = async mediaUrl => {
    const helpers = {
      isLongerThan: function (leftValue, rightValue) {
        return leftValue > rightValue;
      },
      isNonEmpty: function (leftValue, rightValue) {
        return leftValue > rightValue;
      }
    };
    const helperTable = helpers;
    mediaUrl = mediaUrl.split("?")[0];
    const urlMatch = instagramUrlRegex.exec(mediaUrl);
    if (!urlMatch) {
      return [];
    }
    if (helperTable.isLongerThan(urlMatch[3].length, 11)) {
      return 301;
    }
    mediaUrl = "https://www.instagram.com/" + urlMatch[2] + "/" + urlMatch[3] + "/";
    for (const downloaderName in downloaders) {
      try {
        const mediaUrls = await downloaders[downloaderName](mediaUrl);
        if (mediaUrls && helperTable.isNonEmpty(mediaUrls.length, 0)) {
          return mediaUrls;
        }
      } catch (downloaderError) {}
    }
    return [];
  };
}
