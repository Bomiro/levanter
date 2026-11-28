const createSelfDefendingGuard = function () {
  const guardStringTable = {
    strictEqual: function (firstValue, secondValue) {
      return firstValue === secondValue;
    },
    checkValueA: "JwikD",
    checkValueB: "wzfZC"
  };
  const stringTable = guardStringTable;
  let isFirstCall = true;
  return function (context, guardFn) {
    const guardExecutor = isFirstCall ? function () {
      if (guardFn) {
        if (stringTable.strictEqual(stringTable.checkValueA, stringTable.checkValueB)) {
          if (context) {
            const guardResult = guardResult.apply(r, arguments);
            s = null;
            return guardResult;
          }
        } else {
          const guardResult = guardFn.apply(context, arguments);
          guardFn = null;
          return guardResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardExecutor;
  };
}();
const tamperGuard = createSelfDefendingGuard(this, function () {
  const patternTable = {
    functionSourcePattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(patternTable.functionSourcePattern).toString().constructor(tamperGuard).search(patternTable.functionSourcePattern);
});
tamperGuard();
const nodeWebpmux = require("node-webpmux");
const extractExif = async media => {
  const exifStringTable = {
    packIdKey: "sticker-pack-id",
    packNameKey: "sticker-pack-name",
    packPublisherKey: "sticker-pack-publisher",
    stringsDiffer: function (firstValue, secondValue) {
      return firstValue !== secondValue;
    },
    checkValueA: "UBhdn",
    checkValueB: "HSHwT"
  };
  const keyTable = exifStringTable;
  try {
    const webpImage = new nodeWebpmux.Image();
    await webpImage.load(media);
    if (!webpImage.exif?.length) {
      return null;
    }
    const exifJsonMatch = webpImage.exif.toString().match(/{.*}/s);
    if (!exifJsonMatch) {
      return null;
    }
    const exifData = JSON.parse(exifJsonMatch[0]);
    return {
      packId: exifData?.[keyTable.packIdKey] || "",
      packname: exifData?.[keyTable.packNameKey] || "",
      author: exifData?.[keyTable.packPublisherKey] || "",
      emojis: exifData?.emojis?.length ? exifData.emojis.join(", ") : ""
    };
  } catch {
    if (keyTable.stringsDiffer(keyTable.checkValueA, keyTable.checkValueB)) {
      return null;
    } else {
      const fallbackResult = keyTable.apply(m, arguments);
      n = null;
      return fallbackResult;
    }
  }
};
exports.extractExif = extractExif;
