const K = require("./config");
const {
  getLydia: L
} = require("./db/lydia");
const {
  getJson: M
} = require("./fetch");
const N = async (l, m, n) => {
  // CLEAN-P2: the developer-hosted chatbot backend (levanter.onrender.com/chat) is
  // removed — it received full message text + chat/participant JIDs with no auth.
  // Returning undefined disables the onrender chatbot; the Brainshop path
  // (exports.lydia below) still works over HTTPS with your own BRAINSHOP key.
  if (!N._warned) {
    N._warned = true;
    console.error("[CLEAN-P2] onrender chatbot disabled: use Brainshop (exports.lydia) or your own chatbot backend instead.");
  }
  return undefined;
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
  // CLEAN-P2: Brainshop over HTTPS (was plain HTTP) and env-only key (default removed in v1).
  if (!K[k.id].env.BRAINSHOP) {
    throw new Error("[CLEAN-P2] BRAINSHOP is not set. Lydia is disabled until you set your own Brainshop key (bid,key).");
  }
  const [u, v] = K[k.id].env.BRAINSHOP.split(",");
  let w = await l.hYpHX(M, "https://api.brainshop.ai/get?bid=" + u + "&key=" + v + "&uid=[" + k.participant + "]&msg=[" + encodeURIComponent(k.text) + "]");
  return !!w && w.cnt;
};
