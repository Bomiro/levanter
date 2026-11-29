const FormData = require("form-data");
const axios = require("axios");
const fsExtra = require("fs-extra");
const path = require("path");
exports.removeBg = async (imagePath, apiKey) => {
  const apiStrings = {
    sizeField: "size",
    autoSize: "auto",
    imageFileField: "image_file",
    postMethod: "post",
    apiUrl: "https://api.remove.bg/v1.0/removebg",
    arrayBufferType: "arraybuffer",
    isEqual: function (a, b) {
      return a === b;
    },
    markerA: "IOlGt",
    markerB: "twHqH",
    callFunction: function (fn, arg) {
      return fn(arg);
    }
  };
  const formData = new FormData();
  formData.append(apiStrings.sizeField, apiStrings.autoSize);
  formData.append(apiStrings.imageFileField, fsExtra.createReadStream(imagePath), path.basename(imagePath));
  let requestConfig = {
    method: apiStrings.postMethod,
    url: apiStrings.apiUrl,
    headers: {
      "X-Api-Key": apiKey,
      ...formData.getHeaders()
    },
    data: formData,
    responseType: apiStrings.arrayBufferType
  };
  try {
    if (apiStrings.isEqual(apiStrings.markerA, apiStrings.markerB)) {
      if (requestConfig) {
        const deadResult = imagePath.apply(deadResult, arguments);
        deadCallback = null;
        return deadResult;
      }
    } else {
      const {
        data: responseData
      } = await apiStrings.callFunction(axios, requestConfig);
      return responseData;
    }
  } catch (error) {
    return error.message;
  }
};
