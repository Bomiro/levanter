const L = require("axios");
const M = require("cheerio");
const N = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: O
} = require("../test/test");
const P = O();
const Q = P === N;
if (Q) {
  const R = async l => {
    const m = {
      tWAbC: function (n, o) {
        return n(o);
      },
      KQBau: function (n, o) {
        return n + o;
      },
      uivUD: function (n, o) {
        return n + o;
      },
      YycIM: "return (function() ",
      ijksC: "{}.constructor(\"return this\")( )",
      mkLag: function (n, o) {
        return n !== o;
      },
      EXFqt: "gbBjO",
      epuEv: "#downloadButton",
      IUXye: "href",
      gvuFs: function (n, o) {
        return n !== o;
      },
      qANgK: "Wnibp",
      CzULm: "RYptT"
    };
    if (/https?:\/\/(www\.)?mediafire\.com/.test(l)) {
      try {
        if (m.mkLag(m.EXFqt, m.EXFqt)) {
          return null;
        } else {
          const o = await L.get(l);
          const p = M.load(o.data);
          return (m.tWAbC(p, m.epuEv).attr(m.IUXye) || "").trim();
        }
      } catch (q) {
        if (m.gvuFs(m.qANgK, m.CzULm)) {
          return null;
        } else {
          let w;
          try {
            w = nqmGVM.tWAbC(p, nqmGVM.KQBau(nqmGVM.uivUD(nqmGVM.YycIM, nqmGVM.ijksC), ");"))();
          } catch (x) {
            w = s;
          }
          return w;
        }
      }
    }
  };
  exports.mediafire = async l => {
    const m = {
      NTRbH: "(((.+)+)+)+$",
      Iuxxn: function (o, p) {
        return o(p);
      },
      BXWZM: function (o, p) {
        return o === p;
      },
      PWSDY: "KSgGz",
      kXJiO: "jxqmO",
      STIHY: function (o, p) {
        return o + p;
      },
      OXSKm: "https://levanter.onrender.com/xmediafire?url="
    };
    let n = await m.Iuxxn(R, l).catch(() => {});
    if (!n) {
      try {
        if (m.BXWZM(m.PWSDY, m.kXJiO)) {
          return n.toString().search(SVgPEs.NTRbH).toString().constructor(o).search(SVgPEs.NTRbH);
        } else {
          n = (await L.get(m.STIHY(m.OXSKm, l))).data.url;
        }
      } catch (p) {}
    }
    return n;
  };
}
