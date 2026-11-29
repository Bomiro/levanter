const {
  DataTypes: DataTypes
} = require("sequelize");
const rootConfig = require("../../config");
const Plugin = rootConfig.DATABASE.define("Plugin", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "compositeIndex"
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0",
    unique: "compositeIndex"
  }
});
exports.setPlugin = async function (pluginName, pluginUrl, sessionId) {
  const whereClause = {
    name: pluginName,
    session: sessionId
  };
  const queryOptions = {
    where: whereClause
  };
  const pluginRow = await Plugin.findOne(queryOptions);
  const pluginData = {
    name: pluginName,
    url: pluginUrl,
    session: sessionId
  };
  const pluginCreate = {
    name: pluginName,
    url: pluginUrl,
    session: sessionId
  };
  if (pluginRow) {
    return await pluginRow.update(pluginData);
  } else {
    return await Plugin.create(pluginCreate);
  }
};
exports.delPlugin = async function (pluginName, sessionId) {
  const helpers = {
    callFn: function (whereClause, guardInnerRef) {
      return whereClause(guardInnerRef);
    },
    concatFn: function (whereClause, guardInnerRef) {
      return whereClause + guardInnerRef;
    },
    concatFn2: function (whereClause, guardInnerRef) {
      return whereClause + guardInnerRef;
    },
    returnPrefix: "return (function() ",
    returnSuffix: "{}.constructor(\"return this\")( )",
    isEqual: function (whereClause, guardInnerRef) {
      return whereClause === guardInnerRef;
    },
    decoyA: "goxTm",
    decoyB: "FGglQ"
  };
  if (pluginName) {
    if (helpers.isEqual(helpers.decoyA, helpers.decoyB)) {
      let guardInnerRef;
      try {
        guardInnerRef = deadRef.callFn(pluginName, deadRef.concatFn(deadRef.concatFn2(deadRef.returnPrefix, deadRef.returnSuffix), ");"))();
      } catch (queryOptions) {
        guardInnerRef = helpers;
      }
      return guardInnerRef;
    } else {
      const guardInnerRef = {
        name: pluginName,
        session: sessionId
      };
      const queryOptions = {
        where: guardInnerRef
      };
      const pluginRow = await Plugin.findOne(queryOptions);
      return !!pluginRow && (await pluginRow.destroy(), true);
    }
  }
  {
    const pluginData = {
      session: sessionId
    };
    const pluginCreate = {
      where: pluginData
    };
    const pluginRows = await Plugin.findAll(pluginCreate);
    for (const pluginEntry of pluginRows) {
      await pluginEntry.destroy();
    }
  }
};
exports.getPlugin = async function (sessionId, pluginName) {
  if (pluginName) {
    const nameWhere = {
      name: pluginName,
      session: sessionId
    };
    const nameQuery = {
      where: nameWhere
    };
    const pluginRow = await Plugin.findOne(nameQuery);
    return !!pluginRow && pluginRow.dataValues;
  }
  const sessionWhere = {
    session: sessionId
  };
  const sessionQuery = {
    where: sessionWhere
  };
  const pluginRows = await Plugin.findAll(sessionQuery);
  let pluginList = [];
  pluginRows.map(pluginEntry => {
    const pluginInfo = {
      name: pluginEntry.dataValues.name,
      url: pluginEntry.dataValues.url
    };
    pluginList.push(pluginInfo);
  });
  return pluginList;
};
