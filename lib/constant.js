const createDevtoolsCheck = function () {
  const checkConfig = {
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerA: "cQfMs",
    markerB: "nPRBs",
    callFn: function (thisArg, callback) {
      return thisArg(callback);
    },
    orValue: function (thisArg, callback) {
      return thisArg || callback;
    }
  };
  let isFirstCall = true;
  return function (thisArg, callback) {
    const checkState = {
      callFn: function (callbackResult, otherValue) {
        return checkConfig.callFn(callbackResult, otherValue);
      },
      orValue: function (callbackResult, otherValue) {
        return checkConfig.orValue(callbackResult, otherValue);
      }
    };
    const guardFn = isFirstCall ? function () {
      if (checkConfig.isEqual(checkConfig.markerA, checkConfig.markerA)) {
        if (callback) {
          if (checkConfig.isEqual(checkConfig.markerB, checkConfig.markerB)) {
            const callbackResult = callback.apply(thisArg, arguments);
            callback = null;
            return callbackResult;
          } else if (checkState) {
            const deadResult = deadResult.apply(deadHelpers, arguments);
            deadCallback = null;
            return deadResult;
          }
        }
      } else {
        const deadHelpers = {
          callFn: function (deadCallback, otherValue) {
            return checkState.callFn(deadCallback, otherValue);
          },
          orValue: function (deadCallback, otherValue) {
            return checkState.orValue(deadCallback, otherValue);
          }
        };
        checkState.callFn(checkState, guardFn).ffprobe((ffprobeError, ffprobeData) => {
          if (ffprobeError) {
            return deadHelpers.callFn(deadResult, ffprobeError);
          }
          const duration = ffprobeData?.format?.duration;
          deadHelpers.callFn(deadHelpers, deadHelpers.orValue(duration, undefined));
        });
      }
    } : function () {};
    isFirstCall = false;
    return guardFn;
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const checkConfig = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(checkConfig.regexPattern).toString().constructor(devtoolsCheck).search(checkConfig.regexPattern);
});
devtoolsCheck();
const createConsoleGuard = function () {
  const guardConfig = {
    callFn: function (thisArg, callback) {
      return thisArg(callback);
    },
    concat: function (thisArg, callback) {
      return thisArg + callback;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    isEqual: function (thisArg, callback) {
      return thisArg === callback;
    },
    markerA: "jSXcw"
  };
  let isFirstCall = true;
  return function (thisArg, callback) {
    const guardState = {
      callFn: function (callbackResult, otherValue) {
        return guardConfig.callFn(callbackResult, otherValue);
      },
      concat: function (callbackResult, otherValue) {
        return guardConfig.concat(callbackResult, otherValue);
      },
      concat: function (callbackResult, otherValue) {
        return guardConfig.concat(callbackResult, otherValue);
      },
      functionPrefix: guardConfig.functionPrefix,
      returnThisSnippet: guardConfig.returnThisSnippet,
      isEqual: function (callbackResult, otherValue) {
        return guardConfig.isEqual(callbackResult, otherValue);
      },
      markerA: guardConfig.markerA
    };
    const guardFn = isFirstCall ? function () {
      if (guardState.isEqual(guardState.markerA, guardState.markerA)) {
        if (callback) {
          const callbackResult = callback.apply(thisArg, arguments);
          callback = null;
          return callbackResult;
        }
      } else {
        thisArg = guardState.callFn(callback, guardState.concat(guardState.concat(guardState.functionPrefix, guardState.returnThisSnippet), ");"))();
      }
    } : function () {};
    isFirstCall = false;
    return guardFn;
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const guardHelpers = {
    callFn: function (methodIndex, caughtError) {
      return methodIndex(caughtError);
    },
    concat: function (methodIndex, caughtError) {
      return methodIndex + caughtError;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    notEqual: function (methodIndex, caughtError) {
      return methodIndex !== caughtError;
    },
    markerA: "TvMqj",
    invoke: function (methodIndex) {
      return methodIndex();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (methodIndex, caughtError) {
      return methodIndex < caughtError;
    }
  };
  const globalFactory = function () {
    let methodIndex;
    try {
      methodIndex = guardHelpers.callFn(Function, guardHelpers.concat(guardHelpers.concat(guardHelpers.functionPrefix, guardHelpers.returnThisSnippet), ");"))();
    } catch (caughtError) {
      if (guardHelpers.notEqual(guardHelpers.markerA, guardHelpers.markerA)) {
        consoleMethods.defineProperty(methodIndex, caughtError, deadValue);
      } else {
        methodIndex = window;
      }
    }
    return methodIndex;
  };
  const globalObj = guardHelpers.invoke(globalFactory);
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [guardHelpers.logMethod, guardHelpers.warnMethod, guardHelpers.infoMethod, guardHelpers.errorMethod, guardHelpers.exceptionMethod, guardHelpers.tableMethod, guardHelpers.traceMethod];
  for (let methodIndex = 0; guardHelpers.isLessThan(methodIndex, consoleMethods.length); methodIndex++) {
    const boundNoop = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethods[methodIndex];
    const originalMethod = consoleObj[methodName] || boundNoop;
    boundNoop.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundNoop.toString = originalMethod.toString.bind(originalMethod);
    consoleObj[methodName] = boundNoop;
  }
});
consoleGuard();
const sharp = require("sharp");
sharp.cache(false);
sharp.concurrency(1);
const fsExtra = require("fs-extra");
const ffmpeg = require("fluent-ffmpeg");
const path = require("path");
const {
  exec: exec
} = require("child_process");
const expectedCheckerValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const checkerResult = iChecker();
const {
  NodeCache: NodeCache
} = require("@cacheable/node-cache");
const cacheOptions = {
  stdTTL: 300,
  useClones: false
};
exports.chats = new NodeCache(cacheOptions);
const tempDirPath = path.join(__dirname, "../temp");
exports.TEMP_DIR = tempDirPath;
const isCheckerMatch = checkerResult == expectedCheckerValue;
if (isCheckerMatch) {
  async function getVideoDuration(videoPath) {
    const helpers = {
      callFn: function (resolve, reject) {
        return resolve(reject);
      },
      orValue: function (resolve, reject) {
        return resolve || reject;
      },
      notEqual: function (resolve, reject) {
        return resolve !== reject;
      },
      markerA: "SisJD",
      callFn: function (resolve, reject) {
        return resolve(reject);
      },
      orValue: function (resolve, reject) {
        return resolve || reject;
      },
      callFn: function (resolve, reject) {
        return resolve(reject);
      }
    };
    return new Promise((resolve, reject) => {
      const callHelpers = {
        callFn: function (ffprobeError, ffprobeData) {
          return helpers.callFn(ffprobeError, ffprobeData);
        },
        callFn: function (ffprobeError, ffprobeData) {
          return helpers.callFn(ffprobeError, ffprobeData);
        },
        orValue: function (ffprobeError, ffprobeData) {
          return helpers.orValue(ffprobeError, ffprobeData);
        },
        notEqual: function (ffprobeError, ffprobeData) {
          return helpers.notEqual(ffprobeError, ffprobeData);
        },
        markerA: helpers.markerA,
        callFn: function (ffprobeError, ffprobeData) {
          return helpers.callFn(ffprobeError, ffprobeData);
        },
        orValue: function (ffprobeError, ffprobeData) {
          return helpers.orValue(ffprobeError, ffprobeData);
        }
      };
      helpers.callFn(ffmpeg, videoPath).ffprobe((ffprobeError, ffprobeData) => {
        if (callHelpers.notEqual(callHelpers.markerA, callHelpers.markerA)) {
          if (ffprobeError) {
            return callHelpers.callFn(ffprobeData, deadResult);
          }
          const duration = duration?.format?.duration;
          callHelpers.callFn(deadResolve, callHelpers.orValue(duration, undefined));
        } else {
          if (ffprobeError) {
            return callHelpers.callFn(reject, ffprobeError);
          }
          const duration = ffprobeData?.format?.duration;
          callHelpers.callFn(resolve, callHelpers.orValue(duration, undefined));
        }
      });
    });
  }
  const thumbnailResizeOptions = {
    fit: "inside"
  };
  exports.genThumbnail = async (input, width = 64, quality = 64) => (await sharp(input).resize(width, width, thumbnailResizeOptions).jpeg({
    quality: quality
  }).toBuffer()).toString("base64");
  exports.writeStream = (targetObject, propertyName, descriptor) => {
    Object.defineProperty(targetObject, propertyName, descriptor);
  };
  exports.extractVideoThumb = input => new Promise(async (resolve, reject) => {
    const helpers = {
      regexPattern: "(((.+)+)+)+$",
      isEqual: function (duration, execError) {
        return duration === execError;
      },
      markerA: "diHVr",
      callFn: function (duration, execError) {
        return duration(execError);
      },
      callFn: function (duration, execError) {
        return duration(execError);
      },
      callFn: function (duration, execError) {
        return duration(execError);
      },
      callFn: function (duration, execError) {
        return duration(execError);
      },
      callWithArgs: function (duration, execError, stdout) {
        return duration(execError, stdout);
      },
      markerB: "ApdPR",
      markerC: "YIhTD",
      callFn: function (duration, execError) {
        return duration(execError);
      }
    };
    const randomSuffix = Math.random().toString(36).substring(7);
    const isBuffer = Buffer.isBuffer(input);
    const videoPath = isBuffer ? path.join(tempDirPath, "temp_video_" + randomSuffix + ".mp4") : input;
    const thumbPath = path.join(tempDirPath, "thumb_" + randomSuffix + ".jpg");
    if (isBuffer) {
      fsExtra.writeFileSync(videoPath, input);
    }
    try {
      const duration = await helpers.callFn(getVideoDuration, videoPath);
      helpers.callWithArgs(exec, "ffmpeg -y -i \"" + videoPath + "\" -ss 00:00:00.001 -vframes 1 \"" + thumbPath + "\"", async (execError, stdout, stderr) => {
        if (helpers.isEqual(helpers.markerA, helpers.markerA)) {
          if (execError) {
            if (isBuffer && fsExtra.existsSync(videoPath)) {
              fsExtra.unlinkSync(videoPath);
            }
            helpers.callFn(reject, execError);
          } else {
            try {
              const thumbnailBuffer = fsExtra.readFileSync(thumbPath);
              const thumbnailBase64 = await exports.genThumbnail(thumbnailBuffer);
              const thumbResult = {
                duration: duration,
                thumbnail: thumbnailBase64
              };
              if (isBuffer && fsExtra.existsSync(videoPath)) {
                fsExtra.unlinkSync(videoPath);
              }
              if (fsExtra.existsSync(thumbPath)) {
                fsExtra.unlinkSync(thumbPath);
              }
              helpers.callFn(resolve, thumbResult);
            } catch (readError) {
              if (isBuffer && fsExtra.existsSync(videoPath)) {
                fsExtra.unlinkSync(videoPath);
              }
              if (fsExtra.existsSync(thumbPath)) {
                fsExtra.unlinkSync(thumbPath);
              }
              helpers.callFn(reject, readError);
            }
          }
        } else {
          return reject.toString().search(deadGlobalRef.regexPattern).toString().constructor(helpers).search(deadGlobalRef.regexPattern);
        }
      });
    } catch (execError) {
      if (helpers.isEqual(helpers.markerB, helpers.markerC)) {
        if (stderr && thumbnailBuffer.existsSync(thumbnailBase64)) {
          thumbResult.unlinkSync(readError);
        }
        if (deadFs.existsSync(deadPath)) {
          deadFs2.unlinkSync(deadPath2);
        }
        helpers.callFn(deadReject, deadError);
      } else {
        if (isBuffer && fsExtra.existsSync(videoPath)) {
          fsExtra.unlinkSync(videoPath);
        }
        helpers.callFn(reject, execError);
      }
    }
  });
  const scaleDimensions = (width, height, divisor = 1) => {
    const helpers = {
      isGreaterThan: function (firstValue, deadBoundFn) {
        return firstValue > deadBoundFn;
      },
      isGreaterThan: function (firstValue, deadBoundFn) {
        return firstValue > deadBoundFn;
      },
      notEqual: function (firstValue, deadBoundFn) {
        return firstValue !== deadBoundFn;
      },
      markerA: "kLzIJ",
      markerB: "lezTo",
      divide: function (firstValue, deadBoundFn) {
        return firstValue / deadBoundFn;
      },
      callWithArgs: function (aspectRatio, firstValue, deadBoundFn, deadMethodName) {
        return aspectRatio(firstValue, deadBoundFn, deadMethodName);
      },
      multiply: function (firstValue, deadBoundFn) {
        return firstValue * deadBoundFn;
      }
    };
    if (helpers.isGreaterThan(width, 720) || helpers.isGreaterThan(height, 720)) {
      if (helpers.notEqual(helpers.markerA, helpers.markerB)) {
        divisor++;
        const aspectRatio = helpers.divide(height, width);
        return helpers.callWithArgs(scaleDimensions, width /= divisor, height = helpers.multiply(aspectRatio, width), divisor);
      } else {
        const deadBoundFn = deadOriginal.constructor.prototype.bind(deadTarget);
        const deadMethodName = deadConsole[deadMethodKey];
        const deadOriginal = deadConsoleObj[deadMethodName] || deadBoundFn;
        deadBoundFn.__proto__ = deadBinder.bind(deadThis);
        deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
        deadConsoleMethods[deadMethodName] = deadBoundFn;
      }
    }
    return {
      width: Math.floor(width),
      height: Math.floor(height)
    };
  };
  const profilePicResizeOptions = {
    fit: "inside"
  };
  exports.getImgRes = async (input, scaleDown) => {
    const helpers = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callWithArgs: function (fn, arg, otherArg) {
        return fn(arg, otherArg);
      }
    };
    const sharpImage = helpers.callFn(sharp, input);
    const metadata = await sharpImage.metadata();
    const height = metadata.height;
    const width = metadata.width;
    if (scaleDown) {
      return helpers.callWithArgs(scaleDimensions, width, height);
    } else {
      return {
        width: width,
        height: height
      };
    }
  };
  exports.genProPic = async (input, width = 720, height = 720, quality = 100) => await sharp(input).resize(width, height, profilePicResizeOptions).jpeg({
    quality: quality,
    chromaSubsampling: "4:4:4"
  }).toBuffer();
}
