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
  // CLEAN-P2: developer proxy fallback (levanter.onrender.com/xmediafire) removed.
  // Only the direct MediaFire scrape (R) runs now; returns undefined when it finds nothing.
  exports.mediafire = async l => {
    const m = {
      Iuxxn: function (o, p) {
        return o(p);
      }
    };
    const n = await m.Iuxxn(R, l).catch(() => {});
    return n;
  };
}
