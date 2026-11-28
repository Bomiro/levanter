const devtoolsGuardFactory = function () {
  const guardDecoder = {
    isEqual: function (left, right) {
      return left === right;
    },
    sentinelValue: "EWXYn",
    sentinelValue2: "NFTyM"
  };
  const decoder = guardDecoder;
  let hasRun = true;
  return function (targetContext, guardCallback) {
    const innerDecoder = {
      callFn2: function (left, right) {
        return decoder.isEqual(left, right);
      },
      sentinelValue: decoder.sentinelValue,
      sentinelValue2: decoder.sentinelValue2
    };
    const guardFn = hasRun ? function () {
      if (innerDecoder.callFn2(innerDecoder.sentinelValue, innerDecoder.sentinelValue2)) {
        return false;
      } else if (guardCallback) {
        const result = guardCallback.apply(targetContext, arguments);
        guardCallback = null;
        return result;
      }
    } : function () {};
    hasRun = false;
    return guardFn;
  };
}();
const devtoolsGuard = devtoolsGuardFactory(this, function () {
  const patternHolder = {
    devtoolsRegexPattern: "(((.+)+)+)+$"
  };
  return devtoolsGuard.toString().search(patternHolder.devtoolsRegexPattern).toString().constructor(devtoolsGuard).search(patternHolder.devtoolsRegexPattern);
});
devtoolsGuard();
const consoleGuardFactory = function () {
  const guardDecoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    pixFmtYuv420p: "-pix_fmt yuv420p",
    codecLibx264: "-c:v libx264",
    movflagsFaststart: "-movflags +faststart",
    filterCropEvenDimensions: "-filter:v crop='floor(in_w/2)*2:floor(in_h/2)*2'",
    errorEvent: "error",
    endEvent: "end",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    sentinelValue: "WbFXj",
    sentinelValue2: "OTYMK"
  };
  let hasRun = true;
  return function (targetContext, guardCallback) {
    const innerFn = hasRun ? function () {
      const decoder = {
        callFn2: function (fn, arg) {
          return guardDecoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return guardDecoder.callFn2(fn, arg);
        },
        pixFmtYuv420p: guardDecoder.pixFmtYuv420p,
        codecLibx264: guardDecoder.codecLibx264,
        movflagsFaststart: guardDecoder.movflagsFaststart,
        filterCropEvenDimensions: guardDecoder.filterCropEvenDimensions,
        errorEvent: guardDecoder.errorEvent,
        endEvent: guardDecoder.endEvent
      };
      if (guardCallback) {
        if (guardDecoder.isNotEqual(guardDecoder.sentinelValue, guardDecoder.sentinelValue2)) {
          const callbackResult = guardCallback.apply(targetContext, arguments);
          guardCallback = null;
          return callbackResult;
        } else {
          const helperDecoder = {
            callFn2: function (fn, arg) {
              return decoder.callFn2(fn, arg);
            },
            callFn22: function (fn, arg) {
              return decoder.callFn22(fn, arg);
            }
          };
          decoder.callFn2(J, K).save(L).outputOptions([decoder.pixFmtYuv420p, decoder.codecLibx264, decoder.movflagsFaststart, decoder.filterCropEvenDimensions]).on(decoder.errorEvent, error => V(new W(error.message))).on(decoder.endEvent, function () {
            const fileBuffer = V.readFileSync(W);
            helperDecoder.callFn2(X, fileBuffer);
            helperDecoder.callFn2(Y, Z);
            helperDecoder.callFn22(a0, a1);
          });
        }
      }
    } : function () {};
    hasRun = false;
    return innerFn;
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleGuardDecoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    callFn4: function (fn, arg) {
      return fn(arg);
    },
    callFn5: function (fn, arg) {
      return fn(arg);
    },
    errorEvent: "error",
    endEvent: "end",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    sentinelValue: "yaDJf",
    sentinelValue2: "LLnke",
    callFn6: function (fn, arg) {
      return fn(arg);
    },
    addValues: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisExpression: "{}.constructor(\"return this\")( )",
    invokeFn: function (fn) {
      return fn();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    isLessThan: function (left, right) {
      return left < right;
    },
    sentinelValue3: "wTfBt"
  };
  let globalObject;
  try {
    if (consoleGuardDecoder.isNotEqual(consoleGuardDecoder.sentinelValue, consoleGuardDecoder.sentinelValue2)) {
      const globalObjectGetter = consoleGuardDecoder.callFn6(Function, consoleGuardDecoder.addValues(consoleGuardDecoder.addValues(consoleGuardDecoder.returnFunctionPrefix, consoleGuardDecoder.returnThisExpression), ");"));
      globalObject = consoleGuardDecoder.invokeFn(globalObjectGetter);
    } else {
      const helperDecoder = {
        callFn2: function (fn, arg) {
          return consoleGuardDecoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return consoleGuardDecoder.callFn2(fn, arg);
        },
        callFn23: function (fn, arg) {
          return consoleGuardDecoder.callFn3(fn, arg);
        },
        callFn24: function (fn, arg) {
          return consoleGuardDecoder.callFn4(fn, arg);
        },
        callFn25: function (fn, arg) {
          return consoleGuardDecoder.callFn5(fn, arg);
        }
      };
      N.outputOptions(O).save(P).on(consoleGuardDecoder.errorEvent, (error, stdout, stderr) => {
        helperDecoder.callFn2(a3, a4);
        helperDecoder.callFn22(a5, a6);
        helperDecoder.callFn23(a7, new a8("FFmpeg error: " + error.message + ". Stderr: " + stderr));
      }).on(consoleGuardDecoder.endEvent, async () => {
        helperDecoder.callFn24(a3, a4);
        const outputBuffer = a5.readFileSync(a6);
        helperDecoder.callFn22(a7, a8);
        helperDecoder.callFn25(a9, outputBuffer);
      });
    }
  } catch (caughtError) {
    globalObject = window;
  }
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardDecoder.consoleLog, consoleGuardDecoder.consoleWarn, consoleGuardDecoder.consoleInfo, consoleGuardDecoder.errorEvent, consoleGuardDecoder.consoleException, consoleGuardDecoder.consoleTable, consoleGuardDecoder.consoleTrace];
  for (let loopIndex = 0; consoleGuardDecoder.isLessThan(loopIndex, consoleMethodNames.length); loopIndex++) {
    if (consoleGuardDecoder.isNotEqual(consoleGuardDecoder.sentinelValue3, consoleGuardDecoder.sentinelValue3)) {
      throw new consoleObject(consoleMethodNames.message);
    } else {
      const boundGuard = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = consoleMethodNames[loopIndex];
      const originalMethod = consoleObject[methodName] || boundGuard;
      boundGuard.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      boundGuard.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundGuard;
    }
  }
});
consoleGuard();
const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs-extra");
const {
  exec: exec
} = require("child_process");
const webpmux = require("node-webpmux");
const {
  join: join,
  basename: basename
} = require("path");
const botConfig = require("./config");
const licensePassphrase = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("./test/test");
const licenseCheckResult = iChecker();
const googleTts = require("google-tts-api");
const sharp = require("sharp");
sharp.cache(false);
sharp.concurrency(1);
const {
  TEMP_DIR: TEMP_DIR
} = require("./constant");
const isLicensed = licenseCheckResult == licensePassphrase;
const timestampedName = extension => new Date().getTime() + "." + extension;
const removeTempFile = filePath => {
  const decoder = {
    mentionKeyword: "mention"
  };
  if (filePath && !filePath.includes(decoder.mentionKeyword)) {
    fs.unlink(filePath, () => {});
  }
};
if (isLicensed) {
  const addExif = async function (imageInput, packName, configKey, publisher, emojis = ["🥰"], extraOptions = {}) {
    const decoder = {
      looseEqual: function (left, right) {
        return left == right;
      },
      stringFalse: "false",
      orDefault: function (value, fallback) {
        return value || fallback;
      },
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "YpnQM",
      sentinelValue2: "aICCT",
      defaultStickerPackId: "a855bd1fa49c0a05940f8ec2f47dca0b64bbd801e3b2d29e1f654574d4b294c5",
      encodingUtf8: "utf8"
    };
    const decoderAlias = decoder;
    const [packNameFromConfig, publisherFromConfig] = decoderAlias.looseEqual(decoderAlias.stringFalse, botConfig[configKey].env.STICKER_PACKNAME) ? [] : botConfig[configKey].env.STICKER_PACKNAME.split(",");
    publisher = decoderAlias.orDefault(publisher, publisherFromConfig);
    if (!Array.isArray(emojis)) {
      emojis = [emojis];
    }
    if (packName) {
      if (decoderAlias.isEqual(decoderAlias.sentinelValue, decoderAlias.sentinelValue2)) {
        imageInput = packName;
      } else {
        const [packNamePart, publisherPart, emojisPart] = packName.split(",");
        packName = packNamePart;
        publisher = publisherPart;
        emojis = emojisPart;
      }
    } else {
      packName = packNameFromConfig;
    }
    let webpImage = new webpmux.Image();
    const exifData = {
      "sticker-pack-id": decoderAlias.defaultStickerPackId,
      "sticker-pack-name": packName,
      "sticker-pack-publisher": publisher,
      emojis: emojis,
      ...extraOptions
    };
    const exifDataAlias = exifData;
    let exifHeader = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
    let exifJson = Buffer.from(JSON.stringify(exifDataAlias), decoderAlias.encodingUtf8);
    let exifBuffer = Buffer.concat([exifHeader, exifJson]);
    exifBuffer.writeUIntLE(exifJson.length, 14, 4);
    await webpImage.load(imageInput);
    webpImage.exif = exifBuffer;
    return await webpImage.save(null);
  };
  exports.addExif = addExif;
  const ffmpegPresets = {
    nonanimated: ["-y", "-vcodec libwebp", "-vf", "scale=2006:2006:flags=lanczos:force_original_aspect_ratio=decrease,format=rgba,pad=2006:2006:(ow-iw)/2:(oh-ih)/2:color=#00000000,setsar=1"],
    newnonanimated: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=2006:2006,setsar=1"],
    animated2: ["-t", "15", "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=white@0,fps=15", "-c:v", "libwebp", "-lossless", "0", "-loop", "1", "-preset", "default", "-an", "-pix_fmt", "yuva420p"],
    animated1: ["-y", "-vf", "scale=512:512:flags=lanczos:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000,setsar=1,fps=20", "-lossless 0", "-preset default", "-loop 0", "-an", "-vsync 0", "-s 512:512"],
    newanimated1: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=512:512,setsar=1", "-loop", "0", "-lossless 1", "-preset", "default", "-an", "-vsync", "0", "-s", "512:512"],
    newanimated2: ["-vcodec", "libwebp", "-vf", "crop=w='min(min(iw,ih),512)':h='min(min(iw,ih),512)',scale=512:512,setsar=1,fps=20", "-loop", "0", "-lossless 0", "-preset", "default", "-an", "-vsync", "0", "-s", "512:512"],
    left: ["-vf", "transpose=2"],
    right: ["-vf", "transpose=1"],
    flip: ["-vf", "transpose=2,transpose=2"],
    videor: ["-y", "-vf", "reverse", "-af", "areverse"],
    audior: ["-y", "-af", "areverse"],
    compress: ["-vcodec", "libx265", "-crf", "28"],
    mp3: ["-vn", "-acodec", "libmp3lame", "-q:a", "2"],
    wamp4: ["-c:v", "copy", "-c:a", "aac", "-movflags", "+faststart"],
    opus: ["-vn", "-map_metadata", "-1", "-acodec", "libopus", "-ac", "1", "-ar", "48000", "-b:a", "64k", "-f", "ogg"],
    m4a: ["-vn", "-c:a", "copy"],
    mp3_high: ["-vn", "-acodec", "libmp3lame", "-b:a", "256k"],
    tts: ["-vn", "-acodec", "libopus"],
    photo: [],
    lowmp3: ["-y", "-af", "asetrate=44100*1.3", "-c:a", "libmp3lame", "-q:a", "2"],
    avec: ["-y", "-filter_complex", "[0:a]avectorscope=s=720x1280:rf=5:gf=25:bf=5:draw=line,format=yuv420p[v]", "-map", "[v]", "-map 0:a"],
    pitch: ["-y", "-af", "asetrate=44100*0.9", "-c:a", "libmp3lame", "-q:a", "2"],
    bass: ["-y", "-af", "bass=g=10"],
    treble: ["-y", "-af", "treble=g=10"],
    histo: ["-filter_complex", "[0:a]ahistogram=s=hd480:slide=scroll:scale=log,format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-b:a", "360k"],
    vector: ["-filter_complex", "[0:a]avectorscope=s=512x512:zoom=1.5:rc=0:gc=200:bc=0:rf=0:gf=40:bf=0,format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-b:v", "700k", "-b:a", "360k"],
    crop: ["-y", "-vf", "crop=cw:ch:w:h"]
  };
  exports.getFfmpegBuffer = async (inputPath, outputName, presetName) => {
    const decoder = {
      devtoolsRegexPattern: "(((.+)+)+)+$",
      isNotEqual: function (left, right) {
        return left !== right;
      },
      sentinelValue: "wVITU",
      sentinelValue2: "puuok",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      cropFailedError: "crop failed",
      callFn4: function (fn, arg) {
        return fn(arg);
      },
      callFn5: function (fn, arg) {
        return fn(arg);
      },
      callFn6: function (fn, arg) {
        return fn(arg);
      },
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue3: "tNvLZ",
      errorEvent: "error",
      endEvent: "end",
      stringFalse: "false",
      looseNotEqual: function (left, right) {
        return left != right;
      },
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    let bassGain = decoder.stringFalse;
    let trebleGain = decoder.stringFalse;
    if (/bass,/.test(presetName)) {
      bassGain = presetName.split(",")[1];
      presetName = presetName.split(",")[0];
    }
    if (/treble,/.test(presetName)) {
      trebleGain = presetName.split(",")[1];
      presetName = presetName.split(",")[0];
    }
    let ffmpegOptions = [...ffmpegPresets[presetName]];
    if (decoder.looseNotEqual(decoder.stringFalse, bassGain)) {
      ffmpegOptions[2] = "bass=g=" + bassGain;
    }
    if (decoder.looseNotEqual(decoder.stringFalse, trebleGain)) {
      ffmpegOptions[2] = "treble=g=" + trebleGain;
    }
    let ffmpegCommand = decoder.callFn4(ffmpeg, inputPath);
    const outputPath = decoder.callFn22(join, TEMP_DIR, outputName);
    return await new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn6(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn3(fn, arg);
        }
      };
      if (decoder.isEqual(decoder.sentinelValue3, decoder.sentinelValue3)) {
        ffmpegCommand.outputOptions(ffmpegOptions).save(outputPath).on(decoder.errorEvent, (error, stdout, stderr) => {
          innerDecoder.callFn2(removeTempFile, inputPath);
          innerDecoder.callFn2(removeTempFile, outputPath);
          innerDecoder.callFn22(reject, new Error("FFmpeg error: " + error.message + ". Stderr: " + stderr));
        }).on(decoder.endEvent, async () => {
          const patternHolder = {
            devtoolsRegexPattern: decoder.devtoolsRegexPattern
          };
          const patternAlias = patternHolder;
          if (decoder.isNotEqual(decoder.sentinelValue, decoder.sentinelValue2)) {
            decoder.callFn(removeTempFile, inputPath);
            const outputBuffer = fs.readFileSync(outputPath);
            decoder.callFn2(removeTempFile, outputPath);
            decoder.callFn2(resolve, outputBuffer);
          } else {
            return presetName.toString().search(iciTaJ.devtoolsRegexPattern).toString().constructor(decoder).search(iciTaJ.devtoolsRegexPattern);
          }
        });
      } else if (reject) {
        decoder.callFn3(innerDecoder, new J(decoder.cropFailedError));
      } else {
        const fileBuffer = R.readFileSync(S);
        decoder.callFn4(T, U);
        decoder.callFn5(V, W);
        decoder.callFn(X, fileBuffer);
      }
    });
  };
  const probeMediaInfo = inputPath => new Promise(resolve => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      codecCopy: "copy",
      errorEvent: "error",
      endEvent: "end",
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "ZJlDA",
      sentinelValue2: "aWFZb"
    };
    ffmpeg.ffprobe(inputPath, (error, metadata) => {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn23: function (fn, arg) {
          return decoder.callFn2(fn, arg);
        },
        codecCopy: decoder.codecCopy,
        errorEvent: decoder.errorEvent,
        endEvent: decoder.endEvent
      };
      if (decoder.isEqual(decoder.sentinelValue, decoder.sentinelValue2)) {
        innerDecoder.callFn23(L, M).setStartTime(N.trim()).setDuration(O.trim()).withVideoCodec(innerDecoder.codecCopy).withAudioCodec(innerDecoder.codecCopy).on(innerDecoder.errorEvent, error => Z(new a0(error.message))).save(R).on(innerDecoder.endEvent, async () => {
          let fileBuffer = Z.readFileSync(a0);
          innerDecoder.callFn2(a1, a2);
          innerDecoder.callFn2(a3, a4);
          innerDecoder.callFn22(a5, fileBuffer);
        });
      } else {
        decoder.callFn2(resolve, metadata);
      }
    });
  });
  exports.cropsticker = (baseName, inputPath, stickerType = 1, publisher, emoji = "🥰") => {
    const decoder = {
      callFn5: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      errorEvent: "error",
      endEvent: "end",
      nullishCoalesce: function (value, fallback) {
        return value ?? fallback;
      },
      looseEqual: function (left, right) {
        return left == right;
      },
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    publisher = decoder.nullishCoalesce(publisher, "0");
    let ffmpegOptions = ffmpegPresets.newnonanimated;
    if (decoder.looseEqual(2, stickerType)) {
      ffmpegOptions = ffmpegPresets.newanimated1;
    }
    if (decoder.looseEqual(3, stickerType)) {
      ffmpegOptions = ffmpegPresets.newanimated2;
    }
    const outputPath = decoder.callFn2(join, TEMP_DIR, baseName + "c.webp");
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn6: function (fn, arg, arg2, arg3, arg4, arg5) {
          return decoder.callFn5(fn, arg, arg2, arg3, arg4, arg5);
        },
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn(fn, arg);
        }
      };
      decoder.callFn(ffmpeg, inputPath).outputOptions(ffmpegOptions).save(outputPath).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, async () => {
        const exifResult = await innerDecoder.callFn6(addExif, outputPath, undefined, publisher, undefined, [emoji]).catch(error => new Error(error.message));
        innerDecoder.callFn2(removeTempFile, inputPath);
        innerDecoder.callFn22(removeTempFile, outputPath);
        innerDecoder.callFn2(resolve, exifResult);
      });
    });
  };
  exports.sticker = (baseName, inputPath, stickerType = 1, publisher, emoji = "🥰") => {
    const decoder = {
      callFn5: function (fn, arg, arg2, arg3, arg4, arg5) {
        return fn(arg, arg2, arg3, arg4, arg5);
      },
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      errorEvent: "error",
      formatWebp: "webp",
      endEvent: "end",
      nullishCoalesce: function (value, fallback) {
        return value ?? fallback;
      },
      looseEqual: function (left, right) {
        return left == right;
      },
      looseEqual2: function (left, right) {
        return left == right;
      },
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    publisher = decoder.nullishCoalesce(publisher, "0");
    let ffmpegOptions = ffmpegPresets.nonanimated;
    if (decoder.looseEqual(2, stickerType)) {
      ffmpegOptions = ffmpegPresets.animated2;
    }
    if (decoder.looseEqual2(3, stickerType)) {
      ffmpegOptions = ffmpegPresets.animated1;
    }
    const outputPath = decoder.callFn22(join, TEMP_DIR, baseName + ".webp");
    return new Promise((resolve, reject) => {
      const innerDecoder = {
        callFn6: function (fn, arg, arg2, arg3, arg4, arg5) {
          return decoder.callFn5(fn, arg, arg2, arg3, arg4, arg5);
        },
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn2(fn, arg);
        }
      };
      decoder.callFn(ffmpeg, inputPath).addOutputOptions(ffmpegOptions).save(outputPath).on(decoder.errorEvent, error => reject(error.message)).toFormat(decoder.formatWebp).on(decoder.endEvent, async () => {
        const exifResult = await innerDecoder.callFn6(addExif, fs.readFileSync(outputPath), undefined, publisher, undefined, [emoji]).catch(error => reject(error.message));
        innerDecoder.callFn2(removeTempFile, inputPath);
        innerDecoder.callFn22(removeTempFile, outputPath);
        innerDecoder.callFn2(resolve, exifResult);
      });
    });
  };
  exports.audioCut = (inputPath, startTime, duration, outputName = "cut") => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      codecCopy: "copy",
      errorEvent: "error",
      endEvent: "end",
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      videoTrimFile: "videotrim.mp4",
      isNotEqual: function (left, right) {
        return left !== right;
      },
      sentinelValue: "gyzsJ",
      sentinelValue2: "oaZAd",
      callFn4: function (fn, arg) {
        return fn(arg);
      }
    };
    const outputPath = decoder.callFn22(join, TEMP_DIR, outputName + ".mp3");
    return new Promise(function (resolve, reject) {
      if (decoder.isNotEqual(decoder.sentinelValue, decoder.sentinelValue2)) {
        decoder.callFn4(ffmpeg, inputPath).setStartTime(startTime).setDuration(duration).save(outputPath).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, () => {
          const audioBuffer = fs.readFileSync(outputPath);
          decoder.callFn(resolve, audioBuffer);
          decoder.callFn(removeTempFile, inputPath);
          decoder.callFn2(removeTempFile, outputPath);
        });
      } else {
        const helperDecoder = {
          callFn2: function (fn, arg) {
            return decoder.callFn3(fn, arg);
          },
          callFn22: function (fn, arg) {
            return decoder.callFn(fn, arg);
          },
          codecCopy: decoder.codecCopy,
          errorEvent: decoder.errorEvent,
          endEvent: decoder.endEvent
        };
        const deadOutputPath = decoder.callFn22(J, K, decoder.videoTrimFile);
        return new L(function (resolve, reject) {
          helperDecoder.callFn2(deadOutputPath, W).setStartTime(X.trim()).setDuration(Y.trim()).withVideoCodec(helperDecoder.codecCopy).withAudioCodec(helperDecoder.codecCopy).on(helperDecoder.errorEvent, error => reject(new resolve(error.message))).save(deadOutputPath).on(helperDecoder.endEvent, async () => {
            let fileBuffer = resolve.readFileSync(deadOutputPath);
            helperDecoder.callFn2(reject, deadOutputPath);
            helperDecoder.callFn2(resolve, reject);
            helperDecoder.callFn22(resolve, fileBuffer);
          });
        });
      }
    });
  };
  exports.toOpus = (inputPath, duration) => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      flagAf: "-af",
      flagAsetpts: "asetpts=N/SR/TB",
      flagMapMetadata: "-map_metadata",
      flagCodecAudio: "-c:a",
      codecLibopus: "libopus",
      flagAudioChannels: "-ac",
      flagAudioRate: "-ar",
      sampleRate48000: "48000",
      flagAudioBitrate: "-b:a",
      bitrate64k: "64k",
      flagApplication: "-application",
      applicationVoip: "voip",
      formatOgg: "ogg",
      errorEvent: "error",
      endEvent: "end",
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "sfGpY",
      sentinelValue2: "rbIVM",
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    const outputPath = decoder.callFn22(join, TEMP_DIR, decoder.callFn(timestampedName, decoder.formatOgg));
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        flagAf: decoder.flagAf,
        flagAsetpts: decoder.flagAsetpts,
        flagMapMetadata: decoder.flagMapMetadata,
        flagCodecAudio: decoder.flagCodecAudio,
        codecLibopus: decoder.codecLibopus,
        flagAudioChannels: decoder.flagAudioChannels,
        flagAudioRate: decoder.flagAudioRate,
        sampleRate48000: decoder.sampleRate48000,
        flagAudioBitrate: decoder.flagAudioBitrate,
        bitrate64k: decoder.bitrate64k,
        flagApplication: decoder.flagApplication,
        applicationVoip: decoder.applicationVoip,
        formatOgg: decoder.formatOgg,
        errorEvent: decoder.errorEvent,
        endEvent: decoder.endEvent,
        callFn3: function (fn, arg, arg2) {
          return decoder.callFn2(fn, arg, arg2);
        },
        callFn22: function (left, right) {
          return decoder.isEqual(left, right);
        },
        sentinelValue: decoder.sentinelValue,
        sentinelValue2: decoder.sentinelValue2,
        callFn23: function (fn, arg) {
          return decoder.callFn(fn, arg);
        }
      };
      const ffmpegCommand = decoder.callFn(ffmpeg, inputPath).noVideo().outputOptions([decoder.flagAf, decoder.flagAsetpts, decoder.flagMapMetadata, "-1", decoder.flagCodecAudio, decoder.codecLibopus, decoder.flagAudioChannels, "1", decoder.flagAudioRate, decoder.sampleRate48000, decoder.flagAudioBitrate, decoder.bitrate64k, decoder.flagApplication, decoder.applicationVoip, "-f", decoder.formatOgg]);
      if (duration) {
        ffmpegCommand.duration(duration);
      }
      ffmpegCommand.save(outputPath).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, () => {
        if (innerDecoder.callFn22(innerDecoder.sentinelValue, innerDecoder.sentinelValue2)) {
          const helperDecoder = {
            callFn2: function (fn, arg) {
              return innerDecoder.callFn2(fn, arg);
            },
            callFn22: function (fn, arg) {
              return innerDecoder.callFn2(fn, arg);
            },
            flagAf: innerDecoder.flagAf,
            flagAsetpts: innerDecoder.flagAsetpts,
            flagMapMetadata: innerDecoder.flagMapMetadata,
            flagCodecAudio: innerDecoder.flagCodecAudio,
            codecLibopus: innerDecoder.codecLibopus,
            flagAudioChannels: innerDecoder.flagAudioChannels,
            flagAudioRate: innerDecoder.flagAudioRate,
            sampleRate48000: innerDecoder.sampleRate48000,
            flagAudioBitrate: innerDecoder.flagAudioBitrate,
            bitrate64k: innerDecoder.bitrate64k,
            flagApplication: innerDecoder.flagApplication,
            applicationVoip: innerDecoder.applicationVoip,
            formatOgg: innerDecoder.formatOgg,
            errorEvent: innerDecoder.errorEvent,
            endEvent: innerDecoder.endEvent
          };
          const deadOutputPath = innerDecoder.callFn3(I, J, innerDecoder.callFn2(K, innerDecoder.formatOgg));
          return new L(function (resolve, reject) {
            const deadFfmpegCommand = helperDecoder.callFn22(deadOutputPath, U).noVideo().outputOptions([helperDecoder.flagAf, helperDecoder.flagAsetpts, helperDecoder.flagMapMetadata, "-1", helperDecoder.flagCodecAudio, helperDecoder.codecLibopus, helperDecoder.flagAudioChannels, "1", helperDecoder.flagAudioRate, helperDecoder.sampleRate48000, helperDecoder.flagAudioBitrate, helperDecoder.bitrate64k, helperDecoder.flagApplication, helperDecoder.applicationVoip, "-f", helperDecoder.formatOgg]);
            if (V) {
              deadFfmpegCommand.duration(W);
            }
            deadFfmpegCommand.save(deadOutputPath).on(helperDecoder.errorEvent, error => reject(new resolve(error.message))).on(helperDecoder.endEvent, () => {
              const fileBuffer = resolve.readFileSync(deadOutputPath);
              helperDecoder.callFn2(reject, deadOutputPath);
              helperDecoder.callFn2(resolve, fileBuffer);
            });
          });
        } else {
          const outputBuffer = fs.readFileSync(outputPath);
          innerDecoder.callFn2(removeTempFile, outputPath);
          innerDecoder.callFn23(resolve, outputBuffer);
        }
      });
    });
  };
  exports.addAudioToVideo = (videoPath, audioBuffer) => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      invokeFn: function (fn) {
        return fn();
      },
      flagStreamLoop: "-stream_loop",
      flagMap: "-map",
      mapVideoStream: "0:v",
      mapAudioStream: "1:a",
      flagCodecVideo: "-c:v",
      codecLibx264: "libx264",
      flagPixFmt: "-pix_fmt",
      pixFmtYuv420p: "yuv420p",
      flagCodecAudio: "-c:a",
      codecAac: "aac",
      flagShortest: "-shortest",
      errorEvent: "error",
      endEvent: "end",
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      formatOgg: "ogg",
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      formatMp4: "mp4"
    };
    const audioTempPath = decoder.callFn22(join, TEMP_DIR, decoder.callFn2(timestampedName, decoder.formatOgg));
    const outputPath = decoder.callFn22(join, TEMP_DIR, decoder.callFn3(timestampedName, decoder.formatMp4));
    fs.writeFileSync(audioTempPath, audioBuffer);
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn2(fn, arg);
        }
      };
      decoder.invokeFn(ffmpeg).input(videoPath).inputOptions([decoder.flagStreamLoop, "-1"]).input(audioTempPath).outputOptions([decoder.flagMap, decoder.mapVideoStream, decoder.flagMap, decoder.mapAudioStream, decoder.flagCodecVideo, decoder.codecLibx264, decoder.flagPixFmt, decoder.pixFmtYuv420p, decoder.flagCodecAudio, decoder.codecAac, decoder.flagShortest]).save(outputPath).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, () => {
        const videoBuffer = fs.readFileSync(outputPath);
        innerDecoder.callFn2(removeTempFile, audioTempPath);
        innerDecoder.callFn2(removeTempFile, outputPath);
        innerDecoder.callFn22(resolve, videoBuffer);
      });
    });
  };
  exports.avm = fileList => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "cQEoW",
      sentinelValue2: "YTaHH",
      invokeFn: function (fn) {
        return fn();
      },
      flagMap: "-map",
      mapVideoStream: "0:v",
      mapAudioStream: "1:a",
      flagCodecVideo: "-c:v",
      codecCopy: "copy",
      flagShortest: "-shortest",
      errorEvent: "error",
      endEvent: "end",
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      audioVideoFile: "audvid.mp4",
      avmTempDir: "avm"
    };
    fileList = fileList.reverse();
    const outputPath = decoder.callFn2(join, TEMP_DIR, decoder.audioVideoFile);
    const tempDir = decoder.callFn2(join, TEMP_DIR, decoder.avmTempDir);
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (left, right) {
          return decoder.isEqual(left, right);
        },
        sentinelValue: decoder.sentinelValue,
        sentinelValue2: decoder.sentinelValue2
      };
      let ffmpegCommand = decoder.invokeFn(ffmpeg);
      fileList.forEach(fileName => ffmpegCommand.input(join(tempDir, fileName)));
      ffmpegCommand.outputOptions([decoder.flagMap, decoder.mapVideoStream, decoder.flagMap, decoder.mapAudioStream, decoder.flagCodecVideo, decoder.codecCopy, decoder.flagShortest]);
      ffmpegCommand.save(outputPath);
      ffmpegCommand.on(decoder.errorEvent, error => reject(new Error(error.message)));
      ffmpegCommand.on(decoder.endEvent, () => {
        const helperDecoder = {
          callFn2: function (fn, arg) {
            return innerDecoder.callFn2(fn, arg);
          },
          callFn22: function (fn, arg) {
            return innerDecoder.callFn2(fn, arg);
          }
        };
        if (innerDecoder.callFn22(innerDecoder.sentinelValue, innerDecoder.sentinelValue2)) {
          helperDecoder.callFn2(helperDecoder, G);
          helperDecoder.callFn22(H, I);
          helperDecoder.callFn2(J, new K("FFmpeg error: " + L.message + ". Stderr: " + M));
        } else {
          fs.emptyDirSync(tempDir);
          innerDecoder.callFn2(resolve, fs.readFileSync(outputPath));
          innerDecoder.callFn2(removeTempFile, outputPath);
        }
      });
    });
  };
  exports.videoHeightWidth = async inputPath => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    const {
      streams: streams
    } = await decoder.callFn(probeMediaInfo, inputPath);
    const dimensions = {
      width: streams[0].width,
      height: streams[0].height
    };
    return dimensions;
  };
  exports.videoTrim = (inputPath, startTime, duration) => {
    const decoder = {
      isNotEqual: function (left, right) {
        return left !== right;
      },
      sentinelValue: "MPyLC",
      sentinelValue2: "hafST",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      callFn4: function (fn, arg) {
        return fn(arg);
      },
      codecCopy: "copy",
      errorEvent: "error",
      endEvent: "end",
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      videoTrimFile: "videotrim.mp4"
    };
    const outputPath = decoder.callFn22(join, TEMP_DIR, decoder.videoTrimFile);
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn3(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn4(fn, arg);
        },
        callFn23: function (fn, arg) {
          return decoder.callFn(fn, arg);
        }
      };
      decoder.callFn2(ffmpeg, inputPath).setStartTime(startTime.trim()).setDuration(duration.trim()).withVideoCodec(decoder.codecCopy).withAudioCodec(decoder.codecCopy).on(decoder.errorEvent, error => reject(new Error(error.message))).save(outputPath).on(decoder.endEvent, async () => {
        if (decoder.isNotEqual(decoder.sentinelValue, decoder.sentinelValue2)) {
          let videoBuffer = fs.readFileSync(outputPath);
          decoder.callFn(removeTempFile, outputPath);
          decoder.callFn(removeTempFile, inputPath);
          decoder.callFn2(resolve, videoBuffer);
        } else {
          const deadFileBuffer = innerDecoder.readFileSync(F);
          innerDecoder.callFn2(G, deadFileBuffer);
          innerDecoder.callFn22(deadFileBuffer, I);
          innerDecoder.callFn23(J, K);
        }
      });
    });
  };
  const runShellCommand = command => new Promise((resolve, reject) => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      }
    };
    decoder.callFn2(exec, command, (error, stdout, stderr) => {
      if (error) {
        decoder.callFn(reject, new Error(stderr || error.message));
      } else {
        decoder.callFn(resolve, stdout);
      }
    });
  });
  const hasAudioStream = async inputPath => {
    const decoder = {
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "VLPbE",
      isGreaterThan: function (left, right) {
        return left > right;
      },
      callFn: function (fn, arg) {
        return fn(arg);
      }
    };
    try {
      if (decoder.isEqual(decoder.sentinelValue, decoder.sentinelValue)) {
        return decoder.isGreaterThan((await decoder.callFn(runShellCommand, "ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 \"" + inputPath + "\"")).trim().length, 0);
      } else if (B) {
        const deadResult = F.apply(G, arguments);
        H = null;
        return deadResult;
      }
    } catch {
      return false;
    }
  };
  exports.hasAudioStream = hasAudioStream;
  const probeVideoDimensions = async inputPath => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      divideValues: function (left, right) {
        return left / right;
      },
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      subtractValues: function (left, right) {
        return left - right;
      },
      moduloValues: function (left, right) {
        return left % right;
      },
      subtractValues2: function (left, right) {
        return left - right;
      },
      moduloValues2: function (left, right) {
        return left % right;
      }
    };
    const ffprobeOutput = await decoder.callFn(runShellCommand, "ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0:s=x \"" + inputPath + "\"");
    const [widthStr, heightStr, frameRateStr] = ffprobeOutput.trim().split("x");
    const [fpsNumerator, fpsDenominator] = frameRateStr.split("/").map(part => parseInt(part, 10));
    const fps = fpsDenominator ? decoder.divideValues(fpsNumerator, fpsDenominator) : fpsNumerator;
    const width = decoder.callFn2(parseInt, widthStr, 10);
    const height = decoder.callFn2(parseInt, heightStr, 10);
    return {
      width: decoder.subtractValues(width, decoder.moduloValues(width, 2)),
      height: decoder.subtractValues2(height, decoder.moduloValues2(height, 2)),
      fps: fps
    };
  };
  exports.mergeVideo = async () => {
    const decoder = {
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      videoListFile: "video.txt",
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      mergeOutputFile: "merge.mp4",
      callFn23: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      mergeDir: "merge",
      isEqual: function (left, right) {
        return left === right;
      },
      noVideosError: "No videos to merge",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn24: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      isLessThan: function (left, right) {
        return left < right;
      },
      addValues: function (left, right) {
        return left + right;
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      }
    };
    const concatListPath = decoder.callFn2(join, TEMP_DIR, decoder.videoListFile);
    const mergedOutputPath = decoder.callFn22(join, TEMP_DIR, decoder.mergeOutputFile);
    const mergeDir = decoder.callFn23(join, TEMP_DIR, decoder.mergeDir);
    const fileList = fs.readdirSync(mergeDir).sort((fileNameA, fileNameB) => parseInt(fileNameA, 10) - parseInt(fileNameB, 10));
    if (decoder.isEqual(0, fileList.length)) {
      throw new Error(decoder.noVideosError);
    }
    const dimensionsList = [];
    for (const fileName of fileList) {
      dimensionsList.push(await decoder.callFn(probeVideoDimensions, decoder.callFn24(join, mergeDir, fileName)));
    }
    const largestDimensions = dimensionsList.reduce((current, largest) => largest.width * largest.height > current.width * current.height ? largest : current);
    const targetWidth = largestDimensions.width;
    const targetHeight = largestDimensions.height;
    const scaleFilter = "scale=" + targetWidth + ":" + targetHeight + ":force_original_aspect_ratio=decrease,pad=" + targetWidth + ":" + targetHeight + ":(ow-iw)/2:(oh-ih)/2,setsar=1,fps=" + Math.round(Math.max(...dimensionsList.map(videoInfo => videoInfo.fps)));
    try {
      const normalizedList = [];
      for (let loopIndex = 0; decoder.isLessThan(loopIndex, fileList.length); loopIndex++) {
        const inputPath = decoder.callFn2(join, mergeDir, fileList[loopIndex]);
        const normalizedPath = decoder.callFn22(join, mergeDir, "norm_" + loopIndex + ".mp4");
        const ffmpegCommand = (await decoder.callFn(hasAudioStream, inputPath)) ? "ffmpeg -y -i \"" + inputPath + "\" -vf \"" + scaleFilter + "\" -map 0:v:0 -map 0:a:0 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -b:a 192k \"" + normalizedPath + "\"" : "ffmpeg -y -i \"" + inputPath + "\" -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=48000 -vf \"" + scaleFilter + "\" -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -b:a 192k -shortest \"" + normalizedPath + "\"";
        await decoder.callFn(runShellCommand, ffmpegCommand);
        normalizedList.push(normalizedPath);
      }
      fs.writeFileSync(concatListPath, decoder.addValues(normalizedList.map(filePath => "file '" + filePath + "'").join("\n"), "\n"));
      await decoder.callFn3(runShellCommand, "ffmpeg -y -f concat -safe 0 -i \"" + concatListPath + "\" -c copy \"" + mergedOutputPath + "\"");
      return fs.readFileSync(mergedOutputPath);
    } finally {
      fs.emptyDirSync(mergeDir);
      if (fs.existsSync(mergedOutputPath)) {
        fs.unlinkSync(mergedOutputPath);
      }
      if (fs.existsSync(concatListPath)) {
        fs.unlinkSync(concatListPath);
      }
    }
  };
  exports.blackVideo = inputPath => {
    const decoder = {
      callFn2: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      blackImagePath: "../media/black.jpg",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      blackFailedError: "black failed",
      isEqual: function (left, right) {
        return left === right;
      },
      sentinelValue: "IMzyV",
      callFn23: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      toBlackAudioFile: "toblack.aac",
      callFn24: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      blackOutputFile: "black.mp4"
    };
    const audioTempPath = decoder.callFn2(join, TEMP_DIR, decoder.toBlackAudioFile);
    const outputPath = decoder.callFn24(join, TEMP_DIR, decoder.blackOutputFile);
    return new Promise(function (resolve, reject) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn3(fn, arg);
        },
        blackFailedError: decoder.blackFailedError,
        callFn23: function (left, right) {
          return decoder.isEqual(left, right);
        },
        sentinelValue: decoder.sentinelValue,
        callFn24: function (fn, arg) {
          return decoder.callFn(fn, arg);
        }
      };
      decoder.callFn23(exec, "ffmpeg -y -i \"" + inputPath + "\" \"" + audioTempPath + "\"", () => {
        decoder.callFn2(exec, "ffmpeg -y -loop 1 -framerate 1 -i \"" + decoder.callFn22(join, __dirname, decoder.blackImagePath) + "\" -i \"" + audioTempPath + "\" -map 0 -map 1:a -c:v libx264 -preset ultrafast -profile:v baseline -tune stillimage -vf \"scale='min(360,iw)':-2,format=yuv420p\" -c:a copy -shortest \"" + outputPath + "\"", error => {
          const helperDecoder = {
            callFn2: function (fn, arg) {
              return innerDecoder.callFn2(fn, arg);
            }
          };
          if (error) {
            innerDecoder.callFn22(reject, new Error(innerDecoder.blackFailedError));
          } else if (innerDecoder.callFn23(innerDecoder.sentinelValue, innerDecoder.sentinelValue)) {
            const videoBuffer = fs.readFileSync(outputPath);
            innerDecoder.callFn22(removeTempFile, inputPath);
            innerDecoder.callFn22(removeTempFile, outputPath);
            innerDecoder.callFn24(removeTempFile, audioTempPath);
            innerDecoder.callFn22(resolve, videoBuffer);
          } else {
            outputPath.ffprobe(resolve, (error, metadata) => {
              helperDecoder.callFn2(innerDecoder, metadata);
            });
          }
        });
      });
    });
  };
  exports.cropVideo = (inputPath, cropWidth, cropHeight, offsetX, offsetY) => {
    const decoder = {
      callFn: function (fn, arg) {
        return fn(arg);
      },
      cropFailedError: "crop failed",
      callFn2: function (fn, arg) {
        return fn(arg);
      },
      callFn3: function (fn, arg) {
        return fn(arg);
      },
      callFn22: function (fn, arg, arg2) {
        return fn(arg, arg2);
      },
      croppedFile: "croped.mp4"
    };
    const outputPath = decoder.callFn22(join, TEMP_DIR, decoder.croppedFile);
    return new Promise(function (resolve, reject) {
      decoder.callFn22(exec, "ffmpeg -y -i \"" + inputPath + "\" -vf \"crop=" + cropWidth + ":" + cropHeight + ":" + offsetX + ":" + offsetY + "\" -c:v libx264 -crf 1 -c:a copy \"" + outputPath + "\"", error => {
        if (error) {
          decoder.callFn(reject, new Error(decoder.cropFailedError));
        } else {
          const videoBuffer = fs.readFileSync(outputPath);
          decoder.callFn(removeTempFile, outputPath);
          decoder.callFn2(removeTempFile, inputPath);
          decoder.callFn3(resolve, videoBuffer);
        }
      });
    });
  };
}
exports.gifToVideo = async inputPath => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    pixFmtYuv420p: "-pix_fmt yuv420p",
    codecLibx264: "-c:v libx264",
    movflagsFaststart: "-movflags +faststart",
    filterCropEvenDimensions: "-filter:v crop='floor(in_w/2)*2:floor(in_h/2)*2'",
    errorEvent: "error",
    endEvent: "end",
    callFn2: function (fn, arg, arg2) {
      return fn(arg, arg2);
    }
  };
  const outputPath = decoder.callFn2(join, TEMP_DIR, decoder.callFn(basename, inputPath) + ".mp4");
  return new Promise(function (resolve, reject) {
    const innerDecoder = {
      callFn2: function (fn, arg) {
        return decoder.callFn(fn, arg);
      },
      callFn22: function (fn, arg) {
        return decoder.callFn(fn, arg);
      }
    };
    decoder.callFn(ffmpeg, inputPath).save(outputPath).outputOptions([decoder.pixFmtYuv420p, decoder.codecLibx264, decoder.movflagsFaststart, decoder.filterCropEvenDimensions]).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, function () {
      const videoBuffer = fs.readFileSync(outputPath);
      innerDecoder.callFn2(resolve, videoBuffer);
      innerDecoder.callFn2(removeTempFile, inputPath);
      innerDecoder.callFn22(removeTempFile, outputPath);
    });
  });
};
exports.videoToGif = async inputPath => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    callFn3: function (fn, arg) {
      return fn(arg);
    },
    errorEvent: "error",
    endEvent: "end",
    callFn22: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    callFn4: function (fn, arg) {
      return fn(arg);
    }
  };
  const outputPath = decoder.callFn22(join, TEMP_DIR, decoder.callFn4(basename, inputPath) + ".gif");
  return new Promise(function (resolve, reject) {
    decoder.callFn3(ffmpeg, inputPath).save(outputPath).on(decoder.errorEvent, error => reject(new Error(error.message))).on(decoder.endEvent, function () {
      const gifBuffer = fs.readFileSync(outputPath);
      decoder.callFn(resolve, gifBuffer);
      decoder.callFn2(removeTempFile, inputPath);
      decoder.callFn(removeTempFile, outputPath);
    });
  });
};
exports.circleSticker = async (inputPath, isVideo, publisher) => {
  const decoder = {
    nullishCoalesce: function (value, fallback) {
      return value ?? fallback;
    },
    callFn: function (fn, arg) {
      return fn(arg);
    },
    fitCover: "cover",
    circleMaskSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\">\n\t<circle cx=\"256\" cy=\"256\" r=\"254\" fill=\"rgba(0, 0, 0, 0)\"/>\n\t\t\t</svg>",
    blendDestIn: "dest-in",
    circleBorderSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\">\n\t\t\t  <circle cx=\"256\" cy=\"256\" r=\"254\" fill=\"rgba(255, 255, 255, 0)\" stroke=\"rgba(110, 110, 110, 1)\" stroke-width=\"2\" />\n\t\t\t</svg>",
    blendOver: "over"
  };
  publisher = decoder.nullishCoalesce(publisher, "0");
  const mediaBuffer = isVideo ? await exports.videoToGif(inputPath) : fs.readFileSync(inputPath);
  const webpOptions = {
    quality: 100,
    lossless: false
  };
  decoder.callFn(removeTempFile, inputPath);
  return await exports.addExif(await decoder.callFn(sharp, mediaBuffer).resize(512, 512, {
    fit: decoder.fitCover
  }).composite([{
    input: Buffer.from(decoder.circleMaskSvg),
    blend: decoder.blendDestIn
  }, {
    input: Buffer.from(decoder.circleBorderSvg),
    blend: decoder.blendOver
  }]).webp(webpOptions).toBuffer(), undefined, publisher, undefined, []);
};
exports.SpeachToText = async (language, text) => {
  const decoder = {
    callFn: function (fn, arg) {
      return fn(arg);
    },
    callFn2: function (fn, arg) {
      return fn(arg);
    },
    codecLibopus: "libopus",
    endEvent: "end",
    callFn22: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    ttsMp3File: "tts.mp3",
    callFn23: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    ttsOpusFile: "tts.opus",
    googleTranslateHost: "https://translate.google.com",
    encodingBase64: "base64",
    isEqual: function (left, right) {
      return left === right;
    },
    sentinelValue: "CgXzd"
  };
  const mp3Path = decoder.callFn22(join, TEMP_DIR, decoder.ttsMp3File);
  const ttsOpusPath = decoder.callFn23(join, TEMP_DIR, decoder.ttsOpusFile);
  try {
    const ttsOptions = {
      lang: language,
      slow: false,
      host: decoder.googleTranslateHost
    };
    const audioSegments = await googleTts.getAllAudioBase64(text, ttsOptions);
    fs.writeFileSync(mp3Path, Buffer.from(audioSegments.map(segment => segment.base64).join(), decoder.encodingBase64), {
      encoding: decoder.encodingBase64
    });
    return new Promise(function (resolve) {
      const innerDecoder = {
        callFn2: function (fn, arg) {
          return decoder.callFn(fn, arg);
        },
        callFn22: function (fn, arg) {
          return decoder.callFn2(fn, arg);
        }
      };
      decoder.callFn2(ffmpeg, mp3Path).audioCodec(decoder.codecLibopus).save(ttsOpusPath).on(decoder.endEvent, async () => {
        innerDecoder.callFn2(removeTempFile, mp3Path);
        innerDecoder.callFn2(resolve, fs.readFileSync(ttsOpusPath));
        innerDecoder.callFn22(removeTempFile, ttsOpusPath);
      });
    });
  } catch (caughtError) {
    if (decoder.isEqual(decoder.sentinelValue, decoder.sentinelValue)) {
      throw new Error(caughtError.message);
    } else {
      const deadFunction = D ? function () {
        if (deadFunction) {
          const deadResult = N.apply(O, arguments);
          P = null;
          return deadResult;
        }
      } : function () {};
      I = false;
      return deadFunction;
    }
  }
};
