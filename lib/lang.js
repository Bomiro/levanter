const fsExtra = require("fs-extra");
const pathModule = require("path");
const langCode = process.env.BOT_LANG || "en";
const defaultLangPath = pathModule.join(__dirname, "..", "lang", "en.json");
const selectedLangPath = pathModule.join(__dirname, "..", "lang", langCode + ".json");
const langFilePath = fsExtra.existsSync(selectedLangPath) ? selectedLangPath : defaultLangPath;
module.exports = require(langFilePath);
