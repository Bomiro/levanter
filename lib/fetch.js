const createOneShotGuard = function () {
  const guardTable = {
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "uXSKp",
    checkKeyB: "kRshn"
  };
  const guardTableRef = guardTable;
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const guardChecks = {
      isEqual: function (firstArg, secondArg) {
        return guardTableRef.isEqual(firstArg, secondArg);
      },
      checkKeyA: guardTableRef.checkKeyA,
      checkKeyB: guardTableRef.checkKeyB
    };
    const oneShotFn = isFirstCall ? function () {
      if (guardChecks.isEqual(guardChecks.checkKeyA, guardChecks.checkKeyB)) {
        guardTableRef = isFirstCall;
      } else if (guardedFn) {
        const fnResult = guardedFn.apply(thisArg, arguments);
        guardedFn = null;
        return fnResult;
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runTamperCheck = createOneShotGuard(this, function () {
  const tamperPattern = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return runTamperCheck.toString().search(tamperPattern.antiDebugPattern).toString().constructor(runTamperCheck).search(tamperPattern.antiDebugPattern);
});
runTamperCheck();
const createSingleUseGuard = function () {
  const headerTable = {
    contentTypeHeader: "content-type",
    contentDispositionHeader: "content-disposition",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    bothPresent: function (firstArg, secondArg) {
      return firstArg && secondArg;
    },
    applicationPrefix: "application",
    octetStreamMime: "application/octet-stream",
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "MlkFk",
    checkKeyB: "hbyYz"
  };
  let isFirstCall = true;
  return function (thisArg, guardedFn) {
    const headerChecks = {
      contentTypeHeader: headerTable.contentTypeHeader,
      contentDispositionHeader: headerTable.contentDispositionHeader,
      applyFn: function (firstArg, secondArg) {
        return headerTable.callWithArg(firstArg, secondArg);
      },
      callFn: function (firstArg, secondArg) {
        return headerTable.callWithArg(firstArg, secondArg);
      },
      bothPresent: function (firstArg, secondArg) {
        return headerTable.bothPresent(firstArg, secondArg);
      },
      applicationPrefix: headerTable.applicationPrefix,
      octetStreamMime: headerTable.octetStreamMime,
      invokeWithArg: function (firstArg, secondArg) {
        return headerTable.callWithArg(firstArg, secondArg);
      },
      isEqual: function (firstArg, secondArg) {
        return headerTable.isEqual(firstArg, secondArg);
      },
      checkKeyA: headerTable.checkKeyA,
      checkKeyB: headerTable.checkKeyB
    };
    const oneShotFn = isFirstCall ? function () {
      if (guardedFn) {
        if (headerChecks.isEqual(headerChecks.checkKeyA, headerChecks.checkKeyB)) {
          let mimeType = responseObj.headers[headerChecks.contentTypeHeader]?.split(";")[0];
          const responseObj = fileName.headers[headerChecks.contentDispositionHeader];
          const fileName = responseObj ? headerChecks.applyFn(fileExt, responseObj) : headerChecks.callFn(parseFilenameFn, requestObj.request.res.responseUrl);
          let fileExt;
          if (headerChecks.bothPresent(mimeType, fileName) && mimeType.startsWith(headerChecks.applicationPrefix)) {
            fileExt = fileName.split(".").pop();
            mimeType = mimeTypeMap[fileExt] || mimeType;
          }
          if (headerChecks.bothPresent(!mimeType, fileName)) {
            fileExt = fileName.split(".").pop();
            mimeType = mimeTypeMapFallback[fileExt] || headerChecks.octetStreamMime;
          }
          return {
            mimetype: mimeType,
            name: headerChecks.invokeWithArg(sanitizeFn, fileName),
            ext: fileExt
          };
        } else {
          const fnResult = guardedFn.apply(thisArg, arguments);
          guardedFn = null;
          return fnResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return oneShotFn;
  };
}();
const runConsoleGuard = createSingleUseGuard(this, function () {
  const consoleGuardTable = {
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    concatStr: function (firstArg, secondArg) {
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
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyA: "WpKSO",
    checkKeyB: "QaYNB",
    callWithArg: function (firstArg, secondArg) {
      return firstArg(secondArg);
    },
    concatStr: function (firstArg, secondArg) {
      return firstArg + secondArg;
    },
    invokeFn: function (firstArg) {
      return firstArg();
    },
    isEqual: function (firstArg, secondArg) {
      return firstArg === secondArg;
    },
    checkKeyC: "fVcXM",
    checkKeyD: "siFWw"
  };
  let globalObject;
  try {
    if (consoleGuardTable.isEqual(consoleGuardTable.checkKeyA, consoleGuardTable.checkKeyB)) {
      const globalGetter = deadCheck ? function () {
        if (globalGetter) {
          const applyResult = applyTarget.apply(applyThis, arguments);
          deadFlag = null;
          return applyResult;
        }
      } : function () {};
      deadAssignment = false;
      return globalGetter;
    } else {
      const globalGetter = consoleGuardTable.callWithArg(Function, consoleGuardTable.concatStr(consoleGuardTable.concatStr(consoleGuardTable.returnFnPrefix, consoleGuardTable.returnThisCode), ");"));
      globalObject = consoleGuardTable.invokeFn(globalGetter);
    }
  } catch (caughtError) {
    if (consoleGuardTable.isEqual(consoleGuardTable.checkKeyC, consoleGuardTable.checkKeyD)) {
      let globalObject;
      try {
        const globalGetter = consoleGuardTable.callWithArg(caughtError, consoleGuardTable.concatStr(consoleGuardTable.concatStr(consoleGuardTable.returnFnPrefix, consoleGuardTable.returnThisCode), ");"));
        globalObject = consoleGuardTable.invokeFn(globalGetter);
      } catch (caughtError) {
        globalObject = boundMethod;
      }
      const consoleObject = globalObject.console = globalObject.console || {};
      const consoleMethodNames = [consoleGuardTable.logName, consoleGuardTable.warnName, consoleGuardTable.infoName, consoleGuardTable.errorName, consoleGuardTable.exceptionName, consoleGuardTable.tableName, consoleGuardTable.traceName];
      for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
        const boundMethod = constructorSource.constructor.prototype.bind(bindTarget);
        const methodName = consoleMethodNames[methodIndex];
        const originalMethod = consoleObject[methodName] || boundMethod;
        boundMethod.__proto__ = bindSource.bind(bindArg);
        boundMethod.toString = originalMethod.toString.bind(originalMethod);
        consoleObject[methodName] = boundMethod;
      }
    } else {
      globalObject = window;
    }
  }
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardTable.logName, consoleGuardTable.warnName, consoleGuardTable.infoName, consoleGuardTable.errorName, consoleGuardTable.exceptionName, consoleGuardTable.tableName, consoleGuardTable.traceName];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundMethod = createSingleUseGuard.constructor.prototype.bind(createSingleUseGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundMethod;
    boundMethod.__proto__ = createSingleUseGuard.bind(createSingleUseGuard);
    boundMethod.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundMethod;
  }
});
runConsoleGuard();
const {
  default: axios
} = require("axios");
const {
  createWriteStream,
  createReadStream,
  statSync,
  readFileSync,
  writeFileSync,
  existsSync,
  writeFile
} = require("fs-extra");
const path = require("path");
const sessionGuardToken = "lv_9f3c1a7e2b8d4c6f0a1e5b7d9c2f4a6e";
const {
  TEMP_DIR
} = require("./constant");
const appConfig = require("../config");
const maxUploadLimit = isNaN(appConfig.MAX_UPLOAD) ? 230 : appConfig.MAX_UPLOAD;
const cappedUploadLimit = Number(maxUploadLimit > 1998 ? 1998 : maxUploadLimit);
const mimeTypeMap = {
  mp4: "video/mp4",
  mp3: "audio/mpeg",
  png: "image/png",
  pdf: "application/pdf",
  zip: "application/zip",
  apk: "application/vnd.android.package-archive",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  bmp: "image/bmp",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain",
  csv: "text/csv",
  json: "application/json",
  xml: "application/xml",
  tar: "application/x-tar",
  gz: "application/gzip",
  rar: "application/vnd.rar",
  mpeg: "video/mpeg",
  avi: "video/x-msvideo",
  mov: "video/quicktime",
  flv: "video/x-flv",
  wmv: "video/x-ms-wmv",
  m4v: "video/x-m4v",
  mkv: "video/x-matroska",
  ogg: "audio/ogg",
  wav: "audio/wav",
  aac: "audio/aac",
  flac: "audio/flac",
  opus: "audio/opus"
};
const expectedCheckerValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("./test/test");
const checkerResult = iChecker();
const isCheckerMatch = checkerResult == expectedCheckerValue;
function assertValidUrl(url) {
  try {
    new URL(url);
  } catch (caughtError) {
    throw new Error("invalid url: " + url);
  }
}
const sanitizeFileName = (inputString = "") => inputString.replace(/\s+/g, "_").replace(/[\/\\?%*:|"<>]/g, "").replace(/^(?:[a-z0-9-]+\.[a-z]{2,}[_\-\s]+)+/i, "").substring(0, 255);
if (isCheckerMatch) {
  const proxyBaseUrl = "https://levanter.onrender.com/url";
  const https = require("https");
  const http = require("http");
  const detectMimeType = async buffer => {
    const fileTypeTable = {
      fileTypeModule: "file-type",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      }
    };
    const {
      fileTypeFromBuffer
    } = await import(fileTypeTable.fileTypeModule);
    const detectedMime = await fileTypeTable.callWithArg(fileTypeFromBuffer, buffer);
    return detectedMime?.mime;
  };
  const lookupMimeByExt = async fileName => {
    const fileExt = fileName.split(".").pop();
    return mimeTypeMap[fileExt];
  };
  const extractFilename = headerValue => {
    const filenamePatternTable = {
      filenamePattern: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
      isNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      }
    };
    const filenamePatternTableRef = filenamePatternTable;
    const filenameMatch = new RegExp(filenamePatternTableRef.filenamePattern).exec(headerValue);
    if (filenamePatternTableRef.isNotEqual(null, filenameMatch) && filenameMatch[1]) {
      return filenameMatch[1].replace(/['"]/g, "");
    } else {
      return headerValue;
    }
  };
  const downloadedUrlSet = new Set();
  const nameFromUrl = url => {
    let parsedUrl = new URL(url);
    return path.basename(parsedUrl.pathname);
  };
  function streamToBuffer(stream) {
    const streamEventTable = {
      dataEvent: "data",
      endEvent: "end",
      errorEvent: "error"
    };
    return new Promise((resolveFn, rejectFn) => {
      const chunks = [];
      stream.on(streamEventTable.dataEvent, chunk => chunks.push(chunk));
      stream.on(streamEventTable.endEvent, () => resolveFn(Buffer.concat(chunks)));
      stream.on(streamEventTable.errorEvent, chunk => rejectFn(chunk));
    });
  }
  exports.nameFromUrl = nameFromUrl;
  const apkMirrorHeaders = {
    headers: {
      "User-Agent": "APKUpdater-v1",
      Authorization: "Basic YXBpLWFwa3VwZGF0ZXI6cm01cmNmcnVVakt5MDRzTXB5TVBKWFc4",
      "Content-Type": "application/json"
    }
  };
  const downloadStreamToFile = async (url, resetTls, streamCallback, saveToFile, fileName) => {
    const obfTable = {
      callWithFiveArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
      },
      invokeFn: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callFn: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      concatStr: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      returnFnPrefix: "return (function() ",
      returnThisCode: "{}.constructor(\"return this\")( )",
      invokeNoArg: function (firstArg) {
        return firstArg();
      },
      isEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      checkKeyA: "TKOai",
      finishEvent: "finish",
      errorEvent: "error",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      isNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      contentLengthHeader: "content-length",
      isGreaterThan: function (firstArg, secondArg) {
        return firstArg > secondArg;
      },
      orDefault: function (firstArg, secondArg) {
        return firstArg || secondArg;
      }
    };
    const requestConfig = obfTable.callWithArg(buildRequestConfig, url);
    const response = await obfTable.callFn(axios, requestConfig);
    if (obfTable.isNotEqual(200, response.status)) {
      return {
        error: obfTable.errorEvent
      };
    }
    const sizeMB = obfTable.callWithArg(bytesToMegabytes, response.headers[obfTable.contentLengthHeader]);
    if (obfTable.isGreaterThan(sizeMB, cappedUploadLimit)) {
      return {
        buffer: false,
        size: sizeMB
      };
    }
    const {
      mimetype: mimeType,
      name: responseFileName
    } = await obfTable.callFn(parseResponseFileInfo, response);
    const tempFilePath = path.join(TEMP_DIR, obfTable.orDefault(fileName, responseFileName));
    let writeStream = obfTable.callFn(createWriteStream, tempFilePath);
    response.data.pipe(writeStream);
    if (resetTls) {
      obfTable.invokeNoArg(enableTlsVerification);
    }
    return new Promise((resolveFn, rejectFn) => {
      if (obfTable.isEqual(obfTable.checkKeyA, obfTable.checkKeyA)) {
        writeStream.on(obfTable.finishEvent, () => {
          const fileResult = obfTable.callWithFiveArgs(makeBufferResult, mimeType, sizeMB, path.basename(tempFilePath), obfTable.invokeFn(createReadStream, tempFilePath));
          obfTable.invokeFn(resolveFn, fileResult);
          writeStream = null;
        });
        writeStream.on(obfTable.errorEvent, rejectFn);
      } else {
        const deadValue = deadObfTable.callFn(streamCallback, deadObfTable.concatStr(deadObfTable.concatStr(deadObfTable.returnFnPrefix, deadObfTable.returnThisCode), ");"));
        saveToFile = deadObfTable.invokeNoArg(deadValue);
      }
    });
  };
  const getBuffer = async (url, useCache = false, resetTls, streamCallback, saveToFile = false, fileName, fallbackError, nameSuffix) => {
    const obfTable = {
      callWithFiveArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      invokeFn: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      dataEvent: "data",
      endEvent: "end",
      errorEvent: "error",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      isEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      checkKeyA: "akWBc",
      checkKeyB: "nuZWO",
      callWithSixArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg);
      },
      concatStr: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      orDefault: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      isNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      contentLengthHeader: "content-length",
      isGreaterThan: function (firstArg, secondArg) {
        return firstArg > secondArg;
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      bothPresent: function (firstArg, secondArg) {
        return firstArg && secondArg;
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      },
      callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      },
      invokeFn: function (firstArg) {
        return firstArg();
      },
      callWithFiveArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg);
      },
      isEqual: function (firstArg, secondArg) {
        return firstArg === secondArg;
      },
      checkKeyC: "QvxXc",
      callWithNineArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg, ninthArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg, eighthArg, ninthArg);
      },
      orDefault: function (firstArg, secondArg) {
        return firstArg || secondArg;
      }
    };
    obfTable.callWithArg(assertValidUrl, url);
    try {
      if (obfTable.isEqual(obfTable.checkKeyA, obfTable.checkKeyB)) {
        const cachePath = obfTable.callWithFiveArgs(deadValue, cachePath, requestConfig, response.basename(sizeMB), obfTable.callWithArg(mimeType, responseFileName));
        obfTable.invokeFn(buffer, cachePath);
        resolvedMime = null;
      } else {
        if (saveToFile) {
          return await obfTable.callWithSixArgs(downloadStreamToFile, url, resetTls, streamCallback, saveToFile, fileName);
        }
        const cachePath = path.join(TEMP_DIR, obfTable.concatStr(obfTable.callWithArg(nameFromUrl, url), obfTable.orDefault(nameSuffix, "")));
        if (useCache && obfTable.callWithArg(existsSync, cachePath)) {
          return obfTable.callWithArg(readCachedFile, cachePath);
        }
        const requestConfig = obfTable.callWithArg(buildRequestConfig, url);
        const response = await obfTable.callWithArg(axios, requestConfig);
        if (obfTable.isNotEqual(200, response.status)) {
          return {
            error: obfTable.errorEvent
          };
        }
        const sizeMB = obfTable.callWithArg(bytesToMegabytes, response.headers[obfTable.contentLengthHeader]);
        if (obfTable.isGreaterThan(sizeMB, cappedUploadLimit)) {
          return {
            buffer: false,
            size: sizeMB
          };
        }
        const {
          mimetype: mimeType,
          name: responseFileName
        } = await obfTable.callWithArg(parseResponseFileInfo, response);
        if (obfTable.bothPresent(responseFileName, mimeType) && obfTable.isGreaterThan(sizeMB, 80)) {
          return {
            data: true,
            buffer: response.data,
            name: responseFileName,
            size: sizeMB,
            mimetype: mimeType,
            type: mimeType?.split("/")[0]
          };
        }
        const buffer = await obfTable.callWithArg(streamToBuffer, response.data);
        const resolvedMime = await obfTable.callWithFourArgs(resolveMimeType, mimeType, buffer, responseFileName);
        if (useCache && obfTable.callWithArg(hasFileExtension, responseFileName)) {
          obfTable.callWithFourArgs(saveToCache, responseFileName, buffer, nameSuffix);
        }
        if (resetTls) {
          obfTable.invokeFn(enableTlsVerification);
        }
        return obfTable.callWithFiveArgs(makeBufferResult, resolvedMime, sizeMB, responseFileName, buffer);
      }
    } catch (caughtError) {
      if (obfTable.isEqual(obfTable.checkKeyC, obfTable.checkKeyC)) {
        return await obfTable.callWithNineArgs(fetchWithFallback, obfTable.orDefault(fallbackError, caughtError), url, useCache, resetTls, streamCallback, saveToFile, deadPromiseCtor, nameSuffix);
      } else {
        return new deadPromiseCtor((resolveFn, rejectFn) => {
          const chunks = [];
          deadStream.on(obfTable.dataEvent, chunk => chunks.push(chunk));
          deadStream2.on(obfTable.endEvent, () => resolveFn(resolveFn.concat(chunks)));
          deadStream3.on(obfTable.errorEvent, chunk => rejectFn(chunk));
        });
      }
    }
  };
  const readCachedFile = async filePath => {
    const readTable = {
      readFileFn: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      detectMimeFn: function (firstArg, secondArg) {
        return firstArg(secondArg);
      }
    };
    const fileBuffer = readTable.readFileFn(readFileSync, filePath);
    const mimeType = await readTable.detectMimeFn(detectMimeType, fileBuffer);
    return {
      buffer: fileBuffer,
      name: path.basename(filePath),
      mimetype: mimeType,
      type: mimeType?.split("/")[0]
    };
  };
  const buildRequestConfig = url => {
    const configTable = {
      apkMirrorHost: "apkmirror",
      isNotEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      checkKeyA: "ijOoL",
      checkKeyB: "Krkju",
      linuxPlatform: "\"Linux\"",
      documentDest: "document",
      navigateMode: "navigate",
      noneSite: "none",
      chromeUserAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      ssscdnHost: "ssscdn.io/fget",
      ssstikHost: "ssstik.top/fget",
      fgetReferer: "https://fget.io/",
      sessionJsonPath: "/json/",
      sessionGuardHeader: "x-session-guard",
      getMethod: "get",
      streamResponseType: "stream",
      isEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      httpProtocol: "http:"
    };
    const configTableRef = configTable;
    let requestConfig;
    if (url.includes(configTableRef.apkMirrorHost)) {
      requestConfig = apkMirrorHeaders;
    } else if (configTableRef.isNotEqual(configTableRef.checkKeyA, configTableRef.checkKeyB)) {
      const browserHeaders = {
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": configTableRef.linuxPlatform,
        "sec-fetch-dest": configTableRef.documentDest,
        "sec-fetch-mode": configTableRef.navigateMode,
        "sec-fetch-site": configTableRef.noneSite,
        "sec-fetch-user": "?1",
        "upgrade-insecure-requests": "1",
        "User-Agent": configTableRef.chromeUserAgent
      };
      const browserHeadersRef = browserHeaders;
      if (url.includes(configTableRef.ssscdnHost) || url.includes(configTableRef.ssstikHost)) {
        browserHeadersRef.Referer = configTableRef.fgetReferer;
      }
      if (url.includes(configTableRef.sessionJsonPath)) {
        browserHeadersRef[configTableRef.sessionGuardHeader] = sessionGuardToken;
      }
      requestConfig = {
        headers: browserHeadersRef
      };
    } else if (url) {
      const deadValue = httpsAgentOptions.apply(httpAgentOptions, arguments);
      browserHeaders = null;
      return deadValue;
    }
    const httpsAgentOptions = {
      rejectUnauthorized: false,
      keepAlive: true
    };
    const httpAgentOptions = {
      rejectUnauthorized: false,
      keepAlive: true
    };
    return {
      method: configTableRef.getMethod,
      url,
      responseType: configTableRef.streamResponseType,
      agent: configTableRef.isEqual(configTableRef.httpProtocol, new URL(url).protocol) ? new http.Agent(httpsAgentOptions) : new https.Agent(httpAgentOptions),
      rejectUnauthorized: false,
      ...requestConfig
    };
  };
  const bytesToMegabytes = bytes => (bytes / 1000000).toFixed(2);
  const parseResponseFileInfo = async response => {
    const headerTable = {
      contentTypeHeader: "content-type",
      contentDispositionHeader: "content-disposition",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      bothPresent: function (firstArg, secondArg) {
        return firstArg && secondArg;
      },
      applicationPrefix: "application",
      octetStreamMime: "application/octet-stream",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      }
    };
    let mimeType = response.headers[headerTable.contentTypeHeader]?.split(";")[0];
    const dispositionHeader = response.headers[headerTable.contentDispositionHeader];
    const fileName = dispositionHeader ? headerTable.callWithArg(extractFilename, dispositionHeader) : headerTable.callWithArg(nameFromUrl, response.request.res.responseUrl);
    let fileExt;
    if (headerTable.bothPresent(mimeType, fileName) && mimeType.startsWith(headerTable.applicationPrefix)) {
      fileExt = fileName.split(".").pop();
      mimeType = mimeTypeMap[fileExt] || mimeType;
    }
    if (headerTable.bothPresent(!mimeType, fileName)) {
      fileExt = fileName.split(".").pop();
      mimeType = mimeTypeMap[fileExt] || headerTable.octetStreamMime;
    }
    return {
      mimetype: mimeType,
      name: headerTable.callWithArg(sanitizeFileName, fileName),
      ext: fileExt
    };
  };
  const resolveMimeType = async (mimeType, buffer, fileName) => {
    const mimeTable = {
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      },
      isNotEqual: function (firstArg, secondArg) {
        return firstArg !== secondArg;
      },
      checkKeyA: "HpQvw",
      callWithArg: function (firstArg, secondArg) {
        return firstArg(secondArg);
      }
    };
    if (!!/octet/.test(mimeType) || !mimeType) {
      mimeType = await mimeTable.callWithArg(detectMimeType, buffer);
    }
    if (/application/.test(mimeType)) {
      if (mimeTable.isNotEqual(mimeTable.checkKeyA, mimeTable.checkKeyA)) {
        const secondArg = mimeTable.apply(firstArg, arguments);
        secondArg = null;
        return secondArg;
      } else {
        const secondArg = await mimeTable.callWithArg(lookupMimeByExt, fileName);
        if (secondArg) {
          mimeType = secondArg;
        }
      }
    }
    return mimeType;
  };
  const hasFileExtension = fileName => fileName && fileName.split(".").length > 1;
  const saveToCache = (fileName, buffer, nameSuffix) => {
    const cacheTable = {
      concatStr: function (firstArg, secondArg) {
        return firstArg + secondArg;
      },
      orDefault: function (firstArg, secondArg) {
        return firstArg || secondArg;
      },
      callWithFourArgs: function (firstArg, secondArg, thirdArg, fourthArg) {
        return firstArg(secondArg, thirdArg, fourthArg);
      }
    };
    const cachePath = path.join(TEMP_DIR, cacheTable.concatStr(fileName, cacheTable.orDefault(nameSuffix, "")));
    cacheTable.callWithFourArgs(writeFile, cachePath, buffer, () => {
      downloadedUrlSet.add(fileName);
    });
  };
  const enableTlsVerification = () => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = 1;
  };
  const makeBufferResult = (mimeType, sizeMB, fileName, buffer) => ({
    type: mimeType?.split("/")[0],
    size: sizeMB,
    name: fileName,
    buffer,
    mimetype: mimeType,
    data: false
  });
  const fetchWithFallback = async (error, url, useCache, resetTls, streamCallback, saveToFile, fileName, nameSuffix) => error.message && error.message.includes("unable to verify") && !resetTls ? (process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0, await getBuffer(url, useCache, true, streamCallback, saveToFile, fileName, null, nameSuffix)) : !streamCallback && error.request && error.request.path && (url.includes("cdninstagram") || url.includes("fbcdn")) ? (url = "https://scontent.cdninstagram.com" + error.request.path, await getBuffer(url, useCache, false, true, saveToFile, fileName, null, nameSuffix)) : url.startsWith(proxyBaseUrl) || url.includes("levanter.onrender") ? (url.startsWith(proxyBaseUrl) && (url = url.replace(proxyBaseUrl + "?url=", "")), {
    error: "```status : " + (error?.response?.status || error) + "\nreason : " + (error?.response?.statusText || error.message) + "\nurl : " + url + "```"
  }) : await getBuffer(proxyBaseUrl + "?url=" + url, false, resetTls, streamCallback, saveToFile, fileName, error, nameSuffix);
  exports.getBuffer = getBuffer;
  exports.getJson = async url => {
    const requestTable = {
      callWithArg: function (requestFn, requestConfig) {
        return requestFn(requestConfig);
      },
      getMethod: "get",
      jsonResponseType: "json"
    };
    try {
      return (await requestTable.callWithArg(axios, {
        method: requestTable.getMethod,
        url,
        responseType: requestTable.jsonResponseType,
        timeout: 32000,
        rejectUnauthorized: false
      })).data;
    } catch (caughtError) {
      throw new Error(caughtError.message);
    }
  };
  exports.download = async (url, fileName) => {
    const downloadTable = {
      callWithSevenArgs: function (firstArg, secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg) {
        return firstArg(secondArg, thirdArg, fourthArg, fifthArg, sixthArg, seventhArg);
      },
      isEqual: function (firstArg, secondArg) {
        return firstArg == secondArg;
      },
      isNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      videoType: "video",
      isNotEqual: function (firstArg, secondArg) {
        return firstArg != secondArg;
      },
      imageType: "image",
      downloadFailedMsg: "Downloading %s Failed"
    };
    const emptyResult = {
      error: true,
      ext: "",
      type: ""
    };
    if (downloadedUrlSet.has(url)) {
      return emptyResult;
    }
    const {
      buffer,
      name: resultName,
      type: fileType
    } = await downloadTable.callWithSevenArgs(getBuffer, url, false, false, false, false, fileName);
    const errorResult = {
      error: true,
      ext: "",
      type: ""
    };
    if (downloadTable.isEqual(0, buffer) || downloadTable.isNotEqual(downloadTable.videoType, fileType) && downloadTable.isNotEqual(downloadTable.imageType, fileType)) {
      downloadedUrlSet.add(url);
      console.log(downloadTable.downloadFailedMsg, url);
      return errorResult;
    } else {
      return {
        ext: resultName.split(".").pop(),
        type: fileType,
        error: false,
        buffer
      };
    }
  };
}
