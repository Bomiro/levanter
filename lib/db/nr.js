const {
  DataTypes: a9
} = require("sequelize");
const aa = require("../../config");
const ab = require("../config");
const ac = aa.DATABASE.define("nr", {
  uid: {
    type: a9.STRING,
    allowNull: false
  },
  cmd: {
    type: a9.TEXT,
    allowNull: false
  },
  session: {
    type: a9.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const ad = new RegExp("\\b\\w+\\b", "g");
const ae = parseInt(process.env.NR_CACHE_SIZE) || 1000;
const af = parseInt(process.env.NR_CACHE_TTL) || 3600000;
class ag {
  constructor(v, w) {
    this.maxSize = v;
    this.ttl = w;
    this.cache = new Map();
    this.stats = {
      hits: 0,
      misses: 0,
      evictions: 0
    };
  }
  get(v) {
    const w = {
      zNCQh: function (z, A) {
        return z > A;
      },
      vFasn: function (z, A) {
        return z - A;
      }
    };
    const x = w;
    const y = this.cache.get(v);
    if (y) {
      if (x.zNCQh(x.vFasn(Date.now(), y.timestamp), this.ttl)) {
        this.cache.delete(v);
        this.stats.misses++;
        return;
      } else {
        this.cache.delete(v);
        this.cache.set(v, y);
        this.stats.hits++;
        return y.value;
      }
    }
    this.stats.misses++;
  }
  set(v, w) {
    const x = {
      SEjfM: function (z, A) {
        return z >= A;
      }
    };
    const y = x;
    if (this.cache.has(v)) {
      this.cache.delete(v);
    }
    if (y.SEjfM(this.cache.size, this.maxSize)) {
      const z = this.cache.keys().next().value;
      this.cache.delete(z);
      this.stats.evictions++;
    }
    this.cache.set(v, {
      value: w,
      timestamp: Date.now()
    });
  }
  delete(q) {
    return this.cache.delete(q);
  }
  size() {
    return this.cache.size;
  }
  getStats() {
    const v = {
      gRpXA: function (z, A) {
        return z / A;
      },
      pmIss: function (z, A) {
        return z + A;
      }
    };
    const w = v;
    return {
      ...this.stats,
      size: this.cache.size,
      hitRate: w.gRpXA(this.stats.hits, w.pmIss(this.stats.hits, this.stats.misses)) || 0
    };
  }
  cleanup() {
    const v = {
      OQozu: function (z, A) {
        return z > A;
      },
      sZhmg: function (z, A) {
        return z - A;
      }
    };
    const w = v;
    const x = Date.now();
    for (const [y, z] of this.cache.entries()) {
      if (w.OQozu(w.sZhmg(x, z.timestamp), this.ttl)) {
        this.cache.delete(y);
      }
    }
  }
}
const ah = new ag(ae, af);
setInterval(() => ah.cleanup(), 600000).unref();
const ai = {
  valid: false,
  error: "Command string too long (max 5000 characters)"
};
const aj = {
  valid: true
};
const ak = {
  valid: false,
  error: "Session must be a non-empty string"
};
const al = {
  valid: false,
  error: "UID must be a non-empty string"
};
const am = {
  valid: false,
  error: "Command must be a non-empty string"
};
const an = (q, v) => q + "-" + v;
const ao = (q, v, w) => q && typeof q == "string" && q.trim().length !== 0 ? v && typeof v == "string" && v.trim().length !== 0 ? w && typeof w == "string" ? q.length > 5000 ? ai : aj : ak : al : am;
const ap = q => {
  const v = q.match(ad) || [];
  return Array.from(new Set(v));
};
const aq = (q, v) => ab[v] && ab[v].cammands ? q.filter(w => !!ab[v].cammands[w]) : [];
exports.zushi = async (x, y, z) => {
  const A = {
    ZmJwt: function (B, C) {
      return B / C;
    },
    sfRAE: function (B, C) {
      return B + C;
    },
    RsRwP: function (B, C) {
      return B !== C;
    },
    nYeZJ: "eiMVG",
    XfAZI: "ltKnQ",
    UtPmx: function (B, C, D, E) {
      return B(C, D, E);
    },
    iLeKm: function (B, C, D) {
      return B(C, D);
    },
    MbYEq: function (B, C) {
      return B(C);
    },
    RZTzu: function (B, C) {
      return B === C;
    },
    HzfwQ: "No valid commands provided",
    okxmh: function (B, C) {
      return B > C;
    },
    reiLS: "Commands already allowed",
    MMDuI: function (B, C) {
      return B === C;
    },
    HDpuE: "NNGBn",
    WbTXi: "[NR DB] Error in zushi:",
    nxlOv: "Database error: "
  };
  try {
    if (A.RsRwP(A.nYeZJ, A.XfAZI)) {
      const B = A.UtPmx(ao, x, y, z);
      if (!B.valid) {
        return {
          error: B.error
        };
      }
      ah.delete(A.iLeKm(an, z, y));
      x = x.toLowerCase().trim();
      const C = {
        uid: y,
        session: z
      };
      const D = {
        uid: y,
        cmd: "",
        session: z
      };
      const E = {
        where: C,
        defaults: D
      };
      const [F, G] = await ac.findOrCreate(E);
      let H = A.MbYEq(ap, x);
      H = A.iLeKm(aq, H, z);
      if (A.RZTzu(0, H.length)) {
        return {
          error: A.HzfwQ,
          invalidCommands: A.MbYEq(ap, x)
        };
      }
      if (G) {
        await F.update({
          cmd: H.join(",")
        });
        return H;
      }
      const I = F.dataValues.cmd.split(",").filter(Boolean);
      const J = H.filter(L => I.includes(L));
      if (A.okxmh(J.length, 0)) {
        return {
          error: A.reiLS,
          duplicates: J,
          existing: I
        };
      }
      const K = [...I, ...H];
      await F.update({
        cmd: K.join(",")
      });
      return H;
    } else {
      return {
        ...this.stats,
        size: this.cache.size,
        hitRate: A.ZmJwt(this.stats.hits, A.sfRAE(this.stats.hits, this.stats.misses)) || 0
      };
    }
  } catch (M) {
    if (A.MMDuI(A.HDpuE, A.HDpuE)) {
      console.error(A.WbTXi, M.message);
      return {
        error: A.sfRAE(A.nxlOv, M.message)
      };
    } else {
      const O = this.cache.keys().next().value;
      this.cache.delete(O);
      this.stats.evictions++;
    }
  }
};
exports.yami = async (y, z, A, B) => {
  const C = {
    rebrx: "(((.+)+)+)+$",
    VetZo: function (D, E) {
      return D !== E;
    },
    XTohm: "rzoQq",
    WPLMQ: function (D, E) {
      return D || E;
    },
    zgbrx: function (D, E, F) {
      return D(E, F);
    },
    tqvKH: function (D, E) {
      return D === E;
    },
    UDebk: function (D, E) {
      return D(E);
    },
    rGfjW: function (D, E) {
      return D(E);
    },
    viVKp: function (D, E) {
      return D === E;
    },
    LaTjV: "syEXJ",
    DAzIX: "MkJgL",
    GPlOj: function (D, E) {
      return D !== E;
    },
    JisKy: function (D, E) {
      return D === E;
    },
    PRVDt: "gDtHm",
    fdVWZ: "urWZN",
    abzRP: "[NR DB] Error in yami:"
  };
  try {
    if (C.VetZo(C.XTohm, C.XTohm)) {
      const E = C.constructor.prototype.bind(D);
      const F = E[F];
      const G = G[F] || E;
      E.__proto__ = H.bind(I);
      E.toString = G.toString.bind(G);
      J[F] = E;
    } else {
      if (C.WPLMQ(!y, !z)) {
        return null;
      }
      const E = C.zgbrx(an, z, y);
      const F = B ? C.zgbrx(an, z, B) : null;
      if (F && C.tqvKH(undefined, ah.get(F)) && B) {
        const G = {
          uid: B,
          session: z
        };
        const H = {
          where: G
        };
        const I = await ac.findOne(H);
        const J = I && I.dataValues.cmd.length ? C.UDebk(ap, I.dataValues.cmd) : null;
        ah.set(F, J);
      }
      if (C.tqvKH(undefined, ah.get(E))) {
        const K = {
          uid: y,
          session: z
        };
        const L = {
          where: K
        };
        const M = await ac.findOne(L);
        const N = M && M.dataValues.cmd.length ? C.rGfjW(ap, M.dataValues.cmd) : null;
        ah.set(E, N);
      }
      if (A) {
        if (C.viVKp(C.LaTjV, C.DAzIX)) {
          return w.toString().search(LsAYxg.rebrx).toString().constructor(x).search(LsAYxg.rebrx);
        } else {
          let P = [];
          const Q = ah.get(E);
          const R = F ? ah.get(F) : null;
          if (Q) {
            P = [...Q];
          }
          if (B && C.GPlOj(B, y) && R) {
            P = [...P, ...R];
          }
          if (P.length) {
            return new Set(P);
          } else {
            return null;
          }
        }
      }
      return ah.get(E);
    }
  } catch (S) {
    if (C.JisKy(C.PRVDt, C.fdVWZ)) {
      w = x;
    } else {
      console.error(C.abzRP, S.message);
      return null;
    }
  }
};
exports.ope = async (x, y, z) => {
  const A = {
    LIEyO: function (B, C) {
      return B > C;
    },
    EVyHk: function (B, C) {
      return B - C;
    },
    shXQs: function (B, C, D, E) {
      return B(C, D, E);
    },
    sUTyA: function (B, C, D) {
      return B(C, D);
    },
    xGrBF: "No commands found for this user/group",
    tAZTY: function (B, C) {
      return B === C;
    },
    AWOyO: "all",
    ArEgN: function (B, C) {
      return B(C);
    },
    HdDEv: function (B, C) {
      return B === C;
    },
    aizHE: "Command not found",
    RZxiv: "gDvLU",
    tBvlC: "[NR DB] Error in ope:",
    KvBmq: function (B, C) {
      return B + C;
    },
    gamuK: "Database error: "
  };
  try {
    const B = A.shXQs(ao, y, x, z);
    if (!B.valid) {
      return {
        error: B.error
      };
    }
    ah.delete(A.sUTyA(an, z, x));
    y = y.toLowerCase().trim();
    const C = {
      uid: x,
      session: z
    };
    const D = {
      where: C
    };
    const E = await ac.findOne(D);
    const F = {
      error: A.xGrBF
    };
    if (!E) {
      return F;
    }
    if (A.tAZTY(A.AWOyO, y)) {
      await E.destroy();
      return A.AWOyO;
    }
    const G = E.dataValues.cmd.split(",").filter(Boolean);
    const H = new Set(A.ArEgN(ap, y));
    const I = G.filter(K => !H.has(K));
    const J = G.filter(K => H.has(K));
    if (A.HdDEv(0, J.length)) {
      return {
        error: A.aizHE,
        notFound: Array.from(H),
        existing: G
      };
    } else {
      if (A.tAZTY(0, I.length)) {
        await E.destroy();
      } else {
        await E.update({
          cmd: I.join(",")
        });
      }
      return J;
    }
  } catch (K) {
    if (A.tAZTY(A.RZxiv, A.RZxiv)) {
      console.error(A.tBvlC, K.message);
      return {
        error: A.KvBmq(A.gamuK, K.message)
      };
    } else {
      const M = v.now();
      for (const [N, O] of this.cache.entries()) {
        if (A.LIEyO(A.EVyHk(M, O.timestamp), this.ttl)) {
          this.cache.delete(N);
        }
      }
    }
  }
};
exports.getCacheStats = () => ah.getStats();
exports.LRUCache = ag;
