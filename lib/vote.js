const createDevtoolsCheck = function () {
  const p = {
    isEqual: function (w, z) {
      return w === z;
    },
    markerB: "pEbZQ"
  };
  const q = p;
  let v = true;
  return function (w, x) {
    const y = {
      isEqual: function (A, B) {
        return q.isEqual(A, B);
      },
      markerB: q.markerB
    };
    const z = v ? function () {
      if (x) {
        if (y.isEqual(y.markerB, y.markerB)) {
          const A = x.apply(w, arguments);
          x = null;
          return A;
        } else {
          q = v;
        }
      }
    } : function () {};
    v = false;
    return z;
  };
}();
const devtoolsCheck = createDevtoolsCheck(this, function () {
  const q = {
    regexPattern: "(((.+)+)+)+$"
  };
  return devtoolsCheck.toString().search(q.regexPattern).toString().constructor(devtoolsCheck).search(q.regexPattern);
});
devtoolsCheck();
const getGlobalObject = function () {
  const m = {
    callFn: function (q, v) {
      return q(v);
    },
    concat: function (q, v) {
      return q + v;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    notEqual: function (q, v) {
      return q !== v;
    },
    markerA: "MwtaK",
    markerD: "BaHAZ",
    andValue: function (q, v) {
      return q && v;
    },
    isEqual: function (q, v) {
      return q === v;
    },
    markerH: "ungel"
  };
  let p = true;
  return function (q, v) {
    const w = {
      callFn: function (x, y) {
        return m.callFn(x, y);
      },
      concat: function (z, A) {
        return m.concat(z, A);
      },
      functionPrefix: m.functionPrefix,
      returnThisSnippet: m.returnThisSnippet,
      notEqual: function (z, A) {
        return m.notEqual(z, A);
      },
      markerA: m.markerA,
      markerD: m.markerD,
      andValue: function (z, A) {
        return m.andValue(z, A);
      }
    };
    if (m.isEqual(m.markerH, m.markerH)) {
      const x = p ? function () {
        if (w.notEqual(w.markerA, w.markerD)) {
          if (v) {
            const y = v.apply(q, arguments);
            v = null;
            return y;
          }
        } else {
          let B;
          try {
            B = w.callFn(w, w.concat(w.concat(w.functionPrefix, w.returnThisSnippet), ");"))();
          } catch (C) {
            B = y;
          }
          return B;
        }
      } : function () {};
      p = false;
      return x;
    } else {
      const [, z, C] = w.split("|");
      if (w.andValue(z, C) && !x.has(z.trim())) {
        y.push({
          emoji: z.trim(),
          option: C.trim()
        });
        z.add(z.trim());
      }
    }
  };
}();
const consoleGuard = getGlobalObject(this, function () {
  const m = {
    callFn: function (x, y) {
      return x(y);
    },
    concat: function (z, A) {
      return z + A;
    },
    concat_2: function (z, A) {
      return z + A;
    },
    functionPrefix: "return (function() ",
    returnThisSnippet: "{}.constructor(\"return this\")( )",
    invoke: function (x) {
      return x();
    },
    logMethod: "log",
    warnMethod: "warn",
    infoMethod: "info",
    errorMethod: "error",
    exceptionMethod: "exception",
    tableMethod: "table",
    traceMethod: "trace",
    isLessThan: function (z, A) {
      return z < A;
    }
  };
  const p = function () {
    let x;
    try {
      x = m.callFn(Function, m.concat(m.concat_2(m.functionPrefix, m.returnThisSnippet), ");"))();
    } catch (y) {
      x = window;
    }
    return x;
  };
  const q = m.invoke(p);
  const v = q.console = q.console || {};
  const w = [m.logMethod, m.warnMethod, m.infoMethod, m.errorMethod, m.exceptionMethod, m.tableMethod, m.traceMethod];
  for (let x = 0; m.isLessThan(x, w.length); x++) {
    const y = getGlobalObject.constructor.prototype.bind(getGlobalObject);
    const z = w[x];
    const A = v[z] || y;
    y.__proto__ = getGlobalObject.bind(getGlobalObject);
    y.toString = A.toString.bind(A);
    v[z] = y;
  }
});
consoleGuard();
const {
  lang: lang
} = require(".");
const {
  setVotes: setVotes,
  getVotes: getVotes
} = require("./db/vote");
const jidRegex = /[0-9]+(-[0-9]+|)(@g\.us|@s\.whatsapp\.net)/g;
const emojiToHexKey = m => [...m].map(p => p.codePointAt(0).toString(16)).join("-");
const parseVoteOptions = p => {
  const q = {
    andValue: function (z, A) {
      return z && A;
    }
  };
  const v = q;
  const w = new Set();
  return (p = p.toLowerCase()).split("\n").reduce((x, y) => {
    if (y.startsWith("o")) {
      const [, z, A] = y.split("|");
      if (v.andValue(z, A) && !w.has(z.trim())) {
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
const buildVotedMap = m => {
  const p = {
    callFn: function (v, w) {
      return v(w);
    }
  };
  const q = {};
  for (const v of m) {
    q[p.callFn(emojiToHexKey, v.emoji)] = {
      v: [],
      e: v.emoji,
      o: v.option
    };
  }
  return q;
};
const newVoteObject = (m, p, q, v) => ({
  question: m,
  options: p,
  voted: buildVotedMap(p),
  msg: q,
  force: v,
  total: []
});
const parseVoteQuestion = m => {
  const p = (m = m.toLowerCase()).split("\n").find(v => v.startsWith("q|"));
  if (!p) {
    throw new Error(lang.plugins.vote.question_required);
  }
  const [, q] = p.split("|");
  return q.trim();
};
const renderVoteResults = m => {
  const p = {
    callFn: function (w, x) {
      return w(x);
    },
    isEqual: function (w, z) {
      return w === z;
    },
    markerC: "MFNVH",
    multiply: function (w, z) {
      return w * z;
    },
    divide: function (w, z) {
      return w / z;
    }
  };
  const q = m.total.length;
  let v = m.question + "\n";
  for (const w in m.voted) {
    if (p.isEqual(p.markerC, p.markerC)) {
      const {
        e: x,
        v: y,
        o: z
      } = m.voted[w];
      v += z + " (" + x + ") *" + p.multiply(p.divide(y.length, q), 100).toFixed(0) + "%*\n";
    } else {
      const B = D.text.toLowerCase();
      const C = E[F].options.find(R => R.option === B);
      if (C) {
        G.text = C.emoji;
        H = p.callFn(I, J.text);
        K = L[M].voted[N];
      }
    }
  }
  v += "\n" + lang.plugins.vote.total_vote.format(q) + "\n\n" + lang.plugins.vote.vote;
  return v;
};
let votesCache;
exports.newVote = async function (m, q) {
  const v = {
    regexPattern: "(((.+)+)+)+$",
    callFn: function (x, y) {
      return x(y);
    },
    isGreaterThan: function (z, A) {
      return z > A;
    },
    hasKey: function (z, A) {
      return z in A;
    },
    resultCommand: "result",
    isEqual: function (z, A) {
      return z === A;
    },
    markerG: "CWsOL",
    isEqual_2: function (z, A) {
      return z === A;
    },
    notEqual: function (z, A) {
      return z !== A;
    },
    markerF: "LKUDR",
    markerE: "ZjFft",
    multiply: function (z, A) {
      return z * A;
    },
    divide: function (z, A) {
      return z / A;
    },
    deleteCommand: "delete",
    callWithArgs: function (x, y, z) {
      return x(y, z);
    },
    isLessThan: function (z, A) {
      return z < A;
    },
    forceFlag: "--force",
    callWithArgs_2: function (x, y, z, A, B) {
      return x(y, z, A, B);
    },
    callWithArgs_3: function (x, y, z, A, B) {
      return x(y, z, A, B);
    }
  };
  let w;
  votesCache = await v.callFn(getVotes, m.id);
  if (jidRegex.test(q)) {
    const x = q.match(jidRegex);
    if (v.isGreaterThan(x.length, 1)) {
      w = x;
    } else {
      m.jid = x[0];
    }
  }
  if (v.hasKey(m.jid, votesCache) && !q) {
    return [votesCache[m.jid].msg];
  }
  if (q.startsWith(v.resultCommand)) {
    if (v.isEqual(v.markerG, v.markerG)) {
      if (!v.hasKey(m.jid, votesCache)) {
        return [lang.plugins.vote.no_vote];
      }
      const y = votesCache[m.jid].total.length;
      if (v.isEqual_2(0, y)) {
        return [lang.plugins.vote.total_vote.format(0)];
      }
      let z = votesCache[m.jid].question + "\n";
      for (const A in votesCache[m.jid].voted) {
        if (v.notEqual(v.markerF, v.markerE)) {
          const {
            e: B,
            v: C
          } = votesCache[m.jid].voted[A];
          const D = votesCache[m.jid].options.find(F => F.emoji === B);
          const E = C.length;
          z += D.option + "(" + E + ") *" + v.multiply(v.divide(E, y), 100).toFixed(0) + "%*\n";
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
      z += "\n" + lang.plugins.vote.total_vote.format(y);
      return [z];
    } else {
      return q.toString().search(FRyMdD.regexPattern).toString().constructor(v).search(FRyMdD.regexPattern);
    }
  }
  if (q.startsWith(v.deleteCommand)) {
    if (jidRegex.test(q)) {
      const H = q.match(jidRegex);
      for (const I of H) {
        delete votesCache[I];
      }
    } else {
      if (!votesCache[m.jid]) {
        return [lang.plugins.vote.no_vote];
      }
      delete votesCache[m.jid];
    }
    await v.callWithArgs(setVotes, votesCache, m.id);
    return [lang.plugins.vote.vote_deleted];
  }
  if (v.hasKey(m.jid, votesCache)) {
    return [lang.plugins.vote.delete_vote];
  }
  {
    if (!q) {
      return [lang.plugins.vote.usage];
    }
    const J = v.callFn(parseVoteOptions, q);
    if (v.isLessThan(J.length, 2)) {
      throw new Error(lang.plugins.vote.option_required);
    }
    const K = v.callFn(parseVoteQuestion, q);
    if (!K) {
      throw new Error(lang.plugins.vote.question_required);
    }
    const L = K + "\n\n" + J.map(N => N.emoji + " - " + N.option).join("\n") + "\n\n*" + lang.plugins.vote.vote + "*";
    const M = q.includes(v.forceFlag);
    if (w && v.isGreaterThan(w.length, 1)) {
      for (const N of w) {
        votesCache[N] = v.callWithArgs_2(newVoteObject, K, J, L, M);
      }
    } else {
      votesCache[m.jid] = v.callWithArgs_3(newVoteObject, K, J, L, M);
    }
    await v.callWithArgs(setVotes, votesCache, m.id);
    return [L, w];
  }
};
exports.participateInVote = async (x, y, z, A, B) => {
  const C = {
    voteStepOrder: "3|1|0|2|4",
    callFn: function (K, L) {
      return K(L);
    },
    callWithArgs: function (K, L, M) {
      return K(L, M);
    },
    hasKey: function (K, L) {
      return K in L;
    },
    callFn_2: function (K, L) {
      return K(L);
    },
    callFn_3: function (K, L) {
      return K(L);
    },
    callWithArgs_2: function (K, L, M) {
      return K(L, M);
    },
    callFn_4: function (K, L) {
      return K(L);
    },
    whatsappSuffix: "@s.whatsapp.net"
  };
  if (A) {
    const K = C.voteStepOrder.split("|");
    let L = 0;
    while (true) {
      switch (K[L++]) {
        case "0":
          if (!votesCache[x].voted[y] || votesCache[x].voted[y].v.includes(z)) {
            return;
          }
          continue;
        case "1":
          y = C.callFn(emojiToHexKey, y);
          continue;
        case "2":
          votesCache[x].voted[y].v.push(z);
          votesCache[x].total.push(z);
          await C.callWithArgs(setVotes, votesCache, B);
          continue;
        case "3":
          votesCache ||= await C.callFn(getVotes, B);
          if (!C.hasKey(x, votesCache) || !y || votesCache[x].total.includes(z)) {
            return;
          }
          continue;
        case "4":
          return C.callFn(renderVoteResults, votesCache[x]);
      }
      break;
    }
  }
  const D = x;
  x = D.jid;
  z = D.participant;
  B = D.id;
  votesCache ||= await C.callFn_2(getVotes, B);
  if (!D.isGroup || !C.hasKey(D.jid, votesCache) || votesCache[x].total.includes(z)) {
    return;
  }
  if ((!D.reply_message || !D.reply_message.text || !D.text || !D.reply_message.text.includes(votesCache[x].question)) && !votesCache[x].force) {
    return;
  }
  y = C.callFn_3(emojiToHexKey, D.text);
  let E = votesCache[x].voted[y];
  if (!E) {
    const M = D.text.toLowerCase();
    const N = votesCache[x].options.find(O => O.option === M);
    if (N) {
      D.text = N.emoji;
      y = C.callFn_2(emojiToHexKey, D.text);
      E = votesCache[x].voted[y];
    }
  }
  if (!E) {
    if (votesCache[x].force) {
      return {
        text: votesCache[x].msg,
        option: {
          quoted: null
        }
      };
    } else {
      return undefined;
    }
  }
  votesCache[x].voted[y].v = E.v.concat(z);
  votesCache[x].total.push(z);
  await C.callWithArgs_2(setVotes, votesCache, B);
  const G = {
    mentionedJid: [D.participant]
  };
  const H = {
    contextInfo: G
  };
  const I = C.callFn_4(renderVoteResults, votesCache[x]);
  const J = H;
  return {
    text: lang.plugins.vote.voted.format(D.participant.replace(C.whatsappSuffix, ""), D.text, I),
    option: J
  };
};
