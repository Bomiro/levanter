const tamperGuardFactory = function () {
  const tamperHelpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    hrefAttr: "href",
    titleAttr: "title",
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invokeFn: function (value) {
      return value();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    },
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardTokenA: "SotjU",
    guardTokenB: "Ajgpe",
    guardTokenC: "PSMwz"
  };
  let isFirstCall = true;
  return function (context, installCallback) {
    const guardHelpers = {
      callFn: function (value, callback) {
        return tamperHelpers.callFn(value, callback);
      },
      hrefAttr: tamperHelpers.hrefAttr,
      titleAttr: tamperHelpers.titleAttr,
      concatStrings: function (leftValue, rightValue) {
        return tamperHelpers.concatStrings(leftValue, rightValue);
      },
      returnFunctionPrefix: tamperHelpers.returnFunctionPrefix,
      returnThisSnippet: tamperHelpers.returnThisSnippet,
      invokeFn: function (value) {
        return tamperHelpers.invokeFn(value);
      },
      logMethod: tamperHelpers.logMethod,
      warnMethod: tamperHelpers.warnMethod,
      infoMethod: tamperHelpers.infoMethod,
      errorMethod: tamperHelpers.errorMethod,
      exceptionMethod: tamperHelpers.exceptionMethod,
      tableMethod: tamperHelpers.tableMethod,
      traceMethod: tamperHelpers.traceMethod,
      isLessThan: function (leftValue, rightValue) {
        return tamperHelpers.isLessThan(leftValue, rightValue);
      },
      isEqual: function (leftValue, rightValue) {
        return tamperHelpers.isEqual(leftValue, rightValue);
      },
      guardTokenA: tamperHelpers.guardTokenA,
      guardTokenB: tamperHelpers.guardTokenB,
      guardTokenC: tamperHelpers.guardTokenC
    };
    const guardedInstaller = isFirstCall ? function () {
      const innerHelpers = {
        callFn: function (value, callback) {
          return guardHelpers.callFn(value, callback);
        },
        hrefAttr: guardHelpers.hrefAttr,
        titleAttr: guardHelpers.titleAttr,
        concatStrings: function (leftValue, rightValue) {
          return guardHelpers.concatStrings(leftValue, rightValue);
        },
        returnFunctionPrefix: guardHelpers.returnFunctionPrefix,
        returnThisSnippet: guardHelpers.returnThisSnippet,
        invokeFn: function (value) {
          return guardHelpers.invokeFn(value);
        },
        logMethod: guardHelpers.logMethod,
        warnMethod: guardHelpers.warnMethod,
        infoMethod: guardHelpers.infoMethod,
        errorMethod: guardHelpers.errorMethod,
        exceptionMethod: guardHelpers.exceptionMethod,
        tableMethod: guardHelpers.tableMethod,
        traceMethod: guardHelpers.traceMethod,
        isLessThan: function (leftValue, rightValue) {
          return guardHelpers.isLessThan(leftValue, rightValue);
        }
      };
      if (guardHelpers.isEqual(guardHelpers.guardTokenA, guardHelpers.guardTokenB)) {
        const deadLinkHref = innerHelpers.callFn(innerHelpers, deadElement).find("a").attr(innerHelpers.hrefAttr);
        const deadResultItem = {
          title: innerHelpers.callFn(deadLinkHref, deadResultItem).attr(innerHelpers.titleAttr),
          url: innerHelpers.concatStrings(deadBaseUrl, deadLinkHref)
        };
        deadResults.push(deadResultItem);
      } else if (installCallback) {
        if (guardHelpers.isEqual(guardHelpers.guardTokenC, guardHelpers.guardTokenC)) {
          const installResult = installCallback.apply(context, arguments);
          installCallback = null;
          return installResult;
        } else {
          let deadGlobalRef;
          try {
            const deadGlobalFn = innerHelpers.callFn(deadMethodNames, innerHelpers.concatStrings(innerHelpers.concatStrings(innerHelpers.returnFunctionPrefix, innerHelpers.returnThisSnippet), ");"));
            deadGlobalRef = innerHelpers.invokeFn(deadGlobalFn);
          } catch (deadGlobalError) {
            deadGlobalRef = deadGlobalError;
          }
          const deadConsoleObject = deadGlobalRef.console = deadGlobalRef.console || {};
          const deadMethodNames = [innerHelpers.logMethod, innerHelpers.warnMethod, innerHelpers.infoMethod, innerHelpers.errorMethod, innerHelpers.exceptionMethod, innerHelpers.tableMethod, innerHelpers.traceMethod];
          for (let deadMethodIndex = 0; innerHelpers.isLessThan(deadMethodIndex, deadMethodNames.length); deadMethodIndex++) {
            const deadBoundMethod = deadTarget.constructor.prototype.bind(deadBinder);
            const deadMethodName = deadMethodNames[deadMethodIndex];
            const deadOriginalMethod = deadConsoleObject[deadMethodName] || deadBoundMethod;
            deadBoundMethod.__proto__ = deadBinder2.bind(deadContext);
            deadBoundMethod.toString = deadOriginalMethod.toString.bind(deadOriginalMethod);
            deadConsoleObject[deadMethodName] = deadBoundMethod;
          }
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedInstaller;
  };
}();
const tamperGuardRunner = tamperGuardFactory(this, function () {
  const tamperHelpers = {
    callFn: function (value, callback) {
      return value(callback);
    },
    hrefAttr: "href",
    callFn2: function (value, callback) {
      return value(callback);
    },
    badgeSelector: ".apkm-badge:first",
    hasKey: function (leftValue, rightValue) {
      return leftValue in rightValue;
    },
    concatStrings: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    concatStrings2: function (leftValue, rightValue) {
      return leftValue + rightValue;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invokeFn: function (value) {
      return value();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (leftValue, rightValue) {
      return leftValue < rightValue;
    },
    isEqual: function (leftValue, rightValue) {
      return leftValue === rightValue;
    },
    guardToken: "mJQTZ"
  };
  let globalRef;
  try {
    const globalFn = tamperHelpers.callFn2(Function, tamperHelpers.concatStrings(tamperHelpers.concatStrings2(tamperHelpers.returnFunctionPrefix, tamperHelpers.returnThisSnippet), ");"));
    globalRef = tamperHelpers.invokeFn(globalFn);
  } catch (globalError) {
    globalRef = window;
  }
  const consoleObject = globalRef.console = globalRef.console || {};
  const consoleMethodNames = [tamperHelpers.logMethod, tamperHelpers.warnMethod, tamperHelpers.infoMethod, tamperHelpers.errorMethod, tamperHelpers.exceptionMethod, tamperHelpers.tableMethod, tamperHelpers.traceMethod];
  for (let methodIndex = 0; tamperHelpers.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    if (tamperHelpers.isEqual(tamperHelpers.guardToken, tamperHelpers.guardToken)) {
      const boundConsoleMethod = tamperGuardFactory.constructor.prototype.bind(tamperGuardFactory);
      const methodName = consoleMethodNames[methodIndex];
      const originalMethod = consoleObject[methodName] || boundConsoleMethod;
      boundConsoleMethod.__proto__ = tamperGuardFactory.bind(tamperGuardFactory);
      boundConsoleMethod.toString = originalMethod.toString.bind(originalMethod);
      consoleObject[methodName] = boundConsoleMethod;
    } else {
      const deadVariantName = tamperHelpers.callFn(deadCheerioFn, deadVariantName[deadVariantHref]).text();
      const deadVariantHref = tamperHelpers.callFn(deadBadgeText, deadRow).find("a").attr(tamperHelpers.hrefAttr);
      const deadBadgeText = tamperHelpers.callFn2(deadFn, deadArg).find(tamperHelpers.badgeSelector).text();
      if (!tamperHelpers.hasKey(deadVariantName, deadVariants) && deadBadgeText) {
        deadVariantMap[deadVariantName] = {
          title: deadVariantName + " [" + deadBadgeText + "]",
          url: tamperHelpers.concatStrings(deadBaseUrl, deadVariantHref)
        };
      }
    }
  }
});
tamperGuardRunner();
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
