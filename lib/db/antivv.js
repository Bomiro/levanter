const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const AntiVv = appConfig.DATABASE.define("antivv", {
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  mode: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "off"
  },
  dest: {
    type: DataTypes.STRING
  },
  scope: {
    type: DataTypes.STRING
  },
  only: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ""
  },
  ignore: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ""
  }
});
const antiVvCache = new Map();
const splitCsvList = csvString => (csvString || "").split(",").map(item => item.trim()).filter(Boolean);
const normalizeAntiVvRow = row => ({
  mode: row.mode,
  dest: row.dest || null,
  scope: row.scope || null,
  only: splitCsvList(row.only),
  ignore: splitCsvList(row.ignore)
});
const getAntiVv = async (sessionId = "0") => {
  const decoder = {
    applyFn: function (fn, arg1) { return fn(arg1); },
    defaultMode: "off"
  };
  if (antiVvCache.has(sessionId)) {
    return antiVvCache.get(sessionId);
  }
  const sessionWhere = {
    session: sessionId
  };
  const query = {
    where: sessionWhere
  };
  const row = await AntiVv.findOne(query);
  const normalized = decoder.applyFn(normalizeAntiVvRow, row ? row.dataValues : {
    mode: decoder.defaultMode
  });
  antiVvCache.set(sessionId, normalized);
  return normalized;
};
const setAntiVv = async (settings, sessionId = "0") => {
  const decoder = {
    applyFn: function (fn, arg1) { return fn(arg1); }
  };
  const rawPatch = {
    ...settings
  };
  const patch = rawPatch;
  patch.only &&= patch.only.join(",");
  patch.ignore &&= patch.ignore.join(",");
  const sessionWhere = {
    session: sessionId
  };
  const query = {
    where: sessionWhere
  };
  const [row] = await AntiVv.findOrCreate(query);
  await row.update(patch);
  const normalized = decoder.applyFn(normalizeAntiVvRow, row.dataValues);
  antiVvCache.set(sessionId, normalized);
  return normalized;
};
exports.getAntiVv = getAntiVv;
exports.setAntiVv = setAntiVv;
