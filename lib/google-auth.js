let a3;
const a4 = {
  access_type: "offline",
  scope: ["https://www.googleapis.com/auth/drive.file", "https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/tasks", "https://www.googleapis.com/auth/youtube"],
  prompt: "consent"
};
const a5 = new Proxy({}, {
  get: (m, p) => {
    a3 ??= require("googleapis").google;
    return a3[p];
  }
});
const {
  getGAuth: a6,
  setGAuth: a7,
  deleteGAuth: a8
} = require("./db");
const a9 = async (m = "0") => {
  const p = {
    IWLzn: function (x, y, z) {
      return x(y, z);
    },
    aMOqp: "google_creds",
    IwqjP: "missing google credentials. use .gauth import to add them.",
    ntrzi: "installed",
    RXTwj: "web",
    WQWxb: "Invalid Google credentials: Missing \"installed\" or \"web\" key."
  };
  let q = await p.IWLzn(a6, p.aMOqp, m);
  if (!q) {
    throw new Error(p.IwqjP);
  }
  const u = q.installed ? p.ntrzi : q.web ? p.RXTwj : null;
  if (!u) {
    throw new Error(p.WQWxb);
  }
  const v = q[u];
  return new a5.auth.OAuth2(v.client_id, v.client_secret, Array.isArray(v.redirect_uris) ? v.redirect_uris[0] : v.redirect_uris);
};
const aa = async (m = "0") => {
  const p = {
    IlciN: function (q, u) {
      return q === u;
    },
    YRQuX: "jQEwJ",
    UVXNI: "qkRkd",
    dhNWx: function (q, u) {
      return q(u);
    },
    JEAqW: function (q, u, v) {
      return q(u, v);
    },
    ddOiJ: "google_token",
    lVTxi: function (q, u, v, x) {
      return q(u, v, x);
    }
  };
  try {
    if (p.IlciN(p.YRQuX, p.UVXNI)) {
      return null;
    } else {
      const u = await p.dhNWx(a9, m);
      let v = await p.JEAqW(a6, p.ddOiJ, m);
      if (v) {
        u.setCredentials(v);
        const x = await u.getAccessToken();
        if (x && x.token) {
          v.access_token = x.token;
          u.setCredentials(v);
          await p.lVTxi(a7, p.ddOiJ, u.credentials, m);
        }
        return u;
      }
    }
  } catch (y) {
    return null;
  }
  return null;
};
const ab = async (m = "0") => (await a9(m)).generateAuthUrl(a4);
const ac = async (m, p = "0") => {
  const q = {
    figpl: "code=",
    dwGVI: function (v, z) {
      return v !== z;
    },
    wJwUv: "gUcOL",
    BpkXy: "vYzUE",
    XoAqG: "code",
    eaCHK: function (v, z) {
      return v !== z;
    },
    IXBtg: "TSCBu",
    HusbZ: "mOYxV",
    GnKmT: "code ",
    gJoFY: function (v, z) {
      return v === z;
    },
    YaFwt: "ZmzVM",
    ztpTx: "VfrDJ",
    yiUfL: function (v, x) {
      return v(x);
    },
    nXMGJ: function (v, x, y, z) {
      return v(x, y, z);
    },
    QYvAo: "google_token"
  };
  let u = m;
  if (m.includes(q.figpl)) {
    try {
      if (q.dwGVI(q.wJwUv, q.BpkXy)) {
        u = new URL(m).searchParams.get(q.XoAqG) || u;
      } else {
        q = u;
      }
    } catch (x) {
      if (q.eaCHK(q.IXBtg, q.HusbZ)) {
        const y = m.match(/[?&]code=([^&]+)/);
        if (y) {
          u = y[1];
        }
      } else {
        const A = y ? function () {
          if (A) {
            const M = I.apply(J, arguments);
            K = null;
            return M;
          }
        } : function () {};
        D = false;
        return A;
      }
    }
  } else if (m.startsWith(q.GnKmT)) {
    u = m.replace(q.GnKmT, "").trim();
  }
  try {
    if (q.gJoFY(q.YaFwt, q.ztpTx)) {
      if (v) {
        const B = A.apply(B, arguments);
        C = null;
        return B;
      }
    } else {
      const B = await q.yiUfL(a9, p);
      const {
        tokens: C
      } = await B.getToken(u);
      B.setCredentials(C);
      await q.nXMGJ(a7, q.QYvAo, C, p);
      return true;
    }
  } catch (D) {
    throw new Error(D.response?.data?.error_description || D.message);
  }
};
const ad = async (m, p = "0") => {
  const q = {
    UOPQs: "installed",
    lkkAz: "web",
    qBjrd: "Invalid credentials format",
    jHPoF: function (u, v, x, y) {
      return u(v, x, y);
    },
    pXQZB: "google_creds"
  };
  if (!(m.installed ? q.UOPQs : m.web ? q.lkkAz : null)) {
    throw new Error(q.qBjrd);
  }
  await q.jHPoF(a7, q.pXQZB, m, p);
};
const ae = async (m = "0") => {
  const p = {
    pRsZx: function (q, u, v) {
      return q(u, v);
    },
    pMeex: "google_creds",
    KGWWg: function (q, u, v) {
      return q(u, v);
    },
    RAwSD: "google_token",
    wUWGB: function (q, u, v) {
      return q(u, v);
    },
    METwY: "task_pref"
  };
  await p.pRsZx(a8, p.pMeex, m);
  await p.KGWWg(a8, p.RAwSD, m);
  await p.wUWGB(a8, p.METwY, m);
};
module.exports = {
  getOAuth2Client: a9,
  refreshUserToken: aa,
  initiateUserToken: ab,
  validateUserCode: ac,
  getTaskPref: async m => (await a6("task_pref", m)) || "@default",
  setTaskPref: async (m, p) => await a7("task_pref", m, p),
  setGAuthCredentials: ad,
  clearGAuth: ae,
  isGAuthTokenActive: async (m = "0") => !!(await a6("google_token", m))
};
