const antiDebugFactory = function () {
  const guardTable = {
    isEqual: function (session, whereClause) {
      return session === whereClause;
    },
    decoyStringA: "bwuRq",
    decoyStringB: "bBfzF",
    decoyStringC: "ZSZlI",
    decoyStringD: "XudjP"
  };
  const jid = guardTable;
  let chat = true;
  return function (session, whereClause) {
    if (jid.isEqual(jid.decoyStringC, jid.decoyStringD)) {
      jid = chat;
    } else {
      const maxWarns = chat ? function () {
        if (jid.isEqual(jid.decoyStringA, jid.decoyStringB)) {
          const boundFn = delta.constructor.prototype.bind(boundFn);
          const helpers = helpers[whereFilter];
          const whereFilter = findOptions[helpers] || boundFn;
          boundFn.__proto__ = warnRow.bind(callTarget);
          boundFn.toString = whereFilter.toString.bind(whereFilter);
          value[helpers] = boundFn;
        } else if (whereClause) {
          const boundFn = whereClause.apply(session, arguments);
          whereClause = null;
          return boundFn;
        }
      } : function () {};
      chat = false;
      return maxWarns;
    }
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const jid = {
    stackPattern: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(jid.stackPattern).toString().constructor(antiDebugGuard).search(jid.stackPattern);
});
antiDebugGuard();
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
