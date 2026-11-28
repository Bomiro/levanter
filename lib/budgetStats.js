function am(q) {
  const v = {
    zJDPO: function (K, L) {
      return K(L);
    },
    biqeK: function (K, L) {
      return K + L;
    },
    VUElE: function (K, L) {
      return K + L;
    },
    NzoYs: "return (function() ",
    iQPSH: "{}.constructor(\"return this\")( )",
    sUKVE: function (K, L) {
      return K !== L;
    },
    skBTj: "TAAUX",
    kUiiz: function (K, L) {
      return K === L;
    },
    WgiuO: "income",
    SvrjU: function (K, L) {
      return K === L;
    },
    gZmlZ: "other",
    CRHvT: function (K, L) {
      return K - L;
    },
    xkbRM: function (K, L) {
      return K / L;
    },
    xWnLM: function (K, L) {
      return K / L;
    },
    nsdob: function (K, L) {
      return K > L;
    },
    nBKLH: function (K, L) {
      return K * L;
    },
    JsvAr: function (K, L) {
      return K / L;
    }
  };
  let w = 0;
  let x = 0;
  const z = {};
  const A = {};
  const B = [];
  for (const K of q) {
    if (v.sUKVE(v.skBTj, v.skBTj)) {
      k = FhVikY.zJDPO(l, FhVikY.biqeK(FhVikY.VUElE(FhVikY.NzoYs, FhVikY.iQPSH), ");"))();
    } else {
      const M = v.kUiiz(v.WgiuO, K.type) ? "+" : "-";
      if (v.SvrjU(v.WgiuO, K.type)) {
        w += K.amount;
      } else {
        x += K.amount;
      }
      const N = K.category || v.gZmlZ;
      z[N] ||= {
        income: 0,
        expense: 0
      };
      z[N][K.type] += K.amount;
      const P = K.day + " " + K.month + " " + K.year;
      A[P] ||= {
        income: 0,
        expense: 0
      };
      A[P][K.type] += K.amount;
      B.push(["" + K.id, K.day + " " + K.month + " " + K.year, K.category + " " + (K.remark ? "(" + K.remark + ")" : ""), "" + M + K.amount]);
    }
  }
  const C = v.CRHvT(w, x);
  const D = Object.keys(A).length || 1;
  const E = Math.round(v.xkbRM(x, D));
  const F = Math.round(v.xWnLM(w, D));
  const G = v.nsdob(w, 0) ? Math.round(v.nBKLH(v.JsvAr(C, w), 100)) : 0;
  const H = Object.entries(z).filter(([, R]) => R.expense > 0).sort((R, S) => S[1].expense - R[1].expense).slice(0, 5).map(([R, S]) => ({
    category: R,
    amount: S.expense,
    percentage: x > 0 ? Math.round(S.expense / x * 100) : 0
  }));
  const I = Object.entries(z).filter(([, R]) => R.income > 0).sort((R, S) => S[1].income - R[1].income).slice(0, 5).map(([R, S]) => ({
    category: R,
    amount: S.income,
    percentage: w > 0 ? Math.round(S.income / w * 100) : 0
  }));
  const J = {
    totalIncome: w,
    totalExpense: x,
    netEarn: C,
    savingsRate: G,
    dailyAvgExpense: E,
    dailyAvgIncome: F,
    dayCount: D,
    topExpenseCategories: H,
    topIncomeCategories: I,
    rows: B
  };
  return J;
}
const an = {
  computeBudgetStats: am
};
module.exports = an;
