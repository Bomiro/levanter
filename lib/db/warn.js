const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Warn = rootConfig.DATABASE.define("warn", {
  jid: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  chat: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  count: {
    type: DataTypes.INTEGER
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
exports.getWarnCount = async (jid, chat, session) => {
  const whereClause = {
    jid: jid,
    chat: chat,
    session: session
  };
  const queryOptions = {
    where: whereClause
  };
  const warnRow = await Warn.findOne(queryOptions);
  return !!warnRow && warnRow.count;
};
exports.setWarn = async (jid, chat, session, maxWarns, delta = 1) => {
  const helpers = {
    callFn: function (callTarget, value) {
      return callTarget(value);
    },
    isAtLeast: function (value, amount) {
      return value >= amount;
    },
    subtract: function (value, amount) {
      return value - amount;
    },
    add: function (value, amount) {
      return value + amount;
    }
  };
  const whereFilter = {
    jid: jid,
    chat: chat,
    session: session
  };
  const findOptions = {
    where: whereFilter
  };
  const warnRow = await Warn.findOne(findOptions);
  if (warnRow) {
    delta = helpers.callFn(isNaN, delta) ? 1 : delta;
    if (helpers.isAtLeast(helpers.subtract(maxWarns, delta = Math.max(helpers.add(warnRow.count, delta), 0)), 0)) {
      await warnRow.update({
        count: delta,
        session: session
      });
    }
    return delta;
  } else {
    await Warn.create({
      jid: jid,
      chat: chat,
      count: 1,
      session: session
    });
    return 1;
  }
};
exports.deleteWarn = async (jid, chat, session) => {
  const whereClause = {
    jid: jid,
    chat: chat,
    session: session
  };
  const queryOptions = {
    where: whereClause
  };
  await Warn.destroy(queryOptions);
};
