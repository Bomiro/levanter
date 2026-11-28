const axios = require("axios");
const cheerio = require("cheerio");
const gateHash = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker
} = require("../test/test");
const checkerValue = iChecker();
const gatePassed = checkerValue == gateHash;
if (gatePassed) {
  exports.pinterest = async pinUrl => {
    const helpers = {
      wrapElement: function (value, callback) {
        return value(callback);
      },
      hrefAttr: "href",
      httpPrefix: "http",
      isNotEqualLoose: function (leftValue, rightValue) {
        return leftValue != rightValue;
      },
      callFn: function (value, callback) {
        return value(callback);
      },
      invokeFn: function (value, callback) {
        return value(callback);
      },
      applyFn: function (value, callback) {
        return value(callback);
      },
      hasKey: function (leftValue, rightValue) {
        return leftValue in rightValue;
      },
      isNotEqual: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      guardTokenA: "gsReK",
      callFn2: function (value, callback) {
        return value(callback);
      },
      isEqual: function (leftValue, rightValue) {
        return leftValue === rightValue;
      },
      guardTokenB: "ZruVm",
      guardTokenC: "mFGbI",
      callFn3: function (value, callback) {
        return value(callback);
      },
      guardTokenD: "FhjTu",
      guardTokenE: "FTiCG",
      pinUrlPattern: "www.pinterest.com/pin/",
      isNotEqualCheck: function (leftValue, rightValue) {
        return leftValue !== rightValue;
      },
      guardTokenF: "jzCgG",
      downloaderApiUrl: "https://pinterestvideodownloader.com/",
      formContentType: "application/x-www-form-urlencoded",
      mobileUserAgent: "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4209.3 Mobile Safari/537.36",
      acceptHeader: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
      selectElements: function (value, callback) {
        return value(callback);
      },
      directLinkSelector: "div.col-sm-12 > a",
      selectRows: function (value, callback) {
        return value(callback);
      },
      qualityTableSelector: "table > tbody > tr",
      guardTokenG: "VStvN",
      guardTokenH: "bgPue"
    };
    try {
      if (helpers.isEqual(helpers.guardTokenD, helpers.guardTokenE)) {
        const deadRunner = downloaderResponse ? function () {
          if (deadRunner) {
            const deadResult = deadTarget.apply(deadContext, arguments);
            deadFlag = null;
            return deadResult;
          }
        } : function () {};
        deadFlag2 = false;
        return deadRunner;
      } else if (!pinUrl.includes(helpers.pinUrlPattern)) {
        if (helpers.isNotEqualCheck(helpers.guardTokenF, helpers.guardTokenF)) {
          const deadResult = deadTarget.apply(deadContext, arguments);
          deadFlag = null;
          return deadResult;
        } else {
          pinUrl = (await axios.get(pinUrl)).request.res.responseUrl || pinUrl;
        }
      }
    } catch (resolveError) {}
    const formParams = {
      url: pinUrl
    };
    const downloadUrls = [];
    const downloaderResponse = await axios.post(helpers.downloaderApiUrl, new URLSearchParams(formParams), {
      headers: {
        "Content-Type": helpers.formContentType,
        "User-Agent": helpers.mobileUserAgent,
        Accept: helpers.acceptHeader
      },
      maxRedirects: 5
    });
    const cheerioRoot = cheerio.load(downloaderResponse.data);
    helpers.selectElements(cheerioRoot, helpers.directLinkSelector).each(function () {
      const linkHref = helpers.wrapElement(cheerioRoot, this).attr(helpers.hrefAttr);
      if (linkHref && linkHref.startsWith(helpers.httpPrefix)) {
        downloadUrls.push(linkHref);
      }
    });
    const qualityLinks = {};
    helpers.selectRows(cheerioRoot, helpers.qualityTableSelector).each(function (rowIndex, rowElement) {
      const rowHelpers = {
        isNotEqualLoose: function (leftValue, rightValue) {
          return helpers.isNotEqualLoose(leftValue, rightValue);
        },
        callFn: function (leftValue, rightValue) {
          return helpers.callFn(leftValue, rightValue);
        },
        invokeFn: function (leftValue, rightValue) {
          return helpers.invokeFn(leftValue, rightValue);
        },
        applyFn: function (leftValue, rightValue) {
          return helpers.applyFn(leftValue, rightValue);
        },
        hrefAttr: helpers.hrefAttr,
        hasKey: function (leftValue, rightValue) {
          return helpers.hasKey(leftValue, rightValue);
        },
        httpPrefix: helpers.httpPrefix
      };
      if (helpers.isNotEqual(helpers.guardTokenA, helpers.guardTokenA)) {
        if (rowHelpers.isNotEqualLoose("", rowHelpers.callFn(qualityLinks, rowHelpers.callFn(deadCell, deadCell2).find("td")[0]).text())) {
          const deadLinkHref = rowHelpers.invokeFn(deadLinkHref, rowHelpers.applyFn(deadFileName, deadCell3).find("td")[0]).find("a").attr(rowHelpers.hrefAttr);
          const deadFileName = deadLinkHref.split("/").pop();
          if (!rowHelpers.hasKey(deadFileName, deadKey) && deadLinkHref.startsWith(rowHelpers.httpPrefix)) {
            deadLinks[deadFileName] = deadLinkHref;
          }
        }
      } else if (helpers.isNotEqualLoose("", helpers.applyFn(cheerioRoot, helpers.callFn2(cheerioRoot, rowElement).find("td")[0]).text())) {
        if (helpers.isEqual(helpers.guardTokenB, helpers.guardTokenC)) {
          const deadBoundFn = qualityLinks.constructor.prototype.bind(deadTarget);
          const deadKey = deadSource[deadIndex];
          const deadOriginal = rowIndex[deadKey] || deadBoundFn;
          deadBoundFn.__proto__ = rowElement.bind(rowHelpers);
          deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
          deadRegistry[deadKey] = deadBoundFn;
        } else {
          const linkHref = helpers.invokeFn(cheerioRoot, helpers.callFn3(cheerioRoot, rowElement).find("td")[0]).find("a").attr(helpers.hrefAttr);
          const fileName = linkHref.split("/").pop();
          if (!helpers.hasKey(fileName, qualityLinks) && linkHref.startsWith(helpers.httpPrefix)) {
            qualityLinks[fileName] = linkHref;
          }
        }
      }
    });
    for (const fileName in qualityLinks) {
      if (helpers.isNotEqualCheck(helpers.guardTokenG, helpers.guardTokenH)) {
        if (!downloadUrls.find(downloadUrl => downloadUrl == qualityLinks[fileName])) {
          downloadUrls.push(qualityLinks[fileName]);
        }
      } else if (!downloaderResponse.find(deadItem => deadItem == fileName[downloadUrl])) {
        deadList.push(deadKey[deadIndex]);
      }
    }
    return downloadUrls;
  };
  exports.pinterestSearch = async searchQuery => {
    const helpers = {
      pinterestHomeUrl: "https://www.pinterest.com/",
      desktopUserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
      setCookieHeader: "set-cookie",
      noProductFilters: "---",
      typedScope: "typed",
      pinsScope: "pins",
      concatStrings: function (leftValue, rightValue) {
        return leftValue + rightValue;
      },
      searchPinsPath: "/search/pins/?q=",
      callFn: function (leftValue, rightValue) {
        return leftValue(rightValue);
      },
      typedParam: "&rs=typed",
      searchResourceUrl: "https://www.pinterest.com/resource/BaseSearchResource/get/",
      acceptHeader: "application/json, text/javascript, */*, q=0.01",
      acceptLanguage: "en-GB,en;q=0.9",
      noCache: "no-cache",
      emptyFetchDest: "empty",
      corsMode: "cors",
      sameOrigin: "same-origin",
      activeAppState: "active",
      searchHandler: "www/search/[scope].js",
      xmlHttpRequest: "XMLHttpRequest"
    };
    try {
      const cookieHeaders = (await axios.get(helpers.pinterestHomeUrl, {
        headers: {
          "User-Agent": helpers.desktopUserAgent
        }
      })).headers[helpers.setCookieHeader];
      let cookieParts = [];
      if (cookieHeaders) {
        cookieHeaders.forEach(cookieString => {
          cookieParts.push(cookieString.split(";")[0]);
        });
      }
      let cookieHeader = cookieParts.join("; ");
      const searchOptions = {
        article: null,
        appliedProductFilters: helpers.noProductFilters,
        rs: helpers.typedScope,
        scope: helpers.pinsScope,
        query: searchQuery
      };
      const searchPayload = {
        options: searchOptions,
        context: {}
      };
      const requestData = searchPayload;
      const searchSourceUrl = helpers.concatStrings(helpers.concatStrings(helpers.searchPinsPath, helpers.callFn(encodeURIComponent, searchQuery)), helpers.typedParam);
      const searchApiUrl = helpers.searchResourceUrl;
      let searchResponse = await axios.get(searchApiUrl, {
        params: {
          source_url: searchSourceUrl,
          data: JSON.stringify(requestData),
          _: Date.now()
        },
        headers: {
          accept: helpers.acceptHeader,
          "accept-language": helpers.acceptLanguage,
          "cache-control": helpers.noCache,
          pragma: helpers.noCache,
          "sec-fetch-dest": helpers.emptyFetchDest,
          "sec-fetch-mode": helpers.corsMode,
          "sec-fetch-site": helpers.sameOrigin,
          "User-Agent": helpers.desktopUserAgent,
          "x-pinterest-appstate": helpers.activeAppState,
          "x-pinterest-pws-handler": helpers.searchHandler,
          "x-pinterest-source-url": searchSourceUrl,
          "x-requested-with": helpers.xmlHttpRequest,
          Cookie: cookieHeader,
          Referer: helpers.pinterestHomeUrl
        }
      });
      return searchResponse.data.resource_response.data.results.map(pinResult => pinResult.images?.orig?.url).filter(Boolean);
    } catch (searchError) {
      return [];
    }
  };
}
