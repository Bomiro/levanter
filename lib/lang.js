const L = require("fs-extra");
const M = require("path");
const N = process.env.BOT_LANG || "en";
const O = M.join(__dirname, "..", "lang", "en.json");
const P = M.join(__dirname, "..", "lang", N + ".json");
const Q = L.existsSync(P) ? P : O;
module.exports = require(Q);
