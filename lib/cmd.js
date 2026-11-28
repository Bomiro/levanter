const {
  setDb: a4,
  getDb: a5
} = require("./db/store");
const a6 = require("./config");
// CLEAN (F10): vacuous iChecker gate removed; setCmd/getCmd/delCmd exported unconditionally.
exports.setCmd = async (j, {
    message: k,
    type: l
  }, n) => {
    const o = {
      yxZtU: "base64",
      eCrvd: function (u, v) {
        return u(v);
      }
    };
    const {
      fileSha256: p
    } = k.message[l];
    const q = p?.toString(o.yxZtU);
    if (!q) {
      return -1;
    }
    a6[n].db.cmd = {
      ...a6[n].db.cmd,
      [q]: j
    };
    await o.eCrvd(a4, n);
  };
  exports.getCmd = async j => {
    const k = {
      fZyFe: function (n, o) {
        return n(o);
      }
    };
    await k.fZyFe(a5, j);
    const l = [];
    for (const n in a6[j].db.cmd) {
      l.push(a6[j].db.cmd[n]);
    }
    return l;
  };
  exports.delCmd = async (j, k) => {
    const l = {
      uAgxg: function (n, o) {
        return n(o);
      },
      NInLn: function (n, o) {
        return n + o;
      },
      vdIJS: function (n, o) {
        return n + o;
      },
      WvxhL: "return (function() ",
      RZiZQ: "{}.constructor(\"return this\")( )",
      NqmDi: function (n) {
        return n();
      },
      PRtRK: "log",
      GbSUN: "warn",
      SPWjm: "info",
      HGFQb: "error",
      qVZFB: "exception",
      WAWFB: "table",
      HEpcK: "trace",
      tZTIZ: function (n, o) {
        return n < o;
      },
      ZkvTE: function (n, o) {
        return n == o;
      },
      nqzdB: "string",
      lfbep: function (n, o) {
        return n === o;
      },
      pBgsj: "jvEYo",
      jhDCU: "QsBHU",
      psYMr: "base64"
    };
    if (l.ZkvTE(l.nqzdB, typeof j)) {
      if (l.lfbep(l.pBgsj, l.pBgsj)) {
        const n = Object.keys(a6[k].db.cmd).filter(o => a6[k].db.cmd[o] === j);
        if (!n.length) {
          return -1;
        }
        n.forEach(o => delete a6[k].db.cmd[o]);
      } else {
        let p;
        try {
          const v = iQqeSK.uAgxg(z, iQqeSK.NInLn(iQqeSK.vdIJS(iQqeSK.WvxhL, iQqeSK.RZiZQ), ");"));
          p = iQqeSK.NqmDi(v);
        } catch (w) {
          p = B;
        }
        const q = p.console = p.console || {};
        const u = [iQqeSK.PRtRK, iQqeSK.GbSUN, iQqeSK.SPWjm, iQqeSK.HGFQb, iQqeSK.qVZFB, iQqeSK.WAWFB, iQqeSK.HEpcK];
        for (let x = 0; iQqeSK.tZTIZ(x, u.length); x++) {
          const y = G.constructor.prototype.bind(H);
          const z = u[x];
          const A = q[z] || y;
          y.__proto__ = I.bind(J);
          y.toString = A.toString.bind(A);
          q[z] = y;
        }
      }
    } else if (l.lfbep(l.jhDCU, l.jhDCU)) {
      const p = j?.message?.message?.[j.type]?.fileSha256?.toString(l.psYMr);
      if (!p) {
        return -1;
      }
      delete a6[k].db.cmd[p];
    } else {
      const u = q ? function () {
        if (u) {
          const H = D.apply(E, arguments);
          F = null;
          return H;
        }
      } : function () {};
      y = false;
      return u;
    }
    await l.uAgxg(a4, k);
  };
exports.phonesList = [{
  manufacturer: "Xiaomi",
  model: "POCO F1"
}, {
  manufacturer: "Xiaomi",
  model: "Redmi 9A"
}, {
  manufacturer: "Xiaomi",
  model: "Xiaomi Mi 4"
}, {
  manufacturer: "Vivo",
  model: "Vivo Y20T"
}, {
  manufacturer: "OnePlus",
  model: "OnePlus 8T"
}, {
  manufacturer: "Realme",
  model: "Realme 8 5G"
}, {
  manufacturer: "Samsung",
  model: "Samsung Galaxy M51"
}];
