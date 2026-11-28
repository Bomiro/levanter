const antiTamperFactory = function () {
  const decoderHelpers = {
    isNotEqual: function (leftOperand, rightOperand) {
      return leftOperand !== rightOperand;
    },
    guardTokenA: "fTSqK",
    guardTokenB: "CxxQq",
    invokeCallback: function (callback) {
      return callback();
    },
    fallbackValue: function (primaryValue, fallbackValue) {
      return primaryValue || fallbackValue;
    }
  };
  let hasNotRunYet = true;
  return function (boundContext, guardCallback) {
    const guardHelpers = {
      invokeViaHelper: function (helperFn) {
        return decoderHelpers.invokeCallback(helperFn);
      },
      fallbackViaHelper: function (primaryValue, fallbackValue) {
        return decoderHelpers.fallbackValue(primaryValue, fallbackValue);
      }
    };
    const guardedRunner = hasNotRunYet ? function () {
      if (guardCallback) {
        if (decoderHelpers.isNotEqual(decoderHelpers.guardTokenA, decoderHelpers.guardTokenB)) {
          const callbackResult = guardCallback.apply(boundContext, arguments);
          guardCallback = null;
          return callbackResult;
        } else {
          this.axios = guardCallback.create();
          this.baseHeaders = guardHelpers.invokeViaHelper(guardHelpers);
          this.conversation = null;
          this.cookies = guardHelpers.fallbackViaHelper(guardedRunner, "");
        }
      }
    } : function () {};
    hasNotRunYet = false;
    return guardedRunner;
  };
}();
const consoleGuardRunner = antiTamperFactory(this, function () {
  const consoleGuardHelpers = {
    applyFunction: function (targetFunc, funcArg) {
      return targetFunc(funcArg);
    },
    joinStrings: function (leftPart, rightPart) {
      return leftPart + rightPart;
    },
    appendStrings: function (leftPart, rightPart) {
      return leftPart + rightPart;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    invokeFunction: function (targetFunc) {
      return targetFunc();
    },
    consoleLogMethod: "log",
    consoleWarnMethod: "warn",
    consoleInfoMethod: "info",
    consoleErrorMethod: "error",
    consoleExceptionMethod: "exception",
    consoleTableMethod: "table",
    consoleTraceMethod: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    }
  };
  let globalScope;
  try {
    const globalGetterFn = consoleGuardHelpers.applyFunction(Function, consoleGuardHelpers.joinStrings(consoleGuardHelpers.appendStrings(consoleGuardHelpers.returnFunctionPrefix, consoleGuardHelpers.returnThisConstructor), ");"));
    globalScope = consoleGuardHelpers.invokeFunction(globalGetterFn);
  } catch (consoleGuardError) {
    globalScope = window;
  }
  const consoleObject = globalScope.console = globalScope.console || {};
  const consoleMethodNames = [consoleGuardHelpers.consoleLogMethod, consoleGuardHelpers.consoleWarnMethod, consoleGuardHelpers.consoleInfoMethod, consoleGuardHelpers.consoleErrorMethod, consoleGuardHelpers.consoleExceptionMethod, consoleGuardHelpers.consoleTableMethod, consoleGuardHelpers.consoleTraceMethod];
  for (let methodIndex = 0; consoleGuardHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundGuardFn = antiTamperFactory.constructor.prototype.bind(antiTamperFactory);
    const methodName = consoleMethodNames[methodIndex];
    const originalConsoleMethod = consoleObject[methodName] || boundGuardFn;
    boundGuardFn.__proto__ = antiTamperFactory.bind(antiTamperFactory);
    boundGuardFn.toString = originalConsoleMethod.toString.bind(originalConsoleMethod);
    consoleObject[methodName] = boundGuardFn;
  }
});
consoleGuardRunner();
const axiosLib = require("axios");
const webSocketLib = require("ws");
const cryptoLib = require("crypto");
const {
  genHeader: headerFactory
} = require("./constants/spam.js");
class CopilotClient {
  constructor(initialCookies) {
    const headerHelpers = {
      invokeHeaderFactory: function (headerFactoryFn) {
        return headerFactoryFn();
      },
      cookieFallback: function (primaryValue, fallbackValue) {
        return primaryValue || fallbackValue;
      }
    };
    this.axios = axiosLib.create();
    this.baseHeaders = headerHelpers.invokeHeaderFactory(headerFactory);
    this.conversation = null;
    this.cookies = headerHelpers.cookieFallback(initialCookies, "");
  }
  _logError(requestError, methodLabel) {
    const errorMessages = {
      noResponseMessage: "  Request    : No response received from server."
    };
    if (requestError.response) {
      console.error("  Status Code: " + requestError.response.status);
      console.error("  Data       : " + JSON.stringify(requestError.response.data, null, 2));
    } else if (requestError.request) {
      console.error(errorMessages.noResponseMessage);
    } else {
      console.error("  Pesan      : " + requestError.message);
    }
  }
  _getImageType(imageBuffer) {
    const magicTable = {
      hexEncoding: "hex",
      jpegMagicHex: "FFD8FF",
      jpegMime: "image/jpeg",
      pngMagicHex: "89504E47",
      pngMime: "image/png",
      gifMagicHex: "47494638",
      gifMime: "image/gif",
      riffMagicHex: "52494646",
      isStrictEqual: function (actualValue, expectedValue) {
        return actualValue === expectedValue;
      },
      webpSignature: "WEBP",
      asciiEncoding: "ascii",
      webpMime: "image/webp",
      bmpMagicHex: "424D",
      bmpMime: "image/bmp"
    };
    const magicTableAlias = magicTable;
    const magicHex = imageBuffer.toString(magicTableAlias.hexEncoding, 0, 4).toUpperCase();
    if (magicHex.startsWith(magicTableAlias.jpegMagicHex)) {
      return magicTableAlias.jpegMime;
    }
    if (magicHex.startsWith(magicTableAlias.pngMagicHex)) {
      return magicTableAlias.pngMime;
    }
    if (magicHex.startsWith(magicTableAlias.gifMagicHex)) {
      return magicTableAlias.gifMime;
    }
    if (magicHex.startsWith(magicTableAlias.riffMagicHex)) {
      if (magicTableAlias.isStrictEqual(magicTableAlias.webpSignature, imageBuffer.toString(magicTableAlias.asciiEncoding, 8, 12))) {
        return magicTableAlias.webpMime;
      }
    }
    if (magicHex.startsWith(magicTableAlias.bmpMagicHex)) {
      return magicTableAlias.bmpMime;
    } else {
      return magicTableAlias.jpegMime;
    }
  }
  async genConversation() {
    const messageTable = {
      invalidImageFormatMessage: "Invalid imageUrl format (must be URL or Buffer).",
      isStrictEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      neverEqualTokenA: "bkabg",
      neverEqualTokenB: "LClBS",
      conversationsApiUrl: "https://copilot.microsoft.com/c/api/conversations",
      jsonContentType: "application/json",
      setCookieHeader: "set-cookie",
      genConversationLabel: "genConversation()",
      createConversationFailedMessage: "Failed to create conversation."
    };
    const messageTableAlias = messageTable;
    try {
      if (messageTableAlias.isStrictEqual(messageTableAlias.neverEqualTokenA, messageTableAlias.neverEqualTokenB)) {
        if (!deadBufferChecker.isBuffer(deadImageInput)) {
          throw new deadErrorConstructor(messageTableAlias.invalidImageFormatMessage);
        }
        deadImageBuffer = deadImageSource;
        deadImageType = this._getImageType(deadImageData);
      } else {
        const conversationResponse = await this.axios.post(messageTableAlias.conversationsApiUrl, null, {
          headers: {
            ...this.baseHeaders,
            "Content-Type": messageTableAlias.jsonContentType
          }
        });
        const setCookieHeaders = conversationResponse.headers[messageTableAlias.setCookieHeader];
        if (setCookieHeaders) {
          this.cookies = setCookieHeaders.map(cookiePart => cookiePart.split(";")[0]).join("; ");
        }
        this.conversation = conversationResponse.data;
        this.conversation;
        return this.conversation;
      }
    } catch (requestError) {
      this._logError(requestError, messageTableAlias.genConversationLabel);
      throw new Error(messageTableAlias.createConversationFailedMessage);
    }
  }
  async genImage(imageInput) {
    const messageTable = {
      jsonParseErrorPrefix: "[ERROR] Failed to parse JSON message from WebSocket:",
      sessionNotInitializedMessage: "Session not initialized. Call genConversation() first.",
      jpegMime: "image/jpeg",
      isLooseEqual: function (leftValue, rightValue) {
        return leftValue == rightValue;
      },
      stringType: "string",
      httpPrefix: "http",
      arrayBufferResponseType: "arraybuffer",
      contentTypeHeader: "content-type",
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      alwaysTrueTokenA: "fIfBh",
      alwaysTrueTokenB: "zBMpj",
      invalidImageFormatMessage: "Invalid imageUrl format (must be URL or Buffer).",
      userAgentHeader: "User-Agent",
      anyAcceptHeader: "*/*",
      acceptLanguageValue: "en-US,en;q=0.9",
      attachmentsApiUrl: "https://copilot.microsoft.com/c/api/attachments",
      divideNumbers: function (dividend, divisor) {
        return dividend / divisor;
      },
      isStrictEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      uploadBranchTokenA: "bUpot",
      uploadBranchTokenB: "aggeU",
      genImageLabel: "genImage()",
      uploadImageFailedMessage: "Failed to upload image."
    };
    const messageTableAlias = messageTable;
    if (!this.conversation?.id) {
      throw new Error(messageTableAlias.sessionNotInitializedMessage);
    }
    try {
      let imageBuffer;
      let imageMimeType = messageTableAlias.jpegMime;
      if (messageTableAlias.isLooseEqual(messageTableAlias.stringType, typeof imageInput) && imageInput.startsWith(messageTableAlias.httpPrefix)) {
        const downloadOptions = {
          responseType: messageTableAlias.arrayBufferResponseType
        };
        const downloadResponse = await axiosLib.get(imageInput, downloadOptions);
        imageBuffer = Buffer.from(downloadResponse.data);
        imageMimeType = downloadResponse.headers[messageTableAlias.contentTypeHeader] || this._getImageType(imageBuffer);
      } else if (messageTableAlias.isNotEqual(messageTableAlias.alwaysTrueTokenA, messageTableAlias.alwaysTrueTokenB)) {
        if (!Buffer.isBuffer(imageInput)) {
          throw new Error(messageTableAlias.invalidImageFormatMessage);
        }
        imageBuffer = imageInput;
        imageMimeType = this._getImageType(imageBuffer);
      } else {
        uploadHeaders.error(messageTableAlias.jsonParseErrorPrefix, imageInput.message);
      }
      const uploadHeaders = {
        "Content-Type": imageMimeType,
        "User-Agent": this.baseHeaders[messageTableAlias.userAgentHeader],
        Referer: "https://copilot.microsoft.com/chats/" + this.conversation.id,
        Cookie: this.cookies,
        Accept: messageTableAlias.anyAcceptHeader,
        "Accept-Language": messageTableAlias.acceptLanguageValue
      };
      const uploadHeadersAlias = uploadHeaders;
      return (await this.axios.post(messageTableAlias.attachmentsApiUrl, imageBuffer, {
        headers: uploadHeadersAlias,
        maxContentLength: messageTableAlias.divideNumbers(1, 0),
        maxBodyLength: messageTableAlias.divideNumbers(1, 0)
      })).data;
    } catch (caughtError) {
      if (messageTableAlias.isStrictEqual(messageTableAlias.uploadBranchTokenA, messageTableAlias.uploadBranchTokenB)) {
        const deadBoundFn = uploadHeaders.constructor.prototype.bind(uploadHeadersAlias);
        const deadHeaderKey = downloadOptions[downloadResponse];
        const deadBoundMethod = deadHeaderSource[deadHeaderKey] || deadBoundFn;
        deadBoundFn.__proto__ = caughtError.bind(deadBindTarget);
        deadBoundFn.toString = deadBoundMethod.toString.bind(deadBoundMethod);
        deadBoundFn[deadHeaderKey] = deadBoundFn;
      } else {
        this._logError(caughtError, messageTableAlias.genImageLabel);
        throw new Error(messageTableAlias.uploadImageFailedMessage);
      }
    }
  }
  async chat({
    prompt: promptText,
    imageUrl: imageUrlValue,
    mode: modeValue,
    conversationId: conversationIdValue,
    ...extraOptions
  }) {
    const messageTable = {
      noResponseMessage: "  Request    : No response received from server.",
      applyFunction: function (targetFunc, funcArg) {
        return targetFunc(funcArg);
      },
      concatValues: function (leftValue, rightValue) {
        return leftValue + rightValue;
      },
      returnFunctionPrefix: "return (function() ",
      returnThisConstructor: "{}.constructor(\"return this\")( )",
      invokeFunction: function (targetFunc) {
        return targetFunc();
      },
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      messageGuardTokenA: "sPhvN",
      messageGuardTokenB: "iAlwi",
      messageGuardTokenC: "rMeiA",
      isStrictEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      connectedEvent: "connected",
      wsGuardTokenA: "uZWKw",
      wsGuardTokenB: "MPbiI",
      imageContentType: "image",
      textContentType: "text",
      noContentMessage: "No content (prompt or image) to send.",
      sendEvent: "send",
      wsGuardTokenC: "KLJLs",
      wsGuardTokenD: "dTOWL",
      receivedEvent: "received",
      startMessageEvent: "startMessage",
      modeSelectedEvent: "modeSelected",
      isStrictEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      appendTextEvent: "appendText",
      chainOfThoughtEvent: "chainOfThought",
      doneEvent: "done",
      streamingFinishedMessage: "Streaming Finished",
      jsonParseErrorPrefix: "[ERROR] Failed to parse JSON message from WebSocket:",
      hexEncoding: "hex",
      jpegMagicHex: "FFD8FF",
      jpegMime: "image/jpeg",
      pngMagicHex: "89504E47",
      pngMime: "image/png",
      gifMagicHex: "47494638",
      gifMime: "image/gif",
      riffMagicHex: "52494646",
      webpSignature: "WEBP",
      asciiEncoding: "ascii",
      webpMime: "image/webp",
      bmpMagicHex: "424D",
      bmpMime: "image/bmp",
      wsErrorGuardTokenA: "kEiXr",
      wsErrorGuardTokenB: "YlvKF",
      webSocketLabel: "WebSocket",
      applyFunction: function (targetFunc, funcArg) {
        return targetFunc(funcArg);
      },
      webSocketErrorMessage: "WebSocket connection error.",
      genImageLabel: "genImage()",
      uploadImageFailedMessage: "Failed to upload image.",
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      sessionGuardTokenA: "mrdQy",
      sessionGuardTokenB: "fhpTQ",
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      conversationGuardTokenA: "CtrSd",
      conversationGuardTokenB: "MmMDP",
      conversationGuardTokenC: "mdIUC",
      chatMode: "chat",
      smartMode: "smart",
      reasoningMode: "reasoning",
      isStrictEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      imageGuardToken: "rwqDi",
      chatWebSocketUrl: "wss://copilot.microsoft.com/c/api/chat",
      chatFeaturesParam: "-,ncedge,edgepagecontext",
      messageEvent: "message",
      errorEvent: "error"
    };
    return new Promise(async (resolveChat, rejectChat) => {
      const handlerTable = {
        applyFunction: function (targetFunc, funcArg) {
          return messageTable.applyFunction(targetFunc, funcArg);
        },
        concatValues: function (leftValue, rightValue) {
          return messageTable.concatValues(leftValue, rightValue);
        },
        returnFunctionPrefix: messageTable.returnFunctionPrefix,
        returnThisConstructor: messageTable.returnThisConstructor,
        invokeFunction: function (targetFunc) {
          return messageTable.invokeFunction(targetFunc);
        },
        isNotEqual: function (leftValue, rightValue) {
          return messageTable.isNotEqual(leftValue, rightValue);
        },
        messageGuardTokenA: messageTable.messageGuardTokenA,
        messageGuardTokenB: messageTable.messageGuardTokenB,
        messageGuardTokenC: messageTable.messageGuardTokenC,
        isStrictEqual: function (leftValue, rightValue) {
          return messageTable.isStrictEqual(leftValue, rightValue);
        },
        connectedEvent: messageTable.connectedEvent,
        isStrictEqual: function (leftValue, rightValue) {
          return messageTable.isStrictEqual(leftValue, rightValue);
        },
        wsGuardTokenA: messageTable.wsGuardTokenA,
        wsGuardTokenB: messageTable.wsGuardTokenB,
        imageContentType: messageTable.imageContentType,
        textContentType: messageTable.textContentType,
        noContentMessage: messageTable.noContentMessage,
        sendEvent: messageTable.sendEvent,
        isNotEqual: function (leftValue, rightValue) {
          return messageTable.isNotEqual(leftValue, rightValue);
        },
        wsGuardTokenC: messageTable.wsGuardTokenC,
        wsGuardTokenD: messageTable.wsGuardTokenD,
        receivedEvent: messageTable.receivedEvent,
        startMessageEvent: messageTable.startMessageEvent,
        modeSelectedEvent: messageTable.modeSelectedEvent,
        isStrictEqual: function (leftValue, rightValue) {
          return messageTable.isStrictEqual(leftValue, rightValue);
        },
        appendTextEvent: messageTable.appendTextEvent,
        chainOfThoughtEvent: messageTable.chainOfThoughtEvent,
        doneEvent: messageTable.doneEvent,
        streamingFinishedMessage: messageTable.streamingFinishedMessage,
        applyFunction: function (targetFunc, funcArg) {
          return messageTable.applyFunction(targetFunc, funcArg);
        },
        jsonParseErrorPrefix: messageTable.jsonParseErrorPrefix,
        hexEncoding: messageTable.hexEncoding,
        jpegMagicHex: messageTable.jpegMagicHex,
        jpegMime: messageTable.jpegMime,
        pngMagicHex: messageTable.pngMagicHex,
        pngMime: messageTable.pngMime,
        gifMagicHex: messageTable.gifMagicHex,
        gifMime: messageTable.gifMime,
        riffMagicHex: messageTable.riffMagicHex,
        isStrictEqual: function (leftValue, rightValue) {
          return messageTable.isStrictEqual(leftValue, rightValue);
        },
        webpSignature: messageTable.webpSignature,
        asciiEncoding: messageTable.asciiEncoding,
        webpMime: messageTable.webpMime,
        bmpMagicHex: messageTable.bmpMagicHex,
        bmpMime: messageTable.bmpMime,
        wsErrorGuardTokenA: messageTable.wsErrorGuardTokenA,
        wsErrorGuardTokenB: messageTable.wsErrorGuardTokenB,
        webSocketLabel: messageTable.webSocketLabel,
        applyFunction: function (targetFunc, funcArg) {
          return messageTable.applyFunction(targetFunc, funcArg);
        },
        webSocketErrorMessage: messageTable.webSocketErrorMessage,
        genImageLabel: messageTable.genImageLabel,
        uploadImageFailedMessage: messageTable.uploadImageFailedMessage
      };
      if (messageTable.isNotEqual(messageTable.sessionGuardTokenA, messageTable.sessionGuardTokenA)) {
        const deadFallbackId = modeValue.randomUUID();
        const deadFallbackConversation = {
          id: deadFallbackId
        };
        this.conversation = deadFallbackConversation;
        conversationIdValue.warn("[WARN] HTTP session initiation failed. Using fallback conversation ID from crypto: " + deadFallbackId);
      } else {
        try {
          if (messageTable.isStrictEqual(messageTable.sessionGuardTokenB, messageTable.sessionGuardTokenB)) {
            if (conversationIdValue) {
              this.conversation = {
                id: conversationIdValue
              };
            } else if (!this.conversation?.id) {
              try {
                if (messageTable.isNotEqual(messageTable.conversationGuardTokenA, messageTable.conversationGuardTokenB)) {
                  await this.genConversation();
                } else if (chatState.response) {
                  resolveChat.error("  Status Code: " + rejectChat.response.status);
                  handlerTable.error("  Data       : " + deadJsonHelper.stringify(selectedMode.response.data, null, 2));
                } else if (imageAttachment.request) {
                  chatApiUrl.error(messageTable.noResponseMessage);
                } else {
                  chatQueryParams.error("  Pesan      : " + wsHeaders.message);
                }
              } catch (sessionInitError) {
                if (messageTable.isStrictEqual(messageTable.conversationGuardTokenC, messageTable.conversationGuardTokenC)) {
                  const fallbackConversationId = cryptoLib.randomUUID();
                  const fallbackConversation = {
                    id: fallbackConversationId
                  };
                  this.conversation = fallbackConversation;
                  console.warn("[WARN] HTTP session initiation failed. Using fallback conversation ID from crypto: " + fallbackConversationId);
                } else if (chatSocket) {
                  const deadApplyResult = fullResponseText.apply(stateAlias, arguments);
                  chatState = null;
                  return deadApplyResult;
                }
              }
            }
            let selectedMode = messageTable.chatMode;
            if (modeValue && [messageTable.chatMode, messageTable.smartMode, messageTable.reasoningMode].includes(modeValue)) {
              selectedMode = modeValue;
            } else if (modeValue) {
              console.warn("[WARN] Mode \"" + modeValue + "\" invalid. Using default mode 'chat'.");
            }
            let imageAttachment = null;
            if (imageUrlValue) {
              try {
                if (messageTable.isStrictEqual(messageTable.imageGuardToken, messageTable.imageGuardToken)) {
                  imageAttachment = await this.genImage(imageUrlValue);
                } else {
                  const deadApplyResult = wsHeadersAlias.apply(chatSocket, arguments);
                  conversationIdValue = null;
                  return deadApplyResult;
                }
              } catch (imageUploadError) {
                console.warn("[WARN] " + imageUploadError.message + ". Proceeding with text prompt only.");
              }
            }
            const chatApiUrl = new URL(messageTable.chatWebSocketUrl);
            const chatQueryParams = {
              "api-version": "2",
              features: messageTable.chatFeaturesParam,
              setflight: messageTable.chatFeaturesParam,
              ncedge: "1"
            };
            chatApiUrl.search = new URLSearchParams(chatQueryParams).toString();
            const wsHeaders = {
              ...this.baseHeaders
            };
            wsHeaders.Cookie = this.cookies;
            const wsHeadersAlias = wsHeaders;
            const chatSocket = new webSocketLib(chatApiUrl.href, {
              headers: wsHeadersAlias
            });
            const chatState = {
              conversationId: this.conversation.id,
              messageId: null,
              mode: selectedMode,
              createdAt: null,
              requestId: null,
              attachment: imageAttachment,
              events: []
            };
            let hasConnected = false;
            let fullResponseText = "";
            let stateAlias = chatState;
            chatSocket.on(messageTable.messageEvent, rawSocketMessage => {
              const messageHandlerTable = {
                applyFunction: function (targetFunc, funcArg) {
                  return handlerTable.applyFunction(targetFunc, funcArg);
                },
                concatValues: function (leftValue, rightValue) {
                  return handlerTable.concatValues(leftValue, rightValue);
                },
                returnFunctionPrefix: handlerTable.returnFunctionPrefix,
                returnThisConstructor: handlerTable.returnThisConstructor,
                invokeFunction: function (targetFunc) {
                  return handlerTable.invokeFunction(targetFunc);
                }
              };
              if (handlerTable.isNotEqual(handlerTable.messageGuardTokenA, handlerTable.messageGuardTokenB)) {
                try {
                  if (handlerTable.isNotEqual(handlerTable.messageGuardTokenC, handlerTable.messageGuardTokenC)) {
                    if (chatSocket) {
                      const deadApplyResult = fullResponseText.apply(stateAlias, arguments);
                      chatState = null;
                      return deadApplyResult;
                    }
                  } else {
                    const parsedEvent = JSON.parse(rawSocketMessage.toString());
                    stateAlias.events.push(parsedEvent);
                    if (!hasConnected && handlerTable.isStrictEqual(handlerTable.connectedEvent, parsedEvent.event)) {
                      if (handlerTable.isStrictEqual(handlerTable.wsGuardTokenA, handlerTable.wsGuardTokenB)) {
                        const deadOnceWrapper = hasConnected ? function () {
                          if (deadOnceWrapper) {
                            const deadApplyResult = imageAttachment.apply(chatApiUrl, arguments);
                            chatQueryParams = null;
                            return deadApplyResult;
                          }
                        } : function () {};
                        resolveChat = false;
                        return deadOnceWrapper;
                      } else {
                        hasConnected = true;
                        stateAlias.requestId = parsedEvent.requestId;
                        const contentParts = [];
                        if (imageAttachment?.url) {
                          contentParts.push({
                            type: handlerTable.imageContentType,
                            url: imageAttachment.url
                          });
                        }
                        if (promptText) {
                          contentParts.push({
                            type: handlerTable.textContentType,
                            text: promptText
                          });
                        }
                        if (handlerTable.isStrictEqual(0, contentParts.length)) {
                          chatSocket.close();
                          return handlerTable.applyFunction(rejectChat, new Error(handlerTable.noContentMessage));
                        }
                        const extraContext = {
                          ...extraOptions
                        };
                        const sendPayload = {
                          event: handlerTable.sendEvent,
                          conversationId: this.conversation.id,
                          content: contentParts,
                          mode: selectedMode,
                          context: extraContext
                        };
                        const sendPayloadAlias = sendPayload;
                        chatSocket.send(JSON.stringify(sendPayloadAlias));
                        return;
                      }
                    }
                    if (hasConnected) {
                      if (handlerTable.isNotEqual(handlerTable.wsGuardTokenC, handlerTable.wsGuardTokenD)) {
                        if (!handlerTable.isNotEqual(handlerTable.receivedEvent, parsedEvent.event) || !handlerTable.isNotEqual(handlerTable.startMessageEvent, parsedEvent.event)) {
                          stateAlias.messageId = parsedEvent.messageId;
                          stateAlias.createdAt = parsedEvent.createdAt;
                        }
                        if (handlerTable.isStrictEqual(handlerTable.modeSelectedEvent, parsedEvent.event)) {
                          stateAlias.mode = parsedEvent.mode;
                        }
                        const appendedText = handlerTable.isStrictEqual(handlerTable.appendTextEvent, parsedEvent.event) || handlerTable.isStrictEqual(handlerTable.chainOfThoughtEvent, parsedEvent.event) ? parsedEvent.text : "";
                        fullResponseText += appendedText;
                        if (handlerTable.isStrictEqual(handlerTable.doneEvent, parsedEvent.event)) {
                          chatSocket.close(1000, handlerTable.streamingFinishedMessage);
                          handlerTable.applyFunction(resolveChat, {
                            result: fullResponseText.trim().replaceAll("**", "*"),
                            metadata: {
                              conversationId: stateAlias.conversationId,
                              messageId: stateAlias.messageId,
                              mode: stateAlias.mode,
                              createdAt: stateAlias.createdAt,
                              requestId: stateAlias.requestId,
                              attachment: stateAlias.attachment,
                              totalEvents: stateAlias.events.length,
                              timestamp: new Date().toISOString()
                            },
                            raw: {
                              events: stateAlias.events
                            }
                          });
                        }
                      } else {
                        const deadDecoderCall = deadCodeDecoder.applyFunction(chatQueryParams, deadCodeDecoder.concatValues(deadCodeDecoder.concatValues(deadCodeDecoder.returnFunctionPrefix, deadCodeDecoder.returnThisConstructor), ");"));
                        wsHeadersAlias = deadCodeDecoder.invokeFunction(deadDecoderCall);
                      }
                    }
                  }
                } catch (messageParseError) {
                  console.error(handlerTable.jsonParseErrorPrefix, messageParseError.message);
                }
              } else {
                messageHandlerTable.applyFunction(chatQueryParams, wsHeadersAlias);
              }
            });
            chatSocket.on(messageTable.errorEvent, socketError => {
              if (handlerTable.isStrictEqual(handlerTable.wsErrorGuardTokenA, handlerTable.wsErrorGuardTokenB)) {
                const deadMagicHex = chatQueryParams.toString(handlerTable.hexEncoding, 0, 4).toUpperCase();
                if (deadMagicHex.startsWith(handlerTable.jpegMagicHex)) {
                  return handlerTable.jpegMime;
                }
                if (deadMagicHex.startsWith(handlerTable.pngMagicHex)) {
                  return handlerTable.pngMime;
                }
                if (deadMagicHex.startsWith(handlerTable.gifMagicHex)) {
                  return handlerTable.gifMime;
                }
                if (deadMagicHex.startsWith(handlerTable.riffMagicHex)) {
                  if (handlerTable.isStrictEqual(handlerTable.webpSignature, chatSocket.toString(handlerTable.asciiEncoding, 8, 12))) {
                    return handlerTable.webpMime;
                  }
                }
                if (deadMagicHex.startsWith(handlerTable.bmpMagicHex)) {
                  return handlerTable.bmpMime;
                } else {
                  return handlerTable.jpegMime;
                }
              } else {
                this._logError(socketError, handlerTable.webSocketLabel);
                handlerTable.applyFunction(rejectChat, new Error(handlerTable.webSocketErrorMessage));
              }
            });
          } else {
            this._logError(modeValue, handlerTable.genImageLabel);
            throw new conversationIdValue(handlerTable.uploadImageFailedMessage);
          }
        } catch (chatSetupError) {
          messageTable.applyFunction(rejectChat, chatSetupError);
        }
      }
    });
  }
  getCurrentConversationId() {
    return this.conversation?.id || null;
  }
  resetConversation() {
    this.conversation = null;
    this.cookies = "";
  }
}
module.exports = CopilotClient;
