// RAM fix #5: sharp (native libvips, ~15-30 MB) lazy-loaded - only paid when a thumbnail/profile-pic is generated.
let _sharp = null;
const getSharp = () => {
  if (!_sharp) {
    _sharp = require("sharp");
    _sharp.cache(false);
    _sharp.concurrency(1);
  }
  return _sharp;
};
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
// RAM fix #11: bound the sent-message cache by count (was TTL-only).
// maxKeys: this NodeCache refuses new sets once full (no eviction), so
// checkperiod purges expired entries and keeps room for new ones.
const cacheOptions = {
  stdTTL: 300,
  useClones: false,
  checkperiod: 120,
  maxKeys: 1000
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
  exports.genThumbnail = async (input, width = 64, quality = 64) => (await getSharp()(input).resize(width, width, thumbnailResizeOptions).jpeg({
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
    const sharpImage = helpers.callFn(getSharp(), input);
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
  exports.genProPic = async (input, width = 720, height = 720, quality = 100) => await getSharp()(input).resize(width, height, profilePicResizeOptions).jpeg({
    quality: quality,
    chromaSubsampling: "4:4:4"
  }).toBuffer();
}
