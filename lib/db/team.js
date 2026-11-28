(function () {
  const debugTrapTable = {
    generatorPattern: "function *\\( *\\)",
    debugInit: "init",
    concatFn: function (trapAddA, trapAddB) {
      return trapAddA + trapAddB;
    },
    callFn: function (trapCallFn, trapCallArg, trapCallArg2) {
      return trapCallFn(trapCallArg, trapCallArg2);
    }
  };
})();
const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const wortField = {
  type: DataTypes.STRING,
  allowNull: false
};
const wortColumns = {
  wort: wortField
};
const Wort = rootConfig.DATABASE.define("Wort", wortColumns);
exports.setWort = async function (wordToAdd) {
  const whereClause = {
    wort: wordToAdd
  };
  const queryOptions = {
    where: whereClause
  };
  const existingWords = await Wort.findAll(queryOptions);
  if (existingWords.length) {
    return;
  }
  const newWord = {
    wort: wordToAdd
  };
  return await Wort.create(newWord);
};
exports.delWort = async function (wordToDelete) {
  const delWordWhere = {
    wort: wordToDelete
  };
  const delWordOptions = {
    where: delWordWhere
  };
  const matchingWords = await Wort.findAll(delWordOptions);
  if (!matchingWords.length) {
    return;
  }
  return await matchingWords[0].destroy();
};
exports.getWorts = async function () {
  const allWordRows = await Wort.findAll({
    where: {}
  });
  const wordList = allWordRows.map(wordRow => wordRow.wort);
  return wordList;
};
const uidField = {
  type: DataTypes.STRING,
  allowNull: false
};
const reasonField = {
  type: DataTypes.TEXT,
  allowNull: false
};
const afkColumns = {
  uid: uidField,
  reason: reasonField
};
const Afk = rootConfig.DATABASE.define("afk", afkColumns);
exports.setAfk = async function (userId, afkReason) {
  const afkWhere = {
    uid: userId
  };
  const afkOptions = {
    where: afkWhere
  };
  const existingAfk = await Afk.findAll(afkOptions);
  if (existingAfk.length) {
    const afkUpdate = {
      uid: userId,
      reason: afkReason
    };
    return existingAfk[0].update(afkUpdate);
  }
  const afkCreate = {
    uid: userId,
    reason: afkReason
  };
  return await Afk.create(afkCreate);
};
exports.getAfk = async function () {
  const allAfkRows = await Afk.findAll({
    where: {}
  });
  return allAfkRows;
};
exports.delAfk = async function (userIdToDelete) {
  const delAfkWhere = {
    uid: userIdToDelete
  };
  const delAfkOptions = {
    where: delAfkWhere
  };
  const afkRows = await Afk.findAll(delAfkOptions);
  if (!afkRows.length) {
    return;
  }
  return await afkRows[0].destroy();
};
const gidField = {
  type: DataTypes.STRING,
  allowNull: false
};
const uidField2 = {
  type: DataTypes.STRING,
  allowNull: false
};
const wortField2 = {
  type: DataTypes.STRING,
  allowNull: false
};
const countField = {
  type: DataTypes.INTEGER,
  allowNull: false
};
const zahlenColumns = {
  gid: gidField,
  uid: uidField2,
  wort: wortField2,
  count: countField
};
const Zahlen = rootConfig.DATABASE.define("zahlen", zahlenColumns);
exports.setWortCount = async function (groupId, userId2, countedWord) {
  const countWhere = {
    gid: groupId,
    uid: userId2,
    wort: countedWord
  };
  const countOptions = {
    where: countWhere
  };
  const existingCounts = await Zahlen.findAll(countOptions);
  if (existingCounts.length) {
    return await existingCounts[0].update({
      gid: groupId,
      uid: userId2,
      wort: countedWord,
      count: existingCounts[0].count + 1
    });
  }
  const countCreate = {
    gid: groupId,
    uid: userId2,
    wort: countedWord,
    count: 1
  };
  return await Zahlen.create(countCreate);
};
exports.getWortCount = async function (wordFilter, groupFilter, userFilter) {
  if (!wordFilter) {
    const allWords = await exports.getWorts();
    const countsByWord = {};
    for (const eachWord of allWords) {
      const wordCounts = await exports.getWortCount(eachWord, groupFilter, userFilter);
      for (const countRow of wordCounts) {
        const rowWord = countRow.wort;
        if (!countsByWord[rowWord]) {
          countsByWord[rowWord] = {};
        }
        if (!countsByWord[rowWord][countRow.gid]) {
          countsByWord[rowWord][countRow.gid] = {};
        }
        countsByWord[rowWord][countRow.gid][countRow.uid] = countRow.count;
      }
    }
    return countsByWord;
  }
  const filterWhere = {
    wort: wordFilter
  };
  const filterWhereRef = filterWhere;
  if (groupFilter) {
    filterWhereRef.gid = groupFilter;
  }
  if (userFilter) {
    filterWhereRef.uid = userFilter;
  }
  const countQueryOptions = {
    where: filterWhereRef
  };
  const countRows = await Zahlen.findAll(countQueryOptions);
  return countRows;
};
exports.delWortCount = async function (delGroupFilter, delUserFilter, delWordFilter) {
  const fieldKeyTable = {
    gidKey: "gid"
  };
  const delCountWhere = {};
  if (delGroupFilter) {
    delCountWhere[fieldKeyTable.gidKey] = delGroupFilter;
  }
  if (delUserFilter) {
    delCountWhere.uid = delUserFilter;
  }
  if (delWordFilter) {
    delCountWhere.wort = delWordFilter;
  }
  const delCountOptions = {
    where: delCountWhere
  };
  const rowsToDelete = await Zahlen.findAll(delCountOptions);
  if (!rowsToDelete.length) {
    return;
  }
  for (const rowToDelete of rowsToDelete) {
    await rowToDelete.destroy();
  }
};
function debuggerTrap(trapArg) {
  const trapTable = {
    stringType: "string",
    infiniteLoop: "while (true) {}",
    concatFn2: function (trapFn, trapArg2) {
      return trapFn + trapArg2;
    },
    isEqual: function (trapVal, trapVal2) {
      return trapVal === trapVal2;
    },
    moduloFn: function (trapNum, trapDivisor) {
      return trapNum % trapDivisor;
    },
    debugPrefix: "debu",
    debugSuffix: "gger",
    callFn2: function (trapFn2, trapArg3) {
      return trapFn2(trapArg3);
    }
  };
  function trapRecurse(trapCounter) {
    if (typeof trapCounter === trapTable.stringType) {
      return function (trapCallback) {}.constructor(trapTable.infiniteLoop).apply("counter");
    } else if (trapTable.concatFn2("", trapCounter / trapCounter).length !== 1 || trapTable.isEqual(trapTable.moduloFn(trapCounter, 20), 0)) {
      (function () {
        return true;
      }).constructor(trapTable.concatFn2(trapTable.debugPrefix, "gger")).call("action");
    } else {
      (function () {
        return false;
      }).constructor("debu" + trapTable.debugSuffix).apply("stateObject");
    }
    trapTable.callFn2(trapRecurse, ++trapCounter);
  }
  try {
    if (trapArg) {
      return trapRecurse;
    } else {
      trapRecurse(0);
    }
  } catch (trapError) {}
}
