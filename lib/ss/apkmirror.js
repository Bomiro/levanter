const fetchUrl = (...requestArgs) => import("node-fetch").then(({
  default: nodeFetch
}) => nodeFetch(...requestArgs));
const cheerio = require("cheerio");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const apiHeaders = {
  headers: {
    "User-Agent": "APKUpdater-v1",
    Authorization: "Basic YXBpLWFwa3VwZGF0ZXI6cm01cmNmcnVVakt5MDRzTXB5TVBKWFc4",
    "Content-Type": "application/json"
  }
};
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue == gateHash;
const apkmirrorBaseUrl = "https://www.apkmirror.com";
const searchAppReleases = async (searchQuery, includeApkBundles) => {
  const helpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    hrefAttr: "href",
    titleAttr: "title",
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    callFetch: function (fetchFn, url, options) {
      return fetchFn(url, options);
    },
    searchResultsSelector: "div.appRow > div.table-row > div.table-cell:nth-child(2) > div > h5.appRowTitle.wrapText.marginZero.block-on-mobile"
  };
  searchQuery = searchQuery.trim();
  const searchResults = [];
  const searchResponse = await helpers.callFetch(fetchUrl, includeApkBundles ? apkmirrorBaseUrl + "/?post_type=app_release&searchtype=apk&s=" + searchQuery : apkmirrorBaseUrl + "/?post_type=app_release&searchtype=apk&s=" + searchQuery + "&bundles%5B%5D=apk_files", apiHeaders);
  if (!searchResponse.ok) {
    throw new Error("Failed to fetch data: " + searchResponse.statusText);
  }
  const searchHtml = await searchResponse.text();
  const cheerioRoot = cheerio.load(searchHtml);
  helpers.callFn(cheerioRoot, helpers.searchResultsSelector).each((resultIndex, resultElement) => {
    const releaseHref = helpers.callFn(cheerioRoot, resultElement).find("a").attr(helpers.hrefAttr);
    const resultItem = {
      title: helpers.callFn(cheerioRoot, resultElement).attr(helpers.titleAttr),
      url: helpers.concatStrings(apkmirrorBaseUrl, releaseHref)
    };
    searchResults.push(resultItem);
  });
  return {
    result: searchResults,
    status: 405
  };
};
const listAppVariants = async appPageUrl => {
  const helpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    hrefAttr: "href",
    callFn2: function (value, callback) {
      return value(callback);
    },
    badgeSelector: ".apkm-badge:first",
    hasKey: function (key, container) {
      return key in container;
    },
    concatStrings: function (value, callback) {
      return value + callback;
    },
    callFetch: function (fetchFn, url, options) {
      return fetchFn(url, options);
    },
    callFn3: function (value, callback) {
      return value(callback);
    },
    variantNameSelector: "div.table-cell.rowheight.addseparator.expand.pad.dowrap:nth-child(2)",
    variantListSelector: "#content > div.card-with-tabs.unroll > div.tab-content.unroll > div.tab-pane.noPadding > div > div > div:nth-child(2) > div:nth-child(1)",
    isEqual: function (value, callback) {
      return value === callback;
    },
    noarchTitle: "noarch",
    concatStrings2: function (value, callback) {
      return value + callback;
    },
    downloadSuffix: "download"
  };
  const pageResponse = await helpers.callFetch(fetchUrl, appPageUrl, apiHeaders);
  if (!pageResponse.ok) {
    throw new Error("Failed to fetch data: " + pageResponse.statusText);
  }
  const pageHtml = await pageResponse.text();
  const cheerioRoot = cheerio.load(pageHtml);
  const variantsByName = {};
  const variantNameCells = helpers.callFn3(cheerioRoot, helpers.variantNameSelector);
  const variantRows = helpers.callFn(cheerioRoot, helpers.variantListSelector);
  variantRows.each((variantIndex, variantRow) => {
    const variantName = helpers.callFn(cheerioRoot, variantNameCells[variantIndex]).text();
    const variantHref = helpers.callFn(cheerioRoot, variantRow).find("a").attr(helpers.hrefAttr);
    const variantBadge = helpers.callFn2(cheerioRoot, variantRow).find(helpers.badgeSelector).text();
    if (!helpers.hasKey(variantName, variantsByName) && variantBadge) {
      variantsByName[variantName] = {
        title: variantName + " [" + variantBadge + "]",
        url: helpers.concatStrings(apkmirrorBaseUrl, variantHref)
      };
    }
  });
  if (helpers.isEqual(0, variantRows.length)) {
    const noarchResponse = await helpers.callFetch(fetchUrl, appPageUrl, apiHeaders);
    variantsByName.noarch = {
      title: helpers.noarchTitle,
      url: helpers.concatStrings2(noarchResponse.url, helpers.downloadSuffix)
    };
  }
  const variantsResult = {
    result: variantsByName,
    status: 301
  };
  return variantsResult;
};
const resolveDownloadUrl = async (downloadPageUrl, forceReturn) => {
  const helpers = {
    downloadSuffix: "-download/",
    callFetch: function (fetchFn, url, options) {
      return fetchFn(url, options);
    },
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    callFn: function (value, callback) {
      return value(callback);
    },
    downloadLinkSelector: ".center.f-sm-50 > div > a",
    hrefAttr: "href",
    callFn2: function (value, callback) {
      return value(callback);
    },
    callFn3: function (value, callback) {
      return value(callback);
    },
    downloadLinkId: "#download-link",
    callFn4: function (value, callback) {
      return value(callback);
    },
    nofollowLinkSelector: "a[rel=\"nofollow\"]",
    phpDownloadMarker: "download.php?id=",
    keyDownloadMarker: "download/?key="
  };
  if (downloadPageUrl.endsWith(helpers.downloadSuffix)) {
    const downloadPageResponse = await helpers.callFetch(fetchUrl, downloadPageUrl, apiHeaders);
    const downloadPageHtml = await downloadPageResponse.text();
    const cheerioRoot = cheerio.load(downloadPageHtml);
    downloadPageUrl = helpers.concatStrings(apkmirrorBaseUrl, helpers.callFn(cheerioRoot, helpers.downloadLinkSelector).attr(helpers.hrefAttr));
  }
  const pageResponse = await helpers.callFetch(fetchUrl, downloadPageUrl, apiHeaders).catch(fetchError => console.log(fetchError.message));
  const pageHtml = await pageResponse.text();
  const cheerioRoot = cheerio.load(pageHtml);
  let downloadHref = helpers.callFn2(cheerioRoot, helpers.downloadLinkSelector).attr(helpers.hrefAttr);
  downloadHref ||= helpers.callFn3(cheerioRoot, helpers.downloadLinkId).attr(helpers.hrefAttr);
  downloadHref ||= helpers.callFn4(cheerioRoot, helpers.nofollowLinkSelector).attr(helpers.hrefAttr);
  const downloadUrl = helpers.concatStrings(apkmirrorBaseUrl, downloadHref);
  if (downloadUrl.includes(helpers.phpDownloadMarker) || !downloadUrl.includes(helpers.keyDownloadMarker) || forceReturn) {
    return {
      result: downloadUrl,
      status: 200
    };
  } else {
    return helpers.callFetch(resolveDownloadUrl, downloadUrl, 1);
  }
};
if (gatePassed) {
  exports.apkMirror = async (stepInput, stepFlag) => {
    const helpers = {
      andValues: function (leftValue, rightValue) {
        return leftValue && rightValue;
      },
      callStep: function (stepFn, arg1, arg2) {
        return stepFn(arg1, arg2);
      },
      isEqualLoose: function (leftValue, rightValue) {
        return leftValue == rightValue;
      },
      searchStepCode: "405",
      callStepFn: function (value, callback) {
        return value(callback);
      },
      variantsStepCode: "301"
    };
    const [stepCode, stepTarget] = stepInput.split(";;");
    if (helpers.andValues(!stepTarget, stepCode)) {
      return await helpers.callStep(searchAppReleases, stepCode, stepFlag);
    } else if (helpers.isEqualLoose(helpers.searchStepCode, stepCode)) {
      return await helpers.callStepFn(listAppVariants, stepTarget);
    } else if (helpers.isEqualLoose(helpers.variantsStepCode, stepCode)) {
      return await helpers.callStepFn(resolveDownloadUrl, stepTarget);
    } else {
      return undefined;
    }
  };
}
