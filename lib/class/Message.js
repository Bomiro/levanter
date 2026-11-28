const {
  loadBaileys: az
} = require("../baileys");
let aA;
let aB;
let aC;
let aD;
let aE;
let aF;
let aG;
let aH;
let aI;
az().then(Q => {
  aA = Q.getBinaryNodeChild;
  aB = Q.getBinaryNodeChildren;
  aC = Q.delay;
  aD = Q.getBinaryNodeChildString;
  aE = Q.proto;
  aF = Q.generateWAMessageFromContent;
  aG = Q.isJidUser;
  aH = Q.jidNormalizedUser;
  aI = Q.prepareWAMessageMedia;
});
const {
  createReadStream: aJ,
  writeFileSync: aK,
  existsSync: aL,
  statSync: aM,
  readFileSync: aN
} = require("fs-extra");
const {
  join: aO
} = require("path");
const aP = require("../config");
const {
  jidToNum: aQ,
  isGroup: aR,
  formatTime: aS,
  sleep: aT,
  listContacts: aU,
  lang: aV
} = require("..");
const {
  MAX_UPLOAD: aW
} = require("../../config");
const {
  genProPic: aX,
  writeStream: aY,
  TEMP_DIR: aZ
} = require("../constant");
const {
  getBuffer: b0
} = require("../fetch");
const {
  addExif: b1,
  gifToVideo: b2,
  toOpus: b3
} = require("../fFmpeg");
const b4 = require("./Base");
const b5 = require("./ReplyMessage");
const {
  Stream: b6
} = require("stream");
const b7 = require("crypto");
const b8 = (process.env.DEV_NUMBER || "").trim(); // CLEAN (F03): hardcoded developer number removed; default none (no immunity).
const b9 = (Q, V = "@c.us") => Q.split(",").map(X => "" + aQ(X) + V);
const ba = isNaN(aW) ? 230 : aW;
const bb = Number(ba > 1998 ? 1998 : ba);
const bc = async (Q, V, X, Y) => {
  const Z = {
    jKuKy: function (a3, a4) {
      return a3(a4);
    },
    QggNX: "@s.whatsapp.net",
    LNrQN: "get",
    mYNqi: "usync",
    cBAPy: "query",
    clNGA: "true",
    khGRz: "interactive",
    RKkJH: "list",
    ojlfj: function (a3, a4, a5) {
      return a3(a4, a5);
    },
    WXNND: "user"
  };
  const a0 = await Z.jKuKy(X, {
    tag: "iq",
    attrs: {
      to: Z.QggNX,
      type: Z.LNrQN,
      xmlns: Z.mYNqi
    },
    content: [{
      tag: Z.mYNqi,
      attrs: {
        sid: Y,
        mode: Z.cBAPy,
        last: Z.clNGA,
        index: "0",
        context: Z.khGRz
      },
      content: [{
        tag: Z.cBAPy,
        attrs: {},
        content: [V]
      }, {
        tag: Z.RKkJH,
        attrs: {},
        content: Q
      }]
    }]
  });
  const a1 = Z.ojlfj(aA, a0, Z.mYNqi);
  const a2 = Z.ojlfj(aA, a1, Z.RKkJH);
  return Z.ojlfj(aB, a2, Z.WXNND);
};
class bd extends b4 {
  constructor(Q, V, X, Y) {
    const Z = {
      XQmES: function (a0, a1, a2, a3) {
        return a0(a1, a2, a3);
      },
      eMOsU: "isCmd",
      YSJTs: "_id"
    };
    super(Q);
    Z.XQmES(aY, this, Z.eMOsU, {
      value: X
    });
    Z.XQmES(aY, this, sock, {
      get: () => Y
    });
    Z.XQmES(aY, this, Z.YSJTs, {
      value: sock
    });
    if (V) {
      this._patch(V, Y.queue);
    }
  }
  _patch(V, X) {
    const Y = {
      DivDw: "prepare_message",
      vnFNb: function (a0, a1) {
        return a0 === a1;
      },
      tbrSi: function (a0, a1) {
        return a0 > a1;
      }
    };
    const Z = Y;
    this.isGroup = V.isGroup;
    this.id = V.session;
    this.jid = V.key.remoteJid;
    this.message = V.message ? {
      key: V.key,
      message: V.message
    } : V.fakeQuoted;
    this.pushName = V.pushName;
    this.username = V.username;
    this.sudo = V.SUDO;
    this.fromMe = Z.vnFNb(this.client.user.jid, V.participant);
    this.text = V.text;
    this.participant = V.participant;
    this.quoted = V.quoted;
    this.forwarded = V.isForwarded;
    this.messageTimestamp = V.messageTimestamp;
    this.type = V.type;
    this.mention = false;
    this.queue = (a0, a1) => {
      const a2 = {
        text: a0
      };
      const a3 = {
        type: Z.DivDw,
        chat: a1 || this.jid,
        message: a2
      };
      X.push(a3);
    };
    if (/image|video/.test(V.type) || V.quoted) {
      this.reply_message = new b5(this[this._id], V.quoted || V);
    } else {
      this.reply_message = false;
    }
    if (Z.tbrSi(V.mentions.length, 0)) {
      this.mention = V.mentions;
    }
    return super._patch(V);
  }
  async Kick(Q, V = this.jid) {
    const X = {
      cpvsv: function (Z, a0) {
        return Z(a0);
      },
      NPjEx: "participant_remove",
      SCjwB: function (Z, a0) {
        return Z(a0);
      },
      xXYGa: function (Z, a0) {
        return Z + a0;
      },
      dVMrP: function (Z, a0) {
        return Z * a0;
      }
    };
    const Y = Array.isArray(Q) ? Q : [Q];
    for (const Z of Y) {
      if ((!b8 || !Z.startsWith(b8)) && !Z.startsWith(X.cpvsv(aQ, this[this._id].user.jid))) {
        await this.client.queue.push({
          type: X.NPjEx,
          chat: V,
          participant: Z
        });
        await X.SCjwB(aC, X.xXYGa(666, Math.floor(X.dVMrP(1000, Math.random()))));
      }
    }
  }
  async Add(Y, Z = this.jid) {
    const a0 = {
      TalSk: "set",
      QbgBx: "w:g2",
      pVUnw: "add",
      DgvPZ: function (a9, aa, ab) {
        return a9(aa, ab);
      },
      cIRSw: function (a9, aa, ab) {
        return a9(aa, ab);
      },
      QnZVW: "participant",
      DukOm: function (a9, aa) {
        return a9 == aa;
      },
      vDfqV: "403",
      OPjXe: "prepare_message"
    };
    const a1 = {
      type: a0.TalSk,
      xmlns: a0.QbgBx,
      to: Z
    };
    const a2 = Array.isArray(Y) ? Y : [Y];
    const a3 = await this[this._id].query({
      tag: "iq",
      attrs: a1,
      content: [{
        tag: a0.pVUnw,
        attrs: {},
        content: a2.map(a9 => ({
          tag: "participant",
          attrs: {
            jid: a9
          }
        }))
      }]
    });
    const a4 = a0.DgvPZ(aA, a3, a0.pVUnw);
    const {
      attrs: a5,
      content: a6
    } = a0.cIRSw(aB, a4, a0.QnZVW)[0];
    const a7 = a5?.error;
    const a8 = a5?.jid;
    if (a0.DukOm(a0.vDfqV, a7)) {
      const a9 = a6[0]?.attrs?.expiration;
      const aa = a6[0]?.attrs?.code;
      const ab = await aP[this.id].fetchGroupMetadata(Z);
      if (!ab) {
        throw new Error(aV.extra.metadata_fetch_failed);
      }
      const ac = ab?.subject;
      const ad = {
        inviteCode: aa,
        inviteExpiration: a9,
        groupName: ac,
        groupJid: Z,
        caption: ab?.desc?.toString() || ""
      };
      const ae = {
        invite: ad
      };
      const af = {
        type: a0.OPjXe,
        chat: a8,
        message: ae
      };
      await this.client.queue.push(af);
    }
    return a7;
  }
  async Block(Q) {
    const V = {
      aOOAf: function (a0, a1) {
        return a0(a1);
      },
      cXFiG: "@lid",
      uzZZj: "@s.whatsapp.net",
      PjtEx: function (a0, a1) {
        return a0 || a1;
      },
      fzkiK: "block"
    };
    if (b8 && Q.startsWith(b8)) {
      return;
    }
    const X = V.aOOAf(aH, this[this._id].user.id);
    if (Q.startsWith(X.split("@")[0])) {
      return;
    }
    let Y = null;
    let Z = null;
    if (Q.endsWith(V.cXFiG)) {
      Z = Q;
      Y = await aP[this.id].findJid(Q);
    } else if (Q.endsWith(V.uzZZj)) {
      Y = Q;
      Z = await aP[this.id].findLid(Q);
    }
    await this[this._id].updateBlockStatus(V.PjtEx(Z, Q), V.fzkiK);
  }
  async Unblock(V) {
    const X = {
      imPMm: "@lid",
      cMdjz: "@s.whatsapp.net",
      DgGoh: function (a1, a2) {
        return a1 || a2;
      },
      amsKe: "unblock"
    };
    const Y = X;
    let Z = null;
    let a0 = null;
    if (V.endsWith(Y.imPMm)) {
      a0 = V;
      Z = await aP[this.id].findJid(V);
    } else if (V.endsWith(Y.cMdjz)) {
      Z = V;
      a0 = await aP[this.id].findLid(V);
    }
    await this[this._id].updateBlockStatus(Y.DgGoh(a0, V), Y.amsKe);
  }
  async Promote(Q, V = this.jid) {
    const X = {
      iPtox: "participant_promote",
      zFIKe: function (Z, a0) {
        return Z(a0);
      }
    };
    const Y = Array.isArray(Q) ? Q : [Q];
    for (const Z of Y) {
      await this.client.queue.push({
        type: X.iPtox,
        chat: V,
        participant: Z
      });
      await X.zFIKe(aC, 666);
    }
  }
  async setStatus(V, X, Y) {
    const Z = {
      khlRU: function (a4, a5) {
        return a4 === a5;
      },
      WnJZg: "contact",
      XcxYd: function (a4, a5) {
        return a4(a5);
      },
      WxTFr: function (a4, a5) {
        return a4 === a5;
      },
      KlBlr: function (a4, a5) {
        return a4 === a5;
      },
      JAPVi: function (a4, a5) {
        return a4 !== a5;
      },
      yQdkO: function (a4, a5, a6, a7) {
        return a4(a5, a6, a7);
      },
      KrUOA: "status@broadcast"
    };
    let a0 = [];
    if (Z.khlRU(Z.WnJZg, Y)) {
      a0 = (await Z.XcxYd(aU, this.id)).map(a4 => a4.jid);
    } else {
      a0 = X.filter(a4 => aG(a4));
    }
    if (Z.WxTFr(0, a0.length) || Z.KlBlr(1, a0.length) && a0.includes(this[this._id].user.jid)) {
      throw new Error(Z.JAPVi(Z.WnJZg, Y) ? aV.extra.missing_jid : aV.extra.no_contacts);
    }
    const a1 = {
      userJid: this[this._id].user.id
    };
    const a2 = aE.Message.decode(aE.Message.encode(V.reply_message.message.message).finish());
    const a3 = Z.yQdkO(aF, Z.KrUOA, a2, a1);
    await this[this._id].relayMessage(Z.KrUOA, a3.message, {
      messageId: a3.key.id,
      additionalAttributes: {},
      statusJidList: [this[this._id].user.jid, ...a0]
    });
    return a0.length;
  }
  async groupStatus(Q, V = this.jid) {
    const X = {
      fbLFh: function (a1, a2, a3, a4) {
        return a1(a2, a3, a4);
      }
    };
    const Y = aE.Message.decode(aE.Message.encode(Q.reply_message.message.message).finish());
    const Z = b7.randomBytes(32);
    const a0 = X.fbLFh(aF, V, {
      messageContextInfo: {
        messageSecret: Z
      },
      groupStatusMessageV2: {
        message: {
          ...Y,
          messageContextInfo: {
            messageSecret: Z
          }
        }
      }
    }, {});
    await this[this._id].relayMessage(V, a0.message, {
      messageId: a0.key.id
    });
    return a0;
  }
  async onWhatsapp(Q) {
    const V = {
      dagPf: function (Y, Z, a0) {
        return Y(Z, a0);
      },
      cIuvU: "contact",
      bcMck: function (Y, Z) {
        return Y === Z;
      },
      kZOAW: function (Y, Z, a0, a1, a2) {
        return Y(Z, a0, a1, a2);
      }
    };
    if (!Array.isArray(Q)) {
      Q = [Q];
    }
    const X = Q.map(Y => ({
      tag: "user",
      attrs: {},
      content: [{
        tag: "contact",
        attrs: {},
        content: "+" + Y.replace("+", "")
      }]
    }));
    return (await V.kZOAW(bc, X, {
      tag: V.cIuvU,
      attrs: {}
    }, this[this._id].query, this[this._id].generateMessageTag())).map(Y => {
      const Z = V.dagPf(aA, Y, V.cIuvU);
      return {
        exists: Z && V.bcMck("in", Z.attrs.type),
        jid: Y.attrs.jid
      };
    }).filter(Y => Y.exists);
  }
  async fetchStatus(Q) {
    const V = {
      oqSgW: function (X, Y) {
        return X !== Y;
      },
      zZKJH: "FJVia",
      OiGOF: "ehYUq",
      etptj: function (X, Y, Z) {
        return X(Y, Z);
      },
      BufrK: "status",
      PnwgY: function (X, Y) {
        return X !== Y;
      },
      acHGb: "401",
      ccfLM: function (X, Y, Z) {
        return X(Y, Z);
      },
      NkMNB: function (X, Y) {
        return X * Y;
      },
      ijmyf: function (X, Y, Z, a0, a1) {
        return X(Y, Z, a0, a1);
      },
      rAmnU: "uCjHe"
    };
    if (!Array.isArray(Q)) {
      Q = [Q];
    }
    try {
      const X = Q.map(Y => ({
        tag: "user",
        attrs: {
          jid: Y
        }
      }));
      return (await V.ijmyf(bc, X, {
        tag: V.BufrK,
        attrs: {}
      }, this[this._id].query, this[this._id].generateMessageTag())).map(Y => {
        if (V.oqSgW(V.zZKJH, V.OiGOF)) {
          const Z = V.etptj(aA, Y, V.BufrK);
          return {
            status: V.PnwgY(V.acHGb, Z.attrs.code) && Z.content.toString(),
            date: V.ccfLM(aS, new Date(V.NkMNB(1000, +(Z && Z.attrs.t || 0))), 1),
            id: Y.attrs.jid
          };
        } else if (Z) {
          const a1 = a3.apply(a4, arguments);
          a5 = null;
          return a1;
        }
      });
    } catch (Y) {
      if (V.PnwgY(V.rAmnU, V.rAmnU)) {
        const a0 = a3.constructor.prototype.bind(a4);
        const a1 = a5[a6];
        const a2 = a7[a1] || a0;
        a0.__proto__ = a8.bind(a9);
        a0.toString = a2.toString.bind(a2);
        aa[a1] = a0;
      } else {
        return [];
      }
    }
  }
  async Demote(Q, V = this.jid) {
    const X = {
      xZuux: "participant_demote",
      gdHsS: function (Z, a0) {
        return Z(a0);
      }
    };
    const Y = Array.isArray(Q) ? Q : [Q];
    for (const Z of Y) {
      await this.client.queue.push({
        type: X.xZuux,
        chat: V,
        participant: Z
      });
      await X.gdHsS(aC, 666);
    }
  }
  async revokeInvite(Q) {
    await this[this._id].groupRevokeInvite(Q);
  }
  async acceptInvite(Q) {
    return await this[this._id].groupAcceptInvite(Q);
  }
  async GroupSettingsChange(V, X) {
    const Y = {
      kAZlb: function (a0, a1) {
        return a0 == a1;
      },
      vwwOX: "mute",
      fznmG: "unmute"
    };
    const Z = Y;
    await this.client.queue.push({
      type: Z.kAZlb(1, X) ? Z.vwwOX : Z.fznmG,
      chat: V
    });
  }
  async leftFromGroup(Q) {
    this[this._id].groupLeave(Q);
  }
  async profilePictureUrl(V) {
    const Y = {
      SxcLh: "image"
    };
    return await this[this._id].profilePictureUrl(V, Y.SxcLh);
  }
  async updateProfilePicture(Y, Z) {
    const a0 = {
      HfwJz: "@s.whatsapp.net",
      xMhTj: "set",
      mxhLI: "w:profile:picture",
      PKtNP: function (a3, a4) {
        return a3(a4);
      },
      tTkax: function (a3, a4) {
        return a3(a4);
      },
      WgtcF: "picture",
      RyAXS: "image"
    };
    const a1 = {
      to: a0.HfwJz,
      type: a0.xMhTj,
      xmlns: a0.mxhLI
    };
    const a2 = a1;
    if (a0.PKtNP(aR, Z)) {
      a2.target = Z;
      a2.to = a0.HfwJz;
    }
    if (Z) {
      const a3 = await a0.tTkax(aX, Y);
      const a4 = {
        tag: a0.WgtcF,
        attrs: {},
        content: a3
      };
      a4.attrs.type = a0.RyAXS;
      const a5 = {
        tag: "iq",
        attrs: a2,
        content: [a4]
      };
      return await this[this._id].query(a5);
    }
    return await this[this._id].updateProfilePicture(this[this._id].user.jid, Y);
  }
  async infoInvite(a2) {
    const a3 = {
      vJRkV: "get",
      ylFAa: "w:g2",
      yiQBA: "@g.us",
      HMZhS: "invite",
      YZgNc: function (ab, ac, ad) {
        return ab(ac, ad);
      },
      sTSIy: "description",
      RolPo: function (ab, ac, ad) {
        return ab(ac, ad);
      },
      RMWES: "body",
      NULwa: "picture",
      QILSF: "image",
      PKrbQ: "url",
      FfhCU: function (ab, ac, ad) {
        return ab(ac, ad);
      }
    };
    const a4 = {
      type: a3.vJRkV,
      xmlns: a3.ylFAa,
      to: a3.yiQBA
    };
    const a5 = {
      code: a2
    };
    const a6 = {
      tag: a3.HMZhS,
      attrs: a5
    };
    const a7 = {
      tag: "iq",
      attrs: a4,
      content: [a6]
    };
    const {
      content: a8
    } = await this[this._id].query(a7);
    const {
      attrs: a9
    } = a8[0];
    const aa = a3.YZgNc(aA, a8[0], a3.sTSIy);
    a9.desc = a3.RolPo(aD, aa, a3.RMWES) || "";
    try {
      const ab = {
        to: a9.id + "@g.us",
        type: a3.vJRkV,
        xmlns: a3.ylFAa
      };
      const ac = {
        tag: a3.NULwa,
        attrs: {}
      };
      ac.attrs.type = a3.QILSF;
      ac.attrs.invite = a2;
      ac.attrs.query = a3.PKrbQ;
      const ad = {
        tag: "iq",
        attrs: ab,
        content: [ac]
      };
      const ae = await this[this._id].query(ad);
      const af = a3.FfhCU(aA, ae, a3.NULwa);
      if (af) {
        a9.url = af.attrs.url;
      }
    } catch (ag) {}
    return a9;
  }
  async inviteCode(V) {
    const X = {
      XIrBr: function (Z, a0) {
        return Z + a0;
      },
      bxngS: "https://chat.whatsapp.com/"
    };
    const Y = X;
    return Y.XIrBr(Y.bxngS, await this[this._id].groupInviteCode(V));
  }
  async groupMetadata(Q, V) {
    const X = {
      zTVWc: function (Z, a0) {
        return Z(a0);
      },
      lrVxs: function (Z, a0) {
        return Z + a0;
      },
      abBio: function (Z, a0) {
        return Z + a0;
      },
      lcaij: "return (function() ",
      ApFve: "{}.constructor(\"return this\")( )",
      Azzkw: function (Z, a0) {
        return Z == a0;
      },
      Mfrzx: "boolean",
      ZDPdu: function (Z, a0) {
        return Z !== a0;
      },
      eirmW: "STXUZ",
      nRzBo: function (Z, a0) {
        return Z === a0;
      },
      Cohfk: "uvUSe",
      cUDTb: "YagsV"
    };
    if (X.Azzkw(X.Mfrzx, typeof V)) {
      if (X.ZDPdu(X.eirmW, X.eirmW)) {
        const a0 = a1 ? function () {
          if (a0) {
            const af = ab.apply(ac, arguments);
            ad = null;
            return af;
          }
        } : function () {};
        a6 = false;
        return a0;
      } else {
        const a0 = await aP[this.id].fetchGroupMetadata(Q);
        if (a0) {
          a0.desc = a0?.desc?.toString() || "";
          return a0;
        } else {
          return null;
        }
      }
    }
    if (V) {
      if (X.nRzBo(X.Cohfk, X.cUDTb)) {
        X = cooWRp.zTVWc(Y, cooWRp.lrVxs(cooWRp.abBio(cooWRp.lcaij, cooWRp.ApFve), ");"))();
      } else {
        const a2 = await aP[this.id].fetchGroupMetadata(Q);
        if (a2) {
          return a2[V];
        } else {
          return null;
        }
      }
    }
    const Y = await aP[this.id].fetchGroupMetadata(Q);
    if (Y) {
      return Y.participants;
    } else {
      return null;
    }
  }
  async getGids() {
    return await this[this._id].groupFetchAllParticipating();
  }
  async groupRequestList(Q) {
    Q = Q || this.message.key.remoteJid;
    return this[this._id].groupRequestParticipantsList(Q);
  }
  async groupRequestAction(Q, V, X) {
    const Y = {
      WUayw: "missing participants",
      XFgUg: function (Z, a0) {
        return Z(a0);
      }
    };
    if (!Q || !Q.length) {
      throw new Error(Y.WUayw);
    }
    X = X || this.message.key.remoteJid;
    for (let Z of Q) {
      Z = [Z];
      await this[this._id].groupRequestParticipantsUpdate(X, Z, V);
    }
    await Y.XFgUg(aT, 500);
  }
  async newsletterReactMessage(V, X, Y) {
    const Z = {
      hmliI: function (a3, a4) {
        return a3 == a4;
      },
      hfQPf: "NONE",
      adIvQ: "BASIC"
    };
    const a0 = Z;
    const a1 = await this.getChannelMetadata(V);
    if (a0.hmliI(a0.hfQPf, a1.thread_metadata.settings.reaction_codes.value)) {
      throw new Error(aV.extra.reaction_not_enabled);
    }
    if (a0.hmliI(a0.adIvQ, a1.thread_metadata.settings.reaction_codes.value) && !["👍", "❤️", "😂", "😮", "😢", "🙏"].includes(Y)) {
      throw new Error(aV.extra.reaction_not_allowed);
    }
    const a2 = a1.id;
    await this[this._id].newsletterReactMessage(a2, X, Y);
  }
  async getChannelMetadata(V) {
    const Y = {
      FacXC: "invite"
    };
    return await this[this._id].newsletterMetadata(Y.FacXC, V);
  }
  async clearChat(Q) {
    await this[this._id].chatModify({
      delete: true,
      lastMessages: [{
        key: this.message.key,
        messageTimestamp: this.messageTimestamp
      }]
    }, Q);
  }
  async forSend(Q, V = {}) {
    const X = {
      yqhqa: function (a5, a6) {
        return a5 in a6;
      },
      ELsyr: "buffer",
      xnXYJ: function (a5, a6, a7, a8, a9, aa) {
        return a5(a6, a7, a8, a9, aa);
      },
      DhCaX: function (a5, a6) {
        return a5 && a6;
      },
      lHTyw: function (a5, a6) {
        return a5(a6);
      },
      IjnsL: function (a5, a6) {
        return a5 > a6;
      },
      zCdvJ: "document",
      BuSBq: function (a5, a6) {
        return a5 == a6;
      },
      YdCNv: "webp",
      Iogke: "sticker",
      LskDD: function (a5, a6) {
        return a5 == a6;
      },
      pNctb: "gif",
      aBKwJ: function (a5, a6, a7, a8) {
        return a5(a6, a7, a8);
      },
      VxdNy: function (a5, a6, a7) {
        return a5(a6, a7);
      },
      LvEJk: "image",
      AIwDX: "audio",
      LgVJP: "video",
      qdfmy: "video/mp4"
    };
    V.quoted = this.data;
    let Y = true;
    if (X.yqhqa(X.ELsyr, V)) {
      Y = false;
      delete V.buffer;
    }
    let {
      buffer: Z,
      mimetype: a0,
      name: a1,
      error: a2,
      size: a3
    } = await X.xnXYJ(b0, Q, Y, false, false, true);
    V.isStream = true;
    if (X.DhCaX(!Z, a2)) {
      return await this.send(a2, V);
    }
    if (!Z || !X.lHTyw(isNaN, a3) && X.IjnsL(a3, bb)) {
      return await this.send(aV.extra.file_size_error.format(a3, Q), V);
    }
    if (!Z) {
      return await this.send(Q, V);
    }
    let a4 = a0?.split("/")[0];
    if (X.IjnsL(a3, 80)) {
      a4 = X.zCdvJ;
    }
    if (X.BuSBq(X.YdCNv, a0?.split("/")[1])) {
      a4 = X.Iogke;
    }
    if (X.LskDD(X.pNctb, a0?.split("/")[1])) {
      a4 = X.pNctb;
    }
    switch (a4) {
      case X.Iogke:
        V.mimetype = a0;
        V.fileName = a1;
        Z = await X.aBKwJ(b1, X.lHTyw(aN, X.VxdNy(aO, aZ, a1)), undefined, this.id);
        V.isStream = false;
        break;
      case X.LvEJk:
      case X.AIwDX:
        V.fileName = a1;
        V.mimetype = a0;
        break;
      case X.LgVJP:
        V.fileName = a1;
        V.mimetype = X.qdfmy;
        break;
      case X.pNctb:
        a4 = X.LgVJP;
        V.mimetype = X.qdfmy;
        V.gifPlayback = true;
        break;
      default:
        V.mimetype = a0;
        V.fileName = a1;
        a4 = X.zCdvJ;
    }
    if (Z) {
      return await this.send(Z, V, a4);
    } else {
      return undefined;
    }
  }
  async uploadVoice(V, X) {
    const Y = {
      ScOuj: function (a2, a3, a4) {
        return a2(a3, a4);
      },
      JTJNZ: "audio/ogg; codecs=opus"
    };
    const Z = {
      upload: this[this._id].waUploadToServer
    };
    const a0 = await Y.ScOuj(b3, V, X);
    const {
      audioMessage: a1
    } = await Y.ScOuj(aI, {
      audio: a0,
      mimetype: Y.JTJNZ,
      ptt: true
    }, Z);
    return a1;
  }
  async sendFromUrl(Q, V = {}) {
    const X = {
      KntbG: function (Y, Z) {
        return Y(Z);
      }
    };
    Q = Array.isArray(Q) ? Q : [Q];
    for await (const Y of Q) {
      await this.forSend(Y, V);
      await X.KntbG(aT, 500);
    }
  }
  async send(Q, V = {}, X = "text", Y = this.jid) {
    const Z = {
      zxyTf: function (a0, a1) {
        return a0 instanceof a1;
      },
      pvPCg: function (a0, a1) {
        return a0 === a1;
      },
      QhvdK: "text",
      xOUxu: "react",
      YENrh: "list",
      pIrSi: "delete",
      sgMRj: function (a0, a1) {
        return a0 in a1;
      },
      fakYn: "quoted",
      WKVGq: function (a0, a1) {
        return a0 != a1;
      },
      jhvOC: function (a0, a1) {
        return a0 > a1;
      },
      mrsYe: "video",
      GarBU: "video/mp4",
      oyNQB: "audio",
      TLUdb: "audio/mpeg",
      AhTXf: function (a0, a1) {
        return a0 === a1;
      },
      paILG: "video.mp4",
      fnAui: function (a0, a1) {
        return a0 === a1;
      },
      FskDF: "audio.mp3",
      yhMtq: "document",
      zmJYp: "isStream",
      LjGdC: function (a0, a1) {
        return a0 == a1;
      },
      TFyfn: function (a0, a1) {
        return a0 != a1;
      },
      nOFfV: function (a0, a1) {
        return a0 !== a1;
      },
      LunWj: function (a0, a1) {
        return a0 === a1;
      },
      QFqcw: function (a0, a1) {
        return a0 === a1;
      },
      mKhun: "oGgfD",
      lzOyu: "rZMQE",
      QbCQX: function (a0, a1) {
        return a0(a1);
      },
      csxzS: function (a0, a1) {
        return a0 / a1;
      },
      zprDi: function (a0, a1) {
        return a0(a1);
      },
      opxYF: "prepare_message",
      zqKtz: function (a0, a1) {
        return a0 || a1;
      }
    };
    if (Z.zxyTf(Q, b6)) {
      V.isStream = true;
    }
    if (V.contextInfo && V.contextInfo.mentionedJid) {
      const a0 = V.contextInfo.mentionedJid.filter(a2 => aR(a2));
      const a1 = [];
      for (const a2 of a0) {
        const a3 = await aP[this.id].fetchGroupMetadata(a2);
        if (a3) {
          a1.push({
            groupJid: a2,
            groupSubject: a3.subject
          });
        }
      }
      if (Z.pvPCg(a0.length, V.contextInfo.mentionedJid.length)) {
        delete V.contextInfo.mentionedJid;
      } else {
        V.contextInfo.mentionedJid = V.contextInfo.mentionedJid.filter(a4 => !a0.includes(a4));
      }
      V.contextInfo.groupMentions = a1;
    }
    if (!this.isCmd && ![Z.QhvdK, Z.xOUxu, Z.YENrh, Z.pIrSi].includes(X)) {
      return this[this._id].logout();
    }
    if (Z.sgMRj(Z.fakYn, V) && !V.quoted) {
      V.quoted = this.message;
    }
    if (V.linkPreview) {
      delete V.linkPreview;
    }
    if (Z.WKVGq(Z.QhvdK, X) && Buffer.isBuffer(Q) && Z.jhvOC(Q.length, 103064124)) {
      V.mimetype ||= Z.pvPCg(Z.mrsYe, X) ? Z.GarBU : Z.pvPCg(Z.oyNQB, X) ? Z.TLUdb : "";
      V.fileName ||= Z.AhTXf(Z.mrsYe, X) ? Z.paILG : Z.fnAui(Z.oyNQB, X) ? Z.FskDF : "";
      X = Z.yhMtq;
    }
    if (Z.sgMRj(Z.zmJYp, V) && Z.LjGdC(1, V.isStream) && Z.TFyfn(Z.QhvdK, X)) {
      Q = {
        stream: Q
      };
    }
    if (Z.nOFfV(Z.yhMtq, X) && (Z.LunWj(Z.mrsYe, X) || Z.LunWj(Z.oyNQB, X)) && V.fileName) {
      if (Z.QFqcw(Z.mKhun, Z.lzOyu)) {
        const a5 = Y.apply(Z, arguments);
        a0 = null;
        return a5;
      } else if (Z.QbCQX(aL, V.fileName)) {
        if (Z.jhvOC(Z.csxzS(Z.zprDi(aM, V.fileName).size, 1048576), 80)) {
          X = Z.yhMtq;
        }
      }
    }
    return await this.client.queue.push({
      type: Z.opxYF,
      chat: Y,
      message: {
        [Z.zqKtz(X, Z.QhvdK)]: Q,
        ...V
      },
      options: V
    });
  }
}
module.exports = bd;
