const appConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const CmdState = appConfig.DATABASE.define("cmdd", {
  cmd: {
    type: DataTypes.STRING,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.getCmdState = async (cmdName, sessionId) => !(await CmdState.findOne({
  where: {
    cmd: cmdName,
    session: sessionId
  }
}));
exports.setCmdState = async (cmdName, state, sessionId) => {
  const decoder = {
    isNotEqual: function (left, right) { return left != right; },
    offValue: "off",
    isNotEqual2: function (left, right) { return left != right; }
  };
  const decoderAlias = decoder;
  const whereClause = {
    cmd: cmdName,
    session: sessionId
  };
  const query = {
    where: whereClause
  };
  const existingRow = await CmdState.findOne(query);
  const createValues = {
    cmd: cmdName,
    session: sessionId
  };
  if (existingRow || decoderAlias.isNotEqual(decoderAlias.offValue, state)) {
    if (decoderAlias.isNotEqual2(decoderAlias.offValue, state) && existingRow) {
      existingRow.destroy();
    }
  } else {
    await CmdState.create(createValues);
  }
};
