const {
  existsSync: a6
} = require("fs-extra");
const {
  join: a7
} = require("path");
const a8 = require("cron");
const a9 = require("../config");
const {
  refreshUserToken: aa,
  initiateUserToken: ab,
  validateUserCode: ac
} = require("./google-auth");
const {
  uploadFile: ad,
  uploadUrlToDrive: ae
} = require("./gdrive");
const {
  getGAuth: af
} = require("./db");
const ag = async (v, w = "0") => {
  const x = {
    ZOmWH: function (z, A, B) {
      return z(A, B);
    },
    AoENl: function (z, A) {
      return z(A);
    }
  };
  const y = await x.ZOmWH(ac, v, w);
  if (y) {
    await x.AoENl(aj, w);
  }
  return y;
};
const ah = async (v, w, x, y = "0") => {
  const z = {
    nNDdg: function (B, C) {
      return B == C;
    },
    WsSBI: "string",
    nvheX: function (B, C, D, E) {
      return B(C, D, E);
    },
    qeHde: function (B, C, D) {
      return B(C, D);
    },
    mRxKi: "../config.env",
    JfQuH: function (B, C, D) {
      return B(C, D);
    },
    eYUwY: "../database.db",
    SlHoF: "../config.json",
    zdjJB: function (B, C) {
      return B(C);
    },
    gQKop: function (B, C) {
      return B === C;
    },
    tiZrn: "UDyOy",
    omssC: "hAksU"
  };
  if (v && z.nNDdg(z.WsSBI, typeof v)) {
    return z.nvheX(ae, v, w, y);
  }
  const A = [z.qeHde(a7, __dirname, z.mRxKi), z.JfQuH(a7, __dirname, z.eYUwY), z.JfQuH(a7, __dirname, z.SlHoF)];
  for (const B of A) {
    if (z.zdjJB(a6, B)) {
      try {
        if (z.gQKop(z.tiZrn, z.omssC)) {
          const D = y.apply(z, arguments);
          A = null;
          return D;
        } else {
          await z.qeHde(ad, B, y);
        }
      } catch (D) {
        a9.logger.error(D.stack);
        if (!x) {
          throw new Error(D.message);
        }
      }
    }
  }
};
const ai = new Map();
const aj = async (v = "0") => {
  const w = {
    CDXDL: function (z, A) {
      return z === A;
    },
    hZnZd: "uMIAe",
    SLxLU: "sxeqX",
    LIvyj: function (z, A) {
      return z !== A;
    },
    qzNFZ: "ggBiN",
    KSHbH: "QbqYX",
    jNmTD: function (y, z, A, B, C) {
      return y(z, A, B, C);
    },
    evakv: function (y, z, A) {
      return y(z, A);
    },
    dVrug: "google_token",
    mUuRc: "0 3 * * *",
    zqCos: "UTC"
  };
  if (ai.has(v)) {
    ai.get(v).stop();
    ai.delete(v);
  }
  if (!(await w.evakv(af, w.dVrug, v))) {
    return;
  }
  const x = a8.CronJob.from({
    cronTime: w.mUuRc,
    onTick: async () => {
      if (w.CDXDL(w.hZnZd, w.SLxLU)) {
        const z = y.apply(z, arguments);
        A = null;
        return z;
      } else {
        try {
          if (w.LIvyj(w.qzNFZ, w.KSHbH)) {
            await w.jNmTD(ah, null, null, true, v);
            a9.logger.info("Daily backup completed for session " + v);
          } else {
            const A = B ? function () {
              if (A) {
                const P = L.apply(M, arguments);
                N = null;
                return P;
              }
            } : function () {};
            G = false;
            return A;
          }
        } catch (A) {
          a9.logger.error("Backup failed for session " + v + ": " + A.message);
        }
      }
    },
    start: true,
    timeZone: process.env.TIMEZONE || process.env.TZ || w.zqCos
  });
  ai.set(v, x);
};
const ak = {
  backup: ah,
  validateUserCode: ag,
  initiateUserToken: ab,
  uploadUrlToDrive: ae,
  setupBackupCron: aj
};
module.exports = ak;
