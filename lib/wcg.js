const getGlobalObject = function () {
  const guardHelpers = {
    callFn: function (func, arg) {
      return func(arg);
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    notEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    markerJ: "FLmpw",
    hasKey: function (leftOperand, rightOperand) {
      return leftOperand in rightOperand;
    },
    isLooseEqual: function (leftOperand, rightOperand) {
      return leftOperand == rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    markerB: "XQOYg"
  };
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      hasKey: function (leftOperand, rightOperand) {
        return guardHelpers.hasKey(leftOperand, rightOperand);
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return guardHelpers.isLooseEqual(leftOperand, rightOperand);
      },
      isEqual: function (leftOperand, rightOperand) {
        return guardHelpers.isEqual(leftOperand, rightOperand);
      }
    };
    if (guardHelpers.isEqual(guardHelpers.markerB, guardHelpers.markerB)) {
      const guardFn = isFirstCall ? function () {
        const guardOps = {
          callFn: function (func, arg) {
            return guardHelpers.callFn(func, arg);
          },
          concat: function (leftOperand, rightOperand) {
            return guardHelpers.concat(leftOperand, rightOperand);
          },
          functionPrefix: guardHelpers.functionPrefix,
          returnThisSnippet: guardHelpers.returnThisSnippet
        };
        if (guardHelpers.notEqual(guardHelpers.markerJ, guardHelpers.markerJ)) {
          thisArg = guardOps.callFn(callback, guardOps.concat(guardOps.concat(guardOps.functionPrefix, guardOps.returnThisSnippet), ");"))();
        } else if (callback) {
          const result = callback.apply(thisArg, arguments);
          callback = null;
          return result;
        }
      } : function () {};
      isFirstCall = false;
      return guardFn;
    } else if (checkState.hasKey(deadRoomKey, this.room) && checkState.isLooseEqual(0, this.room[deadStateField].state) && checkState.isEqual(this.room[deadCreatorField].creatorId, deadCreatorValue)) {
      this.room[deadRoomIndex].time = 0;
    }
  };
}();
const devtoolsCheck = getGlobalObject(this, function () {
  const patternConfig = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(patternConfig.regexPattern).toString().constructor(devtoolsCheck).search(patternConfig.regexPattern);
});
devtoolsCheck();
const {
  loadBaileys: loadBaileys
} = require("./baileys");
const path = require("path");
const {
  existsSync: existsSync,
  writeFileSync: writeFileSync,
  readFileSync: readFileSync
} = require("fs-extra");
const WordDictionary = require("./class/Wcg");
const {
  getBuffer: getBuffer
} = require("./fetch");
let baileys;
const alphabet = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
const stripJidSuffix = (jid = "") => jid.replace("@s.whatsapp.net", "").replace("@lid", "");
const utils = require("./utils");
const config = require("./config");
const {
  lang: lang
} = require(".");
const wordListUrl = "https://gist.githubusercontent.com/lyfe00011/dc86b4db7c6eafe5a57c3390adb26dfb/raw/word.txt";
function newPlayerStats(playerId) {
  const playerStats = {
    id: playerId,
    longest_word: "",
    word_count: 0,
    letter_count: 0
  };
  return playerStats;
}
function shuffleArray(array) {
  const shuffleOps = {
    subtract: function (leftOperand, rightOperand) {
      return leftOperand - rightOperand;
    },
    isGreaterThan: function (leftOperand, rightOperand) {
      return leftOperand > rightOperand;
    },
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    markerI: "CyaDt",
    markerH: "rEMxz",
    multiply: function (leftOperand, rightOperand) {
      return leftOperand * rightOperand;
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    }
  };
  const ops = shuffleOps;
  for (let index = ops.subtract(array.length, 1); ops.isGreaterThan(index, 0); index--) {
    if (ops.isEqual(ops.markerI, ops.markerH)) {
      const deadResult = ops.apply(index, arguments);
      deadValue = null;
      return deadResult;
    } else {
      const randomIndex = Math.floor(ops.multiply(Math.random(), ops.concat(index, 1)));
      const tempItem = array[index];
      array[index] = array[randomIndex];
      array[randomIndex] = tempItem;
    }
  }
  return array;
}
const difficultyLabel = isHardMode => isHardMode ? "hard" : "easy";
function formatDuration(totalSeconds) {
  const date = new Date(null);
  date.setSeconds(totalSeconds);
  return date.toISOString().slice(11, 19);
}
exports.wcg = {
  dict: "",
  room: {},
  _ensureDict: async function () {
    const dictOps = {
      wordListPath: "../word.txt",
      callFn: function (func, arg) {
        return func(arg);
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      markerG: "qLjtm",
      wordListDownloadError: "failed to download word.txt",
      callWithArgs: function (func, firstArg, secondArg, thirdArg) {
        return func(firstArg, secondArg, thirdArg);
      },
      utf8Encoding: "utf8",
      callWithArgs_2: function (func, firstArg, secondArg) {
        return func(firstArg, secondArg);
      }
    };
    if (this.dict) {
      return this.dict;
    }
    const dictPath = path.join(__dirname, dictOps.wordListPath);
    if (!dictOps.callFn(existsSync, dictPath)) {
      if (dictOps.isEqual(dictOps.markerG, dictOps.markerG)) {
        const downloadedData = await dictOps.callFn(getBuffer, wordListUrl);
        if (!downloadedData || !downloadedData.buffer) {
          throw new Error(dictOps.wordListDownloadError);
        }
        dictOps.callWithArgs(writeFileSync, dictPath, downloadedData.buffer, dictOps.utf8Encoding);
      } else {
        const emptyPlayerStats = {
          id: dictPath,
          longest_word: "",
          word_count: 0,
          letter_count: 0
        };
        return emptyPlayerStats;
      }
    }
    this.dict = new WordDictionary(dictOps.callWithArgs_2(readFileSync, dictPath, dictOps.utf8Encoding));
    return this.dict;
  },
  end: async function (chatId, hostId, sessionKey) {
    const endOps = {
      missingSessionError: "missing session",
      invoke: function (func) {
        return func();
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      }
    };
    if (!config[sessionKey]) {
      throw new Error(endOps.missingSessionError);
    }
    const gameEndsMessage = {
      text: lang.plugins.wcg.game_ends
    };
    if (!config[sessionKey].sock) {
      baileys ||= await endOps.invoke(loadBaileys);
      await baileys.delay(10000);
    }
    if (this.room[chatId] && endOps.isEqual(this.room[chatId].creatorId, hostId)) {
      this.room[chatId].state = -1;
      delete this.room[chatId];
      await config[sessionKey].sock.sendMessage(chatId, gameEndsMessage, {
        ephemeralExpiration: utils.expiration.get(chatId)
      });
    }
  },
  quit: async function (chatId, playerId, sessionKey) {
    const quitOps = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      }
    };
    const ops = quitOps;
    if (ops.isEqual(0, this.room[chatId].state) && this.room[chatId].players[playerId]) {
      delete this.room[chatId].players[playerId];
      this.room[chatId].participants = this.room[chatId].participants.filter(participantId => participantId != playerId);
    }
  },
  get_char: function (chatId, lastWord) {
    const charOps = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      randomMode: "random",
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      }
    };
    const ops = charOps;
    const nextLetter = ops.isEqual(ops.randomMode, this.room[chatId].mode) ? alphabet[Math.round(ops.multiply(Math.random(), alphabet.length))] || "L" : lastWord.charAt(ops.subtract(lastWord.length, 1)).toUpperCase();
    this.room[chatId].current.letter = nextLetter;
  },
  start_game: async function (chatId, hostId, mode, sessionKey, difficulty = "easy") {
    const startOps = {
      hasKey: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      hardModeName: "hard",
      hardLabel: "Hard",
      easyLabel: "Easy",
      markerE: "TaGIn",
      markerC: "BWNpK",
      wordListUnavailableMsg: "word list unavailable — try again later"
    };
    const ops = startOps;
    if (ops.hasKey(chatId, this.room)) {
      if (ops.isLooseEqual(0, this.room[chatId].state)) {
        this.room[chatId].hardMode = ops.isEqual(ops.hardModeName, difficulty.toLowerCase());
        const modeLabel = this.room[chatId].hardMode ? ops.hardLabel : ops.easyLabel;
        return await config[sessionKey].sock.sendMessage(chatId, {
          text: lang.plugins.wcg.mode_update.format(modeLabel)
        });
      }
    } else if (ops.isEqual(ops.markerE, ops.markerC)) {
      if (hostId) {
        const deadResult = startOps.apply(ops, arguments);
        deadModeLabel = null;
        return deadResult;
      }
    } else {
      try {
        await this._ensureDict();
      } catch (error) {
        const unavailableMessage = {
          text: ops.wordListUnavailableMsg
        };
        if (config[sessionKey]?.sock) {
          await config[sessionKey].sock.sendMessage(chatId, unavailableMessage);
        }
        return;
      }
      this.room[chatId] = {
        hardMode: ops.isEqual(ops.hardModeName, difficulty.toLowerCase()),
        mode: mode,
        creatorId: hostId,
        start: 0,
        state: 0,
        paused: false,
        used: [],
        players: {},
        joined: 0,
        time: 59,
        words: 0,
        round: 0,
        turnIndex: 0,
        cool: 40,
        participants: [],
        current: {
          player: "",
          size: 3,
          time: 40,
          next: "",
          letter: ""
        }
      };
      await this.main(chatId, hostId, sessionKey);
    }
  },
  exist: function (word) {
    return this.dict.isWord(word.toLowerCase());
  },
  start: async function (chatId, hostId) {
    const startOps = {
      hasKey: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      }
    };
    const ops = startOps;
    if (ops.hasKey(chatId, this.room) && ops.isLooseEqual(0, this.room[chatId].state) && ops.isEqual(this.room[chatId].creatorId, hostId)) {
      this.room[chatId].time = 0;
    }
  },
  isWord: async function (chatId, playerId, word, quotedMessage, sessionKey) {
    const wordOps = {
      hasKey: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      isLooseNotEqual: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      isLooseNotEqual_2: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      isLooseNotEqual_3: function (leftOperand, rightOperand) {
        return leftOperand != rightOperand;
      },
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      invoke: function (func) {
        return func();
      }
    };
    if (!wordOps.hasKey(chatId, this.room) || wordOps.isLooseNotEqual(1, this.room[chatId].state) || wordOps.isLooseNotEqual_2(this.room[chatId].current.player, playerId) || !this.room[chatId].participants.includes(playerId)) {
      return false;
    }
    if (this.room[chatId].paused) {
      return;
    }
    const alreadyUsedMessage = {
      text: lang.plugins.wcg.already_used
    };
    word = word.toLowerCase();
    if (this.room[chatId].used.includes(word)) {
      return await config[sessionKey].sock.sendMessage(chatId, alreadyUsedMessage, {
        ephemeralExpiration: utils.expiration.get(chatId),
        quoted: quotedMessage
      });
    }
    if (wordOps.isLooseNotEqual_3(word.charAt(0).toUpperCase(), this.room[chatId].current.letter)) {
      return await config[sessionKey].sock.sendMessage(chatId, {
        text: lang.plugins.wcg.not_starting_with.format(this.room[chatId].current.letter)
      }, {
        ephemeralExpiration: utils.expiration.get(chatId),
        quoted: quotedMessage
      });
    }
    if (wordOps.isLessThan(word.length, this.room[chatId].current.size)) {
      return await config[sessionKey].sock.sendMessage(chatId, {
        text: lang.plugins.wcg.length_limit.format(this.room[chatId].current.size)
      }, {
        ephemeralExpiration: utils.expiration.get(chatId),
        quoted: quotedMessage
      });
    }
    const notInListMessage = {
      text: lang.plugins.wcg.not_in_list
    };
    if (!this.dict.isWord(word)) {
      return await config[sessionKey].sock.sendMessage(chatId, notInListMessage, {
        ephemeralExpiration: utils.expiration.get(chatId),
        quoted: quotedMessage
      });
    }
    this.room[chatId].paused = true;
    this.room[chatId].current.time = this.room[chatId].cool;
    this.room[chatId].used.push(word);
    this.room[chatId].words++;
    const reactionContent = {
      text: "✅",
      key: quotedMessage.key
    };
    const reactionMessage = {
      react: reactionContent
    };
    const reactionPayload = reactionMessage;
    this.get_char(chatId, word);
    this.room[chatId].players[playerId].word_count++;
    if (wordOps.isGreaterThan(word.length, this.room[chatId].players[playerId].letter_count)) {
      this.room[chatId].players[playerId].longest_word = word;
      this.room[chatId].players[playerId].letter_count = word.length;
    }
    await this.trun(chatId, sessionKey);
    baileys ||= await wordOps.invoke(loadBaileys);
    await baileys.delay(200);
    await config[sessionKey].sock.sendMessage(chatId, reactionPayload, {
      ephemeralExpiration: utils.expiration.get(chatId)
    });
    return true;
  },
  trun: async function (chatId, sessionKey) {
    const turnOps = {
      isLessOrEqual: function (leftOperand, rightOperand) {
        return leftOperand <= rightOperand;
      },
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      modulo: function (leftOperand, rightOperand) {
        return leftOperand % rightOperand;
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      callFn: function (func, arg) {
        return func(arg);
      }
    };
    if (this.room[chatId]) {
      if (turnOps.isLessOrEqual(this.room[chatId].turnIndex, 0)) {
        this.room[chatId].turnIndex = this.room[chatId].participants.length;
        if (this.room[chatId].hardMode && turnOps.isLessThan(this.room[chatId].current.size, 13) || turnOps.isLooseEqual(turnOps.modulo(this.room[chatId].round, 3), 0) && turnOps.isLessThan(this.room[chatId].current.size, 13)) {
          this.room[chatId].current.size++;
        }
        if (this.room[chatId].hardMode && turnOps.isGreaterThan(this.room[chatId].cool, 20) || turnOps.isGreaterThan(this.room[chatId].cool, 20) && turnOps.isLooseEqual(turnOps.modulo(this.room[chatId].round, 4), 0)) {
          this.room[chatId].cool -= 5;
        }
        this.room[chatId].round++;
      }
      this.room[chatId].turnIndex--;
      this.room[chatId].current.time = this.room[chatId].cool;
      this.room[chatId].current.player = this.room[chatId].participants[0];
      this.room[chatId].current.next = this.room[chatId].participants[1];
      this.room[chatId].participants.push(this.room[chatId].participants.shift());
      await config[sessionKey].sock.sendMessage(chatId, {
        text: lang.plugins.wcg.turn_info.format(turnOps.callFn(stripJidSuffix, this.room[chatId].current.player), turnOps.callFn(stripJidSuffix, this.room[chatId].current.next), this.room[chatId].current.letter, this.room[chatId].current.size, this.room[chatId].participants.length, this.room[chatId].joined, this.room[chatId].current.time, this.room[chatId].words),
        mentions: [this.room[chatId].current.player, this.room[chatId].current.next]
      }, {
        ephemeralExpiration: utils.expiration.get(chatId)
      });
      this.room[chatId].paused = false;
    }
  },
  sub_main: async function (chatId, sessionKey) {
    const gameLoopOps = {
      callFn: function (func, arg) {
        return func(arg);
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      concat_2: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      functionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      callFn_2: function (func, arg) {
        return func(arg);
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      invoke: function (func) {
        return func();
      },
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      markerK: "KDhaf",
      callFn_3: function (func, arg) {
        return func(arg);
      },
      isLooseEqual_2: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      divide: function (leftOperand, rightOperand) {
        return leftOperand / rightOperand;
      },
      divide_2: function (leftOperand, rightOperand) {
        return leftOperand / rightOperand;
      },
      callFn_4: function (func, arg) {
        return func(arg);
      }
    };
    if (this.room[chatId]) {
      this.room[chatId].start = new Date().getTime();
      this.room[chatId].participants = gameLoopOps.callFn_2(shuffleArray, this.room[chatId].participants);
      this.room[chatId].current.letter = alphabet[Math.round(gameLoopOps.multiply(Math.random(), alphabet.length))] || "L";
      this.room[chatId].turnIndex = this.room[chatId].participants.length;
      await this.trun(chatId, sessionKey);
      while (gameLoopOps.isLooseEqual(1, this.room[chatId].state)) {
        baileys ||= await gameLoopOps.invoke(loadBaileys);
        await baileys.delay(1000);
        if (!config[sessionKey].sock) {
          continue;
        }
        this.room[chatId].current.time--;
        const participantCount = this.room[chatId].participants.length;
        const currentPlayer = this.room[chatId].current.player;
        const nextPlayer = this.room[chatId].current.next;
        if (gameLoopOps.isLessThan(this.room[chatId].current.time, 0)) {
          if (gameLoopOps.isEqual(gameLoopOps.markerK, gameLoopOps.markerK)) {
            this.room[chatId].participants = this.room[chatId].participants.filter(participantId => participantId != currentPlayer);
            await config[sessionKey].sock.sendMessage(chatId, {
              text: lang.plugins.wcg.timeout.format(gameLoopOps.callFn_3(stripJidSuffix, currentPlayer)),
              mentions: [currentPlayer]
            }, {
              ephemeralExpiration: utils.expiration.get(chatId)
            });
            if (gameLoopOps.isLooseEqual_2(2, participantCount)) {
              const elapsedSeconds = gameLoopOps.subtract(gameLoopOps.divide(new Date().getTime(), 1000), gameLoopOps.divide_2(this.room[chatId].start, 1000));
              const topPlayer = Object.values(this.room[chatId].players).reduce((bestPlayer, player) => player.letter_count > bestPlayer.letter_count ? player : bestPlayer);
              this.room[chatId].state = -1;
              await config[sessionKey].sock.sendMessage(chatId, {
                text: lang.plugins.wcg.winner.format(gameLoopOps.callFn(stripJidSuffix, nextPlayer), this.room[chatId].words, topPlayer.longest_word, topPlayer.letter_count, gameLoopOps.callFn_4(stripJidSuffix, topPlayer.id), gameLoopOps.callFn(formatDuration, elapsedSeconds)),
                mentions: [nextPlayer, topPlayer.id]
              }, {
                ephemeralExpiration: utils.expiration.get(chatId)
              });
              return delete this.room[chatId];
            }
            await this.trun(chatId, sessionKey);
          } else {
            let deadResult;
            try {
              deadResult = deadDecoder.callFn(currentPlayer, deadDecoder.concat(deadDecoder.concat_2(deadDecoder.functionPrefix, deadDecoder.returnThisSnippet), ");"))();
            } catch (deadError) {
              deadResult = deadElapsed;
            }
            return deadResult;
          }
        }
      }
    }
  },
  join: async function (chatId, playerId, sessionKey) {
    const joinOps = {
      hasKey: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      hasKey_2: function (leftOperand, rightOperand) {
        return leftOperand in rightOperand;
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      callFn: function (func, arg) {
        return func(arg);
      },
      callFn_2: function (func, arg) {
        return func(arg);
      }
    };
    return joinOps.hasKey(chatId, this.room) && !joinOps.hasKey_2(playerId, this.room[chatId].players) && joinOps.isLooseEqual(0, this.room[chatId].state) && !this.room[chatId].paused && (this.room[chatId].players[playerId] = joinOps.callFn(newPlayerStats, playerId), this.room[chatId].participants.push(playerId), this.room[chatId].joined++, await config[sessionKey].sock.sendMessage(chatId, {
      text: lang.plugins.wcg.joined.format(joinOps.callFn_2(stripJidSuffix, playerId)),
      mentions: [playerId]
    }, {
      ephemeralExpiration: utils.expiration.get(chatId)
    }), true);
  },
  main: async function (chatId, hostId, sessionKey) {
    const mainOps = {
      subtract: function (leftOperand, rightOperand) {
        return leftOperand - rightOperand;
      },
      isGreaterThan: function (leftOperand, rightOperand) {
        return leftOperand > rightOperand;
      },
      multiply: function (leftOperand, rightOperand) {
        return leftOperand * rightOperand;
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      callFn: function (func, arg) {
        return func(arg);
      },
      invoke: function (func) {
        return func();
      },
      isLooseEqual: function (leftOperand, rightOperand) {
        return leftOperand == rightOperand;
      },
      notEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      markerA: "jbUAT",
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      markerD: "tQotX",
      markerF: "RpfJe",
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      callFn_2: function (func, arg) {
        return func(arg);
      }
    };
    await config[sessionKey].sock.sendMessage(chatId, {
      text: lang.plugins.wcg.starting.format(mainOps.callFn(difficultyLabel, this.room[chatId].hardMode))
    }, {
      ephemeralExpiration: utils.expiration.get(chatId)
    });
    baileys ||= await mainOps.invoke(loadBaileys);
    await baileys.delay(200);
    await this.join(chatId, hostId, sessionKey);
    while (this.room[chatId] && mainOps.isLooseEqual(0, this.room[chatId].state)) {
      if (mainOps.notEqual(mainOps.markerA, mainOps.markerA)) {
        for (let deadIndex = mainOps.subtract(deadArray.length, 1); mainOps.isGreaterThan(deadIndex, 0); deadIndex--) {
          const deadRandomIndex = deadMath.floor(mainOps.multiply(deadRandom.random(), mainOps.concat(deadIndex, 1)));
          const deadTempItem = deadSource[deadIndex];
          deadTarget[deadIndex] = deadSource2[deadRandomIndex];
          deadTarget2[deadRandomIndex] = deadTempItem;
        }
        return deadResult;
      } else {
        if (!this.room[chatId]) {
          return;
        }
        baileys ||= await mainOps.invoke(loadBaileys);
        await baileys.delay(1000);
        if (config[sessionKey].sock) {
          if (mainOps.isEqual(mainOps.markerD, mainOps.markerF)) {
            const deadRandomIndex = deadMath.floor(mainOps.multiply(deadRandom.random(), mainOps.concat(deadLength, 1)));
            const deadTempItem = deadArray[deadKey];
            deadTargetArray[deadTargetKey] = deadSourceArray[deadRandomIndex];
            deadTargetArray2[deadRandomIndex] = deadTempItem;
          } else {
            const terminatedMessage = {
              text: lang.plugins.wcg.terminated
            };
            if (!mainOps.isGreaterThan(this.room[chatId].time, 0)) {
              if (mainOps.isLessThan(this.room[chatId].participants.length, 2)) {
                this.room[chatId].paused = true;
                await config[sessionKey].sock.sendMessage(chatId, terminatedMessage, {
                  ephemeralExpiration: utils.expiration.get(chatId)
                });
                delete this.room[chatId];
                return;
              } else {
                this.room[chatId].state = 1;
                this.sub_main(chatId, sessionKey);
                return;
              }
            }
            this.room[chatId].time--;
            if ([15, 30, 44].includes(this.room[chatId].time)) {
              await config[sessionKey].sock.sendMessage(chatId, {
                text: lang.plugins.wcg.starts_in.format(this.room[chatId].time, mainOps.callFn_2(difficultyLabel, this.room[chatId].hardMode), mainOps.isGreaterThan(this.room[chatId].participants.length, 1) ? lang.plugins.wcg.players_count.format(this.room[chatId].participants.length) : "")
              }, {
                ephemeralExpiration: utils.expiration.get(chatId)
              });
            }
          }
        }
      }
    }
  }
};
