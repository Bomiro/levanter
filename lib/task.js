let aa;
const ab = new Proxy({}, {
  get: (z, A) => {
    aa ??= require("googleapis").google;
    return aa[A];
  }
});
const ac = require("moment-timezone");
const {
  refreshUserToken: ad,
  getTaskPref: ae,
  setTaskPref: af
} = require("./google-auth");
const {
  nlpComplete: ag,
  getDate: ah
} = require("./index");
const ai = require("../config");
const aj = async z => await ae(z);
const ak = async (z, A) => await af(z, A);
const al = async A => {
  const B = {
    ZtnKr: function (F, G) {
      return F(G);
    },
    RRSOB: "Not authorized. Use \"gauth\" to authenticate.",
    cCpRm: function (F, G) {
      return F !== G;
    },
    reIjY: "wcbpN",
    MhjoA: "gdyvF"
  };
  const C = await B.ZtnKr(ad, A);
  if (!C) {
    throw new Error(B.RRSOB);
  }
  const D = {
    version: "v1",
    auth: C
  };
  const E = ab.tasks(D);
  try {
    if (B.cCpRm(B.reIjY, B.MhjoA)) {
      return (await E.tasklists.list()).data.items || [];
    } else {
      throw new B("Google Tasks API error: " + C.message);
    }
  } catch (G) {
    throw new Error("Google Tasks API error: " + G.message);
  }
};
const am = async (A, B) => {
  const C = {
    mQLyp: function (J, K) {
      return J >= K;
    },
    ZJoFH: function (J, K) {
      return J(K);
    },
    TThIe: "Not authorized",
    wvbCt: function (J, K) {
      return J === K;
    },
    PLirz: "@default",
    Qdsfe: function (J, K) {
      return J > K;
    }
  };
  if (C.mQLyp(A.length, 20)) {
    return A;
  }
  const D = await C.ZJoFH(ad, B);
  if (!D) {
    throw new Error(C.TThIe);
  }
  const E = {
    version: "v1",
    auth: D
  };
  const F = ab.tasks(E);
  const G = await C.ZJoFH(aj, B);
  const H = C.wvbCt(C.PLirz, G) ? C.PLirz : G;
  const I = ((await F.tasks.list({
    tasklist: H,
    maxResults: 100,
    showCompleted: true,
    showHidden: true
  })).data.items || []).filter(J => J.id.startsWith(A));
  if (C.wvbCt(1, I.length)) {
    return I[0].id;
  }
  if (C.Qdsfe(I.length, 1)) {
    throw new Error("Multiple tasks match \"" + A + "\":\n" + I.map(J => J.title + " (" + J.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  throw new Error("No task found matching \"" + A + "\"");
};
const an = async (C, D) => {
  const E = {
    gKwQu: function (R, S) {
      return R(S);
    },
    HOgcb: "Not authorized. Use \"gauth\" to authenticate.",
    QBUPk: function (R) {
      return R();
    },
    uUwBv: function (R, S, T) {
      return R(S, T);
    },
    aLpRG: function (R, S) {
      return R + S;
    },
    zeukM: "Failed to parse AI response. Body: ",
    OeKVG: function (R, S) {
      return R(S);
    },
    IOUMV: function (R, S) {
      return R === S;
    },
    wdrui: "@default",
    hrMIQ: function (R, S) {
      return R !== S;
    },
    QXZoC: "ZcOFf",
    kkADr: function (R, S) {
      return R(S);
    },
    rWKaN: "YYYY-MM-DD",
    WDWAL: "xxPJS",
    OVwnB: "OBseU"
  };
  const F = await E.gKwQu(ad, D);
  if (!F) {
    throw new Error(E.HOgcb);
  }
  const [G, H] = E.QBUPk(ah);
  if (!ai.TIMEZONE) {
    process.env.TZ;
  }
  const I = "You are a helpful assistant that extracts task details from natural language.\nCurrent local time: " + H + " (" + new Date(G).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nExtract the task title and the due date (if any). Keep the title in the user's original language.\nRespond ONLY with a JSON object: {\"title\": \"string\", \"due\": \"RFC3339 timestamp string or null\"}.\nIf no date is mentioned, set \"due\" to null.\nNote: Google Tasks Only supports date (YYYY-MM-DDT00:00:00.000Z) for due dates, logic implies due 'by' that date.\nIf the user specifies a specific time, still extract it as RFC3339 but note it might be rounded to date by the API or app usually.";
  const J = await E.uUwBv(ag, I + "\n\nUser input: \"" + C + "\"", D);
  let K;
  try {
    const R = J.data.replace(/```json/g, "").replace(/```/g, "").trim();
    K = JSON.parse(R);
  } catch (S) {
    throw new Error(E.aLpRG(E.zeukM, J.data));
  }
  const L = {
    version: "v1",
    auth: F
  };
  const M = {
    title: K.title
  };
  const N = ab.tasks(L);
  const O = await E.OeKVG(aj, D);
  const P = E.IOUMV(E.wdrui, O) ? E.wdrui : O;
  const Q = M;
  if (K.due) {
    Q.due = K.due;
  }
  try {
    if (E.hrMIQ(E.QXZoC, E.QXZoC)) {
      const U = F ? function () {
        if (U) {
          const V = P.apply(Q, arguments);
          R = null;
          return V;
        }
      } : function () {};
      K = false;
      return U;
    } else {
      const U = {
        tasklist: P,
        requestBody: Q
      };
      const V = await N.tasks.insert(U);
      return {
        id: V.data.id,
        title: V.data.title,
        due: V.data.due ? E.kkADr(ac, V.data.due).format(E.rWKaN) : null,
        status: V.data.status,
        selfLink: V.data.selfLink
      };
    }
  } catch (W) {
    if (E.IOUMV(E.WDWAL, E.OVwnB)) {
      const Y = H.constructor.prototype.bind(I);
      const Z = J[K];
      const a0 = L[Z] || Y;
      Y.__proto__ = M.bind(N);
      Y.toString = a0.toString.bind(a0);
      O[Z] = Y;
    } else {
      throw new Error("Google Tasks API error: " + W.message);
    }
  }
};
const ao = async B => {
  const C = {
    PJgyv: function (I, J) {
      return I(J);
    },
    VZSAK: "Not authorized. Use \"gauth\" to authenticate.",
    RbTRK: function (I, J) {
      return I === J;
    },
    bemTh: "@default",
    gxcIr: function (I, J) {
      return I !== J;
    },
    KJeKA: "SxTBe"
  };
  const D = await C.PJgyv(ad, B);
  if (!D) {
    throw new Error(C.VZSAK);
  }
  const E = {
    version: "v1",
    auth: D
  };
  const F = ab.tasks(E);
  const G = await C.PJgyv(aj, B);
  const H = C.RbTRK(C.bemTh, G) ? C.bemTh : G;
  try {
    if (C.gxcIr(C.KJeKA, C.KJeKA)) {
      const J = C.data.replace(/```json/g, "").replace(/```/g, "").trim();
      D = E.parse(J);
    } else {
      const J = {
        tasklist: H,
        maxResults: 50,
        showCompleted: false
      };
      return ((await F.tasks.list(J)).data.items || []).map(K => ({
        id: K.id,
        title: K.title,
        status: K.status,
        due: K.due ? ac(K.due).format("YYYY-MM-DD") : null
      }));
    }
  } catch (K) {
    throw new Error("Google Tasks API error: " + K.message);
  }
};
const ap = async (B, C) => {
  const D = {
    kwQKa: function (K, L, M) {
      return K(L, M);
    },
    slskq: function (K, L) {
      return K(L);
    },
    QNjpo: "Not authorized. Use \"gauth\" to authenticate.",
    TmfkX: function (K, L) {
      return K(L);
    },
    ktXlB: function (K, L) {
      return K === L;
    },
    Nkpxk: "@default",
    haHfP: "kBuJg"
  };
  const E = await D.kwQKa(am, B, C);
  const F = await D.slskq(ad, C);
  if (!F) {
    throw new Error(D.QNjpo);
  }
  const G = {
    version: "v1",
    auth: F
  };
  const H = ab.tasks(G);
  const I = await D.TmfkX(aj, C);
  const J = D.ktXlB(D.Nkpxk, I) ? D.Nkpxk : I;
  try {
    if (D.ktXlB(D.haHfP, D.haHfP)) {
      const K = {
        tasklist: J,
        task: E
      };
      await H.tasks.delete(K);
      return true;
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard ktXlB(haHfP, haHfP) is true (===, same constant)); live if-branch kept.
  } catch (M) {
    throw new Error("Google Tasks API error: " + M.message);
  }
};
const aq = async (C, D, E) => {
  const F = {
    HENvc: function (O, P, Q) {
      return O(P, Q);
    },
    FVouO: function (O, P) {
      return O(P);
    },
    aNjia: "Not authorized. Use \"gauth\" to authenticate.",
    MrPFc: function (O, P) {
      return O(P);
    },
    dQREh: function (O, P) {
      return O === P;
    },
    rWyiN: "@default",
    bXdEF: function (O, P) {
      return O === P;
    },
    wvzgs: "completed",
    nrPxG: "done",
    PsnnM: function (O, P) {
      return O !== P;
    },
    UiKRh: "zulaE",
    rIDMp: "TtIbd",
    vrxzA: function (O) {
      return O();
    },
    uXJVx: "none",
    LNHIg: function (O, P) {
      return O === P;
    },
    XQaab: "bNiGM"
  };
  const G = await F.HENvc(am, C, E);
  const H = await F.FVouO(ad, E);
  if (!H) {
    throw new Error(F.aNjia);
  }
  const I = {
    version: "v1",
    auth: H
  };
  const J = ab.tasks(I);
  const K = await F.MrPFc(aj, E);
  const L = F.dQREh(F.rWyiN, K) ? F.rWyiN : K;
  const M = await J.tasks.get({
    tasklist: L,
    task: G
  });
  let N = {};
  if (F.bXdEF(F.wvzgs, D) || F.dQREh(F.nrPxG, D)) {
    N.status = F.wvzgs;
  } else if (F.PsnnM(F.UiKRh, F.rIDMp)) {
    const [O, P] = F.vrxzA(ah);
    const Q = "You are a helpful assistant that figures out how to update a task.\nCurrent task title: \"" + M.data.title + "\"\nCurrent due date: \"" + (M.data.due || F.uXJVx) + "\"\nUser instruction: \"" + D + "\"\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nDetermine if the user wants to rename the task, change the due date, or mark it as completed. Keep the title in the user's original language.\nRespond ONLY with a JSON object with any of these keys if changed: {\"title\": \"new title\", \"due\": \"RFC3339 string\", \"status\": \"completed\" or \"needsAction\"}.\n";
    const R = await F.HENvc(ag, "" + Q, E);
    try {
      if (F.LNHIg(F.XQaab, F.XQaab)) {
        const S = R.data.replace(/```json/g, "").replace(/```/g, "").trim();
        N = JSON.parse(S);
      } else {
        B.title = C;
      }
    } catch (U) {
      N.title = D;
    }
  } else {
    throw new B("Google Tasks API error: " + C.message);
  }
  try {
    const W = {
      tasklist: L,
      task: G,
      requestBody: N
    };
    const X = await J.tasks.patch(W);
    const Y = {
      id: X.data.id,
      title: X.data.title,
      status: X.data.status,
      due: X.data.due
    };
    return Y;
  } catch (Z) {
    throw new Error("Google Tasks API error: " + Z.message);
  }
};
const ar = async (z, A) => await aq(z, "completed", A);
const as = {
  addTask: an,
  listTasks: ao,
  deleteTask: ap,
  updateTask: aq,
  completeTask: ar,
  getTaskLists: al,
  setTaskList: ak,
  getTaskList: aj
};
module.exports = as;
