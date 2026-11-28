const createOneShotGuard = function () {
  const guardTable = {
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKey: "kiLrC"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    if (guardTableRef.isNotEqual(guardTableRef.checkKey, guardTableRef.checkKey)) {
      return isFirstCall[thisArg] || guardedFn.medium;
    } else {
      const oneShotFn = isFirstCall ? function () {
        if (guardedFn) {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        }
      } : function () {};
      isFirstCall = false;
      return oneShotFn;
    }
  };
}();
const runTamperCheck = createOneShotGuard(this, function () {
  const tamperPattern = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return runTamperCheck.toString().search(tamperPattern.antiDebugPattern).toString().constructor(runTamperCheck).search(tamperPattern.antiDebugPattern);
});
runTamperCheck();
const createConsoleGuard = function () {
  const guardTable = {
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "kRZEX",
    checkKeyB: "NHsMQ"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const patternTable = {
      isGreaterThan: function (firstArg, secondArg) {
        return guardTableRef.isGreaterThan(firstArg, secondArg);
      },
      isNotEqual: function (firstArg, secondArg) {
        return guardTableRef.isNotEqual(firstArg, secondArg);
      },
      checkKeyA: guardTableRef.checkKeyA,
      checkKeyB: guardTableRef.checkKeyB
    };
    const oneShotFn = isFirstCall ? function () {
      if (guardedFn) {
        if (patternTable.isNotEqual(patternTable.checkKeyA, patternTable.checkKeyB)) {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        } else {
          const splitEntries = thisArg.split(",").map(entry => entry.trim()).filter(entry => entry);
          guardedFn = splitEntries.filter(entry => !entry.startsWith("!"));
          patternTable = splitEntries.filter(entry => entry.startsWith("!")).map(entry => entry.slice(1));
          oneShotFn = patternTable.isGreaterThan(splitEntries.length, 0);
        }
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runConsoleGuard = createConsoleGuard(this, function () {
  const consoleGuardTable = {
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    divide: function (firstArg, secondArg) {
      return firstArg / secondArg;
    },
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "GzPNx",
    isNotEqualCheck: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyB: "CEXkX",
    checkKeyC: "Vgyvw",
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    appendStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    returnFnPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    checkKeyD: "cCLwj",
    checkKeyE: "sPToG",
    invokeFn: function (firstArg) {
      return firstArg();
    },
    logName: "log",
    warnName: "warn",
    infoName: "info",
    errorName: "error",
    exceptionName: "exception",
    tableName: "table",
    traceName: "trace"
  };
  const getGlobalObject = function () {
    if (consoleGuardTable.isNotEqual(consoleGuardTable.checkKeyA, consoleGuardTable.checkKeyA)) {
      const textLength = deadText?.length || 0;
      deadBaseScore = consoleGuardTable.isLessThan(textLength, 50) ? textLength.textShort : consoleGuardTable.isLessThan(textLength, 200) ? deadBaseScores.textMedium : consoleGuardTable.divide(textLength, 100);
    } else {
      let retrievedGlobal;
      try {
        if (consoleGuardTable.isNotEqualCheck(consoleGuardTable.checkKeyB, consoleGuardTable.checkKeyC)) {
          retrievedGlobal = consoleGuardTable.callFn(Function, consoleGuardTable.concatStr(consoleGuardTable.appendStr(consoleGuardTable.returnFnPrefix, consoleGuardTable.returnThisCode), ");"))();
        } else {
          return false;
        }
      } catch (caughtError) {
        if (consoleGuardTable.isNotEqual(consoleGuardTable.checkKeyD, consoleGuardTable.checkKeyE)) {
          retrievedGlobal = window;
        } else if (consoleGuardTable.isGreaterThan(consoleGuardTable.divide((deadText.match(/[A-Z]/g) || []).length, deadBaseScore.length), 0.8)) {
          retrievedGlobal *= deadBaseScores.allCaps;
        }
      }
      return retrievedGlobal;
    }
  };
  const globalObject = consoleGuardTable.invokeFn(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardTable.logName, consoleGuardTable.warnName, consoleGuardTable.infoName, consoleGuardTable.errorName, consoleGuardTable.exceptionName, consoleGuardTable.tableName, consoleGuardTable.traceName];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundMethod = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundMethod;
    boundMethod.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundMethod.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundMethod;
  }
});
runConsoleGuard();
const {
  getAntiLink,
  getWord
} = require("./db");
const botConfig = require("./config");
const axios = require("axios");
const urlRegex = /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|ftp:\/\/[a-zA-Z0-9]+\.[^\s]{2,}|[a-zA-Z0-9-]+\.[a-zA-Z]{2,})/gi;
const matchesAllowedUrl = (url, allowedPattern) => {
  const urlOps = {
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    divide: function (firstArg, secondArg) {
      return firstArg / secondArg;
    },
    multiply: function (firstArg, secondArg) {
      return firstArg * secondArg;
    },
    hasProp: function (firstArg, secondArg) {
      return firstArg in secondArg;
    },
    callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
    },
    isSameText: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    orDefault: function (firstArg, secondArg) {
      return firstArg || secondArg;
    },
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    subtract: function (firstArg, secondArg) {
      return firstArg - secondArg;
    },
    exceedsLimit: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    exceedsThreshold: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isSameHost: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    textType: "text",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    isShorterThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    divideScore: function (firstArg, secondArg) {
      return firstArg / secondArg;
    },
    stickerType: "sticker",
    isAboveRatio: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    exceedsEmojiLimit: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "opRyg",
    checkKeyB: "iLegg",
    httpPrefix: "http",
    joinUrlParts: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    appendStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    joinPath: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    isSameHostWithWww: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyC: "xdKPY",
    checkKeyD: "tjwAY",
    isSameValue: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyE: "wVdKC",
    isHostWithWww: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    isWwwHost: function (firstArg, secondArg) {
      return firstArg === secondArg;
    }
  };
  try {
    if (urlOps.isNotEqual(urlOps.checkKeyA, urlOps.checkKeyB)) {
      const parsedUrl = new URL(url.startsWith(urlOps.httpPrefix) ? url : "http://" + url);
      const hostname = parsedUrl.hostname.toLowerCase();
      const urlPath = urlOps.joinUrlParts(urlOps.appendStr(parsedUrl.pathname, parsedUrl.search), parsedUrl.hash);
      const cleanPattern = allowedPattern.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
      if (cleanPattern.includes("/")) {
        const [patternHost, ...patternPathParts] = cleanPattern.split("/");
        const patternPath = urlOps.joinPath("/", patternPathParts.join("/"));
        return (!!urlOps.isSameHost(hostname, patternHost) || !!urlOps.isSameHost(hostname, "www." + patternHost) || !!urlOps.isSameHostWithWww("www." + hostname, patternHost)) && urlPath.toLowerCase().startsWith(patternPath.toLowerCase());
      }
      {
        if (urlOps.isEqual(urlOps.checkKeyC, urlOps.checkKeyD)) {
          const deadTimestamp = urlOps.callFn(deadA8, urlOps.divide(urlOps.multiply(1, new deadA9()), 1000));
          const deadSpamLevel = urlOps.callFn(deadAa, deadAb);
          const deadSpamState = {
            cool: deadTimestamp,
            keys: [],
            score: 0,
            index: 0,
            prev: ""
          };
          if (!urlOps.hasProp(deadAc, deadAd[deadAe].temp.spam)) {
            deadAf[deadAg].temp.spam[deadAh] = {};
          }
          if (!urlOps.hasProp(deadAi, deadAj[deadAk].temp.spam[deadAl])) {
            deadAm[deadAn].temp.spam[deadAo][deadAp] = deadSpamState;
          }
          const deadSpamStateRef = deadAq[deadAr].temp.spam[deadAs][deadAt];
          let deadMessageScore = urlOps.callWithFourArgs(deadAu, deadAv, deadAw, deadAx, deadAy);
          const deadCurrentText = deadAz?.trim().toLowerCase() || "";
          const deadPrevText = deadSpamStateRef.prev?.trim().toLowerCase() || "";
          if (deadCurrentText && urlOps.isSameText(deadPrevText, deadCurrentText)) {
            deadMessageScore *= deadSpamLevel.repeatPenalty;
          }
          deadSpamStateRef.prev = urlOps.orDefault(deadAA, "");
          if (urlOps.isGreaterThan(urlOps.subtract(deadTimestamp, deadSpamStateRef.cool), deadSpamLevel.timeWindow)) {
            const deadResetMessage = {
              ...deadAK
            };
            deadResetMessage.participant = deadAL;
            const deadResetMessageRef = deadResetMessage;
            deadAM[deadAN].temp.spam[deadAO][deadAP] = {
              cool: deadTimestamp,
              keys: [deadResetMessageRef],
              score: deadMessageScore,
              index: 1,
              prev: urlOps.orDefault(deadAQ, "")
            };
            return false;
          }
          deadSpamStateRef.cool = deadTimestamp;
          const deadMessageEntry = {
            ...deadAI
          };
          deadMessageEntry.participant = deadAJ;
          const deadMessageEntryRef = deadMessageEntry;
          deadSpamStateRef.keys.push(deadMessageEntryRef);
          if (urlOps.exceedsLimit(deadSpamStateRef.keys.length, 50)) {
            deadSpamStateRef.keys = deadSpamStateRef.keys.slice(-50);
          }
          deadSpamStateRef.score += deadMessageScore;
          deadSpamStateRef.index++;
          return urlOps.exceedsThreshold(deadSpamStateRef.score, deadSpamLevel.scoreThreshold) || urlOps.isGreaterThan(deadSpamStateRef.index, deadSpamLevel.messageThreshold);
        } else {
          const allowedHost = cleanPattern;
          if (urlOps.isEqual(hostname, allowedHost)) {
            return true;
          }
          if (allowedHost.startsWith("*.")) {
            if (urlOps.isSameValue(urlOps.checkKeyE, urlOps.checkKeyE)) {
              const wildcardSuffix = allowedHost.slice(2);
              return hostname.endsWith(wildcardSuffix);
            } else {
              let deadBaseScore = 0;
              if (urlOps.isSameHost(urlOps.textType, deadMessageType)) {
                const deadTextLength = deadA8?.length || 0;
                deadBaseScore = urlOps.isLessThan(deadTextLength, 50) ? deadA9.textShort : urlOps.isShorterThan(deadTextLength, 200) ? deadAa.textMedium : urlOps.divideScore(deadTextLength, 100);
              } else {
                deadBaseScore = urlOps.isSameText(urlOps.stickerType, deadMessageType2) ? deadBaseScores.sticker : deadBaseScores2.image;
              }
              if (deadTextPresent) {
                if (urlOps.exceedsThreshold(deadAb.length, 10)) {
                  if (urlOps.isAboveRatio(urlOps.divide((deadAm.match(/[A-Z]/g) || []).length, deadAn.length), 0.8)) {
                    deadBaseScore *= deadAo.allCaps;
                  }
                }
                if (deadAf && urlOps.exceedsLimit(deadAg.length, 0)) {
                  deadBaseScore *= deadAh.mentions;
                }
                if (urlOps.exceedsEmojiLimit((deadAi.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || []).length, 5)) {
                  deadBaseScore *= deadAj.manyEmojis;
                }
                if (deadAk) {
                  deadBaseScore *= deadAl.hasUrls;
                }
              }
              return deadBaseScore;
            }
          }
          return urlOps.isHostWithWww(hostname, "www." + allowedHost) || urlOps.isWwwHost("www." + hostname, allowedHost);
        }
      }
    } else {
      const deadSuffix = urlOps.slice(2);
      return parsedUrl.endsWith(deadSuffix);
    }
  } catch (caughtError) {
    return false;
  }
};
const isUrlReachable = async url => {
  const reachOps = {
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "nULeW",
    checkKeyB: "DpeCJ",
    httpPrefix: "http",
    isAtLeast: function (firstArg, secondArg) {
      return firstArg >= secondArg;
    },
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    checkKeyC: "Yazou",
    checkKeyD: "JweHp"
  };
  try {
    if (reachOps.isEqual(reachOps.checkKeyA, reachOps.checkKeyB)) {
      if (new deadRegExp("\\b" + reachOps.callFn(deadEscapeRegExp, deadWord) + "\\b", "i").test(deadText)) {
        return deadWordConfig.action;
      }
    } else {
      const headResponse = await axios.head(url.startsWith(reachOps.httpPrefix) ? url : "https://" + url, {
        timeout: 3000
      });
      return reachOps.isAtLeast(headResponse.status, 200) && reachOps.isLessThan(headResponse.status, 404);
    }
  } catch (caughtError) {
    if (reachOps.isEqual(reachOps.checkKeyC, reachOps.checkKeyD)) {
      const deadOneShotFn = caughtError ? function () {
        if (deadOneShotFn) {
          const deadFnResult = deadGuardedFn.apply(deadThisArg, arguments);
          deadGuardedFnSlot = null;
          return deadFnResult;
        }
      } : function () {};
      deadIsFirstCall = false;
      return deadOneShotFn;
    } else {
      return false;
    }
  }
};
const normalizeUrl = url => {
  const normalizeOps = {
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    }
  };
  const normalizeOpsRef = normalizeOps;
  try {
    let cleanedUrl = url.trim().toLowerCase();
    cleanedUrl = cleanedUrl.replace(/^https?:\/\//, "");
    cleanedUrl = cleanedUrl.replace(/^ftp:\/\//, "");
    cleanedUrl = cleanedUrl.replace(/^www\./, "");
    if (!cleanedUrl.includes("?") && cleanedUrl.endsWith("/") && normalizeOpsRef.isEqual(2, cleanedUrl.split("/").length)) {
      cleanedUrl = cleanedUrl.slice(0, -1);
    }
    return cleanedUrl;
  } catch (caughtError) {
    return url.trim().toLowerCase();
  }
};
exports.normalizeUrl = normalizeUrl;
exports.isAntiLink = async function (messageText, groupId, sessionId) {
  const antiLinkOps = {
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    isEqualCheck: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    nullString: "null",
    hasEntries: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    bothTrue: function (firstArg, secondArg) {
      return firstArg && secondArg;
    },
    hasMatches: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isNotEqualCheck: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "RucIn",
    checkKeyB: "MBcDy",
    checkKeyC: "WWEAY",
    checkKeyD: "UKrwB",
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    invokeWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    isNonEmpty: function (firstArg, secondArg) {
      return firstArg > secondArg;
    }
  };
  const foundUrls = messageText.match(urlRegex);
  if (!foundUrls || !foundUrls.length) {
    return false;
  }
  const antiLinkConfig = await antiLinkOps.callWithTwoArgs(getAntiLink, groupId, sessionId);
  if (!antiLinkConfig || !antiLinkConfig.enabled) {
    return false;
  }
  const {
    action,
    allowedUrls
  } = antiLinkConfig;
  let allowedList = [];
  let blockedList = [];
  let hasAllowedList = false;
  if (allowedUrls && antiLinkOps.isNotEqual(antiLinkOps.nullString, allowedUrls)) {
    const allEntries = allowedUrls.split(",").map(entry => entry.trim()).filter(entry => entry);
    allowedList = allEntries.filter(entry => !entry.startsWith("!"));
    blockedList = allEntries.filter(entry => entry.startsWith("!")).map(entry => entry.slice(1));
    hasAllowedList = antiLinkOps.hasEntries(allEntries.length, 0);
  }
  if (antiLinkOps.bothTrue(!hasAllowedList, foundUrls) && antiLinkOps.hasMatches(foundUrls.length, 0)) {
    return action;
  }
  for (const foundUrl of foundUrls) {
    if (antiLinkOps.isNotEqualCheck(antiLinkOps.checkKeyA, antiLinkOps.checkKeyB)) {
      if (!foundUrl.match(/^https?:\/\//) && !foundUrl.match(/^www\./)) {
        if (antiLinkOps.isEqualCheck(antiLinkOps.checkKeyC, antiLinkOps.checkKeyD)) {
          return false;
        } else if (!(await antiLinkOps.callFn(isUrlReachable, foundUrl))) {
          continue;
        }
      }
      let isAllowed = false;
      for (const allowedEntry of allowedList) {
        if (antiLinkOps.callWithTwoArgs(matchesAllowedUrl, foundUrl, allowedEntry)) {
          isAllowed = true;
          break;
        }
      }
      if (!isAllowed) {
        for (const blockedEntry of blockedList) {
          if (antiLinkOps.invokeWithTwoArgs(matchesAllowedUrl, foundUrl, blockedEntry)) {
            return action;
          }
        }
        if (antiLinkOps.isNonEmpty(allowedList.length, 0)) {
          return action;
        }
      }
    } else {
      const deadEntry = antiLinkConfig;
      if (antiLinkOps.isEqual(action, deadEntry)) {
        return true;
      }
      if (deadEntry.startsWith("*.")) {
        const deadSuffix = deadEntry.slice(2);
        return hasAllowedList.endsWith(deadSuffix);
      }
      return antiLinkOps.isEqualCheck(allowedList, "www." + deadEntry) || antiLinkOps.isEqual("www." + blockedList, deadEntry);
    }
  }
  return false;
};
exports.isWords = async (messageText, groupId, sessionId) => {
  const wordOps = {
    callWithTwoArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    }
  };
  const wordConfig = await wordOps.callWithTwoArgs(getWord, groupId, sessionId);
  if (!wordConfig || !wordConfig.enabled || !wordConfig.words) {
    return false;
  }
  const blockedWords = wordConfig.words.split(",").map(word => word.trim()).filter(word => word);
  if (!blockedWords.length) {
    return false;
  }
  for (const word of blockedWords) {
    if (new RegExp("\\b" + wordOps.callFn(escapeRegExp, word) + "\\b", "i").test(messageText)) {
      return wordConfig.action;
    }
  }
  return false;
};
const {
  getFloor,
  escapeRegExp
} = require("./utils");
const {
  SPAM_LEVELS,
  BASE_SCORES,
  SCORE_MODIFIERS
} = require("./constants/spam");
function getSpamLevel(levelName = "medium") {
  return SPAM_LEVELS[levelName] || SPAM_LEVELS.medium;
}
function computeBaseScore(messageType, messageText, hasUrls, mentions) {
  const scoreOps = {
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    textType: "text",
    isEqualCheck: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "TWiJK",
    checkKeyB: "URIyX",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    isShorterThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    divide: function (firstArg, secondArg) {
      return firstArg / secondArg;
    },
    stickerType: "sticker",
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    isAbove: function (firstArg, secondArg) {
      return firstArg > secondArg;
    }
  };
  const scoreOpsRef = scoreOps;
  let baseScore = 0;
  if (scoreOpsRef.isEqual(scoreOpsRef.textType, messageType)) {
    if (scoreOpsRef.isEqualCheck(scoreOpsRef.checkKeyA, scoreOpsRef.checkKeyB)) {
      const deadOneShotFn = scoreOpsRef ? function () {
        if (deadOneShotFn) {
          const deadFnResult = deadGuardedFn.apply(deadThisArg, arguments);
          deadGuardedFnSlot = null;
          return deadFnResult;
        }
      } : function () {};
      deadIsFirstCall = false;
      return deadOneShotFn;
    } else {
      const textLength = messageText?.length || 0;
      baseScore = scoreOpsRef.isLessThan(textLength, 50) ? BASE_SCORES.textShort : scoreOpsRef.isShorterThan(textLength, 200) ? BASE_SCORES.textMedium : scoreOpsRef.divide(textLength, 100);
    }
  } else {
    baseScore = scoreOpsRef.isEqualCheck(scoreOpsRef.stickerType, messageType) ? BASE_SCORES.sticker : BASE_SCORES.image;
  }
  if (messageText) {
    if (scoreOpsRef.isGreaterThan(messageText.length, 10)) {
      if (scoreOpsRef.isGreaterThan(scoreOpsRef.divide((messageText.match(/[A-Z]/g) || []).length, messageText.length), 0.8)) {
        baseScore *= SCORE_MODIFIERS.allCaps;
      }
    }
    if (mentions && scoreOpsRef.isAbove(mentions.length, 0)) {
      baseScore *= SCORE_MODIFIERS.mentions;
    }
    if (scoreOpsRef.isAbove((messageText.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || []).length, 5)) {
      baseScore *= SCORE_MODIFIERS.manyEmojis;
    }
    if (hasUrls) {
      baseScore *= SCORE_MODIFIERS.hasUrls;
    }
  }
  return baseScore;
}
exports.spamCheck = (groupId, participantId, messageKey, messageType, messageText, mentions, hasUrls, spamLevel, sessionId) => {
  const spamOps = {
    antiDebugPattern: "(((.+)+)+)+$",
    callFn: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    divide: function (firstArg, secondArg) {
      return firstArg / secondArg;
    },
    multiply: function (firstArg, secondArg) {
      return firstArg * secondArg;
    },
    hasProp: function (firstArg, secondArg) {
      return firstArg in secondArg;
    },
    callWithFiveArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
      return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    orDefault: function (firstArg, secondArg) {
      return firstArg || secondArg;
    },
    isGreaterThan: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    subtract: function (firstArg, secondArg) {
      return firstArg - secondArg;
    },
    isEqualCheck: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "vSObT",
    exceedsLimit: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    exceedsThreshold: function (firstArg, secondArg) {
      return firstArg > secondArg;
    },
    exceedsCount: function (firstArg, secondArg) {
      return firstArg > secondArg;
    }
  };
  const currentTimestamp = spamOps.callFn(getFloor, spamOps.divide(spamOps.multiply(1, new Date()), 1000));
  const levelConfig = spamOps.callFn(getSpamLevel, spamLevel);
  const newSpamState = {
    cool: currentTimestamp,
    keys: [],
    score: 0,
    index: 0,
    prev: ""
  };
  if (!spamOps.hasProp(groupId, botConfig[sessionId].temp.spam)) {
    botConfig[sessionId].temp.spam[groupId] = {};
  }
  if (!spamOps.hasProp(participantId, botConfig[sessionId].temp.spam[groupId])) {
    botConfig[sessionId].temp.spam[groupId][participantId] = newSpamState;
  }
  const spamState = botConfig[sessionId].temp.spam[groupId][participantId];
  let baseScore = spamOps.callWithFiveArgs(computeBaseScore, messageType, messageText, hasUrls, mentions);
  const currentText = messageText?.trim().toLowerCase() || "";
  const prevText = spamState.prev?.trim().toLowerCase() || "";
  if (currentText && spamOps.isEqual(prevText, currentText)) {
    baseScore *= levelConfig.repeatPenalty;
  }
  spamState.prev = spamOps.orDefault(messageText, "");
  if (spamOps.isGreaterThan(spamOps.subtract(currentTimestamp, spamState.cool), levelConfig.timeWindow)) {
    if (spamOps.isEqualCheck(spamOps.checkKeyA, spamOps.checkKeyA)) {
      const resetMessage = {
        ...messageKey
      };
      resetMessage.participant = participantId;
      const resetMessageRef = resetMessage;
      botConfig[sessionId].temp.spam[groupId][participantId] = {
        cool: currentTimestamp,
        keys: [resetMessageRef],
        score: baseScore,
        index: 1,
        prev: spamOps.orDefault(messageText, "")
      };
      return false;
    } else {
      return deadTamperCheck.toString().search(deadTamperPattern.antiDebugPattern).toString().constructor(groupId).search(deadTamperPattern.antiDebugPattern);
    }
  }
  spamState.cool = currentTimestamp;
  const messageEntry = {
    ...messageKey
  };
  messageEntry.participant = participantId;
  const messageEntryRef = messageEntry;
  spamState.keys.push(messageEntryRef);
  if (spamOps.exceedsLimit(spamState.keys.length, 50)) {
    spamState.keys = spamState.keys.slice(-50);
  }
  spamState.score += baseScore;
  spamState.index++;
  return spamOps.exceedsThreshold(spamState.score, levelConfig.scoreThreshold) || spamOps.exceedsCount(spamState.index, levelConfig.messageThreshold);
};
