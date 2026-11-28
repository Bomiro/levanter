const I = require("axios");
const J = require("cheerio");
const K = async j => {
  const k = {
    TmODO: function (n, o) {
      return n === o;
    },
    VJxXO: "svXPO",
    fvJOa: ".card-body > a",
    DdsBj: "href"
  };
  const l = k;
  let m = "";
  try {
    if (l.TmODO(l.VJxXO, l.VJxXO)) {
      const n = await I.get("https://savemp4.red/backend.php?url=" + j);
      m = J.load(n.data)(l.fvJOa).attr(l.DdsBj);
    } else if (m) {
      const p = q.apply(s, arguments);
      u = null;
      return p;
    }
  } catch (p) {}
  return m;
};
exports.reddit = async i => {
  const j = {
    veOKr: function (l, m) {
      return l(m);
    }
  };
  let k = await j.veOKr(K, i);
  if (!k) {
    try {
      k = (await I.get("https://levanter.onrender.com/xreddit?url=" + i)).data.url;
    } catch (l) {}
  }
  return k;
};
