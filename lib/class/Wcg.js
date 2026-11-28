const BASE36_RADIX = 36;
function decodeBase36Ref(encodedRef) {
  const helpers = {
    isLessThan: function (leftOperand, rightOperand) {
      return leftOperand < rightOperand;
    }
  };
  const helpersRef = helpers;
  let result = 0;
  for (let power = 1, multiplier = BASE36_RADIX; helpersRef.isLessThan(power, encodedRef.length); result += multiplier, power++, multiplier *= BASE36_RADIX) {}
  for (let charIndex = encodedRef.length - 1, placeValue = 1; charIndex >= 0; charIndex--, placeValue *= BASE36_RADIX) {
    let digitValue = encodedRef.charCodeAt(charIndex) - 48;
    if (digitValue > 10) {
      digitValue -= 7;
    }
    result += digitValue * placeValue;
  }
  return result;
}
function encodeBase36Ref(value) {
  const helpers = {
    isAtLeast: function (leftOperand, rightOperand) {
      return leftOperand >= rightOperand;
    },
    modulo: function (leftOperand, rightOperand) {
      return leftOperand % rightOperand;
    },
    subtract: function (leftOperand, rightOperand) {
      return leftOperand - rightOperand;
    }
  };
  const helpersRef = helpers;
  let encoded = "";
  let digitCount = 1;
  for (let threshold = BASE36_RADIX; helpersRef.isAtLeast(value, threshold); value -= threshold, digitCount++, threshold *= BASE36_RADIX) {}
  while (digitCount--) {
    let remainder = helpersRef.modulo(value, BASE36_RADIX);
    encoded = String.fromCharCode((remainder < 10 ? 48 : 55) + remainder) + encoded;
    value = helpersRef.subtract(value, remainder) / BASE36_RADIX;
  }
  return encoded;
}
const nodeSeparator = ";";
const refSeparator = ",";
const terminalMarker = "!";
const alphabetStart = "a";
const alphabetEnd = "z";
const maxWord = new Array(10).join(alphabetEnd);
const wordPattern = new RegExp("([" + alphabetStart + "-" + alphabetEnd + "]+)(" + refSeparator + "|[0-9A-Z]+|$)", "g");
const symbolRefPattern = new RegExp("([0-9A-Z]+):([0-9A-Z]+)");
class Wcg {
  nodes;
  syms = [];
  symCount;
  constructor(encodedDictionary) {
    const helpers = {
      stepOrder: "2|0|1|3|4",
      isNotEqual: function (leftOperand, rightOperand) {
        return leftOperand !== rightOperand;
      },
      callDecode: function (fn, arg) {
        return fn(arg);
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      expectedSuffix: " when expecting "
    };
    const steps = helpers.stepOrder.split("|");
    let stepIndex = 0;
    while (true) {
      switch (steps[stepIndex++]) {
        case "0":
          this.syms = [];
          continue;
        case "1":
          this.symCount = 0;
          continue;
        case "2":
          this.nodes = encodedDictionary.split(nodeSeparator);
          continue;
        case "3":
          while (true) {
            let symbolMatch = symbolRefPattern.exec(this.nodes[this.symCount]);
            if (!symbolMatch) {
              break;
            }
            if (helpers.isNotEqual(helpers.callDecode(decodeBase36Ref, symbolMatch[1]), this.symCount)) {
              throw new Error(helpers.concat(helpers.concat("Invalid Symbol name - found ", symbolMatch[1]) + helpers.expectedSuffix, encodeBase36Ref(this.symCount)));
            }
            this.syms[this.symCount] = decodeBase36Ref(symbolMatch[2]);
            this.symCount++;
          }
          continue;
        case "4":
          this.nodes.splice(0, this.symCount);
          continue;
      }
      break;
    }
  }
  isWord(word) {
    const helpers = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      }
    };
    const helpersRef = helpers;
    if (word === "") {
      return false;
    }
    return helpersRef.isEqual(this.match(word), word);
  }
  match(word) {
    let matches = this.matches(word);
    if (matches.length === 0) {
      return "";
    }
    return matches[matches.length - 1];
  }
  matches(word) {
    return this.words(word, word + alphabetStart);
  }
  completions(prefix, limit) {
    return this.words(prefix, incrementLastChar(prefix), limit);
  }
  words(from, beyond, limit) {
    const helpers = {
      isAtLeast: function (leftOperand, rightOperand) {
        return leftOperand >= rightOperand;
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      }
    };
    const helpersRef = helpers;
    let results = [];
    function collectWord(word, state) {
      if (limit !== undefined && helpersRef.isAtLeast(results.length, limit)) {
        state.abort = true;
        return;
      }
      results.push(word);
    }
    this.enumerate(0, "", {
      from: from,
      beyond: beyond,
      fn: collectWord,
      prefixes: helpersRef.concat(from, alphabetStart) === beyond
    });
    return results;
  }
  enumerate(nodeIndex, prefix, options) {
    const helpers = {
      isEqual: function (leftOperand, rightOperand) {
        return leftOperand === rightOperand;
      },
      isAtMost: function (leftOperand, rightOperand) {
        return leftOperand <= rightOperand;
      },
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      },
      callEmit: function (fn, arg) {
        return fn(arg);
      }
    };
    let nodeText = this.nodes[nodeIndex];
    let unusedFlag = true;
    function emitWord(word) {
      if (options.prefixes) {
        if (helpers.isEqual(word, options.from.slice(0, word.length))) {
          options.fn(word, options);
        }
        return;
      }
      if (helpers.isAtMost(options.from, word) && word < options.beyond) {
        options.fn(word, options);
      }
    }
    if (helpers.isEqual(nodeText[0], terminalMarker)) {
      helpers.callEmit(emitWord, prefix);
      if (options.abort) {
        return;
      }
      nodeText = nodeText.slice(1);
    }
    nodeText.replace(wordPattern, (fullMatch, letters, ref) => {
      let nextPrefix = prefix + letters;
      if (options.abort || nextPrefix >= options.beyond || helpers.isLessThan(nextPrefix, options.from.slice(0, nextPrefix.length))) {
        return "";
      }
      let isTerminalRef = helpers.isEqual(ref, refSeparator) || ref === "";
      if (isTerminalRef) {
        emitWord(nextPrefix);
        return "";
      }
      this.enumerate(this.inodeFromRef(ref, nodeIndex), nextPrefix, options);
      return "";
    });
  }
  inodeFromRef(ref, nodeIndex) {
    const helpers = {
      isLessThan: function (leftOperand, rightOperand) {
        return leftOperand < rightOperand;
      }
    };
    const helpersRef = helpers;
    let symbolIndex = decodeBase36Ref(ref);
    if (helpersRef.isLessThan(symbolIndex, this.symCount)) {
      return this.syms[symbolIndex];
    }
    symbolIndex -= this.symCount;
    return nodeIndex + symbolIndex + 1;
  }
}
function incrementLastChar(word) {
  const helpers = {
    subtract: function (leftOperand, rightOperand) {
      return leftOperand - rightOperand;
    },
    concat: function (leftOperand, rightOperand) {
      return leftOperand + rightOperand;
    }
  };
  const helpersRef = helpers;
  if (word.length === 0) {
    return maxWord;
  }
  let lastCharCode = word.charCodeAt(helpersRef.subtract(word.length, 1));
  return helpersRef.concat(word.slice(0, -1), String.fromCharCode(lastCharCode + 1));
}
module.exports = Wcg;
