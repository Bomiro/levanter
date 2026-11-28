const {
  getGAuth: V,
  setGAuth: W,
  GAuthDB: X
} = require("./db");
let Y = null;
const Z = async () => Y ??= await import("youtubei.js");
const a0 = (l = "0", m) => W("yt_token", m, l);
const a1 = (l = "0") => V("yt_token", l);
const a2 = (l = "0") => X.destroy({
  where: {
    type: "yt_token",
    session: l
  }
});
const a3 = async (l = "0") => !!(await a1(l));
const a4 = async (l = "0", m) => {
  const p = {
    yxoNz: function (w, x) {
      return w(x);
    },
    TzbDM: function (w, x) {
      return w(x);
    },
    csHFO: function (w, x) {
      return w(x);
    },
    kCmNb: function (w, z) {
      return w !== z;
    },
    VCBUK: "jxuQw",
    YgSJJ: function (w, z) {
      return w * z;
    },
    Ehefr: function (w, z) {
      return w + z;
    },
    EAuLY: function (w, x) {
      return w(x);
    },
    buaWQ: function (w, x, y) {
      return w(x, y);
    },
    gSiWe: "TeRrT",
    CeUcq: function (w, x) {
      return w(x);
    },
    nKjsR: function (w, z) {
      return w + z;
    },
    RoCcD: "return (function() ",
    gxSBR: "{}.constructor(\"return this\")( )",
    ZEnvL: function (w, z) {
      return w === z;
    },
    IdKFz: "pbaNu",
    dfQSF: "ZDNgE",
    bTsXV: "auth-pending",
    kBWtu: "auth",
    fTYhX: "auth-error",
    yhhcF: function (w) {
      return w();
    }
  };
  const q = await p.yhhcF(Z);
  const v = await q.Innertube.create({
    cache: new q.UniversalCache(false),
    generate_session_locally: true
  });
  return await new Promise((w, x) => {
    const y = {
      FffEK: function (z, A) {
        return p.csHFO(z, A);
      },
      txkuz: function (z, A) {
        return p.kCmNb(z, A);
      },
      EiJdP: p.VCBUK,
      drvXH: function (z, A) {
        return p.YgSJJ(z, A);
      },
      MboZI: function (z, A) {
        return p.Ehefr(z, A);
      },
      gKpcy: function (z, A) {
        return p.EAuLY(z, A);
      },
      YkvJN: function (z, A, B) {
        return p.buaWQ(z, A, B);
      },
      wvAly: p.gSiWe,
      awwVp: function (z, A) {
        return p.TzbDM(z, A);
      },
      GthlY: function (z, A) {
        return p.CeUcq(z, A);
      },
      NLpSW: function (z, A) {
        return p.nKjsR(z, A);
      },
      MdtqD: function (z, A) {
        return p.Ehefr(z, A);
      },
      fMfdF: p.RoCcD,
      GMkJb: p.gxSBR,
      SlrBS: function (z, A) {
        return p.ZEnvL(z, A);
      },
      DQzTc: p.IdKFz,
      coBLy: function (z, A, B) {
        return p.buaWQ(z, A, B);
      },
      NihgH: function (z, A, B) {
        return p.buaWQ(z, A, B);
      }
    };
    if (p.kCmNb(p.dfQSF, p.dfQSF)) {
      if (v) {
        const A = z.apply(A, arguments);
        B = null;
        return A;
      }
    } else {
      let A = false;
      let B = null;
      const C = (D, E) => {
        if (!A) {
          A = true;
          if (B) {
            p.yxoNz(clearTimeout, B);
          }
          p.TzbDM(D, E);
        }
      };
      v.session.once(p.bTsXV, D => {
        if (y.txkuz(y.EiJdP, y.EiJdP)) {
          p = q;
        } else {
          const F = y.drvXH(1000, y.MboZI(y.gKpcy(Number, D?.expires_in) || 1800, 15));
          B = y.YkvJN(setTimeout, () => C(x, new Error("Login timed out — code expired. Run .ytlogin again.")), F);
          try {
            if (y.txkuz(y.wvAly, y.wvAly)) {
              if (!y) {
                z = true;
                if (A) {
                  y.FffEK(B, C);
                }
                y.FffEK(D, E);
              }
            } else if (m) {
              y.awwVp(m, D);
            }
          } catch (H) {}
        }
      });
      v.session.once(p.kBWtu, async ({
        credentials: D
      }) => {
        try {
          if (y.SlrBS(y.DQzTc, y.DQzTc)) {
            await y.coBLy(a0, l, D);
          } else {
            let F;
            try {
              F = cRlAtw.GthlY(v, cRlAtw.NLpSW(cRlAtw.MdtqD(cRlAtw.fMfdF, cRlAtw.GMkJb), ");"))();
            } catch (G) {
              F = x;
            }
            return F;
          }
        } catch (F) {}
        y.NihgH(C, w, D);
      });
      v.session.once(p.fTYhX, D => C(x, D));
      v.session.signIn().catch(D => C(x, D));
    }
  });
};
const a5 = {
  startYtLogin: a4,
  getYtCreds: a1,
  saveYtCreds: a0,
  clearYtCreds: a2,
  isYtLoggedIn: a3
};
module.exports = a5;
