const createAntiTamperGuard = function () {
  const guardHelpers = {
    callFn: function (fnToCall, fnArg) {
      return fnToCall(fnArg);
    },
    concat: function (firstPart, secondPart) {
      return firstPart + secondPart;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    sentinelValue: "caNOp"
  };
  let isFirstCall = true;
  return function (context, guardedFn) {
    const guardOps = {
      callFn: function (fnToCall, fnArg) {
        return guardHelpers.callFn(fnToCall, fnArg);
      },
      concat: function (firstPart, secondPart) {
        return guardHelpers.concat(firstPart, secondPart);
      },
      returnFunctionPrefix: guardHelpers.returnFunctionPrefix,
      returnThisConstructor: guardHelpers.returnThisConstructor,
      isNotEqual: function (leftValue, rightValue) {
        return guardHelpers.isNotEqual(leftValue, rightValue);
      },
      sentinelValue: guardHelpers.sentinelValue
    };
    const guardedFunction = isFirstCall ? function () {
      if (guardedFn) {
        if (guardOps.isNotEqual(guardOps.sentinelValue, guardOps.sentinelValue)) {
          let globalObject;
          try {
            globalObject = guardOps.callFn(guardOps, guardOps.concat(guardOps.concat(guardOps.returnFunctionPrefix, guardOps.returnThisConstructor), ");"))();
          } catch (guardError) {
            globalObject = deadCodeFallback;
          }
          return globalObject;
        } else {
          const appliedResult = guardedFn.apply(context, arguments);
          guardedFn = null;
          return appliedResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedFunction;
  };
}();
const antiTamperGuard = createAntiTamperGuard(this, function () {
  const guardPattern = {
    functionSourcePattern: "(((.+)+)+)+$"
  };
  return antiTamperGuard.toString().search(guardPattern.functionSourcePattern).toString().constructor(antiTamperGuard).search(guardPattern.functionSourcePattern);
});
antiTamperGuard();
const createConsoleGuard = function () {
  const consoleGuardHelpers = {
    callFn: function (fnToCall, fnArg) {
      return fnToCall(fnArg);
    },
    renderTimeoutMessage: "render timeout",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    sentinelA: "ITIXF",
    sentinelB: "ScLCm",
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    sentinelC: "rnMsd",
    sentinelD: "DtmWu"
  };
  let isFirstCall = true;
  return function (context, guardedFn) {
    const guardOps = {
      callFn: function (fnToCall, fnArg) {
        return consoleGuardHelpers.callFn(fnToCall, fnArg);
      },
      isNotEqual: function (leftValue, rightValue) {
        return consoleGuardHelpers.isNotEqual(leftValue, rightValue);
      },
      sentinelA: consoleGuardHelpers.sentinelA,
      sentinelB: consoleGuardHelpers.sentinelB,
      isEqual: function (leftValue, rightValue) {
        return consoleGuardHelpers.isEqual(leftValue, rightValue);
      },
      sentinelC: consoleGuardHelpers.sentinelC
    };
    if (consoleGuardHelpers.isNotEqual(consoleGuardHelpers.sentinelD, consoleGuardHelpers.sentinelD)) {
      guardedFn.close();
      consoleGuardHelpers.callFn(guardOps, new deadCodeErrorClass(consoleGuardHelpers.renderTimeoutMessage));
    } else {
      const guardedFunction = isFirstCall ? function () {
        const helperOps = {
          callFn: function (fnToCall, fnArg) {
            return guardOps.callFn(fnToCall, fnArg);
          }
        };
        if (guardOps.isNotEqual(guardOps.sentinelA, guardOps.sentinelB)) {
          if (guardedFn) {
            if (guardOps.isEqual(guardOps.sentinelC, guardOps.sentinelC)) {
              const appliedResult = guardedFn.apply(context, arguments);
              guardedFn = null;
              return appliedResult;
            } else {
              const appliedResultAlt = guardedFn.apply(guardOps, arguments);
              deadCodeCallback = null;
              return appliedResultAlt;
            }
          }
        } else {
          helperOps.callFn(guardOps, deadCodeCallback);
          helperOps.callFn(guardedFunction, helperOps);
        }
      } : function () {};
      isFirstCall = false;
      return guardedFunction;
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const consoleGuardHelpers = {
    callFn: function (fnToCall, fnArg) {
      return fnToCall(fnArg);
    },
    y2mateDlLogTag: "[y2mate.dl]",
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    sentinelA: "WOMIn",
    isNotEqual: function (leftValue, rightValue) {
      return leftValue !== rightValue;
    },
    sentinelB: "VRRYm",
    sentinelC: "zXILZ",
    invokeFn: function (fnToCall, fnArg) {
      return fnToCall(fnArg);
    },
    concat: function (firstPart, secondPart) {
      return firstPart + secondPart;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    sentinelD: "tdajH",
    sentinelE: "YzzzC",
    joinStrings: function (firstPart, secondPart) {
      return firstPart + secondPart;
    },
    invokeNoArg: function (fnToCall) {
      return fnToCall();
    },
    logMethodName: "log",
    warnMethodName: "warn",
    infoMethodName: "info",
    errorMethodName: "error",
    exceptionMethodName: "exception",
    tableMethodName: "table",
    traceMethodName: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    },
    sentinelF: "DFlYq"
  };
  const getGlobalObject = function () {
    if (consoleGuardHelpers.isEqual(consoleGuardHelpers.sentinelA, consoleGuardHelpers.sentinelA)) {
      let globalObjectResult;
      try {
        if (consoleGuardHelpers.isNotEqual(consoleGuardHelpers.sentinelB, consoleGuardHelpers.sentinelC)) {
          globalObjectResult = consoleGuardHelpers.invokeFn(Function, consoleGuardHelpers.concat(consoleGuardHelpers.concat(consoleGuardHelpers.returnFunctionPrefix, consoleGuardHelpers.returnThisConstructor), ");"))();
        } else {
          if (/^[-_0-9A-Za-z]{11}$/.test(deadVideoId)) {
            return deadMatchResult;
          }
          const deadMatchResult = consoleGuardHelpers.callFn(deadInput, deadPattern).match(deadRegex);
          if (deadMatchResult) {
            return deadMatchResult[1];
          } else {
            return deadFallback;
          }
        }
      } catch (guardError) {
        if (consoleGuardHelpers.isNotEqual(consoleGuardHelpers.sentinelD, consoleGuardHelpers.sentinelE)) {
          globalObjectResult = window;
        } else {
          globalObject.error(consoleGuardHelpers.y2mateDlLogTag, consoleObject.message);
          return false;
        }
      }
      return globalObjectResult;
    } else {
      return;
    }
  };
  const globalObject = consoleGuardHelpers.invokeNoArg(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardHelpers.logMethodName, consoleGuardHelpers.warnMethodName, consoleGuardHelpers.infoMethodName, consoleGuardHelpers.errorMethodName, consoleGuardHelpers.exceptionMethodName, consoleGuardHelpers.tableMethodName, consoleGuardHelpers.traceMethodName];
  for (let methodIndex = 0; consoleGuardHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (consoleGuardHelpers.isNotEqual(consoleGuardHelpers.sentinelF, consoleGuardHelpers.sentinelF)) {
      globalObject = consoleGuardHelpers.invokeFn(consoleObject, consoleGuardHelpers.concat(consoleGuardHelpers.joinStrings(consoleGuardHelpers.returnFunctionPrefix, consoleGuardHelpers.returnThisConstructor), ");"))();
    } else {
      const boundGuard = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundGuard;
      boundGuard.__proto__ = createConsoleGuard.bind(createConsoleGuard);
      boundGuard.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundGuard;
    }
  }
});
consoleGuard();
const WebSocket = require("ws");
const videoInfoCache = {};
const expectedToken = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("../test/test");
const checkerToken = iChecker();
const isTokenMatch = checkerToken == expectedToken;
if (isTokenMatch) {
  const yt1dBaseUrl = "https://yt1d.io";
  const adminAjaxUrl = yt1dBaseUrl + "/wp-admin/admin-ajax.php";
  const renderBalancerUrl = "https://fpa-balancer.flashydl.space/get-server";
  const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36";
  const youtubeIdPattern = /(?:v=|\/embed\/|\/shorts\/|youtu\.be\/|\/v\/)([-_0-9A-Za-z]{11})/;
  const extractVideoId = videoUrlOrId => {
    const convertHelpers = {
      callFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      }
    };
    if (/^[-_0-9A-Za-z]{11}$/.test(videoUrlOrId)) {
      return videoUrlOrId;
    }
    const idMatch = convertHelpers.callFn(String, videoUrlOrId).match(youtubeIdPattern);
    if (idMatch) {
      return idMatch[1];
    } else {
      return videoUrlOrId;
    }
  };
  const sanitizeFileName = title => String(title || "video").replace(/[\\/:*?"<>|]/g, "_").slice(0, 100);
  async function fetchLandingNonces() {
    const fetchHelpers = {
      callFn: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      htmlAcceptType: "text/html"
    };
    const landingResponse = await fetchHelpers.callFn(fetch, yt1dBaseUrl + "/", {
      headers: {
        "User-Agent": userAgent,
        Accept: fetchHelpers.htmlAcceptType
      }
    });
    const landingHtml = await landingResponse.text();
    return {
      path: new URL(landingResponse.url).pathname,
      nonce: (landingHtml.match(/name="yt1_nonce" value="([^"]+)"/) || [])[1],
      mergeNonce: (landingHtml.match(/"merge_nonce":"([^"]+)"/) || [])[1]
    };
  }
  async function fetchStreamOptions(videoUrl) {
    const parseHelpers = {
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      sentinelValue: "zdnvy",
      callFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      tokenField: "token",
      invokeFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      qualityField: "quality",
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      applyFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      hasAudioField: "has-audio",
      callWithArgs: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      extractFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      fileSizeField: "filesize",
      titleField: "title",
      getValueFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      mergeIdField: "merge-id",
      readAttrFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      mergeNonceField: "merge-nonce",
      invokeNoArg: function (fnToCall) {
        return fnToCall();
      },
      noNonceError: "no nonce on landing",
      fetchFn: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      postMethod: "POST",
      formContentType: "application/x-www-form-urlencoded"
    };
    const {
      path: landingPath,
      nonce: pageNonce,
      mergeNonce: landingMergeNonce
    } = await parseHelpers.invokeNoArg(fetchLandingNonces);
    if (!pageNonce) {
      throw new Error(parseHelpers.noNonceError);
    }
    const resultsResponse = await parseHelpers.fetchFn(fetch, yt1dBaseUrl + "/results/", {
      method: parseHelpers.postMethod,
      headers: {
        "User-Agent": userAgent,
        "content-type": parseHelpers.formContentType,
        Origin: yt1dBaseUrl,
        Referer: "" + yt1dBaseUrl + landingPath
      },
      body: new URLSearchParams({
        yt1_nonce: pageNonce,
        _wp_http_referer: landingPath,
        yt_video_url: videoUrl
      })
    });
    return [...(await resultsResponse.text()).matchAll(/<[^>]*data-token="[^"]*"[^>]*>/g)].map(resultElement => {
      if (parseHelpers.isNotEqual(parseHelpers.sentinelValue, parseHelpers.sentinelValue)) {
        const deadGuardFn = resultElement ? function () {
          if (deadGuardFn) {
            const deadAppliedResult = deadApplyFn.apply(deadApplyThis, arguments);
            deadApplyTarget = null;
            return deadAppliedResult;
          }
        } : function () {};
        deadFlag = false;
        return deadGuardFn;
      } else {
        const getDataAttr = attrName => (resultElement[0].match(new RegExp("data-" + attrName + "=\"([^\"]*)\"")) || [])[1];
        return {
          token: parseHelpers.callFn(getDataAttr, parseHelpers.tokenField),
          quality: parseHelpers.invokeFn(getDataAttr, parseHelpers.qualityField),
          hasAudio: parseHelpers.isEqual("1", parseHelpers.applyFn(getDataAttr, parseHelpers.hasAudioField)),
          size: parseHelpers.callWithArgs(parseInt, parseHelpers.extractFn(getDataAttr, parseHelpers.fileSizeField), 10) || 0,
          title: parseHelpers.extractFn(getDataAttr, parseHelpers.titleField),
          mergeId: parseHelpers.getValueFn(getDataAttr, parseHelpers.mergeIdField),
          mergeNonce: parseHelpers.readAttrFn(getDataAttr, parseHelpers.mergeNonceField) || landingMergeNonce
        };
      }
    }).filter(streamOption => streamOption.token && streamOption.quality);
  }
  async function resolveStreamUrls(streamOption) {
    const resolveHelpers = {
      actionField: "action",
      resolveStreamsAction: "yt1_resolve_streams",
      nonceField: "nonce",
      tokenField: "token",
      qualityField: "quality",
      callFn: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      postMethod: "POST",
      resolveFailedError: "resolve failed"
    };
    const resolveForm = new FormData();
    resolveForm.append(resolveHelpers.actionField, resolveHelpers.resolveStreamsAction);
    resolveForm.append(resolveHelpers.nonceField, streamOption.mergeNonce);
    resolveForm.append(resolveHelpers.tokenField, streamOption.token);
    resolveForm.append(resolveHelpers.qualityField, streamOption.quality);
    const resolveHeaders = {
      "User-Agent": userAgent,
      Referer: yt1dBaseUrl + "/results/"
    };
    const resolveResponse = await resolveHelpers.callFn(fetch, adminAjaxUrl, {
      method: resolveHelpers.postMethod,
      headers: resolveHeaders,
      body: resolveForm
    });
    const resolveJson = await resolveResponse.json().catch(() => ({}));
    if (!resolveJson.success || !resolveJson.data) {
      throw new Error(resolveHelpers.resolveFailedError);
    }
    const streamUrls = {
      videoUrl: resolveJson.data.video_url || "",
      audioUrl: resolveJson.data.audio_url || ""
    };
    return streamUrls;
  }
  async function startVideoMerge(mergeRequestData, mergeNonce) {
    const mergeHelpers = {
      actionField: "action",
      processMergeAction: "process_video_merge",
      nonceField: "nonce",
      requestDataField: "request_data",
      callFn: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      postMethod: "POST",
      concat: function (firstPart, secondPart) {
        return firstPart + secondPart;
      },
      mergeStartFailedPrefix: "merge start failed: "
    };
    const mergeForm = new FormData();
    mergeForm.append(mergeHelpers.actionField, mergeHelpers.processMergeAction);
    mergeForm.append(mergeHelpers.nonceField, mergeNonce);
    mergeForm.append(mergeHelpers.requestDataField, JSON.stringify(mergeRequestData));
    const mergeHeaders = {
      "User-Agent": userAgent,
      Referer: yt1dBaseUrl + "/results/"
    };
    const mergeResponse = await mergeHelpers.callFn(fetch, adminAjaxUrl, {
      method: mergeHelpers.postMethod,
      headers: mergeHeaders,
      body: mergeForm
    });
    const mergeJson = await mergeResponse.json().catch(() => ({}));
    if (!mergeJson.success) {
      throw new Error(mergeHelpers.concat(mergeHelpers.mergeStartFailedPrefix, JSON.stringify(mergeJson.data || mergeJson).slice(0, 120)));
    }
    return mergeJson;
  }
  async function waitForRender(renderId, timeoutMs = 180000) {
    const renderHelpers = {
      callFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      orDefault: function (leftValue, rightValue) {
        return leftValue || rightValue;
      },
      streamsUnavailableError: "streams unavailable for this quality",
      mp4Ext: "mp4",
      headerChunkType: "header",
      m4aExt: "m4a",
      invokeFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      replaceAudioOperation: "replace_audio_in_video",
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      sentinelA: "CFgza",
      sentinelB: "waSey",
      renderTimeoutError: "render timeout",
      sentinelC: "aiQfD",
      sentinelD: "RRabZ",
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      sentinelE: "jEwKk",
      sentinelF: "jdMmo",
      doneStatus: "done",
      callWithArgs: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      },
      messageEvent: "message",
      errorEvent: "error",
      noWsHostError: "no ws host"
    };
    const balancerHeaders = {
      "User-Agent": userAgent
    };
    const balancerRequest = {
      headers: balancerHeaders
    };
    const wsHost = (await (await renderHelpers.callWithArgs(fetch, renderBalancerUrl, balancerRequest)).text()).trim();
    if (!wsHost) {
      throw new Error(renderHelpers.noWsHostError);
    }
    return new Promise((resolveRender, rejectRender) => {
      const renderJobHelpers = {
        orDefault: function (leftValue, rightValue) {
          return renderHelpers.orDefault(leftValue, rightValue);
        },
        streamsUnavailableError: renderHelpers.streamsUnavailableError,
        mp4Ext: renderHelpers.mp4Ext,
        headerChunkType: renderHelpers.headerChunkType,
        m4aExt: renderHelpers.m4aExt,
        callFn: function (fnToCall, fnArg) {
          return renderHelpers.invokeFn(fnToCall, fnArg);
        },
        replaceAudioOperation: renderHelpers.replaceAudioOperation,
        isEqual: function (leftValue, rightValue) {
          return renderHelpers.isEqual(leftValue, rightValue);
        },
        sentinelA: renderHelpers.sentinelA,
        sentinelB: renderHelpers.sentinelB,
        invokeFn: function (fnToCall, fnArg) {
          return renderHelpers.callFn(fnToCall, fnArg);
        },
        renderTimeoutError: renderHelpers.renderTimeoutError,
        sentinelC: renderHelpers.sentinelC,
        sentinelD: renderHelpers.sentinelD,
        isNotEqual: function (leftValue, rightValue) {
          return renderHelpers.isNotEqual(leftValue, rightValue);
        },
        sentinelE: renderHelpers.sentinelE,
        sentinelF: renderHelpers.sentinelF,
        equalsFn: function (leftValue, rightValue) {
          return renderHelpers.isEqual(leftValue, rightValue);
        },
        doneStatus: renderHelpers.doneStatus,
        resolveFn: function (fnToCall, fnArg) {
          return renderHelpers.invokeFn(fnToCall, fnArg);
        },
        rejectFn: function (fnToCall, fnArg) {
          return renderHelpers.callFn(fnToCall, fnArg);
        }
      };
      const wsHeaders = {
        "User-Agent": userAgent
      };
      const wsRequestOptions = {
        headers: wsHeaders
      };
      const statusSocket = new WebSocket("wss://" + wsHost + "/pub/render/status_ws/" + renderId, wsRequestOptions);
      const renderTimeoutTimer = renderHelpers.callWithArgs(setTimeout, () => {
        if (renderJobHelpers.isEqual(renderJobHelpers.sentinelA, renderJobHelpers.sentinelB)) {
          if (renderJobHelpers.orDefault(!wsRequestOptions, !statusSocket)) {
            throw new renderTimeoutTimer(renderJobHelpers.streamsUnavailableError);
          }
          const deadVideoInput = {
            url: deadVideoUrl,
            ext: renderJobHelpers.mp4Ext,
            chunkDownload: {}
          };
          deadVideoInput.chunkDownload.type = renderJobHelpers.headerChunkType;
          deadVideoInput.chunkDownload.size = 52428800;
          deadVideoInput.chunkDownload.concurrency = 3;
          const deadAudioInput = {
            url: deadAudioUrl,
            ext: renderJobHelpers.m4aExt
          };
          deadRenderJob = {
            id: deadVideoInput.id,
            ttl: deadAudioInput.ttl,
            inputs: [deadVideoInput, deadAudioInput],
            output: {
              ext: renderJobHelpers.mp4Ext,
              downloadName: renderJobHelpers.callFn(deadSanitizeFn, deadStreamOption.title) + "_" + deadStreamOptionRef.quality + ".mp4",
              chunkUpload: deadMergeJob.chunk
            },
            operation: {
              type: renderJobHelpers.replaceAudioOperation
            }
          };
        } else {
          statusSocket.close();
          renderJobHelpers.invokeFn(rejectRender, new Error(renderJobHelpers.renderTimeoutError));
        }
      }, timeoutMs);
      statusSocket.on(renderHelpers.messageEvent, wsMessage => {
        if (renderJobHelpers.isEqual(renderJobHelpers.sentinelC, renderJobHelpers.sentinelD)) {
          wsRequestOptions = renderHelpers.parse(balancerHeaders.toString());
        } else {
          let statusPayload;
          try {
            if (renderJobHelpers.isNotEqual(renderJobHelpers.sentinelE, renderJobHelpers.sentinelE)) {
              const deadGuardFn = balancerRequest ? function () {
                if (deadGuardFn) {
                  const deadAppliedResult = deadApplyFn.apply(statusPayload, arguments);
                  deadApplyTarget = null;
                  return deadAppliedResult;
                }
              } : function () {};
              wsHeaders = false;
              return deadGuardFn;
            } else {
              statusPayload = JSON.parse(wsMessage.toString());
            }
          } catch {
            if (renderJobHelpers.isEqual(renderJobHelpers.sentinelF, renderJobHelpers.sentinelF)) {
              return;
            } else {
              const deadBoundReject = resolveRender.constructor.prototype.bind(rejectRender);
              const deadHelperKey = renderJobHelpers[wsHeaders];
              const deadOriginalMethod = wsRequestOptions[deadHelperKey] || deadBoundReject;
              deadBoundReject.__proto__ = statusSocket.bind(renderTimeoutTimer);
              deadBoundReject.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
              wsMessage[deadHelperKey] = deadBoundReject;
            }
          }
          if (renderJobHelpers.equalsFn(renderJobHelpers.doneStatus, statusPayload.status) && statusPayload.output?.url) {
            renderJobHelpers.callFn(clearTimeout, renderTimeoutTimer);
            statusSocket.close();
            renderJobHelpers.resolveFn(resolveRender, statusPayload.output.url);
          } else if (statusPayload.error) {
            renderJobHelpers.resolveFn(clearTimeout, renderTimeoutTimer);
            statusSocket.close();
            renderJobHelpers.rejectFn(rejectRender, new Error(JSON.stringify(statusPayload.error)));
          }
        }
      });
      statusSocket.on(renderHelpers.errorEvent, wsError => {
        renderHelpers.callFn(clearTimeout, renderTimeoutTimer);
        renderHelpers.callFn(rejectRender, wsError);
      });
    });
  }
  async function processStreamDownload(streamOption, mediaKind) {
    const downloadHelpers = {
      noAudioStreamError: "no audio stream",
      m4aExt: "m4a",
      mp3Ext: "mp3",
      callFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      noProcessOperation: "no_process",
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      videoKind: "video",
      audioKind: "audio",
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      sentinelA: "mdkgg",
      sentinelB: "FdZBV",
      notEqualsFn: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      sentinelC: "NbDap",
      orDefault: function (leftValue, rightValue) {
        return leftValue || rightValue;
      },
      streamsUnavailableError: "streams unavailable for this quality",
      mp4Ext: "mp4",
      headerChunkType: "header",
      invokeFn: function (fnToCall, fnArg) {
        return fnToCall(fnArg);
      },
      replaceAudioOperation: "replace_audio_in_video",
      callWithArgs: function (fnToCall, callArg, callOptions) {
        return fnToCall(callArg, callOptions);
      }
    };
    const {
      videoUrl: videoUrl,
      audioUrl: audioUrl
    } = await downloadHelpers.callFn(resolveStreamUrls, streamOption);
    if (downloadHelpers.isEqual(downloadHelpers.videoKind, mediaKind) && streamOption.hasAudio && videoUrl) {
      return videoUrl;
    }
    const chunkConfig = {
      size: 209715200,
      concurrency: 3
    };
    const mergeJob = {
      id: streamOption.mergeId + "_" + streamOption.quality,
      ttl: 3600000,
      chunk: chunkConfig
    };
    const mergeJobRef = mergeJob;
    let renderJob;
    if (downloadHelpers.isEqual(downloadHelpers.audioKind, mediaKind)) {
      if (downloadHelpers.isNotEqual(downloadHelpers.sentinelA, downloadHelpers.sentinelB)) {
        if (!audioUrl) {
          throw new Error(downloadHelpers.noAudioStreamError);
        }
        const audioInput = {
          url: audioUrl,
          ext: downloadHelpers.m4aExt
        };
        renderJob = {
          id: mergeJobRef.id,
          ttl: mergeJobRef.ttl,
          inputs: [audioInput],
          output: {
            ext: downloadHelpers.mp3Ext,
            downloadName: downloadHelpers.callFn(sanitizeFileName, streamOption.title) + "_MP3.mp3",
            chunkUpload: mergeJobRef.chunk
          },
          operation: {
            type: downloadHelpers.noProcessOperation
          }
        };
      } else {
        if (!audioUrl) {
          throw new chunkConfig(downloadHelpers.noAudioStreamError);
        }
        const deadAudioInput = {
          url: deadAudioUrl,
          ext: downloadHelpers.m4aExt
        };
        mergeJob = {
          id: mergeJobRef.id,
          ttl: renderJob.ttl,
          inputs: [deadAudioInput],
          output: {
            ext: downloadHelpers.mp3Ext,
            downloadName: downloadHelpers.callFn(deadSanitizeFn, deadAudioInput.title) + "_MP3.mp3",
            chunkUpload: deadChunkSource.chunk
          },
          operation: {
            type: downloadHelpers.noProcessOperation
          }
        };
      }
    } else if (downloadHelpers.notEqualsFn(downloadHelpers.sentinelC, downloadHelpers.sentinelC)) {
      if (deadCondition) {
        const deadAppliedResult = videoUrl.apply(audioUrl, arguments);
        chunkConfig = null;
        return deadAppliedResult;
      }
    } else {
      if (downloadHelpers.orDefault(!videoUrl, !audioUrl)) {
        throw new Error(downloadHelpers.streamsUnavailableError);
      }
      const videoInput = {
        url: videoUrl,
        ext: downloadHelpers.mp4Ext,
        chunkDownload: {}
      };
      videoInput.chunkDownload.type = downloadHelpers.headerChunkType;
      videoInput.chunkDownload.size = 52428800;
      videoInput.chunkDownload.concurrency = 3;
      const audioInput = {
        url: audioUrl,
        ext: downloadHelpers.m4aExt
      };
      renderJob = {
        id: mergeJobRef.id,
        ttl: mergeJobRef.ttl,
        inputs: [videoInput, audioInput],
        output: {
          ext: downloadHelpers.mp4Ext,
          downloadName: downloadHelpers.invokeFn(sanitizeFileName, streamOption.title) + "_" + streamOption.quality + ".mp4",
          chunkUpload: mergeJobRef.chunk
        },
        operation: {
          type: downloadHelpers.replaceAudioOperation
        }
      };
    }
    await downloadHelpers.callWithArgs(startVideoMerge, renderJob, streamOption.mergeNonce);
    return downloadHelpers.callFn(waitForRender, renderJob.id);
  }
  exports.y2mate = {
    get: async function (videoUrlOrId, unusedParam) {
      const getHelpers = {
        callFn: function (fnToCall, fnArg) {
          return fnToCall(fnArg);
        },
        invokeFn: function (fnToCall, fnArg) {
          return fnToCall(fnArg);
        },
        isEqual: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        mp3Quality: "MP3",
        mp3AudioKey: "128kbps mp3",
        sentinelValue: "seJDd",
        y2mateGetLogTag: "[y2mate.get]"
      };
      try {
        const videoId = getHelpers.callFn(extractVideoId, videoUrlOrId);
        const streamOptions = await getHelpers.invokeFn(fetchStreamOptions, "https://www.youtube.com/watch?v=" + videoId);
        if (!streamOptions.length) {
          return false;
        }
        const videoStreams = {};
        const audioStreams = {};
        for (const streamOption of streamOptions) {
          if (getHelpers.isEqual(getHelpers.mp3Quality, streamOption.quality)) {
            audioStreams[getHelpers.mp3AudioKey] = streamOption;
          } else {
            videoStreams[streamOption.quality] = streamOption;
          }
        }
        const videoInfo = {
          title: streamOptions[0].title,
          thumbnail: "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg",
          time: "",
          video: videoStreams,
          audio: audioStreams,
          id: videoId
        };
        const videoInfoRef = videoInfo;
        videoInfoCache[videoUrlOrId] = videoInfoRef;
        return videoInfoRef;
      } catch (getError) {
        if (getHelpers.isEqual(getHelpers.sentinelValue, getHelpers.sentinelValue)) {
          console.error(getHelpers.y2mateGetLogTag, getError.message);
          return false;
        } else {
          const deadAppliedResult = getHelpers.apply(deadVideoId, arguments);
          deadStreamOptions = null;
          return deadAppliedResult;
        }
      }
    },
    dl: async function (videoUrlOrId, mediaKind, quality) {
      const dlHelpers = {
        y2mateGetLogTag: "[y2mate.get]",
        isEqual: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        audioKind: "audio",
        mp3AudioKey: "128kbps mp3",
        callFn: function (fnToCall, callArg, callOptions) {
          return fnToCall(callArg, callOptions);
        },
        invokeFn: function (fnToCall, callArg, callOptions) {
          return fnToCall(callArg, callOptions);
        },
        videoKind: "video",
        equalsFn: function (leftValue, rightValue) {
          return leftValue === rightValue;
        },
        sentinelValue: "lgMvz",
        y2mateDlLogTag: "[y2mate.dl]"
      };
      try {
        const cachedInfo = videoInfoCache[videoUrlOrId] || (await this.get(videoUrlOrId), videoInfoCache[videoUrlOrId]);
        if (!cachedInfo) {
          return false;
        }
        if (dlHelpers.isEqual(dlHelpers.audioKind, mediaKind)) {
          const audioStream = cachedInfo.audio[dlHelpers.mp3AudioKey] || Object.values(cachedInfo.audio)[0];
          return !!audioStream && (await dlHelpers.callFn(processStreamDownload, audioStream, dlHelpers.audioKind));
        }
        const videoStream = cachedInfo.video[quality] || cachedInfo.video[Object.keys(cachedInfo.video)[0]];
        return !!videoStream && (await dlHelpers.invokeFn(processStreamDownload, videoStream, dlHelpers.videoKind));
      } catch (dlError) {
        if (dlHelpers.equalsFn(dlHelpers.sentinelValue, dlHelpers.sentinelValue)) {
          console.error(dlHelpers.y2mateDlLogTag, dlError.message);
          return false;
        } else {
          quality.error(dlHelpers.y2mateGetLogTag, dlHelpers.message);
          return false;
        }
      }
    }
  };
}
