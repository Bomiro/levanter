const K = require("./config");
const {
  getLydia: L
} = require("./db/lydia");
const {
  getJson: M
} = require("./fetch");
const N = async (l, m, n) => {
  const o = {
    NkhVA: function (q, s) {
      return q !== s;
    },
    ixKNj: "SNMNw",
    cXFEs: "EmkoY",
    qnUzx: function (q, s, u) {
      return q(s, u);
    },
    sAtxC: "https://levanter.onrender.com/chat",
    hWscf: "post",
    AmaQz: "application/json"
  };
  if (!l) {
    return;
  }
  const p = n ? "" + m + n : m;
  try {
    if (o.NkhVA(o.ixKNj, o.cXFEs)) {
      const q = {
        message: l,
        id: p
      };
      const s = await o.qnUzx(fetch, o.sAtxC, {
        method: o.hWscf,
        body: JSON.stringify(q),
        headers: {
          "content-type": o.AmaQz
        }
      });
      return (await s.json()).result;
    } else if (o) {
      const v = u.apply(v, arguments);
      w = null;
      return v;
    }
  } catch (v) {
    throw new Error(v.message);
  }
};
const O = async k => {
  const l = {
    AeSvb: function (n, o) {
      return n == o;
    },
    JIDMu: function (n, o, p) {
      return n(o, p);
    },
    nRUgm: function (n, o, p, q) {
      return n(o, p, q);
    }
  };
  if ((!k.isGroup || !k.reply_message || !l.AeSvb(k.reply_message.jid, k.client.user.jid)) && !!k.isGroup) {
    return;
  }
  let m = await l.JIDMu(L, k.jid, k.id);
  m ||= await l.nRUgm(L, k.jid, k.id, k.participant);
  if (!m) {
    return;
  }
  return await l.nRUgm(N, k.text, k.jid, k.isGroup && k.participant);
};
exports.chatBot = O;
exports.lydia = async k => {
  const l = {
    nYSEI: function (z, A) {
      return z == A;
    },
    ypTwr: function (x, y, z) {
      return x(y, z);
    },
    woOsl: function (x, y, z, A) {
      return x(y, z, A);
    },
    hYpHX: function (x, y) {
      return x(y);
    }
  };
  const m = k.isGroup && k.reply_message && l.nYSEI(k.reply_message.jid, k.client.user.jid) || !k.isGroup;
  if (!m) {
    return m;
  }
  let q = false;
  q = await l.ypTwr(L, k.jid, k.id);
  q ||= await l.woOsl(L, k.jid, k.id, k.participant);
  if (!q) {
    return false;
  }
  if (/<% RGI_Emoji %>|\p{Emoji_Presentation}|\p{Emoji}\uFE0F|\p{Emoji_Modifier_Base}/gu.test(k.text)) {
    k.text = k.text.replace(/<% RGI_Emoji %>|\p{Emoji_Presentation}|\p{Emoji}\uFE0F|\p{Emoji_Modifier_Base}/gu, "");
  }
  const [u, v] = K[k.id].env.BRAINSHOP.split(",");
  let w = await l.hYpHX(M, "http://api.brainshop.ai/get?bid=" + u + "&key=" + v + "&uid=[" + k.participant + "]&msg=[" + k.text + "]");
  return !!w && w.cnt;
};
