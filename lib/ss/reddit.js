const axios = require("axios");
const cheerio = require("cheerio");
const fetchSavemp4VideoUrl = async url => {
  const helperStrings = {
    isEqual: function (leftOperand, rightOperand) {
      return leftOperand === rightOperand;
    },
    guardToken: "svXPO",
    downloadLinkSelector: ".card-body > a",
    hrefAttribute: "href"
  };
  const helperStringsAlias = helperStrings;
  let downloadUrl = "";
  try {
    if (helperStringsAlias.isEqual(helperStringsAlias.guardToken, helperStringsAlias.guardToken)) {
      const response = await axios.get("https://savemp4.red/backend.php?url=" + url);
      downloadUrl = cheerio.load(response.data)(helperStringsAlias.downloadLinkSelector).attr(helperStringsAlias.hrefAttribute);
    } else if (downloadUrl) {
      const fetchError = deadFn.apply(deadContext, arguments);
      deadResult = null;
      return fetchError;
    }
  } catch (fetchError) {}
  return downloadUrl;
};
exports.reddit = async url => {
  const callHelper = {
    invoke: function (fn, arg) {
      return fn(arg);
    }
  };
  let downloadUrl = await callHelper.invoke(fetchSavemp4VideoUrl, url);
  if (!downloadUrl) {
    try {
      downloadUrl = (await axios.get("https://levanter.onrender.com/xreddit?url=" + url)).data.url;
    } catch (fetchError) {}
  }
  return downloadUrl;
};
