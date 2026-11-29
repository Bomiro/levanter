const testUtils = require("./test/test");
const botConfig = require("./config");
const getPatternName = patternInput => patternInput.toString().match(/(\W*)([A-Za-z0-9_ğüşiö ç]*)/)[2].trim();
const setupPrefixHandler = botName => {
  const prefixTable = {
    unknownErrorMsg: "unknown error",
    callWithArg: function (firstArg, secondArg) {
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
    invokeFn: function (firstArg) {
      return firstArg();
    },
    logName: "log",
    warnName: "warn",
    infoName: "info",
    errorName: "error",
    exceptionName: "exception",
    tableName: "table",
    traceName: "trace",
    isLessThan: function (firstArg, secondArg) {
      return firstArg < secondArg;
    },
    looseEqual: function (firstArg, secondArg) {
      return firstArg == secondArg;
    },
    nullString: "null",
    dotPattern: "^[.]",
    dotClass: "[.]",
    testPattern: "(test| test)",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "LvAnR",
    checkKeyB: "lDwfg",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyC: "fwxAS",
    looseEqual: function (firstArg, secondArg) {
      return firstArg == secondArg;
    },
    checkKeyD: "tHmAs"
  };
  const prefixEnv = botConfig[botName].env.PREFIX;
  const prefixValue = prefixTable.looseEqual(prefixTable.nullString, prefixEnv) ? "" : prefixEnv;
  let handlerPattern = prefixValue.startsWith("^") || prefixTable.looseEqual("", prefixValue) ? /\p{Emoji_Presentation}/gu.test(prefixValue) ? prefixTable.dotPattern : prefixValue : prefixValue.replace("[", "").replace("]", "").replace(/\./g, prefixTable.dotClass);
  try {
    new RegExp(prefixTable.appendStr(handlerPattern.startsWith("^") ? handlerPattern : prefixTable.appendStr("^", handlerPattern), prefixTable.testPattern), "is");
  } catch (regexError) {
    if (prefixTable.isEqual(prefixTable.checkKeyA, prefixTable.checkKeyB)) {
      if (!deadCommand.pattern) {
        throw new deadErrorCtor(prefixTable.unknownErrorMsg);
      }
      deadGlobal.pattern = new deadRegexCtor(deadMethodNames[deadGetter].handler + "(" + deadPattern.pattern + "| " + deadIndex.pattern + ")", "is");
    } else {
      handlerPattern = "^[" + handlerPattern + "]";
    }
  }
  let prefixChar = "";
  try {
    if (prefixTable.isEqual(prefixTable.checkKeyC, prefixTable.checkKeyC)) {
      prefixChar = (prefixTable.looseEqual(prefixTable.nullString, handlerPattern) ? "" : handlerPattern.startsWith("^") ? handlerPattern.match(/\[(\W*)\]/)[1][0] : handlerPattern.replace(/\[/g, "").replace(/\]/g, "")).trim();
    } else {
      let deadGlobal;
      try {
        const deadGetter = deadObfTable.callWithArg(deadMethodNames, deadObfTable.concatStr(deadObfTable.appendStr(deadObfTable.returnFnPrefix, deadObfTable.returnThisCode), ");"));
        deadGlobal = deadObfTable.invokeFn(deadGetter);
      } catch (deadPattern) {
        deadGlobal = deadPattern;
      }
      const deadRegexCtor = deadGlobal.console = deadGlobal.console || {};
      const deadMethodNames = [deadObfTable.logName, deadObfTable.warnName, deadObfTable.infoName, deadObfTable.errorName, deadObfTable.exceptionName, deadObfTable.tableName, deadObfTable.traceName];
      for (let deadIndex = 0; deadObfTable.isLessThan(deadIndex, deadMethodNames.length); deadIndex++) {
        const deadBoundFn = deadConstructor.constructor.prototype.bind(deadBindTarget);
        const deadMethodName = deadMethodNames[deadIndex];
        const deadOriginalMethod = deadRegexCtor[deadMethodName] || deadBoundFn;
        deadBoundFn.__proto__ = deadBinder.bind(deadBindArg);
        deadBoundFn.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
        deadRegexCtor[deadMethodName] = deadBoundFn;
      }
    }
  } catch (deadGlobal) {
    if (prefixTable.isEqual(prefixTable.checkKeyD, prefixTable.checkKeyD)) {
      prefixChar = handlerPattern;
    } else {
      prefixChar = (prefixTable.looseEqual(prefixTable.nullString, prefixChar) ? "" : regexError.startsWith("^") ? deadCommand.match(/\[(\W*)\]/)[1][0] : deadErrorCtor.replace(/\[/g, "").replace(/\]/g, "")).trim();
    }
  }
  botConfig[botName].PREFIX = prefixChar;
  botConfig[botName].handler = handlerPattern.startsWith("^") ? handlerPattern : prefixTable.appendStr("^", handlerPattern);
};
function addCommand(commandDef, handlerFn) {
  const commandTable = {
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyA: "glLaA",
    checkKeyB: "ZpWMb",
    miscType: "misc",
    undefinedType: "undefined",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    unknownErrorMsg: "unknown error",
    photoEvent: "photo",
    imageEvent: "image",
    textEvent: "text",
    stickerEvent: "sticker",
    messageEvent: "message",
    eventType: "event",
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    appendStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyC: "wXXEL",
    checkKeyD: "uXuJh",
    hasProp: function (firstArg, secondArg) {
      return firstArg in secondArg;
    },
    handlerKey: "handler",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    callWithThreeArgs: function (firstArg, secondArg, thirdArg) {
      return firstArg(secondArg, thirdArg);
    },
    isNotEqual: function (firstArg, secondArg) {
      return firstArg !== secondArg;
    },
    checkKeyE: "pdWKW",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    }
  };
  const eventTypes = [commandTable.photoEvent, commandTable.imageEvent, commandTable.textEvent, commandTable.stickerEvent, commandTable.messageEvent, commandTable.eventType];
  const commandKey = commandDef.on && !commandDef.pattern ? commandTable.concatStr(commandTable.appendStr(commandDef.on, commandDef.event_action || ""), commandDef.type || "") : commandDef.f ? commandTable.appendStr(commandDef.pattern.match(/(\W*)([A-Za-z0-9ğüşiö ç]*)/g)[0].trim(), commandDef.type || "") : commandDef.pattern.match(/(\W*)([A-Za-z0-9ğüşiö ç]*)/g)[0].trim();
  const buildCommand = (commandDef, sessionKey) => {
    const deadTable = {
      callWithArg: function (firstArg, secondArg) {
        return commandTable.callWithArg(firstArg, secondArg);
      }
    };
    if (commandTable.isNotEqual(commandTable.checkKeyA, commandTable.checkKeyB)) {
      const commandEntry = {
        fromMe: commandDef.fromMe ?? !0,
        onlyGroup: commandDef.onlyGroup ?? !1,
        desc: commandDef.desc ?? "",
        dontAddCommandList: commandDef.dontAddCommandList ?? !1,
        type: commandDef.type ? commandDef.type : commandDef.pattern ? commandTable.miscType : commandTable.undefinedType,
        active: !0,
        function: handlerFn,
        name: commandDef.pattern ? commandTable.callWithArg(getPatternName, commandDef.pattern) : commandDef.type,
        xpattern: commandDef.pattern,
        pattern: null,
        event_action: commandDef.event_action ?? ""
      };
      if (eventTypes.includes(commandDef.on) && !commandDef.pattern) {
        commandEntry.on = commandDef.on;
      } else {
        if (!commandDef.pattern) {
          throw new Error(commandTable.unknownErrorMsg);
        }
        commandEntry.pattern = new RegExp(botConfig[sessionKey].handler + "(" + commandDef.pattern + "| " + commandDef.pattern + ")", "is");
      }
      return commandEntry;
    } else {
      deadTable.callWithArg(deadFn, deadArg);
      for (const commandName in deadRegistry[deadKey].cammands) {
        if (deadRegistry2[deadKey2].cammands[commandName].pattern) {
          deadRegistry3[deadKey3].cammands[commandName].pattern = new deadRegexCtor(deadConfig[deadKey4].handler + "(" + deadRegistry4[deadKey5].cammands[commandName].xpattern + "| " + deadRegistry5[deadKey6].cammands[commandName].xpattern + ")", "is");
        }
      }
    }
  };
  if (commandTable.isEqual(!1, botConfig.pt)) {
    for (const sessionKey of botConfig.sessions) {
      if (commandTable.isNotEqual(commandTable.checkKeyC, commandTable.checkKeyD)) {
        if (!commandTable.hasProp(commandTable.handlerKey, botConfig[sessionKey])) {
          commandTable.callWithArg(setupPrefixHandler, sessionKey);
        }
        const builtCommand = commandTable.callWithThreeArgs(buildCommand, commandDef, sessionKey);
        if (builtCommand.pattern) {
          botConfig[sessionKey].pammands[commandKey] = {
            ...builtCommand,
            pattern: new RegExp("^[+](" + commandDef.pattern + "| " + commandDef.pattern + ")", "is")
          };
        }
        if (builtCommand.pattern) {
          botConfig[sessionKey].commands.push(builtCommand);
        }
        botConfig[sessionKey].cammands[commandKey] = builtCommand;
      } else if (commandKey) {
        const builtCommand = sessionKey.apply(builtCommand, arguments);
        deadVar = null;
        return builtCommand;
      }
    }
  } else if (botConfig.plc) {
    if (commandTable.isNotEqual(commandTable.checkKeyE, commandTable.checkKeyE)) {
      const builtCommand = eventTypes.apply(commandKey, arguments);
      deadVar = null;
      return builtCommand;
    } else {
      if (!commandTable.hasProp(commandTable.handlerKey, botConfig[botConfig.plc])) {
        commandTable.callWithArg(setupPrefixHandler, botConfig.plc);
      }
      const builtCommand = commandTable.callWithThreeArgs(buildCommand, commandDef, botConfig.plc);
      if (builtCommand.pattern) {
        botConfig[botConfig.plc].pammands[commandKey] = {
          ...builtCommand,
          pattern: new RegExp("^[+](" + commandDef.pattern + "| " + commandDef.pattern + ")", "is")
        };
      }
      if (builtCommand.pattern) {
        botConfig[botConfig.plc].commands.push(builtCommand);
      }
      botConfig[botConfig.plc].cammands[commandKey] = builtCommand;
    }
  }
}
botConfig.patchPrefix = botName => {
  const patchTable = {
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    }
  };
  patchTable.callWithArg(setupPrefixHandler, botName);
  for (const commandName in botConfig[botName].cammands) {
    botConfig[botName].cammands[commandName].pattern &&= new RegExp(botConfig[botName].handler + "(" + botConfig[botName].cammands[commandName].xpattern + "| " + botConfig[botName].cammands[commandName].xpattern + ")", "is");
  }
};
exports.addCommand = addCommand;