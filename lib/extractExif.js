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
