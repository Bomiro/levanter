const {
  lang: ai
} = require(".");
const {
  setVotes: aj,
  getVotes: ak
} = require("./db/vote");
const al = /[0-9]+(-[0-9]+|)(@g\.us|@s\.whatsapp\.net)/g;
const am = m => [...m].map(p => p.codePointAt(0).toString(16)).join("-");
const an = p => {
  const q = {
    LkxGi: function (z, A) {
      return z && A;
    }
  };
  const v = q;
  const w = new Set();
  return (p = p.toLowerCase()).split("\n").reduce((x, y) => {
    if (y.startsWith("o")) {
      const [, z, A] = y.split("|");
      if (v.LkxGi(z, A) && !w.has(z.trim())) {
        x.push({
          emoji: z.trim(),
          option: A.trim()
        });
        w.add(z.trim());
      }
    }
    return x;
  }, []);
};
const ao = m => {
  const p = {
    BRiRE: function (v, w) {
      return v(w);
    }
  };
  const q = {};
  for (const v of m) {
    q[p.BRiRE(am, v.emoji)] = {
      v: [],
      e: v.emoji,
      o: v.option
    };
  }
  return q;
};
const ap = (m, p, q, v) => ({
  question: m,
  options: p,
  voted: ao(p),
  msg: q,
  force: v,
  total: []
});
const aq = m => {
  const p = (m = m.toLowerCase()).split("\n").find(v => v.startsWith("q|"));
  if (!p) {
    throw new Error(ai.plugins.vote.question_required);
  }
  const [, q] = p.split("|");
  return q.trim();
};
const ar = m => {
  const p = {
    exqra: function (w, x) {
      return w(x);
    },
    PYoAL: function (w, z) {
      return w === z;
    },
    VfrVu: "MFNVH",
    eUzXH: function (w, z) {
      return w * z;
    },
    cMefT: function (w, z) {
      return w / z;
    }
  };
  const q = m.total.length;
  let v = m.question + "\n";
  for (const w in m.voted) {
    if (p.PYoAL(p.VfrVu, p.VfrVu)) {
      const {
        e: x,
        v: y,
        o: z
      } = m.voted[w];
      v += z + " (" + x + ") *" + p.eUzXH(p.cMefT(y.length, q), 100).toFixed(0) + "%*\n";
    } else {
      const B = D.text.toLowerCase();
      const C = E[F].options.find(R => R.option === B);
      if (C) {
        G.text = C.emoji;
        H = p.exqra(I, J.text);
        K = L[M].voted[N];
      }
    }
  }
  v += "\n" + ai.plugins.vote.total_vote.format(q) + "\n\n" + ai.plugins.vote.vote;
  return v;
};
let as;
exports.newVote = async function (m, q) {
  const v = {
    QtLwE: function (x, y) {
      return x(y);
    },
    wUCJU: function (z, A) {
      return z > A;
    },
    YyXdg: function (z, A) {
      return z in A;
    },
    NCPRS: "result",
    mmOjn: function (z, A) {
      return z === A;
    },
    yoKFH: "CWsOL",
    hYvLG: function (z, A) {
      return z === A;
    },
    PMzuu: function (z, A) {
      return z !== A;
    },
    wUwPd: "LKUDR",
    rGEzd: "ZjFft",
    jnMYT: function (z, A) {
      return z * A;
    },
    tYnbh: function (z, A) {
      return z / A;
    },
    CDLQz: "delete",
    KVrrN: function (x, y, z) {
      return x(y, z);
    },
    nXUTu: function (z, A) {
      return z < A;
    },
    idTvd: "--force",
    ebJcx: function (x, y, z, A, B) {
      return x(y, z, A, B);
    },
    MFhuo: function (x, y, z, A, B) {
      return x(y, z, A, B);
    }
  };
  let w;
  as = await v.QtLwE(ak, m.id);
  if (al.test(q)) {
    const x = q.match(al);
    if (v.wUCJU(x.length, 1)) {
      w = x;
    } else {
      m.jid = x[0];
    }
  }
  if (v.YyXdg(m.jid, as) && !q) {
    return [as[m.jid].msg];
  }
  if (q.startsWith(v.NCPRS)) {
    if (v.mmOjn(v.yoKFH, v.yoKFH)) {
      if (!v.YyXdg(m.jid, as)) {
        return [ai.plugins.vote.no_vote];
      }
      const y = as[m.jid].total.length;
      if (v.hYvLG(0, y)) {
        return [ai.plugins.vote.total_vote.format(0)];
      }
      let z = as[m.jid].question + "\n";
      for (const A in as[m.jid].voted) {
        if (v.PMzuu(v.wUwPd, v.rGEzd)) {
          const {
            e: B,
            v: C
          } = as[m.jid].voted[A];
          const D = as[m.jid].options.find(F => F.emoji === B);
          const E = C.length;
          z += D.option + "(" + E + ") *" + v.jnMYT(v.tYnbh(E, y), 100).toFixed(0) + "%*\n";
        } else {
          const G = y ? function () {
            if (G) {
              const M = I.apply(J, arguments);
              K = null;
              return M;
            }
          } : function () {};
          D = false;
          return G;
        }
      }
      z += "\n" + ai.plugins.vote.total_vote.format(y);
      return [z];
    }
    // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard mmOjn(yoKFH, yoKFH) is true (===, same constant)); live if-branch kept.
  }
  if (q.startsWith(v.CDLQz)) {
    if (al.test(q)) {
      const H = q.match(al);
      for (const I of H) {
        delete as[I];
      }
    } else {
      if (!as[m.jid]) {
        return [ai.plugins.vote.no_vote];
      }
      delete as[m.jid];
    }
    await v.KVrrN(aj, as, m.id);
    return [ai.plugins.vote.vote_deleted];
  }
  if (v.YyXdg(m.jid, as)) {
    return [ai.plugins.vote.delete_vote];
  }
  {
    if (!q) {
      return [ai.plugins.vote.usage];
    }
    const J = v.QtLwE(an, q);
    if (v.nXUTu(J.length, 2)) {
      throw new Error(ai.plugins.vote.option_required);
    }
    const K = v.QtLwE(aq, q);
    if (!K) {
      throw new Error(ai.plugins.vote.question_required);
    }
    const L = K + "\n\n" + J.map(N => N.emoji + " - " + N.option).join("\n") + "\n\n*" + ai.plugins.vote.vote + "*";
    const M = q.includes(v.idTvd);
    if (w && v.wUCJU(w.length, 1)) {
      for (const N of w) {
        as[N] = v.ebJcx(ap, K, J, L, M);
      }
    } else {
      as[m.jid] = v.MFhuo(ap, K, J, L, M);
    }
    await v.KVrrN(aj, as, m.id);
    return [L, w];
  }
};
exports.participateInVote = async (x, y, z, A, B) => {
  const C = {
    BZaXJ: "3|1|0|2|4",
    rAwoA: function (K, L) {
      return K(L);
    },
    aCSci: function (K, L, M) {
      return K(L, M);
    },
    DaCgp: function (K, L) {
      return K in L;
    },
    iZkNS: function (K, L) {
      return K(L);
    },
    noiHN: function (K, L) {
      return K(L);
    },
    zEpBN: function (K, L, M) {
      return K(L, M);
    },
    lJoME: function (K, L) {
      return K(L);
    },
    XNXFE: "@s.whatsapp.net"
  };
  if (A) {
    const K = C.BZaXJ.split("|");
    let L = 0;
    while (true) {
      switch (K[L++]) {
        case "0":
          if (!as[x].voted[y] || as[x].voted[y].v.includes(z)) {
            return;
          }
          continue;
        case "1":
          y = C.rAwoA(am, y);
          continue;
        case "2":
          as[x].voted[y].v.push(z);
          as[x].total.push(z);
          await C.aCSci(aj, as, B);
          continue;
        case "3":
          as ||= await C.rAwoA(ak, B);
          if (!C.DaCgp(x, as) || !y || as[x].total.includes(z)) {
            return;
          }
          continue;
        case "4":
          return C.rAwoA(ar, as[x]);
      }
      break;
    }
  }
  const D = x;
  x = D.jid;
  z = D.participant;
  B = D.id;
  as ||= await C.iZkNS(ak, B);
  if (!D.isGroup || !C.DaCgp(D.jid, as) || as[x].total.includes(z)) {
    return;
  }
  if ((!D.reply_message || !D.reply_message.text || !D.text || !D.reply_message.text.includes(as[x].question)) && !as[x].force) {
    return;
  }
  y = C.noiHN(am, D.text);
  let E = as[x].voted[y];
  if (!E) {
    const M = D.text.toLowerCase();
    const N = as[x].options.find(O => O.option === M);
    if (N) {
      D.text = N.emoji;
      y = C.iZkNS(am, D.text);
      E = as[x].voted[y];
    }
  }
  if (!E) {
    if (as[x].force) {
      return {
        text: as[x].msg,
        option: {
          quoted: null
        }
      };
    } else {
      return undefined;
    }
  }
  as[x].voted[y].v = E.v.concat(z);
  as[x].total.push(z);
  await C.zEpBN(aj, as, B);
  const G = {
    mentionedJid: [D.participant]
  };
  const H = {
    contextInfo: G
  };
  const I = C.lJoME(ar, as[x]);
  const J = H;
  return {
    text: ai.plugins.vote.voted.format(D.participant.replace(C.XNXFE, ""), D.text, I),
    option: J
  };
};
