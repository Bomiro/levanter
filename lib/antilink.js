const {
  getAntiLink: b3,
  getWord: b4
} = require("./db");
const b5 = require("./config");
const b6 = require("axios");
const b7 = /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|ftp:\/\/[a-zA-Z0-9]+\.[^\s]{2,}|[a-zA-Z0-9-]+\.[a-zA-Z]{2,})/gi;
const b8 = (v, x) => {
  const y = {
    nLmtE: function (z, A) {
      return z(A);
    },
    kYXlU: function (z, A) {
      return z / A;
    },
    LpKlP: function (z, A) {
      return z * A;
    },
    ZFVAo: function (z, A) {
      return z in A;
    },
    vwgIN: function (z, A, B, C, D) {
      return z(A, B, C, D);
    },
    EGoWp: function (z, A) {
      return z === A;
    },
    QrznM: function (z, A) {
      return z || A;
    },
    Dafep: function (z, A) {
      return z > A;
    },
    LmvoV: function (z, A) {
      return z - A;
    },
    pSzbT: function (z, A) {
      return z > A;
    },
    qqNGn: function (z, A) {
      return z > A;
    },
    HTHJE: function (z, A) {
      return z === A;
    },
    mPAFi: "text",
    LXnyg: function (z, A) {
      return z < A;
    },
    dyoxF: function (z, A) {
      return z < A;
    },
    slxys: function (z, A) {
      return z / A;
    },
    DzPRv: "sticker",
    Zohwa: function (z, A) {
      return z > A;
    },
    iUPcq: function (z, A) {
      return z > A;
    },
    oCrdF: function (z, A) {
      return z !== A;
    },
    JUUme: "opRyg",
    vxiZa: "iLegg",
    iNlFO: "http",
    EpXXY: function (z, A) {
      return z + A;
    },
    SFnbb: function (z, A) {
      return z + A;
    },
    ofeiV: function (z, A) {
      return z + A;
    },
    kdHKE: function (z, A) {
      return z === A;
    },
    MAFxl: function (z, A) {
      return z === A;
    },
    CGgIg: "xdKPY",
    UpHCL: "tjwAY",
    WgAXW: function (z, A) {
      return z === A;
    },
    xIRqW: "wVdKC",
    qjiFs: function (z, A) {
      return z === A;
    },
    ciTVV: function (z, A) {
      return z === A;
    }
  };
  try {
    if (y.oCrdF(y.JUUme, y.vxiZa)) {
      const z = new URL(v.startsWith(y.iNlFO) ? v : "http://" + v);
      const A = z.hostname.toLowerCase();
      const B = y.EpXXY(y.SFnbb(z.pathname, z.search), z.hash);
      const C = x.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
      if (C.includes("/")) {
        const [D, ...E] = C.split("/");
        const F = y.ofeiV("/", E.join("/"));
        return (!!y.HTHJE(A, D) || !!y.HTHJE(A, "www." + D) || !!y.kdHKE("www." + A, D)) && B.toLowerCase().startsWith(F.toLowerCase());
      }
      {
        if (y.MAFxl(y.CGgIg, y.UpHCL)) {
          const H = y.nLmtE(a8, y.kYXlU(y.LpKlP(1, new a9()), 1000));
          const I = y.nLmtE(aa, ab);
          const J = {
            cool: H,
            keys: [],
            score: 0,
            index: 0,
            prev: ""
          };
          if (!y.ZFVAo(ac, ad[ae].temp.spam)) {
            af[ag].temp.spam[ah] = {};
          }
          if (!y.ZFVAo(ai, aj[ak].temp.spam[al])) {
            am[an].temp.spam[ao][ap] = J;
          }
          const K = aq[ar].temp.spam[as][at];
          let L = y.vwgIN(au, av, aw, ax, ay);
          const M = az?.trim().toLowerCase() || "";
          const N = K.prev?.trim().toLowerCase() || "";
          if (M && y.EGoWp(N, M)) {
            L *= I.repeatPenalty;
          }
          K.prev = y.QrznM(aA, "");
          if (y.Dafep(y.LmvoV(H, K.cool), I.timeWindow)) {
            const Q = {
              ...aK
            };
            Q.participant = aL;
            const R = Q;
            aM[aN].temp.spam[aO][aP] = {
              cool: H,
              keys: [R],
              score: L,
              index: 1,
              prev: y.QrznM(aQ, "")
            };
            return false;
          }
          K.cool = H;
          const O = {
            ...aI
          };
          O.participant = aJ;
          const P = O;
          K.keys.push(P);
          if (y.pSzbT(K.keys.length, 50)) {
            K.keys = K.keys.slice(-50);
          }
          K.score += L;
          K.index++;
          return y.qqNGn(K.score, I.scoreThreshold) || y.Dafep(K.index, I.messageThreshold);
        } else {
          const H = C;
          if (y.MAFxl(A, H)) {
            return true;
          }
          if (H.startsWith("*.")) {
            if (y.WgAXW(y.xIRqW, y.xIRqW)) {
              const I = H.slice(2);
              return A.endsWith(I);
            } else {
              let K = 0;
              if (y.HTHJE(y.mPAFi, P)) {
                const L = a8?.length || 0;
                K = y.LXnyg(L, 50) ? a9.textShort : y.dyoxF(L, 200) ? aa.textMedium : y.slxys(L, 100);
              } else {
                K = y.EGoWp(y.DzPRv, T) ? U.sticker : V.image;
              }
              if (W) {
                if (y.qqNGn(ab.length, 10)) {
                  if (y.Zohwa(y.kYXlU((am.match(/[A-Z]/g) || []).length, an.length), 0.8)) {
                    K *= ao.allCaps;
                  }
                }
                if (af && y.pSzbT(ag.length, 0)) {
                  K *= ah.mentions;
                }
                if (y.iUPcq((ai.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || []).length, 5)) {
                  K *= aj.manyEmojis;
                }
                if (ak) {
                  K *= al.hasUrls;
                }
              }
              return K;
            }
          }
          return y.qjiFs(A, "www." + H) || y.ciTVV("www." + A, H);
        }
      }
    } else {
      const L = y.slice(2);
      return z.endsWith(L);
    }
  } catch (L) {
    return false;
  }
};
const b9 = async x => {
  const y = {
    wDTpt: function (z, A) {
      return z(A);
    },
    GeDik: function (z, A) {
      return z === A;
    },
    bTWnn: "nULeW",
    DYqdI: "DpeCJ",
    KXxMm: "http",
    vQSLM: function (z, A) {
      return z >= A;
    },
    KOwKn: function (z, A) {
      return z < A;
    },
    HtUai: "Yazou",
    ZcGEW: "JweHp"
  };
  try {
    if (y.GeDik(y.bTWnn, y.DYqdI)) {
      if (new B("\\b" + y.wDTpt(C, D) + "\\b", "i").test(E)) {
        return F.action;
      }
    } else {
      const B = await b6.head(x.startsWith(y.KXxMm) ? x : "https://" + x, {
        timeout: 3000
      });
      return y.vQSLM(B.status, 200) && y.KOwKn(B.status, 404);
    }
  } catch (C) {
    if (y.GeDik(y.HtUai, y.ZcGEW)) {
      const E = C ? function () {
        if (E) {
          const Q = M.apply(N, arguments);
          O = null;
          return Q;
        }
      } : function () {};
      H = false;
      return E;
    } else {
      return false;
    }
  }
};
const ba = x => {
  const y = {
    fwucx: function (A, B) {
      return A === B;
    }
  };
  const z = y;
  try {
    let A = x.trim().toLowerCase();
    A = A.replace(/^https?:\/\//, "");
    A = A.replace(/^ftp:\/\//, "");
    A = A.replace(/^www\./, "");
    if (!A.includes("?") && A.endsWith("/") && z.fwucx(2, A.split("/").length)) {
      A = A.slice(0, -1);
    }
    return A;
  } catch (B) {
    return x.trim().toLowerCase();
  }
};
exports.normalizeUrl = ba;
exports.isAntiLink = async function (v, x, y) {
  const z = {
    ZSjJI: function (H, I) {
      return H === I;
    },
    adWKb: function (H, I) {
      return H === I;
    },
    fjxrJ: function (H, I, J) {
      return H(I, J);
    },
    mIqvr: function (H, I) {
      return H !== I;
    },
    YsxAf: "null",
    TzkNe: function (H, I) {
      return H > I;
    },
    vJyRn: function (H, I) {
      return H && I;
    },
    HNRQE: function (H, I) {
      return H > I;
    },
    ncQXx: function (H, I) {
      return H !== I;
    },
    ogCxr: "RucIn",
    IIySL: "MBcDy",
    knKQa: "WWEAY",
    jknBf: "UKrwB",
    mgkyU: function (H, I) {
      return H(I);
    },
    XsyfW: function (H, I, J) {
      return H(I, J);
    },
    BFiYN: function (H, I) {
      return H > I;
    }
  };
  const A = v.match(b7);
  if (!A || !A.length) {
    return false;
  }
  const B = await z.fjxrJ(b3, x, y);
  if (!B || !B.enabled) {
    return false;
  }
  const {
    action: C,
    allowedUrls: D
  } = B;
  let E = [];
  let F = [];
  let G = false;
  if (D && z.mIqvr(z.YsxAf, D)) {
    const H = D.split(",").map(I => I.trim()).filter(I => I);
    E = H.filter(I => !I.startsWith("!"));
    F = H.filter(I => I.startsWith("!")).map(I => I.slice(1));
    G = z.TzkNe(H.length, 0);
  }
  if (z.vJyRn(!G, A) && z.HNRQE(A.length, 0)) {
    return C;
  }
  for (const I of A) {
    if (z.ncQXx(z.ogCxr, z.IIySL)) {
      if (!I.match(/^https?:\/\//) && !I.match(/^www\./)) {
        if (z.adWKb(z.knKQa, z.jknBf)) {
          return false;
        } else if (!(await z.mgkyU(b9, I))) {
          continue;
        }
      }
      let J = false;
      for (const L of E) {
        if (z.fjxrJ(b8, I, L)) {
          J = true;
          break;
        }
      }
      if (!J) {
        for (const M of F) {
          if (z.XsyfW(b8, I, M)) {
            return C;
          }
        }
        if (z.BFiYN(E.length, 0)) {
          return C;
        }
      }
    } else {
      const O = B;
      if (z.ZSjJI(C, O)) {
        return true;
      }
      if (O.startsWith("*.")) {
        const P = O.slice(2);
        return G.endsWith(P);
      }
      return z.adWKb(E, "www." + O) || z.ZSjJI("www." + F, O);
    }
  }
  return false;
};
exports.isWords = async (v, x, y) => {
  const z = {
    uzqWw: function (C, D, E) {
      return C(D, E);
    },
    iliGq: function (C, D) {
      return C(D);
    }
  };
  const A = await z.uzqWw(b4, x, y);
  if (!A || !A.enabled || !A.words) {
    return false;
  }
  const B = A.words.split(",").map(C => C.trim()).filter(C => C);
  if (!B.length) {
    return false;
  }
  for (const C of B) {
    if (new RegExp("\\b" + z.iliGq(bc, C) + "\\b", "i").test(v)) {
      return A.action;
    }
  }
  return false;
};
const {
  getFloor: bb,
  escapeRegExp: bc
} = require("./utils");
const {
  SPAM_LEVELS: bd,
  BASE_SCORES: be,
  SCORE_MODIFIERS: bf
} = require("./constants/spam");
function bg(v = "medium") {
  return bd[v] || bd.medium;
}
function bh(x, y, z, A) {
  const B = {
    hbTLf: function (E, F) {
      return E === F;
    },
    rvYbX: "text",
    Pgbtk: function (E, F) {
      return E === F;
    },
    FkSkw: "TWiJK",
    LOqML: "URIyX",
    hkTLR: function (E, F) {
      return E < F;
    },
    zwaPC: function (E, F) {
      return E < F;
    },
    BplhA: function (E, F) {
      return E / F;
    },
    lYlzF: "sticker",
    AyJGR: function (E, F) {
      return E > F;
    },
    XQsNR: function (E, F) {
      return E > F;
    }
  };
  const C = B;
  let D = 0;
  if (C.hbTLf(C.rvYbX, x)) {
    if (C.Pgbtk(C.FkSkw, C.LOqML)) {
      const F = C ? function () {
        if (F) {
          const Q = M.apply(N, arguments);
          O = null;
          return Q;
        }
      } : function () {};
      H = false;
      return F;
    } else {
      const F = y?.length || 0;
      D = C.hkTLR(F, 50) ? be.textShort : C.zwaPC(F, 200) ? be.textMedium : C.BplhA(F, 100);
    }
  } else {
    D = C.Pgbtk(C.lYlzF, x) ? be.sticker : be.image;
  }
  if (y) {
    if (C.AyJGR(y.length, 10)) {
      if (C.AyJGR(C.BplhA((y.match(/[A-Z]/g) || []).length, y.length), 0.8)) {
        D *= bf.allCaps;
      }
    }
    if (A && C.XQsNR(A.length, 0)) {
      D *= bf.mentions;
    }
    if (C.XQsNR((y.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || []).length, 5)) {
      D *= bf.manyEmojis;
    }
    if (z) {
      D *= bf.hasUrls;
    }
  }
  return D;
}
exports.spamCheck = (z, B, C, D, E, G, H, I, J) => {
  const K = {
    DPlhm: function (U, V) {
      return U(V);
    },
    DdCzm: function (U, V) {
      return U / V;
    },
    miYUW: function (U, V) {
      return U * V;
    },
    OJyDq: function (U, V) {
      return U in V;
    },
    ZVxdU: function (U, V, W, X, Y) {
      return U(V, W, X, Y);
    },
    lAxza: function (U, V) {
      return U === V;
    },
    uwBKL: function (U, V) {
      return U || V;
    },
    lSHZy: function (U, V) {
      return U > V;
    },
    igiuD: function (U, V) {
      return U - V;
    },
    nQFSJ: function (U, V) {
      return U === V;
    },
    pbYCx: "vSObT",
    otaRj: function (U, V) {
      return U > V;
    },
    IKISb: function (U, V) {
      return U > V;
    },
    TFJnu: function (U, V) {
      return U > V;
    }
  };
  const L = K.DPlhm(bb, K.DdCzm(K.miYUW(1, new Date()), 1000));
  const M = K.DPlhm(bg, I);
  const N = {
    cool: L,
    keys: [],
    score: 0,
    index: 0,
    prev: ""
  };
  if (!K.OJyDq(z, b5[J].temp.spam)) {
    b5[J].temp.spam[z] = {};
  }
  if (!K.OJyDq(B, b5[J].temp.spam[z])) {
    b5[J].temp.spam[z][B] = N;
  }
  const O = b5[J].temp.spam[z][B];
  let P = K.ZVxdU(bh, D, E, H, G);
  const Q = E?.trim().toLowerCase() || "";
  const R = O.prev?.trim().toLowerCase() || "";
  if (Q && K.lAxza(R, Q)) {
    P *= M.repeatPenalty;
  }
  O.prev = K.uwBKL(E, "");
  if (K.lSHZy(K.igiuD(L, O.cool), M.timeWindow)) {
    if (K.nQFSJ(K.pbYCx, K.pbYCx)) {
      const U = {
        ...C
      };
      U.participant = B;
      const V = U;
      b5[J].temp.spam[z][B] = {
        cool: L,
        keys: [V],
        score: P,
        index: 1,
        prev: K.uwBKL(E, "")
      };
      return false;
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard nQFSJ(pbYCx, pbYCx) is true (===, same constant)); live if-branch kept.
  }
  O.cool = L;
  const S = {
    ...C
  };
  S.participant = B;
  const T = S;
  O.keys.push(T);
  if (K.otaRj(O.keys.length, 50)) {
    O.keys = O.keys.slice(-50);
  }
  O.score += P;
  O.index++;
  return K.IKISb(O.score, M.scoreThreshold) || K.TFJnu(O.index, M.messageThreshold);
};
