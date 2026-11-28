const bV = require("fs-extra");
const {
  join: bW
} = require("path");
const {
  default: bX
} = require("axios");
const {
  loadBaileys: bY
} = require("./baileys");
let bZ;
let c0;
let c1;
let c2;
let c3;
let c4;
let c5;
let c6;
let c7;
const c8 = require("../config");
const c9 = require("./events");
const ca = require("./index");
const {
  Message: cb
} = require("./class/index");
const cc = {};
const {
  getPmMessage: cd,
  setPmMessage: cf
} = require("./db");
const {
  setMsgs: cg
} = require("./db/store");
const ch = require("./config");
const {
  secondsToHms: ci,
  getFloor: cj,
  isUrl: ck,
  expiration: cl,
  isFeatureEnabled: cm
} = require("./utils");
const {
  isGroupStatusPost: cn
} = require("./groupStatus");
const co = a7 => (/type\/(gif|mp4|sticker|image|audio)/.exec(a7) || [])[1];
if (!bV.existsSync(bW(__dirname, "../media/mention/"))) {
  bV.mkdirSync(bW(__dirname, "../media/mention/"));
}
const cp = {
  done: false,
  path: "",
  message: "",
  type: ""
};
const cq = {
  a: false,
  json: {}
};
const cr = ["⏳", "✅", "❌", ""];
const cs = new RegExp("^(kick|warn|dlt)");
const ct = a7 => a7.match(/(http|https):\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:\/~+#-]*[\w@?^=%&amp;\/~+#-])?/g);
const cu = (process.env.DEV_NUMBER || "").trim(); // CLEAN (F03): hardcoded developer number removed; set DEV_NUMBER in env if you need a dev identity, default none.
const cw = true;
const cx = cp;
const cz = a7 => {
  if (a7) {
    return a7.replace(/:\d+/, "");
  }
};
const cA = cq;
const cB = new RegExp("afkrey");
async function cC(a8) {
  const a9 = {
    KKQOQ: function (ab, ac) {
      return ab in ac;
    },
    JIvag: "jpegThumbnail",
    qKBGd: function (ab, ac) {
      return ab !== ac;
    },
    jsRBG: "gOdSk"
  };
  const aa = a9;
  if (!a8.linkPreview) {
    return a8;
  }
  if (a8.linkPreview.thumbnail) {
    const {
      buffer: ab
    } = await ca.getBuffer(a8.linkPreview.thumbnail, true);
    if (ab) {
      a8.linkPreview.thumbnail = ab;
    }
  }
  if (aa.KKQOQ(aa.JIvag, a8.linkPreview)) {
    if (aa.qKBGd(aa.jsRBG, aa.jsRBG)) {
      a9.logger.error(aa);
    } else {
      const {
        buffer: ad
      } = await ca.getBuffer(a8.linkPreview.jpegThumbnail, true);
      if (ad) {
        a8.linkPreview.jpegThumbnail = await d6.genThumbnail(ad);
      }
    }
  }
}
const cG = a7 => a7 + "@lid";
const cH = a7 => a7 && typeof a7 == "string" ? a7.length > 30 ? "android" : a7.length != 20 || a7.startsWith("RGNK") ? a7.substring(0, 3) === "3EB" ? "web" : a7.length == 18 ? "win" : "bot" : "ios" : a7;
const cI = {};
const cJ = {
  gif: "video",
  mp4: "video",
  sticker: "sticker",
  image: "image",
  audio: "audio"
};
const cK = {
  gif: "video/mp4",
  mp4: "video/mp4",
  sticker: "image/webp",
  audio: "audio/ogg; codecs=opus",
  image: "image/png"
};
const cL = {
  gif: ".mp4",
  mp4: ".mp4",
  sticker: ".webp",
  audio: ".opus",
  image: ".jpeg"
};
// CLEAN (F04): phone-home telemetry removed — the levanter-plugin.levanter.site
// constants and the /xerror + /analytics POSTs (every pattern command + every
// handler error, including the full message object) are deleted. No telemetry
// is sent anywhere now; if telemetry is ever wanted it must be opt-in and
// must never carry message content or phone numbers.
const cQ = (a8, a9) => {
  const ab = {
    HrnUs: "extendedTextMessage",
    jilAX: "imageMessage",
    xXwsk: "videoMessage",
    IrzYg: "documentMessage",
    pShdX: "listResponseMessage",
    OdWvm: "buttonsResponseMessage",
    xfxNO: "templateButtonReplyMessage",
    UAFgn: "eventMessage"
  };
  let ac = "";
  switch (a9) {
    case ab.HrnUs:
      ac = a8.extendedTextMessage.text;
      break;
    case ab.jilAX:
      ac = a8.imageMessage.caption;
      break;
    case ab.xXwsk:
      ac = a8.videoMessage.caption;
      break;
    case ab.IrzYg:
      ac = a8.documentMessage.caption;
      break;
    case ab.pShdX:
      ac = a8.listResponseMessage.singleSelectReply.selectedRowId;
      break;
    case ab.OdWvm:
      ac = a8.buttonsResponseMessage.selectedButtonId;
      break;
    case ab.xfxNO:
      ac = a8.templateButtonReplyMessage.selectedId;
      break;
    case ab.UAFgn:
      ac = a8.eventMessage.action;
      break;
    default:
      ac = a8.conversation;
  }
  return ac;
};
const cR = a9 => {
  const aa = {
    xLkgA: function (af, ag) {
      return af === ag;
    },
    fJdEb: "null",
    QsVyc: function (af, ag) {
      return af === ag;
    },
    aRIJK: "false",
    CKPBU: function (af, ag) {
      return af > ag;
    }
  };
  const ab = aa;
  const ac = {
    enabled: false
  };
  if (!a9 || ab.xLkgA(ab.fJdEb, a9) || ab.QsVyc(ab.aRIJK, a9)) {
    return ac;
  }
  const ad = a9.trim().split(/\s+/);
  return {
    enabled: true,
    destination: ad[0],
    scope: ab.CKPBU(ad.length, 1) ? ad[1].toLowerCase() : null
  };
};
const cS = (a8, a9) => {
  const ab = {
    NFxVK: "@g.us",
    IYJkS: "no-gm",
    kVgzo: "no-pm"
  };
  if (!a8) {
    return true;
  }
  const ac = a9.endsWith(ab.NFxVK);
  switch (a8) {
    case "pm":
    case ab.IYJkS:
      return !ac;
    case "gm":
    case ab.kVgzo:
      return ac;
    default:
      return true;
  }
};
const cT = (a7, a8, a9) => a7 === "g" ? a8 : a7 === "p" || a7 === "on" ? a9 : a7;
const cU = (a8, a9) => {
  const aa = {
    KIWHP: function (ah, ai) {
      return ah === ai;
    },
    GOCMq: "false",
    hgFza: function (ah, ai) {
      return ah === ai;
    },
    zSFge: "null",
    SLNoV: function (ah, ai) {
      return ah === ai;
    },
    SobPp: "true",
    hTcBr: "@g.us"
  };
  const ab = aa;
  if (!a8 || ab.KIWHP(ab.GOCMq, a8) || ab.hgFza(ab.zSFge, a8)) {
    return false;
  }
  if (ab.SLNoV(ab.SobPp, a8)) {
    return true;
  }
  const [ac, ad] = a8.split(/\bignore\b/);
  if (ad && ca.parsedJid(ad).includes(a9)) {
    return false;
  }
  const af = ac.trim().split(/[\s,]+/).filter(Boolean);
  if (!af.length) {
    return true;
  }
  const ag = a9.endsWith(ab.hTcBr);
  return af.some(ah => ah === "p" ? !ag : ah === "g" ? ag : ah === a9);
};
const cX = require("./sendMessage");
const {
  LRUCache: cY
} = require("./db/nr");
const cZ = new cY(1000, 3600000);
const d0 = new cY(1000, 3600000);
const d1 = (a8, a9, aa) => {
  const ab = {
    foObq: function (ah, ai) {
      return ah !== ai;
    }
  };
  const ac = ab;
  if (!a8) {
    return;
  }
  const ad = cZ.get(a8);
  if (ac.foObq(undefined, ad)) {
    return ad;
  }
  const af = a9.participants.find(ah => ah.lid === a8);
  if (!af) {
    return;
  }
  const ag = aa.includes(ca.jidToNum(af.phoneNumber));
  cZ.set(a8, ag);
  return ag;
};
const d2 = a8 => {
  const a9 = {
    oCxjj: "participant_remove",
    BlORJ: function (ag, ah) {
      return ag !== ah;
    },
    Oxyjw: "false",
    oAeqr: "prepare_message",
    aQcVT: "&mention",
    YHOvM: function (ag, ah) {
      return ag === ah;
    },
    saeMB: "null",
    KwDwl: "true",
    WKgWG: "@g.us",
    AgYDV: function (ag, ah) {
      return ag > ah;
    },
    ZJKMZ: "JiDWj",
    IlalM: "RRZhj",
    AvnIj: "eTWRs"
  };
  const aa = a9;
  const ab = ca.parseNum(ch[a8].env.WHITE_LIST).map(ca.numToJid);
  let ac = ca.parseNum(ch[a8].env.SUDO).map(ca.numToJid).map(ca.jidToNum);
  let ad = ca.parseNum(ch[a8].env.GROUP_ADMINS).map(ca.numToJid);
  ch[a8].adminsjid = ad;
  ch[a8].sca = aa.AgYDV(ad.length, 0);
  ch[a8].TEMP_SUDO = ac.slice(0, 20);
  const af = ch[a8].env.ANTIWORDS.split(",").filter(Boolean).map((ag = "") => new RegExp(ag.trim(), "ui"));
  ch[a8].regexes = af;
  ch[a8].DISABLE_BOT_JIDS = ca.parsedJid(ch[a8].env.DISABLE_BOT);
  ch[a8].WHITE_LIST_MAP = ab;
  if (ch[a8].env.MENTION) {
    try {
      if (aa.BlORJ(aa.ZJKMZ, aa.IlalM)) {
        ch[a8].parsedMention = JSON.parse(ch[a8].env.MENTION);
      } else {
        ar[as.participant] = 1;
        try {
          const ah = {
            type: aa.oCxjj,
            chat: aL.remoteJid,
            participant: aM.participant
          };
          const ai = {
            mentionedJid: [aV.participant]
          };
          const aj = {
            contextInfo: ai
          };
          aK.queue.push(ah);
          if (aa.BlORJ(aa.Oxyjw, aN[aO.session].env.ANTISPAM_MSG)) {
            aP.queue.push({
              type: aa.oAeqr,
              chat: aQ.remoteJid,
              message: {
                text: aR[aS.session].env.ANTISPAM_MSG.replace(aa.aQcVT, "@" + aT.jidToNum(aU.participant))
              },
              options: aj
            });
          }
        } catch (ak) {
          aZ.logger.error(ak, "[ANTISPAM] Failed to kick " + b0.participant + " from " + b1.remoteJid);
        } finally {
          delete b2[b3.participant];
        }
      }
    } catch (ah) {
      if (aa.BlORJ(aa.AvnIj, aa.AvnIj)) {
        if (!ai || aa.YHOvM(aa.Oxyjw, aj) || aa.YHOvM(aa.saeMB, ak)) {
          return false;
        }
        if (aa.YHOvM(aa.KwDwl, al)) {
          return true;
        }
        const [aj, ak] = am.split(/\bignore\b/);
        if (ak && an.parsedJid(ak).includes(ao)) {
          return false;
        }
        const al = aj.trim().split(/[\s,]+/).filter(ap);
        if (!al.length) {
          return true;
        }
        const am = aq.endsWith(aa.WKgWG);
        return al.some(ax => ax === "p" ? !am : ax === "g" ? am : ax === aj);
      } else {
        ch[a8].parsedMention = null;
      }
    }
  } else {
    ch[a8].parsedMention = null;
  }
};
ch.preparevars = d2;
let d3 = require("./antilink");
let d4 = require("./misc");
const d5 = require("crypto");
const d6 = require("./constant");
const d7 = () => {
  const a9 = {
    BocEA: "hex"
  };
  global.sock = d5.randomBytes(3).toString(a9.BocEA);
};
const da = {
  value: false,
  writable: cw
};
d6.writeStream(global, "shift", da);
const db = require("./tictactoe");
const dc = require("path");
let dd = 0;
const df = a7 => {
  let a8 = a7[dd];
  if (!a8) {
    dd = 0;
    a8 = a7[dd];
  }
  dd++;
  return a8;
};
const dg = (a7, a8, a9, aa, ab) => ({
  ...a7,
  commands: a8,
  PREFIX: a9,
  ...aa,
  pluginsCount: ab
});
const dh = ["setvar", "setsudo", "zushi"];
const di = async (a7, a8, a9, aa) => {
  const ab = {
    wKijX: "handleAntiWordViolation failed",
    pcwJH: function (af, ag) {
      return af !== ag;
    },
    fwdDy: "vLYHa",
    nNqYv: function (af, ag, ah) {
      return af(ag, ah);
    },
    ePQyh: function (af, ag, ah) {
      return af(ag, ah);
    },
    KwBWU: function (af, ag) {
      return af === ag;
    },
    BJefh: "audio",
    wtuWi: "pgGWL",
    fsihN: "opus",
    eGACt: function (af, ag) {
      return af === ag;
    },
    myeib: "sticker",
    zhNjS: function (af, ag) {
      return af !== ag;
    },
    EZNQo: "Ablkw",
    dDQXI: "APYIb",
    ysTlY: ".webp",
    AMNlx: "image",
    iDoIU: function (af, ag) {
      return af + ag;
    },
    jKIZu: function (af, ag) {
      return af === ag;
    },
    XymeK: "lWdXd",
    eSGNJ: "tgOLE"
  };
  const ac = await ca.getBuffer(a7, false);
  let ad = ac.buffer;
  if (!ad) {
    return ac.error;
  }
  try {
    if (ab.pcwJH(ab.fwdDy, ab.fwdDy)) {
      delete a9[aa];
    } else {
      const ag = ab.nNqYv(bW, d6.TEMP_DIR, ac.name);
      bV.writeFileSync(ag, ad);
      const ah = ab.ePQyh(bW, __dirname, "../media/mention/" + aa + a8);
      if (ab.KwBWU(ab.BJefh, a9)) {
        if (ab.KwBWU(ab.wtuWi, ab.wtuWi)) {
          const ai = await ca.getFfmpegBuffer(ag, "" + aa + a8, ab.fsihN);
          bV.writeFileSync(ah, ai);
        } else {
          delete ab[ac.session].temp.spamLocks[ad.remoteJid][af.participant];
        }
      } else if (ab.eGACt(ab.myeib, a9)) {
        if (ab.zhNjS(ab.EZNQo, ab.dDQXI)) {
          const ak = await ca.sticker("" + aa + a8.replace(ab.ysTlY, ""), ag, ab.eGACt(ab.AMNlx, ac.type) ? 1 : 2, aa);
          bV.writeFileSync(ah.endsWith(ab.ysTlY) ? ah : ab.iDoIU(ah, ab.ysTlY), ak);
        } else {
          a9.logger.error(aa, ab.wKijX);
        }
      } else {
        bV.writeFileSync(ah, ad);
        if (bV.existsSync(ag)) {
          bV.unlinkSync(ag);
        }
      }
    }
  } catch (am) {
    if (ab.jKIZu(ab.XymeK, ab.eSGNJ)) {
      ac[ad].parsedMention = af.parse(ag[ah].env.MENTION);
    } else {
      return am;
    }
  }
};
async function dj(ah, ai, aj, ak, al, am) {
  const an = {
    NZMvF: function (ap, aq) {
      return ap(aq);
    },
    QiFQo: function (ap, aq) {
      return ap + aq;
    },
    knmKP: function (ap, aq) {
      return ap + aq;
    },
    OPTeB: "return (function() ",
    JdFeN: "{}.constructor(\"return this\")( )",
    VyqiB: function (ap) {
      return ap();
    },
    XDvgg: "[TEST] executeWarnAction called:",
    cfTRD: function (ap, aq) {
      return ap === aq;
    },
    duiDU: "xnHOB",
    JzfBI: "MjCbg",
    liKnR: function (ap, aq) {
      return ap > aq;
    },
    SrXIc: "prepare_message",
    pQvqP: "&mention",
    JxyED: "participant_remove",
    QrMFB: function (ap, aq) {
      return ap === aq;
    },
    PXtxa: "SCbcn",
    pVjKR: function (ap, aq) {
      return ap - aq;
    },
    XTScv: "{mention}",
    dZrTQ: "&remaining",
    BQqwg: "{remaining}",
    sSkTM: "&warn",
    NGsFI: "{warn}",
    QuAkz: "{0}",
    HeLAA: "{1}",
    UKyEK: "{2}",
    hGPEr: function (ap, aq) {
      return ap !== aq;
    },
    mEDPQ: "YkdOY",
    CzQWL: "executeWarnAction failed"
  };
  const ao = {
    participant: ah,
    groupJid: ai,
    sessionId: aj
  };
  console.log(an.XDvgg, ao);
  try {
    if (an.cfTRD(an.duiDU, an.JzfBI)) {
      if (ab) {
        const aq = ag.apply(ah, arguments);
        ai = null;
        return aq;
      }
    } else {
      const aq = ch[aj];
      const ar = aq.env.WARN_LIMIT || 3;
      const as = await ca.setWarn(ah, ai, aj, ar);
      if (an.liKnR(as, ar)) {
        if (!(await ca.isAdmin(am.participants, al.user.jid))) {
          ak.queue.push({
            type: an.SrXIc,
            chat: ai,
            message: {
              text: ca.lang.plugins.common.not_admin
            }
          });
          return;
        }
        if (await ca.isAdmin(am.participants, ah)) {
          ak.queue.push({
            type: an.SrXIc,
            chat: ai,
            message: {
              text: ca.lang.plugins.warn.cannot_remove_admin
            }
          });
          return;
        }
        const at = "@" + ca.jidToNum(ah);
        const au = aq.env.WARN_KICK_MESSAGE?.replace(an.pQvqP, at) || ca.lang.plugins.warn.kick_default.format(at);
        const av = {
          text: au
        };
        const aw = {
          mentionedJid: [ah]
        };
        const ax = {
          contextInfo: aw
        };
        const ay = {
          type: an.SrXIc,
          chat: ai,
          message: av,
          options: ax
        };
        ak.queue.push(ay);
        await ca.deleteWarn(ah, ai, aj);
        ak.queue.push({
          type: an.JxyED,
          chat: ai,
          participant: ah
        });
      } else if (an.QrMFB(an.PXtxa, an.PXtxa)) {
        const az = "@" + ca.jidToNum(ah);
        const aA = an.pVjKR(ar, as);
        const aB = (aq.env.WARN_MESSAGE || ca.lang.plugins.warn.warn_default).replace(an.pQvqP, az).replace(an.XTScv, az).replace(an.dZrTQ, aA).replace(an.BQqwg, aA).replace(an.sSkTM, ar).replace(an.NGsFI, ar).replace(an.QuAkz, az).replace(an.HeLAA, aA).replace(an.UKyEK, ar);
        const aC = {
          text: aB
        };
        const aD = {
          mentionedJid: [ah]
        };
        const aE = {
          contextInfo: aD
        };
        const aF = {
          type: an.SrXIc,
          chat: ai,
          message: aC,
          options: aE
        };
        ak.queue.push(aF);
      } else {
        a9 = aa;
      }
    }
  } catch (aH) {
    if (an.hGPEr(an.mEDPQ, an.mEDPQ)) {
      const aJ = SnDPDt.NZMvF(a9, SnDPDt.QiFQo(SnDPDt.knmKP(SnDPDt.OPTeB, SnDPDt.JdFeN), ");"));
      aa = SnDPDt.VyqiB(aJ);
    } else {
      ca.logger.error(aH, an.CzQWL);
    }
  }
}
async function dk(a7, a8, a9, aa, ab, ac, ad) {
  const af = {
    FoSsN: function (ah, ai) {
      return ah - ai;
    },
    bOfkx: "&mention",
    ZNEaX: "{mention}",
    gkqxF: "&remaining",
    CuCrC: "{remaining}",
    bxITB: "&warn",
    acaZH: "{warn}",
    ASNhY: "{0}",
    WTNrE: "{1}",
    jTpvb: "{2}",
    cMLYT: "prepare_message",
    TtZoy: function (ah, ai) {
      return ah !== ai;
    },
    rVgiu: "fulfilled",
    EZtKk: "bulk_delete",
    zGYBm: function (ah, ai) {
      return ah === ai;
    },
    GhNiY: "kick",
    yMdGG: "participant_remove",
    ntCBC: "warn",
    CYFKE: function (ah, ai, aj, ak, al, am, an) {
      return ah(ai, aj, ak, al, am, an);
    },
    CIEcg: "ObFsG",
    Ldwdd: "KdMlT",
    uuIYQ: "handleAntiWordViolation failed"
  };
  if (af.TtZoy(af.rVgiu, a7.status) || !a7.value) {
    return;
  }
  const ag = a7.value;
  if (ag && a8.botIsAdmin) {
    try {
      await ca.markDeleted(a8.session, a9.id);
      ab.deleteQueue.push({
        type: af.EZtKk,
        chat: a9.remoteJid,
        key: a9,
        delay: 300,
        options: {}
      });
      if (af.zGYBm(af.GhNiY, ag)) {
        await ab.queue.push({
          type: af.yMdGG,
          chat: a9.remoteJid,
          participant: a8.participant
        });
      } else if (af.zGYBm(af.ntCBC, ag)) {
        await af.CYFKE(dj, a8.participant, a9.remoteJid, a8.session, ab, ac, ad);
      }
    } catch (ah) {
      if (af.TtZoy(af.CIEcg, af.Ldwdd)) {
        ca.logger.error(ah, af.uuIYQ);
      } else {
        const aj = "@" + ak.jidToNum(al);
        const ak = af.FoSsN(am, an);
        const al = (ao.env.WARN_MESSAGE || ap.lang.plugins.warn.warn_default).replace(af.bOfkx, aj).replace(af.ZNEaX, aj).replace(af.gkqxF, ak).replace(af.CuCrC, ak).replace(af.bxITB, aq).replace(af.acaZH, ar).replace(af.ASNhY, aj).replace(af.WTNrE, ak).replace(af.jTpvb, as);
        const am = {
          text: al
        };
        const an = {
          mentionedJid: [av]
        };
        const ao = {
          contextInfo: an
        };
        const ap = {
          type: af.cMLYT,
          chat: au,
          message: am,
          options: ao
        };
        at.queue.push(ap);
      }
    }
  }
}
async function dl(a8, a9, aa, ab, ac, ad) {
  const af = {
    PqSka: function (ai, aj) {
      return ai === aj;
    },
    BlWlS: "null",
    GhAcg: function (ai, aj) {
      return ai === aj;
    },
    xsUpQ: "false",
    IFdoq: function (ai, aj) {
      return ai > aj;
    },
    jbnNd: "(((.+)+)+)+$",
    ouvSk: "prepare_message",
    huDqX: function (ai, aj) {
      return ai !== aj;
    },
    nbHHe: "fulfilled",
    VNoow: "[TEST] handleAntiSpamViolation skipped:",
    smYVY: "bulk_delete",
    SAaNe: function (ai, aj) {
      return ai + aj;
    },
    jiKxT: function (ai, aj) {
      return ai(aj);
    },
    YxfpR: function (ai, aj) {
      return ai * aj;
    },
    JuvAp: function (ai, aj) {
      return ai === aj;
    },
    vjwRN: "kick",
    bdXtY: function (ai, aj) {
      return ai in aj;
    },
    aEUza: function (ai, aj) {
      return ai === aj;
    },
    aMtcf: "hLcqN",
    iBnJP: "XWHNK",
    yiKKG: function (ai, aj) {
      return ai !== aj;
    },
    NymfQ: "tEFzM",
    RGRvK: "participant_remove",
    ouBIL: function (ai, aj) {
      return ai !== aj;
    },
    qeIkp: "&mention",
    RCQiL: "BcovG",
    fEhtc: function (ai, aj) {
      return ai === aj;
    },
    pStph: "warn",
    zZzJh: function (ai, aj, ak, al, am, an, ao) {
      return ai(aj, ak, al, am, an, ao);
    },
    weNoe: "[TEST] handleAntiSpamViolation ERROR:",
    BCoXi: "handleAntiSpamViolation failed"
  };
  if (af.huDqX(af.nbHHe, a8.status) || !a8.value) {
    return;
  }
  const ag = a8.value;
  if (!ag.isSpam || !a9.botIsAdmin) {
    console.log(af.VNoow, {
      isSpam: ag.isSpam,
      botIsAdmin: a9.botIsAdmin
    });
    return;
  }
  const {
    action: ah
  } = ag;
  ch[a9.session].temp.spamLocks ||= {};
  ch[a9.session].temp.spamLocks[aa.remoteJid] ||= {};
  if (!ch[a9.session].temp.spamLocks[aa.remoteJid][a9.participant]) {
    ch[a9.session].temp.spamLocks[aa.remoteJid][a9.participant] = true;
    try {
      const ai = (ch[a9.session].temp.spam?.[aa.remoteJid]?.[a9.participant]?.keys || []).filter(aj => aj.participant === a9.participant);
      for (const aj of ai) {
        await ca.markDeleted(a9.session, aj.id);
        ab.deleteQueue.push({
          type: af.smYVY,
          chat: aa.remoteJid,
          key: aj,
          delay: af.SAaNe(500, af.jiKxT(cj, af.YxfpR(1000, Math.random()))),
          options: {}
        });
      }
      if (af.JuvAp(af.vjwRN, ah)) {
        if (!af.bdXtY(a9.participant, cc)) {
          if (af.aEUza(af.aMtcf, af.iBnJP)) {
            const al = {
              enabled: false
            };
            if (!ab || af.PqSka(af.BlWlS, ac) || af.GhAcg(af.xsUpQ, ad)) {
              return al;
            }
            const am = af.trim().split(/\s+/);
            return {
              enabled: true,
              destination: am[0],
              scope: af.IFdoq(am.length, 1) ? am[1].toLowerCase() : null
            };
          } else {
            cc[a9.participant] = 1;
            try {
              if (af.yiKKG(af.NymfQ, af.NymfQ)) {
                return a9.toString().search(ligTqP.jbnNd).toString().constructor(aa).search(ligTqP.jbnNd);
              } else {
                const am = {
                  type: af.RGRvK,
                  chat: aa.remoteJid,
                  participant: a9.participant
                };
                ab.queue.push(am);
                if (af.ouBIL(af.xsUpQ, ch[a9.session].env.ANTISPAM_MSG)) {
                  ab.queue.push({
                    type: af.ouvSk,
                    chat: aa.remoteJid,
                    message: {
                      text: ch[a9.session].env.ANTISPAM_MSG.replace(af.qeIkp, "@" + ca.jidToNum(a9.participant))
                    },
                    options: {
                      contextInfo: {
                        mentionedJid: [a9.participant]
                      }
                    }
                  });
                }
              }
            } catch (an) {
              if (af.yiKKG(af.RCQiL, af.RCQiL)) {
                const ap = {
                  mentionedJid: [aj.participant]
                };
                const aq = {
                  contextInfo: ap
                };
                const ar = "@" + af.jidToNum(ag.participant) + " voted for " + ah.message.reactionMessage.text + "\n\n" + ai;
                const as = aq;
                const at = {
                  text: ar
                };
                const au = {
                  type: af.ouvSk,
                  chat: al.remoteJid,
                  message: at,
                  options: as
                };
                ak.queue.push(au);
                return;
              } else {
                ca.logger.error(an, "[ANTISPAM] Failed to kick " + a9.participant + " from " + aa.remoteJid);
              }
            } finally {
              delete cc[a9.participant];
            }
          }
        }
      } else if (af.fEhtc(af.pStph, ah)) {
        await af.zZzJh(dj, a9.participant, aa.remoteJid, a9.session, ab, ac, ad);
      }
    } catch (ap) {
      console.error(af.weNoe, ap.message, ap.stack);
      ca.logger.error(ap, af.BCoXi);
    } finally {
      delete ch[a9.session].temp.spamLocks[aa.remoteJid][a9.participant];
    }
  }
}
async function dm(a7, a8, a9, aa, ab, ac) {
  const ad = {
    CnNDw: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    Nvgyo: "prepare_message",
    XQCRC: function (ag, ah) {
      return ag !== ah;
    },
    BkBZK: "fulfilled",
    MaXGb: "bulk_delete",
    EJlwQ: function (ag, ah) {
      return ag === ah;
    },
    YTfFU: "kick",
    wAMMP: "participant_remove",
    DeBtx: function (ag, ah) {
      return ag === ah;
    },
    QpULg: "warn",
    ixkSD: function (ag, ah, ai, aj, ak, al, am) {
      return ag(ah, ai, aj, ak, al, am);
    },
    rFklg: function (ag, ah) {
      return ag === ah;
    },
    PQsgE: "fiqha",
    TuKya: "ybwbX",
    zSpAo: "handleAntiLinkViolation failed"
  };
  if (ad.XQCRC(ad.BkBZK, a7.status) || !a7.value) {
    return;
  }
  const af = a7.value;
  if (af && a8.botIsAdmin) {
    try {
      await ca.markDeleted(a8.session, a9.id);
      aa.deleteQueue.push({
        type: ad.MaXGb,
        chat: a9.remoteJid,
        key: a9,
        delay: 300,
        options: {}
      });
      if (ad.EJlwQ(ad.YTfFU, af)) {
        await aa.queue.push({
          type: ad.wAMMP,
          chat: a9.remoteJid,
          participant: a8.participant
        });
      } else if (ad.DeBtx(ad.QpULg, af)) {
        await ad.ixkSD(dj, a8.participant, a9.remoteJid, a8.session, aa, ab, ac);
      }
    } catch (ag) {
      if (ad.rFklg(ad.PQsgE, ad.TuKya)) {
        const ai = aj.readFileSync(ad.CnNDw(ak, al, "../media/mention/" + am.session + an));
        const aj = {
          [aq[ar]]: ai,
          ...as
        };
        const ak = {
          type: ad.Nvgyo,
          chat: ap.remoteJid,
          message: aj,
          options: at
        };
        ao.queue.push(ak);
      } else {
        ca.logger.error(ag, ad.zSpAo);
      }
    }
  }
}
let dn = false;
async function dp(a7, a8, a9, aa, ab, ac, ad, af) {
  const ag = {
    sSagz: "[TEST] processSecurityChecks START:",
    EyYli: "[TEST] Anti-Spam Condition Check:",
    DXXnH: function (ah, ai) {
      return ah && ai;
    },
    nIAcR: function (ah, ai, aj, ak, al, am, an, ao) {
      return ah(ai, aj, ak, al, am, an, ao);
    },
    FzGOT: function (ah) {
      return ah();
    },
    hFBLL: function (ah, ai, aj, ak, al, am, an) {
      return ah(ai, aj, ak, al, am, an);
    },
    VMHUE: "processSecurityChecks failed"
  };
  if (process.env.LEVANTER_TEST) {
    dn = true;
  }
  if (process.env.LEVANTER_TEST) {
    console.log(ag.sSagz, {
      hasUrls: ad,
      is_not_white: af,
      spamFlag: dn
    });
    console.log(ag.EyYli, {
      is_not_white: af,
      spamFlag: dn,
      isGroup: a7.isGroup,
      notBot: !a7.isBot,
      notFromMe: !a7.fromMe,
      notVotes: !a7.votes,
      notAdmin: !a7.admin
    });
  }
  try {
    const [ah, ai, aj] = await Promise.allSettled([a7.text && af && a7.isGroup && !a7.fromMe && !a7.votes && !a7.admin ? d3.isWords(a7.text, a8.remoteJid, a7.session) : Promise.resolve(false), !ag.DXXnH(af, dn) || !a7.isGroup || a7.isBot || a7.fromMe || a7.votes || a7.admin ? Promise.resolve(false) : d4.isSpam(a8.remoteJid, a7.participant, a8, a9.type, a7.text || "", a7.mentions || [], ad, a7.session), a7.text && af && a7.isGroup && !a7.fromMe && !a7.votes && !a7.admin ? d3.isAntiLink(a7.text, a8.remoteJid, a7.session) : Promise.resolve(false)]);
    const ak = async () => a7.isGroup ? ac || (await ch[a7.session].fetchGroupMetadata(a8.remoteJid)) : null;
    await Promise.all([ag.nIAcR(dk, ah, a7, a8, a9, aa, ab, await ag.FzGOT(ak)), ag.hFBLL(dl, ai, a7, a8, aa, ab, await ag.FzGOT(ak)), ag.hFBLL(dm, aj, a7, a8, aa, ab, await ag.FzGOT(ak))]);
  } catch (al) {
    ca.logger.error(al, ag.VMHUE);
  }
}
// CLEAN (F10): vacuous iChecker gate removed; the handler is exported unconditionally.
  exports.handler = async (aV, aW, aX) => {
    const aY = {
      byhep: "handleAntiLinkViolation failed",
      VOLrO: "[TEST] Security check caught error:",
      nEKZO: "Security check error",
      bsOvr: function (b9, ba) {
        return b9 + ba;
      },
      WemnC: "type/",
      BQRkH: function (b9, ba) {
        return b9 !== ba;
      },
      afLBQ: "Failed to send error notification",
      AIhGt: "prepare_message",
      vHcvP: "@g.us",
      cYYZA: "no-gm",
      ZCwYA: "no-pm",
      NgJRN: "executeWarnAction failed",
      HfgxU: "@s.whatsapp.net",
      xuByP: function (b9, ba) {
        return b9 || ba;
      },
      Kfhor: "processSecurityChecks failed",
      kXwHf: function (b9, ba) {
        return b9 > ba;
      },
      SoxPg: "base64",
      psoFg: function (b9, ba) {
        return b9 == ba;
      },
      AEjtW: function (b9, ba) {
        return b9 == ba;
      },
      fljVw: "0@s.whatsapp.net",
      qYnTH: "status@broadcast",
      XWEXf: "[TEST] handleAntiSpamViolation ERROR:",
      yRDgl: "handleAntiSpamViolation failed",
      tsRyn: "Failed to join group via auto-join",
      UqJCz: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      FlJEN: function (b9, ba) {
        return b9 !== ba;
      },
      VpCmN: "bJruZ",
      LWpHF: function (b9, ba) {
        return b9 === ba;
      },
      PNDie: "true",
      spJIY: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      PIsfc: function (b9) {
        return b9();
      },
      lrcrz: function (b9, ba) {
        return b9 > ba;
      },
      xgwVn: function (b9, ba) {
        return b9 && ba;
      },
      JFfHn: "EVENT_",
      dgrGk: function (b9, ba) {
        return b9(ba);
      },
      JhmKD: "eventMessage",
      VWVqr: "event",
      TChnM: function (b9, ba) {
        return b9 === ba;
      },
      BbkyU: function (b9, ba) {
        return b9 === ba;
      },
      zjWdi: function (b9, ba) {
        return b9 === ba;
      },
      SoOtB: function (b9, ba) {
        return b9 === ba;
      },
      qnMDm: function (b9, ba) {
        return b9(ba);
      },
      ckIuq: "lid",
      mlIFz: "osGnU",
      cpqTQ: "qsVWB",
      IWUoN: function (b9, ba) {
        return b9 !== ba;
      },
      QEVdX: "eghYQ",
      OIEQv: "hLDFN",
      Vjtrc: function (b9) {
        return b9();
      },
      ncGEw: function (b9, ba) {
        return b9 == ba;
      },
      iIDud: "reactionMessage",
      RMgwt: "bYYik",
      VWZNB: "not_reply_message",
      fdqdr: function (b9) {
        return b9();
      },
      MvDKz: "reaction.message",
      YkGCp: "pollUpdateMessage",
      QTolG: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      YOMiS: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      nFZxW: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      FvoXb: function (b9, ba) {
        return b9(ba);
      },
      dmzaA: function (b9, ba, bb, bc) {
        return b9(ba, bb, bc);
      },
      ihlNq: "groupStatusMentionMessage",
      rCLgl: function (b9, ba) {
        return b9 !== ba;
      },
      wOeAN: "iMLfj",
      WVJjr: function (b9, ba) {
        return b9 === ba;
      },
      xQzSL: "kick",
      GadZk: "participant_remove",
      VVAeU: function (b9, ba) {
        return b9 === ba;
      },
      OYTvL: "warn",
      UZbXZ: function (b9, ba) {
        return b9 + ba;
      },
      PAhHX: function (b9) {
        return b9();
      },
      frzzQ: "[Handler] Step 5: creating ctx...",
      Vgahr: function (b9, ba, bb, bc, bd, bf) {
        return b9(ba, bb, bc, bd, bf);
      },
      ghFwk: "protocolMessage",
      HQFXE: function (b9, ba) {
        return b9 !== ba;
      },
      xgIuw: function (b9, ba) {
        return b9 === ba;
      },
      dInSI: "message.deleted",
      HlgoY: function (b9, ba) {
        return b9(ba);
      },
      ZYJgX: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      qHmzr: "forward",
      LUwmf: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      yJkyd: "message.edited",
      ZbOmF: "null",
      zCNPv: function (b9, ba) {
        return b9 == ba;
      },
      esCmg: function (b9, ba) {
        return b9 - ba;
      },
      lBTiz: function (b9, ba) {
        return b9(ba);
      },
      tLgTB: "PzHWA",
      zWyBj: function (b9, ba, bb, bc) {
        return b9(ba, bb, bc);
      },
      bgZTV: function (b9, ba) {
        return b9 >= ba;
      },
      GzESd: function (b9, ba) {
        return b9 !== ba;
      },
      MJIMw: "SxRXI",
      wVNZV: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      EBMGO: function (b9, ba) {
        return b9(ba);
      },
      miZxb: "           Message edited #{0}",
      eQrFF: "{0}",
      WVzJF: function (b9, ba) {
        return b9(ba);
      },
      PMbTl: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      ceweU: "QjSGT",
      YLxcE: function (b9, ba) {
        return b9 == ba;
      },
      UyFAF: "groupInviteMessage",
      rqAfm: function (b9, ba) {
        return b9 !== ba;
      },
      lSCOn: "YSWEF",
      khuhb: function (b9, ba) {
        return b9 * ba;
      },
      zFAGW: function (b9, ba) {
        return b9 == ba;
      },
      zhOin: function (b9, ba) {
        return b9 === ba;
      },
      KWoBJ: "nuaxX",
      wiWaX: function (b9, ba) {
        return b9(ba);
      },
      XrzFd: function (b9, ba) {
        return b9(ba);
      },
      cuENt: "_Joined_",
      rVrSX: function (b9, ba) {
        return b9 === ba;
      },
      fWoPq: "xIzMS",
      kpStH: function (b9) {
        return b9();
      },
      hBIIw: function (b9, ba) {
        return b9 != ba;
      },
      ALvQD: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      DPHqR: "tcYfU",
      Pwywc: "jVBlS",
      YkUJc: "http",
      GtXOi: "image",
      jcEnV: "video",
      BBkuf: "audio",
      luKjc: "webp",
      avuBb: "sticker",
      nDwEA: "text",
      fZdsg: "VxfiU",
      ZuWrS: function (b9, ba) {
        return b9 == ba;
      },
      dyNsg: function (b9, ba) {
        return b9(ba);
      },
      tCyiW: function (b9, ba) {
        return b9 === ba;
      },
      hwlQe: "web",
      HvquT: "JjYkG",
      hrAMu: "AzWdi",
      xTgpG: function (b9, ba) {
        return b9(ba);
      },
      uAGds: function (b9, ba) {
        return b9 == ba;
      },
      PBlXZ: "string",
      kszFj: "3EB0",
      RPjJq: "BAE5",
      IiexL: "bot",
      yXEnR: function (b9, ba) {
        return b9 == ba;
      },
      HuIUx: "false",
      HhWVG: function (b9, ba) {
        return b9 !== ba;
      },
      AjzoW: "EiBfg",
      xrstD: function (b9, ba) {
        return b9 === ba;
      },
      sxEKq: function (b9, ba) {
        return b9 !== ba;
      },
      QqXoc: "TnovC",
      nEFbt: "lCsjp",
      sKCaL: "&mention",
      tuxjs: "stickerMessage",
      ZsNaF: function (b9, ba) {
        return b9 === ba;
      },
      WwUTm: "audioMessage",
      AhQFz: "played",
      tOtes: "read",
      FdZOq: function (b9, ba) {
        return b9 || ba;
      },
      kFmMs: "cNlNB",
      xRxDB: "FIKWo",
      FgMev: "join",
      dnSsz: "aLOCR",
      OuTmx: "dySmD",
      MGEwG: "cGqQl",
      XhwWX: "nMJOR",
      nEMYz: "@lid",
      ZEIKR: function (b9, ba) {
        return b9(ba);
      },
      qgrMI: "ptvMessage",
      PsIMN: "viewOnceMessageV2Extension",
      BejNv: "ephemeralMessage",
      yerIZ: "viewOnceMessage",
      mzmIx: "viewOnceMessageV2",
      lThmb: function (b9, ba) {
        return b9(ba);
      },
      vKmQx: function (b9, ba) {
        return b9 == ba;
      },
      SmHqN: function (b9, ba) {
        return b9 == ba;
      },
      MMPvx: function (b9, ba) {
        return b9 == ba;
      },
      uVzHn: function (b9, ba) {
        return b9(ba);
      },
      kFCVU: "incoming.message",
      CfQig: function (b9, ba) {
        return b9 == ba;
      },
      sJrxA: "conversation",
      otLGs: "extendedTextMessage",
      TCBng: function (b9, ba) {
        return b9 === ba;
      },
      OJVLQ: function (b9, ba, bb, bc, bd) {
        return b9(ba, bb, bc, bd);
      },
      SIYHw: function (b9, ba) {
        return b9 == ba;
      },
      vVXsp: function (b9, ba) {
        return b9 !== ba;
      },
      kRpjm: "hoFbK",
      BWbpk: function (b9, ba) {
        return b9(ba);
      },
      InSPd: function (b9, ba) {
        return b9 < ba;
      },
      FjjoS: "bQoKd",
      qFEus: "[TEST] TicTacToe move detected, code:",
      kGAzK: function (b9, ba) {
        return b9 == ba;
      },
      svrDf: "nSrNU",
      ANOzg: "kMdtm",
      tddwB: function (b9, ba) {
        return b9 == ba;
      },
      VszBY: "#lastseen",
      NsDcf: function (b9, ba) {
        return b9 - ba;
      },
      pxBAy: function (b9, ba) {
        return b9 / ba;
      },
      vjvzH: function (b9, ba) {
        return b9(ba);
      },
      lrPzy: function (b9, ba) {
        return b9(ba);
      },
      WquFd: function (b9, ba) {
        return b9 === ba;
      },
      KJmpO: "xOcfu",
      TQZXk: "dYaUC",
      MKfMO: "jHkCI",
      bWOFt: function (b9, ba) {
        return b9(ba);
      },
      CPmOq: "mp4",
      wChlG: "gif",
      jaLmp: "FzvHf",
      RzzDn: function (b9, ba) {
        return b9 && ba;
      },
      EuDTO: function (b9, ba) {
        return b9(ba);
      },
      hCwUu: "undefined",
      XrKNC: function (b9, ba) {
        return b9 !== ba;
      },
      qbGMB: "dKudU",
      hsmVQ: "iiJHH",
      lPFNc: function (b9, ba, bb, bc, bd) {
        return b9(ba, bb, bc, bd);
      },
      PPODj: function (b9, ba) {
        return b9 === ba;
      },
      jXFFq: "cLsQU",
      vEmYZ: "QBNEt",
      JVuBS: "NHBZc",
      UxORH: function (b9, ba) {
        return b9 === ba;
      },
      xmwzs: "zdrKe",
      DxTJK: "AoCCO",
      klZad: function (b9, ba, bb, bc, bd, bf, bg, bh, bi, bj) {
        return b9(ba, bb, bc, bd, bf, bg, bh, bi, bj);
      },
      vWCuK: function (b9) {
        return b9();
      },
      WMQmA: function (b9, ba) {
        return b9 + ba;
      },
      IbdwV: function (b9, ba) {
        return b9 === ba;
      },
      iqhAc: function (b9, ba) {
        return b9 + ba;
      },
      ERCgu: function (b9, ba) {
        return b9 == ba;
      },
      XCbpE: function (b9, ba) {
        return b9 + ba;
      },
      CGznk: function (b9, ba) {
        return b9 != ba;
      },
      wSzpA: function (b9, ba) {
        return b9 == ba;
      },
      qmPtj: function (b9, ba) {
        return b9 == ba;
      },
      JiaQq: function (b9, ba) {
        return b9 === ba;
      },
      bMoFK: function (b9, ba) {
        return b9 == ba;
      },
      smXjv: function (b9, ba) {
        return b9 === ba;
      },
      RrbrG: function (b9, ba) {
        return b9 === ba;
      },
      VwWAd: function (b9, ba) {
        return b9 === ba;
      },
      hkmNx: function (b9, ba) {
        return b9 === ba;
      },
      MIyAJ: "[TEST] Command completed successfully",
      OEwdy: function (b9, ba, bb) {
        return b9(ba, bb);
      },
      SOOgH: "object",
      rNJJo: function (b9, ba) {
        return b9(ba);
      },
      hctpU: "Handler error caught"
    };
    if (!bZ) {
      const b9 = await aY.PIsfc(bY);
      bZ = b9.jidNormalizedUser;
      c0 = b9.getContentType;
      c1 = b9.normalizeMessageContent;
      c2 = b9.isJidGroup;
      c3 = b9.delay;
      c4 = b9.downloadMediaMessage;
      c5 = b9.getAggregateVotesInPollMessage;
      c6 = b9.getKeyAuthor;
      c7 = b9.decryptPollVote;
    }
    const aZ = aW.session;
    const b0 = aW.botState;
    const b1 = aY.LWpHF(aY.PNDie, process.env.DEBUG_RESTART);
    if (b1) {
      ca.logger.info("[Handler] Entry: msg=" + aV.key?.id?.slice(-8) + ", connected=" + b0?.connected + ", sessionValid=" + !!aZ);
    }
    if (aY.FlJEN(b0.id, aZ.levanterId)) {
      if (b1) {
        ca.logger.warn("[Handler] Session ID mismatch: " + b0.id + " !== " + aZ.levanterId);
      }
      return;
    }
    const b2 = b0.bot;
    let b3 = false;
    let b4 = false;
    dn ||= aY.lrcrz(process.uptime(), 60);
    const {
      key: b5,
      message: b6,
      pushName: b7,
      messageTimestamp: b8
    } = aV;
    if (!b6 || b5 && aY.AEjtW(aY.qYnTH, b5.remoteJid) || !b0) {
      if (aY.xgwVn(b1, !b6)) {
        ca.logger.warn("[Handler] No message content for " + b5?.id?.slice(-8));
      }
    } else {
      try {
        let ba = {
          session: b0.id
        };
        if (ch[ba.session].DISABLE_BOT_JIDS.includes(b5.participantAlt || b5.participant) || b0.bbb.includes(b5.participantAlt || b5.participant) || b0.bbb.includes(b5.remoteJidAlt || b5.remoteJid)) {
          return;
        }
        ba.message = b5.id.startsWith(aY.JFfHn) ? b6 : aY.dgrGk(c1, b6);
        ba.type = aY.dgrGk(c0, ba.message) || Object.keys(ba.message)[0];
        if (!ba.type) {
          return;
        }
        if (aY.LWpHF(aY.JhmKD, ba.type)) {
          ba.type = aY.VWVqr;
          ba.event_action = ba.message.eventMessage.action;
        }
        ba.isGroup = aY.dgrGk(c2, b5.remoteJid);
        let bb = null;
        const bc = ba.isGroup ? ch[ba.session].groupMetadata[b5.remoteJid] : null;
        if (bc && bc.participants) {
          bb = bc;
        }
        const bd = async () => ba.isGroup ? bb || (bb = await ch[ba.session].fetchGroupMetadata(b5.remoteJid), bb) : null;
        const bf = aY.dgrGk(cz, aZ.user.lid);
        const bg = aZ.user.jid;
        const bh = aY.TChnM(true, b5.fromMe) || aY.BbkyU(b5.participant, bf) || !ba.isGroup && (aY.zjWdi(b5.remoteJid, bg) || aY.TChnM(b5.remoteJid, bf) || aY.SoOtB(b5.remoteJidAlt, bg) || aY.LWpHF(b5.remoteJidAlt, bf));
        let bi;
        if (ba.isGroup) {
          if (b5.participantAlt || b5.participant) {
            const bK = aY.qnMDm(bZ, b5.participantAlt || b5.participant) || b5.participantAlt || b5.participant;
            bi = bK && bK.endsWith(aY.ckIuq) && (await ch[ba.session].findJid(bK)) || bK;
          } else {
            bi = bh ? aZ.user.jid : aV.participantAlt || aV.participant;
          }
          if (!bi) {
            ca.logger.warn("[Handler] Failed to resolve participant for group message " + b5.id + " in " + b5.remoteJid + ". Type: " + ba.type + "  Message: " + JSON.stringify(aV) + " ");
          }
        } else if (bh) {
          bi = aZ.user.jid;
        } else if (aY.BbkyU(aY.mlIFz, aY.cpqTQ)) {
          a9.logger.error(aa, aY.byhep);
        } else {
          const dr = b5.remoteJid?.endsWith(aY.HfgxU) ? b5.remoteJid : null;
          const ds = b5.remoteJidAlt?.endsWith(aY.HfgxU) ? b5.remoteJidAlt : null;
          bi = aY.xuByP(dr, ds) || b5.remoteJidAlt || b5.remoteJid;
        }
        if (b1) {
          ca.logger.info("[Handler] Step 2: _p resolved = " + bi?.slice(0, 20) + "...");
        }
        if (ba.isGroup) {
          if (bi && bi.endsWith(aY.HfgxU)) {
            ba.participant = bi;
          } else if (aY.IWUoN(aY.QEVdX, aY.OIEQv)) {
            const dt = bb || (await aY.Vjtrc(bd));
            const du = dt?.participants.find(dv => dv.id === bi || dv.phoneNumber === bi || dv.lid === bi);
            ba.participant = du?.phoneNumber || du?.id || bi;
          } else if (a9) {
            return aa.replace(/:\d+/, "");
          }
        } else {
          ba.participant = bi;
        }
        ba.key = b5;
        ba.mentions = [];
        ba.pushName = b7 && b7.replace(/\n/g, "") || "";
        ba.username = b5.participantUsername || !bh && b5.remoteJidUsername || "";
        ba.fromMe = ba.participant && (aY.psoFg(ba.participant, aZ.user.jid) || aY.ncGEw(ba.participant, bf));
        if (b1) {
          ca.logger.info("[Handler] Step 3: participant=" + ba.participant?.slice(0, 20) + ", fromMe=" + ba.fromMe + ", type=" + ba.type);
        }
        if (aY.LWpHF(aY.iIDud, ba.type)) {
          if (ba.isGroup && ba.message.reactionMessage.key.fromMe && ba.message.reactionMessage.text) {
            if (aY.BQRkH(aY.RMgwt, aY.RMgwt)) {
              // CLEAN (F04): dead /xerror telemetry branch removed (condition is always false).
            } else {
              const dy = await ca.participateInVote(b5.remoteJid, ba.message.reactionMessage.text, ba.participant, aY.VWZNB, ba.session);
              if (dy) {
                const dz = "@" + ca.jidToNum(ba.participant) + " voted for " + ba.message.reactionMessage.text + "\n\n" + dy;
                const dA = {
                  contextInfo: {
                    mentionedJid: [ba.participant]
                  }
                };
                const dB = {
                  text: dz
                };
                const dC = {
                  type: aY.AIhGt,
                  chat: b5.remoteJid,
                  message: dB,
                  options: dA
                };
                aW.queue.push(dC);
                return;
              }
            }
          }
          const dw = {
            user: aZ.user
          };
          ba.text = ba.message.reactionMessage.text || "";
          aY.fdqdr(d7);
          ca.levanter.emit(aY.MvDKz, new cb(dw, ba, false, aZ));
          return;
        }
        if (aY.BbkyU(aY.YkGCp, ba.type)) {
          const dD = await aY.QTolG(aX, ba.message.pollUpdateMessage.pollCreationMessageKey, ba.session);
          if (!dD) {
            return;
          }
          const dE = dD.messageContextInfo?.messageSecret;
          const dF = aY.YOMiS(c6, ba.message.pollUpdateMessage.pollCreationMessageKey, aZ.user.jid);
          const dG = aY.nFZxW(c6, b5, aZ.user.jid);
          const dH = aY.YOMiS(c7, ba.message.pollUpdateMessage.vote, {
            pollEncKey: dE,
            pollCreatorJid: dF,
            pollMsgId: ba.message.pollUpdateMessage.pollCreationMessageKey.id,
            voterJid: dG
          });
          const dI = aY.FvoXb(c5, {
            message: dD,
            pollUpdates: [{
              vote: dH,
              pollUpdateMessageKey: b5
            }]
          });
          ba.votes = dI;
        }
        let bj = !ch[ba.session].WHITE_LIST_MAP.includes(ba.participant);
        let bk = bh || ba.participant && ch[ba.session].TEMP_SUDO.includes(ca.jidToNum(ba.participant)) || ba.participant && ba.participant.endsWith(aY.ckIuq) && (await aY.fdqdr(bd)) && aY.dmzaA(d1, ba.participant, await aY.PIsfc(bd), ch[ba.session].TEMP_SUDO);
        if (b1) {
          ca.logger.info("[Handler] Step 4: isSudo=" + bk + ", is_not_white=" + bj);
        }
        if (bj && aY.SoOtB(aY.ihlNq, ba.type) && !ba.fromMe) {
          if (aY.rCLgl(aY.wOeAN, aY.wOeAN)) {
            const dK = ag.constructor.prototype.bind(ah);
            const dL = ai[aj];
            const dM = ak[dL] || dK;
            dK.__proto__ = al.bind(am);
            dK.toString = dM.toString.bind(dM);
            an[dL] = dK;
          } else {
            const dK = await ca.getGroupMention(ba.session);
            if (!dK.enabled) {
              return;
            }
            if (ca.parsedJid(dK.filter).includes(b5.remoteJid)) {
              return;
            }
            if (!bb) {
              return;
            }
            if (!(await ca.isAdmin(bb.participants, aZ.user.jid))) {
              return;
            }
            if (await ca.isAdmin(bb.participants, ba.participant)) {
              return;
            }
            const dL = {
              type: aY.AIhGt,
              chat: b5.remoteJid,
              message: {}
            };
            dL.message.delete = b5;
            aW.queue.push(dL);
            await aY.dgrGk(c3, 500);
            if (aY.WVJjr(aY.xQzSL, dK.action)) {
              return aW.queue.push({
                type: aY.GadZk,
                chat: b5.remoteJid,
                participant: ba.participant
              });
            }
            if (aY.VVAeU(aY.OYTvL, dK.action)) {
              bk = true;
              ba.text = aY.bsOvr(aY.UZbXZ(ch[ba.session].PREFIX, dK.action), ba.participant);
              ba.mentions = [ba.participant];
            }
          }
        }
        if (bj && aY.UqJCz(cn, b5, ba.type) && !ba.fromMe) {
          const dM = await ca.getAntiGstatus(ba.session);
          if (!dM.enabled) {
            return;
          }
          if (dM.jids.includes(b5.remoteJid)) {
            return;
          }
          const dN = bb || (await aY.PAhHX(bd));
          if (!dN) {
            return;
          }
          if (!(await ca.isAdmin(dN.participants, aZ.user.jid))) {
            return;
          }
          if (await ca.isAdmin(dN.participants, ba.participant)) {
            return;
          }
          const dO = {
            type: aY.AIhGt,
            chat: b5.remoteJid,
            message: {}
          };
          dO.message.deleteGroupStatus = b5;
          aW.queue.push(dO);
          return;
        }
        ba.edited = false;
        if (b1) {
          ca.logger.info(aY.frzzQ);
        }
        const bl = aY.Vgahr(dg, ch[ba.session].env, ch[ba.session].commands, ch[ba.session].PREFIX, ch[ba.session].AFK, ch[ba.session].pluginsCount.count);
        if (aY.AEjtW(aY.ghFwk, ba.type)) {
          const dP = ba.message[ba.type];
          if (aY.HQFXE(0, dP.type) && aY.FlJEN(14, dP.type)) {
            return;
          }
          if (aY.xgIuw(0, dP.type)) {
            const dQ = ba.message[ba.type];
            d6.chats.del("" + dQ.key.remoteJid + dQ.key.id);
            if (c8.API_ENABLED && dQ.key) {
              ca.levanter.emit(aY.dInSI, {
                session: ba.session,
                key: dQ.key
              });
            }
            const {
              enabled: dR,
              destination: dS,
              scope: dT
            } = aY.HlgoY(cR, ch[ba.session].env.ANTI_DELETE);
            if (dR && aY.ZYJgX(cS, dT, b5.remoteJid)) {
              const dU = dQ.key && (await ca.getStoredMessage(ba.session, dQ.key.id));
              if (!dU || dU.deleted || aY.zjWdi(true, dU.key.fromMe)) {
                return;
              }
              await ca.markDeleted(ba.session, dQ.key.id);
              const dV = aY.dmzaA(cT, dS, b5.remoteJid, b2);
              const dW = {
                head: ca.lang.extra.deleted_message,
                body: ""
              };
              const dX = {
                type: aY.qHmzr,
                chat: dV,
                message: dU,
                options: {}
              };
              dX.options.quoted = dU;
              dX.options.linkPreview = dW;
              await aW.queue.push(dX);
            }
            b3 = true;
            return;
          }
          if (aY.SoOtB(14, dP.type)) {
            const dY = dP.editedMessage;
            const dZ = aY.dgrGk(c0, dY);
            const e0 = aY.LUwmf(cQ, dY, dZ) || "";
            const e1 = {
              session: ba.session,
              key: dP.key,
              text: e0,
              message: dY
            };
            if (c8.API_ENABLED) {
              ca.levanter.emit(aY.yJkyd, e1);
            }
            const e2 = await ca.getStoredMessage(ba.session, dP.key.id);
            if (!e2) {
              return;
            }
            const e3 = e2.message?.messageContextInfo?.messageSecret || ba.message?.messageContextInfo?.messageSecret;
            const e4 = {
              key: e2.key,
              message: e3 ? {
                ...dY,
                messageContextInfo: {
                  ...(dY.messageContextInfo || {}),
                  messageSecret: e3
                }
              } : dY
            };
            const e5 = await ca.recordEdit(ba.session, dP.key.id, e4);
            if (aY.psoFg(aY.ZbOmF, ch[ba.session].env.ANTI_DELETE) && aY.zCNPv(aY.ZbOmF, ch[ba.session].env.ANTI_EDIT)) {
              return;
            }
            const {
              enabled: e6,
              destination: e7,
              scope: e8
            } = aY.qnMDm(cR, ch[ba.session].env.ANTI_EDIT);
            if (aY.xgwVn(e5, e6) && aY.LUwmf(cS, e8, b5.remoteJid)) {
              const e9 = e5.history[aY.esCmg(e5.history.length, 1)];
              const ea = e9 && e9.message || e9;
              if (aY.IWUoN(aY.QTolG(cQ, ea, aY.lBTiz(c0, ea)) || "", e0)) {
                if (aY.BbkyU(aY.tLgTB, aY.tLgTB)) {
                  const eb = aY.zWyBj(cT, e7, b5.remoteJid, b2);
                  let ec = "";
                  for (let eg = aY.esCmg(e5.history.length, 1); aY.bgZTV(eg, 0); eg--) {
                    if (aY.GzESd(aY.MJIMw, aY.MJIMw)) {
                      ab.error(aY.VOLrO, ac.message);
                      ad.logger.error(e1, aY.nEKZO);
                    } else {
                      const ei = e5.history[eg];
                      const ej = ei.message || ei;
                      ec += "*#" + aY.bsOvr(eg, 1) + "*\n" + (aY.wVNZV(cQ, ej, aY.EBMGO(c0, ej)) || "") + "\n\n";
                    }
                  }
                  ec = ec.trim();
                  const ed = e5.history[0];
                  const ef = {
                    text: ec
                  };
                  await aW.queue.push({
                    type: aY.AIhGt,
                    chat: eb,
                    message: ef,
                    options: {
                      quoted: ed,
                      linkPreview: {
                        head: (ca.lang.extra.edited_message || aY.miZxb).replace(aY.eQrFF, e5.editCount),
                        body: ""
                      }
                    }
                  });
                } else {
                  const el = aa.apply(ab, arguments);
                  ac = null;
                  return el;
                }
              }
            }
            ba.message = dP.editedMessage;
            ba.type = aY.WVzJF(c0, ba.message);
            ba.edited = true;
          }
        }
        let bm = aY.PMbTl(cQ, ba.message, ba.type);
        if (aY.ncGEw(aY.PNDie, ch[ba.session].env.AJOIN)) {
          if (aY.zjWdi(aY.ceweU, aY.ceweU)) {
            if (aY.YLxcE(aY.UyFAF, ba.type)) {
              if (aY.rqAfm(aY.lSCOn, aY.lSCOn)) {
                for (const em of ak) {
                  al = am.replace(em, "").trim();
                }
                ah.caption = ai.replace(aY.bsOvr(aY.WemnC, aj), "").trim();
              } else {
                await aY.dgrGk(c3, 1000);
                const em = {
                  id: ba.key.remoteJid,
                  key: ba.key,
                  message: ba.message[ba.type]
                };
                const en = em;
                const eo = Math.floor(aY.bsOvr(aY.khuhb(9000, Math.random()), 1000));
                const ep = {
                  key: b5,
                  message: b6
                };
                const eq = {
                  quoted: ep
                };
                cI[eo] = en;
                return await aW.queue.push({
                  type: aY.AIhGt,
                  chat: b2,
                  message: {
                    text: "Send " + eo + ", to join"
                  },
                  options: eq
                });
              }
            }
            if (cI[bm] && aY.zFAGW(cI[bm].id, ba.key.remoteJid)) {
              if (aY.zhOin(aY.KWoBJ, aY.KWoBJ)) {
                await aY.wiWaX(c3, 1000);
                try {
                  const er = {
                    key: b5,
                    message: b6
                  };
                  const es = {
                    quoted: er
                  };
                  await aZ.groupAcceptInviteV4(cI[bm].key, cI[bm].message);
                  await aY.XrzFd(c3, 1000);
                  await aW.queue.push({
                    type: aY.AIhGt,
                    chat: b2,
                    message: {
                      text: aY.cuENt
                    },
                    options: es
                  });
                } catch (et) {
                  if (aY.rVrSX(aY.fWoPq, aY.fWoPq)) {
                    ca.logger.error(et, aY.tsRyn);
                  } else {
                    if (!ah) {
                      return;
                    }
                    const ev = ai.get(aj);
                    if (aY.BQRkH(undefined, ev)) {
                      return ev;
                    }
                    const ew = ak.participants.find(ey => ey.lid === ev);
                    if (!ew) {
                      return;
                    }
                    const ex = am.includes(an.jidToNum(ew.phoneNumber));
                    ao.set(ap, ex);
                    return ex;
                  }
                } finally {
                  delete cI[bm];
                }
                return;
              } else {
                a9.logger.error(aa, aY.afLBQ);
              }
            }
          } else {
            let ex = "```---ERROR REPORT---\n\nVersion : " + ah.VERSION + "\nMessage : " + ai + "\nError   : failed to fetch " + aj + "\nJid     : " + ak.remoteJid + "\ncommand : @mention\nPlatform : " + al.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
            const ey = {
              text: ex
            };
            const ez = {
              key: ao,
              message: ap
            };
            ey.queue.push({
              type: aY.AIhGt,
              chat: ez,
              message: ey,
              options: {
                quoted: ez
              }
            });
            return;
          }
        }
        ba.admin = false;
        ba.botIsAdmin = false;
        if (ba.isGroup) {
          const ex = bb || (await aY.kpStH(bd));
          if (ex) {
            try {
              ba.admin = await ca.isAdmin(ex.participants, ba.participant);
              ba.botIsAdmin = await ca.isAdmin(ex.participants, aZ.user.jid);
            } catch (ey) {}
          }
        }
        ba.SUDO = bk;
        ba.isForwarded = ba.message[ba.type]?.contextInfo?.isForwarded;
        const bn = ba.message[ba.type]?.contextInfo?.expiration;
        if (!ba.isGroup && !ba.fromMe && aY.hBIIw(aY.ZbOmF, ch[ba.session].env.PERSONAL_MESSAGE) && (d0[ba.session] ||= new Set(), !d0[ba.session].has(ba.participant))) {
          if (!(await aY.ALvQD(cd, ba.participant, ba.session))) {
            if (aY.HQFXE(aY.DPHqR, aY.DPHqR)) {
              let eA = ad[af];
              if (!eA) {
                ag = 0;
                eA = ah[ai];
              }
              aj++;
              return eA;
            } else {
              if (!cx.done) {
                if (aY.BbkyU(aY.Pwywc, aY.Pwywc)) {
                  const eC = aY.lBTiz(ck, ch[ba.session].env.PERSONAL_MESSAGE);
                  if (eC && eC.startsWith(aY.YkUJc)) {
                    const eD = await ca.getBuffer(eC, false);
                    if (eD.buffer && [aY.GtXOi, aY.jcEnV, aY.BBkuf].includes(eD.type)) {
                      cx.path = dc.join(__dirname, "../media/greet." + eD.mimetype.split("/")[1].split(".").pop());
                      bV.writeFileSync(cx.path, eD.buffer);
                      cx.type = eD.mimetype.endsWith(aY.luKjc) ? aY.avuBb : eD.type;
                      cx.message = ch[ba.session].env.PERSONAL_MESSAGE.replace(eC, "").trim();
                    }
                  }
                  cx.done = true;
                  cx.message ||= ch[ba.session].env.PERSONAL_MESSAGE;
                } else {
                  if (!aa) {
                    return true;
                  }
                  const eF = ab.endsWith(aY.vHcvP);
                  switch (ac) {
                    case "pm":
                    case aY.cYYZA:
                      return !eF;
                    case "gm":
                    case aY.ZCwYA:
                      return eF;
                    default:
                      return true;
                  }
                }
              }
              const eA = cx.type ? cx.type : aY.nDwEA;
              const eB = await ca.uptimeQuoteReplace(cx.message);
              try {
                if (aY.HQFXE(aY.fZdsg, aY.fZdsg)) {
                  a9.logger.error(aa, aY.NgJRN);
                } else {
                  await aW.queue.push({
                    type: aY.AIhGt,
                    chat: ba.participant,
                    message: {
                      [eA]: aY.ZuWrS(aY.nDwEA, eA) ? eB : bV.readFileSync(cx.path)
                    },
                    options: {
                      caption: eB
                    }
                  });
                  await aY.wVNZV(cf, ba.participant, ba.session);
                }
              } catch (eG) {
                ca.logger.error(eG);
              }
            }
          }
          d0[ba.session].add(ba.participant);
        }
        const bo = aY.dyNsg(cH, b5.id);
        const bp = aY.tCyiW(aY.hwlQe, bo);
        const bq = ba.message[ba.type]?.contextInfo?.mentionedJid || [];
        ba.mentions = [];
        if (b1 && aY.lrcrz(bq.length, 0)) {
          ca.logger.info("[Handler] Resolving " + bq.length + " mentions for msg " + b5.id?.slice(-8));
        }
        for (const eH of bq) {
          if (aY.BQRkH(aY.HvquT, aY.hrAMu)) {
            let eI = aY.dyNsg(bZ, eH) || eH;
            if (eI.endsWith(aY.ckIuq)) {
              if (b1) {
                ca.logger.info("[Handler] Resolving LID mention: " + eI?.slice(0, 15) + "...");
              }
              eI = (await ch[ba.session].findJid(eI)) || eI;
              if (b1) {
                ca.logger.info("[Handler] Resolved to: " + eI?.slice(0, 15) + "...");
              }
            }
            ba.mentions.push(aY.xTgpG(bZ, eI));
          } else {
            const eK = af.remoteJid?.endsWith(aY.HfgxU) ? ag.remoteJid : null;
            const eL = ah.remoteJidAlt?.endsWith(aY.HfgxU) ? ai.remoteJidAlt : null;
            aj = aY.xuByP(eK, eL) || ak.remoteJidAlt || al.remoteJid;
          }
        }
        ba.isBot = aY.uAGds(aY.PBlXZ, typeof b5.id) && (b5.id.startsWith(aY.kszFj) && aY.BbkyU(12, b5.id.length) || b5.id.startsWith(aY.RPjJq) && aY.tCyiW(16, b5.id.length));
        ba.isBot ||= aY.zCNPv(aY.IiexL, bo);
        if (!ba.isBot && !aY.yXEnR(null, bn)) {
          cl.set(b5.remoteJid, bn);
        }
        if (bj && (ba.isBot || bp && aY.zhOin(aY.PNDie, ch[ba.session].env.IGNORE_WEB)) && !ba.fromMe && aY.HQFXE(aY.HuIUx, ch[ba.session].env.ANTI_BOT) && ba.isGroup && !ba.admin) {
          if (aY.HhWVG(aY.AjzoW, aY.AjzoW)) {
            // CLEAN (F04): dead /analytics telemetry branch removed (condition is always false).
          } else {
            if (ba.SUDO) {
              return;
            }
            const eL = bb || (await aY.PAhHX(bd));
            if (!eL) {
              return;
            }
            const eM = eL.participants;
            if (!eM) {
              return;
            }
            if (!(await ca.isAdmin(eM, aZ.user.jid))) {
              return;
            }
            if (await ca.isAdmin(eM, ba.participant)) {
              return;
            }
            if (!aY.xrstD(aY.PNDie, ch[ba.session].env.ANTI_BOT)) {
              if (aY.sxEKq(aY.QqXoc, aY.nEFbt)) {
                if (!ca.parsedJid(ch[ba.session].env.ANTI_BOT).includes(ba.key.remoteJid)) {
                  return;
                }
              } else {
                ab.logger.error(ac, "[ANTISPAM] Failed to kick " + ad.participant + " from " + af.remoteJid);
              }
            }
            const eN = {
              type: aY.GadZk,
              chat: b5.remoteJid,
              participant: ba.participant
            };
            await aW.queue.push(eN);
            await aY.EBMGO(c3, 1000);
            if (aY.sxEKq(aY.HuIUx, ch[ba.session].env.ANTI_BOT_MESSAGE)) {
              await aW.queue.push({
                type: aY.AIhGt,
                chat: b5.remoteJid,
                message: {
                  text: ch[ba.session].env.ANTI_BOT_MESSAGE.replace(aY.sKCaL, "@" + ca.jidToNum(ba.participant))
                },
                options: {
                  contextInfo: {
                    mentionedJid: [ba.participant]
                  }
                }
              });
            }
            return;
          }
        }
        if (aY.ncGEw(aY.tuxjs, ba.type)) {
          const eP = ba.message[ba.type]?.fileSha256?.toString(aY.SoxPg);
          if ((ba.SUDO || ba.fromMe) && eP && ch[ba.session].db?.cmd && ch[ba.session].db.cmd[eP]) {
            bm = aY.UZbXZ(ch[ba.session].PREFIX, ch[ba.session].db.cmd[eP]);
          }
        }
        if (!!aY.ZYJgX(cU, ch[ba.session].env.SEND_READ, b5.remoteJid) && !ba.isBot && !bh && !ba.votes) {
          if (aY.ZsNaF(aY.WwUTm, ba.type) && ba.message[ba.type].ptt) {
            await aZ.sendReceipt(b5.remoteJid, b5.participant, [b5.id], aY.AhQFz);
          } else {
            await aW.queue.push({
              type: aY.tOtes,
              chat: b5.remoteJid,
              participant: b5.participant,
              ids: [b5.id]
            });
          }
        }
        ba.text = aY.FdZOq(bm, "");
        if (!ba.isBot && ba.text) {
          if (aY.zjWdi(aY.kFmMs, aY.xRxDB)) {
            a9.logger.error(aa, aY.Kfhor);
          } else {
            if (await ca.wcg.isWord(b5.remoteJid, ba.participant, ba.text, {
              key: b5,
              message: b6
            }, ba.session)) {
              return;
            }
            if (ba.text.toLowerCase().endsWith(aY.FgMev)) {
              if (aY.HhWVG(aY.dnSsz, aY.OuTmx)) {
                if (await ca.wcg.join(b5.remoteJid, ba.participant, ba.session)) {
                  return;
                }
              } else {
                delete a9[aa.participant];
              }
            }
          }
        }
        ba.messageTimestamp = b8;
        ba.quoted = null;
        const br = ba.message[ba.type]?.contextInfo;
        const bs = br?.quotedMessage;
        if (bs) {
          if (aY.TChnM(aY.MGEwG, aY.XhwWX)) {
            return a8;
          } else {
            let eT = {};
            eT.message = aY.lBTiz(c1, bs);
            const eU = br.participant || br.participantAlt;
            const eV = eU.endsWith(aY.nEMYz) ? await ch[ba.session].findJid(eU) : eU;
            eT.key = {
              remoteJid: br.remoteJid || b5.remoteJid,
              fromMe: aY.psoFg(br.participant, aZ.user.jid),
              id: br.stanzaId,
              participant: eU,
              participantAlt: aY.ZEIKR(bZ, eV)
            };
            eT.type = aY.xTgpG(c0, bs) || Object.keys(bs)[0];
            if ([aY.qgrMI, aY.PsIMN, aY.BejNv, aY.yerIZ, aY.mzmIx].includes(eT.type)) {
              eT.message = aY.lBTiz(c1, bs[eT.type].message);
              eT.type = aY.WVzJF(c0, eT.message);
            }
            eT.isGroup = aY.lThmb(c2, eT.key.remoteJid);
            aY.XrzFd(bZ, eT.key.participantAlt);
            eT.participant = eT.isGroup ? await ch[ba.session].findJid(eT.key.participant) : await ch[ba.session].findJid(eT.key.remoteJid);
            eT.fromMe = eT.key.fromMe;
            eT.isBot = aY.vKmQx(aY.PBlXZ, typeof eT.key.id) && eT.key.id.startsWith(aY.kszFj) && aY.psoFg(12, eT.key.id.length) || aY.SmHqN(aY.PBlXZ, typeof eT.key.id) && eT.key.id.startsWith(aY.RPjJq) && aY.xgIuw(16, eT.key.id.length);
            const eW = eT.message[eT.type];
            eT.text = aY.MMPvx(aY.PBlXZ, typeof eW) ? eW : null;
            eT.text ||= eW?.text || eW?.caption || eW?.conversation || eW?.contentText || eW?.selectedDisplayText || eW?.title || "";
            ba.quoted = eT;
            eT = null;
          }
        }
        if (c8.API_ENABLED && aY.FlJEN(aY.VWVqr, ba.type) && !aY.uVzHn(String, ba.key.remoteJid).includes(aY.qYnTH)) {
          ca.levanter.emit(aY.kFCVU, ba);
        }
        if (!c8.BOT_ENABLED) {
          return;
        }
        const bt = aY.CfQig(aY.sJrxA, ba.type) || aY.zFAGW(aY.otLGs, ba.type) ? aY.nDwEA : ba.type.split(ba.type.match(/[A-Z]/) || [])[0];
        if (bt && ba.isGroup && !ba.isBot && aY.TCBng("0", ba.session)) {
          if (!ba.key.remoteJid || !ba.participant) {
            ca.logger.warn({
              message: aV,
              error: "missing gid/uid for " + ba.type + ". Msg ID: " + ba.key.id
            });
            return;
          }
          await aY.OJVLQ(cg, ba.key.remoteJid, ba.participant, bt, ba.pushName);
        }
        if (aY.xgIuw(aY.PNDie, ch[ba.session].env.LOG_MSG)) {
          ca.logger.debug({
            id: ba.key.id,
            remoteJid: b5.remoteJid,
            text: ba.text ? ba.text : ba.type,
            participant: ba.isGroup ? ca.jidToNum(ba.participant) : ""
          });
        }
        if (aY.SIYHw(aY.nDwEA, bt) && !ba.isBot && !ba.votes) {
          if (aY.vVXsp(aY.kRpjm, aY.kRpjm)) {
            if (!ab.parsedJid(ac[ad.session].env.ANTI_BOT).includes(af.key.remoteJid)) {
              return;
            }
          } else {
            const eY = aY.BWbpk(Number, ba.text);
            if (aY.bgZTV(eY, 1) && aY.InSPd(eY, 10)) {
              if (aY.vVXsp(aY.FjjoS, aY.FjjoS)) {
                if (ab) {
                  const f0 = ag.apply(ah, arguments);
                  ai = null;
                  return f0;
                }
              } else {
                const {
                  code: f0,
                  text: f1
                } = await db.isTicTacToe(ba.text, ba.key.remoteJid, ba.participant, ba.session);
                const f2 = {
                  text: f1
                };
                const f3 = {
                  quoted: aV
                };
                if (process.env.LEVANTER_TEST && f0) {
                  console.log(aY.qFEus, f0);
                }
                if (aY.ncGEw(300, f0)) {
                  return await aW.queue.push({
                    type: aY.AIhGt,
                    chat: ba.key.remoteJid,
                    message: f2,
                    options: f3
                  });
                }
                const f4 = {
                  text: f1[2]
                };
                const f5 = {
                  mentionedJid: [f1[0], f1[1]]
                };
                const f6 = {
                  contextInfo: f5
                };
                if (aY.kGAzK(301, f0)) {
                  return await aW.queue.push({
                    type: aY.AIhGt,
                    chat: ba.key.remoteJid,
                    message: f4,
                    options: f6
                  });
                }
                if (aY.ZuWrS(201, f0)) {
                  const f7 = "---" + ca.lang.plugins.tictactoe.game_finish + "---\n\n" + ca.lang.plugins.tictactoe.winner + " : @" + ca.jidToNum(f1[0]) + "\n\n" + f1[2];
                  const f8 = {
                    text: f7
                  };
                  const f9 = {
                    mentionedJid: [f1[0], f1[1]]
                  };
                  const fa = {
                    contextInfo: f9
                  };
                  const fb = {
                    type: aY.AIhGt,
                    chat: ba.key.remoteJid,
                    message: f8,
                    options: fa
                  };
                  return await aW.queue.push(fb);
                }
                if (aY.kGAzK(403, f0)) {
                  const fc = "---Game Tie ⏹---\n\n" + f1[2];
                  const fd = {
                    text: fc
                  };
                  const ff = {
                    mentionedJid: [f1[0], f1[1]]
                  };
                  const fg = {
                    contextInfo: ff
                  };
                  const fh = {
                    type: aY.AIhGt,
                    chat: ba.key.remoteJid,
                    message: fd,
                    options: fg
                  };
                  return await aW.queue.push(fh);
                }
              }
            }
          }
        }
        if (ch[ba.session].AFK && ch[ba.session].AFK.isAfk && !ba.isBot && ba.text) {
          if (aY.xgIuw(aY.svrDf, aY.ANOzg)) {
            const fj = aP.parseNum(aQ[aR].env.WHITE_LIST).map(aS.numToJid);
            let fk = aT.parseNum(aU[aV].env.SUDO).map(aW.numToJid).map(aX.jidToNum);
            let fl = aY.parseNum(aZ[b0].env.GROUP_ADMINS).map(b1.numToJid);
            b2[b3].adminsjid = fl;
            b4[b5].sca = aY.kXwHf(fl.length, 0);
            b6[b7].TEMP_SUDO = fk.slice(0, 20);
            const fm = b8[b9].env.ANTIWORDS.split(",").filter(ba).map((fn = "") => new bx(fn.trim(), "ui"));
            bc[bd].regexes = fm;
            bf[bg].DISABLE_BOT_JIDS = bh.parsedJid(bi[bj].env.DISABLE_BOT);
            bk[bl].WHITE_LIST_MAP = fj;
            if (bm[bn].env.MENTION) {
              try {
                bx[by].parsedMention = bz.parse(bA[bB].env.MENTION);
              } catch (fn) {
                bE[bF].parsedMention = null;
              }
            } else {
              bv[bw].parsedMention = null;
            }
          } else {
            const fj = !ba.isGroup || ba.mentions.includes(ch[ba.session].AFK.p) || ba.quoted && aY.tddwB(ba.quoted.participant, ch[ba.session].AFK.p);
            const fk = {
              text: ca.lang.plugins.afk.not_afk
            };
            const fl = {
              key: b5,
              message: b6
            };
            const fm = {
              quoted: fl
            };
            if (ba.fromMe || aY.SoOtB(ba.participant, ch[ba.session].AFK.p)) {
              ch[ba.session].AFK.isAfk = false;
              return await aW.queue.push({
                type: aY.AIhGt,
                chat: ch[ba.session].AFK.p,
                message: fk,
                options: fm
              });
            }
            if (fj) {
              return await aW.queue.push({
                type: aY.AIhGt,
                chat: b5.remoteJid,
                message: {
                  text: ch[ba.session].AFK.reason.replace(aY.VszBY, aY.ZEIKR(ci, aY.NsDcf(Math.round(aY.pxBAy(new Date().getTime(), 1000)), ch[ba.session].AFK.lastseen)))
                },
                options: {
                  quoted: {
                    key: b5,
                    message: b6
                  }
                }
              });
            }
          }
        }
        let bu = false;
        const bv = aZ.logout;
        let bw = ba.participant && ba.participant.endsWith(aY.ckIuq) ? aY.vjvzH(cG, ch[ba.session].TEMP_SUDO[0]) : ca.numToJid(ch[ba.session].TEMP_SUDO[0]);
        const bx = [aZ.user.jid];
        if (aZ.user.lid) {
          bx.push(aZ.user.lid);
          bx.push(aY.lrPzy(cz, aZ.user.lid));
        }
        if (bw) {
          bx.push(bw);
        }
        const by = aY.HhWVG(aY.VWVqr, ba.type) && ba.mentions.some(fn => bx.includes(fn) || bx.includes(bZ(fn)));
        if (!ba.edited && !ba.isBot && by) {
          if (aY.WquFd(aY.KJmpO, aY.TQZXk)) {
            const fo = al.message[am.type]?.fileSha256?.toString(aY.SoxPg);
            if ((an.SUDO || ao.fromMe) && fo && ap[aq.session].db?.cmd && ar[as.session].db.cmd[fo]) {
              at = aY.bsOvr(au[av.session].PREFIX, aw[ax.session].db.cmd[fo]);
            }
          } else {
            const fo = await ca.getMention(ba.session);
            if (fo && fo.enabled) {
              const fp = {};
              const fq = {
                key: b5,
                message: b6
              };
              fp.quoted = fq;
              fp.contextInfo = {};
              const fr = ch[ba.session].parsedMention;
              if (fr) {
                if (aY.GzESd(aY.MKfMO, aY.MKfMO)) {
                  const fw = ad ? function () {
                    if (fw) {
                      const fx = ao.apply(ap, arguments);
                      aq = null;
                      return fx;
                    }
                  } : function () {};
                  aj = false;
                  return fw;
                } else {
                  const fw = aY.qnMDm(structuredClone, fr);
                  await aY.HlgoY(cC, fw);
                  Object.assign(fp, fw);
                }
              }
              const fs = aY.uVzHn(ct, fo.text);
              const ft = aY.bWOFt(co, fo.text);
              let fu = fo.text;
              if ([aY.CPmOq, aY.GtXOi, aY.wChlG].includes(ft) && fs) {
                if (aY.rqAfm(aY.jaLmp, aY.jaLmp)) {
                  const fy = ad ? function () {
                    if (fy) {
                      const fz = ao.apply(ap, arguments);
                      aq = null;
                      return fz;
                    }
                  } : function () {};
                  aj = false;
                  return fy;
                } else {
                  for (const fy of fs) {
                    fu = fu.replace(fy, "").trim();
                  }
                  fp.caption = fu.replace(aY.UZbXZ(aY.WemnC, ft), "").trim();
                }
              }
              if (aY.RzzDn(fs, ft)) {
                const fz = cK[ft];
                const fA = cL[ft];
                const fB = aY.EuDTO(df, fs);
                fp.mimetype = fz;
                if (aY.LWpHF(aY.wChlG, ft)) {
                  fp.gifPlayback = true;
                }
                if (aY.ZsNaF(aY.BBkuf, ft)) {
                  fp.ptt = true;
                }
                let fC = "" + (ca.nameFromUrl(fB) || aY.hCwUu) + (aY.zjWdi(aY.avuBb, ft) || aY.rVrSX(aY.BBkuf, ft) ? fA : "");
                if (!bV.existsSync(aY.wVNZV(bW, __dirname, "../media/mention/" + ba.session + fC))) {
                  if (aY.XrKNC(aY.qbGMB, aY.hsmVQ)) {
                    const fD = await aY.lPFNc(di, fB, fC, ft, ba.session);
                    if (fD) {
                      if (aY.PPODj(aY.jXFFq, aY.vEmYZ)) {
                        const fF = ao.votes.find(fG => fG.voters.includes(fF.participant) || fG.voters.includes("me"));
                        if (fF && aq.cached[fF.name] && aY.psoFg(ar.cached[fF.name].gid, as.remoteJid) && (aY.AEjtW(at.cached[fF.name].uid, au.participant) || av.fromMe || aw)) {
                          ax.text = aY.bsOvr(ay[az.session].PREFIX, aA.cached[fF.name].text);
                          delete aB.cached[fF.name];
                          aC.message = null;
                          fq.fakeQuoted = {
                            key: {
                              participant: aY.fljVw,
                              remoteJid: aY.qYnTH
                            },
                            message: {
                              extendedTextMessage: {
                                text: fF.name
                              }
                            }
                          };
                        }
                      } else {
                        let fF = "```---ERROR REPORT---\n\nVersion : " + c8.VERSION + "\nMessage : " + fD + "\nError   : failed to fetch " + fB + "\nJid     : " + b5.remoteJid + "\ncommand : @mention\nPlatform : " + ca.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
                        const fG = {
                          text: fF
                        };
                        const fH = {
                          key: b5,
                          message: b6
                        };
                        const fI = {
                          quoted: fH
                        };
                        const fJ = {
                          type: aY.AIhGt,
                          chat: b2,
                          message: fG,
                          options: fI
                        };
                        aW.queue.push(fJ);
                        return;
                      }
                    }
                  } else {
                    ac.error(aY.XWEXf, ad.message, af.stack);
                    ag.logger.error(ah, aY.yRDgl);
                  }
                }
                try {
                  if (aY.BQRkH(aY.JVuBS, aY.JVuBS)) {
                    a9.logger.error(aa, aY.tsRyn);
                  } else {
                    const fM = bV.readFileSync(aY.UqJCz(bW, __dirname, "../media/mention/" + ba.session + fC));
                    const fN = {
                      [cJ[ft]]: fM,
                      ...fp
                    };
                    const fO = {
                      type: aY.AIhGt,
                      chat: b5.remoteJid,
                      message: fN,
                      options: fp
                    };
                    aW.queue.push(fO);
                  }
                } catch (fP) {
                  if (aY.UxORH(aY.xmwzs, aY.DxTJK)) {
                    aY.UqJCz(a8, 3, false);
                  } else {
                    let fR = "```---ERROR REPORT---\n\nVersion : " + c8.VERSION + "\nMessage : " + fP + "\nError   : failed to fetch " + fB + "\nJid     : " + b5.remoteJid + "\ncommand : @mention\nPlatform : " + ca.PLATFORM + "```\n\n```-----``` *Made by LyFE with ❣* ```-----```";
                    const fS = {
                      text: fR
                    };
                    const fT = {
                      key: b5,
                      message: b6
                    };
                    const fU = {
                      quoted: fT
                    };
                    const fV = {
                      type: aY.AIhGt,
                      chat: b2,
                      message: fS,
                      options: fU
                    };
                    aW.queue.push(fV);
                    return;
                  }
                }
              } else {
                aW.queue.push({
                  type: aY.AIhGt,
                  chat: b5.remoteJid,
                  message: {
                    text: fo.text,
                    ...fp
                  },
                  options: fp
                });
              }
            }
          }
        }
        const bz = !!ba.text && /https?:\/\/|www\./i.test(ba.text);
        if (ba.isGroup && aY.GzESd(aY.VWVqr, ba.type)) {
          aY.klZad(dp, ba, b5, b6, aW, aZ, bb, bz, bj, dn).catch(fW => {
            if (aY.FlJEN(aY.VpCmN, aY.VpCmN)) {
              a9[aa].parsedMention = null;
            } else {
              console.error(aY.VOLrO, fW.message);
              ca.logger.error(fW, aY.nEKZO);
            }
          });
        }
        const bA = await ca.yami(ba.key.remoteJid, ba.session, true, ba.participant);
        const bB = ba.isGroup && ba.admin && !bk && ch[ba.session].adminsjid.includes(ba.participant);
        const bC = bB ? await ca.getAmenu(ba.key.remoteJid, ba.session) : null;
        aY.vWCuK(d7);
        if (cs.test(ba.text) && ba.isBot && ba.isGroup && ba.fromMe) {
          b4 = !b4;
          ba.text = aY.WMQmA(ch[ba.session].PREFIX, ba.text);
        }
        if (process.env.LEVANTER_TEST && aY.IbdwV(aY.VWVqr, ba.type)) {
          process.stdout.write("[TEST] Event reaching mid-point. Action: " + ba.event_action + "\n");
        }
        const bD = aZ;
        bD.owner = b2;
        bD.queue = aW.queue;
        const bE = "" + ba.text + ba.session;
        if (!ba.isBot && !ba.votes && (ba.fromMe || bk || bA || bC) && ca.cached[bE] && aY.MMPvx(ca.cached[bE].gid, b5.remoteJid) && (aY.ZuWrS(ca.cached[bE].uid, ba.participant) || ba.fromMe || bk)) {
          ba.text = aY.iqhAc(ch[ba.session].PREFIX, ca.cached[bE].text);
          delete ca.cached[bE];
        } else if (ba.votes && !ba.isBot && (ba.fromMe || bk || bA || bC)) {
          const fW = ba.votes.find(fX => fX.voters.includes(ba.participant) || fX.voters.includes("me"));
          if (fW && ca.cached[fW.name] && aY.ERCgu(ca.cached[fW.name].gid, b5.remoteJid) && (aY.zCNPv(ca.cached[fW.name].uid, ba.participant) || ba.fromMe || bk)) {
            ba.text = aY.XCbpE(ch[ba.session].PREFIX, ca.cached[fW.name].text);
            delete ca.cached[fW.name];
            ba.message = null;
            ba.fakeQuoted = {
              key: {
                participant: aY.fljVw,
                remoteJid: aY.qYnTH
              },
              message: {
                extendedTextMessage: {
                  text: fW.name
                }
              }
            };
          }
        }
        const bF = b0.pnr;
        const isPublic = process.env.PUBLIC === "true"; // CLEAN (F05 Change 1): public mode flag.
        const bG = ba.isGroup || aY.CGznk(ba.participant, ca.numToJid(cu)) ? ch[b0.id].cammands : ch[b0.id].pammands;
        const bH = !ba.isGroup && aY.wSzpA(ba.participant, ca.numToJid(cu));
        // CLEAN (F03): hardcoded group kill-switch (cy/bI) and the pqrs bypass env removed.
        const bJ = async (fX, fY) => {
          if (aY.LWpHF(aY.PNDie, ch[ba.session].env.CMD_REACTION)) {
            if (aY.BQRkH(1, fX)) {
              await aW.queue.push({
                type: aY.AIhGt,
                chat: b5.remoteJid,
                message: {
                  react: {
                    text: cr[fX],
                    key: b5
                  }
                }
              });
            }
            if (fY) {
              aY.spJIY(setTimeout, () => {
                aY.UqJCz(bJ, 3, false);
              }, 5000);
            }
          }
        };
        if (b1) {
          ca.logger.info("[Handler] Command matching: text=\"" + ba.text?.slice(0, 30) + "\", r.E=" + b0.E + ", isSudo=" + bk + ", commandCount=" + Object.keys(bG).length);
        }
        for (const fX in bG) {
          const fY = bG[fX];
          cB.test(fX);
          if (fY.active) {
            const fZ = fY.pattern && fY.pattern.test(ba.text) && b0.E;
            if (!fZ && fY.pattern) {
              continue;
            }
            const g0 = !ba.isBot && fZ || b4 && ba.isBot && fZ;
            const g1 = aY.zCNPv(fY.fromMe, cw);
            const g2 = g1 && (aY.FdZOq(bh, bk) || bF) || aY.xgwVn(g1, bA) && bA.has(fY.name) && !dh.includes(fY.name) || aY.xgwVn(g1, bB) && bC && bC.includes(fY.name) && !dh.includes(fY.name) || isPublic && !dh.includes(fY.name); // CLEAN (F05 Change 1): PUBLIC branch; setvar/setsudo/zushi stay owner-only via dh.
            const g3 = aY.RzzDn(fZ, g2) && aY.WquFd(true, g0);
            const g4 = !bu && fY.on && !fY.pattern && aY.qmPtj(bh, g1) && (aY.JiaQq(aY.PNDie, process.env.WEB) || !bh || !bp);
            if (fY.pattern && aY.bMoFK(0, fY.fromMe)) {
              aY.vWCuK(bv);
            }
            const g5 = aY.zjWdi(true, g3) || aY.smXjv(true, aY.RzzDn(bH, fZ) && g1);
            const g6 = aY.WVJjr(aY.VWVqr, fY.on) && aY.zhOin(fY.event_action, ba.event_action);
            if ((aY.rVrSX(true, g5) || aY.RrbrG(true, g4) || aY.VwWAd(true, g6)) && ca.formatter.n) {
              const g7 = {
                text: ca.lang.extra.group_cmd
              };
              if (fY.onlyGroup && !ba.isGroup && fY.pattern) {
                return await aW.queue.push({
                  type: aY.AIhGt,
                  chat: ba.key.remoteJid,
                  message: g7
                });
              }
              if (fY.onlyGroup && ba.isGroup || !fY.onlyGroup) {
                const g8 = ba.text && fY.pattern ? ba.text.match(fY.pattern) : "";
                if (fY.pattern) {
                  await aY.UqJCz(bJ, 0, false);
                }
                try {
                  let g9 = new cb(bD, ba, !!fY.pattern, aZ);
                  await fY.function(g9, g8 && (aY.wSzpA(6, g8.length) ? aY.WVJjr(undefined, g8[3]) ? g8[4] : g8[3] : aY.hkmNx(undefined, g8[2]) ? g8[3] : g8[2]) || "", bl);
                  if (process.env.LEVANTER_TEST) {
                    console.log(aY.MIyAJ);
                  }
                  if (fY.pattern) {
                    await aY.OEwdy(bJ, 1, true);
                  }
                  g9 = null;
                } catch (ga) {
                  if (fY.pattern) {
                    await aY.nFZxW(bJ, 2, true);
                  }
                  const gb = fY.name;
                  const gc = aY.SIYHw(aY.SOOgH, typeof ga.message) ? JSON.stringify(ga.message) : ga.message || ga;
                  ca.logger.error(ga, ga.stack);
                  let gd = ca.lang.extra.error_message.format(c8.VERSION, ba.text, gc, b5.remoteJid, gb, ca.PLATFORM);
                  const gf = {
                    text: gd
                  };
                  const gg = {
                    key: b5,
                    message: b6
                  };
                  const gh = {
                    quoted: gg
                  };
                  const gi = {
                    type: aY.AIhGt,
                    chat: b2,
                    message: gf,
                    options: gh
                  };
                  aW.queue.push(gi);
                }
              }
            }
          }
        }
        if (b1) {
          ca.logger.info("[Handler] Completed successfully for msg " + b5?.id?.slice(-8));
        }
      } catch (gj) {
        if (aY.smXjv(aY.PNDie, process.env.DEBUG_RESTART)) {
          ca.logger.error("[Handler] Error processing msg " + b5?.id?.slice(-8) + ": " + gj.message);
        }
        ca.logger.error({
          error: gj.message,
          stack: gj.stack,
          messageId: b5?.id,
          remoteJid: b5?.remoteJid,
          messageType: aY.lBTiz(c0, aY.rNJJo(c1, b6))
        }, aY.hctpU);
        if (b2 && aY.zjWdi(aY.PNDie, c8.ERROR_NOTIFY)) {
          try {
            const gk = {
              text: "⚠️ Handler Error:\n" + gj.message
            };
            const gl = {
              type: aY.AIhGt,
              chat: b2,
              message: gk
            };
            await aW.queue.push(gl);
          } catch (gm) {
            ca.logger.error(gm, aY.afLBQ);
          }
        }
      }
    }
  };
