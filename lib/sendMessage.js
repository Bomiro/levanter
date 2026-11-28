const {
  loadBaileys: aj
} = require("./baileys");
let ak;
let al;
let am;
let an;
let ao;
let ap;
const aq = {
  stdTTL: 3600,
  useClones: false
};
const {
  NodeCache: ar
} = require("@cacheable/node-cache");
const {
  randomBytes: as
} = require("crypto");
const {
  genThumbnail: at,
  extractVideoThumb: au,
  chats: av,
  TEMP_DIR: aw
} = require("./constant");
const {
  join: ax
} = require("path");
const ay = require("./config");
const az = new ar(aq);
const aA = require("./utils");
const aB = require("../config");
const aC = async (A, B, C) => {
  const D = {
    FbJOa: function (F, G) {
      return F(G);
    }
  };
  if (!D.FbJOa(ao, A) || !B) {
    return "0";
  }
  const E = await ay[B].fetchGroupMetadata(A, false, C);
  return E?.ephemeralDuration;
};
const aD = async (G, H) => {
  const I = {
    ToLQH: "link_preview_fetch_error",
    vRPYb: "canonical-url",
    hzPdI: "matched-text",
    kzhkU: "client_send_message_error",
    ebSZf: function (K, L) {
      return K === L;
    },
    WhtjZ: "bhjCX",
    rxeIg: "pZNrL",
    yOEYd: function (K) {
      return K();
    },
    OmMqy: function (K, L) {
      return K in L;
    },
    fwlFg: "text",
    gylhk: function (K, L) {
      return K !== L;
    },
    XEYIF: "NVInb",
    sPrgX: "lsJKc",
    xPXPR: function (K, L) {
      return K == L;
    },
    fwhcw: "string",
    ddByc: function (K, L) {
      return K(L);
    },
    uMczk: function (K, L) {
      return K && L;
    },
    cuIjG: "NvfYt",
    ZmLVC: "JRTWr",
    poKWw: function (K, L, N) {
      return K(L, N);
    },
    btSpU: "xgcwb",
    emiiM: "YiUhV",
    nMXKZ: "fYrWE",
    GXcTt: "SQKxX",
    ogwQl: "contacts",
    ktxAY: function (K, L) {
      return K === L;
    },
    VpyQE: "mYkha",
    FIdSm: "IkHwc",
    JDrCj: "require atleast 1 contact",
    ghsBO: "location",
    zjkly: "button",
    alwdw: "yZKdQ",
    twhOJ: "react",
    PjAxy: "list",
    NdBJI: function (K, L) {
      return K !== L;
    },
    wwxZl: "xLJfu",
    DjKoG: "template",
    JKZBb: function (K, L) {
      return K !== L;
    },
    PSSyc: "uXIzt",
    iUIrZ: "BKyWo",
    PGNjE: function (K, L) {
      return K in L;
    },
    iCvIw: "invite",
    KGFjO: function (K, L) {
      return K in L;
    },
    nWFNZ: "audio_sticker",
    IGghP: function (K, L) {
      return K === L;
    },
    mmWjj: "oCONc",
    iVEau: function (K, L) {
      return K in L;
    },
    astnt: "delete",
    HhBzc: "edit",
    PnBRL: function (K, L) {
      return K in L;
    },
    oWbjY: "image",
    CMvzA: function (K, L) {
      return K(L);
    },
    FmDjt: function (K, L) {
      return K in L;
    },
    XMloG: "video",
    Cbxlj: function (K, L) {
      return K(L);
    },
    qKByK: function (K, L, N) {
      return K(L, N);
    },
    lqVcH: function (K, L) {
      return K in L;
    },
    bTFWc: "viewOnce",
    UikST: "contextInfo",
    UxvZo: function (K, L) {
      return K || L;
    }
  };
  if (!ak) {
    if (I.ebSZf(I.WhtjZ, I.rxeIg)) {
      if (G._trace) {
        H._trace.push({
          step: I.ToLQH,
          time: I.now(),
          error: J.message
        });
      }
      K.set(L, null);
    } else {
      const L = await I.yOEYd(aj);
      ak = L.WAProto;
      al = L.generateWAMessageFromContent;
      am = L.prepareWAMessageMedia;
      an = L.extractUrlFromText;
      ao = L.isJidGroup;
      ap = L.getUrlInfo;
    }
  }
  if (H.linkPreview) {
    delete H.linkPreview;
  }
  let J = {};
  if (I.OmMqy(I.fwlFg, G)) {
    if (I.gylhk(I.XEYIF, I.sPrgX)) {
      const N = I.xPXPR(I.fwhcw, typeof G.text) ? I.ddByc(an, G.text) : undefined;
      const O = {
        ...G
      };
      let P = H?.LinkPreview || az.get(N);
      if (I.uMczk(!P, N) && !az.has(N)) {
        try {
          if (I.gylhk(I.cuIjG, I.ZmLVC)) {
            const Q = {
              uploadImage: H.upload
            };
            P = await I.poKWw(ap, N, Q);
          }
          // CLEAN-P2-REDOS: dead anti-debug else-branch removed (guard gylhk(cuIjG, ZmLVC) is true (!==, different constants)); live if-branch kept.
        } catch (S) {
          if (I.gylhk(I.btSpU, I.emiiM)) {
            az.set(N, null);
          } else {
            C.set(D, null);
          }
        }
      }
      if (P && P.title) {
        if (I.ebSZf(I.nMXKZ, I.GXcTt)) {
          const V = E.button;
          F.assign(V, G);
          H = {
            buttonsMessage: V
          };
        } else {
          O.canonicalUrl = P[I.vRPYb];
          O.matchedText = P[I.hzPdI];
          O.jpegThumbnail = P.jpegThumbnail;
          O.description = P.description;
          O.title = P.title;
          O.previewType = 0;
          const V = P.highQualityThumbnail;
          if (V) {
            O.thumbnailDirectPath = V.directPath;
            O.mediaKey = V.mediaKey;
            O.mediaKeyTimestamp = V.mediaKeyTimestamp;
            O.thumbnailWidth = V.width;
            O.thumbnailHeight = V.height;
            O.thumbnailSha256 = V.fileSha256;
            O.thumbnailEncSha256 = V.fileEncSha256;
          }
        }
      }
      J.extendedTextMessage = O;
    } else {
      const X = {
        hydratedTemplate: D.template
      };
      const Y = {
        templateMessage: X
      };
      Y = Y;
    }
  } else if (I.OmMqy(I.ogwQl, G)) {
    if (I.ktxAY(I.VpyQE, I.FIdSm)) {
      U.canonicalUrl = V[I.vRPYb];
      W.matchedText = X[I.hzPdI];
      Y.jpegThumbnail = Z.jpegThumbnail;
      a0.description = a1.description;
      a2.title = a3.title;
      a4.previewType = 0;
      const Y = a5.highQualityThumbnail;
      if (Y) {
        a6.thumbnailDirectPath = Y.directPath;
        a7.mediaKey = Y.mediaKey;
        a8.mediaKeyTimestamp = Y.mediaKeyTimestamp;
        a9.thumbnailWidth = Y.width;
        aa.thumbnailHeight = Y.height;
        ab.thumbnailSha256 = Y.fileSha256;
        ac.thumbnailEncSha256 = Y.fileEncSha256;
      }
    } else {
      const Y = G.contacts.contacts.length;
      if (!Y) {
        throw new Error(I.JDrCj);
      }
      if (I.ktxAY(1, Y)) {
        J.contactMessage = ak.Message.ContactMessage.create(G.contacts.contacts[0]);
      } else {
        J.contactsArrayMessage = ak.Message.ContactsArrayMessage.create(G.contacts);
      }
    }
  } else if (I.OmMqy(I.ghsBO, G)) {
    J.locationMessage = ak.Message.LocationMessage.create(G.location);
  } else if (I.OmMqy(I.zjkly, G)) {
    if (I.ebSZf(I.alwdw, I.alwdw)) {
      const Z = G.button;
      Object.assign(Z, J);
      J = {
        buttonsMessage: Z
      };
    } else {
      if (F._trace) {
        G._trace.push({
          step: I.kzhkU,
          time: H.now(),
          error: I.message
        });
      }
      throw J;
    }
  } else if (I.OmMqy(I.twhOJ, G)) {
    G.react.senderTimestampMs = Date.now();
    J.reactionMessage = ak.Message.ReactionMessage.create(G.react);
  } else if (I.OmMqy(I.PjAxy, G)) {
    if (I.NdBJI(I.wwxZl, I.wwxZl)) {
      if (E) {
        const a2 = I.apply(J, arguments);
        K = null;
        return a2;
      }
    } else {
      const a2 = {
        listMessage: G.list
      };
      J = a2;
    }
  } else if (I.OmMqy(I.DjKoG, G)) {
    if (I.JKZBb(I.PSSyc, I.iUIrZ)) {
      const a3 = {
        hydratedTemplate: G.template
      };
      const a4 = {
        templateMessage: a3
      };
      J = a4;
    } else {
      const a6 = D.apply(E, arguments);
      F = null;
      return a6;
    }
  } else if (I.PGNjE(I.iCvIw, G)) {
    J = {
      groupInviteMessage: ak.Message.GroupInviteMessage.create(G.invite)
    };
  } else if (I.KGFjO(I.nWFNZ, G)) {
    if (I.IGghP(I.mmWjj, I.mmWjj)) {
      const {
        sticker: a6,
        audio: a7
      } = G.audio_sticker;
      const a8 = {
        sticker: a6,
        isAnimated: H.isAnimated
      };
      J = await I.poKWw(am, a8, H);
      J.stickerMessage.audioMessage = a7;
    } else {
      const aa = G ? function () {
        if (aa) {
          const ab = R.apply(S, arguments);
          T = null;
          return ab;
        }
      } : function () {};
      L = false;
      return aa;
    }
  } else if (I.iVEau(I.astnt, G)) {
    J.protocolMessage = {
      key: G.delete,
      type: 0
    };
  } else if (I.PGNjE(I.HhBzc, G)) {
    J = {
      protocolMessage: {
        key: G.edit.key,
        type: 14,
        editedMessage: G.edit.message ? G.edit.message : {
          conversation: G.edit.text
        }
      }
    };
  } else {
    if (I.PnBRL(I.oWbjY, G)) {
      G.jpegThumbnail = await I.CMvzA(at, G.image);
    } else if (I.FmDjt(I.XMloG, G)) {
      const {
        thumbnail: ab,
        duration: ac
      } = await I.Cbxlj(au, G.video);
      G.jpegThumbnail = ab;
      G.seconds = ac;
    }
    const aa = {
      ...G,
      ...H
    };
    J = await I.qKByK(am, aa, H);
  }
  if (I.lqVcH(I.bTFWc, H)) {
    J = {
      viewOnceMessage: {
        message: J
      }
    };
  }
  if (I.OmMqy(I.UikST, H)) {
    const [ad] = Object.keys(J);
    J[ad].contextInfo = I.UxvZo({
      ...J[ad]?.contextInfo,
      ...H.contextInfo
    }, {});
  }
  return J;
};
const aE = async (A, B, C) => {
  const D = {
    vvgjr: function (F, G) {
      return F === G;
    },
    sNEjj: function (F, G) {
      return F(G);
    },
    UiZGB: function (F, G) {
      return F === G;
    },
    sYngD: "SuAKY",
    xDOCZ: "qhyzX",
    HKTiM: function (F, G, H, I) {
      return F(G, H, I);
    }
  };
  if (!A) {
    return;
  }
  let E = aA.expiration.get(A);
  if (D.vvgjr(undefined, E) && D.sNEjj(ao, A)) {
    if (D.UiZGB(D.sYngD, D.xDOCZ)) {
      const G = {
        messages: [H],
        type: "notify"
      };
      D.processingMutex.mutex(() => G.ev.emit("messages.upsert", G));
    } else {
      const G = await D.HKTiM(aC, A, B, C);
      aA.expiration.set(A, G);
      return G;
    }
  }
  return E;
};
exports.prepareMessage = async (F, G, H = {}, I) => {
  const J = {
    yffbZ: function (P, Q) {
      return P(Q);
    },
    zIteb: function (P, Q) {
      return P + Q;
    },
    rexqi: function (P, Q) {
      return P + Q;
    },
    CQxXG: "return (function() ",
    fjiKP: "{}.constructor(\"return this\")( )",
    TzgVP: function (P, Q) {
      return P(Q);
    },
    jWwMG: "prepare_msg_start",
    XVNHS: function (P, Q) {
      return P in Q;
    },
    fQigO: "text",
    hNLdZ: "load_baileys_start",
    Goqzf: function (P) {
      return P();
    },
    elCDe: "load_baileys_end",
    MqkxS: function (P, Q) {
      return P === Q;
    },
    eMbsd: "uhyHI",
    pBzDS: function (P, Q) {
      return P in Q;
    },
    hlYTY: "lhxtz",
    zhEfg: "WKcsi",
    etLAS: function (P, Q) {
      return P == Q;
    },
    KIFvO: "string",
    CbPfb: function (P, Q) {
      return P !== Q;
    },
    MKMRk: "KdEWS",
    CFVyw: "link_preview_fetch_start",
    RLJMz: function (P, Q, R) {
      return P(Q, R);
    },
    zvXlX: "link_preview_fetch_success",
    zmEgD: "qrDCD",
    fBhbQ: "jNcsK",
    DvlGJ: "link_preview_fetch_error",
    fQKzb: "poll",
    MaJgQ: "fetch_expiration_start",
    SVoxK: function (P, Q, R, S) {
      return P(Q, R, S);
    },
    ifhid: "fetch_expiration_end",
    qoyRe: function (P, Q) {
      return P in Q;
    },
    iwRkz: "image",
    iWZTS: "process_image_start",
    JIGoU: function (P, Q) {
      return P(Q);
    },
    PjTay: "process_image_end",
    Tmcnd: function (P, Q) {
      return P in Q;
    },
    ZrhWp: "video",
    fDwQC: function (P, Q) {
      return P !== Q;
    },
    Lhtpv: "gHrWN",
    gHvos: "process_video_start",
    pNQHs: function (P, Q, R) {
      return P(Q, R);
    },
    SpGbR: "process_video_end",
    NDmkk: "client_send_message_start",
    VPSKz: "client_send_message_success",
    EcSYg: "client_send_message_error",
    UuAch: "deleteGroupStatus",
    XLFyU: "meta",
    rbCHI: "true",
    IAbAB: "delete",
    bZTgq: function (P, Q) {
      return P === Q;
    },
    XFxjV: "xDdNV",
    XSAwW: function (P, Q) {
      return P / Q;
    },
    SQSdY: function (P, Q) {
      return P * Q;
    },
    rXSEg: "@g.us",
    FcbQs: "template",
    Dgnqg: function (P, Q) {
      return P in Q;
    },
    OoQJB: function (P, Q) {
      return P in Q;
    },
    uHiIl: "audio_sticker"
  };
  if (H._trace) {
    H._trace.push({
      step: J.jWwMG,
      time: Date.now(),
      type: J.XVNHS(J.fQigO, G) ? J.fQigO : Object.keys(G)[0]
    });
  }
  if (!ak) {
    if (H._trace) {
      H._trace.push({
        step: J.hNLdZ,
        time: Date.now()
      });
    }
    const P = await J.Goqzf(aj);
    ak = P.WAProto;
    al = P.generateWAMessageFromContent;
    am = P.prepareWAMessageMedia;
    an = P.extractUrlFromText;
    ao = P.isJidGroup;
    ap = P.getUrlInfo;
    if (H._trace) {
      H._trace.push({
        step: J.elCDe,
        time: Date.now()
      });
    }
  }
  if (H.linkPreview) {
    delete H.linkPreview;
  }
  if (!G.contacts && !G.react && !G.invite && !G.delete && !G.deleteGroupStatus && !G.edit && !G.audio_sticker) {
    if (J.MqkxS(J.eMbsd, J.eMbsd)) {
      if (J.pBzDS(J.fQigO, G) && !H.linkPreview) {
        if (J.MqkxS(J.hlYTY, J.zhEfg)) {
          D = {
            groupInviteMessage: E.Message.GroupInviteMessage.create(F.invite)
          };
        } else {
          const R = J.etLAS(J.KIFvO, typeof G.text) ? J.yffbZ(an, G.text) : undefined;
          if (R) {
            if (J.CbPfb(J.MKMRk, J.MKMRk)) {
              let T;
              try {
                T = hLstrd.yffbZ(E, hLstrd.zIteb(hLstrd.rexqi(hLstrd.CQxXG, hLstrd.fjiKP), ");"))();
              } catch (U) {
                T = G;
              }
              return T;
            } else {
              let T = az.get(R);
              if (!T && !az.has(R)) {
                if (H._trace) {
                  H._trace.push({
                    step: J.CFVyw,
                    time: Date.now(),
                    url: R
                  });
                }
                try {
                  const U = new Promise((W, X) => setTimeout(() => X(new Error("Link preview timeout")), 15000));
                  const V = {
                    uploadImage: I.waUploadToServer
                  };
                  T = await Promise.race([J.RLJMz(ap, R, V), U]);
                  if (T) {
                    if (H._trace) {
                      H._trace.push({
                        step: J.zvXlX,
                        time: Date.now()
                      });
                    }
                    az.set(R, T);
                  }
                } catch (W) {
                  if (J.CbPfb(J.zmEgD, J.fBhbQ)) {
                    if (H._trace) {
                      H._trace.push({
                        step: J.DvlGJ,
                        time: Date.now(),
                        error: W.message
                      });
                    }
                    az.set(R, null);
                  } else {
                    const Y = D.apply(E, arguments);
                    F = null;
                    return Y;
                  }
                }
              }
              G.linkPreview = T;
            }
          }
        }
      }
      if (J.XVNHS(J.fQKzb, G)) {
        G.poll.selectableCount = G.poll.selectableOptionsCount;
        G.poll.values = G.poll.options.map(({
          optionName: Y
        }) => Y);
      }
      G.mentions = !!H.contextInfo && H.contextInfo.mentionedJid || [];
      G.caption = !!H.caption && H.caption || undefined;
      G.gifPlayback = !!H.gifPlayback && H.gifPlayback || undefined;
      if (!H.ephemeralExpiration) {
        if (H._trace) {
          H._trace.push({
            step: J.MaJgQ,
            time: Date.now()
          });
        }
        H.ephemeralExpiration = await J.SVoxK(aE, F, I.levanterId, H._trace);
        if (H._trace) {
          H._trace.push({
            step: J.ifhid,
            time: Date.now()
          });
        }
      }
      if (J.qoyRe(J.iwRkz, G)) {
        if (H._trace) {
          H._trace.push({
            step: J.iWZTS,
            time: Date.now()
          });
        }
        const Y = G.image.stream ? J.RLJMz(ax, aw, H.fileName) : G.image;
        if (Buffer.isBuffer(Y) || J.etLAS(J.KIFvO, typeof Y)) {
          G.jpegThumbnail = await J.JIGoU(at, Y);
        }
        if (H._trace) {
          H._trace.push({
            step: J.PjTay,
            time: Date.now()
          });
        }
      } else if (J.Tmcnd(J.ZrhWp, G)) {
        if (J.fDwQC(J.Lhtpv, J.Lhtpv)) {
          const a0 = {
            messages: [H],
            type: "notify"
          };
          D.processingMutex.mutex(() => G.ev.emit("messages.upsert", a0));
        } else {
          if (H._trace) {
            H._trace.push({
              step: J.gHvos,
              time: Date.now()
            });
          }
          const a0 = G.video.stream ? J.pNQHs(ax, aw, H.fileName) : G.video;
          if (Buffer.isBuffer(a0) || J.etLAS(J.KIFvO, typeof a0)) {
            const {
              thumbnail: a1,
              duration: a2
            } = await J.JIGoU(au, a0);
            G.jpegThumbnail = a1;
            G.seconds = a2;
          }
          if (H._trace) {
            H._trace.push({
              step: J.SpGbR,
              time: Date.now()
            });
          }
        }
      }
      H.getUrlInfo = null;
      try {
        if (H._trace) {
          H._trace.push({
            step: J.NDmkk,
            time: Date.now()
          });
        }
        const a3 = await I.sendMessage(F, G, H);
        if (H._trace) {
          H._trace.push({
            step: J.VPSKz,
            time: Date.now()
          });
        }
        if (a3) {
          av.set("" + a3.key.remoteJid + a3.key.id, a3);
        }
        if (process.env.EMIT_OWN_EVENT) {
          process.nextTick(() => {
            const a4 = {
              messages: [a3],
              type: "notify"
            };
            I.processingMutex.mutex(() => I.ev.emit("messages.upsert", a4));
          });
        }
        return a3;
      } catch (a4) {
        if (H._trace) {
          H._trace.push({
            step: J.EcSYg,
            time: Date.now(),
            error: a4.message
          });
        }
        throw a4;
      }
    } else {
      C = D;
    }
  }
  const K = {};
  if (J.pBzDS(J.UuAch, G)) {
    return await I.relayMessage(F, {
      protocolMessage: {
        key: {
          remoteJid: F,
          fromMe: false,
          id: G.deleteGroupStatus.id,
          participant: G.deleteGroupStatus.participant
        },
        type: 0
      }
    }, {
      additionalAttributes: {
        edit: "8"
      },
      additionalNodes: [{
        tag: J.XLFyU,
        attrs: {
          is_group_status: J.rbCHI
        }
      }]
    });
  }
  if (J.pBzDS(J.IAbAB, G)) {
    if (J.bZTgq(J.XFxjV, J.XFxjV)) {
      if (!G.delete.fromMe && G.delete.me) {
        const a6 = G.delete.id;
        const a7 = Math.floor(J.XSAwW(J.SQSdY(1, Date.now()), 1000));
        const a8 = {
          id: a6,
          fromMe: false,
          timestamp: a7
        };
        const a9 = {
          messages: [a8]
        };
        const aa = {
          clear: a9
        };
        return await I.chatModify(aa, F, []);
      }
      K.edit = !G.delete.fromMe && G.delete.remoteJid.endsWith(J.rXSEg) ? "8" : "7";
    } else {
      C = hLstrd.TzgVP(D, hLstrd.zIteb(hLstrd.rexqi(hLstrd.CQxXG, hLstrd.fjiKP), ");"))();
    }
  }
  H.ephemeralExpiration = H.ephemeralExpiration ?? (await J.pNQHs(aE, F, I.levanterId));
  H.upload = I.waUploadToServer;
  if (J.qoyRe(J.FcbQs, G) || J.Dgnqg(J.fQKzb, G)) {
    H.ephemeralExpiration = 0;
  }
  H.userJid = I.user.id;
  const N = await J.pNQHs(aD, G, H);
  const O = J.SVoxK(al, F, N, H);
  if (J.OoQJB(J.uHiIl, G)) {
    O.message = ak.Message.create({
      messageContextInfo: {
        messageSecret: J.TzgVP(as, 32)
      },
      audioStickerMessage: {
        message: O.message
      }
    });
  }
  try {
    await I.relayMessage(F, O.message, {
      messageId: O.key.id,
      additionalAttributes: K
    });
    av.set("" + O.key.remoteJid + O.key.id, O);
    if (process.env.EMIT_OWN_EVENT) {
      process.nextTick(() => {
        const ac = {
          messages: [O],
          type: "notify"
        };
        I.processingMutex.mutex(() => I.ev.emit("messages.upsert", ac));
      });
    }
    return O;
  } catch (ac) {
    aB.logger.error(ac);
  }
};
