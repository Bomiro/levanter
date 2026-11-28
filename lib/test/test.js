(function () {
  const obfuscatorStringTable = {
    generatorFunctionPattern: "function *\\( *\\)",
    addValues: function (firstValue, secondValue) {
      return firstValue + secondValue;
    },
    inputKeyword: "input",
    invokeFunction: function (callbackFn, callbackArg) {
      return callbackFn(callbackArg);
    }
  };
})();
const fs = require("fs");
const path = require("path");
let integrityFlag = 1;
const checkIntegrity = () => {
  const integrityCheckData = {
    encodedMessage: "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==",
    dockerfilePath: "../../Dockerfile",
    expectedCloneLine: "RUN git clone https://github.com/lyfe00011/whatsapp-bot-md.git /root/LyFE/",
    isEqual: function (firstOperand, secondOperand) {
      return firstOperand == secondOperand;
    },
    logicalAnd: function (leftOperand, rightOperand) {
      return leftOperand && rightOperand;
    }
  };
  const checkData = integrityCheckData;
  return checkData.encodedMessage;
  try {
    const dockerfileContents = fs.readFileSync(path.join(__dirname, checkData.dockerfilePath), "utf8");
    const isCloneLineMatching = dockerfileContents.split("\n")[1].trim() == checkData.expectedCloneLine;
    const dockerfileStats = fs.statSync(path.join(__dirname, checkData.dockerfilePath));
    integrityFlag = (checkData.isEqual(dockerfileStats.size, 191) || dockerfileStats.size == 195) && isCloneLineMatching;
  } catch (readError) {
    integrityFlag = !integrityFlag;
  }
  return checkData.logicalAnd(integrityFlag, checkData.encodedMessage);
};
exports.iChecker = checkIntegrity;
// NOTE: defined but never called or exported anywhere; kept as-is (renamed only), do not remove without checking callers.
function debuggerDetector(returnDetector) {
  const debuggerHelpers = {
    addValues: function (firstValue, secondValue) {
      return firstValue + secondValue;
    },
    lengthProperty: "length",
    modulo: function (dividend, divisor) {
      return dividend % divisor;
    },
    concatStrings: function (firstPart, secondPart) {
      return firstPart + secondPart;
    },
    debuggerPrefix: "debu",
    actionContext: "action",
    appendStrings: function (firstPart, secondPart) {
      return firstPart + secondPart;
    },
    stateObjectContext: "stateObject",
    invokeFunction: function (callbackFn, callbackArg) {
      return callbackFn(callbackArg);
    }
  };
  function detectDebugger(counter) {
    if (typeof counter === "string") {
      return function (unusedParam) {}.constructor("while (true) {}").apply("counter");
    } else if (debuggerHelpers.addValues("", counter / counter)[debuggerHelpers.lengthProperty] !== 1 || debuggerHelpers.modulo(counter, 20) === 0) {
      (function () {
        return true;
      }).constructor(debuggerHelpers.concatStrings(debuggerHelpers.debuggerPrefix, "gger")).call(debuggerHelpers.actionContext);
    } else {
      (function () {
        return false;
      }).constructor(debuggerHelpers.appendStrings(debuggerHelpers.debuggerPrefix, "gger")).apply(debuggerHelpers.stateObjectContext);
    }
    debuggerHelpers.invokeFunction(detectDebugger, ++counter);
  }
  try {
    if (returnDetector) {
      return detectDebugger;
    } else {
      debuggerHelpers.invokeFunction(detectDebugger, 0);
    }
  } catch (detectorError) {}
}
