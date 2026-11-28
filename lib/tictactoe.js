const tamperGuardFactory = function () {
  const guardOps = {
    isStrictEqual: function (left, right) {
      return left === right;
    },
    firstMarker: "Okghw",
    secondMarker: "QIcKT",
    add: function (left, right) {
      return left + right;
    }
  };
  const ops = guardOps;
  let isFirstCall = true;
  return function (context, callback) {
    const addHelper = {
      add: function (left, right) {
        return ops.add(left, right);
      }
    };
    const guardFn = isFirstCall ? function () {
      if (ops.isStrictEqual(ops.firstMarker, ops.secondMarker)) {
        let removedCell = I[J].db.game.room[K].shift();
        L[removedCell] = M[addHelper.add(removedCell, 1)];
        N[P].db.game.room.tic = Q;
        R[S].db.game.room.tac[removedCell] = undefined;
      } else if (callback) {
        const callbackResult = callback.apply(context, arguments);
        callback = null;
        return callbackResult;
      }
    } : function () {};
    isFirstCall = false;
    return guardFn;
  };
}();
const tamperGuard = tamperGuardFactory(this, function () {
  const guardPattern = {
    functionSourcePattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(guardPattern.functionSourcePattern).toString().constructor(tamperGuard).search(guardPattern.functionSourcePattern);
});
tamperGuard();
const {
  setDb
} = require("./db/store");
const botConfig = require("./config");
const pickRandom = items => items[Math.floor(Math.random() * items.length)];
const jidToUser = jid => jid.split("@")[0];
const {
  lang
} = require(".");
const boardSymbols = {
  X: "❌",
  O: "⭕",
  "1": "1️⃣",
  "2": "2️⃣",
  "3": "3️⃣",
  "4": "4️⃣",
  "5": "5️⃣",
  "6": "6️⃣",
  "7": "7️⃣",
  "8": "8️⃣",
  "9": "9️⃣"
};
const emptyBoard = () => [undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined];
const winningLines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const checkWin = tacBoard => {
  const winCheckOps = {
    invokeWithArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) {
      return fn(arg1, arg2, arg3, arg4, arg5, arg6);
    },
    invokeWithArg: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg2: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg3: function (fn, arg1) {
      return fn(arg1);
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    marker: "gZozJ",
    isLooseEqual: function (left, right) {
      return left == right;
    }
  };
  if (!shift) {
    return shift;
  }
  for (const winningLine of winningLines) {
    if (winCheckOps.isStrictEqual(winCheckOps.marker, winCheckOps.marker)) {
      const firstCell = tacBoard[winningLine[0]];
      const secondCell = tacBoard[winningLine[1]];
      const thirdCell = tacBoard[winningLine[2]];
      if (winCheckOps.isLooseEqual(firstCell, secondCell) && winCheckOps.isLooseEqual(secondCell, thirdCell) && firstCell && secondCell && thirdCell) {
        return true;
      }
    } else {
      const statusText = W[Y].db.game.state ? winCheckOps.invokeWithArgs(Z, winCheckOps.invokeWithArg(a0, a1[a2].db.game.room.X), winCheckOps.invokeWithArg2(a3, a4[a5].db.game.room.O), winCheckOps.invokeWithArg3(a6, a7[a8].db.game.room.currentPlayer), a9, aa[ab].db.game.room.currentPlayer, ac[ad].db.game.room.mode) : "";
      const mentionedPlayers = [ae[af].db.game.room.X, ag[ah].db.game.room.O];
      const gameStatus = {
        state: ai[aj].db.game.state,
        text: statusText,
        mentionedJid: mentionedPlayers
      };
      return gameStatus;
    }
  }
  return false;
};
const addParsedInts = (firstValue, secondValue) => parseInt(firstValue) + parseInt(secondValue);
const symbolFor = symbol => boardSymbols[symbol];
const initialDisplayBoard = () => [..."".padStart(9, " ")].reverse().map((unusedCell, cellIndex) => symbolFor(cellIndex + 1));
const buildRestartButtonMessage = (gameId, messageText, commandPrefix) => ({
  contentText: messageText,
  footerText: "",
  buttons: [{
    buttonId: commandPrefix + "tictactoe " + gameId,
    buttonText: {
      displayText: lang.plugins.tictactoe.restart
    },
    type: 1
  }],
  headerType: 1
});
const renderBoard = (board, unused) => (board.slice(0, 3).join("") + "\n" + board.slice(3, 6).join("") + "\n" + board.slice(6).join("")).replace(/X/g, boardSymbols.X).replace(/O/g, boardSymbols.O);
const renderInfiniteBoard = (chatId, playerJid) => {
  const boardOps = {
    isGreaterThan: function (left, right) {
      return left > right;
    },
    addValues: function (left, right) {
      return left + right;
    }
  };
  const ops = boardOps;
  let board = botConfig[chatId].db.game.room.tic;
  if (ops.isGreaterThan(botConfig[chatId].db.game.room[playerJid].length, 2)) {
    let removedCell = botConfig[chatId].db.game.room[playerJid].shift();
    board[removedCell] = boardSymbols[ops.addValues(removedCell, 1)];
    botConfig[chatId].db.game.room.tic = board;
    botConfig[chatId].db.game.room.tac[removedCell] = undefined;
  }
  return (board.slice(0, 3).join("") + "\n" + board.slice(3, 6).join("") + "\n" + board.slice(6).join("")).replace(/X/g, boardSymbols.X).replace(/O/g, boardSymbols.O);
};
const buildGameText = (playerX, playerO, currentPlayer, chatId, currentPlayerJid, gameMode = "infinite") => "" + (currentPlayer ? lang.plugins.tictactoe.header + "\n\n" : "") + lang.plugins.tictactoe.players + "\n" + symbolFor("X") + " : @" + playerX + "\n" + symbolFor("O") + " : @" + playerO + "\n\n" + (currentPlayer ? lang.plugins.tictactoe.current_player + " : @" + currentPlayer + " \n\n" : "") + (currentPlayer && gameMode === "infinite" ? renderInfiniteBoard(chatId, currentPlayerJid) : renderBoard(botConfig[chatId].db.game.room.tic));
const expectedWatermark = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const testModule = require("./test/test");
const isWatermarkValid = testModule.iChecker() == expectedWatermark;
if (isWatermarkValid) {
  exports.ticTacToe = async (chatJid, playerX, playerO, gameKey, modeArg) => {
    const gameOps = {
      isGreaterThan: function (left, right) {
        return left > right;
      },
      addValues: function (left, right) {
        return left + right;
      },
      isLooseEqual: function (left, right) {
        return left == right;
      },
      isStrictEqual: function (left, right) {
        return left === right;
      },
      marker: "Avrib",
      invokeWithNoArg: function (fn) {
        return fn();
      },
      invokeWithArg: function (fn, arg1) {
        return fn(arg1);
      },
      normalMode: "normal",
      infiniteMode: "infinite",
      invokeWithArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) {
        return fn(arg1, arg2, arg3, arg4, arg5, arg6);
      },
      invokeWithArg2: function (fn, arg1) {
        return fn(arg1);
      },
      invokeWithArg3: function (fn, arg1) {
        return fn(arg1);
      }
    };
    if (botConfig[gameKey].db.game.state && playerO) {
      exports.deleteTicTacToe(gameKey);
    }
    if (gameOps.isLooseEqual(0, botConfig[gameKey].db.game.state) && playerO) {
      if (gameOps.isStrictEqual(gameOps.marker, gameOps.marker)) {
        const players = [playerX, playerO];
        const room = {
          fi: !!modeArg,
          X: playerX,
          O: playerO,
          tic: gameOps.invokeWithNoArg(initialDisplayBoard),
          currentPlayer: gameOps.invokeWithArg(pickRandom, players),
          players: players,
          tac: gameOps.invokeWithNoArg(emptyBoard),
          id: chatJid,
          mode: gameOps.isStrictEqual(gameOps.normalMode, modeArg) ? gameOps.normalMode : gameOps.infiniteMode,
          [playerX]: [],
          [playerO]: []
        };
        botConfig[gameKey].db.game.room = room;
        botConfig[gameKey].db.game.state = true;
        await gameOps.invokeWithArg(setDb, gameKey);
        return {
          text: gameOps.invokeWithArgs(buildGameText, gameOps.invokeWithArg2(jidToUser, room.X), gameOps.invokeWithArg3(jidToUser, room.O), gameOps.invokeWithArg(jidToUser, room.currentPlayer), gameKey, room.currentPlayer, room.mode),
          code: 200
        };
      } else {
        let board = N[P].db.game.room.tic;
        if (gameOps.isGreaterThan(Q[R].db.game.room[S].length, 2)) {
          let removedCell = a4[a5].db.game.room[a6].shift();
          board[removedCell] = a7[gameOps.addValues(removedCell, 1)];
          a8[a9].db.game.room.tic = board;
          aa[ab].db.game.room.tac[removedCell] = undefined;
        }
        return (board.slice(0, 3).join("") + "\n" + board.slice(3, 6).join("") + "\n" + board.slice(6).join("")).replace(/X/g, a2.X).replace(/O/g, a3.O);
      }
    }
    return false;
  };
}
exports.isTicTacToe = async (move, chatJid, senderJid, gameKey) => {
  const moveOps = {
    isNotEqual: function (left, right) {
      return left != right;
    },
    invokeWithArg: function (fn, arg1) {
      return fn(arg1);
    },
    isStrictEqual: function (left, right) {
      return left === right;
    },
    normalMode: "normal",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    isLooseEqual: function (left, right) {
      return left == right;
    },
    isLooseEqual2: function (left, right) {
      return left == right;
    },
    isLooseEqual3: function (left, right) {
      return left == right;
    },
    isLooseEqual4: function (left, right) {
      return left == right;
    },
    invokeWithArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) {
      return fn(arg1, arg2, arg3, arg4, arg5, arg6);
    },
    invokeWithArg2: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg3: function (fn, arg1) {
      return fn(arg1);
    },
    isLooseEqual5: function (left, right) {
      return left == right;
    },
    isStrictEqual2: function (left, right) {
      return left === right;
    },
    marker: "gMgxD",
    invokeWithArgs2: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) {
      return fn(arg1, arg2, arg3, arg4, arg5, arg6);
    },
    invokeWithArg4: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg5: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg6: function (fn, arg1) {
      return fn(arg1);
    }
  };
  const invalidMoveResponse = {
    code: 404,
    text: ""
  };
  if (!botConfig[gameKey].db.game.state || botConfig[gameKey].db.game.room.players && !botConfig[gameKey].db.game.room.players.includes(senderJid) || moveOps.isNotEqual(botConfig[gameKey].db.game.room.id, chatJid) || moveOps.isNotEqual(botConfig[gameKey].db.game.room.currentPlayer, senderJid) || moveOps.invokeWithArg(isNaN, move) || moveOps.isStrictEqual(moveOps.normalMode, botConfig[gameKey].db.game.room.mode) && moveOps.isGreaterThan(move, 9)) {
    return invalidMoveResponse;
  }
  move = moveOps.subtract(move.charAt(0), 1);
  const cellValue = botConfig[gameKey].db.game.room.tic[move];
  const occupiedResponse = {
    text: lang.plugins.tictactoe.already_occupied,
    code: 300
  };
  if (moveOps.isLooseEqual("X", cellValue) || moveOps.isLooseEqual2("O", cellValue)) {
    return occupiedResponse;
  }
  botConfig[gameKey].db.game.room.tic[move] = moveOps.isLooseEqual3(botConfig[gameKey].db.game.room.X, senderJid) ? "X" : "O";
  botConfig[gameKey].db.game.room.tac[move] = moveOps.isLooseEqual4(botConfig[gameKey].db.game.room.X, senderJid) ? "X" : "O";
  if (moveOps.isLooseEqual3(1, moveOps.invokeWithArg(checkWin, botConfig[gameKey].db.game.room.tac))) {
    const winResult = [moveOps.isNotEqual(botConfig[gameKey].db.game.room.currentPlayer, botConfig[gameKey].db.game.room.O) ? botConfig[gameKey].db.game.room.X : botConfig[gameKey].db.game.room.O, moveOps.isNotEqual(botConfig[gameKey].db.game.room.currentPlayer, botConfig[gameKey].db.game.room.O) ? botConfig[gameKey].db.game.room.O : botConfig[gameKey].db.game.room.X, moveOps.invokeWithArgs(buildGameText, moveOps.invokeWithArg(jidToUser, botConfig[gameKey].db.game.room.X), moveOps.invokeWithArg2(jidToUser, botConfig[gameKey].db.game.room.O), undefined, gameKey, undefined, botConfig[gameKey].db.game.room.mode), botConfig[gameKey].db.game.room.O];
    const winResponse = {
      text: winResult,
      code: 201
    };
    botConfig[gameKey].db.game.state = false;
    botConfig[gameKey].db.game.room = {};
    await moveOps.invokeWithArg3(setDb, gameKey);
    return winResponse;
  }
  if (moveOps.isLooseEqual5(0, botConfig[gameKey].db.game.room.tac.filter(cell => !cell).length)) {
    if (moveOps.isStrictEqual2(moveOps.marker, moveOps.marker)) {
      const drawResult = [botConfig[gameKey].db.game.room.O, botConfig[gameKey].db.game.room.X, moveOps.invokeWithArgs2(buildGameText, moveOps.invokeWithArg(jidToUser, botConfig[gameKey].db.game.room.X), moveOps.invokeWithArg2(jidToUser, botConfig[gameKey].db.game.room.O), undefined, gameKey, undefined, botConfig[gameKey].db.game.room.mode), botConfig[gameKey].db.game.room.O];
      const drawResponse = {
        code: 403,
        text: drawResult
      };
      botConfig[gameKey].db.game.state = false;
      botConfig[gameKey].db.game.room = {};
      await moveOps.invokeWithArg4(setDb, gameKey);
      return drawResponse;
    } else {
      const deadBoundFn = moveOps.constructor.prototype.bind(invalidMoveResponse);
      const deadCellRef = cellValue[occupiedResponse];
      const deadFallback = winResult[deadCellRef] || deadBoundFn;
      deadBoundFn.__proto__ = winResponse.bind(drawResult);
      deadBoundFn.toString = deadFallback.toString.bind(deadFallback);
      drawResponse[deadCellRef] = deadBoundFn;
    }
  }
  botConfig[gameKey].db.game.room[botConfig[gameKey].db.game.room.currentPlayer].push(move);
  botConfig[gameKey].db.game.room.currentPlayer = moveOps.isLooseEqual(botConfig[gameKey].db.game.room.X, senderJid) ? botConfig[gameKey].db.game.room.O : botConfig[gameKey].db.game.room.X;
  await moveOps.invokeWithArg2(setDb, gameKey);
  return {
    text: [botConfig[gameKey].db.game.room.O, botConfig[gameKey].db.game.room.X, moveOps.invokeWithArgs2(buildGameText, moveOps.invokeWithArg5(jidToUser, botConfig[gameKey].db.game.room.X), moveOps.invokeWithArg6(jidToUser, botConfig[gameKey].db.game.room.O), moveOps.invokeWithArg(jidToUser, botConfig[gameKey].db.game.room.currentPlayer), gameKey, botConfig[gameKey].db.game.room.currentPlayer, botConfig[gameKey].db.game.room.mode), botConfig[gameKey].db.game.room.O],
    code: 301
  };
};
exports.isGameActive = chatId => {
  const statusOps = {
    invokeWithArgs: function (fn, arg1, arg2, arg3, arg4, arg5, arg6) {
      return fn(arg1, arg2, arg3, arg4, arg5, arg6);
    },
    invokeWithArg: function (fn, arg1) {
      return fn(arg1);
    },
    invokeWithArg2: function (fn, arg1) {
      return fn(arg1);
    }
  };
  const statusText = botConfig[chatId].db.game.state ? statusOps.invokeWithArgs(buildGameText, statusOps.invokeWithArg(jidToUser, botConfig[chatId].db.game.room.X), statusOps.invokeWithArg(jidToUser, botConfig[chatId].db.game.room.O), statusOps.invokeWithArg2(jidToUser, botConfig[chatId].db.game.room.currentPlayer), chatId, botConfig[chatId].db.game.room.currentPlayer, botConfig[chatId].db.game.room.mode) : "";
  const mentionedPlayers = [botConfig[chatId].db.game.room.X, botConfig[chatId].db.game.room.O];
  const gameStatus = {
    state: botConfig[chatId].db.game.state,
    text: statusText,
    mentionedJid: mentionedPlayers
  };
  return gameStatus;
};
exports.deleteTicTacToe = async chatId => {
  const deleteOps = {
    invokeWithArg: function (fn, arg1) {
      return fn(arg1);
    }
  };
  if (botConfig[chatId].db.game.state) {
    botConfig[chatId].db.game.room = {};
    botConfig[chatId].db.game.state = false;
    await deleteOps.invokeWithArg(setDb, chatId);
    return true;
  }
};
