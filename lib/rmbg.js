const V = require("form-data");
const W = require("axios");
const X = require("fs-extra");
const Y = require("path");
exports.removeBg = async (j, k) => {
  const l = {
    jUigh: "size",
    wWDAq: "auto",
    NQuYV: "image_file",
    tXhOA: "post",
    BPPix: "https://api.remove.bg/v1.0/removebg",
    MYRgO: "arraybuffer",
    issqg: function (q, u) {
      return q === u;
    },
    iafax: "IOlGt",
    CKcsY: "twHqH",
    amxqw: function (q, u) {
      return q(u);
    }
  };
  const m = new V();
  m.append(l.jUigh, l.wWDAq);
  m.append(l.NQuYV, X.createReadStream(j), Y.basename(j));
  let n = {
    method: l.tXhOA,
    url: l.BPPix,
    headers: {
      "X-Api-Key": k,
      ...m.getHeaders()
    },
    data: m,
    responseType: l.MYRgO
  };
  try {
    if (l.issqg(l.iafax, l.CKcsY)) {
      if (n) {
        const u = j.apply(u, arguments);
        v = null;
        return u;
      }
    } else {
      const {
        data: u
      } = await l.amxqw(W, n);
      return u;
    }
  } catch (v) {
    return v.message;
  }
};
