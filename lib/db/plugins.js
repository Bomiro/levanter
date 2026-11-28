const antiDebugFactory = function () {
  const guardTable = {
    stackPattern: "(((.+)+)+)+$",
    eIsEqual: function (pluginName, pluginUrl) {
      return pluginName === pluginUrl;
    },
    eDecoyA: "uckei",
    eDecoyB: "eeWzS",
    eIsNotEqual: function (pluginName, pluginUrl) {
      return pluginName !== pluginUrl;
    },
    eDecoyC: "grPqN",
    eDecoyD: "zlElM",
    eDecoyE: "QLSjo"
  };
  const guardAlias = guardTable;
  let guardArmed = true;
  return function (pluginName, pluginUrl) {
    const sessionId = {
      stackPatternRef: guardAlias.stackPattern,
      eIsEqualFn: function (whereClause, guardInner) {
        return guardAlias.eIsEqual(whereClause, guardInner);
      },
      eDecoyRefA: guardAlias.eDecoyA,
      eDecoyRefB: guardAlias.eDecoyB,
      eIsNotEqualFn: function (whereClause, guardInner) {
        return guardAlias.eIsNotEqual(whereClause, guardInner);
      },
      eDecoyRefC: guardAlias.eDecoyC,
      eDecoyRefD: guardAlias.eDecoyD
    };
    if (guardAlias.eIsEqual(guardAlias.eDecoyE, guardAlias.eDecoyE)) {
      const whereClause = guardArmed ? function () {
        const guardInner = {
          stackPatternRef2: sessionId.stackPatternRef
        };
        const guardInnerRef = guardInner;
        if (sessionId.eIsEqualFn(sessionId.eDecoyRefA, sessionId.eDecoyRefB)) {
          const pluginRow = {
            name: pluginName.dataValues.name,
            url: pluginUrl.dataValues.url
          };
          guardArmed.push(pluginRow);
        } else if (pluginUrl) {
          if (sessionId.eIsNotEqualFn(sessionId.eDecoyRefC, sessionId.eDecoyRefD)) {
            const pluginRow = pluginUrl.apply(pluginName, arguments);
            pluginUrl = null;
            return pluginRow;
          } else {
            return guardAlias.toString().search(guardInnerRef.stackPatternRef2).toString().constructor(guardArmed).search(guardInnerRef.stackPatternRef2);
          }
        }
      } : function () {};
      guardArmed = false;
      return whereClause;
    } else {
      const guardInnerRef = sessionId ? function () {
        if (guardInnerRef) {
          const deadResult = pluginInfo.apply(deadCtx, arguments);
          deadFlag = null;
          return deadResult;
        }
      } : function () {};
      pluginRow = false;
      return guardInnerRef;
    }
  };
}();
const antiDebugGuard = antiDebugFactory(this, function () {
  const guardAlias = {
    stackPattern2: "(((.+)+)+)+$"
  };
  return antiDebugGuard.toString().search(guardAlias.stackPattern2).toString().constructor(antiDebugGuard).search(guardAlias.stackPattern2);
});
antiDebugGuard();
const consoleGuardFactory = function () {
  const guardTable = {
    gIsEqual: function (pluginName, pluginUrl) {
      return pluginName === pluginUrl;
    },
    gDecoyA: "XxzXK"
  };
  const guardAlias = guardTable;
  let guardArmed = true;
  return function (pluginName, pluginUrl) {
    const sessionId = {
      gIsEqualFn: function (guardInner, guardInnerRef) {
        return guardAlias.gIsEqual(guardInner, guardInnerRef);
      },
      gDecoyRef: guardAlias.gDecoyA
    };
    const whereClause = guardArmed ? function () {
      if (pluginUrl) {
        if (sessionId.gIsEqualFn(sessionId.gDecoyRef, sessionId.gDecoyRef)) {
          const guardInner = pluginUrl.apply(pluginName, arguments);
          pluginUrl = null;
          return guardInner;
        } else if (pluginName) {
          const queryOptions = guardInner.apply(guardInnerRef, arguments);
          queryOptions = null;
          return queryOptions;
        }
      }
    } : function () {};
    guardArmed = false;
    return whereClause;
  };
}();
const consoleGuard = consoleGuardFactory(this, function () {
  const consoleGuardTable = {
    hIsNotEqual: function (pluginUrl, sessionId) {
      return pluginUrl !== sessionId;
    },
    hDecoyA: "FqhTF",
    hIsEqual: function (pluginUrl, sessionId) {
      return pluginUrl === sessionId;
    },
    hDecoyB: "RCxuI",
    hDecoyC: "YNeWA",
    hCallFn: function (pluginUrl, sessionId) {
      return pluginUrl(sessionId);
    },
    hConcat: function (pluginUrl, sessionId) {
      return pluginUrl + sessionId;
    },
    hConcat2: function (pluginUrl, sessionId) {
      return pluginUrl + sessionId;
    },
    hReturnPrefix: "return (function() ",
    hReturnSuffix: "{}.constructor(\"return this\")( )",
    hDecoyD: "uAXor",
    hInvoke: function (pluginUrl) {
      return pluginUrl();
    },
    consoleLog: "log",
    consoleWarn: "warn",
    consoleInfo: "info",
    consoleError: "error",
    consoleException: "exception",
    consoleTable: "table",
    consoleTrace: "trace",
    hLessThan: function (pluginUrl, sessionId) {
      return pluginUrl < sessionId;
    },
    hIsNotEqual2: function (pluginUrl, sessionId) {
      return pluginUrl !== sessionId;
    },
    hDecoyE: "vldxO",
    hDecoyF: "vDnUI"
  };
  const guardTable = function () {
    if (consoleGuardTable.hIsNotEqual(consoleGuardTable.hDecoyA, consoleGuardTable.hDecoyA)) {
      guardAlias = guardArmed;
    } else {
      let sessionId;
      try {
        if (consoleGuardTable.hIsEqual(consoleGuardTable.hDecoyB, consoleGuardTable.hDecoyC)) {
          const guardInner = guardInner.constructor.prototype.bind(guardInnerRef);
          const guardInnerRef = queryOptions[pluginRow];
          const queryOptions = pluginData[guardInnerRef] || guardInner;
          guardInner.__proto__ = pluginCreate.bind(pluginRows);
          guardInner.toString = queryOptions.toString.bind(queryOptions);
          pluginEntry[guardInnerRef] = guardInner;
        } else {
          sessionId = consoleGuardTable.hCallFn(Function, consoleGuardTable.hConcat(consoleGuardTable.hConcat2(consoleGuardTable.hReturnPrefix, consoleGuardTable.hReturnSuffix), ");"))();
        }
      } catch (guardInner) {
        if (consoleGuardTable.hIsNotEqual(consoleGuardTable.hDecoyD, consoleGuardTable.hDecoyD)) {
          const queryOptions = sessionId ? function () {
            if (queryOptions) {
              const deadResult = pluginInfo.apply(deadCtx, arguments);
              deadFlag = null;
              return deadResult;
            }
          } : function () {};
          pluginRow = false;
          return queryOptions;
        } else {
          sessionId = window;
        }
      }
      return sessionId;
    }
  };
  const guardAlias = consoleGuardTable.hInvoke(guardTable);
  const guardArmed = guardAlias.console = guardAlias.console || {};
  const pluginName = [consoleGuardTable.consoleLog, consoleGuardTable.consoleWarn, consoleGuardTable.consoleInfo, consoleGuardTable.consoleError, consoleGuardTable.consoleException, consoleGuardTable.consoleTable, consoleGuardTable.consoleTrace];
  for (let pluginUrl = 0; consoleGuardTable.hLessThan(pluginUrl, pluginName.length); pluginUrl++) {
    if (consoleGuardTable.hIsNotEqual2(consoleGuardTable.hDecoyE, consoleGuardTable.hDecoyF)) {
      const sessionId = consoleGuardFactory.constructor.prototype.bind(consoleGuardFactory);
      const whereClause = pluginName[pluginUrl];
      const guardInner = guardArmed[whereClause] || sessionId;
      sessionId.__proto__ = consoleGuardFactory.bind(consoleGuardFactory);
      sessionId.toString = guardInner.toString.bind(guardInner);
      guardArmed[whereClause] = sessionId;
    } else if (pluginName) {
      const queryOptions = guardInner.apply(guardInnerRef, arguments);
      queryOptions = null;
      return queryOptions;
    }
  }
});
consoleGuard();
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
