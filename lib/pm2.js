const X = require("pm2");
const {
  loadBaileys: Y
} = require("./baileys");
let Z;
const a0 = require("../config");
const {
  exec: a1
} = require("child_process");
const a2 = async (j, k, l) => {
  const m = {
    XXOsI: function (u, v) {
      return u !== v;
    },
    vJGsn: "waBGR",
    LAaJa: "AxpfI",
    RwNhL: function (u, v) {
      return u === v;
    },
    klotp: "restart",
    CPNQW: "levanter",
    EJbyl: function (u) {
      return u();
    },
    cuUVM: function (u, v) {
      return u(v);
    },
    MCAIz: function (u, v, w) {
      return u(v, w);
    },
    kWKEj: function (u, v) {
      return u || v;
    }
  };
  Z ||= (await m.EJbyl(Y)).delay;
  await m.cuUVM(Z, 3000);
  const p = m.RwNhL(m.klotp, j) ? process.env.RESTART_CMD : process.env.STOP_CMD;
  if (p) {
    a0.logger.info("Executing custom " + j + " command: " + p);
    m.MCAIz(a1, p, (u, v, w) => {
      if (m.XXOsI(m.vJGsn, m.LAaJa)) {
        if (u) {
          a0.logger.error(u);
        }
        if (v) {
          a0.logger.info(v);
        }
        if (w) {
          a0.logger.error(w);
        }
        process.exit(m.RwNhL(m.klotp, j) ? 1 : 0);
      } else {
        k = l;
      }
    });
    return;
  }
  if (!process.env.pm_id) {
    a0.logger.info("Not running under PM2. Executing standard process exit to " + j + ".");
    process.exit(m.RwNhL(m.klotp, j) ? 1 : 0);
    return;
  }
  const q = "pm2 " + j + "ing instance " + m.kWKEj(l, "");
  a0.logger.info(q);
  X.connect(u => {
    if (u) {
      a0.logger.error(u);
      process.exit(2);
    }
    X[j](k || process.env.pm_id || m.CPNQW, v => {
      if (v) {
        a0.logger.error(v);
      }
      X.disconnect();
    });
  });
};
exports.stopInstance = (i, j) => {
  const k = {
    VTBhR: function (l, m, p, q) {
      return l(m, p, q);
    },
    ZDoFh: "stop"
  };
  k.VTBhR(a2, k.ZDoFh, i, j);
};
exports.restartInstance = (i, j) => {
  const k = {
    iuVyE: function (l, m, p, q) {
      return l(m, p, q);
    },
    bkrpp: "restart"
  };
  k.iuVyE(a2, k.bkrpp, i, j);
};
