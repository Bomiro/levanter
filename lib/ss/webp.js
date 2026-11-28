const N = require("axios");
const O = require("form-data");
const P = require("cheerio");
const Q = require("fs-extra");
const R = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: S
} = require("../test/test");
const T = S();
const U = T == R;
if (U) {
  exports.webpToMp4 = async k => {
    const m = {
      sJORU: "new-image-url",
      uyReJ: "new-image",
      WtZIY: function (C, D) {
        return C(D);
      },
      vGhdH: "post",
      zDbPi: "https://ezgif.com/webp-to-mp4",
      xlDne: "input[name=\"file\"]",
      tqQob: "value",
      aPbgt: function (C, D) {
        return C(D);
      },
      uMvZC: "input[name=\"token\"]",
      LJmQL: "file",
      sOzZD: "token",
      PrJTj: "convert",
      bRaUn: function (C, D) {
        return C(D);
      },
      FvjEe: function (C, D) {
        return C + D;
      },
      JsueH: "https://ezgif.com/webp-to-mp4/",
      czAKG: function (C, D) {
        return C + D;
      },
      iQqqn: "https:",
      AroHr: function (C, D) {
        return C(D);
      },
      tNxol: "div#output > p.outfile > video > source",
      QmZew: "src"
    };
    const q = new O();
    q.append(m.sJORU, "");
    q.append(m.uyReJ, Q.createReadStream(k));
    let {
      data: v
    } = await m.WtZIY(N, {
      method: m.vGhdH,
      url: m.zDbPi,
      data: q,
      headers: {
        ...q.getHeaders()
      }
    });
    const w = new O();
    let x = P.load(v);
    const y = m.WtZIY(x, m.xlDne).attr(m.tqQob);
    const z = m.aPbgt(x, m.uMvZC).attr(m.tqQob);
    const A = {
      file: y,
      token: z,
      convert: m.aPbgt(x, m.xlDne).attr(m.tqQob)
    };
    w.append(m.LJmQL, A.file);
    if (z) {
      w.append(m.sOzZD, A.token);
    }
    w.append(m.PrJTj, A.convert);
    let B = await m.bRaUn(N, {
      method: m.vGhdH,
      url: m.FvjEe(m.JsueH, A.file),
      data: w,
      headers: {
        ...w.getHeaders()
      }
    });
    x = P.load(B.data);
    return m.czAKG(m.iQqqn, m.AroHr(x, m.tNxol).attr(m.QmZew));
  };
}
