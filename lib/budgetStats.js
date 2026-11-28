const createTamperGuard = function () {
  const guardTable = {
    functionToStringPattern: "(((.+)+)+)+$",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    sentinelA: "NjybQ",
    isEqual: function (left, right) {
      return left === right;
    },
    sentinelB: "XSygR"
  };
  const table = guardTable;
  let isFirstCall = true;
  return function (context, callback) {
    const guardChecks = {
      toStringPattern: table.functionToStringPattern,
      notEqual: function (left, right) {
        return table.isNotEqual(left, right);
      },
      sentinelA: table.sentinelA,
      equal: function (left, right) {
        return table.isEqual(left, right);
      },
      sentinelB: table.sentinelB
    };
    const guardedFunction = isFirstCall ? function () {
      const patternHolder = {
        pattern: guardChecks.toStringPattern
      };
      const patternHolderAlias = patternHolder;
      if (guardChecks.notEqual(guardChecks.sentinelA, guardChecks.sentinelA)) {
        return table.toString().search(patternHolderAlias.pattern).toString().constructor(isFirstCall).search(patternHolderAlias.pattern);
      } else if (callback) {
        if (guardChecks.equal(guardChecks.sentinelB, guardChecks.sentinelB)) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        } else if (context) {
          const fallbackResult = patternHolder.apply(patternHolderAlias, arguments);
          discardedResult = null;
          return fallbackResult;
        }
      }
    } : function () {};
    isFirstCall = false;
    return guardedFunction;
  };
}();
const tamperGuard = createTamperGuard(this, function () {
  const patternTable = {
    toStringPattern: "(((.+)+)+)+$"
  };
  return tamperGuard.toString().search(patternTable.toStringPattern).toString().constructor(tamperGuard).search(patternTable.toStringPattern);
});
tamperGuard();
const createConsoleGuard = function () {
  const guardTable = {
    isNotEqual: function (left, right) {
      return left !== right;
    },
    sentinelA: "pQBdW",
    isEqual: function (left, right) {
      return left === right;
    },
    incomeType: "income",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    defaultCategory: "other",
    sentinelB: "vUhOx"
  };
  const table = guardTable;
  let isFirstCall = true;
  return function (context, callback) {
    const guardChecks = {
      isEqual: function (left, right) {
        return table.isEqual(left, right);
      },
      incomeType: table.incomeType,
      isStrictEqual: function (left, right) {
        return table.isStrictEqual(left, right);
      },
      defaultCategory: table.defaultCategory
    };
    if (table.isEqual(table.sentinelB, table.sentinelB)) {
      const guardedFunction = isFirstCall ? function () {
        if (table.isNotEqual(table.sentinelA, table.sentinelA)) {
          table = isFirstCall;
        } else if (callback) {
          const callbackResult = callback.apply(context, arguments);
          callback = null;
          return callbackResult;
        }
      } : function () {};
      isFirstCall = false;
      return guardedFunction;
    } else {
      // Dead decoy branch (condition above is always true): never executes.
      // Its identifiers are renamed by analogy with the real compute logic below.
      const entrySign = guardChecks.isEqual(guardChecks.incomeType, decoyEntryForSign.type) ? "+" : "-";
      if (guardChecks.isStrictEqual(guardChecks.incomeType, decoyEntryForTotal.type)) {
        decoyTotalIncome += decoyIncomeEntry.amount;
      } else {
        decoyTotalExpense += decoyExpenseEntry.amount;
      }
      const decoyCategory = decoyEntryForCategory.category || guardChecks.defaultCategory;
      if (!decoyCategoryTotals[decoyCategory]) {
        decoyCategoryTotalsWrite[decoyCategory] = {
          income: 0,
          expense: 0
        };
      }
      decoyCategoryTotalsUpdate[decoyCategory][decoyEntryForType.type] += decoyAmountEntry.amount;
      const decoyDayKey = decoyDayEntry.day + " " + decoyMonthEntry.month + " " + decoyYearEntry.year;
      if (!decoyDailyTotals[decoyDayKey]) {
        decoyDailyTotalsInit[decoyDayKey] = {
          income: 0,
          expense: 0
        };
      }
      decoyDailyTotalsUpdate[decoyDayKey][decoyDailyEntryForType.type] += decoyDailyAmountEntry.amount;
      decoyRows.push(["" + decoyRowEntry.id, decoyRowDay.day + " " + decoyRowMonth.month + " " + decoyRowYear.year, decoyRowCategoryEntry.category + " " + (decoyRowRemarkEntry.remark ? "(" + decoyRowRemarkValue.remark + ")" : ""), "" + entrySign + decoyRowAmountEntry.amount]);
    }
  };
}();
const consoleGuard = createConsoleGuard(this, function () {
  const consoleGuardTable = {
    isEqual: function (left, right) {
      return left === right;
    },
    incomeType: "income",
    defaultCategory: "other",
    subtract: function (left, right) {
      return left - right;
    },
    divide: function (left, right) {
      return left / right;
    },
    divideBy: function (left, right) {
      return left / right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    multiply: function (left, right) {
      return left * right;
    },
    divideForRate: function (left, right) {
      return left / right;
    },
    callFunction: function (fn, arg) {
      return fn(arg);
    },
    concat: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    decoySentinelA: "RzNGZ",
    decoySentinelB: "CaUCZ",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    globalSentinelA: "Pvcds",
    globalSentinelB: "XKBbB",
    invokeFunction: function (fn, arg) {
      return fn(arg);
    },
    addStrings: function (left, right) {
      return left + right;
    },
    isNotEqualAlt: function (left, right) {
      return left !== right;
    },
    windowSentinelA: "EOWel",
    windowSentinelB: "EDyPg",
    invoke: function (fn) {
      return fn();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (left, right) {
      return left < right;
    }
  };
  const getGlobalObject = function () {
    if (consoleGuardTable.isEqual(consoleGuardTable.decoySentinelA, consoleGuardTable.decoySentinelB)) {
      // Dead decoy branch (sentinels never equal): a garbled copy of the
      // compute logic below. Never executes; renamed by analogy with it.
      // NOTE: in the original, the day-count variable is also (mis)used as
      // the Object/Math helper (decoyDayCount.keys, totalIncome.round, ...);
      // that garbling is preserved as-is.
      let totalIncome = 0;
      let totalExpense = 0;
      const totalsByCategory = {};
      const totalsByDay = {};
      const rows = [];
      for (const entry of decoyBudgetData) {
        const sign = consoleGuardTable.isEqual(consoleGuardTable.incomeType, entry.type) ? "+" : "-";
        if (consoleGuardTable.isEqual(consoleGuardTable.incomeType, entry.type)) {
          totalIncome += entry.amount;
        } else {
          totalExpense += entry.amount;
        }
        const category = entry.category || consoleGuardTable.defaultCategory;
        totalsByCategory[category] ||= {
          income: 0,
          expense: 0
        };
        totalsByCategory[category][entry.type] += entry.amount;
        const dayKey = entry.day + " " + entry.month + " " + entry.year;
        totalsByDay[dayKey] ||= {
          income: 0,
          expense: 0
        };
        totalsByDay[dayKey][entry.type] += entry.amount;
        rows.push(["" + entry.id, entry.day + " " + entry.month + " " + entry.year, entry.category + " " + (entry.remark ? "(" + entry.remark + ")" : ""), "" + sign + entry.amount]);
      }
      const netEarn = consoleGuardTable.subtract(totalIncome, totalExpense);
      const decoyDayCount = decoyDayCount.keys(totalsByDay).length || 1;
      const dailyAvgExpense = totalIncome.round(consoleGuardTable.divide(totalExpense, decoyDayCount));
      const dailyAvgIncome = topExpenseCategories.round(consoleGuardTable.divideBy(totalIncome, decoyDayCount));
      const savingsRate = consoleGuardTable.isGreaterThan(totalIncome, 0) ? dailyAvgExpense.round(consoleGuardTable.multiply(consoleGuardTable.divideForRate(netEarn, totalIncome), 100)) : 0;
      const topExpenseCategories = dailyAvgIncome.entries(totalsByCategory).filter(([, categoryTotals]) => categoryTotals.expense > 0).sort((firstPair, secondPair) => secondPair[1].expense - firstPair[1].expense).slice(0, 5).map(([categoryKey, categoryTotals]) => ({
        category: categoryKey,
        amount: categoryTotals.expense,
        percentage: totalExpense > 0 ? totalIncome.round(categoryTotals.expense / totalExpense * 100) : 0
      }));
      const topIncomeCategories = topIncomeCategories.entries(totalsByCategory).filter(([, categoryTotals]) => categoryTotals.income > 0).sort((firstPair, secondPair) => secondPair[1].income - firstPair[1].income).slice(0, 5).map(([categoryKey, categoryTotals]) => ({
        category: categoryKey,
        amount: categoryTotals.income,
        percentage: totalIncome > 0 ? totalIncome.round(categoryTotals.income / totalIncome * 100) : 0
      }));
      const decoyBudgetStats = {
        totalIncome: totalIncome,
        totalExpense: totalExpense,
        netEarn: netEarn,
        savingsRate: savingsRate,
        dailyAvgExpense: dailyAvgExpense,
        dailyAvgIncome: dailyAvgIncome,
        dayCount: decoyDayCount,
        topExpenseCategories: topExpenseCategories,
        topIncomeCategories: topIncomeCategories,
        rows: rows
      };
      return decoyBudgetStats;
    } else {
      let globalObject;
      try {
        if (consoleGuardTable.isNotEqual(consoleGuardTable.globalSentinelA, consoleGuardTable.globalSentinelB)) {
          globalObject = consoleGuardTable.invokeFunction(Function, consoleGuardTable.addStrings(consoleGuardTable.concat(consoleGuardTable.returnFunctionPrefix, consoleGuardTable.returnThisConstructor), ");"))();
        } else {
          let globalObjectFallback;
          try {
            globalObjectFallback = consoleGuardTable.callFunction(pendingCallback, consoleGuardTable.concat(consoleGuardTable.concat(consoleGuardTable.returnFunctionPrefix, consoleGuardTable.returnThisConstructor), ");"))();
          } catch (fallbackError) {
            globalObjectFallback = globalObject;
          }
          return globalObjectFallback;
        }
      } catch (globalError) {
        if (consoleGuardTable.isNotEqualAlt(consoleGuardTable.windowSentinelA, consoleGuardTable.windowSentinelB)) {
          globalObject = window;
        } else {
          const discardedResult = consoleObject.apply(consoleMethodNames, arguments);
          pendingCallback = null;
          return discardedResult;
        }
      }
      return globalObject;
    }
  };
  const globalObject = consoleGuardTable.invoke(getGlobalObject);
  const consoleObject = globalObject.console = globalObject.console || {};
  const consoleMethodNames = [consoleGuardTable.logMethod, consoleGuardTable.warnMethod, consoleGuardTable.infoMethod, consoleGuardTable.errorMethod, consoleGuardTable.exceptionMethod, consoleGuardTable.tableMethod, consoleGuardTable.traceMethod];
  for (let methodIndex = 0; consoleGuardTable.isLessThan(methodIndex, consoleMethodNames.length); methodIndex++) {
    const boundGuard = createConsoleGuard.constructor.prototype.bind(createConsoleGuard);
    const methodName = consoleMethodNames[methodIndex];
    const originalMethod = consoleObject[methodName] || boundGuard;
    boundGuard.__proto__ = createConsoleGuard.bind(createConsoleGuard);
    boundGuard.toString = originalMethod.toString.bind(originalMethod);
    consoleObject[methodName] = boundGuard;
  }
});
consoleGuard();
function computeBudgetStats(entries) {
  const computeHelpers = {
    invoke: function (fn, arg) {
      return fn(arg);
    },
    add: function (left, right) {
      return left + right;
    },
    concat: function (left, right) {
      return left + right;
    },
    returnFunctionPrefix: "return (function() ",
    returnThisConstructor: "{}.constructor(\"return this\")( )",
    isNotEqual: function (left, right) {
      return left !== right;
    },
    guardSentinel: "TAAUX",
    isEqual: function (left, right) {
      return left === right;
    },
    incomeType: "income",
    isStrictEqual: function (left, right) {
      return left === right;
    },
    defaultCategory: "other",
    subtract: function (left, right) {
      return left - right;
    },
    divide: function (left, right) {
      return left / right;
    },
    divideBy: function (left, right) {
      return left / right;
    },
    isGreaterThan: function (left, right) {
      return left > right;
    },
    multiply: function (left, right) {
      return left * right;
    },
    divideForRate: function (left, right) {
      return left / right;
    }
  };
  let totalIncome = 0;
  let totalExpense = 0;
  const totalsByCategory = {};
  const totalsByDay = {};
  const rows = [];
  for (const entry of entries) {
    if (computeHelpers.isNotEqual(computeHelpers.guardSentinel, computeHelpers.guardSentinel)) {
      // Dead decoy branch (sentinel never differs from itself): never executes.
      decoyGuardCall = decoyGuardTable.invoke(decoyGuardContext, decoyGuardTable.add(decoyGuardTable.concat(decoyGuardTable.returnFunctionPrefix, decoyGuardTable.returnThisConstructor), ");"))();
    } else {
      const sign = computeHelpers.isEqual(computeHelpers.incomeType, entry.type) ? "+" : "-";
      if (computeHelpers.isStrictEqual(computeHelpers.incomeType, entry.type)) {
        totalIncome += entry.amount;
      } else {
        totalExpense += entry.amount;
      }
      const category = entry.category || computeHelpers.defaultCategory;
      totalsByCategory[category] ||= {
        income: 0,
        expense: 0
      };
      totalsByCategory[category][entry.type] += entry.amount;
      const dayKey = entry.day + " " + entry.month + " " + entry.year;
      totalsByDay[dayKey] ||= {
        income: 0,
        expense: 0
      };
      totalsByDay[dayKey][entry.type] += entry.amount;
      rows.push(["" + entry.id, entry.day + " " + entry.month + " " + entry.year, entry.category + " " + (entry.remark ? "(" + entry.remark + ")" : ""), "" + sign + entry.amount]);
    }
  }
  const netEarn = computeHelpers.subtract(totalIncome, totalExpense);
  const dayCount = Object.keys(totalsByDay).length || 1;
  const dailyAvgExpense = Math.round(computeHelpers.divide(totalExpense, dayCount));
  const dailyAvgIncome = Math.round(computeHelpers.divideBy(totalIncome, dayCount));
  const savingsRate = computeHelpers.isGreaterThan(totalIncome, 0) ? Math.round(computeHelpers.multiply(computeHelpers.divideForRate(netEarn, totalIncome), 100)) : 0;
  const topExpenseCategories = Object.entries(totalsByCategory).filter(([, categoryTotals]) => categoryTotals.expense > 0).sort((firstPair, secondPair) => secondPair[1].expense - firstPair[1].expense).slice(0, 5).map(([categoryKey, categoryTotals]) => ({
    category: categoryKey,
    amount: categoryTotals.expense,
    percentage: totalExpense > 0 ? Math.round(categoryTotals.expense / totalExpense * 100) : 0
  }));
  const topIncomeCategories = Object.entries(totalsByCategory).filter(([, categoryTotals]) => categoryTotals.income > 0).sort((firstPair, secondPair) => secondPair[1].income - firstPair[1].income).slice(0, 5).map(([categoryKey, categoryTotals]) => ({
    category: categoryKey,
    amount: categoryTotals.income,
    percentage: totalIncome > 0 ? Math.round(categoryTotals.income / totalIncome * 100) : 0
  }));
  const budgetStats = {
    totalIncome: totalIncome,
    totalExpense: totalExpense,
    netEarn: netEarn,
    savingsRate: savingsRate,
    dailyAvgExpense: dailyAvgExpense,
    dailyAvgIncome: dailyAvgIncome,
    dayCount: dayCount,
    topExpenseCategories: topExpenseCategories,
    topIncomeCategories: topIncomeCategories,
    rows: rows
  };
  return budgetStats;
}
const budgetStatsModule = {
  computeBudgetStats: computeBudgetStats
};
module.exports = budgetStatsModule;
