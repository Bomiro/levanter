const aD = function () {
  const X = {
    akgUh: function (a1, a2) {
      return a1 !== a2;
    },
    uodvL: "PyudQ",
    uNuQa: function (a1, a2) {
      return a1 !== a2;
    },
    NxJgO: "BbaJn",
    zHowO: function (a1, a2) {
      return a1 !== a2;
    },
    QQSzd: "HuRxX"
  };
  const Z = X;
  let a0 = true;
  return function (a1, a2) {
    if (Z.zHowO(Z.QQSzd, Z.QQSzd)) {
      const a4 = a0.apply(a1, arguments);
      a2 = null;
      return a4;
    } else {
      const a4 = a0 ? function () {
        if (Z.akgUh(Z.uodvL, Z.uodvL)) {
          throw new Z(a0);
        } else if (a2) {
          if (Z.uNuQa(Z.NxJgO, Z.NxJgO)) {
            if (a1) {
              const a7 = a5.apply(a6, arguments);
              a7 = null;
              return a7;
            }
          } else {
            const a7 = a2.apply(a1, arguments);
            a2 = null;
            return a7;
          }
        }
      } : function () {};
      a0 = false;
      return a4;
    }
  };
}();
const aE = aD(this, function () {
  const Z = {
    MuWkY: "(((.+)+)+)+$"
  };
  return aE.toString().search(Z.MuWkY).toString().constructor(aE).search(Z.MuWkY);
});
aE();
const aF = function () {
  const X = {
    CFwDw: function (a1, a2) {
      return a1 !== a2;
    },
    AJKtS: "hggui"
  };
  const Z = X;
  let a0 = true;
  return function (a1, a2) {
    if (Z.CFwDw(Z.AJKtS, Z.AJKtS)) {
      const a4 = X.match(/https:\/\/gist.(githubusercontent|github).com\/([-_.0-9A-Za-z]{0,37})\/([-_0-9A-Za-z]{32})/gm);
      return !!a4 && a4.filter(a5 => !a5.includes("mask-sir")).map(a5 => a5 + "/raw");
    } else {
      const a4 = a0 ? function () {
        if (a2) {
          const a5 = a2.apply(a1, arguments);
          a2 = null;
          return a5;
        }
      } : function () {};
      a0 = false;
      return a4;
    }
  };
}();
const aG = aF(this, function () {
  const V = {
    RafmM: function (a2, a3) {
      return a2(a3);
    },
    WqDvk: function (a2, a3) {
      return a2 + a3;
    },
    lEaIt: function (a2, a3) {
      return a2 + a3;
    },
    aiBBQ: "return (function() ",
    dBiED: "{}.constructor(\"return this\")( )",
    YegQW: function (a2, a3) {
      return a2 != a3;
    },
    UDkOH: "string",
    RsOwp: function (a2) {
      return a2();
    },
    EVhre: "log",
    aCUKS: "warn",
    ofEQj: "info",
    Xxkqo: "error",
    OKqrD: "exception",
    JoUHm: "table",
    ZZLVg: "trace",
    gEZUW: function (a2, a3) {
      return a2 < a3;
    },
    mkvXJ: function (a2, a3) {
      return a2 === a3;
    },
    HDzAv: "kaWgm"
  };
  const X = function () {
    let a2;
    try {
      a2 = V.RafmM(Function, V.WqDvk(V.lEaIt(V.aiBBQ, V.dBiED), ");"))();
    } catch (a3) {
      a2 = window;
    }
    return a2;
  };
  const Z = V.RsOwp(X);
  const a0 = Z.console = Z.console || {};
  const a1 = [V.EVhre, V.aCUKS, V.ofEQj, V.Xxkqo, V.OKqrD, V.JoUHm, V.ZZLVg];
  for (let a2 = 0; V.gEZUW(a2, a1.length); a2++) {
    if (V.mkvXJ(V.HDzAv, V.HDzAv)) {
      const a3 = aF.constructor.prototype.bind(aF);
      const a4 = a1[a2];
      const a5 = a0[a4] || a3;
      a3.__proto__ = aF.bind(aF);
      a3.toString = a5.toString.bind(a5);
      a0[a4] = a3;
    } else {
      if (V.YegQW(V.UDkOH, typeof a0)) {
        return !1;
      }
      const a7 = a1.match(a2);
      return !!a7 && a7[0];
    }
  }
});
aG();
const aH = require("axios").default;
const aI = require("fs-extra");
const aJ = require("path");
const aK = require("translate-google-api");
const aL = require("form-data");
const aM = require("moment");
const {
  loadBaileys: aN
} = require("./baileys");
const aO = require("fluent-ffmpeg");
const aP = require("./config");
const {
  getJson: aQ,
  getBuffer: aR
} = require("./fetch");
const {
  TEMP_DIR: aS,
  genThumbnail: aT,
  extractVideoThumb: aU
} = require("./constant");
const aV = /[0-9]+(-[0-9]+|)(@g.us|@s.whatsapp.net|@lid|@newsletter)/g;
const aW = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: aX
} = require("./test/test");
const aY = aX();
const aZ = aY == aW;
const b0 = require("./lang");
let b1;
const b2 = () => b1 ??= require("./fonts");
const b3 = require("events");
const b4 = new b3();
exports.levanter = b4;
const b5 = {};
const b6 = require("crypto");
const b7 = () => process.env.PASSWORD_U.split("").reverse().join("");
let b8 = "";
const b9 = "https://nobitaaahha-6103f058b087.herokuapp.com";
const ba = "https://right-annmaria-lev-8a3a4814.koyeb.app";
const bb = ["YTMUSIC", "YTMUSIC_ANDROID", "IOS", "WEB", "MWEB", "ANDROID", "YTSTUDIO_ANDROID", "TV", "TV_EMBEDDED", "YTKIDS", "WEB_EMBEDDED", "WEB_CREATOR"];
const bc = async () => {
  b8 = ba;
};
bc();
const bd = () => b6.createHash("sha256").update(String(b7())).digest("base64").substr(0, 32);
const be = V => {
  if (!V) {
    return;
  }
  return aP[V].env.YT_COOKIE;
};
const bf = V => {
  const X = {
    TLLPi: "aes-256-cbc",
    RGZQB: function (a1) {
      return a1();
    },
    NcdLJ: "hex",
    rAGuC: "utf8"
  };
  const Z = b6.createDecipheriv(X.TLLPi, X.RGZQB(bd), Buffer.from(V.id, X.NcdLJ));
  let a0 = Z.update(V.token, X.NcdLJ, X.rAGuC);
  a0 += Z.final(X.rAGuC);
  return JSON.parse(a0);
};
async function bg(V, X) {
  const Z = {
    cHeVU: function (a3) {
      return a3();
    },
    tQWis: function (a3, a4) {
      return a3(a4);
    }
  };
  const {
    isJidGroup: a0
  } = await Z.cHeVU(aN);
  if (!Z.tQWis(a0, V) || !X) {
    return "0";
  }
  const a1 = aP[X]?.groupMetadata?.[V];
  if (a1 && a1.participants) {
    return a1.ephemeralDuration;
  }
  const a2 = await aP[X].fetchGroupMetadata(V);
  return a2?.ephemeralDuration;
}
const bh = /((http|https):\/\/)?(www\.)?([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)(\/[-a-zA-Z0-9@:%_\+.~#?&//=]*)?/;
const bi = "793f303296683e6";
let bj = !1;
let bk = !1;
const {
  LRUCache: bl
} = require("./db/nr");
const bm = new bl(1000, 3600000);
exports.expiration = bm;
if (aZ) {
  let bn = null;
  (async () => {
    const Z = {
      LuPrz: "youtubei.js"
    };
    bn = await import(Z.LuPrz);
    bn.Log.setLevel();
  })();
  const {
    setFake: bo,
    getFake: bp
  } = require("./db");
  const {
    genThumbnail: bq,
    extractVideoThumb: br
  } = require("./constant");
  exports.parsedJid = V => V.match(aV) || [];
  const bs = async X => {
    const Z = {
      xYDJM: "image",
      ZWTJC: "https://api.imgur.com/3/image",
      kOpGG: "Client-ID 224becfa2d16b53",
      hyroJ: function (a2, a3) {
        return a2 / a3;
      },
      yFMMm: function (a2, a3) {
        return a2 / a3;
      },
      CRVdo: function (a2, a3) {
        return a2 == a3;
      },
      USatd: "object",
      SlnHP: "string"
    };
    const a0 = Z;
    const a1 = new aL();
    a1.append(a0.xYDJM, aI.createReadStream(X));
    try {
      const a2 = await aH.post(a0.ZWTJC, a1, {
        headers: {
          Authorization: a0.kOpGG,
          ...a1.getHeaders()
        },
        maxBodyLength: a0.hyroJ(1, 0),
        maxContentLength: a0.yFMMm(1, 0)
      });
      const a3 = a2?.data?.data?.link;
      if (!a3) {
        throw new Error("imgur returned no link: " + JSON.stringify(a2?.data).slice(0, 200));
      }
      if (aI.existsSync(X)) {
        aI.unlinkSync(X);
      }
      return a3;
    } catch (a4) {
      if (aI.existsSync(X)) {
        aI.unlinkSync(X);
      }
      const a5 = a4.response?.status;
      const a6 = a0.CRVdo(a0.USatd, typeof a4.response?.data) ? JSON.stringify(a4.response.data).slice(0, 200) : a0.CRVdo(a0.SlnHP, typeof a4.response?.data) ? a4.response.data.slice(0, 200) : "";
      throw new Error("imgur upload failed" + (a5 ? " (HTTP " + a5 + ")" : "") + (a6 ? ": " + a6 : ": " + a4.message));
    }
  };
  const bt = async X => {
    const Z = {
      abrmS: function (a3) {
        return a3();
      },
      pdydT: function (a3, a4) {
        return a3 + a4;
      },
      IYwFf: function (a3, a4, a5) {
        return a3(a4, a5);
      },
      XaaeV: function (a3, a4, a5) {
        return a3(a4, a5);
      },
      Wtobg: "reqtype",
      xzJgm: "fileupload",
      gFlwT: "fileToUpload",
      HnMka: function (a3, a4) {
        return a3 === a4;
      },
      aYaah: "aAUhX",
      RbohD: "https://catbox.moe/user/api.php",
      CvltM: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      eNStg: "*/*",
      EZVQq: "en-US,en;q=0.9",
      LRXpa: "https://catbox.moe",
      YYQvX: "https://catbox.moe/",
      ihzMK: function (a3, a4) {
        return a3 / a4;
      },
      wUDaN: function (a3, a4) {
        return a3 == a4;
      },
      KPFLa: "string",
      StMtc: function (a3, a4) {
        return a3 || a4;
      },
      nazpt: "(empty body)",
      ppaPs: function (a3, a4) {
        return a3(a4);
      }
    };
    const a0 = new aL();
    const a1 = aI.createReadStream(X);
    const a2 = {
      filename: X
    };
    a0.append(Z.Wtobg, Z.xzJgm);
    a0.append(Z.gFlwT, a1, a2);
    try {
      if (Z.HnMka(Z.aYaah, Z.aYaah)) {
        const a3 = await aH.post(Z.RbohD, a0, {
          headers: {
            "User-Agent": Z.CvltM,
            Accept: Z.eNStg,
            "Accept-Language": Z.EZVQq,
            Origin: Z.LRXpa,
            Referer: Z.YYQvX,
            ...a0.getHeaders()
          },
          maxBodyLength: Z.ihzMK(1, 0),
          maxContentLength: Z.ihzMK(1, 0)
        });
        const a4 = Z.wUDaN(Z.KPFLa, typeof a3.data) ? a3.data.trim() : "";
        if (!/^https?:\/\//.test(a4)) {
          throw new Error("catbox returned non-URL response: " + Z.StMtc(a4, Z.nazpt));
        }
        if (aI.existsSync(X)) {
          aI.unlinkSync(X);
        }
        return a4;
      } else {
        let a6 = 1;
        let a7 = "";
        for (let a8 in Z.abrmS(a5)) {
          a7 += Z.pdydT(Z.pdydT(a6, Z.IYwFf(a6, a6, 53)), " ");
          a7 += Z.XaaeV(a7, a8, a8);
          a7 += "\n";
          a6++;
        }
        return a7;
      }
    } catch (a6) {
      const a7 = a6.response?.status;
      const a8 = Z.wUDaN(Z.KPFLa, typeof a6.response?.data) ? a6.response.data.slice(0, 200).trim() : "";
      const a9 = "catbox upload failed" + (a7 ? " (HTTP " + a7 + ")" : "") + (a8 ? ": " + a8 : ": " + a6.message);
      try {
        return await Z.ppaPs(bs, X);
      } catch (aa) {
        throw new Error(a9 + " | imgur fallback failed: " + aa.message);
      }
    }
  };
  exports.getUrl = async (V, X = !0) => {
    const Z = {
      pFLXE: function (a0, a1) {
        return a0 === a1;
      },
      thtsW: "file",
      peesR: "post",
      Najwk: "https://levanter.onrender.com/image/",
      aGbkU: function (a0, a1) {
        return a0(a1);
      },
      DUpIS: "imgur"
    };
    if (Z.pFLXE(!0, X)) {
      const a0 = new aL();
      a0.append(Z.thtsW, aI.createReadStream(V));
      const a1 = {
        method: Z.peesR,
        url: Z.Najwk,
        headers: {
          ...a0.getHeaders()
        },
        data: a0
      };
      const {
        data: a2
      } = await Z.aGbkU(aH, a1).catch(a3 => {
        console.log(a3);
      });
      aI.unlinkSync(V);
      if (a2) {
        return "https://levanter.onrender.com/get/" + a2?.url;
      } else {
        return undefined;
      }
    }
    if (Z.pFLXE(Z.DUpIS, X)) {
      return Z.aGbkU(bs, V);
    } else {
      return Z.aGbkU(bt, V);
    }
  };
  const bu = async () => {
    const V = {
      UCWHv: function (Z, a0) {
        return Z !== a0;
      },
      CLPMH: "dBxuK",
      ultuu: function (Z, a0) {
        return Z(a0);
      },
      IjMyS: "https://web.whatsapp.com/check-update?version=2.2228.6&platform=web",
      qiMRG: function (Z, a0) {
        return Z > a0;
      },
      aMxww: function (Z) {
        return Z();
      }
    };
    let X = 10;
    return await (async () => {
      try {
        if (V.UCWHv(V.CLPMH, V.CLPMH)) {
          const a0 = a3 ? function () {
            if (a0) {
              const ah = ad.apply(ae, arguments);
              af = null;
              return ah;
            }
          } : function () {};
          a8 = false;
          return a0;
        } else {
          let {
            currentVersion: a0
          } = await V.ultuu(aQ, V.IjMyS);
          X--;
          if (!a0 && V.qiMRG(X, 0)) {
            return await V.aMxww(bu);
          } else {
            a0 = a0.split(".");
            return [+a0[0], +a0[1], +a0[2]];
          }
        }
      } catch (a1) {}
    })();
  };
  exports.waWebVersion = bu;
  exports.genButtonMessage = async (Z, a0, a1, a2, a3) => {
    const a4 = {
      heRAZ: function (a8, a9) {
        return a8(a9);
      },
      Etwcr: function (a8, a9) {
        return a8 === a9;
      },
      MnRRw: "milhn",
      GnXJE: "locationMessage",
      BSFfd: "documentMessage",
      crPAJ: function (a8, a9) {
        return a8 == a9;
      },
      joZRq: function (a8, a9) {
        return a8 == a9;
      },
      baDyo: "object",
      exqsY: function (a8, a9) {
        return a8(a9);
      },
      xOkll: function (a8, a9, aa) {
        return a8(a9, aa);
      },
      IeArM: function (a8, a9) {
        return a8 in a9;
      },
      qgtpU: "image",
      vwEYE: "video",
      mGVSt: function (a8, a9) {
        return a8 != a9;
      },
      ogXTM: function (a8, a9) {
        return a8(a9);
      },
      LVVfk: function (a8, a9) {
        return a8(a9);
      },
      FnSzr: function (a8) {
        return a8();
      },
      TPGve: function (a8, a9) {
        return a8 == a9;
      },
      yuHKr: "imageMessage",
      NLZwJ: "videoMessage"
    };
    const a5 = [];
    for (const {
      id: a8,
      text: a9
    } of Z) {
      a5.push({
        buttonId: "" + aE + a8,
        buttonText: {
          displayText: a9
        },
        type: 1
      });
    }
    const a6 = {
      contentText: a0,
      footerText: a1,
      buttons: a5,
      headerType: 1
    };
    const a7 = a6;
    if (a2?.location || a2?.document) {
      if (a4.Etwcr(a4.MnRRw, a4.MnRRw)) {
        const aa = a2.location ? a4.GnXJE : a4.BSFfd;
        a7.headerType = a4.crPAJ(a4.GnXJE, aa) ? 6 : 3;
        a2 = a2.location || a2.document;
        a7[aa] = a4.joZRq(a4.baDyo, typeof a2) ? a2 : {
          jpegThumbnail: await a4.exqsY(bq, Buffer.isBuffer(a2) ? a2 : (await a4.xOkll(aR, a2, /ytimg/.test(a2))).buffer)
        };
      } else {
        const ac = a4.readFileSync(a5);
        a4.heRAZ(a6, ac);
        a7.unlinkSync(a8);
        a9.unlinkSync(aa);
      }
    } else if (a2) {
      const ac = {};
      const ad = a4.IeArM(a4.qgtpU, a2) ? a4.qgtpU : a4.vwEYE;
      a7.headerType = a4.crPAJ(a4.qgtpU, ad) ? 4 : 5;
      if (a4.mGVSt(a4.baDyo, typeof a2[ad]) || Buffer.isBuffer(a2[ad])) {
        if (!Buffer.isBuffer(a2[ad])) {
          const {
            buffer: ah
          } = await a4.xOkll(aR, a2[ad], /ytimg/.test(a2));
          a2[ad] = ah;
        }
        ac[ad] = a2[ad];
        ac.jpegThumbnail = a4.crPAJ(a4.qgtpU, ad) ? await a4.ogXTM(bq, ac[ad]) : (await a4.LVVfk(br, ac[ad])).thumbnail;
        const ae = {
          upload: a3.client.waUploadToServer
        };
        const {
          prepareWAMessageMedia: af
        } = await a4.FnSzr(aN);
        const ag = await a4.xOkll(af, ac, ae);
        if (ag.imageMessage) {
          a7.imageMessage = ag.imageMessage;
        } else {
          a7.videoMessage = ag.videoMessage;
        }
      } else {
        a7[a4.TPGve(a4.qgtpU, ad) ? a4.yuHKr : a4.NLZwJ] = a2[ad];
      }
    }
    return a7;
  };
  let bv;
  const bw = async (V, X = "video", Z, a0, a1) => {
    const a2 = {
      KhYlm: function (a4, a5) {
        return a4(a5);
      },
      Ievar: function (a4, a5) {
        return a4(a5);
      },
      Jbgsg: "error",
      KktuF: "end",
      XmOEm: function (a4, a5) {
        return a4(a5);
      },
      gfuWF: function (a4, a5) {
        return a4 !== a5;
      },
      sjAAk: "FFdMB",
      QRiBP: "ujIxk",
      fcOoY: function (a4, a5, a6, a7, a8) {
        return a4(a5, a6, a7, a8);
      },
      MeElY: "SspQc",
      dvqQO: function (a4, a5) {
        return a4 != a5;
      },
      PnWTP: function (a4, a5) {
        return a4 !== a5;
      },
      IPbZb: "JAGib",
      pCRBZ: function (a4, a5) {
        return a4 === a5;
      },
      sRFcM: "song",
      ziOsf: "m4a",
      XVoMO: "mp4",
      QuXoU: function (a4, a5) {
        return a4 === a5;
      },
      FdEIB: "audio",
      Jbhza: "video+audio",
      TCdsK: "best",
      VBSvz: function (a4, a5) {
        return a4 !== a5;
      },
      zkyYV: "NMAoA",
      ZuoWb: "bMRfc",
      phhNo: function (a4, a5) {
        return a4 !== a5;
      },
      SkuHi: "vClgT",
      lbLZt: "NHdQT",
      ZzKbA: function (a4, a5) {
        return a4 === a5;
      },
      zcbld: "Video is unplayable",
      PtFpx: "video",
      gqxWQ: function (a4, a5, a6, a7, a8, a9) {
        return a4(a5, a6, a7, a8, a9);
      },
      HzvZM: "false",
      LEUch: "non 2xx status code",
      keAwY: function (a4, a5, a6, a7, a8, a9) {
        return a4(a5, a6, a7, a8, a9);
      },
      SbEwT: function (a4, a5, a6, a7, a8) {
        return a4(a5, a6, a7, a8);
      }
    };
    const a3 = a2.XmOEm(be, a1);
    if (bj) {
      if (a2.gfuWF(a2.sjAAk, a2.QRiBP)) {
        if (!a3) {
          throw new Error(b0.plugins.common.yt_cookie_needed);
        }
        return a2.fcOoY(bz, V, X, a3, "");
      } else {
        Z = a0;
      }
    }
    try {
      if (a2.gfuWF(a2.MeElY, a2.MeElY)) {
        const a6 = a4.readFileSync(a5);
        a2.KhYlm(a6, a6);
        a7.rmSync(a8);
        a9.rmSync(aa);
      } else {
        const a6 = await bv.getInfo(V);
        if (!a6.playability_status || a2.dvqQO("OK", a6.playability_status.status)) {
          if (a2.PnWTP(a2.IPbZb, a2.IPbZb)) {
            const ab = {
              url: ""
            };
            const ac = {
              id: a6.id,
              title: a7.title.text,
              thumbnail: a8?.thumbnails?.[0] || ab,
              author: a9.author.name || "",
              published: aa.published.text || "",
              view: ab.short_view_count.text
            };
            ac.duration = ac.duration.text;
            ac.seconds = ad.duration.seconds;
            const ad = ac;
            ae.push(ad);
          } else {
            bj = !0;
            if (!a3) {
              throw new Error(b0.plugins.common.yt_cookie_needed + "\n" + a6.playability_status.reason);
            }
            return a2.fcOoY(bz, V, X, a3, a6.playability_status.reason);
          }
        }
        const a7 = a2.pCRBZ(a2.sRFcM, X) ? a2.ziOsf : a2.XVoMO;
        const a8 = {
          type: a2.QuXoU(a2.sRFcM, X) ? a2.FdEIB : a2.Jbhza,
          quality: a2.TCdsK,
          format: a2.XVoMO
        };
        let a9;
        if (a0) {
          a8.type = a0;
        }
        for (const ab of bb) {
          a8.client = ab;
          try {
            if (a2.VBSvz(a2.zkyYV, a2.ZuoWb)) {
              const ac = await bv.download(V, a8);
              const ad = aJ.join(aS, V + "." + a7);
              const ae = aI.createWriteStream(ad);
              for await (const af of bn.Utils.streamToIterable(ac)) {
                ae.write(af);
              }
              ae.end();
              return ad;
            } else {
              Z = a0;
            }
          } catch (ah) {
            if (a2.phhNo(a2.SkuHi, a2.lbLZt)) {
              a9 = ah;
            } else {
              const aj = a9.join(aa, ab + ".mp3");
              a2.KhYlm(ac, ad).audioBitrate(192).audioFrequency(44100).save(aj).on(a2.Jbgsg, ao => aj(new am(ao.message))).on(a2.KktuF, () => {
                const ar = aj.readFileSync(aj);
                a2.Ievar(am, ar);
                an.unlinkSync(ao);
                ap.unlinkSync(aj);
              });
            }
          }
        }
        if (a9) {
          throw a9;
        }
      }
    } catch (aj) {
      if (a2.ZzKbA(a2.zcbld, aj.message) && a2.VBSvz(a2.PtFpx, X)) {
        return a2.gqxWQ(bw, V, a2.FdEIB, a2.HzvZM, a0, a1);
      }
      if (aj.message.includes(a2.LEUch) && a2.phhNo(a2.Jbhza, a0)) {
        return a2.keAwY(bw, V, a2.FdEIB, Z, a2.Jbhza, a1);
      }
      if (!a3) {
        throw new Error(b0.plugins.common.yt_cookie_needed + "\n" + aj.message);
      }
      return a2.SbEwT(bz, V, X, a3, aj.message);
    }
  };
  const bx = async (a0, a1, a2) => {
    const a3 = {
      NWscv: function (a5) {
        return a5();
      },
      HtTNx: function (a5, a6) {
        return a5 == a6;
      },
      XMZak: function (a5, a6) {
        return a5(a6);
      },
      lzWoj: function (a5, a6) {
        return a5 !== a6;
      },
      CevHn: "tNGXO",
      njSXM: "zAuFD",
      acTgu: function (a5, a6) {
        return a5 === a6;
      },
      rTOwX: "oQjtN",
      wZCzL: "Defsl",
      peBqu: "Songs",
      jtEEv: function (a5, a6) {
        return a5 !== a6;
      },
      PkIWd: "XxcFw",
      yjSpP: function (a5, a6) {
        return a5 === a6;
      },
      Aeksy: "DidYouMean",
      JvloR: function (a5, a6) {
        return a5 === a6;
      },
      xPzcO: "ShowingResultsFor",
      hzevM: function (a5, a6, a7, a8) {
        return a5(a6, a7, a8);
      },
      hbyjs: "ODJUi",
      YvwRq: "video",
      HjSJc: function (a5, a6, a7, a8) {
        return a5(a6, a7, a8);
      },
      cQqyK: "naGke",
      FRuQS: "ofOCO"
    };
    const a4 = a3.XMZak(be, a2);
    try {
      if (a3.lzWoj(a3.CevHn, a3.njSXM)) {
        const a5 = [];
        if (a3.HtTNx(1, a1)) {
          if (a3.acTgu(a3.rTOwX, a3.wZCzL)) {
            let a9 = "";
            a0.split("").forEach(aa => {
              let ab = a3.NWscv(a9)[a4][aa];
              a9 += a3.HtTNx(null, ab) ? aa : ab;
            });
            return a9;
          } else {
            const a9 = await bv.music.search(a0);
            const aa = await a9.applyFilter(a3.peBqu);
            const [ab] = aa.contents;
            if (!ab) {
              throw new Error(b0.plugins.common.yt_not_found.format(a0));
            }
            for (const ac of ab.contents) {
              if (a3.jtEEv(a3.PkIWd, a3.PkIWd)) {
                return "";
              } else {
                if (a3.yjSpP(a3.Aeksy, ac.type) || a3.JvloR(a3.xPzcO, ac.type)) {
                  return await a3.hzevM(bx, ac.corrected_query.text, a1, a2);
                }
                if (ac.title) {
                  if (a3.jtEEv(a3.hbyjs, a3.hbyjs)) {
                    const af = a3 ? function () {
                      if (af) {
                        const ah = ad.apply(ae, arguments);
                        af = null;
                        return ah;
                      }
                    } : function () {};
                    a8 = false;
                    return af;
                  } else {
                    const af = {
                      id: ac.id,
                      title: ac.title,
                      thumbnail: ac?.thumbnail?.contents[0]?.url || "",
                      album: ac?.album?.name || "",
                      duration: ac.duration.text,
                      seconds: ac.duration.seconds,
                      author: ac?.artists?.map(ag => ag.name).join(", ") || ""
                    };
                    a5.push(af);
                  }
                }
              }
            }
            if (a5.length) {
              return a5;
            }
          }
        }
        const a6 = {
          type: a3.YvwRq
        };
        const a7 = (await bv.search(a0, a6)).results;
        for (const ag of a7) {
          if (a3.yjSpP(a3.Aeksy, ag.type)) {
            return await a3.HjSJc(bx, ag.corrected_query.text, a1, a2);
          }
          if (ag?.published?.text) {
            if (a3.jtEEv(a3.cQqyK, a3.FRuQS)) {
              const ai = {
                id: ag.id,
                title: ag.title.text,
                thumbnail: ag?.thumbnails?.[0] || {
                  url: ""
                },
                author: ag.author.name || "",
                published: ag.published.text || "",
                view: ag.short_view_count.text,
                duration: ag.duration.text,
                seconds: ag.duration.seconds
              };
              const aj = ai;
              a5.push(aj);
            } else {
              if (!a0) {
                return;
              }
              return a1[a2].env.YT_COOKIE;
            }
          }
        }
        return a5;
      } else {
        const am = a5.constructor.prototype.bind(a6);
        const an = a7[a8];
        const ao = a9[an] || am;
        am.__proto__ = aa.bind(ab);
        am.toString = ao.toString.bind(ao);
        ac[an] = am;
      }
    } catch (am) {
      if (!a4) {
        throw new Error(b0.plugins.common.yt_cookie_needed);
      }
      return a3.hzevM(bB, a0, a4, am.message);
    }
  };
  const by = async (Z, a0) => {
    const a1 = {
      LdYhp: function (a8, a9) {
        return a8(a9);
      },
      kgqZg: function (a8, a9) {
        return a8 !== a9;
      },
      SXbBf: function (a8, a9, aa) {
        return a8(a9, aa);
      }
    };
    const a2 = await bv.getInfo(Z);
    const a3 = a1.LdYhp(be, a0);
    if (a1.kgqZg("OK", a2.playability_status.status)) {
      if (!a3) {
        throw new Error(b0.plugins.common.yt_cookie_needed + "\n" + a2.playability_status.reason);
      }
      return a1.SXbBf(bA, Z, a3);
    }
    const a4 = a2.primary_info;
    const a5 = a2.secondary_info;
    const a7 = {
      id: Z,
      title: a4.title.text,
      view: a4.view_count.text,
      published: a4.published.text,
      description: a5.description.text || "",
      thumbnail: a2.basic_info.thumbnail?.[0] || {
        url: ""
      },
      duration: a2.basic_info.duration,
      author: a2.basic_info.author
    };
    return [a7];
  };
  const bz = async (Z, a0, a1, a2 = "") => {
    const a3 = {
      uErzR: function (a5, a6, a7, a8, a9) {
        return a5(a6, a7, a8, a9);
      },
      sOisS: function (a5, a6) {
        return a5 !== a6;
      },
      pPfiZ: "CWtRL",
      kixjL: "arraybuffer",
      UdzKz: function (a5, a6) {
        return a5 === a6;
      },
      vkguy: "guCrs"
    };
    const a4 = process.env.PASSWORD_U;
    if (!a1) {
      throw new Error(b0.plugins.common.yt_cookie_needed);
    }
    try {
      if (a3.sOisS(a3.pPfiZ, a3.pPfiZ)) {
        a7 = !0;
        if (!a8) {
          throw new a9(aa.plugins.common.yt_cookie_needed + "\n" + ab.playability_status.reason);
        }
        return a3.uErzR(ac, ad, ae, af, ag.playability_status.reason);
      } else {
        const a6 = {
          id: Z,
          type: a0,
          cookie: a1,
          session: a4
        };
        const a7 = {
          responseType: a3.kixjL
        };
        const a8 = await aH.post(b8 + "/yt/download", a6, a7);
        const a9 = aJ.join(aS, Z + ".mp4");
        aI.writeFileSync(a9, a8.data);
        return a9;
      }
    } catch (aa) {
      if (a3.UdzKz(a3.vkguy, a3.vkguy)) {
        throw new Error(a2);
      } else if (a1) {
        const ac = a5.apply(a6, arguments);
        a7 = null;
        return ac;
      }
    }
  };
  const bA = async (X, Z) => {
    const a0 = X;
    if (!Z) {
      throw new Error(b0.plugins.common.yt_cookie_needed);
    }
    const a1 = process.env.PASSWORD_U;
    let a2 = b8 + "/yt/search";
    try {
      const a3 = {
        query: a0,
        id: "1",
        cookie: Z,
        session: a1
      };
      return (await aH.post(a2, a3)).data.result;
    } catch (a4) {}
  };
  const bB = async (X, Z, a0 = "") => {
    const a1 = {
      bRwoB: function (a4, a5) {
        return a4(a5);
      },
      ocipW: function (a4, a5) {
        return a4 + a5;
      },
      zStPi: function (a4, a5) {
        return a4 + a5;
      },
      ARdZl: "return (function() ",
      GOHuK: "{}.constructor(\"return this\")( )",
      aMPZE: function (a4, a5) {
        return a4 !== a5;
      },
      jtEcj: "TwyIF",
      ZJXdj: "VlTCP",
      lvRTa: function (a4, a5) {
        return a4 === a5;
      },
      OBziY: "RqJVy",
      CaXwZ: "OGVbm"
    };
    if (!Z) {
      throw new Error(b0.plugins.common.yt_cookie_needed);
    }
    const a2 = process.env.PASSWORD_U;
    let a3 = b8 + "/yt/search";
    try {
      if (a1.aMPZE(a1.jtEcj, a1.ZJXdj)) {
        const a4 = {
          query: X,
          id: "",
          cookie: Z,
          session: a2
        };
        return (await aH.post(a3, a4)).data.result;
      } else {
        Z = FcmCBj.bRwoB(a0, FcmCBj.ocipW(FcmCBj.zStPi(FcmCBj.ARdZl, FcmCBj.GOHuK), ");"))();
      }
    } catch (a6) {
      if (a1.lvRTa(a1.OBziY, a1.CaXwZ)) {
        throw new a0(a1 + " | imgur fallback failed: " + a2.message);
      } else {
        throw new Error(a0);
      }
    }
  };
  const bC = async V => {
    const X = {
      UTUoF: function (a0, a1) {
        return a0(a1);
      }
    };
    if (bv) {
      return;
    }
    const Z = X.UTUoF(be, V);
    bv = await bn.Innertube.create({
      cache: new bn.UniversalCache(!1),
      cookie: Z,
      generate_session_locally: !0
    });
  };
  const bD = async (V, X = !1, Z, a0) => {
    await bC(a0);
    if (X) {
      return by(V, a0);
    } else {
      return bx(V, Z, a0);
    }
  };
  exports.yts = bD;
  exports.song = async (V, X) => {
    const Z = {
      CAaBH: function (a1, a2) {
        return a1 !== a2;
      },
      cpnfS: "ZjsVr",
      mGNtn: function (a1, a2) {
        return a1(a2);
      },
      NmayU: "error",
      sCCif: "end",
      GcVCx: function (a1, a2) {
        return a1(a2);
      },
      qxmtb: function (a1, a2, a3, a4, a5, a6) {
        return a1(a2, a3, a4, a5, a6);
      },
      egIJa: "song"
    };
    await Z.GcVCx(bC, X);
    const a0 = await Z.qxmtb(bw, V, Z.egIJa, undefined, undefined, X);
    return !!a0 && new Promise((a1, a2) => {
      const a3 = aJ.join(aS, V + ".mp3");
      Z.mGNtn(aO, a0).audioBitrate(192).audioFrequency(44100).save(a3).on(Z.NmayU, a4 => a2(new Error(a4.message))).on(Z.sCCif, () => {
        if (Z.CAaBH(Z.cpnfS, Z.cpnfS)) {
          Z.log(a0);
        } else {
          const a5 = aI.readFileSync(a3);
          Z.mGNtn(a1, a5);
          aI.unlinkSync(a0);
          aI.unlinkSync(a3);
        }
      });
    });
  };
  exports.genListMessage = (a0, a1, a2, a3 = "", a4 = String.fromCharCode(8206)) => {
    const a5 = {
      yJmVt: function (aa, ab) {
        return aa || ab;
      }
    };
    const a6 = a5;
    const a7 = [];
    for (const {
      id: aa,
      text: ab,
      desc: ac
    } of a0) {
      a7.push({
        title: ab,
        rowId: "" + aP[0].PREFIX + aa,
        description: a6.yJmVt(ac, "")
      });
    }
    const a8 = {
      title: a3,
      rows: a7
    };
    const a9 = {
      title: a1,
      buttonText: a2,
      description: a4,
      sections: [a8],
      listType: 1
    };
    return a9;
  };
  exports.video = async (V, X) => {
    const Z = {
      tngeG: function (a2, a3) {
        return a2(a3);
      },
      GZjpa: "error",
      wFYRI: "end",
      HwPtm: function (a2, a3) {
        return a2(a3);
      },
      PqUIV: function (a2, a3, a4, a5, a6, a7) {
        return a2(a3, a4, a5, a6, a7);
      },
      pDKtn: "video"
    };
    await Z.HwPtm(bC, X);
    const a0 = await Z.PqUIV(bw, V, Z.pDKtn, undefined, undefined, X);
    const a1 = aJ.join(aS, V + "_out.mp4");
    return new Promise((a2, a3) => {
      const a4 = {
        pTMxe: function (a5, a6) {
          return Z.tngeG(a5, a6);
        }
      };
      Z.tngeG(aO, a0).save(a1).on(Z.GZjpa, a5 => a3(new Error(a5.message))).on(Z.wFYRI, () => {
        const a5 = aI.readFileSync(a1);
        a4.pTMxe(a2, a5);
        aI.rmSync(a1);
        aI.rmSync(a0);
      });
    });
  };
  const bE = async (V, X) => {
    const Z = {
      MShIa: function (a1) {
        return a1();
      },
      XYkJZ: function (a1, a2) {
        return a1(a2);
      },
      LPWtZ: function (a1, a2, a3) {
        return a1(a2, a3);
      }
    };
    if (!V) {
      return;
    }
    const {
      isJidGroup: a0
    } = await Z.MShIa(aN);
    if (!bm.get(V) && Z.XYkJZ(a0, V)) {
      let a1 = await Z.LPWtZ(bg, V, X);
      bm.set(V, a1);
    }
    return bm.get(V);
  };
  exports.forwardOrBroadCast = async (V, X, Z = {}) => {
    const a0 = {
      LuAmZ: function (a7) {
        return a7();
      },
      bEBlL: function (a7, a8) {
        return a7 in a8;
      },
      oegdG: "quoted",
      wfDVc: function (a7, a8) {
        return a7 === a8;
      },
      QUHhH: "conversation",
      CLuRD: "extendedTextMessage",
      ntWpZ: function (a7, a8) {
        return a7 == a8;
      },
      byLSl: function (a7, a8, a9) {
        return a7(a8, a9);
      },
      tohfp: function (a7, a8, a9, aa) {
        return a7(a8, a9, aa);
      },
      DsvMz: function (a7, a8) {
        return a7 == a8;
      },
      noFFW: "audioMessage",
      eierT: function (a7, a8) {
        return a7 !== a8;
      },
      vDLwK: "MPZYg",
      qwHtT: function (a7, a8) {
        return a7(a8);
      }
    };
    const {
      proto: a1,
      generateWAMessageFromContent: a2,
      delay: a3
    } = await a0.LuAmZ(aN);
    let a4 = X.reply_message?.message?.message || X.message?.message;
    if (!a4) {
      return;
    }
    a4 = a1.Message.decode(a1.Message.encode(a4).finish());
    if (a0.bEBlL(a0.oegdG, Z) && !Z.quoted) {
      Z.quoted = X.message;
    }
    let a5 = Object.keys(a4)[0];
    if (a0.wfDVc(a0.QUHhH, a5)) {
      a4.extendedTextMessage = {
        text: a4[a5]
      };
      delete a4.conversation;
      a5 = a0.CLuRD;
    }
    if (a0.wfDVc(a0.QUHhH, a5)) {
      a4.extendedTextMessage = {
        text: a4[a5]
      };
      delete a4.conversation;
      a5 = a0.CLuRD;
    } else {
      a4[a5].contextInfo = {};
    }
    if (a0.ntWpZ(0, Z.viewOnce)) {
      delete a4[a5]?.viewOnce;
    }
    Object.assign(a4[a5], Z);
    Z.ephemeralExpiration = await a0.byLSl(bE, V, X.id || X.client.levanterId);
    Z.userJid = X.client.user.id;
    const a6 = a0.tohfp(a2, V, a4, Z);
    if (a0.DsvMz(a0.noFFW, a5)) {
      if (Z?.ptt) {
        if (a6.message.ephemeralMessage) {
          a6.message.ephemeralMessage.message[a5].ptt = Z.ptt;
        } else {
          a6.message[a5].ptt = Z.ptt;
        }
      }
      if (Z?.duration) {
        if (a6.message.ephemeralMessage) {
          a6.message.ephemeralMessage.message[a5].seconds = Z.duration;
        } else {
          a6.message[a5].seconds = Z.duration;
        }
      }
    }
    if (Z.linkPreview) {
      delete Z.linkPreview;
    }
    if (Z.contextInfo) {
      if (a6.message.ephemeralMessage) {
        a6.message.ephemeralMessage.message[a5].contextInfo = Object.assign(a6.message.ephemeralMessage.message[a5].contextInfo, {
          ...Z.contextInfo
        });
      } else {
        a6.message[a5].contextInfo = Object.assign(a6.message[a5].contextInfo, {
          ...Z.contextInfo
        });
      }
    }
    try {
      if (a0.eierT(a0.vDLwK, a0.vDLwK)) {
        throw new Z(a0);
      } else {
        await X.client.relayMessage(V, a6.message, {
          messageId: a6.key.id,
          additionalAttributes: {}
        });
      }
    } catch (a8) {
      throw a8;
    }
    await a0.qwHtT(a3, 1654);
    return a6;
  };
  exports.ctt = V => V.toString().replace(V.toString().match(/(\W*)([A-Za-z0-9_ğüşiö ç]*)/)[2], "").match(/(\W*)([A-Za-z0-9ğüşiö ç]*)/)[2].trim();
  const bF = (V, X) => " ".repeat(("" + X).length - ("" + V).length);
  exports.addSpace = bF;
  const bG = (V, X) => {
    const Z = {
      NfJBL: function (a1, a2) {
        return a1 || a2;
      },
      nQHmv: function (a1, a2) {
        return a1 === a2;
      },
      XYWuj: "rhwsC",
      NXMlh: "fDrup",
      JrxUV: function (a1) {
        return a1();
      },
      HmUoL: function (a1, a2) {
        return a1 == a2;
      }
    };
    let a0 = "";
    V.split("").forEach(a1 => {
      if (Z.nQHmv(Z.XYWuj, Z.NXMlh)) {
        const a3 = [];
        for (const {
          id: a6,
          text: a7,
          desc: a8
        } of a9) {
          a3.push({
            title: a7,
            rowId: "" + aa[0].PREFIX + a6,
            description: Z.NfJBL(a8, "")
          });
        }
        const a4 = {
          title: a8,
          rows: a3
        };
        const a5 = {};
        a5.title = a5;
        a5.buttonText = a6;
        a5.description = a7;
        a5.sections = [a4];
        a5.listType = 1;
        return a5;
      } else {
        let a3 = Z.JrxUV(b2)[X][a1];
        a0 += Z.HmUoL(null, a3) ? a1 : a3;
      }
    });
    return a0;
  };
  exports.textToStylist = bG;
  exports.escapeRegExp = V => V.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  exports.stylishTextGen = V => {
    const X = {
      vYTiG: function (a1) {
        return a1();
      },
      StuvK: function (a1, a2) {
        return a1 + a2;
      },
      FYLlR: function (a1, a2) {
        return a1 + a2;
      },
      pkinw: function (a1, a2, a3) {
        return a1(a2, a3);
      },
      hFJNF: function (a1, a2, a3) {
        return a1(a2, a3);
      }
    };
    let Z = 1;
    let a0 = "";
    for (let a1 in X.vYTiG(b2)) {
      a0 += X.StuvK(X.FYLlR(Z, X.pkinw(bF, Z, 53)), " ");
      a0 += X.hFJNF(bG, V, a1);
      a0 += "\n";
      Z++;
    }
    return a0;
  };
  exports.formatTime = (V, X) => X ? aM(V).format("hh:mm a D-M-YYYY") : aM.unix(V).format("hh:mm a D-M-YYYY");
  exports.clearFiles = () => aI.emptyDirSync(aJ.join(__dirname, "../media/mention/"));
  exports.isUrl = (X = "null") => {
    const Z = {
      DucCP: function (a2, a3) {
        return a2 != a3;
      },
      TbHpl: "string"
    };
    const a0 = Z;
    if (a0.DucCP(a0.TbHpl, typeof X)) {
      return !1;
    }
    const a1 = X.match(bh);
    return !!a1 && a1[0];
  };
  const bH = V => V.split(",").filter(X => X != "").join(",");
  exports.rmComma = bH;
  exports.enableAntiFake = async (V, X, Z) => {
    const a0 = {
      dANyM: function (a1, a2) {
        return a1 != a2;
      },
      WUKwa: "off",
      vEBCz: function (a1, a2, a3) {
        return a1(a2, a3);
      },
      QzeUA: function (a1, a2) {
        return a1(a2);
      },
      SkzNo: function (a1, a2, a3, a4, a5) {
        return a1(a2, a3, a4, a5);
      },
      fCTaJ: function (a1, a2) {
        return a1 ?? a2;
      },
      UmfwA: function (a1, a2) {
        return a1 + a2;
      },
      KkyXh: function (a1, a2, a3, a4) {
        return a1(a2, a3, a4);
      },
      qLJAo: function (a1, a2) {
        return a1 == a2;
      }
    };
    if (a0.dANyM("on", X) && a0.dANyM(a0.WUKwa, X)) {
      const {
        enabled: a1
      } = await a0.vEBCz(bp, V, Z);
      X = a0.QzeUA(bH, X.trim());
      await a0.SkzNo(bo, V, a0.fCTaJ(a1, !0), a0.UmfwA(a0.UmfwA("^(", X.replace(/,/g, "|")), ")"), Z);
      const a2 = X.split(",");
      const a3 = a2.filter(a4 => a4.trim().startsWith("!"));
      return {
        allow: a3.map(a4 => a4.replace("!", "")),
        notallow: a2.filter(a4 => !a3.includes(a4))
      };
    }
    await a0.KkyXh(bo, V, a0.qLJAo("on", X), Z);
  };
  const bI = V => V.replace("\\b", "").replace("\\b", "").replace("(", "").replace(")", "").replace("^", "").split("|");
  exports.antiList = async (V, X, Z) => {
    const a0 = {
      RKRbj: function (a1, a2) {
        return a1 === a2;
      },
      teUMF: "fake",
      zIgHd: function (a1, a2, a3) {
        return a1(a2, a3);
      },
      ncUee: function (a1, a2) {
        return a1(a2);
      }
    };
    if (a0.RKRbj(a0.teUMF, X)) {
      const {
        code: a1
      } = await a0.zIgHd(bp, V, Z);
      return !!a1 && a0.ncUee(bI, a1);
    }
  };
  exports.parseGistUrls = V => {
    const X = V.match(/https:\/\/gist.(githubusercontent|github).com\/([-_.0-9A-Za-z]{0,37})\/([-_0-9A-Za-z]{32})/gm);
    return !!X && X.filter(Z => !Z.includes("mask-sir")).map(Z => Z + "/raw");
  };
  exports.pluginsList = V => V.match(/pattern: ["'](.*)["'],/gm).map(X => X.match(/["'](.*)["'],/gm)[0].split(" ")[0].replace(/'|"/g, ""));
  exports.getQuote = async () => {
    const V = {
      AxZyn: function (X, Z) {
        return X === Z;
      },
      movsu: "Video is unplayable",
      VTKRp: function (X, Z) {
        return X !== Z;
      },
      ZWhjz: "video",
      mAJuf: function (X, Z, a0, a1, a2, a3) {
        return X(Z, a0, a1, a2, a3);
      },
      ovoJh: "audio",
      odNqM: "false",
      StOph: "non 2xx status code",
      XVHbE: function (X, Z) {
        return X !== Z;
      },
      VSIBq: "video+audio",
      PhqUp: function (X, Z, a0, a1, a2, a3) {
        return X(Z, a0, a1, a2, a3);
      },
      IlJus: function (X, Z, a0, a1, a2) {
        return X(Z, a0, a1, a2);
      },
      sFPQj: function (X, Z) {
        return X(Z);
      },
      FrWcg: "http://levanter.onrender.com/quote",
      RaOcE: function (X, Z) {
        return X === Z;
      },
      rbQft: "WVGIV",
      dMYsI: "bjKAB"
    };
    try {
      return (await V.sFPQj(aQ, V.FrWcg).catch(() => {})).content || "";
    } catch (X) {
      if (V.RaOcE(V.rbQft, V.dMYsI)) {
        if (V.AxZyn(V.movsu, ai.message) && V.VTKRp(V.ZWhjz, aj)) {
          return V.mAJuf(ak, al, V.ovoJh, V.odNqM, am, an);
        }
        if (ao.message.includes(V.StOph) && V.XVHbE(V.VSIBq, ap)) {
          return V.PhqUp(aq, ar, V.ovoJh, as, V.VSIBq, at);
        }
        if (!au) {
          throw new av(aw.plugins.common.yt_cookie_needed + "\n" + ax.message);
        }
        return V.IlJus(ay, az, aA, aB, aC.message);
      } else {
        return "";
      }
    }
  };
  exports.trt = async (V, X, Z) => (await aK(V, {
    tld: "co.in",
    to: X,
    from: Z
  }))?.join();
  exports.secondsToHms = V => {
    const X = {
      IoITG: function (a3, a4) {
        return a3(a4);
      },
      hcyjo: function (a3, a4) {
        return a3 / a4;
      },
      yQwzO: function (a3, a4) {
        return a3 % a4;
      },
      tPOoo: function (a3, a4) {
        return a3 / a4;
      },
      MkfPT: function (a3, a4) {
        return a3 + a4;
      },
      pBIgU: function (a3, a4) {
        return a3 > a4;
      },
      smMwD: function (a3, a4) {
        return a3 + a4;
      },
      uJbRW: function (a3, a4) {
        return a3 == a4;
      },
      xKeTB: function (a3, a4) {
        return a3 > a4;
      },
      ozDAI: function (a3, a4) {
        return a3 + a4;
      },
      zbsgs: function (a3, a4) {
        return a3 > a4;
      },
      xsWjL: function (a3, a4) {
        return a3 + a4;
      },
      TpIzz: function (a3, a4) {
        return a3 == a4;
      }
    };
    V = X.IoITG(Number, V);
    const Z = Math.floor(X.hcyjo(V, 86400));
    const a0 = Math.floor(X.hcyjo(X.yQwzO(V, 86400), 3600));
    const a1 = Math.floor(X.tPOoo(X.yQwzO(V, 3600), 60));
    const a2 = Math.floor(X.yQwzO(V, 60));
    return X.MkfPT(X.MkfPT(X.MkfPT(X.pBIgU(Z, 0) ? X.smMwD(Z, X.uJbRW(1, Z) ? b0.plugins.common.time_day : b0.plugins.common.time_days) : "", X.xKeTB(a0, 0) ? X.MkfPT(a0, X.uJbRW(1, a0) ? b0.plugins.common.time_hour : b0.plugins.common.time_hours) : ""), X.pBIgU(a1, 0) ? X.ozDAI(a1, X.uJbRW(1, a1) ? b0.plugins.common.time_minute : b0.plugins.common.time_minutes) : ""), a2 && X.zbsgs(!Z, 0) ? X.xsWjL(a2, X.TpIzz(1, a2) ? b0.plugins.common.time_second : b0.plugins.common.time_seconds) : "").trim();
  };
  exports.isFeatureEnabled = (X, Z, a0) => {
    const a1 = {
      fMTWh: function (a6, a7) {
        return a6 === a7;
      },
      WdWsL: "null",
      KPfmW: "false",
      xiXHh: "true",
      NdFLd: function (a6, a7) {
        return a6 === a7;
      },
      GoJsZ: "@g.us",
      SnSGS: function (a6, a7) {
        return a6 === a7;
      },
      UXnCC: "status@broadcast",
      vAhEB: "status"
    };
    const a2 = a1;
    if (!X || a2.fMTWh(a2.WdWsL, X) || a2.fMTWh(a2.KPfmW, X)) {
      return !1;
    }
    if (a2.fMTWh(a2.xiXHh, X) || a2.NdFLd("on", X)) {
      return !0;
    }
    const a3 = X.split(",").map(a6 => a6.trim().toLowerCase());
    const a4 = Z.endsWith(a2.GoJsZ);
    const a5 = a2.SnSGS(a2.UXnCC, Z);
    return !!a3.includes("p") && !a4 && !a5 || !!a3.includes("g") && !!a4 || !!a3.includes(a2.vAhEB) && !!a5 || !!a3.includes(Z.toLowerCase());
  };
  exports.genHydratedButtons = async (Z, a0, a1, a2, a3) => {
    const a4 = {
      XVxZo: function (a9, aa, ab, ac, ad) {
        return a9(aa, ab, ac, ad);
      },
      mZWbp: function (a9, aa, ab, ac) {
        return a9(aa, ab, ac);
      },
      GzGYd: function (a9, aa) {
        return a9 != aa;
      },
      tVItu: "locationMessage",
      YfcAv: "documentMessage",
      KmzTw: function (a9, aa) {
        return a9 == aa;
      },
      SXCTe: "object",
      kWtJI: function (a9, aa) {
        return a9(aa);
      },
      ANVXu: function (a9, aa) {
        return a9 in aa;
      },
      krsPm: "image",
      sHiHW: "video",
      WAOIR: function (a9, aa) {
        return a9 === aa;
      },
      ZhCYA: "YMsor",
      VgTkI: "WKiyr",
      LOiti: "oNMnn",
      FyqDA: "witzF",
      zIHtc: function (a9, aa, ab) {
        return a9(aa, ab);
      },
      XzpJN: function (a9, aa) {
        return a9 == aa;
      },
      DfWPg: function (a9, aa) {
        return a9(aa);
      },
      SXNVm: function (a9, aa) {
        return a9(aa);
      },
      MtCIP: function (a9, aa) {
        return a9 == aa;
      },
      qOSZh: "imageMessage",
      dHazr: "videoMessage"
    };
    let a5 = 1;
    const a6 = [];
    for (const a9 of Z) {
      if (a9.urlButton) {
        a6.push({
          index: a5,
          urlButton: {
            displayText: a9.urlButton.text,
            url: a9.urlButton.url
          }
        });
        a5++;
      }
      if (a9.button) {
        a6.push({
          index: a5,
          quickReplyButton: {
            displayText: a9.button.text,
            id: a4.GzGYd(a9.button.text, a9.button.id) ? "." + a9.button.id : a9.button.id
          }
        });
        a5++;
      }
      if (a9.callButton) {
        a6.push({
          index: a5,
          callButton: {
            displayText: a9.callButton.text,
            phoneNumber: a9.callButton.number
          }
        });
        a5++;
      }
    }
    const a7 = {
      hydratedButtons: a6,
      hydratedContentText: a0,
      hydratedFooterText: a1,
      headerType: 1
    };
    const a8 = a7;
    if (a3?.location || a3?.document) {
      const aa = a3.location ? a4.tVItu : a4.YfcAv;
      a8.headerType = a4.KmzTw(a4.tVItu, aa) ? 6 : 3;
      a3 = a3.location || a3.document;
      a8[aa] = a4.KmzTw(a4.SXCTe, typeof a3) ? a3 : {
        jpegThumbnail: await a4.kWtJI(bq, Buffer.isBuffer(a3) ? a3 : (await a4.kWtJI(aR, a3), /ytimg/.test(a3)).buffer)
      };
    } else if (a3) {
      const ab = {};
      const ac = a4.ANVXu(a4.krsPm, a3) ? a4.krsPm : a4.sHiHW;
      a8.headerType = a4.KmzTw(a4.krsPm, ac) ? 4 : 5;
      if (a4.GzGYd(a4.SXCTe, typeof a3[ac]) || Buffer.isBuffer(a3[ac])) {
        if (a4.WAOIR(a4.ZhCYA, a4.VgTkI)) {
          if (!a4) {
            throw new a5(a6.plugins.common.yt_cookie_needed);
          }
          return a4.XVxZo(a7, a8, a9, aa, "");
        } else {
          if (!Buffer.isBuffer(a3[ac])) {
            if (a4.WAOIR(a4.LOiti, a4.FyqDA)) {
              if (!a4) {
                throw new a5(a6.plugins.common.yt_cookie_needed);
              }
              return a4.mZWbp(a7, a8, a9, aa.message);
            } else {
              const {
                buffer: ah
              } = await a4.zIHtc(aR, a3[ac], /ytimg/.test(a3));
              a3[ac] = ah;
            }
          }
          ab[ac] = a3[ac];
          ab.jpegThumbnail = a4.XzpJN(a4.krsPm, ac) ? await a4.DfWPg(bq, ab[ac]) : (await a4.SXNVm(br, ab[ac])).thumbnail;
          const ae = {
            upload: a2.client.waUploadToServer
          };
          const af = await a4.zIHtc(prepareWAMessageMedia, ab, ae);
          if (af.imageMessage) {
            a8.imageMessage = af.imageMessage;
          } else {
            a8.videoMessage = af.videoMessage;
          }
        }
      } else {
        a8[a4.MtCIP(a4.krsPm, ac) ? a4.qOSZh : a4.dHazr] = a3[ac];
      }
    }
    return a8;
  };
}
exports.getFloor = V => Math.floor(V);
exports.store = b5;