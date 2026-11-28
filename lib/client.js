String.prototype.format = function (...a7) {
  return this.replace(/{(\d+)}/g, (a8, a9) => a7[a9] !== undefined ? a7[a9] : a8);
};
const {
  loadBaileys: bj
} = require("./baileys");
let bk;
let bl;
let bm;
let bn;
let bo;
let bp;
let bq;
let br;
let bs;
let bt;
let bu;
const {
  default: bv
} = require("axios");
const bw = require("cron");
const bx = require("./config");
const by = require("pino-pretty");
const {
  Boom: bz
} = require("@hapi/boom");
const {
  NodeCache: bA
} = require("@cacheable/node-cache");
const bB = require("./index");
const bC = require("../config");
const {
  restartInstance: bD,
  stopInstance: bE
} = require("./pm2");
const bF = require("./auth");
const bG = require("simple-git");
let bH = !1;
const {
  writeStream: bI,
  chats: bJ
} = require("./constant");
const bK = require("pino");
const bL = require("util");
const {
  getCmdState: bM
} = require("./db/cmd");
const {
  readdirSync: bN,
  existsSync: bO,
  writeFileSync: bP,
  readFileSync: bQ,
  unlinkSync: bR,
  mkdir: bS,
  emptyDir: bT,
  ensureDirSync: bU,
  emptyDirSync: bV
} = require("fs-extra");
const bW = a7 => a7.replace(/\+/g, "");
const bX = require("path");
const nodeCrypto = require("crypto"); // CLEAN-P2-PIN: sha256 pinning of installed external plugins
const bY = require("net");
const {
  Chats: bZ,
  MemoryStore: c0,
  Plugins: c1,
  Message: c2,
  Lydia: c3,
  Warn: c4,
  Mute: c5,
  Spam: c6,
  Word: c7,
  Filter: c8,
  Schedule: c9,
  Fake: ca,
  Truecaller: cb,
  GroupMention: cc,
  Budget: cd,
  AllowedUrl: cf
} = require("./db/");
const {
  getGAuth: cg,
  setGAuth: ch
} = require("./db/");
const {
  getUptime: ci,
  logger: cj,
  TEMP_DIR: ck
} = require("./index");
const {
  getDb: cl,
  getConfig: cm,
  setConfig: cn
} = require("./db/store");
const co = require("./events");
const cp = "messages.upsert";
bU(ck);
bV(ck);
const cq = (a7, a8) => {
  const a9 = {
    LCNCd: "only-view",
    LWBug: "no-dl",
    XjRSm: "expect-view",
    kirRa: "all",
    MFlaX: function (af, ag) {
      return af == ag;
    },
    QDAOd: function (af, ag) {
      return af(ag);
    },
    gsMYg: function (af, ag) {
      return af === ag;
    },
    vcXtz: "true",
    fVftY: function (af, ag) {
      return af !== ag;
    },
    sKEgp: "false",
    qLXpJ: function (af, ag) {
      return af(ag);
    },
    aRgRd: function (af, ag) {
      return af(ag);
    },
    jsjfz: function (af, ag) {
      return af === ag;
    },
    egTHv: function (af, ag) {
      return af(ag);
    },
    hXaKM: function (af, ag) {
      return af === ag;
    },
    AggHY: function (af, ag) {
      return af === ag;
    },
    suZlT: "null",
    VSsnt: function (af, ag) {
      return af(ag);
    },
    xcwSG: function (af, ag) {
      return af(ag);
    },
    MzAzE: function (af, ag) {
      return af(ag);
    },
    yTXqr: function (af, ag) {
      return af !== ag;
    },
    KAgbz: function (af, ag) {
      return af > ag;
    },
    lZAlu: function (af, ag) {
      return af(ag);
    },
    VWCCs: "qrcode-terminal",
    zaHJg: function (af, ag) {
      return af != ag;
    },
    VamlS: "function",
    JUalH: function (af, ag) {
      return af === ag;
    },
    JLerv: "Ftfnc",
    DoAWu: function (af, ag) {
      return af(ag);
    },
    ZCObS: function (af, ag) {
      return af !== ag;
    },
    psQCq: "YXSox",
    lutAy: function (af, ag) {
      return af && ag;
    },
    QFVxa: function (af, ag) {
      return af === ag;
    },
    xqntg: function (af, ag) {
      return af == ag;
    }
  };
  if (!a8 || a9.zaHJg(a9.VamlS, typeof bn)) {
    return null;
  }
  const aa = a7?.session?.user;
  if (!aa?.id || !aa?.lid) {
    return null;
  }
  let ab;
  let ac;
  let ad;
  try {
    if (a9.JUalH(a9.JLerv, a9.JLerv)) {
      ab = a9.egTHv(bn, aa.id);
      ac = a9.lZAlu(bn, aa.lid);
      ad = a9.DoAWu(bn, a8);
    } else {
      const ag = aw.AUTO_STATUS_VIEW.includes(a9.LCNCd) ? a9.LCNCd : ax.AUTO_STATUS_VIEW.includes(a9.LWBug) ? a9.LWBug : ay.AUTO_STATUS_VIEW.includes(a9.XjRSm) ? a9.XjRSm : a9.kirRa;
      const ah = az.lang.extra.labels;
      return ah.sudo + "      : " + (a9.MFlaX(0, aA[aB].SUDO_MAP.length) ? "0" : aC[aD].SUDO_MAP.join(", ")) + "\n" + ah.auto_read + "    : " + a9.QDAOd(aE, a9.gsMYg(a9.vcXtz, aF.SEND_READ)) + "\n" + ah.auto_status + " : " + (a9.fVftY(a9.sKEgp, aG.AUTO_STATUS_VIEW) ? a9.qLXpJ(aH, !0) + " (" + ag + ")" : a9.QDAOd(aI, !1)) + "\n" + ah.auto_reject + " : " + a9.aRgRd(aJ, a9.jsjfz(a9.vcXtz, aK.REJECT_CALL)) + "\n" + ah.always_online + "    : " + a9.egTHv(aL, a9.hXaKM(a9.vcXtz, aM.ALWAYS_ONLINE)) + "\n" + ah.anti_delete + "  : " + (a9.AggHY(a9.sKEgp, aN.ANTI_DELETE) || a9.AggHY(a9.suZlT, aO.ANTI_DELETE) ? a9.VSsnt(aP, !1) : a9.xcwSG(aQ, !0) + " (" + aR.ANTI_DELETE + ")") + "\n" + ah.auto_update + "  : " + a9.MzAzE(aS, a9.yTXqr(a9.sKEgp, aT.AUTO_UPDATE)) + "";
    }
  } catch (ag) {
    if (a9.ZCObS(a9.psQCq, a9.psQCq)) {
      this.botState.reconnect++;
      if (a9.KAgbz(this.botState.reconnect, 3)) {
        this.botState.closed = true;
        ab.logger.error("[" + this.session_name + "] Failed Scan Qr. Intanced Closed");
        this.stop();
      }
      const ai = {
        small: !0
      };
      a9.lZAlu(ac, a9.VWCCs).generate(ad.qr, ai, function (aj) {
        ag.logger.info(aj);
      });
      this.botState.isNew = !0;
    } else {
      return null;
    }
  }
  if (a9.lutAy(ab, ac) && a9.QFVxa(ad, ab)) {
    if (a7.lipMap && a9.xqntg(a9.VamlS, typeof a7.lipMap.set)) {
      a7.lipMap.set(ab, ac);
    }
    return ac;
  } else {
    return null;
  }
};
const cr = (a7, a8) => {
  const a9 = {
    OYGfw: function (af, ag) {
      return af > ag;
    },
    UCoqN: function (af, ag) {
      return af * ag;
    },
    wZALk: function (af, ag) {
      return af != ag;
    },
    ZWXaD: "function",
    YsZlf: function (af, ag) {
      return af(ag);
    },
    bsxEF: function (af, ag) {
      return af !== ag;
    },
    faONN: "ZuvxM",
    SdJVE: "ghqCe",
    ggesB: function (af, ag) {
      return af && ag;
    },
    UpZUw: function (af, ag) {
      return af === ag;
    },
    NsXlx: function (af, ag) {
      return af == ag;
    }
  };
  if (!a8 || a9.wZALk(a9.ZWXaD, typeof bn)) {
    return null;
  }
  const aa = a7?.session?.user;
  if (!aa?.id || !aa?.lid) {
    return null;
  }
  let ab;
  let ac;
  let ad;
  try {
    ab = a9.YsZlf(bn, aa.id);
    ac = a9.YsZlf(bn, aa.lid);
    ad = a9.YsZlf(bn, a8);
  } catch (af) {
    if (a9.bsxEF(a9.faONN, a9.SdJVE)) {
      return null;
    } else {
      const ah = this.botState.reachoutLock;
      return !!ah?.active && a9.OYGfw(a9.UCoqN(1000, ah.until), a8.now());
    }
  }
  if (a9.ggesB(ab, ac) && a9.UpZUw(ad, ac)) {
    if (a7.lipMap && a9.NsXlx(a9.ZWXaD, typeof a7.lipMap.set)) {
      a7.lipMap.set(ac, ab);
    }
    return ab;
  } else {
    return null;
  }
};
const cs = require("./store");
const {
  groupMuteTask: ct,
  scheduleMessageTask: cu,
  scheduleMessageStatusTask: cv
} = require("./mute");
const cw = require("./handle");
const {
  participantUpdate: cx
} = require("./participantUpdate");
const {
  prepareMessage: cy
} = require("./sendMessage");
const cz = 86400;
const cA = "CB:notification,type:w:gp2";
const cB = bX.join(__dirname, "../pdf");
const cC = require("./db/pdm");
const cD = require("./db/msgstore");
const cE = require("./db/antivv");
const cF = require("./utils");
const {
  getSubscription: cG,
  delSubscription: cH
} = require("./db/antilink");
const cI = a7 => a7 === undefined || a7 === "off" ? "false" : a7 === "on" ? "true" : a7;
const cJ = function (a7) {
  try {
    bH = a7.E;
    shift = bH;
  } catch (a8) {}
};
const cK = (a7, a8) => {
  a7 = Math.ceil(a7);
  a8 = Math.floor(a8);
  return Math.floor(Math.random() * (a8 - a7 + 1)) + a7;
};
const cL = a7 => a7 ? "✅" : "❎";
// CLEAN-P2-VENDOR: gist base URL removed — all gist data is vendored in data/ now.
const cP = (a7, a8) => {
  const a9 = {
    tmsDE: "only-view",
    qlhbU: "no-dl",
    cOFXH: "expect-view",
    gNMdo: "all",
    mwGWo: function (ac, ad) {
      return ac == ad;
    },
    RjcGC: function (ac, ad) {
      return ac(ad);
    },
    qJFfb: function (ac, ad) {
      return ac === ad;
    },
    xhJeV: "true",
    VrAAy: function (ac, ad) {
      return ac !== ad;
    },
    poJGO: "false",
    BOgfV: function (ac, ad) {
      return ac === ad;
    },
    XyVqx: function (ac, ad) {
      return ac === ad;
    },
    Eedkb: function (ac, ad) {
      return ac === ad;
    },
    qIWce: function (ac, ad) {
      return ac === ad;
    },
    SDIlL: "null",
    hldJo: function (ac, ad) {
      return ac(ad);
    }
  };
  const aa = a7.AUTO_STATUS_VIEW.includes(a9.tmsDE) ? a9.tmsDE : a7.AUTO_STATUS_VIEW.includes(a9.qlhbU) ? a9.qlhbU : a7.AUTO_STATUS_VIEW.includes(a9.cOFXH) ? a9.cOFXH : a9.gNMdo;
  const ab = bB.lang.extra.labels;
  return ab.sudo + "      : " + (a9.mwGWo(0, bx[a8].SUDO_MAP.length) ? "0" : bx[a8].SUDO_MAP.join(", ")) + "\n" + ab.auto_read + "    : " + a9.RjcGC(cL, a9.qJFfb(a9.xhJeV, a7.SEND_READ)) + "\n" + ab.auto_status + " : " + (a9.VrAAy(a9.poJGO, a7.AUTO_STATUS_VIEW) ? a9.RjcGC(cL, !0) + " (" + aa + ")" : a9.RjcGC(cL, !1)) + "\n" + ab.auto_reject + " : " + a9.RjcGC(cL, a9.BOgfV(a9.xhJeV, a7.REJECT_CALL)) + "\n" + ab.always_online + "    : " + a9.RjcGC(cL, a9.XyVqx(a9.xhJeV, a7.ALWAYS_ONLINE)) + "\n" + ab.anti_delete + "  : " + (a9.Eedkb(a9.poJGO, a7.ANTI_DELETE) || a9.qIWce(a9.SDIlL, a7.ANTI_DELETE) ? a9.RjcGC(cL, !1) : a9.RjcGC(cL, !0) + " (" + a7.ANTI_DELETE + ")") + "\n" + ab.auto_update + "  : " + a9.hldJo(cL, a9.VrAAy(a9.poJGO, a7.AUTO_UPDATE)) + "";
};
const cQ = bX.join(__dirname, "../eplugins");
const cR = bO(cQ);
if (!cR) {
  bS(cQ);
}
const cS = bO(cB);
if (cS) {
  bT(cB);
} else {
  bS(cB);
}
const cT = process.env.RENDER_EXTERNAL_URL || (process.env.KOYEB_PUBLIC_DOMAIN ? "https://" + process.env.KOYEB_PUBLIC_DOMAIN : undefined);
exports.logger = bB.logger;
const cU = {
  data: {},
  get: function (a7) {
    return this.data[a7];
  },
  set: function (a7, a8) {
    this.data[a7] = a8;
  },
  flushAll: function () {
    this.data = {};
  }
};
const cV = {
  colorize: !0,
  levelFirst: !0,
  translateTime: "SYS:yy-mm-dd HH:MM:ss",
  ignore: "pid,hostname"
};
const cW = {
  level: bC.BAILEYS_LOG_LVL
};
const cX = cU;
const cY = a7 => {
  if (a7) {
    return a7.replace(/:\d+/, "");
  }
};
const cZ = []; // CLEAN (F04/F12): developer levanter.site ad-click support messages removed.
const d0 = async (a7, a8) => {
  const a9 = {
    xpJlS: function (aa, ab) {
      return aa + ab;
    },
    QfFPZ: function (aa, ab) {
      return aa + ab;
    },
    YJGBz: " PLUGIN INSTALL Err: ",
    AGwhx: function (aa, ab) {
      return aa(ab);
    },
    PDQOJ: function (aa, ab) {
      return aa !== ab;
    },
    GWIaC: "TtdsY",
    PTmaF: "Twwot",
    fJGBy: function (aa, ab) {
      return aa === ab;
    },
    PrreQ: "gyeSQ"
  };
  try {
    if (a9.PDQOJ(a9.GWIaC, a9.PTmaF)) {
      const aa = "" + a7.remoteJid + a7.id;
      const ab = bJ.get(aa);
      if (ab) {
        if (a9.fJGBy(a9.PrreQ, a9.PrreQ)) {
          return ab.message;
        } else {
          aa.logger.error(a9.xpJlS(a9.QfFPZ(ab, a9.YJGBz), ac));
        }
      }
      const ac = await cD.getStoredMessage(a8, a7.id);
      if (ac) {
        return ac.message;
      }
    } else {
      const ag = ac.trim();
      if (ag.includes("@")) {
        ad = ag;
      } else if (!a9.AGwhx(af, ag)) {
        ag = ah.numToJid(ag) || this.botState.bot;
      }
    }
  } catch (ag) {}
};
const d1 = by(cV);
const d2 = bK.default(cW, d1);
if (bB.PLATFORM === "koyeb" || bB.PLATFORM === "render" || process.env.PORT || bC.API_ENABLED) {
  if (!bx.server) {
    require("./bing");
    if (bC.API_ENABLED) {
      require("./api").subscribe(bB.levanter);
      bB.logger.info("API enabled (mode: " + bC.MODE + ") — /api routes on port " + (process.env.PORT || 3000));
    }
  }
}
const dd = {
  mute: {
    timeout: 30000,
    handler: "_handleMute"
  },
  unmute: {
    timeout: 30000,
    handler: "_handleUnmute"
  },
  presence: {
    timeout: 15000,
    handler: "_handlePresence"
  },
  relay: {
    timeout: 30000,
    handler: "_handleRelay"
  },
  send_message: {
    timeout: 60000,
    handler: "_handleSendMessage"
  },
  forward: {
    timeout: 30000,
    handler: "_handleForward"
  },
  end: {
    timeout: 10000,
    handler: "_handleEnd"
  },
  read: {
    timeout: 15000,
    handler: "_handleRead"
  },
  call: {
    timeout: 15000,
    handler: "_handleCall"
  },
  prepare_message: {
    timeout: 60000,
    handler: "_handlePrepareMessage"
  },
  participant_remove: {
    timeout: 30000,
    handler: (a7, a8) => a7._handleParticipantUpdate(a8, "remove")
  },
  participant_promote: {
    timeout: 30000,
    handler: (a7, a8) => a7._handleParticipantUpdate(a8, "promote")
  },
  participant_demote: {
    timeout: 30000,
    handler: (a7, a8) => a7._handleParticipantUpdate(a8, "demote")
  }
};
const df = class {
  html = "<p></p>";
  constructor(ai) {
    const aj = {
      yiMqL: function (av, aw, ax, ay) {
        return av(aw, ax, ay);
      },
      pnlRk: "relay",
      GTZOu: function (av, aw) {
        return av(aw);
      },
      VVHXC: function (av, aw) {
        return av === aw;
      },
      akRBO: function (av, aw) {
        return av !== aw;
      },
      utcOk: "lccLr",
      YeUUA: "RaHqd",
      pHfrb: "Session error",
      vDqeL: "Failed to decrypt",
      sAzJa: "`punycode`",
      qHnKX: "RttDt",
      eKOVB: "yIvfN",
      UoJXF: "abort",
      FaJRf: function (av, aw) {
        return av !== aw;
      },
      cObMu: "hqhIH",
      gdEog: "LhgpU",
      AjqKC: function (av, aw) {
        return av == aw;
      },
      BcCyy: "function",
      lYMAj: function (av, aw, ax, ay) {
        return av(aw, ax, ay);
      },
      NgQbn: function (av, aw) {
        return av == aw;
      },
      yNDnN: "string",
      TsYVU: "groups.update",
      znPJI: "BNnKZ",
      zWZKG: "MRuvK",
      ofqDl: "worker_start",
      gGEGH: function (av, aw) {
        return av >= aw;
      },
      uGuKe: "prepare_message",
      stiNQ: "send_message",
      ChIZL: "mute",
      UypIz: "unmute",
      uYdKl: "participant_remove",
      gsfYi: "participant_promote",
      llhjw: "participant_demote",
      WAsgb: "forward",
      Lvugc: "read",
      rdoZK: "call",
      uDqxk: function (av, aw) {
        return av === aw;
      },
      TANYM: "true",
      XHkEP: function (av, aw) {
        return av === aw;
      },
      QiEaJ: "cbJQM",
      jeTTr: "BpXiJ",
      AoaDl: function (av, aw) {
        return av - aw;
      },
      FQALX: function (av, aw) {
        return av(aw);
      },
      SYHUB: "timed out",
      GXuJF: "sendRetryRequest",
      SeadG: "ETIMEDOUT",
      yXodG: "ECONNRESET",
      akoQz: function (av, aw) {
        return av < aw;
      },
      GqWJB: function (av, aw) {
        return av * aw;
      },
      ONzaO: function (av) {
        return av();
      },
      VosDH: function (av, aw) {
        return av + aw;
      },
      qjuGW: function (av, aw) {
        return av + aw;
      },
      MZAqQ: "return (function() ",
      yRHfy: "{}.constructor(\"return this\")( )",
      DARih: function (av) {
        return av();
      },
      utnmp: "log",
      noqtU: "warn",
      nblgV: "info",
      aQFPa: "error",
      QNJGO: "exception",
      CgVyW: "table",
      aXVNR: "trace",
      cVVDR: function (av, aw) {
        return av === aw;
      },
      gvYXB: "Xndxc",
      FYVYc: "MaamS",
      VHlud: function (av, aw) {
        return av >= aw;
      },
      HelId: "[DeleteQueue] Task dropped after 3 retries",
      UGgMR: "disconnected",
      NgfPX: "AtThB",
      zThwU: "sbUjG",
      ajpit: function (av, aw, ax, ay) {
        return av(aw, ax, ay);
      },
      XVtbi: function (av, aw) {
        return av(aw);
      },
      UqgIQ: "ENOTFOUND",
      UmhfQ: "ERR_STREAM_PREMATURE_CLOSE",
      keniF: function (av, aw) {
        return av < aw;
      },
      WrjzZ: "[DeleteQueue] Task failed permanently",
      ZgoFD: " | ",
      pRdze: "Closing",
      butlj: "Decrypted",
      SQlcX: "@lid",
      EISLV: function (av, aw, ax) {
        return av(aw, ax);
      },
      SUwnR: "biMkJ",
      tBjvC: "zmaLh",
      NCTEg: function (av, aw) {
        return av === aw;
      },
      cxKnR: function (av, aw) {
        return av === aw;
      },
      WwTEm: function (av, aw) {
        return av(aw);
      },
      OrGyq: "lvwAO",
      MBhwK: "HekkC",
      lLFET: function (av, aw) {
        return av(aw);
      },
      buFtr: function (av, aw) {
        return av === aw;
      },
      xgqlU: "RmzmS",
      OPIzz: "HpKSB",
      jvCLE: "@s.whatsapp.net",
      qQRvL: function (av, aw, ax) {
        return av(aw, ax);
      },
      uxZhe: "RNJNk",
      gxxkb: "sseEv",
      mmxKZ: function (av, aw) {
        return av === aw;
      },
      GLqLg: "yCMPK",
      TIlJZ: "zhHnT",
      tGEUV: function (av, aw) {
        return av(aw);
      },
      cHBiW: function (av, aw) {
        return av === aw;
      },
      ZBoxq: function (av, aw) {
        return av === aw;
      },
      RBQPA: function (av, aw) {
        return av != aw;
      },
      cEWDq: function (av, aw) {
        return av(aw);
      },
      GAwkc: function (av, aw) {
        return av(aw);
      },
      GkPDR: function (av, aw) {
        return av && aw;
      },
      iACxU: function (av, aw) {
        return av === aw;
      },
      KTFUG: "@g.us",
      lytNZ: "fetch_meta_start",
      CLwKr: function (av, aw, ax, ay) {
        return av(aw, ax, ay);
      },
      aDxRN: "fetch_meta_success",
      VTPfq: "RPdgI",
      bnTym: "ezHFd",
      NyIBL: function (av, aw) {
        return av === aw;
      },
      OyNbp: function (av, aw) {
        return av || aw;
      },
      bkjJx: function (av, aw) {
        return av === aw;
      },
      OBeBa: "missing id",
      IHZjX: function (av, aw) {
        return av(aw);
      },
      EtBKr: "fastq",
      wXqLo: function (av, aw, ax, ay) {
        return av(aw, ax, ay);
      },
      XhCAr: "temp"
    };
    if (aj.bkjJx(undefined, ai)) {
      throw new Error(aj.OBeBa);
    }
    const ak = {
      totalProcessed: 0,
      totalFailed: 0
    };
    this.tid = null;
    this.session = null;
    this.activeIntervals = new Set();
    this.activeTimeouts = new Set();
    this.metrics = ak;
    const al = async (av, aw, ax) => {
      const ay = {
        Erqwj: function (az, aA) {
          return aj.GTZOu(az, aA);
        },
        EHyrE: function (az, aA) {
          return aj.VVHXC(az, aA);
        },
        fIREZ: function (az, aA) {
          return aj.akRBO(az, aA);
        },
        kHuRz: aj.utcOk,
        liTQq: aj.YeUUA,
        LiWFN: aj.pHfrb,
        YizLk: aj.vDqeL,
        QBUMF: aj.sAzJa,
        BBBaa: aj.qHnKX,
        trZsj: aj.eKOVB,
        Ythfb: aj.UoJXF
      };
      if (aj.FaJRf(aj.cObMu, aj.gdEog)) {
        const az = new AbortController();
        const {
          signal: aA
        } = az;
        const aB = new Promise((aC, aD) => {
          if (ay.fIREZ(ay.BBBaa, ay.trZsj)) {
            const aE = this.setTimeout(() => {
              const aG = {
                eqiZq: function (aH, aI) {
                  return ay.Erqwj(aH, aI);
                },
                bYLql: function (aH, aI) {
                  return ay.EHyrE(aH, aI);
                },
                VeJNN: function (aH, aI) {
                  return ay.Erqwj(aH, aI);
                }
              };
              if (ay.fIREZ(ay.kHuRz, ay.liTQq)) {
                az.abort();
                ay.Erqwj(aD, new Error(ax + " timed out after " + aw + "ms"));
              } else {
                let aI = aq.length;
                let aJ = !1;
                for (const aK of ai) {
                  aG.VeJNN(aj, aK).then(aL => {
                    if (!aJ) {
                      if (aL) {
                        aJ = true;
                        aG.eqiZq(aI, true);
                      } else if (aG.bYLql(0, --aI)) {
                        aG.eqiZq(aJ, false);
                      }
                    }
                  });
                }
              }
            }, aw);
            const aF = {
              once: !0
            };
            aA.addEventListener(ay.Ythfb, () => clearTimeout(aE), aF);
            this._lastTimeoutId = aE;
          } else {
            const aH = an.format(...arguments);
            if (!aH.startsWith(ay.LiWFN) && !aH.startsWith(ay.YizLk) && !aH.includes(ay.QBUMF)) {
              return ao.logger.error(...arguments);
            }
          }
        });
        try {
          return await Promise.race([aj.GTZOu(av, aA), aB]);
        } finally {
          az.abort();
        }
      } else {
        const aD = {
          quoted: ak,
          userJid: this.session.user.id
        };
        const aE = as.Message.decode(at.Message.encode(au.message).finish());
        const aF = aj.yiMqL(ai, aj, aE, aD);
        const aG = {
          type: aj.pnlRk,
          chat: al,
          message: aF.message,
          options: {}
        };
        aG.options.messageId = aF.key.id;
        aG.options.additionalAttributes = {};
        this.queue.push(aG);
      }
    };
    const am = {
      stdTTL: 600,
      useClones: !1,
      checkperiod: 60
    };
    const an = {
      count: 0
    };
    const ao = {
      active: !1,
      until: 0,
      type: ""
    };
    const ap = {
      stdTTL: 300,
      useClones: !1,
      checkperiod: 30
    };
    const aq = {
      value: {}
    };
    const ar = {
      isAfk: !1,
      reason: !1,
      lastseen: 0,
      p: ""
    };
    const as = {
      welfiles: [],
      goodfiles: [],
      banfiles: []
    };
    const at = {
      cool: 7
    };
    const au = {
      i: 0,
      e: 0,
      count: 0
    };
    this.priorityQueue = aj.IHZjX(require, aj.EtBKr).promise(async av => {
      const aw = {
        CrowQ: aj.TsYVU
      };
      const ax = aw;
      if (aj.akRBO(aj.znPJI, aj.zWZKG)) {
        if (av.delay) {
          await bB.sleep(av.delay);
        } else {
          await bB.sleep(50);
        }
        av._retryCount ||= 0;
        av._trace ||= [];
        const ay = Math.random().toString(36).substring(7);
        av._trace.push({
          step: aj.ofqDl,
          time: Date.now(),
          id: ay
        });
        if (!this.botState.connected) {
          if (aj.gGEGH(av._retryCount, 3)) {
            bB.logger.error("[Queue] Task dropped (max retries): " + av.type);
            return;
          } else {
            this.queue.pause();
            av._retryCount++;
            this.queue.unshift(av);
            return;
          }
        }
        const az = av.message && (av.message.image || av.message.audio || av.message.video || av.message.document || av.message.sticker || av.message.audio_sticker);
        const aA = dd[av.type] || aj.uGuKe;
        const aB = [aj.stiNQ, aj.uGuKe].includes(av.type) && az ? 600000 : aA.timeout;
        if (![aj.ChIZL, aj.UypIz, aj.pnlRk, aj.stiNQ, aj.uYdKl, aj.gsfYi, aj.llhjw, aj.WAsgb, aj.Lvugc, aj.rdoZK, aj.uGuKe].includes(av.type) || av.chat) {
          try {
            const aC = Date.now();
            if (aj.uDqxk(aj.TANYM, process.env.DEBUG_RESTART)) {
              bB.logger.info("[Queue] Task Start: " + av.type + " - chat: " + av.chat + " - pending: " + this.queue.length());
            }
            const aD = await aj.lYMAj(al, async aE => {
              const aF = aA.handler;
              if (aj.AjqKC(aj.BcCyy, typeof aF)) {
                return await aj.lYMAj(aF, this, av, aE);
              }
              if (aj.NgQbn(aj.yNDnN, typeof aF) && this[aF]) {
                return await this[aF](av, aE);
              }
              throw new Error("No handler for " + av.type);
            }, aB, "Queue task (" + av.type + ")");
            this.metrics.consecutiveTimeouts = 0;
            this.metrics.totalProcessed++;
            if (aj.XHkEP(aj.TANYM, process.env.DEBUG_RESTART)) {
              if (aj.FaJRf(aj.QiEaJ, aj.jeTTr)) {
                const aE = aj.AoaDl(Date.now(), aC);
                bB.logger.info("[Queue] Task Success: " + av.type + " (" + aE + "ms)");
              } else {
                const aG = ao.attrs.id;
                const aH = ap.content[0].content.toString();
                const aI = aq.from;
                const aJ = {
                  id: aI,
                  descId: aG,
                  desc: aH
                };
                return this.session.ev.emit(ax.CrowQ, [aJ]);
              }
            }
            if (aD && aD.key && aD.message) {
              cD.storeMessage(this.botState.id, aD);
            }
            return aD;
          } catch (aG) {
            this.metrics.totalFailed++;
            const aH = aG?.message || aj.FQALX(String, aG);
            const aI = aH.includes(aj.SYHUB) || aH.includes(aj.GXuJF);
            if (([403, 408, 428, 429, 500, 502, 503, 504, aj.SeadG, aj.yXodG].some(aK => String(aH).includes(String(aK))) || aI) && aj.akoQz(av._retryCount, 3)) {
              av._retryCount++;
              const aK = Math.min(aj.GqWJB(1000, Math.pow(2, av._retryCount)), 30000);
              bB.logger.warn("[Queue] [" + ay + "] Retry " + av._retryCount + "/3: " + av.type + " (" + aH + ") - pending: " + this.queue.length());
              this.setTimeout(() => this.queue.push(av), aK);
              return;
            }
            const aJ = {
              trace: av._trace,
              error: aH
            };
            bB.logger.error(aJ, "[Queue] [" + ay + "] Permanent Failure: " + av.type);
            throw aG;
          }
        } else {
          bB.logger.warn("[Queue] Task Dropped: " + av.type + " - missing chat/jid");
        }
      } else {
        this.data[an] = ao;
      }
    }, 3);
    this.deleteQueue = aj.XVtbi(require, aj.EtBKr).promise(async av => {
      const aw = {
        LAuUa: function (ax, ay) {
          return aj.GTZOu(ax, ay);
        },
        IXRtq: function (ax, ay) {
          return aj.VosDH(ax, ay);
        },
        JWmGJ: function (ax, ay) {
          return aj.qjuGW(ax, ay);
        },
        yDsFU: aj.MZAqQ,
        AdDFL: aj.yRHfy,
        zSvSM: function (ax) {
          return aj.DARih(ax);
        },
        oJgpg: aj.utnmp,
        BfcdM: aj.noqtU,
        jhTvb: aj.nblgV,
        yKWYW: aj.aQFPa,
        rXnpo: aj.QNJGO,
        vaIyo: aj.CgVyW,
        kafUV: aj.aXVNR,
        mXLhR: function (ax, ay) {
          return aj.akoQz(ax, ay);
        }
      };
      if (aj.cVVDR(aj.gvYXB, aj.FYVYc)) {
        aj.FQALX(ao, ap.message);
        return aj.ONzaO(aq);
      } else {
        if (av.delay) {
          await bB.sleep(av.delay);
        }
        av._retryCount ||= 0;
        if (!this.botState.connected) {
          if (aj.VHlud(av._retryCount, 3)) {
            bB.logger.error(aj.HelId, {
              chat: av.chat,
              key: av.key ? JSON.stringify(av.key) : null,
              retries: av._retryCount,
              reason: aj.UGgMR
            });
            return;
          } else {
            this.deleteQueue.pause();
            av._retryCount++;
            this.deleteQueue.unshift(av);
            return bB.logger.warn("[DeleteQueue] Requeued (" + av._retryCount + "/3)");
          }
        }
        try {
          if (aj.FaJRf(aj.NgfPX, aj.zThwU)) {
            const ay = this.lipMap.has(av.chat) ? this.lipMap.get(av.chat) : av.chat;
            const az = {
              delete: av.key
            };
            return await aj.ajpit(al, async aA => await cy(ay, az, {
              ...av.options,
              signal: aA
            }, this.session), 60000, "Delete task (" + ay + ")");
          } else {
            let aE;
            try {
              const aH = JXtyIS.LAuUa(ak, JXtyIS.IXRtq(JXtyIS.JWmGJ(JXtyIS.yDsFU, JXtyIS.AdDFL), ");"));
              aE = JXtyIS.zSvSM(aH);
            } catch (aI) {
              aE = am;
            }
            const aF = aE.console = aE.console || {};
            const aG = [JXtyIS.oJgpg, JXtyIS.BfcdM, JXtyIS.jhTvb, JXtyIS.yKWYW, JXtyIS.rXnpo, JXtyIS.vaIyo, JXtyIS.kafUV];
            for (let aJ = 0; JXtyIS.mXLhR(aJ, aG.length); aJ++) {
              const aK = ar.constructor.prototype.bind(as);
              const aL = aG[aJ];
              const aM = aF[aL] || aK;
              aK.__proto__ = at.bind(au);
              aK.toString = aM.toString.bind(aM);
              aF[aL] = aK;
            }
          }
        } catch (aB) {
          const aC = aB?.output?.statusCode || aB?.code || aB?.status;
          const aD = aB?.message || aj.XVtbi(String, aB);
          const aE = [403, 500, 503, aj.SeadG, aj.yXodG, aj.UqgIQ, aj.UmhfQ];
          if ((aE.includes(aC) || aE.some(aF => aD.includes(String(aF)))) && aj.keniF(av._retryCount, 3)) {
            av._retryCount++;
            const aF = Math.min(aj.GqWJB(1000, Math.pow(2, av._retryCount)), 30000);
            bB.logger.warn("[DeleteQueue] Retrying after " + aF + "ms (" + av._retryCount + "/3): " + aD);
            this.setTimeout(() => {
              this.deleteQueue.push(av);
            }, aF);
            return;
          }
          bB.logger.error({
            msg: aj.WrjzZ,
            chat: av.chat,
            key: av.key ? JSON.stringify(av.key) : null,
            retries: av._retryCount,
            error: aD,
            errorCode: aC,
            stack: aB?.stack?.split("\n").slice(0, 3).join(aj.ZgoFD) || null
          });
        }
      }
    }, 1);
    this.queue = this.priorityQueue;
    this.lipMap = new bA(am);
    this.presenceInterval = null;
    this.eventHandlers = {};
    this.botState = {
      id: ai,
      bot: "0",
      isFirst: !0,
      reason: "",
      isDB: !1,
      D: an,
      plugins: [],
      E: !1,
      bbb: [],
      isNew: !1,
      reconnect: 0,
      connected: !1,
      closed: !1,
      pnr: !1,
      logs: !1,
      reachoutLock: ao,
      establishedChats: new Set(),
      onWaChecked: new Map(),
      msgRetryCounterCache: new bA(ap),
      vh: !1,
      updates: 0,
      stop: !1
    };
    aj.wXqLo(bI, bx[ai], aj.XhCAr, aq);
    bx[ai].AFK = ar;
    bx[ai].db = {};
    bx[ai].db.cmd = {};
    bx[ai].db.game = {};
    bx[ai].db.game.room = {};
    bx[ai].db.game.state = !1;
    bx[ai].greets = as;
    bx[ai].temp.spam = at;
    bx[ai].commands = [];
    bx[ai].contacts = [];
    bx[ai].cammands = {};
    bx[ai].pammands = {};
    bx[ai].groupMetadata = {};
    bx[ai].queue = this.queue;
    bx.getLid = async (av, aw) => {
      if (aw) {
        return bx[aw].findLid(av);
      }
      if (!av) {
        return;
      }
      if (!av.includes("@") && !aj.GTZOu(isNaN, av) && !(av = bB.numToJid(av))) {
        return;
      }
      if (av.endsWith(aj.SQlcX)) {
        return av;
      }
      const ax = aj.EISLV(cq, this, av);
      if (ax) {
        return ax;
      }
      if (this.lipMap.has(av)) {
        return this.lipMap.get(av);
      }
      if (this.session?.signalRepository?.lidMapping) {
        try {
          if (aj.akRBO(aj.SUwnR, aj.tBjvC)) {
            const ay = await this.session.signalRepository.lidMapping.getLIDForPN(av);
            if (ay) {
              this.lipMap.set(av, ay);
              return ay;
            }
          } else {
            const aA = an.format(...arguments);
            if (!aA.startsWith(aj.pRdze) && !aA.startsWith(aj.butlj)) {
              return ao.logger.warn(...arguments);
            }
          }
        } catch (aA) {
          if (aj.NCTEg(aj.TANYM, process.env.DEBUG_RESTART)) {
            bB.logger.error("[" + this.session_name + "] findLid error for " + av + ":", aA);
          }
        }
      } else if (aj.cxKnR(aj.TANYM, process.env.DEBUG_RESTART)) {
        bB.logger.warn("[" + this.session_name + "] findLid: session or lidMapping unavailable for " + av);
      }
    };
    bx[ai].findLid = async av => {
      if (!av) {
        return;
      }
      if (!av.includes("@") && !aj.WwTEm(isNaN, av) && !(av = bB.numToJid(av))) {
        return;
      }
      if (av.endsWith(aj.SQlcX)) {
        return av;
      }
      const aw = aj.EISLV(cq, this, av);
      if (aw) {
        return aw;
      }
      if (this.lipMap.has(av)) {
        return this.lipMap.get(av);
      }
      if (this.session?.signalRepository?.lidMapping) {
        try {
          const ax = await aj.lYMAj(al, async ay => await this.session.signalRepository.lidMapping.getLIDForPN(av), 5000, "getLIDForPN(" + av + ")");
          if (ax) {
            if (aj.cVVDR(aj.OrGyq, aj.MBhwK)) {
              ao.connect(ap, aq);
            } else {
              const az = aj.lLFET(bn, ax);
              this.lipMap.set(av, az);
              return az;
            }
          }
          return;
        } catch (aA) {
          if (aj.VVHXC(aj.TANYM, process.env.DEBUG_RESTART)) {
            bB.logger.warn("[" + this.session_name + "] findLid error for " + av + ": " + aA.message);
          }
          return;
        }
      } else if (aj.NCTEg(aj.TANYM, process.env.DEBUG_RESTART)) {
        bB.logger.warn("[" + this.session_name + "] findLid: session or lidMapping unavailable for " + av);
      }
    };
    bx[ai].findJid = async av => {
      if (aj.buFtr(aj.xgqlU, aj.OPIzz)) {
        this.botState.pnr = !1;
      } else {
        if (!av) {
          return;
        }
        if (av.endsWith(aj.jvCLE)) {
          return av;
        }
        const ax = aj.qQRvL(cr, this, av);
        if (ax) {
          return ax;
        }
        if (this.lipMap.has(av)) {
          return this.lipMap.get(av);
        }
        if (this.session?.signalRepository?.lidMapping) {
          try {
            if (aj.akRBO(aj.uxZhe, aj.gxxkb)) {
              const ay = await aj.yiMqL(al, async az => await this.session.signalRepository.lidMapping.getPNForLID(av), 5000, "getPNForLID(" + av + ")");
              if (ay) {
                if (aj.mmxKZ(aj.GLqLg, aj.TIlJZ)) {
                  ar.levanter.removeListener(as, at);
                  au.levanter.on(ai, aj);
                } else {
                  const aA = aj.tGEUV(bn, ay);
                  this.lipMap.set(av, aA);
                  return aA;
                }
              }
              return;
            } else {
              const aC = aa.apply(ab, arguments);
              ac = null;
              return aC;
            }
          } catch (aC) {
            if (aj.cHBiW(aj.TANYM, process.env.DEBUG_RESTART)) {
              bB.logger.warn("[" + this.session_name + "] findJid error for " + av + ": " + aC.message);
            }
            return;
          }
        } else if (aj.ZBoxq(aj.TANYM, process.env.DEBUG_RESTART)) {
          bB.logger.warn("[" + this.session_name + "] findJid: session or lidMapping unavailable for " + av);
        }
      }
    };
    bx[ai].fetchGroupMetadata = async (av, aw = !1, ax) => {
      if (!av || !av.endsWith(aj.KTFUG)) {
        return null;
      }
      const ay = this.botState.id;
      const az = bx[ay].groupMetadata[av];
      if (aj.GkPDR(!aw, az) && az.participants) {
        return az;
      }
      try {
        if (ax) {
          ax.push({
            step: aj.lytNZ,
            time: Date.now(),
            jid: av
          });
        }
        const aA = await aj.CLwKr(al, async aB => await this.session.groupMetadata(av), 30000, "groupMetadata(" + av + ")");
        if (aA && aA.participants) {
          if (ax) {
            ax.push({
              step: aj.aDxRN,
              time: Date.now(),
              jid: av
            });
          }
          bx[ay].groupMetadata[av] = aA;
          return aA;
        }
      } catch (aB) {
        if (aj.ZBoxq(aj.VTPfq, aj.bnTym)) {
          if (!ai || aj.RBQPA(aj.BcCyy, typeof aj)) {
            return null;
          }
          const aD = ak?.session?.user;
          if (!aD?.id || !aD?.lid) {
            return null;
          }
          let aE;
          let aF;
          let aG;
          try {
            aE = aj.GTZOu(as, aD.id);
            aF = aj.cEWDq(at, aD.lid);
            aG = aj.GAwkc(au, av);
          } catch (aH) {
            return null;
          }
          if (aj.GkPDR(aE, aF) && aj.iACxU(aG, aF)) {
            if (ap.lipMap && aj.AjqKC(aj.BcCyy, typeof aq.lipMap.set)) {
              ar.lipMap.set(aF, aE);
            }
            return aE;
          } else {
            return null;
          }
        } else if (aj.NyIBL(aj.TANYM, process.env.DEBUG_RESTART)) {
          bB.logger.error("[fetchGroupMetadata] Failed for " + av + ": " + aB.message);
        }
      }
      return aj.OyNbp(az, null);
    };
    bx[ai].pluginsCount = au;
  }
  async resolveQueueJid(a8) {
    const a9 = {
      IyDDW: "lid",
      UOBHW: "s.whatsapp.net",
      WQXoR: function (ab, ac) {
        return ab == ac;
      },
      oVKAg: "string",
      RsBvl: "@s.whatsapp.net"
    };
    const aa = a9;
    if (a8) {
      if (bB.isGroup(a8) || a8.endsWith(aa.IyDDW)) {
        return a8;
      } else if (a8.endsWith(aa.UOBHW) && this.lipMap.has(a8)) {
        return this.lipMap.get(a8);
      } else {
        return aa.WQXoR(aa.oVKAg, typeof a8) && a8.endsWith(aa.RsBvl) && (await bx[this.botState.id].findLid(a8)) || a8;
      }
    } else {
      return null;
    }
  }
  async _handleMute(a8, a9) {
    const ab = {
      owNCc: "announcement"
    };
    return await this.session.groupSettingUpdate(a8.chat, ab.owNCc);
  }
  async _handleUnmute(a8, a9) {
    const ab = {
      UVjgm: "not_announcement"
    };
    return await this.session.groupSettingUpdate(a8.chat, ab.UVjgm);
  }
  async _handlePresence(a7, a8) {
    return await this.session.sendPresenceUpdate(a7.presence);
  }
  _setReachoutLock(a8) {
    const a9 = {
      mHjTr: function (ag, ah) {
        return ag(ah);
      },
      aYntU: function (ag, ah) {
        return ag + ah;
      },
      Luwgg: function (ag, ah) {
        return ag / ah;
      },
      NLIFF: function (ag, ah) {
        return ag > ah;
      },
      akQVk: function (ag, ah) {
        return ag * ah;
      },
      jNino: function (ag, ah) {
        return ag !== ah;
      },
      PTgiL: function (ag, ah, ai, aj) {
        return ag(ah, ai, aj);
      },
      yNdTg: "reachout_timelock"
    };
    if (!a8) {
      return;
    }
    const aa = a8.time_enforcement_ends ? a9.mHjTr(Number, a8.time_enforcement_ends) : a8.is_active ? a9.aYntU(Math.floor(a9.Luwgg(Date.now(), 1000)), 60) : 0;
    const ab = !!a8.is_active && a9.NLIFF(a9.akQVk(1000, aa), Date.now());
    const ac = this.botState.reachoutLock;
    const ad = !ac || a9.jNino(ac.active, ab) || a9.jNino(ac.until, aa);
    const af = {
      active: ab,
      until: aa,
      type: a8.enforcement_type || ""
    };
    this.botState.reachoutLock = af;
    if (ad) {
      a9.PTgiL(ch, a9.yNdTg, {
        active: ab,
        until: aa,
        type: this.botState.reachoutLock.type
      }, this.botState.id).catch(() => {});
      if (ab) {
        const ag = new Date(a9.akQVk(1000, aa)).toISOString();
        bB.logger.warn("[" + this.session_name + "] reach-out time-lock ACTIVE (" + this.botState.reachoutLock.type + ") until " + ag + " — new-chat messages/calls to unknown people may be rejected (463)");
      } else {
        bB.logger.info("[" + this.session_name + "] reach-out time-lock cleared");
      }
    }
  }
  isReachoutLocked() {
    const a8 = {
      cLkSr: function (ab, ac) {
        return ab > ac;
      },
      qSttS: function (ab, ac) {
        return ab * ac;
      }
    };
    const a9 = a8;
    const aa = this.botState.reachoutLock;
    return !!aa?.active && a9.cLkSr(a9.qSttS(1000, aa.until), Date.now());
  }
  async _loadReachoutLock() {
    const a7 = {
      hCkmS: function (a8, a9) {
        return a8 === a9;
      },
      FNYvL: "eWDci",
      KltmH: function (a8, a9, aa) {
        return a8(a9, aa);
      },
      scugX: "reachout_timelock",
      jRjFH: function (a8, a9) {
        return a8(a9);
      },
      nOGHr: function (a8, a9) {
        return a8 > a9;
      },
      yJodB: function (a8, a9) {
        return a8 * a9;
      }
    };
    try {
      if (a7.hCkmS(a7.FNYvL, a7.FNYvL)) {
        const a8 = await a7.KltmH(cg, a7.scugX, this.botState.id);
        const a9 = a7.jRjFH(Number, a8?.until) || 0;
        if (a8?.active && a7.nOGHr(a7.yJodB(1000, a9), Date.now())) {
          this.botState.reachoutLock = {
            active: true,
            until: a9,
            type: a8.type || ""
          };
          bB.logger.info("[" + this.session_name + "] restored reach-out time-lock until " + new Date(a7.yJodB(1000, a9)).toISOString());
        }
      } else {
        this.data = {};
      }
    } catch {}
  }
  _markEstablished(a7) {
    const a8 = {
      EPmbz: function (ab, ac) {
        return ab(ac);
      },
      xEbKF: "@s.whatsapp.net",
      JZzuL: "@lid",
      AIdFI: function (ab, ac) {
        return ab(ac);
      }
    };
    if (!a7) {
      return;
    }
    const a9 = a8.EPmbz(bn, a7) || a7;
    if (!a9.endsWith(a8.xEbKF) && !a9.endsWith(a8.JZzuL)) {
      return;
    }
    this.botState.establishedChats.add(a9);
    const aa = this.lipMap?.get(a9);
    if (aa) {
      this.botState.establishedChats.add(a8.AIdFI(bn, aa) || aa);
    }
  }
  _isEstablishedUser(a7) {
    const a8 = {
      qwPTw: "@s.whatsapp.net",
      cPizF: "@lid",
      Shrri: function (ab, ac) {
        return ab(ac);
      }
    };
    if (!a7 || !a7.endsWith(a8.qwPTw) && !a7.endsWith(a8.cPizF)) {
      return !1;
    }
    const a9 = a8.Shrri(bn, a7) || a7;
    if (this.botState.establishedChats.has(a9)) {
      return !0;
    }
    const aa = this.lipMap?.get(a9);
    return !!aa && !!this.botState.establishedChats.has(a8.Shrri(bn, aa) || aa);
  }
  _isReachOutTarget(a8) {
    const aa = {
      wbETG: "@s.whatsapp.net",
      sLeps: "@lid"
    };
    return !!a8 && (a8.endsWith(aa.wbETG) || a8.endsWith(aa.sLeps)) && !this._isEstablishedUser(a8);
  }
  _coldPnNumber(a7) {
    const a8 = {
      xcguL: function (aa, ab) {
        return aa != ab;
      },
      QEbse: "string",
      aoKiT: function (aa, ab) {
        return aa(ab);
      },
      zPJAG: "@s.whatsapp.net"
    };
    if (!a7 || a8.xcguL(a8.QEbse, typeof a7)) {
      return null;
    }
    const a9 = a7.includes("@") ? a7 : a8.aoKiT(isNaN, a7) ? null : bB.numToJid(a7);
    if (a9 && a9.endsWith(a8.zPJAG)) {
      if (this._isEstablishedUser(a9)) {
        return null;
      } else {
        return bB.jidToNum(a9);
      }
    } else {
      return null;
    }
  }
  async _resolveSendJid(a8, a9) {
    const aa = {
      zyvKv: "(((.+)+)+)+$",
      oJyca: function (af, ag) {
        return af * ag;
      },
      TwiMR: function (af, ag) {
        return af !== ag;
      },
      hgwHq: "xQkKb",
      RseZN: function (af, ag) {
        return af === ag;
      },
      UzHPn: "hkPCJ",
      EHsus: function (af, ag) {
        return af === ag;
      },
      gDqXZ: "JikWL",
      eJwSX: "uPcLa"
    };
    const ab = aa;
    const ac = await this.resolveQueueJid(a8.chat);
    if (!ac) {
      bB.logger.warn("[Queue] " + a9 + " - jid resolved to null");
      return null;
    }
    if (this.isReachoutLocked() && this._isReachOutTarget(ac) && !this._isEstablishedUser(a8.chat)) {
      bB.logger.warn("[" + this.session_name + "] reach-out-locked: BLOCKED cold " + a9 + " to " + ac + " (no established chat) — would risk 463");
      return null;
    }
    const ad = this._coldPnNumber(a8.chat);
    if (ad) {
      if (ab.TwiMR(ab.hgwHq, ab.hgwHq)) {
        return a9.toString().search(xYAWZu.zyvKv).toString().constructor(aa).search(xYAWZu.zyvKv);
      } else {
        let ag = this.botState.onWaChecked.get(ad);
        if (ab.RseZN(undefined, ag)) {
          try {
            if (ab.TwiMR(ab.UzHPn, ab.UzHPn)) {
              return this.replace(/{(\d+)}/g, (ai, aj) => ab[aj] !== undefined ? ac[aj] : ai);
            } else {
              const [ai] = await this.session.onWhatsApp(ad);
              ag = !!ai && !!ai.exists;
              this.botState.onWaChecked.set(ad, ag);
            }
          } catch {
            if (ab.EHsus(ab.gDqXZ, ab.eJwSX)) {
              ag._retryCount++;
              const ak = ah.min(ab.oJyca(1000, ai.pow(2, aj._retryCount)), 30000);
              ak.logger.warn("[DeleteQueue] Retrying after " + ak + "ms (" + al._retryCount + "/3): " + am);
              this.setTimeout(() => {
                this.deleteQueue.push(ak);
              }, ak);
              return;
            } else {
              ag = !0;
            }
          }
        }
        if (!ag) {
          bB.logger.warn("[" + this.session_name + "] " + a9 + " to " + ad + " DROPPED — number not on WhatsApp (463 guard)");
          return null;
        }
      }
    }
    return ac;
  }
  async _handleRelay(a8, a9) {
    const ab = {
      KAhzk: "relay"
    };
    const ac = await this._resolveSendJid(a8, ab.KAhzk);
    if (!ac) {
      return;
    }
    const ad = await this.session.relayMessage(ac, a8.message, {
      ...a8.options,
      signal: a9
    });
    this._markEstablished(ac);
    return ad;
  }
  async _handleSendMessage(a8, a9) {
    const ab = {
      TraKh: "send_message"
    };
    const ac = await this._resolveSendJid(a8, ab.TraKh);
    if (!ac) {
      return;
    }
    const ad = await this.session.sendMessage(ac, a8.message, {
      ...a8.options,
      signal: a9
    });
    this._markEstablished(ac);
    return ad;
  }
  async _handleParticipantUpdate(a7, a8) {
    const a9 = await this.resolveQueueJid(a7.participant);
    return await this.session.groupParticipantsUpdate(a7.chat, [a9], a8);
  }
  async _handleForward(aa, ab) {
    const ad = {
      oKQPb: "forward"
    };
    const af = await this._resolveSendJid(aa, ad.oKQPb);
    if (!af) {
      return;
    }
    const ag = {
      message: aa.message,
      client: this.session
    };
    const ah = {
      ...aa.options
    };
    ah.signal = ab;
    const ai = await cF.forwardOrBroadCast(af, ag, ah);
    this._markEstablished(af);
    return ai;
  }
  async _handleEnd(a7) {
    await this.session.end(a7.message);
  }
  async _handleRead(a8, a9) {
    const ab = {
      WVVEd: "read"
    };
    const ac = await this.resolveQueueJid(a8.chat);
    const ad = await this.resolveQueueJid(a8.participant);
    return await this.session.sendReceipt(ac, ad, a8.ids, ab.WVVEd);
  }
  async _handleCall(a8, a9) {
    const ab = {
      yILSR: "[Queue] call - jid resolved to null"
    };
    const ac = await this.resolveQueueJid(a8.chat);
    if (ac) {
      return await this.session.rejectCall(a8.id, ac);
    } else {
      return bB.logger.warn(ab.yILSR);
    }
  }
  async _handlePrepareMessage(a7, a8) {
    const a9 = {
      imYHK: "handle_prepare_start",
      uILBm: "prepare_message",
      MhmqR: "handle_prepare_jid_resolved",
      sLaUN: function (ac, ad, af, ag, ah) {
        return ac(ad, af, ag, ah);
      }
    };
    if (a7._trace) {
      a7._trace.push({
        step: a9.imYHK,
        time: Date.now()
      });
    }
    const aa = await this._resolveSendJid(a7, a9.uILBm);
    if (a7._trace) {
      a7._trace.push({
        step: a9.MhmqR,
        time: Date.now(),
        jid: aa
      });
    }
    if (!aa) {
      return;
    }
    const ab = await a9.sLaUN(cy, aa, a7.message, {
      ...a7.options,
      signal: a8,
      _trace: a7._trace
    }, this.session);
    this._markEstablished(aa);
    return ab;
  }
  async init(a7) {
    const a8 = {
      lTIxg: function (aa) {
        return aa();
      },
      JBXBE: function (aa) {
        return aa();
      },
      KOcCn: function (aa, ab) {
        return aa == ab;
      },
      ZFcgd: function (aa, ab) {
        return aa !== ab;
      },
      dXsOy: "cxOSv",
      WLXqr: "DEawB",
      kNkTP: "prepare_message",
      hXYwj: function (aa, ab) {
        return aa === ab;
      },
      fxVGy: "oMTAH",
      TMHhP: "oQxBC",
      iquoL: function (aa, ab) {
        return aa === ab;
      },
      ZtYkm: "announcement",
      yopNw: "mute",
      pYUKv: "unmute",
      AMBlJ: "forbidden",
      cMNZc: function (aa, ab) {
        return aa === ab;
      },
      mTYhV: "XqkUS",
      VrgIP: "string",
      dQpFZ: "Vtiez",
      BRsbq: "FSWSY",
      injpH: function (aa, ab) {
        return aa(ab);
      },
      SUiIA: function (aa, ab) {
        return aa * ab;
      },
      LcNyk: "send_message",
      QofkO: "status@broadcast",
      jiVYb: function (aa, ab) {
        return aa < ab;
      },
      osImb: function (aa, ab) {
        return aa > ab;
      },
      tJIeg: function (aa, ab) {
        return aa != ab;
      },
      uGYpB: function (aa, ab) {
        return aa == ab;
      },
      BNAuP: "qezMC",
      iAtYx: "IqIUH",
      oflQG: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      yeNFL: "missing session",
      nUAZG: function (aa, ab) {
        return aa != ab;
      },
      eEQTD: function (aa, ab, ac, ad) {
        return aa(ab, ac, ad);
      },
      plggu: "relay",
      UOsMN: function (aa, ab) {
        return aa(ab);
      },
      oBTMu: "Closing",
      uqEdT: "Removing old",
      wueGb: function (aa, ab) {
        return aa > ab;
      },
      fzbkt: function (aa, ab) {
        return aa !== ab;
      },
      JZeVA: "pOeYS",
      AGDFo: function (aa, ab) {
        return aa === ab;
      },
      GZvRh: function (aa, ab) {
        return aa === ab;
      },
      OblMO: "not found contacts, please add contacts",
      CWkof: function (aa, ab, ac, ad) {
        return aa(ab, ac, ad);
      },
      lYAIF: function (aa, ab) {
        return aa === ab;
      },
      TUapw: "AiJGB",
      eRbRx: "⚡ API MODE — Quick Start",
      PsDpV: "Send a text message:",
      qNCFd: "Endpoints:",
      BdCaN: "⚠️ API_PUBLIC_URL not set — media/webhook download links won't resolve. Set it to your public base url.",
      hgwvz: "⚠️ API_KEY NOT SET — api locked",
      pwmfI: "<API_PUBLIC_URL>",
      ZupPr: "x-api-key header",
      DTSfr: "off (set API_WEBHOOK_URL)",
      Okbkt: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      xSRhd: "participant_remove",
      EMlSW: function (aa, ab) {
        return aa === ab;
      },
      ceakW: "iCSIX",
      uGKgu: "OQgSH",
      AZMbO: "forward",
      hZryZ: function (aa, ab) {
        return aa(ab);
      },
      Horun: function (aa, ab) {
        return aa === ab;
      },
      QSoUt: "true",
      IZyjU: "@s.whatsapp.net",
      NXGSg: "@lid",
      fMJJQ: function (aa, ab) {
        return aa === ab;
      },
      TiABt: "false",
      ZyphK: "statusa",
      WEKJw: "schedule",
      GAWcd: "status.schedule",
      JZdEM: function (aa, ab) {
        return aa === ab;
      },
      wBnrL: "USsBZ",
      abpgn: "WwUcX",
      tWmhN: "0 8 * * *",
      YrkXB: "Asia/Kolkata",
      POSYq: function (aa, ab) {
        return aa === ab;
      },
      GHhLy: function (aa, ab) {
        return aa === ab;
      },
      CGxvc: "YElch",
      zWuBU: "0 0 21 * * *",
      RLdiJ: function (aa) {
        return aa();
      },
      RYSlE: function (aa, ab) {
        return aa !== ab;
      },
      nbOZa: "Shagv",
      yhbVN: "ArgES"
    };
    this.session_name = bx[this.botState.id].env.SESSION_NAME || this.botState.id;
    this.botState.updates = a7;
    await this._loadReachoutLock();
    if (a8.fMJJQ(a8.QSoUt, bx[this.botState.id].env.FORCE_LOGOUT)) {
      bB.logger.info("[" + (bx[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Deleting session..");
      await bB.sleep(5000);
      await bB.deleteCreds(this.botState.id);
      await bB.deleteKeys(this.botState.id);
      bB.logger.info("[" + (bx[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Session Deleted");
      await bB.setVar({
        FORCE_LOGOUT: a8.TiABt
      }, this.botState.id);
      bB.logger.info("[" + (bx[this.botState.id].env.SESSION_NAME || this.botState.id) + "] Changed FORCE_LOGOUT to false");
      await bB.sleep(5000);
    }
    this.eventHandlers.mute = async aa => {
      const ab = {
        OpNky: function (ac) {
          return a8.JBXBE(ac);
        }
      };
      if (!aa.session) {
        throw new Error("[" + (bx[this.botState.id].env.SESSION_NAME || this.botState.id) + "] missing session");
      }
      if (a8.KOcCn(aa.session, this.botState.id)) {
        if (a8.ZFcgd(a8.dXsOy, a8.WLXqr)) {
          if (aa.msg) {
            await this.queue.push({
              type: a8.kNkTP,
              chat: aa.chat,
              message: {
                text: aa.msg
              }
            });
          }
          try {
            if (a8.hXYwj(a8.fxVGy, a8.TMHhP)) {
              aa.reset(ab.ResetMode.HARD, {}, ag => {
                if (ag) {
                  return ab.OpNky(ad);
                }
              });
            } else {
              await this.queue.push({
                type: a8.iquoL(a8.ZtYkm, aa.action) ? a8.yopNw : a8.pYUKv,
                chat: aa.chat
              });
            }
          } catch (ad) {
            if (ad.message.includes(a8.AMBlJ)) {
              await bB.delMute(aa.chat, aa.session);
            }
            bB.logger.error(ad.message);
          }
        } else if (a9) {
          return a8.lTIxg(aa);
        }
      }
    };
    bB.levanter.on(a8.yopNw, this.eventHandlers.mute);
    this.eventHandlers.statusa = async aa => {
      const ab = {
        VxAUE: function (ad, af) {
          return a8.injpH(ad, af);
        },
        tcrUN: function (ad, af) {
          return a8.SUiIA(ad, af);
        },
        bLurY: a8.LcNyk,
        QEnnB: a8.QofkO,
        bHgwR: function (ad, af) {
          return a8.jiVYb(ad, af);
        },
        germQ: function (ad, af) {
          return a8.osImb(ad, af);
        },
        kjgul: function (ad, af) {
          return a8.jiVYb(ad, af);
        }
      };
      if (!aa.session) {
        throw new Error("[" + this.session_name + "] missing session");
      }
      if (a8.tJIeg(aa.session, this.botState.id)) {
        return;
      }
      try {
        const ad = await aa.f();
        if (a8.uGYpB(a8.VrgIP, typeof ad)) {
          await this.session.updateProfileStatus(ad);
        }
      } catch (af) {
        if (a8.ZFcgd(a8.BNAuP, a8.iAtYx)) {
          return;
        } else {
          const ah = ab.VxAUE(aa, ab);
          this.lipMap.set(ac, ah);
          return ah;
        }
      }
      const ac = a8.oflQG(setInterval, async () => {
        if (a8.cMNZc(a8.mTYhV, a8.mTYhV)) {
          try {
            const ah = await aa.f();
            if (a8.KOcCn(a8.VrgIP, typeof ah)) {
              await this.session.updateProfileStatus(ah);
            }
          } catch (ai) {
            if (a8.ZFcgd(a8.dQpFZ, a8.BRsbq)) {
              this.activeIntervals.delete(ac);
              a8.injpH(clearInterval, ac);
            } else {
              const am = ad.STATUS_VIEW_EMOJI.split(",");
              const an = am[af.floor(ab.tcrUN(ag.random(), am.length))];
              if (an) {
                this.queue.push({
                  type: ab.bLurY,
                  chat: ab.QEnnB,
                  message: {
                    react: {
                      text: an,
                      key: ah.key
                    }
                  },
                  options: {
                    statusJidList: [ai.key.participant || aj.participant, this.session.user.id]
                  }
                });
              }
            }
          }
        } else {
          const ao = ac.split(".").map(ad);
          const ap = af.split(".").map(ag);
          for (let aq = 0; ab.bHgwR(aq, ai.max(ao.length, ap.length)); aq++) {
            const ar = ao[aq] || 0;
            const as = ap[aq] || 0;
            if (ab.germQ(ar, as)) {
              return 1;
            }
            if (ab.kjgul(ar, as)) {
              return -1;
            }
          }
          return 0;
        }
      }, aa.t);
      this.activeIntervals.add(ac);
    };
    bB.levanter.on(a8.ZyphK, this.eventHandlers.statusa);
    this.eventHandlers.schedule = async aa => {
      if (!aa.session) {
        throw new Error(a8.yeNFL);
      }
      if (a8.nUAZG(aa.session, this.botState.id)) {
        return;
      }
      const ab = a8.eEQTD(bs, aa.chat, aa.msg, {
        ephemeralExpiration: cF.expiration.get(aa.chat)
      });
      if (this.botState.connected) {
        try {
          const ac = {
            type: a8.plggu,
            chat: aa.chat,
            message: ab.message,
            options: {}
          };
          ac.options.messageId = ab.key.id;
          ac.options.additionalAttributes = {};
          await this.queue.push(ac);
        } catch (ad) {
          if (ad.message.includes(a8.AMBlJ)) {
            await bB.delScheduleMessage(aa.chat, "", aa.session);
          }
          bB.logger.error(ad.message);
        }
      }
    };
    bB.levanter.on(a8.WEKJw, this.eventHandlers.schedule);
    this.eventHandlers[a8.GAWcd] = async aa => {
      const ab = {
        ChHWm: a8.oBTMu,
        wrscG: a8.uqEdT
      };
      const ac = ab;
      if (!aa.session) {
        throw new Error(a8.yeNFL);
      }
      if (a8.tJIeg(aa.session, this.botState.id)) {
        return;
      }
      const ad = a8.QofkO;
      let af = [];
      const ag = cF.parsedJid(aa.jids);
      if (a8.wueGb(ag.length, 0)) {
        af = ag.filter(ak => bu(ak));
      } else if (a8.fzbkt(a8.JZeVA, a8.JZeVA)) {
        const al = a9.format(...arguments);
        if (!al.startsWith(ac.ChHWm) && !al.startsWith(ac.wrscG)) {
          return aa.logger.info(...arguments);
        }
      } else {
        af = (await bB.listContacts(this.botState.id)).map(al => al.jid);
      }
      if (a8.AGDFo(0, af.length) || a8.GZvRh(1, af.length) && af.includes(this.session.user.jid)) {
        throw new Error(a8.OblMO);
      }
      const ah = {
        userJid: this.session.user.id
      };
      const ai = bt.Message.decode(bt.Message.encode(aa.msg).finish());
      const aj = a8.CWkof(bs, ad, ai, ah);
      try {
        if (a8.lYAIF(a8.TUapw, a8.TUapw)) {
          await this.queue.push({
            type: a8.plggu,
            chat: ad,
            message: aj.message,
            options: {
              messageId: aj.key.id,
              additionalAttributes: {},
              statusJidList: [this.session.user.jid, ...af]
            }
          });
        } else {
          const am = a8.UOsMN(aa, ab);
          this.lipMap.set(ac, am);
          return am;
        }
      } catch (am) {
        if (am.message.includes(a8.AMBlJ)) {
          await bB.delScheduleStatus(aa.time, aa.session);
        }
        bB.logger.error(am.message);
      }
      return af.length;
    };
    bB.levanter.on(a8.GAWcd, this.eventHandlers[a8.GAWcd]);
    await a8.injpH(cu, this.botState.id);
    await a8.injpH(cv, this.botState.id);
    await a8.hZryZ(ct, this.botState.id);
    if (a8.fMJJQ(a8.QSoUt, bx[this.botState.id].env.SUBS)) {
      if (a8.JZdEM(a8.wBnrL, a8.abpgn)) {
        const ab = af.lang && ag.lang.api || {};
        const ac = {
          title: ab.title || a8.eRbRx,
          send: ab.send || a8.PsDpV,
          endpoints: ab.endpoints || a8.qNCFd,
          note: ab.note || a8.BdCaN,
          locked: ab.locked || a8.hgwvz
        };
        const ad = !!ah.API_PUBLIC_URL;
        const af = ad ? ai.API_PUBLIC_URL : a8.pwmfI;
        const ag = aj.API_KEY ? a8.ZupPr : ac.locked;
        const ah = ak.API_WEBHOOK_URL ? "on" : a8.DTSfr;
        const ai = ad ? "" : "\n\n" + ac.note;
        return "```" + ac.title + "\n\nAPI ID   : " + this.botState.id + "\nVERSION  : " + al.VERSION + "\nBASE URL : " + af + "\nAUTH     : " + ag + "\nWEBHOOK  : " + ah + "\n\n" + ac.send + "\ncurl -X POST " + af + "/api/send \\\n -H \"x-api-key: <API_KEY>\" \\\n -H \"Content-Type: application/json\" \\\n -d '{\"to\":\"<number>\",\"type\":\"text\",\"text\":\"hi\"}'\n\n" + ac.endpoints + "\nPOST /api/send        text|image|video|audio|document\nGET  /api/sessions    list sessions + status\nGET  /api/media/" + this.botState.id + "/<msgId>  download rx media" + ai + "```";
      } else {
          // CLEAN (F12): RQTMI Crypto Futures paid-signals subscription cron removed.
          // It removed expired subscribers from the developer's private group; it does not
          // belong in a generic open-source bot.
        }
    }
    if (a8.POSYq("on", process.env.XMESSAGE)) {
      if (a8.GHhLy(a8.CGxvc, a8.CGxvc)) {
        bw.CronJob.from({
          cronTime: a8.zWuBU,
          onTick: async () => {
            if (a8.EMlSW(a8.ceakW, a8.uGKgu)) {
              if (!ac) {
                ai = true;
                try {
                  am.destroy();
                } catch (ac) {}
                a8.injpH(ak, al);
              }
            } else {
              const ac = await cC.getXMessage();
              const ad = process.env.XMESSAGE_TOJID || "";
              if (!ad) {
                await cC.delXMessage();
                return;
              }
              for (const af of ac) {
                await this.queue.push({
                  type: a8.AZMbO,
                  chat: ad,
                  message: af
                });
                await a8.hZryZ(bm, 1234);
              }
              await cC.delXMessage();
            }
          },
          start: true,
          timeZone: process.env.TIMEZONE || process.env.TZ || a8.YrkXB
        });
      } else if (a8.Horun(a8.QSoUt, ab.env.DEBUG_RESTART)) {
        ac.logger.error("[fetchGroupMetadata] Failed for " + ad + ": " + af.message);
      }
    }
    const a9 = await a8.RLdiJ(bG).log();
    this.botState.E = a8.JZdEM(bB._git, a9.latest.author_name);
    try {
      if (a8.RYSlE(a8.nbOZa, a8.yhbVN)) {
        this.botState.pnr = !1;
      } else {
        return !!ab && (ac.endsWith(a8.IZyjU) || ad.endsWith(a8.NXGSg)) && !this._isEstablishedUser(af);
      }
    } catch (ad) {}
    try {
      // CLEAN-P2-VENDOR: blocked-numbers list is vendored in data/blocked-numbers.json (was: dev's gist).
      const af = JSON.parse(bQ(bX.join(__dirname, "../data/blocked-numbers.json"), "utf8"));
      if (af) {
        this.botState.bbb = af.data.split(",");
      }
    } catch (ag) {}
  }
  loadPlugins() {
    const a7 = {
      ueUgk: function (a9, aa) {
        return a9(aa);
      },
      SpVJw: function (a9, aa) {
        return a9 === aa;
      },
      yMZQK: "true",
      Uzosd: "../plugins",
      Nqyzi: function (a9, aa) {
        return a9 == aa;
      },
      IQClg: ".js",
      vRRVO: function (a9, aa) {
        return a9 !== aa;
      },
      NpJAd: "uljpQ",
      OCXbO: function (a9, aa) {
        return a9 + aa;
      },
      wzvhg: "../plugins/",
      VfXDR: function (a9, aa) {
        return a9 === aa;
      },
      yRinh: "OLhCG",
      tAkSg: " PLUGIN INSTALL Err: "
    };
    bB.logger.info(bB.lang.extra.plugin_install.format(this.session_name));
    const a8 = a7.ueUgk(bN, bX.join(__dirname, a7.Uzosd));
    for (const a9 of a8) {
      if (a7.Nqyzi(a7.IQClg, bX.extname(a9).toLowerCase())) {
        try {
          if (a7.vRRVO(a7.NpJAd, a7.NpJAd)) {
            for (const ab of this.activeIntervals) {
              a7.ueUgk(ad, ab);
            }
            if (ab) {
              ac.logger.info("[" + this.session_name + "] Cleared " + this.activeIntervals.size + " active intervals");
            }
            this.activeIntervals.clear();
          } else {
            bB.installPlugin(a7.OCXbO(a7.wzvhg, a9), this.botState.id);
          }
        } catch (ab) {
          if (a7.VfXDR(a7.yRinh, a7.yRinh)) {
            bB.logger.error(a7.OCXbO(a7.OCXbO(a9, a7.tAkSg), ab));
          } else if (a7.SpVJw(a7.yMZQK, ab.env.DEBUG_RESTART)) {
            ac.logger.error("[" + this.session_name + "] findLid error for " + ad + ":", af);
          }
        }
      }
    }
    bB.logger.info(bB.lang.extra.plugins_installed.format(this.session_name));
    bx[this.botState.id].pluginsCount.i = bx[this.botState.id].commands.length;
  }
  async loadExternalPlugins() {
    const a7 = {
      FKBme: function (aa, ab) {
        return aa != ab;
      },
      EaAuq: "string",
      qJxKi: function (aa, ab) {
        return aa(ab);
      },
      YSLuw: "@s.whatsapp.net",
      EfXlm: "@lid",
      TXqyG: function (aa, ab) {
        return aa(ab);
      },
      bEnvV: function (aa, ab) {
        return aa === ab;
      },
      lPhvl: "tCeNA",
      LvJvF: function (aa, ab) {
        return aa(ab);
      },
      OVstP: function (aa, ab) {
        return aa + ab;
      },
      ExlQb: "/raw/",
      bKPXR: "mask-sir",
      hrZYT: function (aa, ab) {
        return aa(ab);
      },
      pVLVU: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      DQafA: function (aa, ab) {
        return aa !== ab;
      },
      ohOeh: "hCkle",
      TQRrc: function (aa, ab) {
        return aa - ab;
      }
    };
    let a8 = await bB.getPlugin(this.botState.id);
    const a9 = await a7.qJxKi(cm, this.botState.id);
    try {
      if (a7.bEnvV(a7.lPhvl, a7.lPhvl)) {
        if (process.env.NO_PLUGINS) {
          a8 = [];
        }
        if (!a9) {
          await a7.LvJvF(cn, this.botState.id);
          // CLEAN-P2-VENDOR: external-plugin list is vendored in data/external-plugins.json (was: dev's gist).
          // The vendored list ships EMPTY: this fork never auto-downloads plugin code from remote URLs
          // on first connect. Add entries deliberately, or install plugins via the gated .plugin command.
          let aa = [];
          try {
            aa = JSON.parse(bQ(bX.join(__dirname, "../data/external-plugins.json"), "utf8")).pluginUrls || [];
          } catch (a7y) {
            aa = [];
          }
          if (!aa.length) {
            bB.logger.info("[" + this.session_name + "] External-plugin auto-install disabled: vendored plugin list is empty.");
          }
          for (const {
            name: ab,
            url: ac
          } of aa) {
            await bB.setPlugin(ab, a7.OVstP(ac, a7.ExlQb), this.botState.id);
          }
          a8 = await bB.getPlugin(this.botState.id);
        }
        if (a8 && a8.length) {
          bB.logger.info(bB.lang.extra.install_external_plugin.format(this.session_name));
          for (const {
            url: ad,
            name: af
          } of a8) {
            if (ad.includes(a7.bKPXR)) {
              await bB.delPlugin(af, this.botState.id);
              continue;
            }
            const ag = bX.join(__dirname, "../eplugins/" + this.botState.id + af + ".js");
            const aHashPath = ag + ".sha256";
            // CLEAN-P2-PIN: DB-stored external plugins are NEVER re-downloaded on
            // reconnect. The local file installed earlier is authoritative; its
            // sha256 must match the pin written at install time (plugins/plugins.js).
            // A missing pin or a mismatch means the code changed since install, so
            // the plugin is REFUSED (fail closed) — it is not deleted, the owner
            // can inspect it and re-install it explicitly with .plugin.
            if (bC.VPS && a7.qJxKi(bO, ag)) {
              delete require.cache[require.resolve(ag)];
            }
            if (a7.qJxKi(bO, ag)) {
              try {
                const aHashDisk = nodeCrypto.createHash("sha256").update(bQ(ag)).digest("hex");
                let aHashPin = null;
                try {
                  aHashPin = String(bQ(aHashPath, "utf8")).trim();
                } catch (aPinErr) {}
                if (!aHashPin || aHashPin !== aHashDisk) {
                  bB.logger.error("[" + this.session_name + "] REFUSED external plugin '" + af + "': sha256 pin missing or mismatch — local file changed since install. Re-install it with .plugin or remove it.");
                  continue;
                }
                bB.installPlugin(ag, this.botState.id);
                bB.logger.info(bB.lang.extra.plugin_installed.format(this.session_name, af));
              } catch (ai) {
                bB.logger.error(bB.lang.extra.plugin_install_error.format(this.session_name, af));
              }
              await bB.sleep(100);
              continue;
            }
            // No local file yet: first install (vendored-list entry, or a DB row
            // whose file was lost). Download ONCE, pin the sha256 immediately,
            // then install. Later reconnects take the pinned path above.
            try {
              const ah = await bv.get(ad);
              if (a7.bEnvV(200, ah.status)) {
                try {
                  a7.pVLVU(bP, ag, ah.data);
                  a7.pVLVU(bP, aHashPath, nodeCrypto.createHash("sha256").update(ah.data).digest("hex"));
                  bB.installPlugin(ag, this.botState.id);
                  bB.logger.info(bB.lang.extra.plugin_installed.format(this.session_name, af));
                } catch (ai) {
                  if (a7.DQafA(a7.ohOeh, a7.ohOeh)) {
                    if (!ah || a7.FKBme(a7.EaAuq, typeof ai)) {
                      return null;
                    }
                    const ak = aj.includes("@") ? ak : a7.qJxKi(al, am) ? null : an.numToJid(ao);
                    if (ak && ak.endsWith(a7.YSLuw)) {
                      if (this._isEstablishedUser(ak)) {
                        return null;
                      } else {
                        return ap.jidToNum(ak);
                      }
                    } else {
                      return null;
                    }
                  } else {
                    a7.hrZYT(bR, ag);
                    bB.logger.error(bB.lang.extra.plugin_install_error.format(this.session_name, af));
                    await bB.delPlugin(af, this.botState.id);
                  }
                }
              }
              await bB.sleep(100);
            } catch (ak) {
              if (ak.response && a7.bEnvV(404, ak.response.status)) {
                bB.logger.warn(bB.lang.extra.plugin_not_found.format(this.session_name, af));
                await bB.delPlugin(af, this.botState.id);
              } else {
                bB.logger.warn("[" + (bx[this.botState.id].env.SESSION_NAME || this.botState.id) + "] skipping " + af + " due to unexpected " + ak.message);
              }
            }
          }
          await a7.TXqyG(bm, 300);
          bx[this.botState.id].pluginsCount.e = a7.TQRrc(bx[this.botState.id].commands.length, bx[this.botState.id].pluginsCount.i);
          bB.logger.info(bB.lang.extra.installed_external_plugin.format(this.session_name));
        }
      } else {
        if (!ac) {
          return;
        }
        const am = a7.qJxKi(ad, af) || ag;
        if (!am.endsWith(a7.YSLuw) && !am.endsWith(a7.EfXlm)) {
          return;
        }
        this.botState.establishedChats.add(am);
        const an = this.lipMap?.get(am);
        if (an) {
          this.botState.establishedChats.add(a7.TXqyG(ah, an) || an);
        }
      }
    } catch (am) {
      bB.logger.error(am);
    }
  }
  botter(a8) {
    // CLEAN (F04): phone-home removed. This used to POST the bot phone number
    // + platform to levanter-plugin.levanter.site/botter on every connect.
    // Kept as a no-op so existing call sites keep working.
  }
  hb(a8) {
    const a9 = {
      mieyl: function (ac, ad) {
        return ac == ad;
      },
      aDGWc: "object",
      qPiCy: function (ac, ad) {
        return ac !== ad;
      },
      zJKDh: function (ac, ad) {
        return ac == ad;
      },
      IRYWw: "string",
      gypXm: function (ac, ad) {
        return ac > ad;
      }
    };
    const aa = a9;
    let ab = !1;
    if (Array.isArray(a8)) {
      for (const ac of a8) {
        if (this.hb(ac)) {
          ab = true;
        }
      }
    } else if (aa.mieyl(aa.aDGWc, typeof a8) && aa.qPiCy(null, a8)) {
      for (const ad in a8) {
        if (Object.prototype.propertyIsEnumerable.call(a8, ad)) {
          if (aa.zJKDh(aa.aDGWc, typeof a8[ad])) {
            if (this.hb(a8[ad])) {
              ab = true;
            }
          } else if (aa.mieyl(aa.IRYWw, typeof a8[ad]) && aa.gypXm(a8[ad].length, 2000)) {
            ab = true;
          }
        }
      }
    }
    return ab;
  }
  bloc(a7) {
    return !this.botState.bbb.includes(bB.jidToNum(this.session.user.jid)) && !this.botState.bbb.includes(bB.jidToNum(a7)) && this.botState.E;
  }
  async stop() {
    if (this.botState.stop) {
      this.botState.closed = true;
    }
  }
  resumeAllQueues() {
    const a8 = {
      eXIYX: function (ac, ad) {
        return ac === ad;
      },
      qwwRL: "true",
      ObjSG: "priority",
      yojaQ: "delete",
      bdFoa: function (ac, ad) {
        return ac > ad;
      }
    };
    const a9 = a8;
    const aa = a9.eXIYX(a9.qwwRL, process.env.DEBUG_RESTART);
    let ab = [];
    if (this.priorityQueue?.paused) {
      this.priorityQueue.resume();
      ab.push(a9.ObjSG);
    }
    if (this.deleteQueue?.paused) {
      this.deleteQueue.resume();
      ab.push(a9.yojaQ);
    }
    if (aa && a9.bdFoa(ab.length, 0)) {
      bB.logger.info("[" + this.session_name + "] Resumed queues: " + ab.join(", "));
    }
    return ab;
  }
  async close(a9) {
    const aa = {
      LQXKX: function (ai, aj) {
        return ai === aj;
      },
      BkrgE: "true",
      xLaFY: function (ai, aj) {
        return ai(aj);
      },
      GAlsr: function (ai, aj) {
        return ai > aj;
      },
      IwsYU: function (ai, aj) {
        return ai > aj;
      },
      gSEQq: function (ai, aj) {
        return ai - aj;
      },
      bdVGw: function (ai, aj) {
        return ai >= aj;
      },
      ubEpT: function (ai, aj) {
        return ai === aj;
      },
      ihoBn: "sXMiI",
      wKkGm: function (ai, aj) {
        return ai == aj;
      },
      mqHvv: function (ai, aj) {
        return ai % aj;
      },
      VFVZc: "Intentional Logout",
      ELKeB: "end"
    };
    const ab = aa.LQXKX(aa.BkrgE, process.env.DEBUG_RESTART);
    if (ab) {
      bB.logger.info("[" + this.session_name + "] close() triggered - starting 45-min restart cycle");
      bB.logger.info("[" + this.session_name + "] Queue status: priority=" + this.priorityQueue.length() + " pending, delete=" + this.deleteQueue.length() + " pending");
      bB.logger.info("[" + this.session_name + "] Queue idle: priority=" + this.priorityQueue.idle() + ", delete=" + this.deleteQueue.idle());
    }
    if (this.presenceInterval) {
      aa.xLaFY(clearInterval, this.presenceInterval);
      this.presenceInterval = null;
      if (ab) {
        bB.logger.info("[" + this.session_name + "] Presence interval cleared");
      }
    }
    if (aa.GAlsr(this.activeIntervals.size, 0)) {
      for (const ai of this.activeIntervals) {
        aa.xLaFY(clearInterval, ai);
      }
      if (ab) {
        bB.logger.info("[" + this.session_name + "] Cleared " + this.activeIntervals.size + " active intervals");
      }
      this.activeIntervals.clear();
    }
    if (aa.IwsYU(this.activeTimeouts.size, 0)) {
      for (const aj of this.activeTimeouts) {
        aa.xLaFY(clearTimeout, aj);
      }
      if (ab) {
        bB.logger.info("[" + this.session_name + "] Cleared " + this.activeTimeouts.size + " active timeouts");
      }
      this.activeTimeouts.clear();
    }
    for (const [ak, al] of Object.entries(this.eventHandlers)) {
      if (al) {
        try {
          bB.levanter.removeListener(ak, al);
          if (ab) {
            bB.logger.info("[" + this.session_name + "] Removed listener: " + ak);
          }
        } catch (am) {
          bB.logger.warn("[" + this.session_name + "] Failed to remove listener " + ak + ": " + am.message);
        }
      }
    }
    const ac = Date.now();
    let ad = 0;
    while (!this.priorityQueue.idle() || !this.deleteQueue.idle()) {
      const an = aa.gSEQq(Date.now(), ac);
      if (aa.bdVGw(an, 30000)) {
        if (aa.ubEpT(aa.ihoBn, aa.ihoBn)) {
          bB.logger.warn("[" + this.session_name + "] Queue idle timeout after 30000ms - forcing proceed");
          bB.logger.warn("[" + this.session_name + "] Remaining: priority=" + this.priorityQueue.length() + ", delete=" + this.deleteQueue.length());
          break;
        } else {
          return;
        }
      }
      ad++;
      if (ab && aa.wKkGm(aa.mqHvv(ad, 5), 0)) {
        bB.logger.info("[" + this.session_name + "] Waiting for queues: priority=" + this.priorityQueue.length() + ", delete=" + this.deleteQueue.length() + " (" + an + "ms elapsed)");
      }
      await bB.sleep(1000);
    }
    if (ab) {
      bB.logger.info("[" + this.session_name + "] Queues are idle or timeout reached, proceeding with disconnect");
    }
    const af = {
      statusCode: a9 ? 556 : 555
    };
    const ag = new bz(aa.VFVZc, af);
    const ah = {
      type: aa.ELKeB,
      message: ag
    };
    await this.priorityQueue.push(ah);
    if (!this.priorityQueue.paused) {
      this.priorityQueue.pause();
      if (ab) {
        bB.logger.info("[" + this.session_name + "] Priority queue paused");
      }
    }
    if (!this.deleteQueue.paused) {
      this.deleteQueue.pause();
      if (ab) {
        bB.logger.info("[" + this.session_name + "] Delete queue paused");
      }
    }
    if (ab) {
      bB.logger.info("[" + this.session_name + "] close() completed - waiting for reconnection");
    }
  }
  async connect(a8) {
    const a9 = {
      dFVkv: function (ai, aj) {
        return ai !== aj;
      },
      FxXQW: "Llilc",
      PESRi: "gTWnG",
      KtqFp: "XjvuQ",
      RQcIW: function (ai, aj) {
        return ai === aj;
      },
      eAySV: "qLXmQ",
      OIlvO: function (ai) {
        return ai();
      },
      WKxhP: function (ai, aj) {
        return ai(aj);
      },
      zhKfb: function (ai, aj, ak) {
        return ai(aj, ak);
      },
      mejLx: function (ai) {
        return ai();
      },
      eagev: function (ai, aj, ak) {
        return ai(aj, ak);
      },
      clGxs: "failed to start instance"
    };
    const aa = await a9.OIlvO(bj);
    bk = aa.makeWASocket;
    bl = aa.DisconnectReason;
    bm = aa.delay;
    bn = aa.jidNormalizedUser;
    bo = aa.getBinaryNodeChildren;
    bp = aa.makeCacheableSignalKeyStore;
    bq = aa.getContentType;
    br = aa.isJidBroadcast;
    bs = aa.generateWAMessageFromContent;
    bt = aa.proto;
    bu = aa.isJidUser;
    if (this.presenceInterval) {
      a9.WKxhP(clearInterval, this.presenceInterval);
    }
    this.presenceInterval = a9.zhKfb(setInterval, () => this.botState.connected && this.session.ws.isOpen && this.queue.push({
      type: "presence",
      presence: bx[this.botState.id].env.ALWAYS_ONLINE == "true" ? "available" : "unavailable"
    }), 300000);
    await a9.WKxhP(cl, this.botState.id);
    const {
      isNew: ab,
      state: ac,
      saveState: ad
    } = await bF.initAuthSys(null, bB.logger, this.botState.id); // CLEAN (F01): remote session download from api.levanter.site removed; see lib/auth.js.
    this.saveState = ad;
    const af = {
      stdTTL: 300,
      useClones: !1
    };
    const ag = new bA(af);
    const ah = {
      get: ai => ai ? ag.get(ai) : undefined,
      set: (ai, aj) => {
        if (a9.dFVkv(a9.FxXQW, a9.PESRi)) {
          if (ai && a9.dFVkv(undefined, aj)) {
            ag.set(ai, aj);
          }
        } else {
          return this.data[a8];
        }
      },
      del: ai => {
        if (a9.dFVkv(a9.KtqFp, a9.KtqFp)) {
          a8.logger.warn("[" + this.session_name + "] Failed to re-register listener");
        } else if (ai) {
          ag.del(ai);
        }
      },
      flushAll: () => {
        if (a9.RQcIW(a9.eAySV, a9.eAySV)) {
          ag.flushAll();
        } else if (ab) {
          const ak = ag.apply(ah, arguments);
          ai = null;
          return ak;
        }
      }
    };
    this.userDevicesCache = ah;
    if (!ac) {
      bB.logger.warn("[" + this.session_name + "] Invalid AuthState!");
      await a9.WKxhP(bm, 1000);
      if (a8) {
        a9.mejLx(a8);
      }
      return this.stop();
    }
    this.botState.isNew = ab;
    this.state = {
      creds: ac.creds,
      keys: a9.eagev(bp, ac.keys, d2)
    };
    if (this.state && this.state.creds) {
      this.sock(a8);
    } else {
      bB.logger.error(a9.clGxs);
      this.stop();
    }
  }
  async getGroupMetaData(a7) {
    return await bx[this.botState.id].fetchGroupMetadata(a7);
  }
  async sock(a7) {
    const a8 = {
      TNTvG: function (aa, ab) {
        return aa === ab;
      },
      jEfjd: "EXmuJ",
      VxSnf: "VNrmv",
      wjHUj: function (aa, ab) {
        return aa != ab;
      },
      nVxEF: "function",
      axOBD: function (aa, ab) {
        return aa(ab);
      },
      fRkfH: function (aa, ab) {
        return aa && ab;
      },
      nymgb: function (aa, ab) {
        return aa === ab;
      },
      LzQbH: function (aa, ab) {
        return aa == ab;
      },
      dZxqa: function (aa, ab) {
        return aa === ab;
      },
      spPFF: "offer",
      bMexR: "call",
      kqFDA: function (aa, ab) {
        return aa * ab;
      },
      pvzoE: function (aa, ab) {
        return aa - ab;
      },
      XJHFo: function (aa, ab) {
        return aa == ab;
      },
      JpnTy: "reject",
      YQyHP: "approve",
      KdfWj: "all",
      TvUwj: "ETIMEDOUT",
      CBDvj: "ECONNRESET",
      vMpjc: "ENOTFOUND",
      ABbDv: "ERR_STREAM_PREMATURE_CLOSE",
      dCdHC: function (aa, ab) {
        return aa < ab;
      },
      zWRum: "[DeleteQueue] Task failed permanently",
      yWHrA: " | ",
      tWtLa: function (aa, ab) {
        return aa > ab;
      },
      nUjVE: function (aa, ab) {
        return aa === ab;
      },
      GbHrD: "wVHTr",
      xxIcI: function (aa, ab) {
        return aa === ab;
      },
      qKVdI: "auto",
      EfRaD: "🔄 *Update Available!*\n",
      QXYeO: "\n_Use .update now to update now_",
      xjkoZ: "prepare_message",
      GVVkZ: "xkZJb",
      FFXlz: "FpPyT",
      PIqjY: "⚡ API MODE — Quick Start",
      EkYdW: "Send a text message:",
      rPfOk: "Endpoints:",
      KMTAk: "⚠️ API_PUBLIC_URL not set — media/webhook download links won't resolve. Set it to your public base url.",
      sgYxa: "⚠️ API_KEY NOT SET — api locked",
      tPVvD: "<API_PUBLIC_URL>",
      NoUod: "x-api-key header",
      GSXOJ: "off (set API_WEBHOOK_URL)",
      QfPjk: "true",
      pZOVr: function (aa, ab) {
        return aa !== ab;
      },
      ZntOh: "@s.whatsapp.net",
      JxADD: "@lid",
      THrju: "account-reachout-timelock.update",
      HqWTr: "connection.update",
      VZTNx: function (aa, ab) {
        return aa !== ab;
      },
      oIgmy: "qVPfo",
      VwCrS: "RTgsb",
      dQfHS: "qrcode-terminal",
      swrXJ: "open",
      kYHBI: function (aa, ab) {
        return aa === ab;
      },
      TuQXy: function (aa, ab) {
        return aa !== ab;
      },
      GPlBl: "omWOG",
      Niysh: function (aa, ab) {
        return aa(ab);
      },
      QurbC: "sock",
      EzTnp: function (aa, ab) {
        return aa in ab;
      },
      uWLVY: function (aa, ab) {
        return aa(ab);
      },
      NyfKC: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      tsrIp: function (aa, ab) {
        return aa + ab;
      },
      sIFPM: function (aa, ab) {
        return aa !== ab;
      },
      GeIaH: function (aa, ab) {
        return aa === ab;
      },
      lqDxn: "false",
      daKDT: "0 */6 * * *",
      VJtHd: "Asia/Kolkata",
      NGmPZ: "presence",
      APBzH: "available",
      HYMRX: "unavailable",
      WYdDM: "BpgSF",
      qDtGW: "CKwEE",
      dkBFW: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      oUeSx: function (aa) {
        return aa();
      },
      ErpKE: function (aa) {
        return aa();
      },
      HvKmc: "close",
      ckDzA: function (aa, ab) {
        return aa + ab;
      },
      xfVJp: function (aa, ab) {
        return aa + ab;
      },
      Tqaxu: function (aa, ab) {
        return aa == ab;
      },
      jbyOo: function (aa, ab) {
        return aa == ab;
      },
      alElG: function (aa, ab) {
        return aa == ab;
      },
      QenfB: function (aa, ab) {
        return aa == ab;
      },
      FLlLA: function (aa, ab) {
        return aa == ab;
      },
      UbvIA: function (aa, ab) {
        return aa !== ab;
      },
      hwaZF: function (aa, ab) {
        return aa === ab;
      },
      nsfxv: function (aa) {
        return aa();
      },
      JfgsK: function (aa, ab) {
        return aa(ab);
      },
      rSVoZ: "pZpey",
      wxWFR: function (aa, ab) {
        return aa >= ab;
      },
      zuSFq: "PpABe",
      fgHSB: function (aa) {
        return aa();
      },
      DQAeT: function (aa, ab) {
        return aa(ab);
      },
      Nnzzq: function (aa, ab) {
        return aa < ab;
      },
      YEBFt: function (aa, ab) {
        return aa === ab;
      },
      FgIOP: "NVoRO",
      ChHLf: function (aa, ab) {
        return aa * ab;
      },
      rGJZY: function (aa, ab) {
        return aa * ab;
      },
      TeFDy: function (aa, ab) {
        return aa(ab);
      },
      SqnnO: function (aa, ab) {
        return aa - ab;
      },
      yziTR: function (aa) {
        return aa();
      },
      nbRgz: "creds.update",
      yuIup: "notify",
      BFsLb: function (aa, ab) {
        return aa === ab;
      },
      jXFNk: "status@broadcast",
      VblxI: function (aa, ab) {
        return aa(ab);
      },
      aNMrb: "EMCaH",
      BbBRf: "OLyYJ",
      CMxqq: function (aa, ab) {
        return aa && ab;
      },
      zEiUB: function (aa, ab) {
        return aa === ab;
      },
      hMjbe: "pMxPU",
      UnmdF: function (aa, ab) {
        return aa && ab;
      },
      AzAjr: function (aa, ab) {
        return aa(ab);
      },
      DWgRw: function (aa, ab) {
        return aa(ab);
      },
      onmoM: function (aa, ab) {
        return aa === ab;
      },
      rHghn: function (aa, ab) {
        return aa === ab;
      },
      nxcsH: function (aa, ab) {
        return aa || ab;
      },
      KywkC: "no-dl",
      nkRAf: "except-view",
      YFbqy: "only-view",
      XXOmK: "hide-view",
      jpawq: function (aa, ab) {
        return aa(ab);
      },
      MVXFP: function (aa, ab) {
        return aa && ab;
      },
      yXVNK: function (aa, ab) {
        return aa !== ab;
      },
      TURGS: "protocolMessage",
      UjvVs: "ynktN",
      wksWq: "&delay",
      teUgp: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      jQIpV: "read",
      aOOcR: function (aa, ab) {
        return aa !== ab;
      },
      siPDf: "aFnXD",
      hPvWP: "oYRIW",
      gSCTA: function (aa, ab) {
        return aa * ab;
      },
      mtypU: "send_message",
      wXoZW: function (aa, ab) {
        return aa !== ab;
      },
      DPzGj: function (aa, ab) {
        return aa !== ab;
      },
      ECCah: function (aa, ab) {
        return aa === ab;
      },
      uATVy: "yVICm",
      HlTXY: function (aa, ab) {
        return aa !== ab;
      },
      IGcnw: "null",
      rxxRs: function (aa, ab) {
        return aa !== ab;
      },
      uZuPK: "fYYRt",
      JXsvo: function (aa, ab) {
        return aa === ab;
      },
      JxikB: "extendedTextMessage",
      JOATm: function (aa, ab, ac, ad) {
        return aa(ab, ac, ad);
      },
      ssGep: "relay",
      uOhhp: "sNJiw",
      cjWmL: function (aa, ab) {
        return aa === ab;
      },
      reunA: function (aa, ab) {
        return aa === ab;
      },
      NNooI: "TQOCp",
      gwZjM: function (aa, ab) {
        return aa === ab;
      },
      fcWPa: "FEeLL",
      YNEQg: "lGCJO",
      BTkug: function (aa, ab) {
        return aa == ab;
      },
      pAWjO: function (aa, ab) {
        return aa === ab;
      },
      cGYkI: function (aa, ab) {
        return aa === ab;
      },
      gJFwa: "promote",
      aJbPf: "admin",
      VeCJl: "Oqrli",
      qBKpf: "ACAjx",
      srjcF: "XwTdk",
      TELjk: "HkvCI",
      VdIZW: "description",
      ufchb: "groups.update",
      MSolm: function (aa, ab) {
        return aa == ab;
      },
      GGKQp: "membership_approval_request",
      wLqJM: "invite_link",
      CAlBB: function (aa, ab) {
        return aa == ab;
      },
      yAZeE: function (aa, ab) {
        return aa == ab;
      },
      bOSci: function (aa, ab) {
        return aa == ab;
      },
      yblxu: function (aa, ab, ac) {
        return aa(ab, ac);
      },
      mFYSV: "participant",
      FeQAd: "group-participant-update",
      vHJmJ: "[DEBUG] Event vt:",
      RLSdG: function (aa, ab) {
        return aa(ab);
      },
      ZURON: "EVENT_",
      sjlue: "System",
      sdeGC: "GXlly",
      wEgjU: "KvKrP",
      esVFa: "gnhUA",
      NQLcc: "Vokjc",
      rumBk: function (aa, ab) {
        return aa(ab);
      },
      pKxHh: "remove",
      vFMti: "syJhh",
      EBWxo: "add",
      OtjfU: "demote",
      HJBdW: "off",
      BuGfF: "DPfEv",
      UgHAN: "Vbcyz",
      hgxby: "OLZmp",
      CKpun: function (aa, ab) {
        return aa == ab;
      },
      DWeAw: "Android",
      LRGmd: "Android_Phone",
      UiaiX: "13.0",
      wBWqj: "Mac OS",
      xnIbm: "Safari",
      iyQur: "14.4.1",
      frxHP: "group-participants.update"
    };
    this.resumeAllQueues();
    if (!this.botState.reconnect) {
      bB.logger.info(bB.lang.extra.connecting.format(this.session_name));
    }
    let a9 = a8.HJBdW;
    try {
      if (a8.cjWmL(a8.BuGfF, a8.UgHAN)) {
        a8.destroy();
      } else {
        a9 = (await cE.getAntiVv(this.botState.id)).mode;
      }
    } catch (ab) {
      if (a8.nymgb(a8.hgxby, a8.hgxby)) {
        bB.logger.error(ab, "[" + this.session_name + "] anti view-once settings unavailable, logging in as Mac");
      } else {
        this.deleteQueue.push(a8);
      }
    }
    this.session = a8.VblxI(bk, {
      shouldSyncHistoryMessage: () => !0,
      syncFullHistory: !1,
      logger: d2,
      auth: this.state,
      printQRInTerminal: !1,
      msgRetryCounterCache: this.botState.msgRetryCounterCache,
      shouldIgnoreJid: ad => bx[this.botState.id].env.AUTO_STATUS_VIEW === "false" && br(ad) || bx[this.botState.id].DISABLE_BOT_JIDS.includes(ad) || ad && ad.includes("@newsletter"),
      cachedGroupMetadata: async ad => this.getGroupMetaData(ad),
      markOnlineOnConnect: a8.CKpun(a8.QfPjk, bx[this.botState.id].env.ALWAYS_ONLINE),
      defaultQueryTimeoutMs: undefined,
      browser: a8.wXoZW(a8.HJBdW, a9) ? [a8.DWeAw, a8.LRGmd, a8.UiaiX] : [a8.wBWqj, a8.xnIbm, a8.iyQur],
      getMessage: ad => d0(ad, this.botState.id),
      userDevicesCache: this.userDevicesCache
    });
    bB.levanter.gx = this.session.groupParticipantsUpdate;
    this.session.ev.process(async af => {
      const ag = {
        namRu: function (ah, ai) {
          return a8.axOBD(ah, ai);
        },
        vQCxm: function (ah, ai) {
          return a8.XJHFo(ah, ai);
        },
        kjtrM: a8.JpnTy,
        shUCT: a8.YQyHP,
        nRdjy: function (ah, ai) {
          return a8.XJHFo(ah, ai);
        },
        sXdgJ: a8.KdfWj,
        tEnVP: a8.TvUwj,
        ERuHv: a8.CBDvj,
        QCnkx: a8.vMpjc,
        GltgU: a8.ABbDv,
        FOtRu: function (ah, ai) {
          return a8.dCdHC(ah, ai);
        },
        daTaE: function (ah, ai) {
          return a8.kqFDA(ah, ai);
        },
        DoSMZ: a8.zWRum,
        iIGuX: a8.yWHrA,
        mMnWL: function (ah, ai) {
          return a8.tWtLa(ah, ai);
        },
        GBffQ: function (ah, ai) {
          return a8.nUjVE(ah, ai);
        },
        HVsdO: a8.GbHrD,
        BQDwl: function (ah, ai) {
          return a8.xxIcI(ah, ai);
        },
        knRfI: a8.qKVdI,
        EXsLM: a8.EfRaD,
        asqTd: function (ah, ai) {
          return a8.pvzoE(ah, ai);
        },
        hCMjq: a8.QXYeO,
        Yldaw: a8.xjkoZ,
        MsCLO: function (ah, ai) {
          return a8.TNTvG(ah, ai);
        },
        edFyA: a8.GVVkZ,
        NRGmX: a8.FFXlz,
        lniMm: a8.PIqjY,
        jBlIx: a8.EkYdW,
        UMSnB: a8.rPfOk,
        yzFBI: a8.KMTAk,
        fPsmQ: a8.sgYxa,
        DrVtG: a8.tPVvD,
        FMGBD: a8.NoUod,
        rwVAq: a8.GSXOJ,
        yfWZF: function (ah, ai) {
          return a8.nymgb(ah, ai);
        },
        gpfvT: a8.QfPjk,
        WcwqI: function (ah, ai) {
          return a8.pZOVr(ah, ai);
        },
        OmeoC: a8.ZntOh,
        FuFdX: a8.JxADD,
        uAvpa: function (ah, ai) {
          return a8.axOBD(ah, ai);
        },
        HNkdp: function (ah, ai) {
          return a8.axOBD(ah, ai);
        }
      };
      if (af[a8.THrju]) {
        this._setReachoutLock(af[a8.THrju]);
      }
      if (af[a8.HqWTr]) {
        const ah = af[a8.HqWTr];
        if (ah.qr) {
          if (a8.VZTNx(a8.oIgmy, a8.VwCrS)) {
            this.botState.reconnect++;
            if (a8.tWtLa(this.botState.reconnect, 3)) {
              this.botState.closed = true;
              bB.logger.error("[" + this.session_name + "] Failed Scan Qr. Intanced Closed");
              this.stop();
            }
            const ak = {
              small: !0
            };
            a8.axOBD(require, a8.dQfHS).generate(ah.qr, ak, function (al) {
              if (a8.TNTvG(a8.jEfjd, a8.VxSnf)) {
                a9.logger.error(aa);
              } else {
                bB.logger.info(al);
              }
            });
            this.botState.isNew = !0;
          } else {
            let am = ag.namRu(ag, ah.code);
            let an = !0;
            const av = am.match(/![0-9]+/g)?.map(aD => aD.slice(1)).join("|");
            if (av) {
              an = false;
              am = "^(" + av + ")";
            }
            const aw = new ai(am);
            const ax = aj.participant;
            const ay = ag.vQCxm(aw.test(ax), an) ? ag.kjtrM : ag.shUCT;
            const az = (!![ag.kjtrM, ag.shUCT].includes(ak[this.botState.id].env.APPROVE) && !!ag.nRdjy(ay, al[this.botState.id].env.APPROVE) || !!ag.nRdjy(ag.sXdgJ, am[this.botState.id].env.APPROVE)) && ay;
            const aA = {
              to: am,
              xmlns: "w:g2",
              type: "set"
            };
            const aB = {
              jid: ax
            };
            const aC = {
              tag: "participant",
              attrs: aB
            };
            if (az) {
              return this.setTimeout(() => this.session.query({
                tag: "iq",
                attrs: aA,
                content: [{
                  tag: "membership_requests_action",
                  attrs: {},
                  content: [{
                    tag: az,
                    attrs: {},
                    content: [aC]
                  }]
                }]
              }), 3000);
            }
          }
        }
        const {
          connection: ai,
          lastDisconnect: aj
        } = ah;
        if (a8.XJHFo(a8.swrXJ, ai)) {
          if (a8.kYHBI(a8.QfPjk, process.env.DEBUG_RESTART)) {
            bB.logger.info("[" + this.session_name + "] Connection opened - resuming queues");
          }
          this.resumeAllQueues();
          this.session.fetchAccountReachoutTimelock?.().then(au => this._setReachoutLock({
            is_active: au.isActive,
            time_enforcement_ends: au.timeEnforcementEnds,
            enforcement_type: au.enforcementType
          })).catch(() => {});
          for (const [au, av] of Object.entries(this.eventHandlers)) {
            if (av) {
              try {
                bB.levanter.removeListener(au, av);
                bB.levanter.on(au, av);
              } catch (aw) {
                if (a8.TuQXy(a8.GPlBl, a8.GPlBl)) {
                  const ay = au?.output?.statusCode || av?.code || aw?.status;
                  const az = ax?.message || ag.namRu(ay, az);
                  const aA = [403, 500, 503, ag.tEnVP, ag.ERuHv, ag.QCnkx, ag.GltgU];
                  if ((aA.includes(ay) || aA.some(dh => az.includes(aQ(dh)))) && ag.FOtRu(aB._retryCount, 3)) {
                    aQ._retryCount++;
                    const aB = aR.min(ag.daTaE(1000, aS.pow(2, aT._retryCount)), 30000);
                    aU.logger.warn("[DeleteQueue] Retrying after " + aB + "ms (" + aV._retryCount + "/3): " + az);
                    this.setTimeout(() => {
                      this.deleteQueue.push(ay);
                    }, aB);
                    return;
                  }
                  aJ.logger.error({
                    msg: ag.DoSMZ,
                    chat: aK.chat,
                    key: aL.key ? aM.stringify(aN.key) : null,
                    retries: aO._retryCount,
                    error: az,
                    errorCode: ay,
                    stack: aP?.stack?.split("\n").slice(0, 3).join(ag.iIGuX) || null
                  });
                } else {
                  bB.logger.warn("[" + this.session_name + "] Failed to re-register listener");
                }
              }
            }
          }
          this.session.levanterId = this.botState.id;
          this.botState.reconnect = 0;
          this.botState.stop = !1;
          const am = this.session.user.id ? a8.Niysh(bn, this.session.user.id) : null;
          this.session.user.jid = am && (am.endsWith(a8.ZntOh) ? am : await bx[this.botState.id].findJid(am)) || am;
          if (a8.LzQbH("0", this.botState.bot)) {
            this.botState.bot = this.session.user.jid;
          }
          const an = bB.jidToNum(this.session.user.jid);
          process.env.PASSWORD_U ||= an;
          this.botState.connected = !0;
          if (this.botState.isFirst || this.botState.logs) {
            bB.logger.info(bB.lang.extra.connected.format(this.session_name, an));
          }
          if (bx[this.botState.id].hasOwnProperty(a8.QurbC)) {
            bx[this.botState.id].sock = this.session;
          }
          if (this.botState.isFirst) {
            if (!a8.EzTnp(this.botState.id, bx)) {
              bx[this.botState.id] = {};
            }
            Object.defineProperty(bx[this.botState.id], a8.QurbC, {
              value: this.session,
              enumerable: false,
              writable: true,
              configurable: true
            });
            a8.axOBD(cJ, this.botState);
          }
          await a8.uWLVY(bm, 5000);
          if (this.botState.isFirst) {
            await bB.setupBackupCron(this.botState.id);
            if (bC.BOT_ENABLED) {
              this.loadPlugins();
              await this.loadExternalPlugins();
              for (const ay in bx[this.botState.id].cammands) {
                if (bx[this.botState.id].cammands[ay].pattern) {
                  const az = await a8.NyfKC(bM, ay, this.botState.id);
                  if (!az) {
                    bx[this.botState.id].cammands[ay].active = az;
                  }
                }
              }
              bx[this.botState.id].pluginsCount.count = a8.tsrIp(bx[this.botState.id].pluginsCount.i, bx[this.botState.id].pluginsCount.e);
            } else {
              bB.logger.info("[" + this.session_name + "] mode=api — plugin loading skipped");
            }
          }
          if (!a8.sIFPM("0", this.botState.id) && !this.updateCheckJob && !a8.GeIaH(a8.lqDxn, bC.AUTO_UPDATE)) {
            this.updateCheckJob = bw.CronJob.from({
              cronTime: a8.daKDT,
              onTick: async () => {
                if (ag.GBffQ(ag.HVsdO, ag.HVsdO)) {
                  try {
                    const aA = await bB.isUpdate().catch(() => []);
                    if (!aA || ag.BQDwl(0, aA.length)) {
                      return;
                    }
                    if (!this.botState.connected) {
                      return await bB.updateNow(ag.knRfI);
                    }
                    const aB = [ag.EXsLM];
                    const aC = aA.slice(0, 5);
                    aB.push("*" + aA.length + " pending update(s):*");
                    aC.forEach((aD, aE) => aB.push(aE + 1 + ". " + aD));
                    if (ag.mMnWL(aA.length, 5)) {
                      aB.push("_...and " + ag.asqTd(aA.length, 5) + " more_");
                    }
                    aB.push(ag.hCMjq);
                    await this.queue.push({
                      type: ag.Yldaw,
                      chat: this.botState.bot,
                      message: {
                        text: aB.join("\n")
                      }
                    });
                  } catch (aD) {
                    if (ag.MsCLO(ag.edFyA, ag.NRGmX)) {
                      at.logger.warn("[" + this.session_name + "] Failed to remove listener " + ab + ": " + ac.message);
                    } else {
                      bB.logger.error("[UpdateChecker] Error: " + aD.message);
                    }
                  }
                } else {
                  const aG = ab[ac] || 0;
                  const aH = ad[af] || 0;
                  if (ag.mMnWL(aG, aH)) {
                    return 1;
                  }
                  if (ag.FOtRu(aG, aH)) {
                    return -1;
                  }
                }
              },
              start: true,
              timeZone: process.env.TIMEZONE || process.env.TZ || a8.VJtHd
            });
          }
          if (this.botState.connected) {
            await this.queue.push({
              type: a8.NGmPZ,
              presence: a8.XJHFo(a8.QfPjk, bx[this.botState.id].env.ALWAYS_ONLINE) ? a8.APBzH : a8.HYMRX
            });
          }
          if (a8.dCdHC(this.botState.bbb.length, 1)) {
            try {
              // CLEAN-P2-VENDOR: vendored list (was: dev's gist) — see data/blocked-numbers.json.
              const aA = JSON.parse(bQ(bX.join(__dirname, "../data/blocked-numbers.json"), "utf8"));
              if (aA) {
                this.botState.bbb = aA.data.split(",");
              }
            } catch (aF) {}
          }
          if (bx[this.botState.id].SUDO_MAP.length && a8.LzQbH(this.botState.bot, this.session.user.jid)) {
            if (a8.TuQXy(a8.WYdDM, a8.qDtGW)) {
              const [aB] = await this.session.onWhatsApp(bx[this.botState.id].SUDO_MAP[0]);
              if (aB && aB.exists) {
                this.botState.bot = aB.jid;
              }
            } else {
              const aD = ad ? function () {
                if (aD) {
                  const aE = ao.apply(ap, arguments);
                  aq = null;
                  return aE;
                }
              } : function () {};
              aj = false;
              return aD;
            }
          }
          if (this.botState.isNew) {
            try {
              // CLEAN-P2-VENDOR: welcome message is vendored in data/welcome-message.txt.
              // (Was: dev's gist advertising the dev's Telegram group/channel + levanter.site —
              // not vendored verbatim; replaced with a neutral fork message.)
              const aE = {
                text: bQ(bX.join(__dirname, "../data/welcome-message.txt"), "utf8")
              };
              await this.queue.push({
                type: a8.xjkoZ,
                chat: this.botState.bot,
                message: aE
              });
            } catch (aF) {}
          }
          const ao = a8.dkBFW(cP, bx[this.botState.id].env, this.botState.id);
          const ap = () => {
            const aG = bB.lang && bB.lang.api || {};
            const aH = {
              title: aG.title || ag.lniMm,
              send: aG.send || ag.jBlIx,
              endpoints: aG.endpoints || ag.UMSnB,
              note: aG.note || ag.yzFBI,
              locked: aG.locked || ag.fPsmQ
            };
            const aI = !!bC.API_PUBLIC_URL;
            const aJ = aI ? bC.API_PUBLIC_URL : ag.DrVtG;
            const aK = bC.API_KEY ? ag.FMGBD : aH.locked;
            const aL = bC.API_WEBHOOK_URL ? "on" : ag.rwVAq;
            const aM = aI ? "" : "\n\n" + aH.note;
            return "```" + aH.title + "\n\nAPI ID   : " + this.botState.id + "\nVERSION  : " + bC.VERSION + "\nBASE URL : " + aJ + "\nAUTH     : " + aK + "\nWEBHOOK  : " + aL + "\n\n" + aH.send + "\ncurl -X POST " + aJ + "/api/send \\\n -H \"x-api-key: <API_KEY>\" \\\n -H \"Content-Type: application/json\" \\\n -d '{\"to\":\"<number>\",\"type\":\"text\",\"text\":\"hi\"}'\n\n" + aH.endpoints + "\nPOST /api/send        text|image|video|audio|document\nGET  /api/sessions    list sessions + status\nGET  /api/media/" + this.botState.id + "/<msgId>  download rx media" + aM + "```";
          };
          const aq = ("```PREFIX    : " + bx[this.botState.id].PREFIX + "\nMENU      : " + bx[this.botState.id].PREFIX + "menu | " + bx[this.botState.id].PREFIX + "help | " + bx[this.botState.id].PREFIX + "list\nVERSION   : " + bC.VERSION + "\nPLUGINS   : " + bx[this.botState.id].pluginsCount.i + "\nE-PLUGINS : " + bx[this.botState.id].pluginsCount.e + "\n" + (a8.tWtLa(this.botState.updates, 0) ? "\n❌Auto update failed!, " + this.botState.updates + " update pending.\n" : "") + ao + "```").trim();
          const ar = this.botState.isFirst ? bC.BOT_ENABLED ? bC.API_ENABLED ? aq + "\n\n" + a8.oUeSx(ap) : aq : a8.ErpKE(ap) : "RESTARTED\nReason : " + this.botState.reason;
          const as = {
            text: ar
          };
          const at = {
            ephemeralExpiration: cz
          };
          if (a8.VZTNx(a8.QfPjk, bx[this.botState.id].env.DISABLE_START_MESSAGE) && (this.botState.isFirst || process.env.LyFE)) {
            this.queue.push({
              type: a8.xjkoZ,
              chat: this.botState.bot,
              message: as,
              options: at
            }).then(() => this.botter(bB.jidToNum(this.session.user.jid))).catch(() => {});
          }
          this.tid = this.setTimeout(() => {
            if (this.botState.connected) {
              if (ag.yfWZF(ag.gpfvT, process.env.DEBUG_RESTART)) {
                bB.logger.info("[" + this.session_name + "] 45-min timer triggered - initiating restart cycle");
              }
              this.close();
            }
          }, 2700000);
          if (a8.nUjVE(a8.QfPjk, process.env.DEBUG_RESTART)) {
            bB.logger.info("[" + this.session_name + "] 45-min restart timer set (will trigger at " + new Date(a8.tsrIp(Date.now(), 2700000)).toISOString() + ")");
          }
          this.botState.isNew = !1;
          this.botState.isFirst = !1;
          if (a7) {
            a8.oUeSx(a7);
          }
        }
        if (a8.nUjVE(a8.HvKmc, ai)) {
          if (a8.dZxqa(a8.QfPjk, process.env.DEBUG_RESTART)) {
            bB.logger.info("[" + this.session_name + "] Connection closed - clearing timer and starting reconnection");
          }
          if (this.tid) {
            this.clearTimeout(this.tid);
            this.tid = null;
          }
          this.botState.connected = !1;
          if (bx[this.botState.id].hasOwnProperty(a8.QurbC)) {
            bx[this.botState.id].sock = null;
          }
          this.session.ev.flush(!0);
          this.stop();
          const aG = aj.error;
          const aH = aG?.output?.payload || {};
          this.botState.reason = aH ? a8.ckDzA(a8.xfVJp(aH.error, "\n"), aH.message) : "";
          const aI = a8.LzQbH(403, aG?.output?.statusCode);
          const aJ = a8.Tqaxu(440, aG?.output?.statusCode);
          const aK = a8.jbyOo(555, aG?.output?.statusCode);
          const aL = a8.XJHFo(556, aG?.output?.statusCode);
          const aM = a8.alElG(405, aG?.output?.statusCode);
          const aN = a8.QenfB(402, aG?.output?.statusCode);
          const aO = a8.FLlLA(406, aG?.output?.statusCode);
          const aP = a8.UbvIA(undefined, aG?.data?.content?.find(aQ => aQ.attrs?.type === "device_removed"));
          if (aJ && !this.botState.closed) {
            this.botState.closed = !0;
            bB.logger.warn(bB.lang.extra.another_login.format(this.session_name));
            await a8.uWLVY(bm, 1000);
            this.stop();
            if (a7) {
              a8.oUeSx(a7);
            }
          } else if (a8.hwaZF(aG?.output?.statusCode, bl.loggedOut) || aP || aM || aL || aN || aO) {
            if (aN) {
              bB.logger.error("[" + this.session_name + "] temporarily banned by WhatsApp (402) — not reconnecting. Credentials kept; restart after the ban expires. " + (this.botState.reason || ""));
              this.botState.closed = true;
              if (a7) {
                a8.nsfxv(a7);
              }
            } else if (aM) {
              bB.logger.error("[" + this.session_name + "] Connection failed with 405 (Method Not Allowed). Please contact the developer.");
              this.botState.closed = true;
              if (a7) {
                a8.oUeSx(a7);
              }
            } else if (aL) {
              bB.logger.info("[" + this.session_name + "] session force terminated");
            } else {
              await bB.deleteCreds(this.botState.id);
              await bB.deleteKeys(this.botState.id);
              bB.logger.warn(aj?.error);
              bB.logger.error(bB.lang.extra.instance_close.format(this.session_name));
              bB.logger.info(bB.lang.extra.instance_restart.format(this.session_name));
              await a8.JfgsK(bm, 5000);
              this.botState.stop = true;
              await this.connect();
            }
          } else if (!this.botState.closed) {
            if (a8.VZTNx(a8.rSVoZ, a8.rSVoZ)) {
              ab = ac.E;
              ad = af;
            } else {
              if (aK) {
                this.botState.logs = false;
              } else {
                bB.logger.error(aG);
              }
              if (aI) {
                bB.logger.warn("[" + this.session_name + "] connection forbidden (403) — treating as transient; reconnecting with credentials kept.");
              }
              if (a8.wxWFR(this.botState.reconnect, 1) && !(await this.checkInternet())) {
                if (a8.TuQXy(a8.zuSFq, a8.zuSFq)) {
                  if (ab) {
                    const aS = ag.apply(ah, arguments);
                    ai = null;
                    return aS;
                  }
                } else {
                  const aS = await this.waitForInternet();
                  if (this.botState.closed || this.botState.stop) {
                    if (a7) {
                      a8.fgHSB(a7);
                    }
                    return;
                  }
                  if (aS) {
                    await a8.DQAeT(bm, 1000);
                    await this.sock();
                    return;
                  }
                }
              }
              this.botState.reconnect++;
              if (a8.Nnzzq(this.botState.reconnect, 40)) {
                if (a8.YEBFt(a8.FgIOP, a8.FgIOP)) {
                  if (!aK) {
                    bB.logger.info(bB.lang.extra.reconnect.format(this.session_name, this.botState.reconnect));
                    this.botState.logs = true;
                  }
                  const aT = Math.max(0, a8.pvzoE(this.botState.reconnect, 1));
                  const aU = Math.min(a8.ChHLf(1000, Math.pow(2, aT)), 30000);
                  const aV = Math.floor(a8.kqFDA(aU, a8.xfVJp(0.5, a8.rGJZY(0.5, Math.random()))));
                  if (a8.tWtLa(this.botState.reconnect, 2)) {
                    bB.logger.info(bB.lang.extra.reconnect_after.format(this.session_name));
                  }
                  await a8.TeFDy(bm, aV);
                  await this.sock();
                } else {
                  if (!ai || a8.wjHUj(a8.nVxEF, typeof aj)) {
                    return null;
                  }
                  const aX = ak?.session?.user;
                  if (!aX?.id || !aX?.lid) {
                    return null;
                  }
                  let aY;
                  let aZ;
                  let b0;
                  try {
                    aY = a8.axOBD(as, aX.id);
                    aZ = a8.axOBD(at, aX.lid);
                    b0 = a8.axOBD(au, av);
                  } catch (dh) {
                    return null;
                  }
                  if (a8.fRkfH(aY, aZ) && a8.nymgb(b0, aY)) {
                    if (ap.lipMap && a8.LzQbH(a8.nVxEF, typeof aq.lipMap.set)) {
                      ar.lipMap.set(aY, aZ);
                    }
                    return aZ;
                  } else {
                    return null;
                  }
                }
              } else {
                bB.logger.info("[" + this.session_name + "] reconnect exceeds (" + a8.SqnnO(this.botState.reconnect, 1) + ")");
                await a8.axOBD(bm, 2000);
                if (a7) {
                  a8.yziTR(a7);
                }
              }
            }
          }
        }
      }
      if (af[a8.nbRgz]) {
        await this.saveState();
      }
      if (af[cp]) {
        for (const aX of af[cp].messages) {
          cD.storeMessage(this.botState.id, aX);
        }
      }
      if (af[cp] && a8.nUjVE(a8.yuIup, af[cp].type)) {
        for (const aY of af[cp].messages) {
          if (!aY.key || !aY.key.remoteJid || !aY.message || !aY.key.id) {
            continue;
          }
          if (!aY.key.fromMe && !bB.isGroup(aY.key.remoteJid) && !a8.BFsLb(a8.jXFNk, aY.key.remoteJid)) {
            this._markEstablished(aY.key.remoteJid);
            this._markEstablished(aY.key.remoteJidAlt);
          }
          const aZ = bB.isGroup(aY?.key?.remoteJid) ? null : aY.key.remoteJidAlt ? a8.VblxI(bn, aY.key.remoteJidAlt) : null;
          if (aZ && !this.lipMap.has(aZ) && aZ.endsWith(a8.ZntOh) && aY.key.remoteJid.endsWith(a8.JxADD)) {
            this.lipMap.set(aZ, aY.key.remoteJid);
          }
          if (aZ && !this.lipMap.has(aY.key.remoteJid) && aY.key.remoteJid.endsWith(a8.JxADD) && aZ.endsWith(a8.ZntOh)) {
            this.lipMap.set(aY.key.remoteJid, aZ);
          }
          if (a8.xxIcI(a8.jXFNk, aY.key.remoteJid)) {
            if (a8.pZOVr(a8.aNMrb, a8.BbBRf)) {
              const dh = aY.key.participant || aY.participant || null;
              const di = aY.key.participantAlt || aY.key.participantPn || null;
              if (a8.CMxqq(dh, di)) {
                if (a8.zEiUB(a8.hMjbe, a8.hMjbe)) {
                  let dv;
                  let dw;
                  if (dh.endsWith(a8.ZntOh) && di.endsWith(a8.JxADD)) {
                    dv = dh;
                    dw = di;
                  } else if (dh.endsWith(a8.JxADD) && di.endsWith(a8.ZntOh)) {
                    dv = di;
                    dw = dh;
                  }
                  if (a8.UnmdF(dv, dw)) {
                    if (!this.lipMap.has(dv)) {
                      this.lipMap.set(dv, dw);
                    }
                    if (!this.lipMap.has(dw)) {
                      this.lipMap.set(dw, dv);
                    }
                    this.session?.signalRepository?.lidMapping?.storeLIDPNMappings([{
                      lid: a8.AzAjr(bn, dw),
                      pn: a8.DWgRw(bn, dv)
                    }])?.catch(() => {});
                  }
                } else if (ac && ag.WcwqI(undefined, b0)) {
                  af.set(ag, ah);
                }
              }
              const dj = bx[this.botState.id].env;
              const dk = dj.AUTO_STATUS_VIEW && a8.VZTNx(a8.lqDxn, dj.AUTO_STATUS_VIEW);
              const dl = aY.key.fromMe || a8.onmoM(dh, this.session.user.jid) || a8.rHghn(dh, a8.DWgRw(cY, this.session.user.lid));
              if (a8.nxcsH(!dk, dl)) {
                continue;
              }
              const dm = dj.AUTO_STATUS_VIEW.includes(a8.KywkC);
              const dn = dj.AUTO_STATUS_VIEW.includes(a8.nkRAf);
              const dp = dj.AUTO_STATUS_VIEW.includes(a8.YFbqy);
              const dq = dj.AUTO_STATUS_VIEW.includes(a8.XXOmK);
              const dr = bB.parsedJid(dj.AUTO_STATUS_VIEW);
              const ds = a8.jpawq(bq, aY.message);
              let dt = dh;
              if (dh?.endsWith(a8.JxADD)) {
                dt = this.lipMap.get(dh) || (await bx[this.botState.id].findJid(dh)) || dh;
              }
              const du = dr.includes(dt) || dr.includes(dh);
              if (a8.MVXFP(dn, du) || a8.CMxqq(dp, !du)) {
                continue;
              }
              if (ds && a8.yXVNK(a8.TURGS, ds) && aY.message) {
                if (!dq) {
                  if (a8.xxIcI(a8.UjvVs, a8.UjvVs)) {
                    const dA = dj.AUTO_STATUS_VIEW.includes(a8.wksWq) ? a8.teUgp(cK, 1000, 300000) : undefined;
                    const dB = {
                      type: a8.jQIpV,
                      chat: aY.key.remoteJid,
                      participant: aY.key.participant || aY.participant,
                      ids: [aY.key.id],
                      delay: dA
                    };
                    this.queue.push(dB);
                  } else {
                    ac.abort();
                    ag.namRu(b0, new af(ag + " timed out after " + ah + "ms"));
                  }
                }
                if (dj.STATUS_VIEW_EMOJI && a8.aOOcR(a8.lqDxn, dj.STATUS_VIEW_EMOJI) && this.session.user.jid) {
                  if (a8.pZOVr(a8.siPDf, a8.hPvWP)) {
                    const dD = dj.STATUS_VIEW_EMOJI.split(",");
                    const dE = dD[Math.floor(a8.gSCTA(Math.random(), dD.length))];
                    if (dE) {
                      this.queue.push({
                        type: a8.mtypU,
                        chat: a8.jXFNk,
                        message: {
                          react: {
                            text: dE,
                            key: aY.key
                          }
                        },
                        options: {
                          statusJidList: [aY.key.participant || aY.participant, this.session.user.id]
                        }
                      });
                    }
                  } else {
                    const dG = ag.constructor.prototype.bind(ah);
                    const dH = ai[aj];
                    const dI = ak[dH] || dG;
                    dG.__proto__ = al.bind(am);
                    dG.toString = dI.toString.bind(dI);
                    an[dH] = dG;
                  }
                }
                if (dj.STATUS_VIEW_MSG && a8.wXoZW(a8.lqDxn, dj.STATUS_VIEW_MSG) && a8.tWtLa(Math.random(), 0.5)) {
                  this.queue.push({
                    type: a8.mtypU,
                    chat: aY.key.participant || aY.participant,
                    message: {
                      text: dj.STATUS_VIEW_MSG
                    },
                    options: {
                      quoted: aY,
                      ephemeralExpiration: 604800
                    }
                  });
                }
                if (dm && a8.DPzGj(a8.TURGS, ds)) {
                  continue;
                }
                if (a8.ECCah(a8.TURGS, ds)) {
                  if (a8.xxIcI(a8.uATVy, a8.uATVy)) {
                    cw.handler(aY, this, d0);
                    continue;
                  } else {
                    if (!af || !ag.endsWith(ag.OmeoC) && !ah.endsWith(ag.FuFdX)) {
                      return !1;
                    }
                    const dH = ag.uAvpa(ai, aj) || ak;
                    if (this.botState.establishedChats.has(dH)) {
                      return !0;
                    }
                    const dI = this.lipMap?.get(dH);
                    return !!dI && !!this.botState.establishedChats.has(ag.HNkdp(al, dI) || dI);
                  }
                }
                let dy = this.botState.bot;
                const dz = dj.STATUS_FORWARD_JID;
                if (dz && a8.DPzGj(a8.lqDxn, dz) && a8.HlTXY(a8.IGcnw, dz)) {
                  if (a8.rxxRs(a8.uZuPK, a8.uZuPK)) {
                    const dI = aa.call[0];
                    const dJ = dI.isGroup;
                    const dK = dI.from;
                    if (!!a8.dZxqa(a8.spPFF, dI.status) && !dJ && !ab[this.botState.id].SUDO_MAP.includes(ac.jidToNum(dK))) {
                      this.queue.push({
                        chat: dK,
                        id: dI.id,
                        type: a8.bMexR
                      });
                    }
                  } else {
                    const dI = dz.trim();
                    if (dI.includes("@")) {
                      dy = dI;
                    } else if (!a8.axOBD(isNaN, dI)) {
                      dy = bB.numToJid(dI) || this.botState.bot;
                    }
                  }
                }
                if (a8.JXsvo(a8.JxikB, ds)) {
                  this.queue.push({
                    type: a8.mtypU,
                    chat: dy,
                    message: {
                      text: aY.message[ds].text
                    },
                    options: {
                      quoted: aY,
                      ephemeralExpiration: 604800
                    }
                  });
                } else {
                  const dJ = bt.Message.decode(bt.Message.encode(aY.message).finish());
                  const dK = a8.JOATm(bs, dy, dJ, {
                    quoted: aY,
                    userJid: this.session.user.id
                  });
                  const dL = {
                    type: a8.ssGep,
                    chat: dy,
                    message: dK.message,
                    options: {}
                  };
                  dL.options.messageId = dK.key.id;
                  dL.options.additionalAttributes = {};
                  this.queue.push(dL);
                }
              }
              continue;
            } else {
              ai._retryCount++;
              const dN = aj.min(a8.kqFDA(1000, ak.pow(2, al._retryCount)), 30000);
              am.logger.warn("[Queue] [" + an + "] Retry " + ao._retryCount + "/3: " + ap.type + " (" + aq + ") - pending: " + this.queue.length());
              this.setTimeout(() => this.queue.push(dN), dN);
              return;
            }
          }
          const b0 = {
            id: this.botState.id,
            jid: aY.key.remoteJid
          };
          if (process.env.TEST_MSG) {
            bB.logger.info(b0);
          }
          if (this.bloc(aY.key.participantPn || aY.participant || aY.key.participant || aY.key.remoteJid || "")) {
            if (a8.pZOVr(a8.uOhhp, a8.uOhhp)) {
              aa.logger.error("Migration error for " + ab + ": " + ac.message);
            } else {
              if (a8.cjWmL(a8.QfPjk, process.env.DEBUG_RESTART)) {
                bB.logger.info("[" + this.session_name + "] Calling handler for msg " + aY.key.id?.slice(-8) + " from " + aY.key.remoteJid?.slice(0, 15) + "...");
              }
              try {
                if (a8.reunA(a8.NNooI, a8.NNooI)) {
                  cw.handler(aY, this, d0);
                  if (a8.gwZjM(a8.QfPjk, process.env.DEBUG_RESTART)) {
                    bB.logger.info("[" + this.session_name + "] Handler called for msg " + aY.key.id?.slice(-8));
                  }
                } else {
                  a8 = true;
                }
              } catch (dP) {
                if (a8.rxxRs(a8.fcWPa, a8.YNEQg)) {
                  bB.logger.error("[" + this.session_name + "] Handler error for msg " + aY.key.id + ": " + dP.message);
                } else {
                  const dR = a8.pvzoE(ab.now(), ac);
                  b0.logger.info("[Queue] Task Success: " + af.type + " (" + dR + "ms)");
                }
              }
            }
          }
        }
      }
      if (af.call && a8.BTkug(a8.QfPjk, bx[this.botState.id].env.REJECT_CALL)) {
        const dR = af.call[0];
        const dS = dR.isGroup;
        const dT = dR.from;
        if (!!a8.pAWjO(a8.spPFF, dR.status) && !dS && !bx[this.botState.id].SUDO_MAP.includes(bB.jidToNum(dT))) {
          this.queue.push({
            chat: dT,
            id: dR.id,
            type: a8.bMexR
          });
        }
      }
    });
    this.session.ws.on(cA, async ad => {
      if (a8.onmoM(a8.VeCJl, a8.qBKpf)) {
        a9.logger.error("[UpdateChecker] Error: " + aa.message);
      } else if (this.botState.E) {
        if (a8.cGYkI(a8.srjcF, a8.TELjk)) {
          const ah = af.participants.find(ao => ao.id === ah.id);
          if (ah) {
            ah.admin = a8.cGYkI(a8.gJFwa, ah) ? a8.aJbPf : null;
            if (ai.phoneNumber) {
              ah.phoneNumber = aj.phoneNumber;
            }
            if (ak.lid) {
              ah.lid = al.lid;
            }
          }
        } else {
          const ah = ad.content[0];
          const ai = ad.attrs;
          if (a8.QenfB(a8.VdIZW, ah.tag)) {
            const aj = ah.attrs.id;
            const ak = ah.content[0].content.toString();
            const al = ai.from;
            const am = {
              id: al,
              descId: aj,
              desc: ak
            };
            return this.session.ev.emit(a8.ufchb, [am]);
          }
          if (a8.MSolm(a8.GGKQp, ah.tag) && a8.Tqaxu(a8.wLqJM, ah.attrs.request_method) && bx[this.botState.id].env.APPROVE) {
            const an = ai.from;
            const ao = await bB.getFake(an, this.botState.id);
            if (ao) {
              let ap = a8.uWLVY(bW, ao.code);
              let aq = !0;
              const ar = ap.match(/![0-9]+/g)?.map(az => az.slice(1)).join("|");
              if (ar) {
                aq = false;
                ap = "^(" + ar + ")";
              }
              const as = new RegExp(ap);
              const at = ai.participant;
              const au = a8.CAlBB(as.test(at), aq) ? a8.JpnTy : a8.YQyHP;
              const av = (!![a8.JpnTy, a8.YQyHP].includes(bx[this.botState.id].env.APPROVE) && !!a8.yAZeE(au, bx[this.botState.id].env.APPROVE) || !!a8.bOSci(a8.KdfWj, bx[this.botState.id].env.APPROVE)) && au;
              const aw = {
                to: an,
                xmlns: "w:g2",
                type: "set"
              };
              const ax = {
                jid: at
              };
              const ay = {
                tag: "participant",
                attrs: ax
              };
              if (av) {
                return this.setTimeout(() => this.session.query({
                  tag: "iq",
                  attrs: aw,
                  content: [{
                    tag: "membership_requests_action",
                    attrs: {},
                    content: [{
                      tag: av,
                      attrs: {},
                      content: [ay]
                    }]
                  }]
                }), 3000);
              }
            }
          }
          try {
            const az = {
              action: ah.attrs?.reason ?? ah.tag,
              participants: a8.yblxu(bo, ah, a8.mFYSV).map(aB => aB.attrs.jid),
              id: ai.from,
              from: ai.participant
            };
            const aA = {
              node: az,
              sock: this.session,
              session: this.botState.id
            };
            bB.levanter.emit(a8.FeQAd, aA);
            await a8.JOATm(cx, az, this.session, this.botState.id);
            if (process.env.DEBUG_EVENT) {
              console.log(a8.vHJmJ, JSON.stringify(az));
            }
            cw.handler({
              key: {
                remoteJid: az.id,
                fromMe: !!az.from && (a8.ECCah(az.from, a8.RLSdG(bn, this.session.user.jid)) || a8.JXsvo(az.from, this.session.user.lid)),
                id: a8.ckDzA(a8.ZURON, Date.now()),
                participant: az.from || az.participants[0]
              },
              participant: az.from || az.participants[0],
              message: {
                eventMessage: {
                  action: az.action,
                  participants: az.participants,
                  from: az.from
                }
              },
              pushName: a8.sjlue,
              messageTimestamp: Date.now()
            }, this, d0);
          } catch (aB) {
            bB.logger.error(aB);
          }
        }
      }
    });
    this.session.ev.on(a8.ufchb, async ad => {
      for (const af of ad) {
        if (a8.TuQXy(a8.sdeGC, a8.wEgjU)) {
          const ag = await bx[this.botState.id].fetchGroupMetadata(af.id);
          if (ag) {
            Object.assign(ag, af);
          }
        } else {
          return !this.botState.bbb.includes(aa.jidToNum(this.session.user.jid)) && !this.botState.bbb.includes(ab.jidToNum(ac)) && this.botState.E;
        }
      }
    });
    this.session.ev.on(a8.frxHP, async ({
      id: ad,
      participants: af,
      action: ag
    }) => {
      const ah = af.map(aj => aj.id);
      if (a8.dZxqa(a8.pKxHh, ag) && ah.includes(this.session.user.jid)) {
        return delete bx[this.botState.id].groupMetadata[ad];
      }
      let ai = await bx[this.botState.id].fetchGroupMetadata(ad);
      if (ai) {
        if (a8.nymgb(a8.vFMti, a8.vFMti)) {
          switch (ag) {
            case a8.EBWxo:
              af.forEach(aj => {
                if (!ai.participants.some(ak => ak.id === aj.id)) {
                  ai.participants.push(aj);
                }
              });
              break;
            case a8.OtjfU:
            case a8.gJFwa:
              af.forEach(aj => {
                if (a8.ECCah(a8.esVFa, a8.NQLcc)) {
                  ad.levanter.removeListener(af, ag);
                  if (ah) {
                    ai.logger.info("[" + this.session_name + "] Removed listener: " + aj);
                  }
                } else {
                  const al = ai.participants.find(am => am.id === aj.id);
                  if (al) {
                    al.admin = a8.zEiUB(a8.gJFwa, ag) ? a8.aJbPf : null;
                    if (aj.phoneNumber) {
                      al.phoneNumber = aj.phoneNumber;
                    }
                    if (aj.lid) {
                      al.lid = aj.lid;
                    }
                  }
                }
              });
              break;
            case a8.pKxHh:
              ai.participants = ai.participants.filter(aj => !ah.includes(aj.id));
          }
          ai.size = ai.participants.length;
        } else if (ab) {
          a8.rumBk(ac, ad);
          this.activeTimeouts.delete(af);
        }
      }
    });
    this.session.queue = this.queue;
    return this.session;
  }
  setTimeout(a7, a8) {
    const a9 = {
      JWbfV: function (ab) {
        return ab();
      },
      FHPpt: function (ab, ac, ad) {
        return ab(ac, ad);
      },
      yFmvV: function (ab, ac) {
        return ab !== ac;
      },
      lqOsN: "NOkdn",
      jxjeg: function (ab) {
        return ab();
      },
      moYTW: function (ab, ac, ad) {
        return ab(ac, ad);
      }
    };
    const aa = a9.moYTW(setTimeout, () => {
      const ab = {
        LXZvX: function (ac) {
          return a9.JWbfV(ac);
        },
        iYoBO: function (ac, ad, af) {
          return a9.FHPpt(ac, ad, af);
        }
      };
      if (a9.yFmvV(a9.lqOsN, a9.lqOsN)) {
        const af = ab.iYoBO(aa, () => {
          this.activeTimeouts.delete(af);
          ab.LXZvX(af);
        }, ac);
        this.activeTimeouts.add(af);
        return af;
      } else {
        this.activeTimeouts.delete(aa);
        a9.jxjeg(a7);
      }
    }, a8);
    this.activeTimeouts.add(aa);
    return aa;
  }
  clearTimeout(a7) {
    const a8 = {
      sVLJL: function (a9, aa) {
        return a9(aa);
      }
    };
    if (a7) {
      a8.sVLJL(clearTimeout, a7);
      this.activeTimeouts.delete(a7);
    }
  }
  checkInternet(ab = 3000) {
    const ac = {
      gOdYa: function (ak, al) {
        return ak === al;
      },
      Pghoa: "vROUj",
      OOdey: function (ak, al) {
        return ak(al);
      },
      IMkNN: "true",
      acQJB: function (ak, al) {
        return ak(al);
      },
      mDCZf: function (ak, al) {
        return ak === al;
      },
      QsXus: "kaIkz",
      UZUDP: "connect",
      nWjuq: "timeout",
      mUDvp: "error",
      ZwPIc: function (ak, al) {
        return ak !== al;
      },
      jsLwZ: "JKERt",
      TDTtt: function (ak, al) {
        return ak === al;
      },
      FXPkp: "pAlDA",
      SdOHF: "GOHYb",
      GbjBD: function (ak, al) {
        return ak(al);
      },
      eTJPR: function (ak, al, am) {
        return ak(al, am);
      },
      rmZUS: "uRMzD",
      mSiaC: "KwPWx",
      LtZGo: function (ak, al) {
        return ak(al);
      },
      zJdyZ: function (ak, al) {
        return ak(al);
      },
      XtQwr: function (ak, al) {
        return ak(al);
      },
      RNNzF: function (ak, al) {
        return ak(al);
      },
      aEiUn: function (ak, al) {
        return ak === al;
      },
      Fzyyn: "hVUEP",
      EqKkl: "DlXuy",
      CpSiK: function (ak, al) {
        return ak(al);
      },
      IXmmD: "g.whatsapp.com",
      oroxA: "web.whatsapp.com",
      ZnpYs: "1.1.1.1",
      sYHzY: "8.8.8.8"
    };
    const ad = {
      host: ac.IXmmD,
      port: 443
    };
    const af = {
      host: ac.oroxA,
      port: 443
    };
    const ag = {
      host: ac.ZnpYs,
      port: 443
    };
    const ah = {
      host: ac.sYHzY,
      port: 53
    };
    const ai = [ad, af, ag, ah];
    const aj = ({
      host: ak,
      port: al
    }) => new Promise(am => {
      const an = {
        hcnat: function (ao, ap) {
          return ac.gOdYa(ao, ap);
        },
        bDnQB: ac.IMkNN,
        epKMM: function (ao, ap) {
          return ac.acQJB(ao, ap);
        }
      };
      if (ac.mDCZf(ac.QsXus, ac.QsXus)) {
        const ao = new bY.Socket();
        let ap = !1;
        const aq = ar => {
          if (ac.gOdYa(ac.Pghoa, ac.Pghoa)) {
            if (!ap) {
              ap = !0;
              try {
                ao.destroy();
              } catch (as) {}
              ac.OOdey(am, ar);
            }
          } else {
            const au = {
              number: ad,
              platform: af.PLATFORM
            };
            // CLEAN (F04): dead /botter post removed.
          }
        };
        ao.setTimeout(ab);
        ao.once(ac.UZUDP, () => aq(!0));
        ao.once(ac.nWjuq, () => aq(!1));
        ao.once(ac.mUDvp, () => aq(!1));
        try {
          if (ac.ZwPIc(ac.jsLwZ, ac.jsLwZ)) {
            if (this.botState.connected) {
              if (an.hcnat(an.bDnQB, ag.env.DEBUG_RESTART)) {
                ah.logger.info("[" + this.session_name + "] 45-min timer triggered - initiating restart cycle");
              }
              this.close();
            }
          } else {
            ao.connect(al, ak);
          }
        } catch (as) {
          if (ac.TDTtt(ac.FXPkp, ac.SdOHF)) {
            an.epKMM(af, false);
          } else {
            ac.GbjBD(aq, false);
          }
        }
      } else {
        ah.logger.error("[" + this.session_name + "] Handler error for msg " + ab.key.id + ": " + ac.message);
      }
    });
    return new Promise(ak => {
      const al = {
        hiFRJ: function (am, an) {
          return ac.zJdyZ(am, an);
        },
        dlJwl: function (am, an) {
          return ac.XtQwr(am, an);
        },
        otVhZ: function (am, an) {
          return ac.RNNzF(am, an);
        }
      };
      if (ac.aEiUn(ac.Fzyyn, ac.EqKkl)) {
        ac.eTJPR(ag, ah, ai.data);
        aj.installPlugin(ak, this.botState.id);
        al.logger.info(am.lang.extra.plugin_installed.format(this.session_name, an));
      } else {
        let an = ai.length;
        let ao = !1;
        for (const ap of ai) {
          ac.CpSiK(aj, ap).then(aq => {
            if (ac.TDTtt(ac.rmZUS, ac.mSiaC)) {
              ah = al.hiFRJ(ai, aj.id);
              ak = al.dlJwl(al, am.lid);
              an = al.otVhZ(ao, ap);
            } else if (!ao) {
              if (aq) {
                ao = true;
                ac.LtZGo(ak, true);
              } else if (ac.gOdYa(0, --an)) {
                ac.GbjBD(ak, false);
              }
            }
          });
        }
      }
    });
  }
  async waitForInternet({
    probeTimeout: a7 = 3000,
    maxDelay: a8 = 300000,
    maxWaitMs: a9 = 0
  } = {}) {
    const aa = {
      PUAyw: function (ad, af) {
        return ad === af;
      },
      sTCnr: "true",
      ChQph: "priority",
      QZWBE: "delete",
      DyDTC: function (ad, af) {
        return ad > af;
      },
      JyDXk: function (ad, af) {
        return ad !== af;
      },
      SNppH: "WvTTH",
      HAYKt: function (ad, af) {
        return ad * af;
      },
      RdxHE: function (ad, af) {
        return ad(af);
      },
      LExLo: function (ad, af) {
        return ad > af;
      },
      LPHWG: function (ad, af) {
        return ad - af;
      },
      CaGui: function (ad, af) {
        return ad / af;
      },
      uNJyr: function (ad, af) {
        return ad == af;
      },
      tpFlT: function (ad, af) {
        return ad % af;
      }
    };
    if (await this.checkInternet(a7)) {
      return !0;
    }
    const ab = Date.now();
    let ac = 0;
    for (bB.logger.info(bB.lang.extra.waiting_internet.format(this.session_name)); !this.botState.closed && !this.botState.stop;) {
      if (aa.JyDXk(aa.SNppH, aa.SNppH)) {
        const af = aa.PUAyw(aa.sTCnr, a9.env.DEBUG_RESTART);
        let ag = [];
        if (this.priorityQueue?.paused) {
          this.priorityQueue.resume();
          ag.push(aa.ChQph);
        }
        if (this.deleteQueue?.paused) {
          this.deleteQueue.resume();
          ag.push(aa.QZWBE);
        }
        if (af && aa.DyDTC(ag.length, 0)) {
          aa.logger.info("[" + this.session_name + "] Resumed queues: " + ag.join(", "));
        }
        return ag;
      } else {
        const af = Math.min(aa.HAYKt(30000, Math.pow(2, ac)), a8);
        await aa.RdxHE(bm, af);
        ac++;
        if (await this.checkInternet(a7)) {
          bB.logger.info(bB.lang.extra.internet_restored.format(this.session_name));
          return !0;
        }
        if (aa.LExLo(a9, 0) && aa.DyDTC(aa.LPHWG(Date.now(), ab), a9)) {
          bB.logger.warn("[" + this.session_name + "] still offline after " + Math.round(aa.CaGui(aa.LPHWG(Date.now(), ab), 1000)) + "s — letting WA reconnect try anyway");
          return !1;
        }
        if (aa.uNJyr(aa.tpFlT(ac, 5), 0)) {
          bB.logger.info(bB.lang.extra.waiting_internet_still.format(this.session_name));
        }
      }
    }
    return !1;
  }
};
class dg {
  constructor() {
    const a7 = {
      YnPcz: function (a8, a9) {
        return a8(a9);
      },
      JxBBp: "../config.json",
      iPOEF: function (a8, a9) {
        return a8(a9);
      },
      awTlN: ";_;"
    };
    this.updates = [];
    this.sessions = {};
    this.jsonConfigExist = a7.YnPcz(bO, bX.join(__dirname, a7.JxBBp));
    if (this.jsonConfigExist) {
      this.sessionsNames = Object.keys(a7.iPOEF(require, bX.join(__dirname, a7.JxBBp))).map((a8, a9) => a9.toString(10));
    } else {
      this.sessionsNames = bC.SESSION_ID.split(a7.awTlN).map((a8, a9) => a9.toString(10));
    }
    bx.sessions = this.sessionsNames;
    for (const a8 of this.sessionsNames) {
      bx[a8] = {};
      this.sessions[a8] = new df(a8);
    }
  }
  async init() {
    const a7 = {
      Kxicz: function (a8, a9) {
        return a8 === a9;
      },
      ZFQOf: "true",
      klTGR: function (a8, a9) {
        return a8 === a9;
      },
      qvcKj: "VJbYw",
      xStdI: function (a8) {
        return a8();
      },
      efWPI: function (a8, a9) {
        return a8(a9);
      },
      apkva: "../plugins",
      Xejdl: function (a8, a9) {
        return a8 == a9;
      },
      ElBnI: ".js",
      xwdHI: function (a8, a9) {
        return a8 + a9;
      },
      OywKC: "../plugins/",
      EBbQo: function (a8, a9) {
        return a8 + a9;
      },
      gUrpu: " PLUGIN INSTALL Err: ",
      Byqtl: "Royih",
      sdikr: function (a8, a9) {
        return a8(a9);
      },
      JcnOq: function (a8) {
        return a8();
      },
      dGpKU: function (a8, a9) {
        return a8 === a9;
      },
      yOHhQ: "RpdzK",
      tKvuX: function (a8, a9) {
        return a8 > a9;
      },
      BXTvT: function (a8, a9) {
        return a8 !== a9;
      },
      YeLEE: "false",
      zUgdu: "Updating...\n\n",
      LvpKm: "auto",
      HTRXK: "uNlhU"
    };
    return new Promise(async (a8, a9) => {
      const aa = {
        cSRtk: function (ab, ac) {
          return a7.Kxicz(ab, ac);
        },
        xmnvW: a7.ZFQOf,
        otHXs: function (ab, ac) {
          return a7.klTGR(ab, ac);
        },
        Kndym: a7.qvcKj,
        uWcWJ: function (ab) {
          return a7.xStdI(ab);
        },
        TWRaQ: function (ab, ac) {
          return a7.efWPI(ab, ac);
        },
        eqvcq: a7.apkva,
        jgiCf: function (ab, ac) {
          return a7.Xejdl(ab, ac);
        },
        MrKil: a7.ElBnI,
        DoRKs: function (ab, ac) {
          return a7.xwdHI(ab, ac);
        },
        puAPe: a7.OywKC,
        GLZEC: function (ab, ac) {
          return a7.EBbQo(ab, ac);
        },
        ykiou: function (ab, ac) {
          return a7.xwdHI(ab, ac);
        },
        dbjPu: a7.gUrpu
      };
      if (a7.Kxicz(a7.Byqtl, a7.Byqtl)) {
        const ab = bG.simpleGit();
        try {
          ab.reset(bG.ResetMode.HARD, {}, ac => {
            if (aa.otHXs(aa.Kndym, aa.Kndym)) {
              if (ac) {
                return aa.uWcWJ(bE);
              }
            } else {
              if (aa.cSRtk(aa.xmnvW, ab.env.DEBUG_RESTART)) {
                ac.logger.warn("[" + this.session_name + "] findLid error for " + ad + ": " + af.message);
              }
              return;
            }
          });
        } catch (ac) {
          a7.sdikr(a9, ac.message);
          return a7.JcnOq(bE);
        }
        try {
          if (a7.dGpKU(a7.yOHhQ, a7.yOHhQ)) {
            const ad = await bB.isUpdate();
            if (ad && a7.tKvuX(ad.length, 0) && (this.updates = ad.length, a7.BXTvT(a7.YeLEE, bC.AUTO_UPDATE))) {
              bB.logger.info(a7.EBbQo(a7.zUgdu, ad.join("\n")));
              return await bB.updateNow(a7.LvpKm);
            }
          } else {
            a9.logger.info(aa);
          }
        } catch (ag) {
          if (a7.BXTvT(a7.HTRXK, a7.HTRXK)) {
            return null;
          } else {
            bB.logger.error(ag);
          }
        }
        a7.xStdI(a8);
      } else {
        ak.logger.info(al.lang.extra.plugin_install.format(this.session_name));
        const aj = aa.TWRaQ(am, an.join(ao, aa.eqvcq));
        for (const ak of aj) {
          if (aa.jgiCf(aa.MrKil, aw.extname(ak).toLowerCase())) {
            try {
              az.installPlugin(aa.DoRKs(aa.puAPe, ak), this.botState.id);
            } catch (al) {
              aB.logger.error(aa.GLZEC(aa.ykiou(ak, aa.dbjPu), al));
            }
          }
        }
        as.logger.info(at.lang.extra.plugins_installed.format(this.session_name));
        au[this.botState.id].pluginsCount.i = av[this.botState.id].commands.length;
      }
    });
  }
  async lvc() {
    // CLEAN-P2-UPDATE: the upstream version check used to fetch
    // package.json from the upstream repo on every connect and warn when
    // outdated. That remote check is REMOVED: this fork never phones
    // upstream. The local version is logged only.
    try {
      const localPkg = require("../package.json");
      bB.logger.info("[" + this.session_name + "] Levanter v" + localPkg.version + " (local build; upstream update check disabled).");
    } catch (aa) {}
  }
  async mg() {
    const a9 = {
      KNGWf: function (ah, ai) {
        return ah(ai);
      },
      vQShl: "sequelize",
      afHeV: "wakeys",
      acvRM: "type",
      cPAYr: "session",
      Ulrrx: "wacreds",
      Fqkzf: "gauths",
      cLyHZ: "filters",
      tMrwc: "chat",
      WfmWI: "pattern",
      Mlffj: "fakes",
      dmPJn: "warns",
      NqcxC: "jid",
      GuLAT: "personalMessages",
      QNFnx: "uid",
      ARHPW: "Plugins",
      pqdhO: "name",
      ruduj: "pdms",
      uWzth: function (ah, ai) {
        return ah === ai;
      },
      iaRBi: "TxyVf",
      roGED: function (ah, ai) {
        return ah === ai;
      },
      Glefz: "ffnwZ",
      YyDVU: function (ah, ai) {
        return ah === ai;
      },
      kKAKd: "Rmefl",
      pJizz: "qXMmQ",
      dEbei: "truecallers",
      TQxCZ: "budgets",
      inqZT: "msgs"
    };
    const aa = bC.DATABASE.getQueryInterface();
    const {
      DataTypes: ab
    } = a9.KNGWf(require, a9.vQShl);
    const ac = [{
      table: a9.afHeV,
      keys: [a9.acvRM, a9.cPAYr]
    }, {
      table: a9.Ulrrx,
      keys: [a9.acvRM, a9.cPAYr]
    }, {
      table: a9.Fqkzf,
      keys: [a9.acvRM, a9.cPAYr]
    }, {
      table: a9.cLyHZ,
      keys: [a9.tMrwc, a9.WfmWI, a9.cPAYr]
    }, {
      table: a9.Mlffj,
      keys: [a9.tMrwc, a9.cPAYr]
    }, {
      table: a9.dmPJn,
      keys: [a9.NqcxC, a9.tMrwc, a9.cPAYr]
    }, {
      table: a9.GuLAT,
      keys: [a9.QNFnx, a9.cPAYr]
    }, {
      table: a9.ARHPW,
      keys: [a9.pqdhO, a9.cPAYr]
    }, {
      table: a9.ruduj,
      keys: [a9.tMrwc, a9.cPAYr]
    }];
    const ad = await aa.showAllTables();
    for (const {
      table: ah,
      keys: ai
    } of ac) {
      try {
        if (a9.uWzth(a9.iaRBi, a9.iaRBi)) {
          if (ad.includes(ah)) {
            const aj = ah + "_composite_idx";
            const ak = await aa.showIndex(ah);
            if (!ak.some(al => al.name === aj)) {
              bC.logger.info("Applying unique constraint migration to " + ah + "...");
              const al = ai.join(", ");
              await bC.DATABASE.query("\n              DELETE FROM " + ah + "\n              WHERE id NOT IN (\n                SELECT MAX(id)\n                FROM " + ah + "\n                GROUP BY " + al + "\n              )\n            ");
              try {
                if (a9.roGED(a9.Glefz, a9.Glefz)) {
                  const am = {
                    unique: !0,
                    name: aj
                  };
                  await aa.addIndex(ah, ai, am);
                } else {
                  a8.flushAll();
                }
              } catch (ao) {}
            }
          }
        } else {
          try {
            ag = ah.E;
            ai = aj;
          } catch (aq) {}
        }
      } catch (aq) {
        if (a9.YyDVU(a9.kKAKd, a9.pJizz)) {
          a9.logger.error(aa);
        } else {
          bC.logger.error("Migration error for " + ah + ": " + aq.message);
        }
      }
    }
    const af = a9.cPAYr;
    const ag = await aa.showAllTables();
    for (const as of ag) {
      if ([a9.dEbei, a9.TQxCZ, a9.inqZT].includes(as)) {
        continue;
      }
      const at = await aa.describeTable(as);
      try {
        const au = {
          type: ab.STRING,
          allowNull: !1,
          defaultValue: "0"
        };
        if (!at[af]) {
          await aa.addColumn(as, af, au);
        }
      } catch (av) {
        bC.logger.error(av);
      }
    }
  }
  async connect() {
    const a7 = {
      QbPCa: function (a8, a9) {
        return a8 in a9;
      },
      yNEVP: function (a8, a9) {
        return a8 in a9;
      },
      nffsp: "env",
      wMxnC: function (a8, a9) {
        return a8(a9);
      },
      XMTxn: function (a8, a9) {
        return a8 * a9;
      },
      hEROb: function (a8, a9) {
        return a8 !== a9;
      },
      WNBGF: "jeWRr",
      FWqPu: "UIidB",
      QtiIm: "eVabz",
      ypcsq: "VPS",
      ANeAF: "DATABASE",
      oPWPi: "DATABASE_URL",
      zJskQ: "LOG_MSG",
      DoIXH: "BAILEYS_LOG_LVL",
      ndeHH: "KOYEB",
      qYzsE: "KOYEB_NAME",
      mQtpn: "KOYEB_API",
      jHOEH: "RENDER_NAME",
      irROs: "RENDER_API_KEY",
      xbfOw: "TIMEZONE",
      RUYQk: "AUTO_UPDATE",
      EkVQN: "PORT",
      NzTAa: function (a8, a9, aa) {
        return a8(a9, aa);
      },
      RjhYq: "../config.json",
      qzBDj: "utf8",
      QrZaO: function (a8, a9) {
        return a8 === a9;
      },
      tQcvN: "jpEkx",
      YkFQn: function (a8, a9) {
        return a8 == a9;
      },
      KxTUs: "boolean",
      TXfFG: "SECRET_",
      ABbjR: "string",
      NPxgC: function (a8, a9) {
        return a8(a9);
      },
      vbbEF: function (a8, a9) {
        return a8 != a9;
      },
      smNWY: function (a8, a9) {
        return a8 in a9;
      },
      inzta: function (a8, a9) {
        return a8(a9);
      },
      cYUqE: function (a8, a9) {
        return a8 in a9;
      },
      PJlEp: function (a8, a9) {
        return a8 in a9;
      },
      XoDkL: function (a8, a9) {
        return a8(a9);
      },
      lrOrT: function (a8, a9) {
        return a8 in a9;
      },
      DVFfO: ";_;",
      Xkerq: function (a8, a9) {
        return a8(a9);
      },
      mGBKs: function (a8, a9) {
        return a8(a9);
      },
      bQGws: function (a8, a9) {
        return a8(a9);
      },
      CaPGV: function (a8, a9) {
        return a8 === a9;
      },
      MsLUl: "WLssi",
      NvaLs: "MnnJQ"
    };
    await this.lvc();
    this.sessionsNames.forEach(a8 => {
      if (!a7.QbPCa(a8, bx)) {
        bx[a8] = {};
      }
      if (!a7.yNEVP(a7.nffsp, bx[a8])) {
        bx[a8].env = {};
      }
    });
    if (this.jsonConfigExist) {
      if (a7.hEROb(a7.QtiIm, a7.QtiIm)) {
        const a9 = aa.apply(ab, arguments);
        ac = null;
        return a9;
      } else {
        const a9 = [a7.ypcsq, a7.ANeAF, a7.oPWPi, a7.zJskQ, a7.DoIXH, a7.ypcsq, a7.ndeHH, a7.qYzsE, a7.mQtpn, a7.jHOEH, a7.irROs, a7.xbfOw, a7.RUYQk, a7.EkVQN, "TZ"];
        const aa = JSON.parse(a7.NzTAa(bQ, bX.join(__dirname, a7.RjhYq), a7.qzBDj));
        const ab = Object.keys(aa);
        const ac = this.sessionsNames.reduce((ad, af, ag) => {
          ad[af] = ab[ag] || null;
          return ad;
        }, {});
        for (const ad of this.sessionsNames) {
          if (a7.QrZaO(a7.tQcvN, a7.tQcvN)) {
            const af = await bB.getVars(ad);
            for (const ah in af) {
              if (!a7.YkFQn(a7.KxTUs, typeof af[ah]) && !ah.startsWith(a7.TXfFG)) {
                if (a7.YkFQn(a7.ABbjR, typeof af[ah])) {
                  bx[ad].env[ah] = a7.NPxgC(cI, af[ah]);
                }
              }
            }
            const ag = ac[ad];
            if (ag && aa[ag]) {
              for (const ai in bC) {
                if (a7.vbbEF(a7.ABbjR, typeof bC[ai]) || a7.smNWY(ai, bx[ad].env)) {
                  continue;
                }
                const aj = aa[ag][ai] ?? bx[ad].env[ai] ?? bC[ai];
                if (a9.includes(ai) && !process.env[ai]) {
                  process.env[ai] = aj;
                }
                bx[ad].env[ai] = a7.inzta(cI, aj);
                if (!a7.cYUqE(ai, bx[ad].env)) {
                  bx[ad].env[ai] = a7.PJlEp(ai, process.env) ? "" : bC[ai];
                }
              }
            }
          } else {
            this.activeIntervals.delete(aa);
            a7.wMxnC(ab, ac);
          }
        }
      }
    } else {
      for (const al of this.sessionsNames) {
        const am = await bB.getVars(al);
        for (const an in am) {
          if (!a7.YkFQn(a7.KxTUs, typeof am[an]) && !an.startsWith(a7.TXfFG)) {
            if (a7.YkFQn(a7.ABbjR, typeof am[an])) {
              bx[al].env[an] = a7.XoDkL(cI, am[an]);
            }
          }
        }
        for (const ao in bC) {
          if (a7.vbbEF(a7.KxTUs, typeof bC[ao]) && !a7.lrOrT(ao, bx[al].env) && a7.YkFQn(a7.ABbjR, typeof bC[ao])) {
            const ap = bC[ao].split(a7.DVFfO);
            if (a7.hEROb(undefined, ap[al])) {
              bx[al].env[ao] = a7.Xkerq(cI, ap[al]);
            } else {
              bx[al].env[ao] = a7.PJlEp(ao, process.env) ? "" : bC[ao];
            }
          }
        }
      }
    }
    await this.mg();
    await bC.DATABASE.sync();
    await cD.initMessageStore();
    await this.init();
    for (const aq of this.sessionsNames) {
      bx[aq].env.WARN_LIMIT = a7.mGBKs(isNaN, a7.inzta(Number, bx[aq].env.WARN_LIMIT)) ? 3 : a7.bQGws(Number, bx[aq].env.WARN_LIMIT);
      bx[aq].SUDO_MAP = bB.parseNum(bx[aq].env.SUDO);
      bx.preparevars(aq);
      try {
        if (a7.CaPGV(a7.MsLUl, a7.NvaLs)) {
          return null;
        } else {
          await this.sessions[aq].init(this.updates);
          await new Promise(as => {
            const at = {
              IpMNq: function (au, av) {
                return a7.XMTxn(au, av);
              }
            };
            if (a7.hEROb(a7.WNBGF, a7.FWqPu)) {
              this.sessions[aq].connect(() => as());
            } else {
              const av = new aa(at.IpMNq(1000, ab)).toISOString();
              ac.logger.warn("[" + this.session_name + "] reach-out time-lock ACTIVE (" + this.botState.reachoutLock.type + ") until " + av + " — new-chat messages/calls to unknown people may be rejected (463)");
            }
          });
          await bB.sleep(5000);
        }
      } catch (as) {
        bB.logger.error("Error session " + bC.SESSION_ID.split(a7.DVFfO)[aq]);
        bB.logger.error(as);
      }
    }
  }
  async close() {
    for (const a7 in this.sessions) {
      if (this.sessions[a7]) {
        await this.sessions[a7].close(true);
      }
    }
  }
}
exports.Client = dg;
console.info = function () {
  const a9 = {
    CSJSX: "Closing",
    MPEAe: "Removing old"
  };
  const aa = bL.format(...arguments);
  if (!aa.startsWith(a9.CSJSX) && !aa.startsWith(a9.MPEAe)) {
    return bB.logger.info(...arguments);
  }
};
console.warn = function () {
  const a9 = {
    IhLuz: "Closing",
    JMLoy: "Decrypted"
  };
  const aa = bL.format(...arguments);
  if (!aa.startsWith(a9.IhLuz) && !aa.startsWith(a9.JMLoy)) {
    return bB.logger.warn(...arguments);
  }
};
console.error = function () {
  const a9 = {
    qzfCU: "Session error",
    LtYTt: "Failed to decrypt",
    XOgmu: "`punycode`"
  };
  const aa = bL.format(...arguments);
  if (!aa.startsWith(a9.qzfCU) && !aa.startsWith(a9.LtYTt) && !aa.includes(a9.XOgmu)) {
    return bB.logger.error(...arguments);
  }
};