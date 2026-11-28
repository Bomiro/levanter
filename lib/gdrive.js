const tamperGuardFactory = function () {
  const opTable = {
    multiply: function (left, right) {
      return left * right;
    },
    divide: function (left, right) {
      return left / right;
    },
    greaterOrEqual: function (left, right) {
      return left >= right;
    },
    add: function (left, right) {
      return left + right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    atLeast: function (left, right) {
      return left >= right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    invoke: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    guardMarker: "kikms",
    equals: function (left, right) {
      return left === right;
    },
    guardValue: "pMuRn"
  };
  let guardArmed = true;
  return function (thisArg, guardFn) {
    const opHelpers = {
      multiply: function (left, right) {
        return opTable.multiply(left, right);
      },
      divide: function (left, right) {
        return opTable.divide(left, right);
      },
      greaterOrEqual: function (left, right) {
        return opTable.greaterOrEqual(left, right);
      },
      add: function (left, right) {
        return opTable.add(left, right);
      },
      isEqual: function (left, right) {
        return opTable.isEqual(left, right);
      },
      atLeast: function (left, right) {
        return opTable.atLeast(left, right);
      },
      subtract: function (left, right) {
        return opTable.subtract(left, right);
      },
      invoke: function (targetFn, firstArg) {
        return opTable.invoke(targetFn, firstArg);
      },
      guardMarkerValue: opTable.guardMarker
    };
    if (opTable.equals(opTable.guardValue, opTable.guardValue)) {
      const guardedFn = guardArmed ? function () {
        if (opHelpers.isEqual(opHelpers.guardMarkerValue, opHelpers.guardMarkerValue)) {
          if (guardFn) {
            const appliedResult = guardFn.apply(thisArg, arguments);
            guardFn = null;
            return appliedResult;
          }
        } else {
          downloadedAccum += chunkRef.length;
          if (progressEnabled) {
            const progressPercent = mathRef.floor(opHelpers.multiply(opHelpers.divide(downloadedBytesRef, totalBytesRef), 100));
            const nowMs = dateRef.now();
            if ((opHelpers.greaterOrEqual(progressPercent, opHelpers.add(lastPercentRef, 10)) || opHelpers.isEqual(100, progressPercent)) && opHelpers.atLeast(opHelpers.subtract(nowMs, lastTimeRef), 5000)) {
              savedPercentRef = progressPercent;
              savedTimeRef = nowMs;
              opHelpers.invoke(progressSenderRef, "Downloading " + fileNameRef + ": " + progressPercent + "%");
            }
          }
        }
      } : function () {};
      guardArmed = false;
      return guardedFn;
    } else {
      throw new guardFn("Failed to download \"" + opHelpers + "\": " + guardedFn.message);
    }
  };
}();
const tamperGuard = tamperGuardFactory(this, function () {
  const regexHolder = {
    tamperRegex: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(regexHolder.tamperRegex).toString().constructor(tamperGuard).search(regexHolder.tamperRegex);
});
tamperGuard();
const consoleGuardFactory = function () {
  const guardTable = {
    tamperRegex: "(((.+)+)+)+$",
    isEqual: function (left, right) {
      return left === right;
    },
    guardMarker: "yXwgf"
  };
  const tableRef = guardTable;
  let guardArmed = true;
  return function (thisArg, guardFn) {
    const guardHelpers = {
      tamperRegex: tableRef.tamperRegex,
      isEqual: function (left, right) {
        return tableRef.isEqual(left, right);
      },
      guardMarker: tableRef.guardMarker
    };
    const guardedFn = guardArmed ? function () {
      if (guardHelpers.isEqual(guardHelpers.guardMarker, guardHelpers.guardMarker)) {
        if (guardFn) {
          const appliedResult = guardFn.apply(thisArg, arguments);
          guardFn = null;
          return appliedResult;
        }
      } else {
        return tableRef.toString().search(guardHelpers.tamperRegex).toString().constructor(guardArmed).search(guardHelpers.tamperRegex);
      }
    } : function () {};
    guardArmed = false;
    return guardedFn;
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleOps = {
    invoke: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    concatWith: function (left, right) {
      return left + right;
    },
    concat: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    guardMarker: "YEDdm",
    invokeZero: function (targetFn) {
      return targetFn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) {
      return left < right;
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardMarker2: "rjuow"
  };
  const getGlobalObject = function () {
    let index;
    try {
      index = consoleOps.invoke(Function, consoleOps.concatWith(consoleOps.concat(consoleOps.returnFunctionPrefix, consoleOps.returnThisCode), ");"))();
    } catch (I) {
      if (consoleOps.isEqual(consoleOps.guardMarker, consoleOps.guardMarker)) {
        index = window;
      } else if (consoleMethods) {
        const methodName = methodName.apply(originalFn, arguments);
        deadResetVar = null;
        return methodName;
      }
    }
    return index;
  };
  const globalObj = consoleOps.invokeZero(getGlobalObject);
  const consoleObj = globalObj.console = globalObj.console || {};
  const consoleMethods = [consoleOps.logMethod, consoleOps.warnMethod, consoleOps.infoMethod, consoleOps.errorMethod, consoleOps.exceptionMethod, consoleOps.tableMethod, consoleOps.traceMethod];
  for (let index = 0; consoleOps.isLessThan(index, consoleMethods.length); index++) {
    if (consoleOps.isNotEqual(consoleOps.guardMarker2, consoleOps.guardMarker2)) {
      const boundFn = methodName.constructor.prototype.bind(originalFn);
      const methodName = deadResetVar[N];
      const originalFn = O[methodName] || boundFn;
      boundFn.__proto__ = deadBindTarget.bind(deadBindThis);
      boundFn.toString = originalFn.toString.bind(originalFn);
      deadConsoleObj[methodName] = boundFn;
    } else {
      const boundFn = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const methodName = consoleMethods[index];
      const originalFn = consoleObj[methodName] || boundFn;
      boundFn.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      boundFn.toString = originalFn.toString.bind(originalFn);
      consoleObj[methodName] = boundFn;
    }
  }
});
consoleGuard();
const {
  existsSync: existsSync,
  createReadStream: createReadStream,
  createWriteStream: createWriteStream,
  copyFileSync: copyFileSync,
  rmSync: rmSync,
  unlinkSync: unlinkSync
} = require("fs");
let googleApi;
const googleProxy = new Proxy({}, {
  get: (target, prop) => {
    googleApi ??= require("googleapis").google;
    return googleApi[prop];
  }
});
const axios = require("axios");
const {
  PassThrough: PassThrough
} = require("stream");
const {
  tmpdir: tmpdir
} = require("os");
const {
  pipeline: pipeline
} = require("stream/promises");
const {
  join: join,
  basename: basename
} = require("path");
const {
  refreshUserToken: refreshUserToken
} = require("./google-auth");
const {
  TEMP_DIR: TEMP_DIR
} = require("./constant");
const resolveFileId = async (fileIdPrefix, userIndex = "0") => {
  const driveOps = {
    isAtLeast: function (left, right) {
      return left >= right;
    },
    invoke: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    listFields: "files(id, name)",
    isEqual: function (left, right) {
      return left === right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    }
  };
  if (driveOps.isAtLeast(fileIdPrefix.length, 33)) {
    return fileIdPrefix;
  }
  const auth = await driveOps.invoke(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const backupFolderId = await driveOps.invoke(getOrCreateLevanterFolder, userIndex);
  const matchingFiles = (await drive.files.list({
    q: "'" + backupFolderId + "' in parents and trashed = false",
    fields: driveOps.listFields
  })).data.files.filter(file => file.id.startsWith(fileIdPrefix));
  if (driveOps.isEqual(1, matchingFiles.length)) {
    return matchingFiles[0].id;
  }
  if (driveOps.isGreaterThan(matchingFiles.length, 1)) {
    throw new Error("Multiple files match \"" + fileIdPrefix + "\":\n" + matchingFiles.map(file => file.name + " (" + file.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  return fileIdPrefix;
};
const getOrCreateLevanterFolder = async (userIndex = "0") => {
  const driveOps = {
    invoke: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    defaultFolderName: "Levanter",
    listFields: "files(id)",
    isGreaterThan: function (left, right) {
      return left > right;
    },
    isEqual: function (left, right) {
      return left === right;
    },
    guardMarker: "oamYc",
    folderMimeType: "application/vnd.google-apps.folder"
  };
  const auth = await driveOps.invoke(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const folderName = process.env.BACKUP_FOLDER || driveOps.defaultFolderName;
  const listResult = await drive.files.list({
    q: "name = '" + folderName + "' and mimeType = 'application/vnd.google-apps.folder' and trashed = false",
    fields: driveOps.listFields
  });
  if (driveOps.isGreaterThan(listResult.data.files.length, 0)) {
    return listResult.data.files[0].id;
  }
  {
    if (driveOps.isEqual(driveOps.guardMarker, driveOps.guardMarker)) {
      const folderMetadata = {
        name: folderName,
        mimeType: driveOps.folderMimeType
      };
      const metadataRef = folderMetadata;
      const createParams = {
        requestBody: metadataRef,
        fields: "id"
      };
      return (await drive.files.create(createParams)).data.id;
    } else {
      const deadGuardFn = driveOptions ? function () {
        if (deadGuardFn) {
          const deadResult = deadApplyTarget.apply(deadThisArg, arguments);
          deadResetValue = null;
          return deadResult;
        }
      } : function () {};
      metadataRef = false;
      return deadGuardFn;
    }
  }
};
const uploadFile = async (localFilePath, userIndex = "0") => {
  const driveOps = {
    invokeFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    callFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    invokeOne: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    invokeTwo: function (targetFn, firstArg, secondArg) {
      return targetFn(firstArg, secondArg);
    },
    callTwo: function (targetFn, firstArg, secondArg) {
      return targetFn(firstArg, secondArg);
    },
    listFields: "files(id)",
    octetStreamMime: "application/octet-stream",
    applyFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardMarker: "ePfvk",
    runFn: function (targetFn, arg) {
      return targetFn(arg);
    }
  };
  const auth = await driveOps.invokeFn(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const backupFolderId = await driveOps.callFn(getOrCreateLevanterFolder, userIndex);
  const fileName = driveOps.invokeOne(basename, localFilePath);
  const tempFilePath = driveOps.invokeTwo(join, TEMP_DIR, fileName + "." + Date.now());
  driveOps.callTwo(copyFileSync, localFilePath, tempFilePath);
  const listQuery = {
    q: "name = '" + fileName + "' and '" + backupFolderId + "' in parents and trashed = false",
    fields: driveOps.listFields
  };
  const listResult = await drive.files.list(listQuery);
  const uploadMedia = {
    mimeType: driveOps.octetStreamMime,
    body: driveOps.applyFn(createReadStream, tempFilePath)
  };
  if (driveOps.isGreaterThan(listResult.data.files.length, 0)) {
    if (driveOps.isNotEqual(driveOps.guardMarker, driveOps.guardMarker)) {
      if (deadThisArg) {
        const existingFileId = auth.apply(driveOptions, arguments);
        drive = null;
        return existingFileId;
      }
    } else {
      const existingFileId = listResult.data.files[0].id;
      const updateParams = {
        fileId: existingFileId,
        media: uploadMedia,
        fields: "id"
      };
      await drive.files.update(updateParams);
    }
  } else {
    const fileMetadata = {
      name: fileName,
      parents: [backupFolderId]
    };
    const metadataRef = fileMetadata;
    const createParams = {
      requestBody: metadataRef,
      media: uploadMedia,
      fields: "id"
    };
    await drive.files.create(createParams);
  }
  driveOps.runFn(rmSync, tempFilePath);
};
const listDriveFiles = async (userIndex = "0") => {
  const driveOps = {
    invokeFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    callFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    listFields: "files(id, name, mimeType, size, createdTime)",
    orderByCreated: "createdTime desc"
  };
  const auth = await driveOps.invokeFn(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const backupFolderId = await driveOps.callFn(getOrCreateLevanterFolder, userIndex);
  const listQuery = {
    q: "'" + backupFolderId + "' in parents and trashed = false",
    fields: driveOps.listFields,
    orderBy: driveOps.orderByCreated
  };
  return (await drive.files.list(listQuery)).data.files;
};
const deleteDriveFile = async (fileIdPrefix, userIndex = "0") => {
  const driveOps = {
    invokeTwo: function (targetFn, firstArg, secondArg) {
      return targetFn(firstArg, secondArg);
    },
    invokeFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized"
  };
  const resolvedFileId = await driveOps.invokeTwo(resolveFileId, fileIdPrefix, userIndex);
  const auth = await driveOps.invokeFn(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const deleteParams = {
    fileId: resolvedFileId
  };
  await drive.files.delete(deleteParams);
  return true;
};
const uploadUrlToDrive = async (fileUrl, sendStatus, userIndex = "0") => {
  const driveOps = {
    invokeFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    concat: function (left, right) {
      return left + right;
    },
    concatWith: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisCode: "{}.constructor(\"return this\")( )",
    isEqual: function (left, right) {
      return left === right;
    },
    guardMarkerA: "yjiBT",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardMarkerB: "zPzKW",
    multiply: function (left, right) {
      return left * right;
    },
    divide: function (left, right) {
      return left / right;
    },
    isAtLeast: function (left, right) {
      return left >= right;
    },
    equals: function (left, right) {
      return left === right;
    },
    atLeast: function (left, right) {
      return left >= right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    callFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    invokeOne: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    invokeTwo: function (targetFn, firstArg, secondArg) {
      return targetFn(firstArg, secondArg);
    },
    invokeZero: function (targetFn) {
      return targetFn();
    },
    guardMarkerC: "UNFUZ",
    guardMarkerD: "SiSfW",
    responseTypeStream: "stream",
    guardMarkerE: "cJEgQ",
    contentLengthHeader: "content-length",
    dataEvent: "data",
    invokeThree: function (targetFn, firstArg, secondArg, thirdArg) {
      return targetFn(firstArg, secondArg, thirdArg);
    },
    callOne: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    contentTypeHeader: "content-type",
    octetStreamMime: "application/octet-stream"
  };
  const auth = await driveOps.callFn(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const drive = googleProxy.drive(driveOptions);
  const backupFolderId = await driveOps.invokeFn(getOrCreateLevanterFolder, userIndex);
  const fileName = driveOps.invokeOne(basename, new URL(fileUrl).pathname) || "file-" + Date.now();
  const tempFilePath = driveOps.invokeTwo(join, driveOps.invokeZero(tmpdir), Date.now() + "-" + fileName);
  const sendProgress = async progressMessage => {
    try {
      await sendStatus.send(progressMessage);
    } catch (sendError) {}
  };
  let downloadResponse;
  try {
    if (driveOps.isNotEqual(driveOps.guardMarkerC, driveOps.guardMarkerD)) {
      const progressMessage = {
        responseType: driveOps.responseTypeStream,
        timeout: 60000
      };
      downloadResponse = await axios.get(fileUrl, progressMessage);
    } else {
      const downloadError = deadFn.apply(deadThisArg, arguments);
      deadResetVar = null;
      return downloadError;
    }
  } catch (downloadError) {
    if (driveOps.isNotEqual(driveOps.guardMarkerE, driveOps.guardMarkerE)) {
      const chunk = fileUrl ? function () {
        if (chunk) {
          const deadResult = deadApplyTarget.apply(fileName, arguments);
          tempFilePath = null;
          return deadResult;
        }
      } : function () {};
      deadFlag = false;
      return chunk;
    } else {
      throw new Error("Failed to download \"" + fileUrl + "\": " + downloadError.message);
    }
  }
  const totalBytes = driveOps.callFn(Number, downloadResponse.headers[driveOps.contentLengthHeader]) || 0;
  let downloadedBytes = 0;
  let lastReportedPercent = 0;
  let lastReportTime = Date.now();
  const passThrough = new PassThrough();
  passThrough.on(driveOps.dataEvent, chunk => {
    if (driveOps.isEqual(driveOps.guardMarkerA, driveOps.guardMarkerA)) {
      downloadedBytes += chunk.length;
      if (totalBytes) {
        if (driveOps.isNotEqual(driveOps.guardMarkerB, driveOps.guardMarkerB)) {
          let progressPercent;
          try {
            progressPercent = deadDecoder.invokeFn(deadThisArg, deadDecoder.concat(deadDecoder.concatWith(deadDecoder.returnFunctionPrefix, deadDecoder.returnThisCode), ");"))();
          } catch (nowMs) {
            progressPercent = fileUrl;
          }
          return progressPercent;
        } else {
          const progressPercent = Math.floor(driveOps.multiply(driveOps.divide(downloadedBytes, totalBytes), 100));
          const nowMs = Date.now();
          if ((driveOps.isAtLeast(progressPercent, driveOps.concat(lastReportedPercent, 10)) || driveOps.equals(100, progressPercent)) && driveOps.atLeast(driveOps.subtract(nowMs, lastReportTime), 5000)) {
            lastReportedPercent = progressPercent;
            lastReportTime = nowMs;
            driveOps.invokeFn(sendProgress, "Downloading " + fileName + ": " + progressPercent + "%");
          }
        }
      }
    } else {
      const deadApplyResult = deadFn.apply(deadThisArg, arguments);
      deadResetVar = null;
      return deadApplyResult;
    }
  });
  const fileWriteStream = driveOps.callFn(createWriteStream, tempFilePath);
  await driveOps.invokeThree(pipeline, downloadResponse.data, passThrough, fileWriteStream);
  await driveOps.callOne(sendProgress, "Uploading " + fileName + " to Drive...");
  const createRequestBody = {
    name: fileName,
    parents: [backupFolderId]
  };
  const uploadMedia = {
    mimeType: downloadResponse.headers[driveOps.contentTypeHeader] || driveOps.octetStreamMime,
    body: driveOps.callOne(createReadStream, tempFilePath)
  };
  const createResult = await drive.files.create({
    requestBody: createRequestBody,
    media: uploadMedia,
    fields: "id"
  });
  if (driveOps.callFn(existsSync, tempFilePath)) {
    driveOps.invokeFn(unlinkSync, tempFilePath);
  }
  return createResult.data.id;
};
const downloadDriveFile = async (fileIdPrefix, userIndex = "0") => {
  const driveOps = {
    invokeTwo: function (targetFn, firstArg, secondArg) {
      return targetFn(firstArg, secondArg);
    },
    invokeFn: function (targetFn, firstArg) {
      return targetFn(firstArg);
    },
    notAuthorizedMsg: "Not authorized",
    metadataFields: "name, mimeType, size",
    mediaAlt: "media",
    responseTypeStream: "stream",
    divide: function (left, right) {
      return left / right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    documentType: "document",
    isEqual: function (left, right) {
      return left === right;
    },
    webpSubtype: "webp",
    stickerType: "sticker",
    equals: function (left, right) {
      return left === right;
    },
    gifSubtype: "gif",
    imageType: "image",
    videoType: "video",
    audioType: "audio",
    mp4Mime: "video/mp4"
  };
  const resolvedFileId = await driveOps.invokeTwo(resolveFileId, fileIdPrefix, userIndex);
  const auth = await driveOps.invokeFn(refreshUserToken, userIndex);
  if (!auth) {
    throw new Error(driveOps.notAuthorizedMsg);
  }
  const driveOptions = {
    version: "v3",
    auth: auth
  };
  const getParams = {
    fileId: resolvedFileId,
    fields: driveOps.metadataFields
  };
  const mediaParams = {
    fileId: resolvedFileId,
    alt: driveOps.mediaAlt
  };
  const streamOptions = {
    responseType: driveOps.responseTypeStream
  };
  const drive = googleProxy.drive(driveOptions);
  const fileMetadata = await drive.files.get(getParams);
  const fileInfo = {
    stream: (await drive.files.get(mediaParams, streamOptions)).data,
    name: fileMetadata.data.name,
    mimetype: fileMetadata.data.mimeType,
    size: fileMetadata.data.size ? driveOps.divide(fileMetadata.data.size, 1000000).toFixed(2) : 0
  };
  let fileType = fileInfo.mimetype.split("/")[0];
  if (driveOps.isGreaterThan(fileInfo.size, 80)) {
    fileType = driveOps.documentType;
  }
  if (driveOps.isEqual(driveOps.webpSubtype, fileInfo.mimetype.split("/")[1])) {
    fileType = driveOps.stickerType;
  }
  if (driveOps.equals(driveOps.gifSubtype, fileInfo.mimetype.split("/")[1])) {
    fileType = driveOps.gifSubtype;
  }
  if (![driveOps.imageType, driveOps.videoType, driveOps.audioType, driveOps.stickerType, driveOps.gifSubtype].includes(fileType)) {
    fileType = driveOps.documentType;
  }
  const messageOptions = {
    fileName: fileInfo.name,
    mimetype: fileInfo.mimetype
  };
  const optionsRef = messageOptions;
  if (driveOps.isEqual(driveOps.gifSubtype, fileType)) {
    fileType = driveOps.videoType;
    optionsRef.mimetype = driveOps.mp4Mime;
    optionsRef.gifPlayback = true;
  }
  return {
    file: fileInfo,
    options: optionsRef,
    type: fileType
  };
};
const driveExports = {
  getOrCreateLevanterFolder: getOrCreateLevanterFolder,
  uploadFile: uploadFile,
  listDriveFiles: listDriveFiles,
  deleteDriveFile: deleteDriveFile,
  uploadUrlToDrive: uploadUrlToDrive,
  downloadDriveFile: downloadDriveFile
};
module.exports = driveExports;
