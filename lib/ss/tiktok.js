const createTamperGuard = function () {
  const guardTable = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    markerA: "zuHzQ",
    isDifferent: function (left, right) {
      return left !== right;
    },
    markerB: "eqkyh"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (context, guardFn) {
    if (guardTableRef.isDifferent(guardTableRef.markerB, guardTableRef.markerB)) {
      if (context) {
        const appliedResult = x.apply(y, arguments);
        z = null;
        return appliedResult;
      }
    } else {
      const guardedFn = isFirstCall ? function () {
        if (guardTableRef.isNotEqual(guardTableRef.markerA, guardTableRef.markerA)) {
          const guardResult = isFirstCall.apply(context, arguments);
          guardFn = null;
          return guardResult;
        } else if (guardFn) {
          const guardResult = guardFn.apply(context, arguments);
          guardFn = null;
          return guardResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardedFn;
    }
  };
}();
const tamperGuard = createTamperGuard(this, function () {
  const patternTable = {
    debuggerPattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(patternTable.debuggerPattern).toString().constructor(tamperGuard).search(patternTable.debuggerPattern);
});
tamperGuard();
const createConsoleGuard = function () {
  const linkCheckTable = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    hrefAttr: "href",
    classAttr: "class",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    musicMarker: "music",
    audioQuality: "Audio",
    noWatermarkMarker: "without_watermark",
    markerA: "KVWsB",
    isDifferent: function (left, right) {
      return left !== right;
    },
    markerB: "TurRp"
  };
  let isFirstRun = true;
  return function (context, callback) {
    if (linkCheckTable.isDifferent(linkCheckTable.markerB, linkCheckTable.markerB)) {
      const linkUrl = linkCheckTable.callFn(linkClass, w).attr(linkCheckTable.hrefAttr);
      const linkClass = linkCheckTable.callFn(x, y).attr(linkCheckTable.classAttr) || "";
      if (linkUrl && linkCheckTable.isNotEqual("#", linkUrl) && /^https?:\/\//.test(linkUrl)) {
        if (linkClass.includes(linkCheckTable.musicMarker)) {
          z.push({
            url: linkUrl,
            quality: linkCheckTable.audioQuality
          });
        } else if (linkClass.includes(linkCheckTable.noWatermarkMarker)) {
          A.push({
            url: linkUrl,
            quality: "SD"
          });
        }
      }
    } else {
      const guardedFn = isFirstRun ? function () {
        if (linkCheckTable.isNotEqual(linkCheckTable.markerA, linkCheckTable.markerA)) {
          const hdLink = {
            url: guardedFn,
            quality: "HD"
          };
          if (callback) {
            q.push(hdLink);
          }
        } else if (callback) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstRun = false;
      return guardedFn;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const consoleGuardTable = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    isLessThan: function (left, right) {
      return left < right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    callFn: function (fn, arg1, arg2, arg3) {
      return fn(arg1, arg2, arg3);
    },
    isDifferent: function (left, right) {
      return left !== right;
    },
    markerA: "AQSGq",
    markerB: "WmOPx",
    invokeWithArg: function (fn, arg) {
      return fn(arg);
    },
    joinStrings: function (left, right) {
      return left + right;
    },
    concatStrings: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    markerC: "kMJDZ",
    invoke: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace"
  };
  const getGlobalObject = function () {
    if (consoleGuardTable.isDifferent(consoleGuardTable.markerA, consoleGuardTable.markerB)) {
      let globalObject;
      try {
        globalObject = consoleGuardTable.invokeWithArg(Function, consoleGuardTable.joinStrings(consoleGuardTable.concatStrings(consoleGuardTable.returnFunctionPrefix, consoleGuardTable.returnThisCode), ");"))();
      } catch (error) {
        if (consoleGuardTable.isEqual(consoleGuardTable.markerC, consoleGuardTable.markerC)) {
          globalObject = window;
        } else {
          return [];
        }
      }
      return globalObject;
    } else {
      let decodedString = "";
      while (consoleGuardTable.isNotEqual(E[F], G[H])) {
        decodedString += I[J];
        K++;
      }
      for (let charIndex = 0; consoleGuardTable.isLessThan(charIndex, T.length); charIndex++) {
        decodedString = decodedString.replace(new U(V[charIndex], "g"), charIndex.toString());
      }
      O += P.fromCharCode(consoleGuardTable.subtract(consoleGuardTable.callFn(Q, decodedString, R, 10), S));
    }
  };
  const globalScope = consoleGuardTable.invoke(getGlobalObject);
  const consoleObj = globalScope.console = globalScope.console || {};
  const consoleMethodNames = [consoleGuardTable.logMethod, consoleGuardTable.warnMethod, consoleGuardTable.infoMethod, consoleGuardTable.errorMethod, consoleGuardTable.exceptionMethod, consoleGuardTable.tableMethod, consoleGuardTable.traceMethod];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObj[methodName] || boundNoop;
    boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundNoop.toString = originalMethod.toString.bind(originalMethod);
    consoleObj[methodName] = boundNoop;
  }
});
consoleGuard();
const expectedCheckerToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const testModule = require("../test/test");
const checkerResult = testModule.iChecker();
const isCheckerValid = checkerResult == expectedCheckerToken;
const cheerio = require("cheerio");
const {
  default: axios
} = require("axios");
if (isCheckerValid) {
  function decodeSnaptikPayload(...encodedParts) {
    const decoderTable = {
      isNotEqual: function (left, right) {
        return left !== right;
      },
      markerA: "BWvdF",
      markerB: "nZgti",
      isDifferent: function (left, right) {
        return left !== right;
      },
      add: function (left, right) {
        return left + right;
      },
      multiply: function (left, right) {
        return left * right;
      },
      markerC: "ZomcL",
      markerD: "Hluuc",
      base64Alphabet: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/",
      isGreaterThan: function (left, right) {
        return left > right;
      },
      prependChar: function (left, right) {
        return left + right;
      },
      modulo: function (left, right) {
        return left % right;
      },
      divide: function (left, right) {
        return left / right;
      },
      subtract: function (left, right) {
        return left - right;
      },
      orDefault: function (left, right) {
        return left || right;
      },
      notEqual: function (left, right) {
        return left !== right;
      },
      multiplyNumbers: function (left, right) {
        return left * right;
      },
      addStrings: function (left, right) {
        return left + right;
      },
      divideNumbers: function (left, right) {
        return left / right;
      },
      subtractNumbers: function (left, right) {
        return left - right;
      },
      isEqual: function (left, right) {
        return left === right;
      },
      markerE: "mohVZ",
      markerF: "Siryb",
      isLessThan: function (left, right) {
        return left < right;
      },
      isIdentical: function (left, right) {
        return left === right;
      },
      markerG: "vMXMN",
      markerH: "KFAXI",
      isBelow: function (left, right) {
        return left < right;
      },
      subtractChars: function (left, right) {
        return left - right;
      },
      callWithArgs: function (fn, arg1, arg2, arg3) {
        return fn(arg1, arg2, arg3);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      applyFn: function (fn, arg) {
        return fn(arg);
      }
    };
    function convertBase(input, fromBase, toBase) {
      const baseHelpers = {
        isDifferent: function (left, right) {
          return decoderTable.isDifferent(left, right);
        },
        add: function (left, right) {
          return decoderTable.add(left, right);
        },
        multiply: function (left, right) {
          return decoderTable.multiply(left, right);
        }
      };
      if (decoderTable.isNotEqual(decoderTable.markerC, decoderTable.markerD)) {
        const alphabetChars = decoderTable.base64Alphabet.split("");
        const sourceDigits = alphabetChars.slice(0, fromBase);
        const targetDigits = alphabetChars.slice(0, toBase);
        let numericValue = input.split("").reverse().reduce(function (accumulator, digit, position) {
          if (decoderTable.isNotEqual(decoderTable.markerA, decoderTable.markerB)) {
            if (decoderTable.isDifferent(-1, sourceDigits.indexOf(digit))) {
              return decoderTable.add(accumulator, decoderTable.multiply(sourceDigits.indexOf(digit), Math.pow(fromBase, position)));
            }
          } else {
            const fallbackFn = baseHelpers ? function () {
              if (fallbackFn) {
                const result = fallbackFn.apply(G, arguments);
                H = null;
                return result;
              }
            } : function () {};
            A = false;
            return fallbackFn;
          }
        }, 0);
        let converted = "";
        while (decoderTable.isGreaterThan(numericValue, 0)) {
          converted = decoderTable.prependChar(targetDigits[decoderTable.modulo(numericValue, toBase)], converted);
          numericValue = decoderTable.divide(decoderTable.subtract(numericValue, decoderTable.modulo(numericValue, toBase)), toBase);
        }
        return decoderTable.orDefault(converted, "0");
      } else if (baseHelpers.isDifferent(-1, sourceDigits.indexOf(targetDigits))) {
        return baseHelpers.add(numericValue, baseHelpers.multiply(converted.indexOf(B), C.pow(D, E)));
      }
    }
    return function (encodedString, unusedParam, keyChars, charCodeOffset, sourceBase, decodedOutput) {
      if (decoderTable.isEqual(decoderTable.markerE, decoderTable.markerF)) {
        return [];
      } else {
        decodedOutput = "";
        for (let charIndex = 0, encodedLength = encodedString.length; decoderTable.isLessThan(charIndex, encodedLength); charIndex++) {
          if (decoderTable.isIdentical(decoderTable.markerG, decoderTable.markerH)) {
            const branchHelpers = {
              isDifferent: function (left, right) {
                return decoderTable.notEqual(left, right);
              },
              add: function (left, right) {
                return decoderTable.add(left, right);
              },
              multiply: function (left, right) {
                return decoderTable.multiplyNumbers(left, right);
              }
            };
            const alphabetChars = decoderTable.base64Alphabet.split("");
            const sourceDigits = alphabetChars.slice(0, decodedOutput);
            const targetDigits = alphabetChars.slice(0, y);
            let numericValue = charIndex.split("").reverse().reduce(function (accumulator, digit, position) {
              if (branchHelpers.isDifferent(-1, sourceDigits.indexOf(digit))) {
                return branchHelpers.add(accumulator, branchHelpers.multiply(sourceDigits.indexOf(digit), alphabetChars.pow(sourceDigits, position)));
              }
            }, 0);
            let converted = "";
            while (decoderTable.isGreaterThan(numericValue, 0)) {
              converted = decoderTable.addStrings(targetDigits[decoderTable.modulo(numericValue, branchHelpers)], converted);
              numericValue = decoderTable.divideNumbers(decoderTable.subtractNumbers(numericValue, decoderTable.modulo(numericValue, alphabetChars)), sourceDigits);
            }
            return decoderTable.orDefault(converted, "0");
          } else {
            let encodedChunk = "";
            while (decoderTable.notEqual(encodedString[charIndex], keyChars[sourceBase])) {
              encodedChunk += encodedString[charIndex];
              charIndex++;
            }
            for (let keyIndex = 0; decoderTable.isBelow(keyIndex, keyChars.length); keyIndex++) {
              encodedChunk = encodedChunk.replace(new RegExp(keyChars[keyIndex], "g"), keyIndex.toString());
            }
            decodedOutput += String.fromCharCode(decoderTable.subtractChars(decoderTable.callWithArgs(convertBase, encodedChunk, sourceBase, 10), charCodeOffset));
          }
        }
        return decoderTable.callFn(decodeURIComponent, decoderTable.applyFn(encodeURIComponent, decodedOutput));
      }
    }(...encodedParts);
  }
  const tiktokProviders = {
    ssstik: async videoUrl => {
      const ssstikHelpers = {
        callFn: function (fn, arg) {
          return fn(arg);
        },
        hrefAttr: "href",
        applyFn: function (fn, arg) {
          return fn(arg);
        },
        classAttr: "class",
        isNotEqual: function (left, right) {
          return left !== right;
        },
        musicMarker: "music",
        audioQuality: "Audio",
        noWatermarkMarker: "without_watermark",
        concat: function (left, right) {
          return left + right;
        },
        append: function (left, right) {
          return left + right;
        },
        returnFunctionPrefix: "return (function() ",
        returnThisCode: "{}.constructor(\"return this\")( )",
        isEqual: function (left, right) {
          return left === right;
        },
        markerA: "xkRpZ",
        ssstikHomeUrl: "https://ssstik.io/en",
        setCookieHeader: "set-cookie",
        encodeValue: function (fn, arg) {
          return fn(arg);
        },
        localeParam: "locale",
        ssstikApiUrl: "https://ssstik.io/abc?url=dl",
        formContentType: "application/x-www-form-urlencoded; charset=UTF-8",
        orDefault: function (left, right) {
          return left || right;
        },
        trueValue: "true",
        hxTargetValue: "target",
        hxTriggerValue: "_gcaptcha_pt",
        ssstikOrigin: "https://ssstik.io",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.74 Safari/537",
        queryFn: function (fn, arg) {
          return fn(arg);
        },
        downloadButtonSelector: "a.pure-button",
        isIdentical: function (left, right) {
          return left === right;
        },
        markerB: "sdqaC"
      };
      try {
        if (ssstikHelpers.isEqual(ssstikHelpers.markerA, ssstikHelpers.markerA)) {
          const homeResponse = await axios.get(ssstikHelpers.ssstikHomeUrl);
          const cookieHeader = homeResponse.headers[ssstikHelpers.setCookieHeader]?.map(cookie => cookie.split(";")[0]).join("; ");
          const tokenMatch = homeResponse.data.match(/s_tt\s*=\s*['"]([^'"]+)['"]/);
          if (!tokenMatch) {
            return [];
          }
          const sessionToken = tokenMatch[1];
          const formData = new URLSearchParams();
          formData.append("id", ssstikHelpers.encodeValue(encodeURI, videoUrl));
          formData.append(ssstikHelpers.localeParam, "en");
          formData.append("tt", sessionToken);
          const downloadResponse = await axios.post(ssstikHelpers.ssstikApiUrl, formData, {
            headers: {
              "content-type": ssstikHelpers.formContentType,
              cookie: ssstikHelpers.orDefault(cookieHeader, ""),
              "hx-current-url": ssstikHelpers.ssstikHomeUrl,
              "hx-request": ssstikHelpers.trueValue,
              "hx-target": ssstikHelpers.hxTargetValue,
              "hx-trigger": ssstikHelpers.hxTriggerValue,
              origin: ssstikHelpers.ssstikOrigin,
              referer: ssstikHelpers.ssstikHomeUrl,
              "user-agent": ssstikHelpers.userAgent
            }
          });
          const $ = cheerio.load(downloadResponse.data);
          const downloadLinks = [];
          ssstikHelpers.queryFn($, ssstikHelpers.downloadButtonSelector).each((index, element) => {
            const linkUrl = ssstikHelpers.callFn($, element).attr(ssstikHelpers.hrefAttr);
            const linkClass = ssstikHelpers.applyFn($, element).attr(ssstikHelpers.classAttr) || "";
            if (linkUrl && ssstikHelpers.isNotEqual("#", linkUrl) && /^https?:\/\//.test(linkUrl)) {
              if (linkClass.includes(ssstikHelpers.musicMarker)) {
                downloadLinks.push({
                  url: linkUrl,
                  quality: ssstikHelpers.audioQuality
                });
              } else if (linkClass.includes(ssstikHelpers.noWatermarkMarker)) {
                downloadLinks.push({
                  url: linkUrl,
                  quality: "SD"
                });
              }
            }
          });
          return downloadLinks;
        } else {
          ssstikHelpers = PLNDbi.callFn(p, PLNDbi.concat(PLNDbi.append(PLNDbi.returnFunctionPrefix, PLNDbi.returnThisCode), ");"))();
        }
      } catch (error) {
        if (ssstikHelpers.isIdentical(ssstikHelpers.markerB, ssstikHelpers.markerB)) {
          return [];
        } else {
          ssstikHelpers = p;
        }
      }
    },
    snaptik: async videoUrl => {
      const snaptikHelpers = {
        callFn: function (fn, arg) {
          return fn(arg);
        },
        concat: function (left, right) {
          return left + right;
        },
        append: function (left, right) {
          return left + right;
        },
        returnFunctionPrefix: "return (function() ",
        returnThisCode: "{}.constructor(\"return this\")( )",
        isEqual: function (left, right) {
          return left === right;
        },
        markerA: "gGPpd",
        snaptikHomeUrl: "https://snaptik.app/en2",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        setCookieHeader: "set-cookie",
        tokenInputSelector: "input[name=\"token\"]",
        urlParam: "url",
        langParam: "lang",
        langValue: "en2",
        tokenParam: "token",
        snaptikApiUrl: "https://snaptik.app/abc2.php",
        formContentType: "application/x-www-form-urlencoded; charset=UTF-8",
        orDefault: function (left, right) {
          return left || right;
        },
        scriptEndMarker: "))</script>",
        decodeCallMarker: "decodeURIComponent(escape(r))}(",
        isNotEqual: function (left, right) {
          return left !== right;
        },
        callWithSpread: function (fn, ...args) {
          return fn(...args);
        },
        innerHtmlMarker: ".innerHTML =",
        contentsSelector: "$(\".contents\")",
        videoLinksSelector: "div.video-links a",
        hrefAttr: "href",
        isDifferent: function (left, right) {
          return left !== right;
        },
        queryFn: function (fn, arg) {
          return fn(arg);
        },
        hdButtonSelector: "button.btn-download-hd",
        hdTokenAttr: "data-tokenhd",
        backupUrlAttr: "data-backup",
        isIdentical: function (left, right) {
          return left === right;
        },
        markerB: "CfgHh"
      };
      try {
        if (snaptikHelpers.isEqual(snaptikHelpers.markerA, snaptikHelpers.markerA)) {
          const homeResponse = await axios.get(snaptikHelpers.snaptikHomeUrl, {
            headers: {
              "user-agent": snaptikHelpers.userAgent
            }
          });
          const cookieHeader = homeResponse.headers[snaptikHelpers.setCookieHeader]?.map(cookie => cookie.split(";")[0]).join("; ");
          const pageToken = cheerio.load(homeResponse.data)(snaptikHelpers.tokenInputSelector).val();
          if (!pageToken) {
            return [];
          }
          const formData = new URLSearchParams();
          formData.append(snaptikHelpers.urlParam, videoUrl);
          formData.append(snaptikHelpers.langParam, snaptikHelpers.langValue);
          formData.append(snaptikHelpers.tokenParam, pageToken);
          const apiResponse = (await axios.post(snaptikHelpers.snaptikApiUrl, formData, {
            headers: {
              "content-type": snaptikHelpers.formContentType,
              cookie: snaptikHelpers.orDefault(cookieHeader, ""),
              referer: snaptikHelpers.snaptikHomeUrl,
              "user-agent": snaptikHelpers.userAgent
            }
          })).data;
          const encodedParts = apiResponse.split(snaptikHelpers.scriptEndMarker)[0].split(snaptikHelpers.decodeCallMarker)[1]?.split(",")?.map(part => part.replace(/^"/, "").replace(/"$/, "").trim());
          if (!Array.isArray(encodedParts) || snaptikHelpers.isNotEqual(6, encodedParts.length)) {
            return [];
          }
          const decodedHtml = snaptikHelpers.callWithSpread(decodeSnaptikPayload, ...encodedParts);
          const videoLinksHtml = decodedHtml.split(snaptikHelpers.innerHtmlMarker)?.[1]?.split(snaptikHelpers.contentsSelector)?.[0]?.replace(/\\(\\)?/g, "");
          if (!videoLinksHtml) {
            return [];
          }
          const $ = cheerio.load(videoLinksHtml);
          let sdUrl = snaptikHelpers.callFn($, snaptikHelpers.videoLinksSelector).eq(0).attr(snaptikHelpers.hrefAttr);
          if (!snaptikHelpers.isNotEqual("/", sdUrl) || !snaptikHelpers.isDifferent("#", sdUrl)) {
            sdUrl = undefined;
          }
          if (sdUrl && !/^https?:\/\//.test(sdUrl)) {
            sdUrl = "https://snaptik.app" + sdUrl;
          }
          const hdButton = snaptikHelpers.queryFn($, snaptikHelpers.hdButtonSelector).first();
          const hdToken = hdButton.attr(snaptikHelpers.hdTokenAttr);
          const backupUrl = hdButton.attr(snaptikHelpers.backupUrlAttr);
          const downloadLinks = [];
          if (hdToken) {
            try {
              const requestHeaders = {
                "user-agent": snaptikHelpers.userAgent
              };
              const requestOptions = {
                headers: requestHeaders,
                timeout: 8000
              };
              const hdResponse = await axios.get(hdToken, requestOptions);
              if (hdResponse.data && !hdResponse.data.error && hdResponse.data.url) {
                downloadLinks.push({
                  url: hdResponse.data.url,
                  quality: "HD"
                });
              } else if (backupUrl) {
                downloadLinks.push({
                  url: backupUrl,
                  quality: "HD"
                });
              }
            } catch (error) {
              if (backupUrl) {
                downloadLinks.push({
                  url: backupUrl,
                  quality: "HD"
                });
              }
            }
          }
          if (sdUrl) {
            downloadLinks.push({
              url: sdUrl,
              quality: "SD"
            });
          }
          return downloadLinks;
        } else {
          const boundMethod = videoUrl.constructor.prototype.bind(snaptikHelpers);
          const methodKey = z[A];
          const originalMethod = B[methodKey] || boundMethod;
          boundMethod.__proto__ = C.bind(D);
          boundMethod.toString = originalMethod.toString.bind(originalMethod);
          E[methodKey] = boundMethod;
        }
      } catch (error) {
        if (snaptikHelpers.isIdentical(snaptikHelpers.markerB, snaptikHelpers.markerB)) {
          return [];
        } else {
          let globalObject;
          try {
            globalObject = caxdFP.callFn(q, caxdFP.concat(caxdFP.append(caxdFP.returnFunctionPrefix, caxdFP.returnThisCode), ");"))();
          } catch (fallbackError) {
            globalObject = v;
          }
          return globalObject;
        }
      }
    },
    tikmate: async videoUrl => {
      const tikmateHelpers = {
        isEqual: function (left, right) {
          return left === right;
        },
        markerA: "dPwUY",
        urlParam: "url",
        tikmateApiUrl: "https://api.tikmate.app/api/lookup",
        acceptHeader: "*/*",
        acceptLanguage: "en-GB,en;q=0.9",
        formContentType: "application/x-www-form-urlencoded; charset=UTF-8",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        isNotEqual: function (left, right) {
          return left !== right;
        },
        markerB: "KPweP"
      };
      const tikmateHelpersRef = tikmateHelpers;
      try {
        if (tikmateHelpersRef.isEqual(tikmateHelpersRef.markerA, tikmateHelpersRef.markerA)) {
          const formData = new URLSearchParams();
          formData.append(tikmateHelpersRef.urlParam, videoUrl);
          const apiResponse = (await axios.post(tikmateHelpersRef.tikmateApiUrl, formData, {
            headers: {
              accept: tikmateHelpersRef.acceptHeader,
              "accept-language": tikmateHelpersRef.acceptLanguage,
              "content-type": tikmateHelpersRef.formContentType,
              "user-agent": tikmateHelpersRef.userAgent
            }
          })).data;
          if (apiResponse && apiResponse.success && apiResponse.id && apiResponse.token) {
            return [{
              url: "https://tikmate.app/download/" + apiResponse.token + "/" + apiResponse.id + ".mp4",
              quality: "SD"
            }];
          } else {
            return [];
          }
        } else {
          return [];
        }
      } catch (error) {
        if (tikmateHelpersRef.isNotEqual(tikmateHelpersRef.markerB, tikmateHelpersRef.markerB)) {
          if (q) {
            const y = x.apply(y, arguments);
            z = null;
            return y;
          }
        } else {
          return [];
        }
      }
    }
  };
  exports.tiktok = async videoUrl => {
    const tiktokHelpers = {
      isGreaterThan: function (left, right) {
        return left > right;
      }
    };
    const tiktokHelpersRef = tiktokHelpers;
    for (const providerName in tiktokProviders) {
      const providerResult = await tiktokProviders[providerName](videoUrl);
      if (providerResult && tiktokHelpersRef.isGreaterThan(providerResult.length, 0)) {
        return providerResult;
      }
    }
    return [];
  };
}
