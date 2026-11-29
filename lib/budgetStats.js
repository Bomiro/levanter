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
