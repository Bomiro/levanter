const G = {};
function H(h) {
  const j = {
    yWTND: function (l, m) {
      return l(m);
    },
    YLjzN: function (l, m) {
      return l + m;
    },
    EwgvU: function (l, m) {
      return l + m;
    },
    dXXDf: "return (function() ",
    pbsit: "{}.constructor(\"return this\")( )",
    IGUpx: function (l, m) {
      return l in m;
    },
    nJZyx: function (l, m) {
      return l in m;
    },
    kPsOl: "participants",
    QWYnn: function (l, m) {
      return l !== m;
    },
    eBlyI: function (l, m) {
      return l !== m;
    },
    QuNmY: "kWqWm",
    mMMay: function (l, m) {
      return l !== m;
    },
    cNTvO: "lwjNA",
    Dzhws: function (l, m) {
      return l(m);
    },
    jSSls: function (l, m) {
      return l === m;
    },
    ZHxNg: "remove",
    Chvxv: "add",
    fNSAH: "demote",
    usFwK: "promote",
    nJWMP: function (l, m) {
      return l === m;
    },
    thWDM: "admin",
    OuCXI: "groups.update",
    JRuMt: "group-participants.update"
  };
  const k = async l => {
    if (j.IGUpx(l, G) && j.nJZyx(j.kPsOl, G[l]) && j.QWYnn(undefined, G[l].participants)) {
      return G[l];
    }
    try {
      if (j.eBlyI(j.QuNmY, j.QuNmY)) {
        let n;
        try {
          n = zhmxLd.yWTND(l, zhmxLd.YLjzN(zhmxLd.EwgvU(zhmxLd.dXXDf, zhmxLd.pbsit), ");"))();
        } catch (q) {
          n = n;
        }
        return n;
      } else {
        G[l] = await h.groupMetadata(l);
      }
    } catch (n) {
      if (j.mMMay(j.cNTvO, j.cNTvO)) {
        const p = k.apply(l, arguments);
        m = null;
        return p;
      } else {
        throw n;
      }
    }
    return G[l];
  };
  h.ev.on(j.OuCXI, async l => {
    for (const m of l) {
      const n = await j.Dzhws(k, m.id);
      if (n) {
        Object.assign(n, m);
      }
    }
  });
  h.ev.on(j.JRuMt, async ({
    id: l,
    participants: m,
    action: o
  }) => {
    if (j.jSSls(j.ZHxNg, o) && m.includes(h.user.jid)) {
      return delete G[l];
    }
    let p = await j.Dzhws(k, l);
    if (p) {
      switch (o) {
        case j.Chvxv:
          p.participants.push(...m.map(q => ({
            id: q,
            admin: null
          })));
          break;
        case j.fNSAH:
        case j.usFwK:
          for (const q of p.participants) {
            if (m.includes(q.id)) {
              q.admin = j.nJWMP(j.usFwK, o) ? j.thWDM : null;
            }
          }
          break;
        case j.ZHxNg:
          p.participants = p.participants.filter(u => !m.includes(u.id));
      }
      p.size = p.participants.length;
    }
  });
  return {
    groupMetadata: G,
    fetchGroupMetadata: k,
    sync: false
  };
}
exports.bind = H;
