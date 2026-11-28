const {
  DataTypes: DataTypes,
  Op: Op
} = require("sequelize");
const appConfig = require("../../config");
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const Budget = appConfig.DATABASE.define("budget", {
  uid: {
    allowNull: false,
    type: DataTypes.STRING
  },
  year: {
    allowNull: false,
    type: DataTypes.STRING
  },
  month: {
    allowNull: false,
    type: DataTypes.STRING
  },
  day: {
    allowNull: false,
    type: DataTypes.STRING
  },
  type: {
    allowNull: false,
    type: DataTypes.STRING
  },
  amount: {
    allowNull: false,
    type: DataTypes.FLOAT
  },
  category: {
    allowNull: false,
    type: DataTypes.STRING
  },
  remark: {
    allowNull: false,
    type: DataTypes.TEXT
  }
});
let amountColumnMigrated = false;
async function ensureAmountColumnFloat() {
  const decoder = {
    isNotEqual: function (left, right) { return left !== right; },
    markerA: "Dkfza",
    markerB: "CEWhY",
    tableName: "budgets",
    isNotEqual2: function (left, right) { return left !== right; },
    floatType: "FLOAT",
    isNotEqual3: function (left, right) { return left !== right; },
    realType: "REAL",
    doubleType: "DOUBLE PRECISION",
    amountColumn: "amount"
  };
  const decoderAlias = decoder;
  if (!amountColumnMigrated) {
    if (decoderAlias.isNotEqual(decoderAlias.markerA, decoderAlias.markerB)) {
      amountColumnMigrated = true;
      try {
        const queryInterface = appConfig.DATABASE.getQueryInterface();
        const tableDescription = await queryInterface.describeTable(decoderAlias.tableName);
        const columnDef = {
          type: DataTypes.FLOAT,
          allowNull: false
        };
        if (tableDescription.amount && decoderAlias.isNotEqual2(decoderAlias.floatType, tableDescription.amount.type) && decoderAlias.isNotEqual3(decoderAlias.realType, tableDescription.amount.type) && decoderAlias.isNotEqual2(decoderAlias.doubleType, tableDescription.amount.type)) {
          await queryInterface.changeColumn(decoderAlias.tableName, decoderAlias.amountColumn, columnDef);
        }
      } catch (error) {}
    } else if (queryInterface) {
      const deadResult = deadFn.apply(deadArg, arguments);
      deadValue = null;
      return deadResult;
    }
  }
}
async function sumMonthlyBudget(uid, type) {
  const now = new Date();
  const monthName = monthNames[now.getMonth()];
  const year = now.getFullYear();
  const rows = await Budget.findAll({
    where: {
      uid: uid,
      type: type,
      month: monthName,
      year: year
    }
  });
  let total = 0;
  for (const row of rows) {
    total += row.amount;
  }
  return total;
}
Budget.afterSync(ensureAmountColumnFloat);
exports.detBudget = async function (uid, entryId) {
  const whereClause = {
    uid: uid,
    id: entryId
  };
  const query = {
    where: whereClause
  };
  const rows = await Budget.findAll(query);
  return !!rows.length && (await rows[0].destroy(), true);
};
exports.setBudget = async function (uid, type, category, amount, remark, month, year) {
  const decoder = {
    nullishDefault: function (left, right) { return left ?? right; },
    callFn: function (fn, arg1, arg2) { return fn(arg1, arg2); }
  };
  remark = decoder.nullishDefault(remark, "");
  const now = new Date();
  const day = now.getDate();
  const monthName = month ?? monthNames[now.getMonth()];
  const yearValue = year ?? now.getFullYear();
  const newEntry = {
    uid: uid,
    year: yearValue,
    category: category,
    month: monthName,
    type: type,
    amount: amount,
    day: day,
    remark: remark
  };
  await Budget.create(newEntry);
  return await decoder.callFn(sumMonthlyBudget, uid, type);
};
exports.getBudget = async function (uid, month, type, year, range) {
  const decoder = {
    isNotEqual: function (left, right) { return left != right; },
    add: function (left, right) { return left + right; },
    isEqual: function (left, right) { return left == right; },
    isAtLeast: function (left, right) { return left >= right; },
    isEqual2: function (left, right) { return left == right; },
    isAtMost: function (left, right) { return left <= right; },
    isGreater: function (left, right) { return left > right; },
    isNotEqual2: function (left, right) { return left != right; },
    isEqual3: function (left, right) { return left == right; },
    and: function (left, right) { return left && right; },
    or: function (left, right) { return left || right; },
    concat: function (left, right) { return left + right; },
    isGreater2: function (left, right) { return left > right; },
    subtract: function (left, right) { return left - right; },
    isStrictNotEqual: function (left, right) { return left !== right; },
    markerA: "ZxjWv",
    isEqual4: function (left, right) { return left == right; },
    isLess: function (left, right) { return left < right; }
  };
  const decoderAlias = decoder;
  const whereClause = {};
  if (uid) {
    whereClause.uid = uid;
  }
  if (range) {
    const [fromDay, fromMonth, fromYear] = range.from.split(" ");
    const [toDay, toMonth, toYear] = range.to.split(" ");
    const fromMonthName = decoderAlias.concat(fromMonth.charAt(0).toUpperCase(), fromMonth.slice(1));
    const toMonthName = decoderAlias.concat(toMonth.charAt(0).toUpperCase(), toMonth.slice(1));
    const fromMonthIndex = monthNames.indexOf(fromMonthName);
    const toMonthIndex = monthNames.indexOf(toMonthName);
    let monthSpan = decoderAlias.isGreater2(fromMonthIndex, toMonthIndex) ? decoderAlias.subtract(fromMonthIndex, toMonthIndex) : decoderAlias.subtract(toMonthIndex, fromMonthIndex);
    const monthSpanCopy = monthSpan;
    if (decoderAlias.isGreater(monthSpan, 1)) {
      if (decoderAlias.isStrictNotEqual(decoderAlias.markerA, decoderAlias.markerA)) {
        let monthCursor = query;
        const months = [];
        while (decoderAlias.isNotEqual(monthCursor, decoderAlias.add(rows, 1))) {
          const monthName2 = year[monthCursor];
          if (monthName2) {
            months.push(monthName2);
            monthCursor++;
            range--;
          } else {
            monthCursor = 0;
          }
        }
        const monthFilter = {
          [type.or]: months
        };
        month.month = monthFilter;
      } else {
        let monthCursor = fromMonthIndex;
        const months = [];
        while (decoderAlias.isNotEqual2(monthCursor, decoderAlias.concat(toMonthIndex, 1))) {
          const monthName2 = monthNames[monthCursor];
          if (monthName2) {
            months.push(monthName2);
            monthCursor++;
            monthSpan--;
          } else {
            monthCursor = 0;
          }
        }
        const monthFilter = {
          [Op.or]: months
        };
        whereClause.month = monthFilter;
      }
    } else {
      whereClause.month = decoderAlias.isEqual3(fromMonthName, toMonthName) ? fromMonthName : {
        [Op.or]: [fromMonthName, toMonthName]
      };
    }
    whereClause.year = decoderAlias.isEqual4(fromYear, toYear) ? toYear : {
      [Op.or]: [fromYear, toYear]
    };
    const rangeQuery = {
      where: whereClause
    };
    const rows = await Budget.findAll(rangeQuery);
    if (decoderAlias.isLess(rows.length, 1)) {
      return [];
    } else {
      return rows.filter(function (entry) {
        const isFromMonthAndDay = decoderAlias.isEqual(entry.month, fromMonthName) && decoderAlias.isAtLeast(entry.day, fromDay);
        const isToMonthAndDay = decoderAlias.isEqual2(entry.month, toMonthName) && decoderAlias.isAtMost(entry.day, toDay);
        if (decoderAlias.isGreater(monthSpanCopy, 1)) {
          return decoderAlias.isNotEqual2(entry.month, fromMonthName) && decoderAlias.isNotEqual(entry.month, toMonthName);
        } else if (decoderAlias.isEqual3(fromMonthName, toMonthName)) {
          return decoderAlias.and(isFromMonthAndDay, isToMonthAndDay);
        } else {
          return decoderAlias.or(isFromMonthAndDay, isToMonthAndDay);
        }
      });
    }
  }
  if (month) {
    whereClause.month = month;
  }
  if (type) {
    whereClause.type = type;
  }
  if (year) {
    whereClause.year = year;
  }
  const query = {
    where: whereClause
  };
  return await Budget.findAll(query);
};
