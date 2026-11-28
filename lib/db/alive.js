const {
  DataTypes: DataTypes
} = require("sequelize");
const appConfig = require("../../config");
const Alive = appConfig.DATABASE.define("alive", {
  url: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "false"
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ext: {
    type: DataTypes.STRING,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.getAlive = async function (sessionId) {
  const whereClause = {
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const row = await Alive.findOne(query);
  return !!row && row.dataValues;
};
exports.setAlive = async function (url = "false", message = "```Hey I'm Here``` 🥰\nuptime : #uptime\nYou can change this by .alive your message", type = "text", ext = "null", sessionId) {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "rWQZM",
    markerB: "Grzxj"
  };
  const decoderAlias = decoder;
  try {
    if (decoderAlias.isNotEqual(decoderAlias.markerA, decoderAlias.markerB)) {
      const whereClause = {
        session: sessionId
      };
      const query = {
        where: whereClause
      };
      const existingRow = await Alive.findOne(query);
      const updateValues = {
        url: url,
        message: message,
        type: type,
        ext: ext,
        session: sessionId
      };
      const createValues = {
        url: url,
        message: message,
        type: type,
        ext: ext,
        session: sessionId
      };
      if (existingRow) {
        return await existingRow.update(updateValues);
      } else {
        return await Alive.create(createValues);
      }
    } else if (deadCondition) {
      const error = message.apply(type, arguments);
      ext = null;
      return error;
    }
  } catch (error) {}
};
