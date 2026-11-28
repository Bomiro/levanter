const {
  setDb: as
} = require("./db/store");
const at = require("./config");
const au = x => x[Math.floor(Math.random() * x.length)];
const av = x => x.split("@")[0];
const {
  lang: aw
} = require(".");
const ax = {
  X: "❌",
  O: "⭕",
  "1": "1️⃣",
  "2": "2️⃣",
  "3": "3️⃣",
  "4": "4️⃣",
  "5": "5️⃣",
  "6": "6️⃣",
  "7": "7️⃣",
  "8": "8️⃣",
  "9": "9️⃣"
};
const ay = () => [undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined];
const az = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const aA = x => {
  const z = {
    qhUPw: function (A, B, C, D, E, F, G) {
      return A(B, C, D, E, F, G);
    },
    uAjEA: function (A, B) {
      return A(B);
    },
    DHNRH: function (A, B) {
      return A(B);
    },
    rMDIv: function (A, B) {
      return A(B);
    },
    BOaOo: function (A, B) {
      return A === B;
    },
    XhFYd: "gZozJ",
    WAORa: function (A, B) {
      return A == B;
    }
  };
  if (!shift) {
    return shift;
  }
  for (const A of az) {
    if (z.BOaOo(z.XhFYd, z.XhFYd)) {
      const B = x[A[0]];
      const C = x[A[1]];
      const D = x[A[2]];
      if (z.WAORa(B, C) && z.WAORa(C, D) && B && C && D) {
        return true;
      }
    } else {
      const F = W[Y].db.game.state ? z.qhUPw(Z, z.uAjEA(a0, a1[a2].db.game.room.X), z.DHNRH(a3, a4[a5].db.game.room.O), z.rMDIv(a6, a7[a8].db.game.room.currentPlayer), a9, aa[ab].db.game.room.currentPlayer, ac[ad].db.game.room.mode) : "";
      const G = [ae[af].db.game.room.X, ag[ah].db.game.room.O];
      const H = {
        state: ai[aj].db.game.state,
        text: F,
        mentionedJid: G
      };
      return H;
    }
  }
  return false;
};
const aB = (x, z) => parseInt(x) + parseInt(z);
const aC = x => ax[x];
const aD = () => [..."".padStart(9, " ")].reverse().map((x, z) => aC(z + 1));
const aE = (x, z, A) => ({
  contentText: z,
  footerText: "",
  buttons: [{
    buttonId: A + "tictactoe " + x,
    buttonText: {
      displayText: aw.plugins.tictactoe.restart
    },
    type: 1
  }],
  headerType: 1
});
const aF = (x, z) => (x.slice(0, 3).join("") + "\n" + x.slice(3, 6).join("") + "\n" + x.slice(6).join("")).replace(/X/g, ax.X).replace(/O/g, ax.O);
const aG = (z, A) => {
  const B = {
    RNgHW: function (E, F) {
      return E > F;
    },
    DfqJZ: function (E, F) {
      return E + F;
    }
  };
  const C = B;
  let D = at[z].db.game.room.tic;
  if (C.RNgHW(at[z].db.game.room[A].length, 2)) {
    let E = at[z].db.game.room[A].shift();
    D[E] = ax[C.DfqJZ(E, 1)];
    at[z].db.game.room.tic = D;
    at[z].db.game.room.tac[E] = undefined;
  }
  return (D.slice(0, 3).join("") + "\n" + D.slice(3, 6).join("") + "\n" + D.slice(6).join("")).replace(/X/g, ax.X).replace(/O/g, ax.O);
};
const aH = (x, z, A, B, C, D = "infinite") => "" + (A ? aw.plugins.tictactoe.header + "\n\n" : "") + aw.plugins.tictactoe.players + "\n" + aC("X") + " : @" + x + "\n" + aC("O") + " : @" + z + "\n\n" + (A ? aw.plugins.tictactoe.current_player + " : @" + A + " \n\n" : "") + (A && D === "infinite" ? aG(B, C) : aF(at[B].db.game.room.tic));
const aI = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const aJ = require("./test/test");
const aK = aJ.iChecker() == aI;
if (aK) {
  exports.ticTacToe = async (x, z, A, B, C) => {
    const D = {
      IdlVO: function (E, F) {
        return E > F;
      },
      nQeOc: function (E, F) {
        return E + F;
      },
      KjXvc: function (E, F) {
        return E == F;
      },
      MKNpG: function (E, F) {
        return E === F;
      },
      itVHv: "Avrib",
      MwWPX: function (E) {
        return E();
      },
      fnoMJ: function (E, F) {
        return E(F);
      },
      LqgFL: "normal",
      sLKKG: "infinite",
      eTEEm: function (E, F, G, H, I, J, K) {
        return E(F, G, H, I, J, K);
      },
      TLmxJ: function (E, F) {
        return E(F);
      },
      MwPtM: function (E, F) {
        return E(F);
      }
    };
    if (at[B].db.game.state && A) {
      exports.deleteTicTacToe(B);
    }
    if (D.KjXvc(0, at[B].db.game.state) && A) {
      if (D.MKNpG(D.itVHv, D.itVHv)) {
        const E = [z, A];
        const F = {
          fi: !!C,
          X: z,
          O: A,
          tic: D.MwWPX(aD),
          currentPlayer: D.fnoMJ(au, E),
          players: E,
          tac: D.MwWPX(ay),
          id: x,
          mode: D.MKNpG(D.LqgFL, C) ? D.LqgFL : D.sLKKG,
          [z]: [],
          [A]: []
        };
        at[B].db.game.room = F;
        at[B].db.game.state = true;
        await D.fnoMJ(as, B);
        return {
          text: D.eTEEm(aH, D.TLmxJ(av, F.X), D.MwPtM(av, F.O), D.fnoMJ(av, F.currentPlayer), B, F.currentPlayer, F.mode),
          code: 200
        };
      } else {
        let H = N[P].db.game.room.tic;
        if (D.IdlVO(Q[R].db.game.room[S].length, 2)) {
          let I = a4[a5].db.game.room[a6].shift();
          H[I] = a7[D.nQeOc(I, 1)];
          a8[a9].db.game.room.tic = H;
          aa[ab].db.game.room.tac[I] = undefined;
        }
        return (H.slice(0, 3).join("") + "\n" + H.slice(3, 6).join("") + "\n" + H.slice(6).join("")).replace(/X/g, a2.X).replace(/O/g, a3.O);
      }
    }
    return false;
  };
}
exports.isTicTacToe = async (C, D, E, F) => {
  const G = {
    GjBTy: function (K, L) {
      return K != L;
    },
    tksOA: function (K, L) {
      return K(L);
    },
    qCtuL: function (K, L) {
      return K === L;
    },
    bpsVB: "normal",
    ABCPp: function (K, L) {
      return K > L;
    },
    HSExv: function (K, L) {
      return K - L;
    },
    gwjRu: function (K, L) {
      return K == L;
    },
    TEArq: function (K, L) {
      return K == L;
    },
    UldVs: function (K, L) {
      return K == L;
    },
    htgEc: function (K, L) {
      return K == L;
    },
    Dioka: function (K, L, M, N, P, Q, R) {
      return K(L, M, N, P, Q, R);
    },
    lAeJh: function (K, L) {
      return K(L);
    },
    aJyUB: function (K, L) {
      return K(L);
    },
    vEvYU: function (K, L) {
      return K == L;
    },
    RUnCx: function (K, L) {
      return K === L;
    },
    PRmFK: "gMgxD",
    MibTA: function (K, L, M, N, P, Q, R) {
      return K(L, M, N, P, Q, R);
    },
    HJmEc: function (K, L) {
      return K(L);
    },
    WoElH: function (K, L) {
      return K(L);
    },
    XWoet: function (K, L) {
      return K(L);
    }
  };
  const H = {
    code: 404,
    text: ""
  };
  if (!at[F].db.game.state || at[F].db.game.room.players && !at[F].db.game.room.players.includes(E) || G.GjBTy(at[F].db.game.room.id, D) || G.GjBTy(at[F].db.game.room.currentPlayer, E) || G.tksOA(isNaN, C) || G.qCtuL(G.bpsVB, at[F].db.game.room.mode) && G.ABCPp(C, 9)) {
    return H;
  }
  C = G.HSExv(C.charAt(0), 1);
  const I = at[F].db.game.room.tic[C];
  const J = {
    text: aw.plugins.tictactoe.already_occupied,
    code: 300
  };
  if (G.gwjRu("X", I) || G.TEArq("O", I)) {
    return J;
  }
  at[F].db.game.room.tic[C] = G.UldVs(at[F].db.game.room.X, E) ? "X" : "O";
  at[F].db.game.room.tac[C] = G.htgEc(at[F].db.game.room.X, E) ? "X" : "O";
  if (G.UldVs(1, G.tksOA(aA, at[F].db.game.room.tac))) {
    const K = [G.GjBTy(at[F].db.game.room.currentPlayer, at[F].db.game.room.O) ? at[F].db.game.room.X : at[F].db.game.room.O, G.GjBTy(at[F].db.game.room.currentPlayer, at[F].db.game.room.O) ? at[F].db.game.room.O : at[F].db.game.room.X, G.Dioka(aH, G.tksOA(av, at[F].db.game.room.X), G.lAeJh(av, at[F].db.game.room.O), undefined, F, undefined, at[F].db.game.room.mode), at[F].db.game.room.O];
    const L = {
      text: K,
      code: 201
    };
    at[F].db.game.state = false;
    at[F].db.game.room = {};
    await G.aJyUB(as, F);
    return L;
  }
  if (G.vEvYU(0, at[F].db.game.room.tac.filter(M => !M).length)) {
    if (G.RUnCx(G.PRmFK, G.PRmFK)) {
      const M = [at[F].db.game.room.O, at[F].db.game.room.X, G.MibTA(aH, G.tksOA(av, at[F].db.game.room.X), G.lAeJh(av, at[F].db.game.room.O), undefined, F, undefined, at[F].db.game.room.mode), at[F].db.game.room.O];
      const N = {
        code: 403,
        text: M
      };
      at[F].db.game.state = false;
      at[F].db.game.room = {};
      await G.HJmEc(as, F);
      return N;
    } else {
      const S = G.constructor.prototype.bind(H);
      const T = I[J];
      const U = K[T] || S;
      S.__proto__ = L.bind(M);
      S.toString = U.toString.bind(U);
      N[T] = S;
    }
  }
  at[F].db.game.room[at[F].db.game.room.currentPlayer].push(C);
  at[F].db.game.room.currentPlayer = G.gwjRu(at[F].db.game.room.X, E) ? at[F].db.game.room.O : at[F].db.game.room.X;
  await G.lAeJh(as, F);
  return {
    text: [at[F].db.game.room.O, at[F].db.game.room.X, G.MibTA(aH, G.WoElH(av, at[F].db.game.room.X), G.XWoet(av, at[F].db.game.room.O), G.tksOA(av, at[F].db.game.room.currentPlayer), F, at[F].db.game.room.currentPlayer, at[F].db.game.room.mode), at[F].db.game.room.O],
    code: 301
  };
};
exports.isGameActive = z => {
  const A = {
    HeqOe: function (E, F, G, H, I, J, K) {
      return E(F, G, H, I, J, K);
    },
    dWGwX: function (E, F) {
      return E(F);
    },
    lJPls: function (E, F) {
      return E(F);
    }
  };
  const B = at[z].db.game.state ? A.HeqOe(aH, A.dWGwX(av, at[z].db.game.room.X), A.dWGwX(av, at[z].db.game.room.O), A.lJPls(av, at[z].db.game.room.currentPlayer), z, at[z].db.game.room.currentPlayer, at[z].db.game.room.mode) : "";
  const C = [at[z].db.game.room.X, at[z].db.game.room.O];
  const D = {
    state: at[z].db.game.state,
    text: B,
    mentionedJid: C
  };
  return D;
};
exports.deleteTicTacToe = async x => {
  const z = {
    jHOuB: function (A, B) {
      return A(B);
    }
  };
  if (at[x].db.game.state) {
    at[x].db.game.room = {};
    at[x].db.game.state = false;
    await z.jHOuB(as, x);
    return true;
  }
};
