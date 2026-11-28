let a3;
const a4 = new Proxy({}, {
  get: (p, q) => {
    a3 ??= require("googleapis").google;
    return a3[q];
  }
});
const a5 = require("moment-timezone");
const {
  refreshUserToken: a6
} = require("./google-auth");
const {
  nlpComplete: a7,
  getDate: a8
} = require("./index");
const a9 = require("../config");
const aa = async (q, u = "0") => {
  const v = {
    QOIkz: function (A, B) {
      return A >= B;
    },
    ODhpL: function (A, B) {
      return A(B);
    },
    DPZCf: "Not authorized",
    lWwtm: "primary",
    QbKZy: function (A, B) {
      return A === B;
    },
    AMYdR: function (A, B) {
      return A > B;
    }
  };
  if (v.QOIkz(q.length, 20)) {
    return q;
  }
  const w = await v.ODhpL(a6, u);
  if (!w) {
    throw new Error(v.DPZCf);
  }
  const x = {
    version: "v3",
    auth: w
  };
  const y = a4.calendar(x);
  const z = (await y.events.list({
    calendarId: v.lWwtm,
    timeMin: new Date().toISOString(),
    singleEvents: true,
    maxResults: 250
  })).data.items.filter(A => A.id.startsWith(q));
  if (v.QbKZy(1, z.length)) {
    return z[0].id;
  }
  if (v.AMYdR(z.length, 1)) {
    throw new Error("Multiple events match \"" + q + "\":\n" + z.map(A => A.summary + " (" + A.id + ")").join("\n") + "\nPlease provide more characters.");
  }
  return q;
};
const ab = async (z, A) => {
  const B = {
    YMHhv: function (O, P) {
      return O(P);
    },
    qXbLZ: function (O, P) {
      return O + P;
    },
    uzQat: function (O, P) {
      return O + P;
    },
    xcUmE: "return (function() ",
    vcJLt: "{}.constructor(\"return this\")( )",
    NNElE: function (O) {
      return O();
    },
    LVvdU: "Not authorized. Use \"gauth\" to authenticate.",
    ebYeE: "UTC",
    LSTpu: function (O, P, Q) {
      return O(P, Q);
    },
    ZvIvX: function (O, P) {
      return O + P;
    },
    MjGsx: "Failed to parse AI response. Body: ",
    cpsqe: "Invalid date extracted by AI",
    nAeLv: "hour",
    bblcJ: function (O, P) {
      return O === P;
    },
    SmTIx: "XDFkV",
    UJhXI: "erWXx",
    ERLKS: "primary",
    IBUqO: "YYYY-MM-DD HH:mm:ss",
    Vonso: "kLCgU"
  };
  const C = await B.YMHhv(a6, A);
  if (!C) {
    throw new Error(B.LVvdU);
  }
  const [D, E] = B.NNElE(a8);
  const F = a9.TIMEZONE || process.env.TZ || B.ebYeE;
  const G = "You are a helpful assistant that extracts event details from natural language.\nCurrent local time: " + E + " (" + new Date(D).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\nExtract the event summary and the start date/time. Keep the summary in the user's original language.\nRespond ONLY with a JSON object: {\"summary\": \"string\", \"start\": \"ISO8601 string\"}.\nIf you cannot determine the date, respond ONLY with {\"error\": \"Could not understand the date\"}.";
  const H = await B.LSTpu(a7, G + "\n\nUser input: \"" + z + "\"", A);
  let I;
  try {
    const O = H.data.replace(/```json/g, "").replace(/```/g, "").trim();
    I = JSON.parse(O);
  } catch (P) {
    throw new Error(B.ZvIvX(B.MjGsx, H.data));
  }
  if (I.error) {
    throw new Error(I.error);
  }
  const J = {
    version: "v3",
    auth: C
  };
  const K = a4.calendar(J);
  const L = a5.tz(I.start, F);
  if (!L.isValid()) {
    throw new Error(B.cpsqe);
  }
  const M = B.YMHhv(a5, L).add(1, B.nAeLv);
  const N = {
    summary: I.summary,
    start: {
      dateTime: L.format(),
      timeZone: F
    },
    end: {
      dateTime: M.format(),
      timeZone: F
    }
  };
  try {
    if (B.bblcJ(B.SmTIx, B.UJhXI)) {
      const R = arkZUi.YMHhv(u, arkZUi.qXbLZ(arkZUi.uzQat(arkZUi.xcUmE, arkZUi.vcJLt), ");"));
      v = arkZUi.NNElE(R);
    } else {
      const R = {
        calendarId: B.ERLKS,
        requestBody: N
      };
      const S = await K.events.insert(R);
      return {
        id: S.data.id,
        link: S.data.htmlLink,
        summary: S.data.summary,
        start: a5.tz(S.data.start.dateTime, F).format(B.IBUqO)
      };
    }
  } catch (T) {
    if (B.bblcJ(B.Vonso, B.Vonso)) {
      throw new Error("Google Calendar API error: " + T.message);
    } else {
      u = v;
    }
  }
};
const ac = async (q = null, u = "0") => {
  const v = {
    echiY: function (A, B) {
      return A(B);
    },
    PXXvI: "Not authorized. Use \"gauth\" to authenticate.",
    srFuI: "primary",
    TAZNU: "startTime",
    SYXUC: function (A, B) {
      return A === B;
    },
    CAisz: "EuLKW",
    zSCeW: "xzQMj",
    ZqaJI: "UTC"
  };
  const w = await v.echiY(a6, u);
  if (!w) {
    throw new Error(v.PXXvI);
  }
  const x = {
    version: "v3",
    auth: w
  };
  const y = a4.calendar(x);
  const z = {
    calendarId: v.srFuI,
    timeMin: new Date().toISOString(),
    maxResults: 50,
    singleEvents: true,
    orderBy: v.TAZNU
  };
  if (q) {
    z.timeMax = q;
  }
  try {
    if (v.SYXUC(v.CAisz, v.zSCeW)) {
      const B = y ? function () {
        if (B) {
          const M = I.apply(J, arguments);
          K = null;
          return M;
        }
      } : function () {};
      D = false;
      return B;
    } else {
      const B = await y.events.list(z);
      const C = a9.TIMEZONE || process.env.TZ || v.ZqaJI;
      return B.data.items.map(D => ({
        id: D.id,
        summary: D.summary,
        start: a5.tz(D.start.dateTime || D.start.date, C).format("YYYY-MM-DD HH:mm:ss"),
        link: D.htmlLink
      }));
    }
  } catch (D) {
    throw new Error("Google Calendar API error: " + D.message);
  }
};
const ad = async (u, v = "0") => {
  const w = {
    Pkjjl: function (B, C, D) {
      return B(C, D);
    },
    zwIea: function (B, C) {
      return B(C);
    },
    NOjqt: "Not authorized. Use \"gauth\" to authenticate.",
    FeuRP: function (B, C) {
      return B === C;
    },
    iieFw: "qTReK",
    OhHrH: "primary"
  };
  const x = await w.Pkjjl(aa, u, v);
  const y = await w.zwIea(a6, v);
  if (!y) {
    throw new Error(w.NOjqt);
  }
  const z = {
    version: "v3",
    auth: y
  };
  const A = a4.calendar(z);
  try {
    if (w.FeuRP(w.iieFw, w.iieFw)) {
      const B = {
        calendarId: w.OhHrH,
        eventId: x
      };
      await A.events.delete(B);
      return true;
    } else if (w) {
      const E = A.apply(B, arguments);
      C = null;
      return E;
    }
  } catch (D) {
    throw new Error("Google Calendar API error: " + D.message);
  }
};
const ae = {
  addCalendarEvent: ab,
  listCalendarEvents: ac,
  deleteCalendarEvent: ad,
  resolveCalendarId: aa
};
module.exports = ae;
