const axios = require("axios");
const FormData = require("form-data");
const cheerio = require("cheerio");
const fsExtra = require("fs-extra");
const checkerGateValue = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: iChecker
} = require("../test/test");
const checkerResult = iChecker();
const isCheckerValid = checkerResult == checkerGateValue;
if (isCheckerValid) {
  exports.webpToMp4 = async webpFilePath => {
    const helperStrings = {
      newImageUrlField: "new-image-url",
      newImageField: "new-image",
      callFn: function (fn, arg) {
        return fn(arg);
      },
      postMethod: "post",
      ezgifUploadUrl: "https://ezgif.com/webp-to-mp4",
      fileInputSelector: "input[name=\"file\"]",
      valueAttribute: "value",
      callFnAlt: function (fn, arg) {
        return fn(arg);
      },
      tokenInputSelector: "input[name=\"token\"]",
      fileField: "file",
      tokenField: "token",
      convertField: "convert",
      callFnAlt2: function (fn, arg) {
        return fn(arg);
      },
      concat: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      ezgifConvertUrlPrefix: "https://ezgif.com/webp-to-mp4/",
      concatAlt: function (leftOperand, rightOperand) {
        return leftOperand + rightOperand;
      },
      httpsPrefix: "https:",
      callFnAlt3: function (fn, arg) {
        return fn(arg);
      },
      videoSourceSelector: "div#output > p.outfile > video > source",
      srcAttribute: "src"
    };
    const uploadForm = new FormData();
    uploadForm.append(helperStrings.newImageUrlField, "");
    uploadForm.append(helperStrings.newImageField, fsExtra.createReadStream(webpFilePath));
    let {
      data: uploadResponseData
    } = await helperStrings.callFn(axios, {
      method: helperStrings.postMethod,
      url: helperStrings.ezgifUploadUrl,
      data: uploadForm,
      headers: {
        ...uploadForm.getHeaders()
      }
    });
    const convertForm = new FormData();
    let selectHtml = cheerio.load(uploadResponseData);
    const uploadedFileName = helperStrings.callFn(selectHtml, helperStrings.fileInputSelector).attr(helperStrings.valueAttribute);
    const uploadToken = helperStrings.callFnAlt(selectHtml, helperStrings.tokenInputSelector).attr(helperStrings.valueAttribute);
    const convertPayload = {
      file: uploadedFileName,
      token: uploadToken,
      convert: helperStrings.callFnAlt(selectHtml, helperStrings.fileInputSelector).attr(helperStrings.valueAttribute)
    };
    convertForm.append(helperStrings.fileField, convertPayload.file);
    if (uploadToken) {
      convertForm.append(helperStrings.tokenField, convertPayload.token);
    }
    convertForm.append(helperStrings.convertField, convertPayload.convert);
    let convertResponse = await helperStrings.callFnAlt2(axios, {
      method: helperStrings.postMethod,
      url: helperStrings.concat(helperStrings.ezgifConvertUrlPrefix, convertPayload.file),
      data: convertForm,
      headers: {
        ...convertForm.getHeaders()
      }
    });
    selectHtml = cheerio.load(convertResponse.data);
    return helperStrings.concatAlt(helperStrings.httpsPrefix, helperStrings.callFnAlt3(selectHtml, helperStrings.videoSourceSelector).attr(helperStrings.srcAttribute));
  };
}
