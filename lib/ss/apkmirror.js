const a6 = (...p) => import("node-fetch").then(({
  default: q
}) => q(...p));
const a7 = require("cheerio");
const a8 = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const a9 = {
  headers: {
    "User-Agent": "APKUpdater-v1",
    // CLEAN-P2: APKMirror credential is env-only (APKMIRROR_BASIC_AUTH = base64 "user:pass").
    // Without it, requests go out with no Authorization header.
    ...(process.env.APKMIRROR_BASIC_AUTH ? {
      Authorization: "Basic " + process.env.APKMIRROR_BASIC_AUTH
    } : {}),
    "Content-Type": "application/json"
  }
};
const {
  iChecker: aa
} = require("../test/test");
const ab = aa();
const ac = ab == a8;
const ad = "https://www.apkmirror.com";
const ae = async (p, q) => {
  const u = {
    GjUCb: function (z, A) {
      return z(A);
    },
    YGIcg: "href",
    UsfZu: "title",
    tsUXM: function (z, A) {
      return z + A;
    },
    HqGao: function (z, A, B) {
      return z(A, B);
    },
    GmIeE: "div.appRow > div.table-row > div.table-cell:nth-child(2) > div > h5.appRowTitle.wrapText.marginZero.block-on-mobile"
  };
  p = p.trim();
  const v = [];
  const w = await u.HqGao(a6, q ? ad + "/?post_type=app_release&searchtype=apk&s=" + p : ad + "/?post_type=app_release&searchtype=apk&s=" + p + "&bundles%5B%5D=apk_files", a9);
  if (!w.ok) {
    throw new Error("Failed to fetch data: " + w.statusText);
  }
  const x = await w.text();
  const y = a7.load(x);
  u.GjUCb(y, u.GmIeE).each((z, A) => {
    const B = u.GjUCb(y, A).find("a").attr(u.YGIcg);
    const C = {
      title: u.GjUCb(y, A).attr(u.UsfZu),
      url: u.tsUXM(ad, B)
    };
    v.push(C);
  });
  return {
    result: v,
    status: 405
  };
};
const af = async q => {
  const u = {
    eAPIe: function (C, D) {
      return C(D);
    },
    EvFbp: "href",
    pzGPI: function (C, D) {
      return C(D);
    },
    QTOZV: ".apkm-badge:first",
    oTrOJ: function (C, D) {
      return C in D;
    },
    xAzOy: function (C, D) {
      return C + D;
    },
    sozGq: function (C, D, E) {
      return C(D, E);
    },
    TTkEu: function (C, D) {
      return C(D);
    },
    uXQMo: "div.table-cell.rowheight.addseparator.expand.pad.dowrap:nth-child(2)",
    MpKpr: "#content > div.card-with-tabs.unroll > div.tab-content.unroll > div.tab-pane.noPadding > div > div > div:nth-child(2) > div:nth-child(1)",
    wluVN: function (C, D) {
      return C === D;
    },
    TWknR: "noarch",
    zausn: function (C, D) {
      return C + D;
    },
    puKfh: "download"
  };
  const v = await u.sozGq(a6, q, a9);
  if (!v.ok) {
    throw new Error("Failed to fetch data: " + v.statusText);
  }
  const w = await v.text();
  const x = a7.load(w);
  const y = {};
  const z = u.TTkEu(x, u.uXQMo);
  const A = u.eAPIe(x, u.MpKpr);
  A.each((C, D) => {
    const E = u.eAPIe(x, z[C]).text();
    const F = u.eAPIe(x, D).find("a").attr(u.EvFbp);
    const G = u.pzGPI(x, D).find(u.QTOZV).text();
    if (!u.oTrOJ(E, y) && G) {
      y[E] = {
        title: E + " [" + G + "]",
        url: u.xAzOy(ad, F)
      };
    }
  });
  if (u.wluVN(0, A.length)) {
    const C = await u.sozGq(a6, q, a9);
    y.noarch = {
      title: u.TWknR,
      url: u.zausn(C.url, u.puKfh)
    };
  }
  const B = {
    result: y,
    status: 301
  };
  return B;
};
const ag = async (p, q) => {
  const u = {
    otXTN: "-download/",
    KSGJC: function (A, B, C) {
      return A(B, C);
    },
    HPcyb: function (A, B) {
      return A + B;
    },
    ZTHAL: function (A, B) {
      return A(B);
    },
    xKrah: ".center.f-sm-50 > div > a",
    RwZrp: "href",
    iNgJZ: function (A, B) {
      return A(B);
    },
    IBETQ: function (A, B) {
      return A(B);
    },
    WPGXZ: "#download-link",
    eyjPF: function (A, B) {
      return A(B);
    },
    yMGlX: "a[rel=\"nofollow\"]",
    XmUHW: "download.php?id=",
    KgNdl: "download/?key="
  };
  if (p.endsWith(u.otXTN)) {
    const A = await u.KSGJC(a6, p, a9);
    const B = await A.text();
    const C = a7.load(B);
    p = u.HPcyb(ad, u.ZTHAL(C, u.xKrah).attr(u.RwZrp));
  }
  const v = await u.KSGJC(a6, p, a9).catch(D => console.log(D.message));
  const w = await v.text();
  const x = a7.load(w);
  let y = u.iNgJZ(x, u.xKrah).attr(u.RwZrp);
  y ||= u.IBETQ(x, u.WPGXZ).attr(u.RwZrp);
  y ||= u.eyjPF(x, u.yMGlX).attr(u.RwZrp);
  const z = u.HPcyb(ad, y);
  if (z.includes(u.XmUHW) || !z.includes(u.KgNdl) || q) {
    return {
      result: z,
      status: 200
    };
  } else {
    return u.KSGJC(ag, z, 1);
  }
};
if (ac) {
  exports.apkMirror = async (p, q) => {
    const u = {
      mGJWb: function (z, A) {
        return z && A;
      },
      DStpM: function (x, y, z) {
        return x(y, z);
      },
      LLgKu: function (z, A) {
        return z == A;
      },
      vuYZJ: "405",
      hzhaU: function (x, y) {
        return x(y);
      },
      Jgeay: "301"
    };
    const [v, w] = p.split(";;");
    if (u.mGJWb(!w, v)) {
      return await u.DStpM(ae, v, q);
    } else if (u.LLgKu(u.vuYZJ, v)) {
      return await u.hzhaU(af, w);
    } else if (u.LLgKu(u.Jgeay, v)) {
      return await u.hzhaU(ag, w);
    } else {
      return undefined;
    }
  };
}
