(function () {
  const operatorHelpers = {
    add: function (a, b) {
      return a + b;
    },
    inputKey: "input",
    applyFunction: function (fn, arg) {
      return fn(arg);
    },
    invokeFunction: function (fn) {
      return fn();
    }
  };
})();
const fontStyleMap = {
  "1": "bold",
  "2": "sans-italic",
  "3": "bold-italic",
  "4": "sans",
  "5": "boldSans",
  "6": "boldItalic",
  "7": "uu",
  "8": "gg",
  "9": "script",
  "10": "cursive",
  "11": "oldEnglish",
  "12": "medieval",
  "13": "doubleStruck",
  "14": "mono",
  "15": "cc",
  "16": "round",
  "17": "round-b",
  "18": "squares",
  "19": "invertedSquares",
  "20": "wideText",
  "21": "superscript",
  "22": "bb",
  "23": "subscript",
  "24": "small-caps",
  "25": "coptic",
  "26": "wavy",
  "27": "flag",
  "28": "bentText",
  "29": "china",
  "30": "cyrilic-to-latin",
  "31": "upside-down",
  "32": "futureAlien",
  "33": "xx",
  "34": "squiggle6",
  "35": "squiggle3",
  "36": "asianStyle",
  "37": "squiggle4",
  "38": "neon",
  "39": "currency",
  "40": "symbols",
  "41": "squiggle",
  "42": "upperAngles",
  "43": "taiViet",
  "44": "smallcaps",
  "45": "littleTiny",
  "46": "superTiny",
  "47": "tt"
};
exports.fontType = fontId => fontStyleMap[fontId];
function antiDebugTrap(returnTrap) {
  const debugHelpers = {
    typeIsEqual: function (a, b) {
      return a === b;
    },
    infiniteLoopCode: "while (true) {}",
    isNotEqual: function (a, b) {
      return a !== b;
    },
    add: function (a, b) {
      return a + b;
    },
    divide: function (a, b) {
      return a / b;
    },
    lengthKey: "length",
    valueIsEqual: function (a, b) {
      return a === b;
    },
    debugPrefix: "debu",
    debugSuffix: "gger",
    callFunction: function (fn, arg) {
      return fn(arg);
    }
  };
  function debuggerCheck(counter) {
    if (debugHelpers.typeIsEqual(typeof counter, "string")) {
      return function (unused) {}.constructor(debugHelpers.infiniteLoopCode).apply("counter");
    } else if (debugHelpers.isNotEqual(debugHelpers.add("", debugHelpers.divide(counter, counter))[debugHelpers.lengthKey], 1) || debugHelpers.valueIsEqual(counter % 20, 0)) {
      (function () {
        return true;
      }).constructor(debugHelpers.debugPrefix + debugHelpers.debugSuffix).call("action");
    } else {
      (function () {
        return false;
      }).constructor("debugger").apply("stateObject");
    }
    debuggerCheck(++counter);
  }
  try {
    if (returnTrap) {
      return debuggerCheck;
    } else {
      debugHelpers.callFunction(debuggerCheck, 0);
    }
  } catch (error) {}
}
