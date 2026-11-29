const axios = require("axios");
const cheerio = require("cheerio");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue === gateHash;
if (gatePassed) {
  const scrapeMediafireDirect = async mediafireUrl => {
    const helpers = {
      callFn: function (value, callback) {
        return value(callback);
      },
      concatStrings: function (value, callback) {
        return value + callback;
      },
      appendStrings: function (value, callback) {
        return value + callback;
      },
      returnFunctionPrefix: "return (function() ",
      returnThisSnippet: "{}.constructor(\"return this\")( )",
      isNotEqual: function (value, callback) {
        return value !== callback;
      },
      guardTokenA: "gbBjO",
      downloadButtonSelector: "#downloadButton",
      hrefAttr: "href",
      isNotEqualCheck: function (value, callback) {
        return value !== callback;
      },
      guardTokenB: "Wnibp",
      guardTokenC: "RYptT"
    };
    if (/https?:\/\/(www\.)?mediafire\.com/.test(mediafireUrl)) {
      try {
        if (helpers.isNotEqual(helpers.guardTokenA, helpers.guardTokenA)) {
          return null;
        } else {
          const pageResponse = await axios.get(mediafireUrl);
          const cheerioRoot = cheerio.load(pageResponse.data);
          return (helpers.callFn(cheerioRoot, helpers.downloadButtonSelector).attr(helpers.hrefAttr) || "").trim();
        }
      } catch (fetchError) {
        if (helpers.isNotEqualCheck(helpers.guardTokenB, helpers.guardTokenC)) {
          return null;
        } else {
          let fallbackResult;
          try {
            fallbackResult = unreachableGuardHelpers.callFn(cheerioRoot, unreachableGuardHelpers.concatStrings(unreachableGuardHelpers.appendStrings(unreachableGuardHelpers.returnFunctionPrefix, unreachableGuardHelpers.returnThisSnippet), ");"))();
          } catch (fallbackError) {
            fallbackResult = unreachableFallbackValue;
          }
          return fallbackResult;
        }
      }
    }
  };
  exports.mediafire = async mediafireUrl => {
    const helpers = {
      tamperPattern: "(((.+)+)+)+$",
      callFn: function (value, callback) {
        return value(callback);
      },
      isEqual: function (value, callback) {
        return value === callback;
      },
      guardTokenA: "KSgGz",
      guardTokenB: "jxqmO",
      concatStrings: function (value, callback) {
        return value + callback;
      },
      levanterProxyUrl: "https://levanter.onrender.com/xmediafire?url="
    };
    let directDownloadUrl = await helpers.callFn(scrapeMediafireDirect, mediafireUrl).catch(() => {});
    if (!directDownloadUrl) {
      try {
        if (helpers.isEqual(helpers.guardTokenA, helpers.guardTokenB)) {
          return directDownloadUrl.toString().search(unreachableGuardTable.tamperPattern).toString().constructor(unreachableGuardTarget).search(unreachableGuardTable.tamperPattern);
        } else {
          directDownloadUrl = (await axios.get(helpers.concatStrings(helpers.levanterProxyUrl, mediafireUrl))).data.url;
        }
      } catch (proxyError) {}
    }
    return directDownloadUrl;
  };
}
