const bv = require("browser-id3-writer");
const {
  loadBaileys: bw
} = require("./baileys");
let bx;
let by;
let bz;
let bA;
let bB;
bw().then(a7 => {
  bx = a7.delay;
  by = a7.isJidGroup;
  bz = a7.isJidUser;
  bA = a7.getBinaryNodeChild;
  bB = a7.getBinaryNodeChildren;
}).catch(a7 => {
  process.stderr.write("lib/index.js top-level load failed: " + a7.message + "\n");
});
const {
  default: bC
} = require("axios");
const bD = require("child_process");
const bE = require("pino-pretty");
const bF = require("os");
const bG = require("path");
const bH = require("simple-git");
const bI = require("pino");
const bJ = require("fs-extra");
const bK = require("moment");
const bL = require("form-data");
const bM = a7 => a7.replace(/\^/g, "").replace(/\*\*/g, "*");
exports.sleep = async (a7 = 1) => {
  const a8 = {
    ESqdz: function (a9) {
      return a9();
    },
    ZvPdt: function (a9, aa) {
      return a9(aa);
    }
  };
  bx ||= (await a8.ESqdz(bw)).delay;
  await a8.ZvPdt(bx, a7);
};
const bN = require("../config");
exports.getDate = () => {
  const a7 = {
    LvBrO: function (ab, ac) {
      return ab(ac);
    },
    CZLpd: "moment-timezone",
    uMibX: "UTC",
    CxWhQ: "hh:mm A",
    cGeYY: "DD/MM/YYYY"
  };
  const a8 = a7.LvBrO(require, a7.CZLpd);
  const a9 = bN.TIMEZONE || process.env.TZ || a7.uMibX;
  const aa = a8.tz(new Date(), a9);
  return [aa.toDate(), aa.format(a7.CxWhQ), aa.format(a7.cGeYY)];
};
const bO = {
  colorize: !0,
  levelFirst: !0,
  translateTime: "SYS:HH:MM:ss dd-mm-yy",
  ignore: "pid,hostname"
};
const bP = bE(bO);
exports.logger = bI.pino({
  level: "trace"
}, bP);
process.on("uncaughtException", a8 => {
  const aa = {
    kgblS: "Uncaught Exception",
    huCZu: "EADDRINUSE"
  };
  const ab = a8.message || a8;
  exports.logger.error(a8, aa.kgblS);
  if (!ab.includes(aa.huCZu)) {
    process.exit(1);
  }
});
process.on("unhandledRejection", (a8, a9) => {
  const ab = {
    vvbBt: "Unhandled Rejection"
  };
  exports.logger.error(a8, ab.vvbBt);
});
exports.lang = require("./lang");
const bR = a7 => {
  const a8 = a7.match(/^https:\/\/whatsapp\.com\/channel\/([^\/]+)(?:\/([^\/]+))?\/?$/);
  if (a8) {
    return {
      channelId: a8[1],
      serverId: a8[2]
    };
  } else {
    return null;
  }
};
exports.parseNewsLetterJId = bR;
const bS = require("./config");
const {
  getMention: bT,
  enableMention: bU,
  getMessage: bV,
  setMessage: bW,
  deleteMessage: bX,
  mentionMessage: bY,
  deleteCreds: bZ,
  deleteKeys: c0,
  setPlugin: c1,
  getPlugin: c2,
  delPlugin: c3,
  setPdm: c4,
  setWarn: c5,
  setMute: c6,
  getMute: c7,
  deleteWarn: c8,
  getFilter: c9,
  setFilter: ca,
  deleteFilter: cb,
  setLydia: cc,
  getAntiLink: cd,
  setAntiLink: cf,
  getMsg: cg,
  getSpam: ch,
  setSpam: ci,
  setAntiSpamLevel: cj,
  setAntiSpamAction: ck,
  setWord: cl,
  getWord: cm,
  addWord: cn,
  removeWord: cp,
  getGids: cq,
  getFake: cu,
  setFake: cv,
  getStoredMessage: cw,
  recordEdit: cx,
  markDeleted: cy,
  getBudget: cz,
  setBudget: cA,
  delBudget: cB,
  delScheduleMessage: cC,
  getScheduleMessage: cD,
  zushi: cE,
  yami: cF,
  ope: cG,
  logia: cH,
  setAmenu: cI,
  getAmenu: cJ,
  delAmenu: cK,
  getTruecaller: cL,
  setTruecaller: cM,
  delTruecaller: cN,
  setGroupMention: cO,
  getGroupMention: cP,
  setAntiGstatus: cQ,
  getAntiGstatus: cR,
  addAntiGstatusFilter: cS,
  removeAntiGstatusFilter: cT,
  getAntiVv: cU,
  setAntiVv: cV,
  setAllowedUrl: cW,
  addCode: cX,
  removeCode: cY
} = require("./db/");
const cZ = require("./backup");
const {
  getScheduleStatus: d0,
  delScheduleStatus: d1
} = require("./db/mute");
const d2 = a7 => a7.replace(/\s/g, "");
const {
  getName: d3,
  resetMsgs: d4,
  getMsgs: d5,
  getContact: d6,
  setContact: d7,
  delContact: d8
} = require("./db/store");
exports.zushi = cE;
exports.yami = cF;
exports.ope = cG;
exports.logia = cH;
exports.setAmenu = cI;
exports.getAmenu = cJ;
exports.delAmenu = cK;
exports.getTruecaller = cL;
bN.logger = exports.logger;
const d9 = "https://github.com/lyfe00011/levanter.git";
exports.sortObject = a7 => {
  const a8 = Object.keys(a7).sort();
  const a9 = {};
  a8.forEach(aa => {
    a9[aa] = a7[aa];
  });
  return a9;
};
const {
  parsedJid: da,
  getUrl: db,
  waWebVersion: dc,
  genButtonMessage: dd,
  yts: df,
  forwardOrBroadCast: dg,
  ctt: dh,
  addSpace: di,
  textToStylist: dj,
  stylishTextGen: dk,
  formatTime: dl,
  clearFiles: dm,
  isUrl: dn,
  rmComma: dp,
  enableAntiFake: dq,
  antiList: du,
  parseGistUrls: dv,
  pluginsList: dw,
  getQuote: dx,
  secondsToHms: dy,
  genHydratedButtons: dz,
  genListMessage: dA,
  trt: dB,
  getFloor: dC,
  levanter: dD,
  store: dE,
  song: dF,
  escapeRegExp: dG
} = require("./utils");
const {
  downloadVideo: dH,
  downloadAudio: dI,
  getVideoInfo: dJ
} = require("./youtube");
const {
  startYtLogin: dK,
  clearYtCreds: dL,
  isYtLoggedIn: dM
} = require("./yt-auth");
exports.startYtLogin = dK;
exports.clearYtCreds = dL;
exports.isYtLoggedIn = dM;
const dN = /(?:http(?:s|):\/\/|)(?:(?:www\.|)youtube(?:\-nocookie|)\.com\/(?:watch\?.*(?:|\&)v=|embed|shorts\/|v\/)|youtu\.be\/)([-_0-9A-Za-z]{11})/;
exports.YT_URL_REGEX = dN;
const dO = a8 => {
  const a9 = {
    QLFcX: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
    yIlts: function (ac, ad) {
      return ac != ad;
    }
  };
  const aa = a9;
  const ab = new RegExp(aa.QLFcX).exec(a8);
  if (aa.yIlts(null, ab) && ab[1]) {
    return ab[1].replace(/['"]/g, "");
  } else {
    return a8;
  }
};
exports.takeScreenshot = async (a8, a9) => {
  const aa = {
    OKICh: "http",
    DUBmc: function (ac, ad) {
      return ac(ad);
    },
    vtISO: "&full=true",
    zFZsc: "arraybuffer",
    tkvTc: function (ac, ad) {
      return ac === ad;
    },
    hOtYF: "lWWQW"
  };
  if (!a8.startsWith(aa.OKICh)) {
    a8 = "https://" + a8;
  }
  // CLEAN-P2: screenshot backend (levanter.onrender.com/ss) removed. Set
  // SCREENSHOT_API_URL to your own screenshot backend (base URL; ?url= is appended).
  if (!process.env.SCREENSHOT_API_URL) {
    throw new Error("[CLEAN-P2] Screenshot is disabled: set SCREENSHOT_API_URL to your own screenshot backend.");
  }
  let ab = process.env.SCREENSHOT_API_URL + (process.env.SCREENSHOT_API_URL.includes("?") ? "&" : "?") + "url=" + aa.DUBmc(encodeURIComponent, a8);
  if (a9) {
    ab += aa.vtISO;
  }
  try {
    const ac = {
      responseType: aa.zFZsc
    };
    return (await bC.get(ab, ac)).data;
  } catch (ad) {
    if (aa.tkvTc(aa.hOtYF, aa.hOtYF)) {
      throw new Error(exports.lang.extra.screenshot_error);
    } else {
      throw new aa(ab.message || ac);
    }
  }
};
exports.secondsToHms = dy;
exports.getQuote = dx;
exports.isUrl = dn;
exports.levanter = dD;
exports.fetch = (...a7) => import("node-fetch").then(({
  default: a8
}) => a8(...a7));
const {
  nameFromUrl: dP,
  getBuffer: dQ,
  getJson: dR,
  download: dS
} = require("./fetch");
exports.download = dS;
const dT = require("./mute");
const dU = require("./events");
const {
  stopInstance: dV,
  restartInstance: dW
} = require("./pm2");
const {
  removeBg: dX
} = require("./rmbg");
const {
  iChecker: dY
} = require("./test/test");
const dZ = {};
const e0 = "https://www.bing.com";
const e1 = async a8 => {
  const a9 = {
    QGjQm: function (ad, af) {
      return ad > af;
    },
    wGikW: function (ad, af) {
      return ad - af;
    },
    jySeq: function (ad, af) {
      return ad * af;
    },
    yTuFt: function (ad, af) {
      return ad == af;
    },
    AFjbk: function (ad, af) {
      return ad == af;
    },
    kHmdJ: function (ad, af) {
      return ad + af;
    },
    UEUOb: function (ad, af) {
      return ad(af);
    },
    oFAMr: "black",
    wYOGa: "green",
    gdyXw: "red",
    RRqZw: "justify",
    cAQGy: function (ad, af) {
      return ad < af;
    },
    lyNhf: function (ad, af) {
      return ad + af;
    },
    iJtkW: "Helvetica",
    CIrSD: function (ad, af) {
      return ad + af;
    },
    ZyKKe: function (ad, af, ag) {
      return ad(af, ag);
    },
    PVcSH: function (ad, af) {
      return ad === af;
    },
    jsAsh: "FDRLT",
    pqrMj: "x-sydney-encryptedconversationsignature",
    obUJA: function (ad, af) {
      return ad === af;
    },
    cFIoX: "nSfJw",
    jaNln: "tqQpx",
    DmmQr: "failed to parse response body"
  };
  const aa = {
    headers: a8
  };
  const ab = await a9.ZyKKe(fetch, e0 + "/turing/conversation/create?bundleVersion=1.864.15", aa);
  const ac = await ab.text();
  try {
    if (a9.PVcSH(a9.jsAsh, a9.jsAsh)) {
      const ad = JSON.parse(ac);
      ad.encryptedConversationSignature = ab.headers.get(a9.pqrMj) ?? null;
      return ad;
    } else if (ab) {
      const ag = ag.apply(ah, arguments);
      ai = null;
      return ag;
    }
  } catch (ag) {
    if (a9.obUJA(a9.cFIoX, a9.jaNln)) {
      const ai = {
        MkLkS: function (al, am) {
          return a9.QGjQm(al, am);
        },
        DOIxs: function (al, am) {
          return a9.wGikW(al, am);
        },
        OUZKp: function (al, am) {
          return a9.jySeq(al, am);
        },
        Ncqok: function (al, am) {
          return a9.yTuFt(al, am);
        },
        vdiGG: function (al, am) {
          return a9.AFjbk(al, am);
        },
        vAbOY: function (al, am) {
          return a9.kHmdJ(al, am);
        },
        VoeMC: function (al, am) {
          return a9.UEUOb(al, am);
        },
        TFHIK: a9.oFAMr,
        MjNWE: a9.wYOGa,
        UpQHI: function (al, am) {
          return a9.AFjbk(al, am);
        },
        GCzoY: a9.gdyXw,
        SMZQg: a9.RRqZw
      };
      let aj = a9.UEUOb(az, aA);
      if (a9.cAQGy(a9.kHmdJ(aB, a9.jySeq(3, aj)), aC)) {
        aD = a9.lyNhf(aE, 5);
      } else {
        this.addPage();
      }
      this.font(a9.iJtkW).fontSize(11);
      aF.forEach((b8, b9) => {
        const ba = ai.MkLkS(b8.length, 20) ? 20 : ai.DOIxs(25, ai.OUZKp(3, b8.length));
        const bb = ai.Ncqok(0, b9) ? aj : ai.Ncqok(1, b9) ? 120 : ai.vdiGG(2, b9) ? 210 : ai.vAbOY(450, ba);
        aX = ai.vdiGG(2, b9) ? 220 : aY;
        aj = ai.VoeMC(aZ, b0);
        let bc = ai.TFHIK;
        if (ai.Ncqok(3, b9) && b8.startsWith("+")) {
          bc = ai.MjNWE;
          b8 = b8.replace("+", "");
        } else if (ai.UpQHI(3, b9) && b8.startsWith("-")) {
          bc = ai.GCzoY;
          b8 = b8.replace("-", "");
        }
        this.fillColor(bc);
        this.text(b8, bb, b1, {
          width: b2,
          align: ai.SMZQg
        });
      });
      aN = aO.max(a9.kHmdJ(aP, aj), aQ);
      this.moveTo(aR, a9.wGikW(aS, 2.5)).lineTo(a9.CIrSD(aT, aU), a9.wGikW(aV, 2.5)).lineWidth(1).dash(1, {
        space: 0.5
      }).opacity(0.1).stroke().opacity(1);
    } else {
      throw new Error(a9.DmmQr);
    }
  }
};
const e2 = require("./copilot");
let e3 = {};
let e4 = {};
const e5 = 900000;
exports.bing = async (a8, a9) => {
  const aa = {
    ByduD: function (ab, ac) {
      return ab !== ac;
    },
    jRpZb: "GfKZP",
    tTWNA: function (ab) {
      return ab();
    },
    MkwBM: function (ab, ac) {
      return ab !== ac;
    },
    CpUJZ: "EZkVL",
    RaiEb: "XplKc",
    ddhlT: function (ab, ac) {
      return ab(ac);
    },
    OMZDz: function (ab, ac, ad) {
      return ab(ac, ad);
    }
  };
  try {
    if (aa.MkwBM(aa.CpUJZ, aa.RaiEb)) {
      e3[a9] ||= new e2(bS[a9].env.BING_COOKIE);
      if (e4[a9]) {
        aa.ddhlT(clearTimeout, e4[a9]);
      }
      e4[a9] = aa.OMZDz(setTimeout, () => {
        if (aa.ByduD(aa.jRpZb, aa.jRpZb)) {
          if (!aa) {
            return [];
          }
          const af = (ab = ac.replace(/[+\s]+/g, "")).match(/\d+/g);
          return af || [];
        } else if (e3[a9]) {
          e3[a9].resetConversation();
          delete e3[a9];
          delete e4[a9];
        }
      }, e5);
      const ab = {
        prompt: a8
      };
      return (await e3[a9].chat(ab)).result;
    } else {
      ab.logger.error(ac);
      if (ad) {
        aa.tTWNA(af);
      }
      return !1;
    }
  } catch (ad) {
    throw new Error(ad.message);
  }
};
const e6 = a8 => {
  const aa = {
    WwQbI: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?"
  };
  const ab = new RegExp(aa.WwQbI);
  const ac = a8.match(ab);
  return !!ac && !!ac[2] && ac[1];
};
exports.IsSpotify = a7 => e6(a7);
const e7 = {
  number: "",
  otp: "",
  login: !1,
  id: "",
  token: ""
};
const e8 = e7;
const e9 = "https://right-annmaria-lev-8a3a4814.koyeb.app";
const ea = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
exports.dowloadTrack = async a8 => {
  const a9 = {
    ZYRAL: "arraybuffer",
    PcTNX: function (aa, ab) {
      return aa(ab);
    },
    OVGqh: "content-disposition",
    hNQBG: "http",
    XKMzh: "track.mp3",
    vuMNg: function (aa, ab) {
      return aa !== ab;
    },
    jTYWW: "dfWWk"
  };
  try {
    const aa = {
      responseType: a9.ZYRAL
    };
    const ab = await bC.get(e9 + "/spotify/download/?url=" + a8, aa);
    return {
      title: a9.PcTNX(dO, ab.headers[a9.OVGqh]) || (a8.startsWith(a9.hNQBG) ? a9.XKMzh : a8 + ".mp3"),
      buffer: ab.data
    };
  } catch (ac) {
    if (a9.vuMNg(a9.jTYWW, a9.jTYWW)) {
      throw new a9(aa.message);
    } else {
      throw new Error(exports.lang.plugins.common.spotify_download_failed);
    }
  }
};
exports.getSpotifyPlaylist = async a7 => {
  try {
    return (await bC.get(e9 + "/spotify/playlist/?url=" + a7)).data.result;
  } catch (a8) {
    throw new Error(exports.lang.plugins.common.spotify_playlist_failed);
  }
};
exports.parseSchedule = a8 => {
  const a9 = {
    PyhsT: function (aj, ak) {
      return aj + ak;
    },
    BxlNl: "once",
    dADyu: "repeat",
    EbUfW: "every"
  };
  const aa = a9;
  const ab = /[\w-]+@(s\.whatsapp\.net|g\.us)/g;
  const ac = a8.match(ab) || [];
  const ad = a8.replace(ab, "").trim().replace(/^,|,$/g, "").trim();
  const af = ad.match(/^([0-9*\/\- ,:]+)/);
  const ag = af ? af[0].trim() : null;
  let ah = ag ? ad.slice(aa.PyhsT(ad.indexOf(ag), ag.length))?.replace(/^[, ]+/, "").trim() : null;
  let ai = aa.BxlNl;
  if (ah && (ah.includes(aa.dADyu) || ah.includes(aa.EbUfW))) {
    ai = aa.dADyu;
  }
  return {
    jids: ac,
    time: ag,
    once: ai
  };
};
exports.nlpSchedule = async (a8, a9) => {
  const aa = {
    WlAdO: "utf8",
    nLMuc: function (af, ag) {
      return af == ag;
    },
    sUvuR: "object",
    aCfHM: function (af, ag) {
      return af(ag);
    },
    ZMPpL: function (af, ag) {
      return af + ag;
    },
    SdnHw: function (af, ag) {
      return af === ag;
    },
    iNAYl: "WTTav",
    wlosZ: "AuYBs",
    kgZcO: "once"
  };
  const [ab, ac] = exports.getDate();
  const ad = "You are a helpful assistant that extracts schedule details from natural language for a WhatsApp bot.\nCurrent local time: " + ac + " (" + new Date(ab).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Time Format**: Convert the schedule to a dash-separated string: \"minute-hour-day-month-dayOfWeek\".\n   - minute: 0-59\n   - hour: 0-23 (24-hour format)\n   - day: 1-31\n   - month: 1-12\n   - dayOfWeek: 0-6 (0 is Sunday)\n   - Use '*' for any field that repeats (e.g., \"every day at 10am\" -> \"0-10-*-*-*\").\n2. **JIDs**: Extract mentioned WhatsApp JIDs.\n   - User JIDs: Often look like \"919876543210@s.whatsapp.net\".\n   - Group JIDs: Often look like \"1234567890-5678@g.us\" or \"1234567890@g.us\".\n3. **Repetition**: Detect if it's a one-time thing (\"once\") or recurring (\"repeat\").\n   - Recurring keywords: every, daily, weekly, each, always\n     Hindi/Urdu: har din, har roz, haftay mein, har hafte\n     Arabic: يومياً, أسبوعياً, كل يوم, كل أسبوع\n     Bengali: প্রতিদিন, প্রতি সপ্তাহে, সবসময়\n     Spanish: cada día, diariamente, semanalmente, siempre\n     French: chaque jour, quotidien, hebdomadaire, toujours\n     Turkish: her gün, günlük, haftalık, her zaman\n     Indonesian: setiap hari, harian, mingguan, selalu\n     Russian: каждый день, ежедневно, еженедельно, всегда\n   - One-time keywords: once, tomorrow, next, on (date)\n     Hindi/Urdu: kal, agla, ek baar, sirf ek baar\n     Arabic: مرة واحدة, غداً, القادم\n     Bengali: একবার, আগামীকাল, পরের\n     Spanish: una vez, mañana, próximo\n     French: une fois, demain, prochain\n     Turkish: bir kez, yarın, gelecek\n     Indonesian: sekali, besok, depan\n     Russian: один раз, завтра, следующий\n\nRespond ONLY with a JSON object:\n{\n  \"time\": \"min-hour-day-month-dayOfWeek\",\n  \"jids\": [\"jid1\", \"jid2\"],\n  \"once\": \"once\" | \"repeat\"\n}";
  try {
    if (aa.SdnHw(aa.iNAYl, aa.wlosZ)) {
      let ag = ac.response.data;
      ag = ad.isBuffer(ag) ? ag.toString(aa.WlAdO) : ag && aa.nLMuc(aa.sUvuR, typeof ag) ? ag.error?.message || af.stringify(ag) : aa.nLMuc(null, ag) ? "" : aa.aCfHM(ag, ag);
      return ("" + ah.response.status + (ag ? aa.ZMPpL(" ", ag) : "")).slice(0, 240);
    } else {
      const ag = (await exports.nlpComplete(ad + "\n\nUser input: \"" + a8 + "\"", a9)).data.replace(/```json/g, "").replace(/```/g, "").trim();
      const ah = JSON.parse(ag);
      const ai = {
        time: ah.time,
        jids: ah.jids || [],
        once: ah.once || aa.kgZcO
      };
      return ai;
    }
  } catch (aj) {
    return null;
  }
};
exports.nlpBudget = async (a7, a8) => {
  const a9 = {
    jAwWu: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
    lPCFV: function (ad, af) {
      return ad != af;
    },
    DvFpe: function (ad, af) {
      return ad !== af;
    },
    tZymP: "tHdPc",
    pEYnl: "qahAV",
    SSOqV: function (ad, af) {
      return ad(af);
    },
    jfzhN: function (ad, af) {
      return ad === af;
    },
    OFnrT: "income",
    MiNiJ: "expense"
  };
  const [aa,, ab] = exports.getDate();
  const ac = "You are a helpful assistant that extracts budget/financial transaction details from natural language for a WhatsApp bot.\nCurrent date: " + ab + " (" + new Date(aa).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi (Romanized or Devanagari), Urdu, Arabic, Bengali, Malayalam (Romanized or script), Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Type**: Determine if the transaction is \"income\" or \"expense\".\n   - Income: salary, earned, received, got paid, freelance, bonus, refund, cashback, sold, profit\n     Hindi/Urdu: mili, aaya, kamaya, tankhwah, salary mili\n     Arabic: راتب, استلمت, دخل, بعت\n     Bengali: পেয়েছি, বেতন, আয়\n     Spanish: recibí, salario, ingreso, gané\n     French: reçu, salaire, revenu, gagné\n     Turkish: aldım, maaş, gelir\n     Indonesian: dapat, gaji, terima\n     Russian: получил, зарплата, доход\n   - Expense: spent, paid, bought, cost, bill, rent, food, taxi, coffee, subscription, fee\n     Hindi/Urdu: kharch, diya, liya, kharida, bhara\n     Arabic: صرفت, دفعت, اشتريت, حساب\n     Bengali: খরচ, দিয়েছি, কিনেছি\n     Spanish: gasté, pagué, compré\n     French: dépensé, payé, acheté\n     Turkish: harcadım, ödedim, aldım\n     Indonesian: habis, bayar, beli\n     Russian: потратил, заплатил, купил\n   - If ambiguous, default to \"expense\".\n\n2. **Amount**: Extract the numeric amount. Must be a positive number.\n   - Handle currency symbols ($, Rs, ₹, USD, ر.س, ₽, €, ₺, Rp, etc.) — extract only the number.\n\n3. **Category**: Classify into one of these categories:\n   food, transport, shopping, entertainment, bills, rent, salary, freelance, investment, health, education, groceries, subscriptions, travel, gifts, utilities, other\n   - Pick the most specific match. If none fits, use \"other\".\n\n4. **Remark**: A brief description (max 5 words) in the SAME language the user used.\n   - If no extra context, use empty string \"\".\n\nRespond ONLY with a JSON object:\n{\n  \"type\": \"income\" | \"expense\",\n  \"amount\": <number>,\n  \"category\": \"<string>\",\n  \"remark\": \"<string>\"\n}";
  try {
    if (a9.DvFpe(a9.tZymP, a9.pEYnl)) {
      const ad = (await exports.nlpComplete(ac + "\n\nUser input: \"" + a7 + "\"", a8)).data.replace(/```json/g, "").replace(/```/g, "").trim();
      const af = JSON.parse(ad);
      if (af.type && af.amount && !a9.SSOqV(isNaN, af.amount) && af.category) {
        return {
          type: a9.jfzhN(a9.OFnrT, af.type) ? a9.OFnrT : a9.MiNiJ,
          amount: Math.abs(a9.SSOqV(Number, af.amount)),
          category: af.category.toLowerCase(),
          remark: af.remark || ""
        };
      } else {
        return null;
      }
    } else {
      const ah = new aa(a9.jAwWu).exec(ab);
      if (a9.lPCFV(null, ah) && ah[1]) {
        return ah[1].replace(/['"]/g, "");
      } else {
        return ac;
      }
    }
  } catch (ah) {
    return null;
  }
};
const {
  addExif: eb,
  getFfmpegBuffer: ec,
  cropsticker: ed,
  sticker: ef,
  audioCut: eg,
  avm: eh,
  videoHeightWidth: ei,
  videoTrim: ej,
  mergeVideo: ek,
  blackVideo: el,
  cropVideo: em,
  SpeachToText: en,
  videoToGif: ep,
  circleSticker: eq,
  hasAudioStream: eu,
  addAudioToVideo: ev
} = require("./fFmpeg");
const {
  aliveMessage: ew,
  getUptime: ex,
  uptimeQuoteReplace: ey
} = require("./alive");
const {
  setCmd: ez,
  getCmd: eA,
  delCmd: eB,
  phonesList: eC
} = require("./cmd");
const {
  participateInVote: eD,
  newVote: eE
} = require("./vote");
const {
  greetingsPreview: eF,
  genGreetings: eG,
  enableGreetings: eH,
  clearGreetings: eI
} = require("./greetings");
const {
  getImgUrl: eJ,
  buttonMessage: eK,
  toPdf: eL,
  getCommon: eM,
  getGPTResponse: eN,
  getDallEResponse: eO
} = require("./misc");
const eP = {};
const eQ = require("pdfkit");
const {
  setVar: eR,
  getVars: eS,
  delVar: eT,
  upKoyeb: eU,
  updateRender: eV
} = require("./vars");
const {
  setData: eW,
  getData: eX,
  delData: eY
} = require("./db");
const {
  fontType: eZ
} = require("./fancy");
const {
  ticTacToe: f0,
  isGameActive: f1,
  deleteTicTacToe: f2
} = require("./tictactoe");
const {
  setCmdState: f3
} = require("./db/cmd");
const {
  textMaker: f4
} = require("./textmaker");
const {
  genThumbnail: f5,
  extractVideoThumb: f6,
  TEMP_DIR: f7
} = require("./constant");
exports.genThumbnail = f5;
exports.extractVideoThumb = f6;
exports.TEMP_DIR = f7;
exports.setBudget = cA;
exports.delBudget = cB;
const {
  photoEditor: f8
} = require("./editors");
const {
  img: f9
} = require("./img");
exports.isValidDate = a7 => bK(a7, "D MMMM YYYY").isValid();
const fa = exports.lang.plugins.common.truecaller_login_prompt;
const {
  instagram: fb,
  facebook: fc,
  story: fd,
  tiktok: ff,
  twitter: fg,
  y2mate: fh,
  pinterest: fi,
  pinterestSearch: fj,
  webpToMp4: fk,
  mediafire: fl,
  apkMirror: fm,
  reddit: fn
} = require("./ss/");
const {
  lydia: fp,
  chatBot: fq
} = require("./lydia");
exports.bot = dU.addCommand;
exports.chainCmd = async (a7, a8, a9) => {
  if (dU.cammands[a7]) {
    await dU.cammands[a7].function(a8, a9);
  }
};
const fs = a8 => {
  const a9 = {
    RNMKn: function (ac, ad) {
      return ac > ad;
    }
  };
  const aa = a9;
  const ab = [...a8.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
  if (aa.RNMKn(ab.length, 0)) {
    return ab.map((ac, ad) => ({
      on: ac[1],
      type: ac[2]
    }));
  } else {
    return [];
  }
};
exports.removePlugin = (a8, a9) => {
  const aa = {
    trKCK: function (ah, ai) {
      return ah + ai;
    },
    bdpsq: function (ah, ai) {
      return ah + ai;
    },
    wFufS: "../eplugins/",
    XtVch: ".js",
    nBLts: "utf-8",
    EHhje: function (ah, ai) {
      return ah(ai);
    }
  };
  const ab = bG.join(__dirname, aa.trKCK(aa.bdpsq(aa.trKCK(aa.wFufS, a9), a8), aa.XtVch));
  if (!bJ.existsSync(ab)) {
    return;
  }
  const ac = {
    encoding: aa.nBLts
  };
  const ad = bJ.readFileSync(ab, ac);
  const af = aa.EHhje(dw, ad);
  const ag = aa.EHhje(fs, ad);
  for (const ah of af) {
    if (bS[a9]?.cammands) {
      delete bS[a9].cammands[ah];
    }
  }
  for (const ai of ag) {
    if (bS[a9]?.cammands) {
      delete bS[a9].cammands["" + ai.on + ai.type];
    }
  }
  delete require.cache[require.resolve(ab)];
  bJ.unlinkSync(ab);
};
exports.installPlugin = (a7, a8) => {
  const a9 = {
    pYJRT: function (aa, ab) {
      return aa(ab);
    },
    GEkhC: "moment-timezone",
    uJSPu: "UTC",
    pcRCs: "hh:mm A",
    TXHcR: "DD/MM/YYYY",
    ZjSCa: "/eplugin",
    ISRCS: function (aa, ab) {
      return aa !== ab;
    },
    whZsh: "ejPXp"
  };
  try {
    bS.plc = a8;
    bS.pt = a7.includes(a9.ZjSCa);
    a9.pYJRT(require, a7);
  } finally {
    if (a9.ISRCS(a9.whZsh, a9.whZsh)) {
      const ab = a9.pYJRT(ab, a9.GEkhC);
      const ac = ac.TIMEZONE || ad.env.TZ || a9.uJSPu;
      const ad = ab.tz(new af(), ac);
      return [ad.toDate(), ad.format(a9.pcRCs), ad.format(a9.TXHcR)];
    } else {
      bS.plc = null;
      bS.pt = null;
    }
  }
};
exports.addTask = dT.addTask;
exports.getGPTResponse = eN;
const fu = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
exports.getDallEResponse = eO;
exports.setupBackupCron = cZ.setupBackupCron;
exports.escapeRegExp = dG;
const fv = dY();
// CLEAN-P2-GROQ: hardcoded Groq API key REMOVED (was a base64-obfuscated literal here).
// Groq is env-only now: set GROQ_API_KEY in config.env to your own key.
class fx extends eQ {
  constructor(a7) {
    super(a7);
  }
  create(a7) {
    const a8 = {
      KABCd: "justify",
      Tlsjz: function (aj, ak, al) {
        return aj(ak, al);
      },
      KRrEu: function (aj, ak) {
        return aj(ak);
      },
      uUGOa: function (aj, ak) {
        return aj !== ak;
      },
      ZJbGG: "XAjGY",
      gpGrS: "OCasQ",
      JElXz: function (aj, ak) {
        return aj + ak;
      },
      swkYa: function (aj, ak) {
        return aj == ak;
      },
      stXLz: function (aj, ak) {
        return aj == ak;
      },
      OKvfm: "/eplugin",
      oOWjf: function (aj, ak) {
        return aj(ak);
      },
      IOVUc: function (aj, ak) {
        return aj === ak;
      },
      idfPW: "YkXzq",
      OgGHD: "eAYvy",
      BwYnp: function (aj, ak) {
        return aj > ak;
      },
      Pheng: function (aj, ak) {
        return aj - ak;
      },
      igGvs: function (aj, ak) {
        return aj * ak;
      },
      JpJVc: function (aj, ak) {
        return aj == ak;
      },
      FQSPh: function (aj, ak) {
        return aj == ak;
      },
      oNFOy: function (aj, ak) {
        return aj(ak);
      },
      vnCoC: "black",
      LKDfq: "green",
      nErQl: "red",
      jPuoQ: "VnIfw",
      QAKTz: "bJMzl",
      rUBCn: function (aj, ak) {
        return aj < ak;
      },
      KFtcb: function (aj, ak) {
        return aj * ak;
      },
      uMlAs: "Helvetica",
      oZjQT: function (aj, ak) {
        return aj + ak;
      },
      CaOLn: function (aj, ak) {
        return aj - ak;
      },
      VZOeO: function (aj, ak) {
        return aj - ak;
      },
      LtMqM: function (aj, ak) {
        return aj / ak;
      },
      inBUy: function (aj, ak) {
        return aj - ak;
      },
      qJwFu: "pageAdded",
      EsAbZ: "Helvetica-Bold",
      ETrbl: function (aj, ak) {
        return aj * ak;
      },
      GRkpg: function (aj, ak) {
        return aj + ak;
      },
      PlcdG: function (aj, ak) {
        return aj(ak);
      },
      DoLfQ: function (aj, ak) {
        return aj + ak;
      },
      zHoQK: function (aj, ak) {
        return aj - ak;
      }
    };
    let a9 = this.page.margins.left;
    let aa = this.y;
    const ab = a7.headers.length;
    const ac = a8.Pheng(a8.VZOeO(this.page.width, this.page.margins.left), this.page.margins.right);
    const ad = aj => {
      const ak = {
        grwZY: a8.KABCd,
        vVqBG: function (al, am, an) {
          return a8.Tlsjz(al, am, an);
        },
        RWgCJ: function (al, am) {
          return a8.KRrEu(al, am);
        }
      };
      if (a8.uUGOa(a8.ZJbGG, a8.gpGrS)) {
        let al = 0;
        aj.forEach(am => {
          const an = {
            width: af,
            align: ak.grwZY
          };
          const ap = this.heightOfString(am, an);
          al = Math.max(al, ap);
        });
        return a8.JElXz(al, 5);
      } else {
        if (!af) {
          throw new ag(ah.lang.extra.id_missing);
        }
        return ak.vVqBG(ai, ak.RWgCJ(aj, ak), al);
      }
    };
    let af = a8.Pheng(a8.LtMqM(ac, ab), 15);
    const ag = a8.inBUy(this.page.height, this.page.margins.bottom);
    let ah = 0;
    this.on(a8.qJwFu, () => {
      aa = this.page.margins.top;
      ah = 0;
    });
    this.font(a8.EsAbZ);
    if (a8.BwYnp(a8.oZjQT(aa, a8.ETrbl(3, a8.oOWjf(ad, a7.headers))), ag)) {
      this.addPage();
    }
    aa = Math.max(aa, 100);
    const ai = 80;
    a7.headers.forEach((aj, ak) => {
      const al = a8.swkYa(0, ak) ? ai : a8.stXLz(1, ak) ? 135 : a8.swkYa(2, ak) ? 280 : 450;
      const am = {
        width: af,
        align: a8.KABCd
      };
      this.text(aj, al, aa, am);
    });
    ah = Math.max(a8.GRkpg(aa, a8.PlcdG(ad, a7.headers)), ah);
    this.moveTo(a9, a8.inBUy(ah, 2.5)).lineTo(a8.DoLfQ(a9, ac), a8.zHoQK(ah, 2.5)).lineWidth(1.5).stroke();
    a7.rows.forEach((aj, ak) => {
      if (a8.IOVUc(a8.jPuoQ, a8.QAKTz)) {
        aa.logger.error(ab);
        throw ac;
      } else {
        let am = a8.oNFOy(ad, aj);
        if (a8.rUBCn(a8.JElXz(aa, a8.KFtcb(3, am)), ag)) {
          aa = a8.JElXz(ah, 5);
        } else {
          this.addPage();
        }
        this.font(a8.uMlAs).fontSize(11);
        aj.forEach((ap, aq) => {
          const au = {
            YiYOn: a8.OKvfm,
            wczQd: function (av, aw) {
              return a8.oOWjf(av, aw);
            }
          };
          if (a8.IOVUc(a8.idfPW, a8.OgGHD)) {
            ad.plc = af;
            ag.pt = ah.includes(au.YiYOn);
            au.wczQd(ai, aj);
          } else {
            const aw = a8.BwYnp(ap.length, 20) ? 20 : a8.Pheng(25, a8.igGvs(3, ap.length));
            const ax = a8.JpJVc(0, aq) ? ai : a8.FQSPh(1, aq) ? 120 : a8.swkYa(2, aq) ? 210 : a8.JElXz(450, aw);
            af = a8.stXLz(2, aq) ? 220 : af;
            am = a8.oNFOy(ad, aj);
            let ay = a8.vnCoC;
            if (a8.FQSPh(3, aq) && ap.startsWith("+")) {
              ay = a8.LKDfq;
              ap = ap.replace("+", "");
            } else if (a8.JpJVc(3, aq) && ap.startsWith("-")) {
              ay = a8.nErQl;
              ap = ap.replace("-", "");
            }
            this.fillColor(ay);
            this.text(ap, ax, aa, {
              width: af,
              align: a8.KABCd
            });
          }
        });
        ah = Math.max(a8.JElXz(aa, am), ah);
        this.moveTo(a9, a8.Pheng(ah, 2.5)).lineTo(a8.oZjQT(a9, ac), a8.CaOLn(ah, 2.5)).lineWidth(1).dash(1, {
          space: 0.5
        }).opacity(0.1).stroke().opacity(1);
      }
    });
    this.x = a9;
    this.moveDown();
    return this;
  }
}
const fy = fv == fu;
const fz = (a7 = "") => a7.replace(/@s\.whatsapp\.net|@lid/g, "").replace(/[()\@\+\-\.a-zA-Z ]/g, "");
exports.isAdmin = async (a7, a8) => {
  const a9 = {
    iQlbX: "x-sydney-encryptedconversationsignature",
    ctpZM: function (ab, ac) {
      return ab !== ac;
    },
    asUTT: "psxoZ",
    UIrOh: "iZtwv",
    waKey: function (ab, ac) {
      return ab(ac);
    },
    ZtKUI: function (ab, ac) {
      return ab === ac;
    },
    QDsRV: "admin",
    cqwiK: function (ab, ac) {
      return ab === ac;
    },
    WYjtp: "superadmin"
  };
  let aa = a7.find(ab => ab.phoneNumber === a8 || ab.id === a8);
  if (!aa) {
    const ab = await bS.getLid(a8);
    if (ab) {
      aa = a7.find(ac => ac.id === ab);
    }
    if (!aa) {
      if (a9.ctpZM(a9.asUTT, a9.UIrOh)) {
        const ac = JSON.stringify(a7.slice(0, 3));
        throw new Error(exports.lang.plugins.common.group_not_found.format(a9.waKey(fz, a8), ac));
      } else {
        const af = aa.parse(ab);
        af.encryptedConversationSignature = ac.headers.get(a9.iQlbX) ?? null;
        return af;
      }
    }
  }
  return a9.ZtKUI(a9.QDsRV, aa.admin) || a9.cqwiK(a9.WYjtp, aa.admin);
};
exports.getImgUrl = eJ;
exports.buttonMessage = eK;
exports.PDF = eL;
exports.getCommon = eM;
exports.textMaker = f4;
exports.genGreetings = eG;
exports.enableGreetings = eH;
exports.greetingsPreview = eF;
exports.clearGreetings = eI;
exports.setData = eW;
exports.getData = eX;
exports.delData = eY;
exports.setVar = eR;
exports.getVars = eS;
exports.delVar = eT;
const fA = a8 => {
  const a9 = {
    ZILvH: function (ab, ac) {
      return ab != ac;
    },
    vQvxu: "string"
  };
  const aa = a9;
  if (aa.ZILvH(aa.vQvxu, typeof a8)) {
    return null;
  }
  return a8.replace(/[\+\s\-\(\)]/g, "") + "@s.whatsapp.net";
};
exports.numToJid = fA;
exports.getJid = async (a7, a8) => a7 && a8 && a7.endsWith("@lid") && (await bS[a8]?.findJid?.(a7)) || a7;
const fB = a7 => {
  const a8 = {
    HjIno: function (ab, ac) {
      return ab > ac;
    },
    lMEru: function (ab, ac) {
      return ab + ac;
    },
    XoKZz: "&id",
    NrrMA: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    bPJvx: "text",
    omjWm: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    ineLz: "TEL",
    mhcmp: function (ab, ac) {
      return ab === ac;
    },
    CqJak: "iYcnr",
    xibYN: "SSHZG",
    TEdDH: "hyVCH",
    GNPZr: function (ab, ac) {
      return ab(ac);
    },
    IUmyA: "END:VCARD"
  };
  const a9 = a7.toString();
  const aa = [];
  a9.split(a8.IUmyA).forEach(ab => {
    const ac = {
      VvUkt: function (ad, af) {
        return a8.HjIno(ad, af);
      },
      fZnqQ: function (ad, af) {
        return a8.lMEru(ad, af);
      },
      owaFF: a8.XoKZz,
      ACIPx: function (ad, af, ag) {
        return a8.NrrMA(ad, af, ag);
      },
      eiAFT: a8.bPJvx,
      VgIHa: function (ad, af) {
        return a8.lMEru(ad, af);
      },
      fnEPo: function (ad, af, ag) {
        return a8.omjWm(ad, af, ag);
      },
      RnRGH: a8.ineLz,
      FbGdf: function (ad, af) {
        return a8.mhcmp(ad, af);
      },
      yjrvC: a8.CqJak
    };
    if (a8.mhcmp(a8.xibYN, a8.TEdDH)) {
      if (ac.VvUkt(ap, 300)) {
        aq = 100;
      }
      let af = au + "\n";
      for (let ag of aI) {
        af += ag._id ? ac.fZnqQ(ag._id.replace(ac.owaFF, aV), ag.text) : aW + " - " + ag.text + "\n";
        const ah = ac.ACIPx(aX, aY, aZ);
        const ai = {
          id: b1,
          text: ag.id,
          gid: b2,
          uid: b3
        };
        b0.cached[ah] = ai;
        ac.ACIPx(b4, () => delete af.cached[ah], 660000);
        b6++;
      }
      return {
        message: af.trimEnd(),
        type: ac.eiAFT
      };
    } else {
      if (!ab.trim()) {
        return;
      }
      const af = {};
      ab.split(/\r?\n/).forEach(ag => {
        if (ag.startsWith("FN")) {
          af.name = ag.substring(3);
        } else if (ag.startsWith(ac.RnRGH)) {
          if (ac.FbGdf(ac.yjrvC, ac.yjrvC)) {
            const ah = ag.replace(/\D/g, "");
            if (/^\d+$/.test(ah)) {
              af.phone = ah;
            }
          } else {
            au += av._id ? ac.VgIHa(aw._id.replace(ac.owaFF, ax), ay.text) : az + " - " + aA.text + "\n";
            const aj = ac.fnEPo(aB, aC, aD);
            const ak = {
              id: aF,
              text: aG.id,
              gid: aH,
              uid: aI
            };
            aE.cached[aj] = ak;
            ac.ACIPx(aJ, () => delete aj.cached[aj], 660000);
            aL++;
          }
        }
      });
      if (af.name && af.phone) {
        af.jid = a8.GNPZr(fA, af.phone);
        aa.push(af);
      }
    }
  });
  return aa;
};
const fC = async (a7, a8, a9, aa) => {
  const ab = {
    cLtEj: function (ag) {
      return ag();
    },
    uriZy: function (ag, ah) {
      return ag(ah);
    },
    dpcpV: "@s.whatsapp.net",
    rKtXc: "get",
    AXaQL: "usync",
    qeiUL: "query",
    HCqOx: "true",
    iuUjI: "interactive",
    WYjem: "list",
    minMZ: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    lbWfa: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    OYrBS: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    aFIRe: "user"
  };
  if (!bA) {
    const ag = await ab.cLtEj(bw);
    bA = ag.getBinaryNodeChild;
    bB = ag.getBinaryNodeChildren;
  }
  const ac = await ab.uriZy(a9, {
    tag: "iq",
    attrs: {
      to: ab.dpcpV,
      type: ab.rKtXc,
      xmlns: ab.AXaQL
    },
    content: [{
      tag: ab.AXaQL,
      attrs: {
        sid: aa,
        mode: ab.qeiUL,
        last: ab.HCqOx,
        index: "0",
        context: ab.iuUjI
      },
      content: [{
        tag: ab.qeiUL,
        attrs: {},
        content: [a8]
      }, {
        tag: ab.WYjem,
        attrs: {},
        content: a7
      }]
    }]
  });
  const ad = ab.minMZ(bA, ac, ab.AXaQL);
  const af = ab.lbWfa(bA, ad, ab.WYjem);
  return ab.OYrBS(bB, af, ab.aFIRe);
};
const fD = async (a7, a8) => {
  const a9 = {
    xrFlv: function (ab, ac) {
      return ab === ac;
    },
    ttOJz: "rLzrq",
    LfVuA: "zSKFy",
    rjrWw: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    Kuyyu: "contact",
    ktYNy: function (ab, ac) {
      return ab === ac;
    },
    FcwwH: function (ab) {
      return ab();
    },
    JmnVs: function (ab, ac, ad, af, ag) {
      return ab(ac, ad, af, ag);
    }
  };
  if (!bA) {
    const ab = await a9.FcwwH(bw);
    bA = ab.getBinaryNodeChild;
    bB = ab.getBinaryNodeChildren;
  }
  if (!Array.isArray(a7)) {
    a7 = [a7];
  }
  const aa = a7.map(ac => ({
    tag: "user",
    attrs: {},
    content: [{
      tag: "contact",
      attrs: {},
      content: "+" + ac.replace("+", "")
    }]
  }));
  return (await a9.JmnVs(fC, aa, {
    tag: a9.Kuyyu,
    attrs: {}
  }, bS[a8].sock.query, bS[a8].sock.generateMessageTag())).map(ac => {
    if (a9.xrFlv(a9.ttOJz, a9.LfVuA)) {
      a9 = this.page.margins.top;
      aa = 0;
    } else {
      const af = a9.rjrWw(bA, ac, a9.Kuyyu);
      if (af && a9.ktYNy("in", af.attrs.type)) {
        return ac.attrs.jid;
      } else {
        return null;
      }
    }
  }).filter(ac => ac !== null);
};
exports.importContacts = async (a7, a8) => {
  const a9 = {
    blRYF: function (af, ag) {
      return af(ag);
    },
    CILHi: function (af, ag) {
      return af > ag;
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const aa = a9.blRYF(fB, a7);
  const ab = (await a8.onWhatsapp(aa.map(af => af.phone))).filter(af => af.exists).map(af => af.jid);
  const ac = new Set(ab);
  const ad = aa.filter(af => ac.has(af.jid));
  if (a9.CILHi(ad.length, 0)) {
    bS[a8.id].contacts = ad;
  }
  return ad;
};
exports.flushContacts = async a7 => {
  const a8 = {
    LgWTi: function (a9, aa, ab) {
      return a9(aa, ab);
    },
    cEGok: "all"
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  bS[a7].contacts = [];
  return a8.LgWTi(d8, a8.cEGok, a7);
};
exports.addContacts = async (a8, a9, aa) => {
  const ab = {
    jPQbY: function (af, ag, ah) {
      return af(ag, ah);
    },
    dakVP: function (af, ag) {
      return af === ag;
    }
  };
  if (!aa) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const ac = await ab.jPQbY(fD, [a9], aa);
  if (ab.dakVP(0, ac.length)) {
    throw new Error(exports.lang.extra.not_on_whatsapp.format(a9));
  }
  const ad = {
    name: a8,
    jid: ac[0].jid
  };
  return ab.jPQbY(d7, [ad], aa);
};
exports.removeContacts = async (a7, a8) => {
  const a9 = {
    onBwz: function (aa, ab, ac) {
      return aa(ab, ac);
    },
    AlDZR: function (aa, ab) {
      return aa === ab;
    },
    YtbEp: "all",
    Altmc: function (aa, ab) {
      return aa(ab);
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a9.onBwz(d8, a9.AlDZR(a9.YtbEp, a7) ? a7 : a9.Altmc(fA, a7), a8);
};
exports.saveContacts = async a7 => {
  const a8 = {
    fDkQs: function (a9, aa) {
      return a9 === aa;
    },
    suJDL: function (a9, aa, ab) {
      return a9(aa, ab);
    }
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  if (a8.fDkQs(0, bS[a7].contacts.length)) {
    throw new Error(exports.lang.plugins.common.import_contacts_first);
  }
  return a8.suJDL(d7, bS[a7].contacts, a7);
};
exports.listContacts = async a7 => {
  const a8 = {
    sTnoW: function (a9, aa, ab) {
      return a9(aa, ab);
    },
    XIUcM: "all"
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a8.sTnoW(d6, a8.XIUcM, a7);
};
exports.existContacts = async (a7, a8) => {
  const a9 = {
    hOQmK: function (aa, ab, ac) {
      return aa(ab, ac);
    },
    rNUiH: function (aa, ab) {
      return aa(ab);
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a9.hOQmK(d6, a9.rNUiH(fA, a7), a8);
};
exports.jidToNum = fz;
exports.genThumbnail = f5;
exports.extractVideoThumb = f6;
exports.photoEditor = f8;
exports.parseNum = (a7 = "") => {
  if (!a7) {
    return [];
  }
  const a8 = (a7 = a7.replace(/[+\s]+/g, "")).match(/\d+/g);
  return a8 || [];
};
exports.lydia = fp;
exports.chatBot = fq;
exports.TogCmd = async function (a7, a8, a9) {
  const aa = {
    UNldA: function (ab, ac) {
      return ab in ac;
    },
    JVEMf: function (ab, ac) {
      return ab == ac;
    },
    eauoJ: function (ab, ac, ad, af) {
      return ab(ac, ad, af);
    }
  };
  if (aa.UNldA(a7, bS[a9].cammands)) {
    bS[a9].cammands[a7].active = aa.JVEMf("on", a8);
  }
  await aa.eauoJ(f3, a7, a8, a9);
};
exports.setAfk = (a8, a9, aa, ab, ac) => {
  const ad = {
    isAfk: a8,
    reason: a9,
    lastseen: aa,
    p: ab
  };
  bS[ac].AFK = ad;
};
exports.cached = {};
let fE = 100;
exports.getFake = cu;
exports.addCode = cX;
exports.removeCode = cY;
exports.setFake = cv;
exports.getGids = cq;
exports.setWord = cl;
exports.getWord = cm;
exports.addWord = cn;
exports.removeWord = cp;
exports.setSpam = ci;
exports.getSpam = ch;
exports.setAntiSpamLevel = cj;
exports.setAntiSpamAction = ck;
exports.getMsg = d5;
exports.getName = d3;
exports.setAntiLink = cf;
exports.getAntiLink = cd;
exports.setAllowedUrl = cW;
exports.normalizeUrl = require("./antilink").normalizeUrl;
exports.setLydia = cc;
exports.getFilter = c9;
exports.deleteFilter = cb;
exports.setFilter = ca;
exports.deleteWarn = c8;
exports.getMute = c7;
exports.setMute = c6;
exports.delMute = require("./db/").delMute;
exports.setWarn = c5;
exports.setPdm = c4;
exports.getMention = bT;
exports.enableMention = bU;
exports.setMessage = bW;
exports.deleteMessage = bX;
exports.mentionMessage = bY;
exports.getMessage = bV;
exports.deleteCreds = bZ;
exports.deleteKeys = c0;
exports.setPlugin = c1;
exports.getPlugin = c2;
exports.delPlugin = c3;
exports.resetMsgs = d4;
exports.getStoredMessage = cw;
exports.recordEdit = cx;
exports.markDeleted = cy;
exports.filteredArray = (a7, a8 = ",") => {
  if (!Array.isArray(a7)) {
    a7 = a7.split(a8);
  }
  return Array.from(new Set(a7));
};
const fF = (a7, a8, a9) => {
  const aa = {
    eyMdG: function (af, ag) {
      return af > ag;
    },
    VpCcy: function (af, ag) {
      return af || ag;
    },
    HzvVJ: function (af, ag) {
      return af < ag;
    },
    LrqVt: function (af, ag) {
      return af === ag;
    },
    auXJP: "EbXza",
    qWZcB: function (af, ag, ah) {
      return af(ag, ah);
    },
    UpdYk: function (af, ag, ah, ai) {
      return af(ag, ah, ai);
    }
  };
  const ab = aa.VpCcy(a9, "x");
  const ac = a7.includes(ab) ? 10 : 1;
  const ad = new RegExp(ab);
  for (let af = 0; aa.HzvVJ(af, ac); af++) {
    if (aa.LrqVt(aa.auXJP, aa.auXJP)) {
      const ag = a7.replace(ab, af);
      if (!ad.test(ag)) {
        aa.qWZcB(a8, ag, af);
      }
      if (ad.test(ag)) {
        aa.UpdYk(fF, ag, a8, a9);
      }
    } else {
      const ai = [...a8.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
      if (aa.eyMdG(ai.length, 0)) {
        return ai.map((aj, ak) => ({
          on: aj[1],
          type: aj[2]
        }));
      } else {
        return [];
      }
    }
  }
};
exports.getFloor = dC;
exports.trt = dB;
exports.genListMessage = dA;
exports.rmComma = dp;
exports.parsedJid = da;
exports.getUrl = db;
exports.genButtonMessage = dd;
exports.yts = df;
exports.video = async (a7, a8, a9 = {}) => await dH(a7, a8, a9);
exports.forwardOrBroadCast = dg;
exports.ctt = dh;
exports.addSpace = di;
exports.textToStylist = dj;
exports.stylishTextGen = dk;
exports.formatTime = dl;
exports.clearFiles = dm;
exports.enableAntiFake = dq;
exports.antiList = du;
exports.waWebVersion = dc;
exports.parseGistUrls = dv;
exports.pluginsList = dw;
exports.genHydratedButtons = dz;
exports.setGroupMention = cO;
exports.getGroupMention = cP;
exports.setAntiGstatus = cQ;
exports.getAntiGstatus = cR;
exports.addAntiGstatusFilter = cS;
exports.removeAntiGstatusFilter = cT;
exports.getAntiVv = cU;
exports.setAntiVv = cV;
const fG = async (a7, a8) => {
  const a9 = {
    VDnSc: function (ab, ac) {
      return ab(ac);
    },
    rJlZn: function (ab, ac) {
      return ab < ac;
    },
    HUznM: "statusa"
  };
  const aa = 60000;
  if (!a8 || !!a9.VDnSc(isNaN, a8)) {
    a8 = aa;
  }
  if (a9.rJlZn(a8, aa)) {
    a8 = aa;
  }
  dD.emit(a9.HUznM, {
    f: a7,
    t: a8
  });
};
const fH = 4599;
function fI(a8) {
  const a9 = {
    orRFo: function (ac, ad) {
      return ac < ad;
    },
    fLoKT: function (ac, ad) {
      return ac + ad;
    }
  };
  const aa = a9;
  let ab = "";
  for (let ac = 0; aa.orRFo(ac, a8.length); ac++) {
    ab += String.fromCharCode(aa.fLoKT(a8.charCodeAt(ac), fH));
  }
  return ab;
}
function fJ(a8) {
  const a9 = {
    bEWdN: function (ac, ad) {
      return ac < ad;
    },
    YNAdK: function (ac, ad) {
      return ac - ad;
    }
  };
  const aa = a9;
  let ab = "";
  for (let ac = 0; aa.bEWdN(ac, a8.length); ac++) {
    ab += String.fromCharCode(aa.YNAdK(a8.charCodeAt(ac), fH));
  }
  return ab;
}
const fK = a8 => {
  const a9 = {
    AlYGg: function (ac, ad) {
      return ac === ad;
    },
    WidoO: "ECONNABORTED",
    tNMAk: function (ac, ad) {
      return ac >= ad;
    }
  };
  const aa = a9;
  if (!a8) {
    return !1;
  }
  if (aa.AlYGg(aa.WidoO, a8.code)) {
    return !0;
  }
  if (!a8.response) {
    return !0;
  }
  const ab = a8.response.status;
  return aa.AlYGg(429, ab) || aa.tNMAk(ab, 500);
};
const fL = a7 => new Promise(a8 => setTimeout(a8, a7));
const fM = a7 => {
  const a8 = {
    WDovk: "unknown",
    fGJSi: "utf8",
    Vezik: function (a9, aa) {
      return a9 == aa;
    },
    Dwtgg: "object",
    NGBoS: function (a9, aa) {
      return a9 == aa;
    },
    cLtXx: function (a9, aa) {
      return a9(aa);
    },
    pwKxf: function (a9, aa) {
      return a9 + aa;
    },
    jcCIT: function (a9, aa) {
      return a9 === aa;
    },
    fKBJG: "ECONNABORTED",
    iyJhG: "timeout"
  };
  if (!a7) {
    return a8.WDovk;
  }
  if (a7.response) {
    let a9 = a7.response.data;
    a9 = Buffer.isBuffer(a9) ? a9.toString(a8.fGJSi) : a9 && a8.Vezik(a8.Dwtgg, typeof a9) ? a9.error?.message || JSON.stringify(a9) : a8.NGBoS(null, a9) ? "" : a8.cLtXx(String, a9);
    return ("" + a7.response.status + (a9 ? a8.pwKxf(" ", a9) : "")).slice(0, 240);
  }
  if (a8.jcCIT(a8.fKBJG, a7.code)) {
    return a8.iyJhG;
  } else {
    return a8.pwKxf(a7.code ? a7.code + ": " : "", a7.message || a8.cLtXx(String, a7));
  }
};
const fN = new Map();
const fO = 1800000;
const fP = (a7, a8) => {
  const a9 = {
    gIfJX: function (aa, ab) {
      return aa(ab);
    },
    pgfKY: function (aa, ab, ac) {
      return aa(ab, ac);
    }
  };
  if (a8.timeoutId) {
    a9.gIfJX(clearTimeout, a8.timeoutId);
  }
  a8.timeoutId = a9.pgfKY(setTimeout, () => fN.delete(a7), fO);
  a8.timeoutId.unref?.();
  fN.set(a7, a8);
};
const fQ = a7 => {
  const a8 = {
    CJTWD: function (aa, ab) {
      return aa(ab);
    }
  };
  const a9 = fN.get(a7);
  if (a9) {
    if (a9.timeoutId) {
      a8.CJTWD(clearTimeout, a9.timeoutId);
    }
    fN.delete(a7);
  }
};
let fS = {
  model: null,
  expires: 0
};
const fT = a8 => {
  const a9 = {
    GUAKX: function (ad, af) {
      return ad === af;
    },
    SQgQA: "not available",
    ONpKs: "not found",
    tNanw: "no longer available",
    GUpBn: "is not supported"
  };
  const aa = a9;
  const ab = a8 && a8.response && a8.response.status;
  const ac = (a8 && a8.response && a8.response.data && a8.response.data.error && a8.response.data.error.message || "").toLowerCase();
  return aa.GUAKX(404, ab) || ac.includes(aa.SQgQA) || ac.includes(aa.ONpKs) || ac.includes(aa.tNanw) || ac.includes(aa.GUpBn);
};
const fU = async aa => {
  const ab = {
    epmXR: function (ai, aj) {
      return ai === aj;
    },
    Vmopn: "not available",
    kjBpv: "not found",
    fEgVy: "no longer available",
    iTutY: "is not supported",
    eBqbj: function (ai, aj) {
      return ai !== aj;
    },
    NDjaI: "MQuFl",
    sJJYS: "IkEdP",
    oUgRe: function (ai, aj) {
      return ai < aj;
    },
    kPVtY: "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",
    GxRFX: "gemini-flash-latest",
    WZXlC: function (ai, aj) {
      return ai + aj;
    }
  };
  const ac = ab;
  if (fS.model && ac.oUgRe(Date.now(), fS.expires)) {
    return fS.model;
  }
  const ad = {
    "x-goog-api-key": aa
  };
  const af = {
    timeout: 15000,
    headers: ad
  };
  const ag = ((await bC.get(ac.kPVtY, af)).data.models || []).filter(ai => (ai.supportedGenerationMethods || []).includes("generateContent")).map(ai => ai.name.replace("models/", "")).map(ai => {
    const aj = {
      hxdHR: function (ak, al) {
        return ac.epmXR(ak, al);
      },
      txbha: ac.Vmopn,
      XYgLu: ac.kjBpv,
      KkHKp: ac.fEgVy,
      ACKiF: ac.iTutY
    };
    if (ac.eBqbj(ac.NDjaI, ac.sJJYS)) {
      const ak = ai.match(/^gemini-(\d+)(?:\.(\d+))?-flash$/);
      if (ak) {
        return {
          n: ai,
          major: +ak[1],
          minor: +(ak[2] || 0)
        };
      } else {
        return null;
      }
    } else {
      const am = ag && ah.response && ai.response.status;
      const an = (aj && ak.response && al.response.data && am.response.data.error && an.response.data.error.message || "").toLowerCase();
      return aj.hxdHR(404, am) || an.includes(aj.txbha) || an.includes(aj.XYgLu) || an.includes(aj.KkHKp) || an.includes(aj.ACKiF);
    }
  }).filter(Boolean).sort((ai, aj) => aj.major - ai.major || aj.minor - ai.minor);
  const ah = ag[0] && ag[0].n || ac.GxRFX;
  fS = {
    model: ah,
    expires: ac.WZXlC(Date.now(), 21600000)
  };
  exports.logger.info("gemini: auto-discovered model " + ah);
  return ah;
};
exports.gemini = async function (ad, af, ag, ah) {
  const ai = {
    xSbHZ: function (aw, ax) {
      return aw(ax);
    },
    KlhFL: "/eplugin",
    WEltT: function (aw, ax) {
      return aw === ax;
    },
    uSmKo: "SCjai",
    KlaWr: function (aw, ax) {
      return aw >= ax;
    },
    ynHZt: function (aw, ax, ay) {
      return aw(ax, ay);
    },
    KjdPa: "wEqcq",
    QTley: function (aw, ax) {
      return aw || ax;
    },
    izpNn: "low",
    eShBg: function (aw, ax) {
      return aw !== ax;
    },
    KzJsa: function (aw, ax) {
      return aw === ax;
    },
    jtWWs: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?",
    yiBxz: "IAVAA",
    kdAAz: "insvZ",
    OYycA: "application/json",
    msrcj: function (aw, ax) {
      return aw(ax);
    },
    XPcGG: function (aw, ax) {
      return aw === ax;
    },
    EEeic: "gemini-3.6-flash",
    yBxrO: function (aw, ax) {
      return aw + ax;
    },
    fXnDF: "base64",
    JGVtR: "user",
    KTznH: function (aw, ax) {
      return aw(ax);
    },
    MxLDx: function (aw, ax) {
      return aw(ax);
    },
    zgCyb: function (aw, ax) {
      return aw === ax;
    },
    pwufr: function (aw, ax) {
      return aw(ax);
    },
    jYGpY: "empty",
    NHvOT: "model",
    AoIdY: "rspjY",
    ewIpl: "dWyTU"
  };
  const aj = bS[af] && bS[af].env || {};
  const ak = aj.GEMINI_API_KEY;
  if (!ak) {
    throw new Error(exports.lang.plugins.common.gemini_missing_api_key);
  }
  let al = aj.GEMINI_MODEL || fS.model || ai.EEeic;
  const am = {
    text: ad
  };
  const an = ag && Buffer.isBuffer(ag.image);
  const ap = an ? 90000 : 50000;
  const aq = ai.yBxrO(ai.yBxrO(ak, af), ah ? Date.now() : "");
  const au = [am];
  let av;
  if (an) {
    au.push({
      inline_data: {
        mime_type: ag.mimetype,
        data: Buffer.from(ag.image).toString(ai.fXnDF)
      }
    });
  }
  try {
    const aw = {
      role: ai.JGVtR,
      parts: au
    };
    const ax = fN.get(aq);
    const ay = [...(ax ? ax.history : []), aw];
    const az = async aJ => {
      const aK = {
        COQlp: ai.jtWWs
      };
      const aL = aK;
      const aM = {
        contents: ay
      };
      const aN = aM;
      const aO = (aP => {
        const aQ = {
          XCUTl: function (aR, aS) {
            return ai.xSbHZ(aR, aS);
          },
          CzQUU: ai.KlhFL,
          tTQRr: function (aR, aS) {
            return ai.xSbHZ(aR, aS);
          }
        };
        if (ai.WEltT(ai.uSmKo, ai.uSmKo)) {
          if (ai.KlaWr(ai.ynHZt(parseInt, (aP.match(/gemini-(\d+)/) || [])[1], 10) || 3, 3)) {
            if (ai.WEltT(ai.KjdPa, ai.KjdPa)) {
              let aT;
              if (aj.GEMINI_THINKING_LEVEL) {
                aT = ai.xSbHZ(String, aj.GEMINI_THINKING_LEVEL).trim();
              } else if (ai.QTley(ah, an)) {
                aT = ai.izpNn;
              }
              if (aT) {
                return {
                  thinkingLevel: aT
                };
              } else {
                return undefined;
              }
            } else {
              const aV = ai.get(aj);
              if (aV?.timeoutId) {
                aQ.XCUTl(ak, aV.timeoutId);
              }
              al.delete(am);
              throw new an(ap.response && aq.response.data && au.response.data.error.message || av.message);
            }
          }
          let aR;
          if (ah) {
            aR = 0;
          } else if (ai.eShBg(undefined, aj.GEMINI_THINKING_BUDGET) && ai.eShBg("", aj.GEMINI_THINKING_BUDGET)) {
            aR = aj.GEMINI_THINKING_BUDGET;
          } else if (an) {
            aR = 2048;
          }
          if (ai.KzJsa(undefined, aR)) {
            return;
          }
          const aS = ai.ynHZt(parseInt, aR, 10);
          if (Number.isNaN(aS)) {
            return undefined;
          } else {
            return {
              thinkingBudget: aS
            };
          }
        } else {
          try {
            ap.plc = aq;
            au.pt = av.includes(aQ.CzQUU);
            aQ.tTQRr(aw, ax);
          } finally {
            ay.plc = null;
            az.pt = null;
          }
        }
      })(aJ);
      if (aO) {
        aN.generationConfig = {
          thinkingConfig: aO
        };
      }
      for (let aP = 0;; aP++) {
        try {
          if (ai.eShBg(ai.yiBxz, ai.kdAAz)) {
            const aQ = {
              "Content-Type": ai.OYycA,
              "x-goog-api-key": ak
            };
            const aR = {
              timeout: ap,
              headers: aQ
            };
            return await bC.post("https://generativelanguage.googleapis.com/v1beta/models/" + aJ + ":generateContent", aN, aR);
          } else {
            const aT = new aK(aL.COQlp);
            const aU = aM.match(aT);
            return !!aU && !!aU[2] && aU[1];
          }
        } catch (aT) {
          if (ai.KlaWr(aP, 2) || !ai.xSbHZ(fK, aT)) {
            throw aT;
          }
          await ai.msrcj(fL, ai.XPcGG(0, aP) ? 1000 : 2500);
        }
      }
    };
    let aA;
    try {
      aA = await ai.xSbHZ(az, al);
    } catch (aJ) {
      if (!ai.KTznH(fT, aJ)) {
        throw aJ;
      }
      const aK = await ai.MxLDx(fU, ak).catch(() => null);
      if (!aK || ai.zgCyb(aK, al)) {
        throw aJ;
      }
      al = aK;
      aA = await ai.pwufr(az, al);
    }
    const aB = aA.data?.promptFeedback?.blockReason;
    if (aB) {
      throw new Error("blocked:" + aB);
    }
    const aC = aA.data?.candidates?.[0];
    const aD = (aC?.content?.parts || []).map(aL => aL.text).filter(Boolean).join("");
    if (!aD) {
      throw new Error(ai.yBxrO(ai.jYGpY, aC?.finishReason ? ":" + aC.finishReason : ""));
    }
    const aF = ai.QTley(ax, {
      history: []
    });
    const aG = {
      role: ai.JGVtR,
      parts: au
    };
    const aH = {
      role: ai.NHvOT,
      parts: aC.content.parts
    };
    const aI = {
      data: aD
    };
    aF.history.push(aG, aH);
    ai.ynHZt(fP, aq, aF);
    return aI;
  } catch (aL) {
    if (ai.eShBg(ai.AoIdY, ai.ewIpl)) {
      av = ai.MxLDx(fM, aL);
      ai.KTznH(fQ, aq);
      throw new Error(exports.lang.plugins.common.gemini_error + ": " + av);
    } else {
      throw new a9(aa.lang.plugins.common.spotify_download_failed);
    }
  }
};
exports.upscale = async function (a9) {
  const aa = {
    Msejd: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    IgyEf: "arraybuffer"
  };
  try {
    const ab = await aa.Msejd(db, a9, !0);
    if (!ab) {
      throw new Error(exports.lang.plugins.common.upscale_upload_failed);
    }
    const ac = {
      imageUrl: ab
    };
    const ad = "https://api.nekolabs.web.id/tools/pxpic/upscale?" + new URLSearchParams(ac).toString();
    const af = await bC.get(ad);
    if (!af.data || !af.data.result) {
      throw new Error(exports.lang.plugins.common.upscale_invalid_response);
    }
    const ag = {
      responseType: aa.IgyEf
    };
    const ah = await bC.get(af.data.result, ag);
    return Buffer.from(ah.data);
  } catch (ai) {
    throw new Error(exports.lang.plugins.common.upscale_failed);
  }
};
const fV = (a7, a8) => "" + a7 + a8;
async function fW(a7, a8, a9) {
  const aa = {
    rBoHn: function (ac, ad) {
      return ac === ad;
    },
    bjqzl: "ECONNABORTED",
    NlnEw: function (ac, ad) {
      return ac >= ad;
    },
    PesJq: function (ac, ad) {
      return ac(ad);
    },
    HNFGE: function (ac, ad) {
      return ac < ad;
    },
    KyJGc: "statusa",
    kPBpe: "POST",
    TvyzH: "application/json; charset=UTF-8",
    ECVkC: "gzip",
    qYgyw: "Truecaller/11.75.5 (Android;10)",
    VZykE: process.env.TRUECALLER_CLIENT_SECRET || "", // CLEAN-P2: env-only (was hardcoded).
    NMLIm: "https://account-asia-south1.truecaller.com/v1/verifyOnboardingOtp",
    bpzqp: function (ac, ad) {
      return ac !== ad;
    },
    dnVzE: "BmFGY",
    Cuupc: "nxvVd",
    Jrhww: function (ac, ad) {
      return ac !== ad;
    },
    XktIR: "WoEjY",
    oRNKC: "GzGIZ"
  };
  const ab = {
    method: aa.kPBpe,
    headers: {
      "content-type": aa.TvyzH,
      "accept-encoding": aa.ECVkC,
      "user-agent": aa.qYgyw,
      clientsecret: aa.VZykE
    },
    url: aa.NMLIm,
    data: {
      countryCode: a7.country,
      dialingCode: aa.PesJq(Number, a7.countryCallingCode),
      phoneNumber: a7.nationalNumber,
      requestId: a8,
      token: a9
    }
  };
  try {
    if (aa.bpzqp(aa.dnVzE, aa.Cuupc)) {
      return (await aa.PesJq(bC, ab)).data;
    } else {
      if (!ab) {
        return !1;
      }
      if (aa.rBoHn(aa.bjqzl, ac.code)) {
        return !0;
      }
      if (!ad.response) {
        return !0;
      }
      const ad = af.response.status;
      return aa.rBoHn(429, ad) || aa.NlnEw(ad, 500);
    }
  } catch (ad) {
    if (aa.Jrhww(aa.XktIR, aa.oRNKC)) {
      throw new Error(ad.message);
    } else {
      const ag = 60000;
      const ah = {
        f: ap,
        t: aq
      };
      if (!ah || !!aa.PesJq(ai, aj)) {
        ak = ag;
      }
      if (aa.HNFGE(al, ag)) {
        am = ag;
      }
      an.emit(aa.KyJGc, ah);
    }
  }
}
exports.generateList = function (ab, ac, ad, af, ag, ah) {
  const ai = {
    fZInK: function (aj, ak) {
      return aj || ak;
    },
    hRnrj: function (aj, ak) {
      return aj(ak);
    },
    gzboO: "missing title",
    dWBZw: "TIT2",
    cmpwu: "TPE1",
    iGPgL: "APIC",
    YIqaq: "(((.+)+)+)+$",
    PMMFR: function (aj, ak) {
      return aj !== ak;
    },
    SvLWl: "poll",
    nGlmS: function (aj, ak) {
      return aj > ak;
    },
    LXmRU: function (aj, ak) {
      return aj + ak;
    },
    iYaNh: "&id",
    VJGzW: function (aj, ak, al) {
      return aj(ak, al);
    },
    OVlvl: "text",
    FnIzK: function (aj, ak) {
      return aj === ak;
    },
    AYmUr: "kpGzh",
    Tqdhe: "ecmnr"
  };
  if (Array.isArray(ab) && ac && ad && af) {
    if (ai.PMMFR(ai.SvLWl, bS[ag].env.LIST_TYPE) || ah) {
      if (ai.nGlmS(fE, 300)) {
        fE = 100;
      }
      let aj = ac + "\n";
      for (let ak of ab) {
        aj += ak._id ? ai.LXmRU(ak._id.replace(ai.iYaNh, fE), ak.text) : fE + " - " + ak.text + "\n";
        const al = ai.VJGzW(fV, fE, ag);
        const am = {
          id: fE,
          text: ak.id,
          gid: ad,
          uid: af
        };
        exports.cached[al] = am;
        ai.VJGzW(setTimeout, () => delete exports.cached[al], 660000);
        fE++;
      }
      return {
        message: aj.trimEnd(),
        type: ai.OVlvl
      };
    }
    {
      if (ai.FnIzK(ai.AYmUr, ai.AYmUr)) {
        ab = ab.slice(0, 12);
        let an = [];
        for (let au of ab) {
          if (ai.PMMFR(ai.Tqdhe, ai.Tqdhe)) {
            if (!ai.fZInK(av, aw)) {
              ai.hRnrj(ax, new ay(ai.gzboO));
            }
            const aw = new az(aA);
            if (aB) {
              aw.setFrame(ai.dWBZw, aC);
            }
            if (aD) {
              aw.setFrame(ai.cmpwu, [aE]);
            }
            if (aF) {
              aw.setFrame(ai.iGPgL, {
                type: 3,
                data: aG,
                description: ai.fZInK(aH, "")
              });
            }
            aw.addTag();
            const ax = aI + ".mp3";
            const ay = aJ.from(aw.arrayBuffer);
            aK.writeFileSync(ax, ay);
            ai.hRnrj(aL, aM.readFileSync(ax));
            aN.rmSync(ax);
          } else {
            const aw = au.text.trimEnd();
            const ax = {
              optionName: aw
            };
            an.push(ax);
            exports.cached[aw] = {
              id: aw,
              text: au.id,
              gid: ad,
              uid: af
            };
            ai.VJGzW(setTimeout, () => delete exports.cached[aw], 660000);
          }
        }
        const ap = {
          name: ac,
          options: an,
          selectableOptionsCount: 1
        };
        const aq = {
          message: ap,
          type: ai.SvLWl
        };
        return aq;
      } else {
        return a9.toString().search(ifkWrv.YIqaq).toString().constructor(aa).search(ifkWrv.YIqaq);
      }
    }
  }
};
exports.levanterTimeout = fG;
exports.googleImageSearch = f9;
exports.nameFromUrl = dP;
exports.getBuffer = dQ;
exports.getJson = dR;
exports.apkMirror = fm;
exports.instagram = fb;
exports.facebook = fc;
exports.story = fd;
exports.tiktok = ff;
exports.twitter = fg;
exports.y2mate = fh;
exports.pinterest = fi;
exports.pinterestSearch = fj;
exports.webpToMp4 = fk;
exports.mediafire = fl;
exports.reddit = fn;
exports.delTruecaller = async () => {
  const a7 = {
    ANKrW: function (a8) {
      return a8();
    }
  };
  e8.token = "";
  e8.number = "";
  e8.otp = "";
  e8.id = "";
  e8.login = !1;
  await a7.ANKrW(cN);
};
// CLEAN-P2: dall3 removed — it POSTed the operator's live BING_COOKIE to the
// developer's server. Re-implement it against Bing directly (or your own backend);
// the only in-repo call site (plugins/bing.js) is already commented out.
exports.dall3 = async function (a9, aa) {
  throw new Error("[CLEAN-P2] dall3 is disabled: it used to send your BING_COOKIE to the developer's server.");
};
exports.videoToGif = ep;
exports.circleSticker = eq;
exports.tts = en;
exports.sticker = ef;
exports.hasAudioStream = eu;
exports.addAudioToVideo = ev;
exports.addExif = eb;
exports.getFfmpegBuffer = ec;
exports.cropsticker = ed;
exports.cropVideo = em;
exports.getSongName = async (a7, a8) => {
  const a9 = {
    sHpGN: function (ab, ac) {
      return ab != ac;
    },
    MhDJq: "string",
    kjrIw: function (ab, ac, ad) {
      return ab(ac, ad);
    }
  };
  if (a9.sHpGN(a9.MhDJq, typeof a7)) {
    return a7;
  }
  const aa = a7.match(dN);
  if (aa) {
    return (await a9.kjrIw(dJ, aa[1], a8)).title;
  }
  return a7;
};
exports.song = async (a9, aa, ab = {}) => {
  const ac = {
    LEoej: function (aj, ak) {
      return aj == ak;
    },
    WZrzB: "string",
    nTTif: function (aj, ak) {
      return aj == ak;
    },
    rWypM: function (aj, ak) {
      return aj === ak;
    },
    xXSvs: "Invalid ID or URL provided.",
    vruRj: "QbaKv",
    wkRGu: function (aj, ak, al) {
      return aj(ak, al);
    },
    NIiQC: function (aj, ak, al, am) {
      return aj(ak, al, am);
    }
  };
  let ad;
  let af = {};
  const ag = ac.LEoej(ac.WZrzB, typeof a9) && a9.match(dN);
  const ah = ag ? ag[1] : ac.nTTif(ac.WZrzB, typeof a9) && ac.rWypM(11, a9.length) ? a9 : null;
  if (!ah) {
    throw new Error(ac.xXSvs);
  }
  {
    if (ac.rWypM(ac.vruRj, ac.vruRj)) {
      const aj = await ac.wkRGu(dJ, ah, aa);
      const ak = {
        title: aj.title,
        author: aj.author,
        thumbnail: aj.thumbnail
      };
      ad = await ac.NIiQC(dI, ah, aa, ab);
      af = ak;
    } else {
      const am = aa.apply(ab, arguments);
      ac = null;
      return am;
    }
  }
  const ai = {
    buffer: ad,
    ...af
  };
  return ai;
};
exports.audioCut = eg;
exports.avm = eh;
exports.videoHeightWidth = ei;
exports.videoTrim = ej;
exports.mergeVideo = ek;
exports.blackVideo = el;
exports.cropVideo = em;
exports.aliveMessage = ew;
exports.getUptime = ex;
exports.uptimeQuoteReplace = ey;
const fX = bH.simpleGit();
fX.log().then(a7 => {
  exports.formatter.n = a7.latest.author_name;
});
const fY = async () => {
  try {
    bJ.emptyDirSync(f7);
  } catch (a7) {
    exports.logger.error("Failed to clear temp directory: " + a7.message);
  }
};
exports.clearTempDir = fY;
setInterval(fY, 43200000);
exports.setCmd = ez;
exports.getCmd = eA;
exports.delCmd = eB;
exports.validateTime = dT.validateTime;
exports.participateInVote = eD;
exports.createSchedule = dT.createSchedule;
exports.createStatusSchedule = dT.createStatusSchedule;
exports.getScheduleStatus = d0;
exports.delScheduleStatus = d1;
exports.deleteScheduleTask = dT.deleteScheduleTask;
exports.deleteScheduleStatusTask = dT.deleteScheduleStatusTask;
exports.newVote = eE;
exports.delScheduleMessage = cC;
exports.getScheduleMessage = cD;
exports.getRam = () => Math.floor(bF.freemem() / 1048576) + "/" + Math.floor(bF.totalmem() / 1048576) + "MB";
const fZ = async () => {
  const a7 = {
    PEDno: function (a9, aa) {
      return a9(aa);
    },
    HDkwh: function (a9, aa) {
      return a9 + aa;
    },
    GmAuR: function (a9, aa) {
      return a9 + aa;
    },
    YwCmA: "return (function() ",
    GwVxa: "{}.constructor(\"return this\")( )",
    sVYse: "Unhandled Rejection",
    GnpaJ: function (a9, aa) {
      return a9 !== aa;
    },
    MiwBo: "tBQeu",
    capYB: function (a9, aa) {
      return a9 !== aa;
    },
    CeGTL: "levanter",
    maDKX: "master",
    NcgyF: "master..levanter/master",
    horId: "..origin/",
    TfXjV: function (a9, aa) {
      return a9 === aa;
    },
    mWoxA: "QkdqK",
    fMlCJ: function (a9) {
      return a9();
    }
  };
  let a8;
  try {
    if (a7.GnpaJ(a7.MiwBo, a7.MiwBo)) {
      a9 = wBgGNH.PEDno(aa, wBgGNH.HDkwh(wBgGNH.GmAuR(wBgGNH.YwCmA, wBgGNH.GwVxa), ");"))();
    } else {
      if (process.env.HEROKU_TEST) {
        const aa = (await fX.getRemotes(!0)).find(ab => ab.name === "levanter");
        if (aa) {
          if (a7.capYB(aa.refs, d9)) {
            await fX.removeRemote(a7.CeGTL).catch(() => {});
            await fX.addRemote(a7.CeGTL, d9);
          }
        } else {
          await fX.addRemote(a7.CeGTL, d9);
        }
        await fX.fetch(a7.CeGTL, a7.maDKX);
        a8 = await fX.log([a7.NcgyF]);
      } else {
        await fX.fetch().catch(() => {});
        a8 = await fX.log([a7.HDkwh(a7.HDkwh(bN.BRANCH, a7.horId), bN.BRANCH)]);
      }
      if (a7.TfXjV(0, a8.total)) {
        return [];
      } else {
        return a8.all.map(ab => ab.message).reverse();
      }
    }
  } catch (ab) {
    if (a7.GnpaJ(a7.mWoxA, a7.mWoxA)) {
      a9.logger.error(aa, a7.sVYse);
    } else {
      exports.logger.error(ab.message);
      a7.fMlCJ(dV);
    }
  }
};
const g0 = new Map();
const g1 = 900000;
const g2 = 10;
const g3 = (a7, a8, a9, aa) => {
  const ab = {
    NxYTZ: function (ac, ad) {
      return ac(ad);
    },
    OYjGl: function (ac, ad, af) {
      return ac(ad, af);
    }
  };
  if (a9.timeoutId) {
    ab.NxYTZ(clearTimeout, a9.timeoutId);
  }
  a9.timeoutId = ab.OYjGl(setTimeout, () => a7.delete(a8), aa);
  a9.timeoutId.unref?.();
  a7.set(a8, a9);
};
exports.groqResponse = async (ab, ac = "0") => {
  // CLEAN-P2-GROQ: hardcoded Groq API key removed; Groq is env-only now.
  if (!bN.GROQ_API_KEY) throw new Error("GROQ_API_KEY is not set. Set GROQ_API_KEY in config.env to your own Groq key.");
  const ad = {
    ATvow: function (ak, al) {
      return ak === al;
    },
    cGdEo: "system",
    nieMz: "user",
    qSbCq: "https://api.groq.com/openai/v1/chat/completions",
    nJwBp: function (ak, al) {
      return ak >= al;
    },
    Svzzs: function (ak, al) {
      return ak(al);
    },
    TUAdv: function (ak, al) {
      return ak === al;
    },
    MTLxM: function (ak, al) {
      return ak > al;
    },
    PWHAS: function (ak, al) {
      return ak + al;
    },
    pLsiY: function (ak, al, am, an, ap) {
      return ak(al, am, an, ap);
    }
  };
  const ag = g0.get(ac) || {
    messages: []
  };
  if (ad.ATvow(0, ag.messages.length) && process.env.GROQ_SYSTEM_MSG) {
    ag.messages.push({
      role: ad.cGdEo,
      content: process.env.GROQ_SYSTEM_MSG
    });
  }
  ag.messages.push({
    role: ad.nieMz,
    content: ab
  });
  const ah = ad.ATvow(ad.cGdEo, ag.messages[0]?.role) ? [ag.messages[0]] : [];
  const ai = ag.messages.slice(ah.length).slice(-10);
  const aj = [...ah, ...ai];
  try {
    let ak;
    for (let am = 0;; am++) {
      try {
        const an = {
          messages: aj,
          model: bN.GROQ_MODEL
        };
        const ap = {
          Authorization: "Bearer " + bN.GROQ_API_KEY, // CLEAN-P2-GROQ: env-only, no hardcoded fallback
        };
        const aq = {
          timeout: 40000,
          headers: ap
        };
        ak = await bC.post(ad.qSbCq, an, aq);
        break;
      } catch (au) {
        if (ad.nJwBp(am, 2) || !ad.Svzzs(fK, au)) {
          throw au;
        }
        await ad.Svzzs(fL, ad.TUAdv(0, am) ? 1000 : 2500);
      }
    }
    const [al] = ak.data.choices;
    ag.messages.push(al.message);
    if (ad.MTLxM(ag.messages.length, ad.PWHAS(g2, ah.length))) {
      ag.messages = [...ah, ...ag.messages.slice(ah.length).slice(-10)];
    }
    ad.pLsiY(g3, g0, ac, ag, g1);
    return al.message.content.replace(/\*\*/g, "*");
  } catch (av) {
    const aw = g0.get(ac);
    if (aw?.timeoutId) {
      ad.Svzzs(clearTimeout, aw.timeoutId);
    }
    g0.delete(ac);
    throw new Error(av.response && av.response.data && av.response.data.error.message || av.message);
  }
};
const g4 = new Map();
const g5 = 900000;
exports.openRouter = async (a9, aa = "0") => {
  const ab = {
    RVYnD: function (al, am) {
      return al + am;
    },
    GCCyV: "openrouter: ",
    HlVwE: function (al, am) {
      return al === am;
    },
    vfXrG: "system",
    bDZsN: "user",
    ycRiR: function (al, am) {
      return al === am;
    },
    Flhhl: function (al, am) {
      return al(am);
    },
    ORZqR: function (al, am) {
      return al > am;
    },
    ZWPhE: function (al, am) {
      return al !== am;
    },
    HsEGm: "xheHd",
    JbuTm: "https://openrouter.ai/api/v1/chat/completions",
    VZHnS: "https://github.com/lyfe00011/levanter",
    docWI: "Levanter",
    FQjND: function (al, am) {
      return al === am;
    },
    lapJj: "gobge",
    NiViH: "error",
    LdPdE: "empty response from OpenRouter",
    uxbiX: function (al, am) {
      return al >= am;
    },
    Njman: function (al, am) {
      return al(am);
    },
    aqeEp: function (al, am) {
      return al(am);
    },
    TSiDh: function (al, am) {
      return al === am;
    },
    hQbbz: function (al, am, an, ap, aq) {
      return al(am, an, ap, aq);
    },
    SwoFg: "owPTt",
    wdnob: function (al, am) {
      return al(am);
    }
  };
  const ac = bN.OPENROUTER_API_KEY;
  if (!ac) {
    throw new Error(exports.lang.plugins.common.openrouter_missing_api_key);
  }
  const af = g4.get(aa) || {
    messages: []
  };
  if (ab.HlVwE(0, af.messages.length) && process.env.OPENROUTER_SYSTEM_MSG) {
    af.messages.push({
      role: ab.vfXrG,
      content: process.env.OPENROUTER_SYSTEM_MSG
    });
  }
  af.messages.push({
    role: ab.bDZsN,
    content: a9
  });
  const ag = ab.ycRiR(ab.vfXrG, af.messages[0]?.role) ? [af.messages[0]] : [];
  const ah = af.messages.slice(ag.length).slice(-10);
  const ai = [...ag, ...ah];
  const aj = ab.Flhhl(String, bN.OPENROUTER_MODEL).split(",").map(al => al.trim()).filter(Boolean);
  const ak = {
    messages: ai
  };
  if (ab.ORZqR(aj.length, 1)) {
    ak.models = aj;
  } else {
    ak.model = aj[0];
  }
  try {
    let al;
    for (let an = 0;; an++) {
      try {
        if (ab.ZWPhE(ab.HsEGm, ab.HsEGm)) {
          const aq = a9.replace(/\D/g, "");
          if (/^\d+$/.test(aq)) {
            aa.phone = aq;
          }
        } else {
          al = await bC.post(ab.JbuTm, ak, {
            timeout: 40000,
            headers: {
              Authorization: "Bearer " + ac,
              "HTTP-Referer": ab.VZHnS,
              "X-Title": ab.docWI
            }
          });
          const aq = al.data?.error;
          if (aq) {
            if (ab.FQjND(ab.lapJj, ab.lapJj)) {
              const au = new Error(aq.metadata?.raw || aq.message || ab.NiViH);
              const av = {
                status: aq.code || al.status,
                data: al.data
              };
              au.response = av;
              throw au;
            } else {
              const ax = a8.match(/^https:\/\/whatsapp\.com\/channel\/([^\/]+)(?:\/([^\/]+))?\/?$/);
              if (ax) {
                return {
                  channelId: ax[1],
                  serverId: ax[2]
                };
              } else {
                return null;
              }
            }
          }
          if (!al.data?.choices?.length) {
            throw new Error(ab.LdPdE);
          }
          break;
        }
      } catch (ax) {
        if (ab.uxbiX(an, 2) || !ab.Njman(fK, ax)) {
          throw ax;
        }
        await ab.aqeEp(fL, ab.TSiDh(0, an) ? 1000 : 2500);
      }
    }
    const [am] = al.data.choices;
    af.messages.push(am.message);
    if (ab.ORZqR(af.messages.length, ab.RVYnD(g2, ag.length))) {
      af.messages = [...ag, ...af.messages.slice(ag.length).slice(-10)];
    }
    ab.hQbbz(g3, g4, aa, af, g5);
    return am.message.content.replace(/\*\*/g, "*");
  } catch (ay) {
    if (ab.ZWPhE(ab.SwoFg, ab.SwoFg)) {
      a9.push(ab.RVYnD(ab.GCCyV, aa.message));
    } else {
      const aA = g4.get(aa);
      if (aA?.timeoutId) {
        ab.wdnob(clearTimeout, aA.timeoutId);
      }
      g4.delete(aa);
      const aB = ay.response && ay.response.data && ay.response.data.error;
      throw new Error(aB && (aB.metadata?.raw || aB.message) || ay.message);
    }
  }
};
const g6 = async ({
  url: aa,
  apiKey: ab,
  model: ac,
  models: ad,
  prompt: af,
  extraHeaders: ag
}) => {
  const ah = {
    HRkwL: function (am, an, ap) {
      return am(an, ap);
    },
    LTWWJ: "user",
    PvqvA: function (am, an) {
      return am > an;
    },
    HiiDm: function (am, an) {
      return am !== an;
    },
    zvUOm: "wdDVd",
    iRNsT: function (am, an) {
      return am || an;
    },
    pDQMg: function (am, an) {
      return am !== an;
    },
    JbumI: "RyNsD",
    chqWA: "PjuVc",
    iQoWb: "error",
    xSoTV: "empty response",
    tKBDv: function (am, an) {
      return am >= an;
    },
    zvKfu: function (am, an) {
      return am(an);
    },
    Rtdnc: function (am, an) {
      return am(an);
    },
    ypTUI: function (am, an) {
      return am === an;
    }
  };
  const ai = {
    role: ah.LTWWJ,
    content: af
  };
  const aj = {
    messages: [ai]
  };
  const ak = aj;
  let al;
  if (ad && ah.PvqvA(ad.length, 1)) {
    ak.models = ad;
  } else {
    ak.model = ac || ad && ad[0];
  }
  for (let am = 0;; am++) {
    try {
      if (ah.HiiDm(ah.zvUOm, ah.zvUOm)) {
        return null;
      } else {
        al = await bC.post(aa, ak, {
          timeout: 40000,
          headers: {
            Authorization: "Bearer " + ab,
            ...ah.iRNsT(ag, {})
          }
        });
        const ap = al.data?.error;
        if (ap) {
          if (ah.pDQMg(ah.JbumI, ah.chqWA)) {
            const aq = new Error(ap.metadata?.raw || ap.message || ah.iQoWb);
            const au = {
              status: ap.code || al.status,
              data: al.data
            };
            aq.response = au;
            throw aq;
          } else {
            const aw = [];
            ah.HRkwL(a9, aa, function (ax) {
              if (!aw.includes(ax)) {
                aw.push(ax);
              }
            });
            return aw;
          }
        }
        if (!al.data?.choices?.length) {
          throw new Error(ah.xSoTV);
        }
        break;
      }
    } catch (aw) {
      if (ah.tKBDv(am, 2) || !ah.zvKfu(fK, aw)) {
        throw aw;
      }
      await ah.Rtdnc(fL, ah.ypTUI(0, am) ? 1000 : 2500);
    }
  }
  return al.data.choices[0].message.content;
};
exports.nlpComplete = async (a7, a8 = "0") => {
  const a9 = {
    LGzUw: function (ab, ac) {
      return ab + ac;
    },
    VauCh: function (ab, ac) {
      return ab + ac;
    },
    HJPGo: function (ab, ac) {
      return ab + ac;
    },
    sbdxO: "../eplugins/",
    OzarO: ".js",
    TUqtU: "utf-8",
    CjPkf: function (ab, ac) {
      return ab(ac);
    },
    vsEJS: function (ab, ac) {
      return ab(ac);
    },
    EsPYg: "moment-timezone",
    Jybrd: "UTC",
    HRyPp: "DD/MM/YYYY",
    Owwhn: "failed to parse response body",
    GcebR: function (ab, ac) {
      return ab !== ac;
    },
    ekKtF: "frLLf",
    ipHtt: "gtXqy",
    SGIGB: function (ab, ac) {
      return ab === ac;
    },
    NrNkU: "yuFmq",
    TKQDr: "oUiMC",
    hMvIM: "gemini: ",
    vGJVO: function (ab, ac) {
      return ab(ac);
    },
    msVEy: "https://api.groq.com/openai/v1/chat/completions",
    BdDYT: function (ab, ac) {
      return ab === ac;
    },
    DcByO: "QNitn",
    kxXUz: "AcTHP",
    aEDoU: "groq: ",
    jWVFA: "https://openrouter.ai/api/v1/chat/completions",
    VkFuO: "https://github.com/lyfe00011/levanter",
    KrBhh: "Levanter",
    VJnJq: function (ab, ac) {
      return ab === ac;
    },
    lqjZt: "KdXnn",
    wftpM: "guPtF",
    vsvyV: function (ab, ac) {
      return ab + ac;
    },
    VyaYf: "openrouter: ",
    tHBTx: function (ab, ac) {
      return ab + ac;
    },
    uaPLm: "nlp: all providers failed [",
    VovOj: " | "
  };
  const aa = [];
  if ((bS[a8] && bS[a8].env || {}).GEMINI_API_KEY) {
    try {
      if (a9.GcebR(a9.ekKtF, a9.ipHtt)) {
        return await exports.gemini(a7, a8, null, !0);
      } else {
        const ac = av.join(aw, a9.LGzUw(a9.VauCh(a9.HJPGo(a9.sbdxO, ax), ay), a9.OzarO));
        if (!az.existsSync(ac)) {
          return;
        }
        const ad = {
          encoding: a9.TUqtU
        };
        const af = aA.readFileSync(ac, ad);
        const ag = a9.CjPkf(aB, af);
        const ah = a9.CjPkf(aC, af);
        for (const ai of ag) {
          if (aO[aP]?.cammands) {
            delete aQ[aR].cammands[ai];
          }
        }
        for (const aj of ah) {
          if (aS[aT]?.cammands) {
            delete aU[aV].cammands["" + aj.on + aj.type];
          }
        }
        delete aL.cache[aM.resolve(ac)];
        aN.unlinkSync(ac);
      }
    } catch (ac) {
      if (a9.SGIGB(a9.NrNkU, a9.TKQDr)) {
        const af = a9.vsEJS(ab, a9.EsPYg);
        const ai = ac.TIMEZONE || ad.env.TZ || a9.Jybrd;
        return af.tz(af, ai).format(a9.HRyPp);
      } else {
        aa.push(a9.VauCh(a9.hMvIM, ac.message));
      }
    }
  }
  // CLEAN-P2-GROQ: hardcoded Groq fallback key removed; skip Groq entirely when no
  // GROQ_API_KEY is set, so the chain falls through to the next provider.
  if (bN.GROQ_API_KEY) {
    try {
      return {
        data: await a9.vGJVO(g6, {
          url: a9.msVEy,
          apiKey: bN.GROQ_API_KEY, // CLEAN-P2-GROQ: env-only, no hardcoded fallback
          model: bN.GROQ_MODEL,
          prompt: a7
        })
      };
    } catch (af) {
      if (a9.BdDYT(a9.DcByO, a9.kxXUz)) {
        const ah = {
          isAfk: ag
        };
        ah.reason = ah;
        ah.lastseen = ai;
        ah.p = aj;
        ad[af].AFK = ah;
      } else {
        aa.push(a9.LGzUw(a9.aEDoU, af.message));
      }
    }
  } else {
    aa.push(a9.LGzUw(a9.aEDoU, "GROQ_API_KEY is not set; skipping Groq provider"));
  }
  if (bN.OPENROUTER_API_KEY) {
    try {
      const ah = a9.vGJVO(String, bN.OPENROUTER_MODEL).split(",").map(ai => ai.trim()).filter(Boolean);
      return {
        data: await a9.CjPkf(g6, {
          url: a9.jWVFA,
          apiKey: bN.OPENROUTER_API_KEY,
          model: ah[0],
          models: ah,
          prompt: a7,
          extraHeaders: {
            "HTTP-Referer": a9.VkFuO,
            "X-Title": a9.KrBhh
          }
        })
      };
    } catch (ai) {
      if (a9.VJnJq(a9.lqjZt, a9.wftpM)) {
        throw new a8(a9.Owwhn);
      } else {
        aa.push(a9.vsvyV(a9.VyaYf, ai.message));
      }
    }
  }
  throw new Error(a9.VauCh(a9.tHBTx(a9.uaPLm, aa.join(a9.VovOj)), "]"));
};
exports.isUpdate = fZ;
const g7 = async a7 => {
  const a8 = {
    zVari: function (a9, aa) {
      return a9(aa);
    },
    cAWtU: function (a9) {
      return a9();
    },
    mohwb: function (a9) {
      return a9();
    },
    lQBLw: "Please set VPS = true, or open an issue with proper information\n\nhttps://github.com/lyfe00011/levanter/wiki/platform",
    QBDaa: function (a9) {
      return a9();
    }
  };
  try {
    if (bN.VPS && !process.env.KOYEB) {
      await a8.zVari(g8, a7);
    } else if (bN.HEROKU_API_KEY && bN.HEROKU_APP_NAME) {
      await a8.cAWtU(g9);
    } else if (bN.KOYEB_NAME && bN.KOYEB_API) {
      await a8.zVari(eU, "0");
    } else if (bN.RENDER_NAME && bN.RENDER_API_KEY) {
      await a8.mohwb(eV);
    } else if (!a7) {
      throw new Error(a8.lQBLw);
    }
    if (a7 && !bN.VPS) {
      a8.QBDaa(dV);
    }
  } catch (a9) {
    throw a9;
  }
};
const g8 = async a7 => {
  const a8 = {
    bYQpb: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    exKSn: function (ab) {
      return ab();
    },
    kywrF: function (ab, ac) {
      return ab !== ac;
    },
    jjjGS: "VQrJJ",
    tptkc: "origin",
    MtDoY: "merge",
    SFslw: "--abort",
    JUPVT: "rebase",
    vvlmj: "master",
    wFNKu: "--hard",
    kcdja: "origin/master",
    fFPtn: function (ab) {
      return ab();
    },
    sdtRK: function (ab, ac) {
      return ab === ac;
    },
    sESCf: "yuvUU",
    Mxgny: "yarn install --network-concurrency 3",
    krTCj: "inherit",
    ncGnx: "yarn cache clean",
    gAeLy: "bLoFU",
    rnNIr: function (ab) {
      return ab();
    }
  };
  const a9 = a8.exKSn(bH);
  try {
    if (a8.kywrF(a8.jjjGS, a8.jjjGS)) {
      const ac = ag.text.trimEnd();
      const ad = {
        optionName: ac
      };
      ah.push(ad);
      ai.cached[ac] = {
        id: ac,
        text: aj.id,
        gid: ak,
        uid: al
      };
      a8.bYQpb(am, () => delete ac.cached[ac], 660000);
    } else {
      await a9.fetch(a8.tptkc);
      await a9.raw([a8.MtDoY, a8.SFslw]).catch(() => {});
      await a9.raw([a8.JUPVT, a8.SFslw]).catch(() => {});
      await a9.checkout(a8.vvlmj);
      await a9.reset([a8.wFNKu, a8.kcdja]);
    }
  } catch (ac) {
    exports.logger.error(ac);
    if (a7) {
      a8.fFPtn(dV);
    }
    return !1;
  }
  try {
    if (a8.sdtRK(a8.sESCf, a8.sESCf)) {
      bD.execSync(a8.Mxgny, {
        shell: !0,
        stdio: a8.krTCj
      });
    } else {
      throw new a9(aa.lang.plugins.common.spotify_playlist_failed);
    }
  } catch {
    try {
      bD.execSync(a8.ncGnx, {
        shell: !0,
        stdio: a8.krTCj
      });
      bD.execSync(a8.Mxgny, {
        shell: !0,
        stdio: a8.krTCj
      });
    } catch (af) {
      if (a8.kywrF(a8.gAeLy, a8.gAeLy)) {
        a9.plc = null;
        aa.pt = null;
      } else {
        exports.logger.error(af);
        if (a7) {
          a8.rnNIr(dV);
        }
        return !1;
      }
    }
  }
  const aa = a7 ? 0 : 4000;
  await exports.sleep(5000);
  a8.bYQpb(setTimeout, dW, aa);
  return !0;
};
const g9 = async () => {
  const a7 = {
    oEYrs: "TEL",
    cNDUv: function (a8, a9) {
      return a8(a9);
    },
    HNMzl: "END:VCARD",
    SUSyD: function (a8) {
      return a8();
    },
    ZJUkn: function (a8, a9) {
      return a8(a9);
    },
    yxlad: function (a8, a9) {
      return a8 == a9;
    },
    IWHXE: function (a8, a9) {
      return a8 == a9;
    },
    KEwgI: "justify",
    CvGBe: function (a8, a9) {
      return a8 + a9;
    },
    oMCkf: function (a8, a9) {
      return a8 / a9;
    },
    kdpJK: "green",
    IXqAA: "black",
    upZtR: "gray",
    EaTqf: "Please provide HEROKU_API_KEY and HEROKU_APP_NAME in the config",
    qAzYY: function (a8, a9) {
      return a8 === a9;
    },
    AIjtX: "hiKtY",
    YOiYI: "BCSwl",
    QJbud: "origin",
    vJtye: function (a8, a9) {
      return a8 !== a9;
    },
    DNBcb: "jGdGt",
    IQwyc: "vBxvk",
    oDQGp: function (a8, a9) {
      return a8 !== a9;
    },
    HBWIR: "levanter",
    YPnxN: "master",
    hnRol: "true",
    jyjKf: "heroku",
    EFFql: "SivIo",
    LAKPQ: "Error adding Heroku remote:",
    yNrWa: "zlvgr",
    oNsap: "wnuNs",
    lnNSV: "sXZbk",
    OuCPA: "uSFtS"
  };
  try {
    if (!bN.HEROKU_API_KEY || !bN.HEROKU_APP_NAME) {
      throw new Error(a7.EaTqf);
    }
    const a8 = a7.SUSyD(bH);
    try {
      if (a7.qAzYY(a7.AIjtX, a7.YOiYI)) {
        const ad = a9.toString();
        const af = [];
        ad.split(a7.HNMzl).forEach(ah => {
          const ai = {
            NcUKY: a7.oEYrs
          };
          const aj = ai;
          if (!ah.trim()) {
            return;
          }
          const ak = {};
          ah.split(/\r?\n/).forEach(al => {
            if (al.startsWith("FN")) {
              ak.name = al.substring(3);
            } else if (al.startsWith(aj.NcUKY)) {
              const am = al.replace(/\D/g, "");
              if (/^\d+$/.test(am)) {
                ak.phone = am;
              }
            }
          });
          if (ak.name && ak.phone) {
            ak.jid = a7.cNDUv(ad, ak.phone);
            af.push(ak);
          }
        });
        return af;
      } else {
        await a8.reset(bH.ResetMode.HARD);
        if (process.env.HEROKU_TEST) {
          await a8.fetch(a7.QJbud, bN.BRANCH);
        } else if (a7.vJtye(a7.DNBcb, a7.IQwyc)) {
          const ab = (await a8.getRemotes(!0)).find(ac => ac.name === "levanter");
          if (ab) {
            if (a7.oDQGp(ab.refs, d9)) {
              await a8.removeRemote(a7.HBWIR);
              await a8.addRemote(a7.HBWIR, d9);
            }
          } else {
            await a8.addRemote(a7.HBWIR, d9);
          }
          await a8.fetch(a7.HBWIR, a7.YPnxN);
          await a8.pull(a7.HBWIR, a7.YPnxN, {
            "--rebase": a7.hnRol
          });
        } else {
          ab.logger.error(ac);
          if (ad) {
            a7.SUSyD(af);
          }
          return !1;
        }
      }
    } catch (ad) {
      throw new Error(ad.message || ad);
    }
    const a9 = "https://git.heroku.com/" + bN.HEROKU_APP_NAME + ".git"; // CLEAN-P2-HEROKU: no credential in the remote URL — the API key was embedded here and persisted into .git/config (audit 03 P1-12 / audit 18 F8). The Heroku push step now needs git credentials configured out-of-band (Heroku CLI, ~/.netrc, or a credential helper).
    try {
      await a8.addRemote(a7.jyjKf, a9);
    } catch (af) {
      if (a7.qAzYY(a7.EFFql, a7.EFFql)) {
        exports.logger.error(a7.LAKPQ, af);
      } else {
        const ah = ad.stringify(af.slice(0, 3));
        throw new ag(ah.lang.plugins.common.group_not_found.format(a7.ZJUkn(ai, aj), ah));
      }
    }
    try {
      if (a7.qAzYY(a7.yNrWa, a7.oNsap)) {
        const ai = a7.yxlad(0, af) ? ag : a7.yxlad(1, ah) ? 135 : a7.IWHXE(2, ai) ? 280 : 450;
        const aj = {
          width: al,
          align: a7.KEwgI
        };
        this.text(aj, ai, ak, aj);
      } else {
        await a8.push(a7.jyjKf, bN.BRANCH);
      }
    } catch (ai) {
      if (a7.qAzYY(a7.lnNSV, a7.OuCPA)) {
        const ak = a7.CvGBe(ap.category.charAt(0).toUpperCase(), aq.category.slice(1));
        const al = "|".repeat(au.max(1, av.round(a7.oMCkf(aw.percentage, 5))));
        ax.fillColor(a7.kdpJK).text(al, 90, ay).fillColor(a7.IXqAA);
        az.text("" + ak, 170, aA);
        aB.text("" + aC.amount, 310, aD);
        aE.fillColor(a7.upZtR).text(aF.percentage + "%", 370, aG).fillColor(a7.IXqAA);
        aH += 13;
      } else {
        throw new Error(ai.message || ai);
      }
    }
  } catch (ak) {
    exports.logger.error(ak);
    throw ak;
  }
};
const {
  computeBudgetStats: ga
} = require("./budgetStats");
function gb(a7, a8, a9) {
  const aa = {
    oIPyq: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    MgZYB: function (ab, ac, ad, af) {
      return ab(ac, ad, af);
    },
    keTkF: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    mNGeC: "contact",
    ACZts: function (ab, ac) {
      return ab === ac;
    },
    kfLJz: "yarn cache clean",
    vauaq: "inherit",
    aoMVe: "yarn install --network-concurrency 3",
    NrLbQ: function (ab) {
      return ab();
    },
    lQHNJ: function (ab, ac) {
      return ab(ac);
    },
    pwYMt: "jmCGa",
    uJhow: "summary.pdf",
    ggbou: "error",
    pMUYt: "Helvetica-Oblique",
    uDMJU: "center",
    cIKOV: "Helvetica",
    tfhWL: function (ab, ac) {
      return ab + ac;
    },
    bcGtb: function (ab, ac) {
      return ab + ac;
    },
    CPzqJ: function (ab, ac) {
      return ab === ac;
    },
    xPZRg: "black",
    CIlCF: function (ab, ac) {
      return ab > ac;
    },
    NoDLz: "green",
    ZiqBa: "red",
    hXaSu: "Helvetica-Bold",
    hGIJN: "Income",
    KLEPQ: function (ab, ac) {
      return ab - ac;
    },
    bikYG: function (ab, ac) {
      return ab * ac;
    },
    DsCBD: "Expense",
    sePGO: "Earn",
    EaQHa: function (ab, ac) {
      return ab - ac;
    },
    mTcCC: function (ab, ac) {
      return ab * ac;
    },
    LZXSP: "Savings",
    dQGAD: function (ab, ac) {
      return ab >= ac;
    },
    amKCA: function (ab, ac) {
      return ab - ac;
    },
    juvEP: function (ab, ac) {
      return ab * ac;
    },
    fFSlM: "gray",
    MYvHO: function (ab, ac) {
      return ab > ac;
    },
    qggxj: "Top Expense Categories",
    bczfs: function (ab, ac) {
      return ab !== ac;
    },
    XsYRG: "XTmoZ",
    BrXuV: function (ab, ac) {
      return ab / ac;
    },
    zSmnn: function (ab, ac) {
      return ab > ac;
    },
    poDrn: function (ab, ac) {
      return ab === ac;
    },
    WjXiw: "xVRyz",
    IbEfs: "Top Income Categories",
    XtDTK: function (ab, ac) {
      return ab === ac;
    },
    XzBXo: "ktQJa",
    TWwKD: "kuXxW",
    Tspll: function (ab, ac) {
      return ab + ac;
    },
    uTmqf: function (ab, ac) {
      return ab / ac;
    },
    wyPjX: "Date",
    jmUZQ: "Category",
    INZcX: "Amount",
    EUvDw: "finish"
  };
  return new Promise((ab, ac) => {
    const ad = {
      HIQOG: function (av, aw, ax) {
        return aa.keTkF(av, aw, ax);
      },
      DvCfr: aa.mNGeC,
      xoBWe: function (av, aw) {
        return aa.ACZts(av, aw);
      },
      SnrqU: aa.kfLJz,
      FVXSQ: aa.vauaq,
      sUbbN: aa.aoMVe,
      tsbHt: function (av) {
        return aa.NrLbQ(av);
      },
      wjqfM: function (av, aw) {
        return aa.lQHNJ(av, aw);
      },
      INWSG: aa.pwYMt
    };
    const ag = new fx({
      size: "A4"
    });
    const ah = bG.join(f7, aa.uJhow);
    const ai = bJ.createWriteStream(ah);
    ai.on(aa.ggbou, av => ac(av.message));
    ag.pipe(ai);
    ag.moveTo(72, 25).lineTo(525, 25).lineWidth(0.5).stroke().opacity(1);
    ag.font(aa.pMUYt).text("Summary For The Period Of " + a8 + " to " + a9, 100, 28, {
      width: 404,
      align: aa.uDMJU,
      height: 15
    }).font(aa.cIKOV);
    ag.moveTo(72, 40).lineTo(525, 40).lineWidth(0.5).stroke().opacity(1);
    const aj = aa.tfhWL(a7.totalIncome, "");
    const ak = aa.bcGtb(a7.totalExpense, "");
    const al = aa.bcGtb(Math.abs(a7.netEarn), "");
    const am = aa.CPzqJ(0, a7.netEarn) ? aa.xPZRg : aa.CIlCF(a7.netEarn, 0) ? aa.NoDLz : aa.ZiqBa;
    ag.font(aa.hXaSu).fontSize(10);
    ag.text(aa.hGIJN, 100, 50);
    ag.moveTo(90, 63).opacity(0.4).lineTo(155, 63).lineWidth(0.5).stroke().opacity(1);
    ag.fillColor(aa.NoDLz).font(aa.cIKOV).text(aj, aa.KLEPQ(120, aa.bikYG(3, aj.length)), 66).fillColor(aa.xPZRg);
    ag.font(aa.hXaSu).text(aa.DsCBD, 230, 50);
    ag.moveTo(220, 63).opacity(0.4).lineTo(290, 63).lineWidth(0.5).stroke().opacity(1);
    ag.fillColor(aa.ZiqBa).font(aa.cIKOV).text(ak, aa.KLEPQ(255, aa.bikYG(3, ak.length)), 66).fillColor(aa.xPZRg);
    ag.font(aa.hXaSu).text(aa.sePGO, 370, 50);
    ag.moveTo(360, 63).opacity(0.4).lineTo(410, 63).lineWidth(0.1).stroke().opacity(1);
    ag.fillColor(am).font(aa.cIKOV).text(al, aa.EaQHa(385, aa.mTcCC(3, al.length)), 66).fillColor(aa.xPZRg);
    ag.font(aa.hXaSu).text(aa.LZXSP, 460, 50);
    ag.moveTo(450, 63).opacity(0.4).lineTo(510, 63).lineWidth(0.5).stroke().opacity(1);
    const an = aa.bcGtb(a7.savingsRate, "%");
    const ap = aa.dQGAD(a7.savingsRate, 0) ? aa.NoDLz : aa.ZiqBa;
    ag.fillColor(ap).font(aa.cIKOV).text(an, aa.amKCA(475, aa.juvEP(3, an.length)), 66).fillColor(aa.xPZRg);
    ag.moveTo(72, 80).lineTo(525, 80).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
    let aq = 87;
    ag.fontSize(9).font(aa.cIKOV);
    ag.fillColor(aa.fFSlM).text("Daily Avg Income: " + a7.dailyAvgIncome, 90, aq).text("Daily Avg Expense: " + a7.dailyAvgExpense, 230, aq).text("Days Tracked: " + a7.dayCount, 400, aq).fillColor(aa.xPZRg);
    aq += 16;
    if (aa.MYvHO(a7.topExpenseCategories.length, 0)) {
      ag.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
      aq += 7;
      ag.font(aa.hXaSu).fontSize(10).text(aa.qggxj, 90, aq);
      aq += 15;
      ag.font(aa.cIKOV).fontSize(9);
      for (const av of a7.topExpenseCategories) {
        if (aa.bczfs(aa.XsYRG, aa.XsYRG)) {
          const ax = ai.replace(aj, ak);
          if (!al.test(ax)) {
            aa.oIPyq(am, ax, an);
          }
          if (ap.test(ax)) {
            aa.MgZYB(aq, ax, au, av);
          }
        } else {
          const ax = aa.bcGtb(av.category.charAt(0).toUpperCase(), av.category.slice(1));
          const ay = "|".repeat(Math.max(1, Math.round(aa.BrXuV(av.percentage, 5))));
          ag.fillColor(aa.ZiqBa).text(ay, 90, aq).fillColor(aa.xPZRg);
          ag.text("" + ax, 170, aq);
          ag.text("" + av.amount, 310, aq);
          ag.fillColor(aa.fFSlM).text(av.percentage + "%", 370, aq).fillColor(aa.xPZRg);
          aq += 13;
        }
      }
      aq += 5;
    }
    if (aa.zSmnn(a7.topIncomeCategories.length, 0)) {
      if (aa.poDrn(aa.WjXiw, aa.WjXiw)) {
        ag.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
        aq += 7;
        ag.font(aa.hXaSu).fontSize(10).text(aa.IbEfs, 90, aq);
        aq += 15;
        ag.font(aa.cIKOV).fontSize(9);
        for (const az of a7.topIncomeCategories) {
          if (aa.XtDTK(aa.XzBXo, aa.TWwKD)) {
            const aB = ad.HIQOG(aa, ab, ad.DvCfr);
            if (aB && ad.xoBWe("in", aB.attrs.type)) {
              return ac.attrs.jid;
            } else {
              return null;
            }
          } else {
            const aB = aa.Tspll(az.category.charAt(0).toUpperCase(), az.category.slice(1));
            const aC = "|".repeat(Math.max(1, Math.round(aa.uTmqf(az.percentage, 5))));
            ag.fillColor(aa.NoDLz).text(aC, 90, aq).fillColor(aa.xPZRg);
            ag.text("" + aB, 170, aq);
            ag.text("" + az.amount, 310, aq);
            ag.fillColor(aa.fFSlM).text(az.percentage + "%", 370, aq).fillColor(aa.xPZRg);
            aq += 13;
          }
        }
        aq += 5;
      } else {
        try {
          ai.execSync(ad.SnrqU, {
            shell: !0,
            stdio: ad.FVXSQ
          });
          aj.execSync(ad.sUbbN, {
            shell: !0,
            stdio: ad.FVXSQ
          });
        } catch (aE) {
          an.logger.error(aE);
          if (ap) {
            ad.tsbHt(aq);
          }
          return !1;
        }
      }
    }
    const au = {
      headers: ["Id", aa.wyPjX, aa.jmUZQ, aa.INZcX],
      rows: a7.rows
    };
    ag.moveTo(72, aq).lineTo(525, aq).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
    aq += 5;
    ag.y = aq;
    ag.create(au);
    ag.end();
    ai.on(aa.EUvDw, function () {
      if (ad.xoBWe(ad.INWSG, ad.INWSG)) {
        ad.wjqfM(ab, ah);
      } else {
        const aF = ai.get(aj);
        if (aF?.timeoutId) {
          ad.wjqfM(ak, aF.timeoutId);
        }
        al.delete(am);
        const aG = an.response && ap.response.data && aq.response.data.error;
        throw new au(aG && (aG.metadata?.raw || aG.message) || av.message);
      }
    });
  });
}
async function gc(a7, a8, a9) {
  const aa = {
    WZTHa: "POST",
    XPOex: "application/json; charset=UTF-8",
    YMHUP: "gzip",
    uXJrm: "Truecaller/11.75.5 (Android;10)",
    tWawF: process.env.TRUECALLER_CLIENT_SECRET || "", // CLEAN-P2: env-only (was hardcoded).
    heaho: "https://account-asia-south1.truecaller.com/v2/sendOnboardingOtp",
    COElI: function (ac, ad) {
      return ac(ad);
    },
    SvFAW: "GOOGLE_PLAY",
    APuBv: function (ac) {
      return ac();
    },
    UmSeR: "Android",
    jpQZD: "GMS",
    JLsem: "region-2",
    bxKdO: function (ac, ad) {
      return ac === ad;
    },
    LzElV: function (ac, ad) {
      return ac === ad;
    },
    nagAf: "PEwyl"
  };
  const ab = {
    method: aa.WZTHa,
    headers: {
      "content-type": aa.XPOex,
      "accept-encoding": aa.YMHUP,
      "user-agent": aa.uXJrm,
      clientsecret: aa.tWawF
    },
    url: aa.heaho,
    data: {
      countryCode: a7.country,
      dialingCode: aa.COElI(Number, a7.countryCallingCode),
      installationDetails: {
        app: {
          buildVersion: 5,
          majorVersion: 11,
          minorVersion: 7,
          store: aa.SvFAW
        },
        device: {
          deviceId: aa.APuBv(a9),
          language: "en",
          manufacturer: a8.manufacturer,
          model: a8.model,
          osName: aa.UmSeR,
          osVersion: "10",
          mobileServices: [aa.jpQZD]
        },
        language: "en"
      },
      phoneNumber: a7.nationalNumber,
      region: aa.JLsem,
      sequenceNo: aa.bxKdO("NG", a7.country) ? 3 : 2
    }
  };
  try {
    if (aa.LzElV(aa.nagAf, aa.nagAf)) {
      return (await aa.COElI(bC, ab)).data;
    } else if (ab) {
      const ad = ag.apply(ah, arguments);
      ai = null;
      return ad;
    }
  } catch (ad) {
    throw new Error(ad.message);
  }
}
function gd() {
  const a8 = {
    vOvWZ: "abcdefghijklmnopqrstuvwxyz0123456789",
    klkeg: function (ac, ad) {
      return ac < ad;
    },
    PQgHz: function (ac, ad) {
      return ac * ad;
    }
  };
  const a9 = a8;
  let aa = "";
  const ab = a9.vOvWZ;
  for (let ac = 0; a9.klkeg(ac, 16); ac++) {
    aa += ab.charAt(Math.floor(a9.PQgHz(36, Math.random())));
  }
  return aa;
}
exports.computeBudgetStats = ga;
exports.updateNow = g7;
exports.getNumbers = function (a7 = "") {
  const a8 = {
    LOavB: function (aa, ab, ac) {
      return aa(ab, ac);
    }
  };
  const a9 = [];
  a8.LOavB(fF, a7, function (aa) {
    if (!a9.includes(aa)) {
      a9.push(aa);
    }
  });
  return a9;
};
exports.summary = async function (a7, a8, a9) {
  const aa = {
    ArsrZ: function (al, am) {
      return al && am;
    },
    HGBvL: function (al, am, an, ap, aq, au) {
      return al(am, an, ap, aq, au);
    },
    VeEPt: function (al, am) {
      return al(am);
    },
    lofGL: function (al, am, an, ap) {
      return al(am, an, ap);
    }
  };
  let ab;
  if (aa.ArsrZ(a8, a9)) {
    ab = {
      from: a8.trim(),
      to: a9.trim()
    };
  }
  const ac = new Date();
  const ad = ac.getDate();
  const af = ea[ac.getMonth()];
  const ag = ac.getFullYear();
  const ah = await aa.HGBvL(cz, a7, af, undefined, ag, ab);
  const ai = aa.VeEPt(ga, ah);
  const aj = await aa.lofGL(gb, ai, a8 || "1 " + af + " " + ag, a9 || ad + " " + af + " " + ag);
  const ak = bJ.readFileSync(aj);
  bJ.unlinkSync(aj);
  return ak;
};
dZ.search = async ac => {
  const ad = {
    ZdAGW: function (ag) {
      return ag();
    },
    bWxYb: function (ag, ah) {
      return ag >= ah;
    },
    aBuUv: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    LKzoB: function (ag, ah) {
      return ag(ah);
    },
    PFBER: function (ag, ah) {
      return ag || ah;
    },
    DaLFP: "low",
    ZEIYM: function (ag, ah) {
      return ag !== ah;
    },
    RNtjq: function (ag, ah) {
      return ag === ah;
    },
    WXwGP: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    FMPSO: function (ag, ah) {
      return ag < ah;
    },
    PYYEP: function (ag, ah) {
      return ag + ah;
    },
    efGKw: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    KqdiP: "all",
    KGoBo: function (ag, ah) {
      return ag(ah);
    },
    cmenn: "error",
    IWYxc: function (ag, ah) {
      return ag(ah);
    },
    oFthy: function (ag, ah) {
      return ag(ah);
    },
    ctKYQ: "QoDPX",
    JkNYH: "RpkSE",
    hOkJB: "IoTAv",
    dztKg: function (ag, ah) {
      return ag === ah;
    },
    EGhMM: "mueaD",
    CuKwF: "YVMed",
    pdmRg: "https://search5-noneu.truecaller.com/v2/search",
    gEGSx: "SEARCHRESULTS,HISTORY,DETAILS",
    POIKK: "json",
    taVgX: "application/json; charset=UTF-8",
    qdaMO: "gzip",
    sjpvC: "Truecaller/11.75.5 (Android;10)",
    // CLEAN-P2: Truecaller client secret is env-only (TRUECALLER_CLIENT_SECRET); the
    // developer's Heroku proxy (gsgqF) is removed — lookups go direct to Truecaller.
    iZUrQ: "imhkK",
    spQvO: "AOUUx",
    WAXnn: function (ag, ah, ai, aj) {
      return ag(ah, ai, aj);
    },
    DsfdQ: function (ag, ah) {
      return ag === ah;
    },
    OTfwb: "Verified",
    PFPgO: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    uYvBW: function (ag, ah) {
      return ag(ah);
    },
    WaKtm: "true",
    arGQG: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    yVrbF: function (ag, ah) {
      return ag !== ah;
    },
    jIovh: "oHzKl",
    jEVwJ: "kkGEZ",
    oKRnS: "tZTzZ",
    HKHlr: function (ag, ah, ai, aj) {
      return ag(ah, ai, aj);
    },
    fPdnk: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    PAJLM: "Sent"
  };
  ac = ad.IWYxc(d2, ac);
  if (!e8.token) {
    const ag = bN.TRUECALLER || (await ad.oFthy(cL, "t"));
    if (ag) {
      e8.token = ad.IWYxc(fJ, ag);
    }
  }
  if (e8.token) {
    if (ad.ZEIYM(ad.ctKYQ, ad.JkNYH)) {
      let ah;
      let ai;
      try {
        const ak = eP.parsePhoneNumber("+" + ac.replace("+", ""));
        ac = ak.nationalNumber;
        ah = ak.country;
      } catch (al) {
        if (ad.RNtjq(ad.hOkJB, ad.hOkJB)) {
          const am = {
            message: exports.lang.plugins.common.truecaller_invalid_mobile
          };
          return am;
        } else {
          af.logger.error(ab.message);
          ad.ZdAGW(ac);
        }
      }
      try {
        if (ad.dztKg(ad.EGhMM, ad.CuKwF)) {
          if (ad.bWxYb(ad.aBuUv(am, (an.match(/gemini-(\d+)/) || [])[1], 10) || 3, 3)) {
            let av;
            if (aE.GEMINI_THINKING_LEVEL) {
              av = ad.LKzoB(aF, aG.GEMINI_THINKING_LEVEL).trim();
            } else if (ad.PFBER(aH, aI)) {
              av = ad.DaLFP;
            }
            if (av) {
              return {
                thinkingLevel: av
              };
            } else {
              return undefined;
            }
          }
          let aq;
          if (ax) {
            aq = 0;
          } else if (ad.ZEIYM(undefined, ay.GEMINI_THINKING_BUDGET) && ad.ZEIYM("", az.GEMINI_THINKING_BUDGET)) {
            aq = aA.GEMINI_THINKING_BUDGET;
          } else if (aB) {
            aq = 2048;
          }
          if (ad.RNtjq(undefined, aq)) {
            return;
          }
          const au = ad.WXwGP(aC, aq, 10);
          if (aD.isNaN(au)) {
            return undefined;
          } else {
            return {
              thinkingBudget: au
            };
          }
        } else {
          // CLEAN-P2: Truecaller lookup goes direct to Truecaller only, on every Node
          // version. The developer's Heroku proxy and the Node-16-only branch are gone.
          if (!process.env.TRUECALLER_CLIENT_SECRET) {
            throw new Error("[CLEAN-P2] TRUECALLER_CLIENT_SECRET is not set. Truecaller lookup is disabled until you set your own client secret.");
          }
          ai = (await bC.get(ad.pdmRg, {
            params: {
              q: ac,
              countryCode: ah,
              type: 4,
              locAddr: "",
              placement: ad.gEGSx,
              encoding: ad.POIKK
            },
            headers: {
              "content-type": ad.taVgX,
              "accept-encoding": ad.qdaMO,
              "user-agent": ad.sjpvC,
              Authorization: "Bearer " + process.env.TRUECALLER_CLIENT_SECRET,
              clientsecret: process.env.TRUECALLER_CLIENT_SECRET
            }
          })).data.data[0];
        }
      } catch (au) {
        if (ad.dztKg(ad.iZUrQ, ad.iZUrQ)) {
          throw new Error(au.message);
        } else {
          let aw = "";
          for (let ax = 0; ad.FMPSO(ax, ag.length); ax++) {
            aw += ah.fromCharCode(ad.PYYEP(ai.charCodeAt(ax), aj));
          }
          return aw;
        }
      }
      const aj = {
        name: ai.name,
        gender: ai.gender,
        numberType: ai.phones[0].numberType,
        type: ai.phones[0].type,
        carrier: ai.phones[0].carrier,
        dialingCode: ai.phones[0].dialingCode,
        countryCode: ai.addresses[0].countryCode,
        city: ai.addresses[0].city,
        number: ai.phones[0].e164Format,
        email: ai.internetAddresses[0] && ai.internetAddresses[0].id
      };
      return aj;
    } else {
      if (!af) {
        throw new ag(ah.lang.extra.id_missing);
      }
      ai[aj].contacts = [];
      return ad.efGKw(ak, ad.KqdiP, al);
    }
  }
  if (e8.login) {
    if (ad.ZEIYM(ad.spQvO, ad.spQvO)) {
      ag = ad.KGoBo(ah, ai);
      ad.LKzoB(aj, ak);
      throw new al(am.lang.plugins.common.gemini_error + ": " + an);
    } else {
      const ay = {
        message: exports.lang.plugins.common.truecaller_invalid_code
      };
      if (!ac || ad.ZEIYM(6, ac.length)) {
        return ay;
      }
      const az = await ad.WAXnn(fW, eP.parsePhoneNumber(e8.number), e8.id, ac);
      if (ad.DsfdQ(ad.OTfwb, az.message)) {
        await ad.PFPgO(cM, ad.uYvBW(fI, az.installationId), e8.number);
        e8.token = az.installationId;
      }
      return {
        message: az.message
      };
    }
  }
  const af = {
    message: fa
  };
  if (!e8.otp) {
    e8.otp = ad.WaKtm;
    ad.arGQG(setTimeout, () => e8.otp = "", 60000);
    return af;
  }
  if (!e8.login) {
    if (ad.yVrbF(ad.jIovh, ad.jIovh)) {
      const aB = new ad(af.metadata?.raw || ag.message || ad.cmenn);
      const aC = {
        status: ah.code || ai.status,
        data: aj.data
      };
      aB.response = aC;
      throw aB;
    } else {
      let aB;
      try {
        if (ad.ZEIYM(ad.jEVwJ, ad.oKRnS)) {
          aB = eP.parsePhoneNumber("+" + ac.replace("+", ""));
        } else {
          throw new a9(af.lang.plugins.common.upscale_failed);
        }
      } catch (aE) {
        const aF = {
          message: exports.lang.plugins.common.truecaller_invalid_number
        };
        return aF;
      }
      const aC = await ad.HKHlr(gc, aB, exports.getRandom(eC), gd);
      e8.id = aC.requestId;
      e8.number = aB.number;
      e8.login = !e8.login;
      ad.fPdnk(setTimeout, () => e8.login = !e8.login, 300000);
      return {
        message: ad.dztKg(ad.PAJLM, aC.message) ? exports.lang.plugins.common.truecaller_sent : aC.message
      };
    }
  }
};
exports.addAudioMetaData = async (a7, a8, a9, aa, ab) => {
  const ac = {
    OTlag: "error",
    ouWPw: function (af, ag) {
      return af === ag;
    },
    XMdkO: "BmShs",
    aAGzp: function (af, ag) {
      return af || ag;
    },
    fLCxA: function (af, ag) {
      return af(ag);
    },
    kLeIy: "missing title",
    vMMnO: "TIT2",
    AObwV: "TPE1",
    vVJTu: "APIC",
    lxQMz: function (af, ag) {
      return af || ag;
    },
    iTCGb: function (af, ag, ah) {
      return af(ag, ah);
    }
  };
  let ad;
  if (ab) {
    ad = (await ac.iTCGb(dQ, ab, false)).buffer;
  }
  return new Promise((af, ag) => {
    const ah = {
      wJamk: ac.OTlag
    };
    const ai = ah;
    if (ac.ouWPw(ac.XMdkO, ac.XMdkO)) {
      if (!ac.aAGzp(a7, a8)) {
        ac.fLCxA(ag, new Error(ac.kLeIy));
      }
      const aj = new bv(a7);
      if (a8) {
        aj.setFrame(ac.vMMnO, a8);
      }
      if (a9) {
        aj.setFrame(ac.AObwV, [a9]);
      }
      if (ad) {
        aj.setFrame(ac.vVJTu, {
          type: 3,
          data: ad,
          description: ac.lxQMz(aa, "")
        });
      }
      aj.addTag();
      const ak = a8 + ".mp3";
      const al = Buffer.from(aj.arrayBuffer);
      bJ.writeFileSync(ak, al);
      ac.fLCxA(af, bJ.readFileSync(ak));
      bJ.rmSync(ak);
    } else {
      const an = new ad(af.metadata?.raw || ag.message || ai.wJamk);
      const ap = {
        status: ah.code || ai.status,
        data: aj.data
      };
      an.response = ap;
      throw an;
    }
  });
};
exports.genNum = a7 => a7 != "iloveyoulyfebewithmeforeverdontleavemeplsplspls";
exports._git = "lyfe00011";
exports.formatter = {};
exports.genNumb = fF;
const gf = require("./calendar");
const gg = require("./google-auth");
const gh = require("./gdrive");
exports.addCalendarEvent = gf.addCalendarEvent;
exports.listCalendarEvents = gf.listCalendarEvents;
exports.deleteCalendarEvent = gf.deleteCalendarEvent;
exports.listDriveFiles = gh.listDriveFiles;
exports.deleteDriveFile = gh.deleteDriveFile;
exports.downloadDriveFile = gh.downloadDriveFile;
exports.uploadFile = gh.uploadFile;
exports.refreshUserToken = gg.refreshUserToken;
exports.initiateUserToken = gg.initiateUserToken;
exports.validateUserCode = gg.validateUserCode;
exports.setGAuthCredentials = gg.setGAuthCredentials;
exports.clearGAuth = gg.clearGAuth;
exports.backupFilesToDrive = cZ.backup;
exports.extractExif = require("./extractExif").extractExif;
exports.removeBg = dX;
// CLEAN-P2: Telegram-sticker backend (levanter.onrender.com/sticker) removed — no replacement.
exports.getTelegramStickers = async a7 => {
  throw new Error("[CLEAN-P2] Telegram stickers are disabled: the developer-hosted sticker backend was removed.");
};
exports.fontType = eZ;
exports.isGroup = a7 => by(a7);
exports.isUser = a7 => bz(a7);
exports.PLUGINS = {
  count: 0,
  i: 0,
  e: 0
};
exports.ticTacToe = f0;
exports.isTactacToe = f1;
exports.delTicTacToe = f2;
exports.getRandom = a7 => a7[exports.getFloor(Math.random() * a7.length)];
exports.formatDate = a7 => {
  const a8 = {
    bMDqE: function (ab, ac) {
      return ab(ac);
    },
    vmxhC: "moment-timezone",
    wmskC: "UTC",
    osWmT: "DD/MM/YYYY"
  };
  const a9 = a8.bMDqE(require, a8.vmxhC);
  const aa = bN.TIMEZONE || process.env.TZ || a8.wmskC;
  return a9.tz(a7, aa).format(a8.osWmT);
};
exports.c24to12 = a7 => {
  if ((a7 = a7.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [a7]).length > 1) {
    (a7 = a7.slice(1))[5] = +a7[0] < 12 ? " AM" : " PM";
    a7[0] = +a7[0] % 12 || 12;
  }
  return a7.join("");
};
const gj = require("./wcg");
exports.truecaller = dZ;
exports.store = dE;
exports.wcg = gj.wcg;
exports.PLATFORM = bN.HEROKU_API_KEY && bN.HEROKU_APP_NAME ? "heroku" : bN.KOYEB_API && bN.KOYEB_NAME ? "koyeb" : bN.RENDER_NAME && bN.RENDER_API_KEY ? "render" : bN.VPS ? "vps" : "unknown";
const gk = new RegExp("(\\d+\\.\\d+\\.\\d+)-\\d+-(\\w+)");
exports.getPlatform = () => {
  const a7 = bF.release().match(gk);
  return exports.PLATFORM + " (" + bF.type() + (a7 ? " " + a7[2] : "") + ")";
};
const {
  addTask: gl,
  listTasks: gm,
  deleteTask: gn,
  updateTask: gp,
  completeTask: gq,
  getTaskLists: gu,
  setTaskList: gv,
  getTaskList: gw
} = require("./task");
exports.addGoogleTask = gl;
exports.listGoogleTasks = gm;
exports.deleteGoogleTask = gn;
exports.updateGoogleTask = gp;
exports.completeGoogleTask = gq;
exports.getGoogleTaskLists = gu;
exports.setGoogleTaskList = gv;
exports.getGoogleTaskList = gw;