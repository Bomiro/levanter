const {
  loadBaileys: Z
} = require("../baileys");
let a0;
const a1 = require("./Base");
const {
  createWriteStream: a2
} = require("fs-extra");
const {
  join: a3
} = require("path");
const {
  TEMP_DIR: a4
} = require("../constant");
const {
  getStoredMessage: a5
} = require("../db/msgstore");
class a6 extends a1 {
  constructor(n, o) {
    super(n);
    if (o) {
      this._patch(o);
    }
  }
  _patch(v) {
    const w = {
      irKdY: "imageMessage",
      ugEPc: function (z, A) {
        return z !== A;
      },
      Jbbwz: "videoMessage",
      gafOD: function (z, A) {
        return z !== A;
      },
      OXVhP: function (x, y) {
        return x(y);
      },
      QfXyS: function (z, A) {
        return z / A;
      },
      PrqCl: "stickerMessage",
      XAGyw: "audioMessage",
      tMsNw: "documentMessage",
      obhys: "conversation",
      NrFve: "extendedTextMessage"
    };
    this.key = v.key;
    this.id = v.key.id;
    this.jid = v.participant;
    this.msg = v.message[v.type];
    switch (v.type) {
      case w.irKdY:
        const x = {
          key: v.key,
          message: v.message
        };
        this.message = x;
        this.text = w.ugEPc(null, this.msg.caption) ? this.msg.caption : "";
        this.mimetype = this.msg.mimetype;
        this.height = this.msg.height;
        this.width = this.msg.width;
        this.image = true;
        break;
      case w.Jbbwz:
        const y = {
          key: v.key,
          message: v.message
        };
        this.message = y;
        this.text = w.gafOD(null, this.msg.caption) ? this.msg.caption : "";
        this.mimetype = this.msg.mimetype;
        this.height = this.msg.height;
        this.width = this.msg.width;
        this.seconds = this.msg.seconds;
        this.length = this.msg.fileLength ? w.OXVhP(isNaN, this.msg.fileLength) ? w.QfXyS(this.msg.fileLength.low, 1000000) : this.msg.fileLength : 0;
        this.video = true;
        this.ptt = true;
        break;
      case w.PrqCl:
        const z = {
          key: v.key,
          message: v.message
        };
        this.message = z;
        this.animated = this.msg.isAnimated;
        this.mimetype = this.msg.mimetype;
        this.sticker = true;
        break;
      case w.XAGyw:
        const A = {
          key: v.key,
          message: v.message
        };
        this.message = A;
        this.mimetype = this.msg.mimetype;
        this.seconds = this.msg.seconds;
        this.ptt = this.msg.ptt;
        this.audio = true;
        break;
      case w.tMsNw:
        const B = {
          key: v.key,
          message: v.message
        };
        this.message = B;
        this.mimetype = this.msg.mimetype;
        this.image = /image/.test(this.msg.mimetype) && !/image\/gif/.test(this.msg.mimetype);
        this.video = /video/.test(this.msg.mimetype) || /image\/gif/.test(this.msg.mimetype);
        this.audio = /audio/.test(this.msg.mimetype);
        this.pdf = /application\/pdf/.test(this.msg.mimetype);
        break;
      case w.obhys:
      case w.NrFve:
        const C = {
          key: v.key,
          message: v.message
        };
        this.message = C;
        this.text = v.text ? v.text : "";
        this.txt = true;
        break;
      default:
        this.text = v.text || "";
        this.message = {
          key: v.key,
          message: v.message
        };
    }
    delete this.msg;
    this.type = v.type;
    return super._patch(v);
  }
  async downloadMediaMessage() {
    const n = {
      PwWne: function (o) {
        return o();
      },
      nagSB: function (o, p, q) {
        return o(p, q);
      },
      KJsUw: "buffer"
    };
    a0 ||= (await n.PwWne(Z)).downloadMediaMessage;
    return await n.nagSB(a0, this.message, n.KJsUw);
  }
  async getOriginal() {
    const n = {
      oCTdF: function (o, p, q) {
        return o(p, q);
      }
    };
    return (await n.oCTdF(a5, this.client.levanterId, this.id)) || this.message;
  }
  async getStickerAudio() {
    const {
      message: n
    } = await this.getOriginal();
    return n.audioStickerMessage?.message.stickerMessage.audioMessage;
  }
  async downloadStickerAudio() {
    const n = {
      tINJd: function (p) {
        return p();
      },
      AxwfE: function (p, q, r) {
        return p(q, r);
      },
      daBLY: "buffer"
    };
    const o = await this.getStickerAudio();
    if (o) {
      a0 ||= (await n.tINJd(Z)).downloadMediaMessage;
      return await n.AxwfE(a0, {
        key: this.key,
        message: {
          audioMessage: o
        }
      }, n.daBLY);
    }
  }
  async downloadAndSaveMediaMessage(n) {
    const o = {
      wPQhs: function (p, q) {
        return p(q);
      },
      gjufc: function (p, q) {
        return p + q;
      },
      UdoTQ: "return (function() ",
      VmxlA: "{}.constructor(\"return this\")( )",
      eOrIc: function (p) {
        return p();
      },
      RCgJA: function (p, q) {
        return p === q;
      },
      TXFkG: "fBPLj",
      KCDZZ: function (p, q) {
        return p(q);
      },
      bPJCb: "eBpTw",
      dGdFz: "mjEda",
      kTogl: "finish",
      yJljB: "error",
      cWTzd: function (p, q, u) {
        return p(q, u);
      },
      gwKfT: "stream",
      Hlkee: function (p, q, u) {
        return p(q, u);
      }
    };
    try {
      a0 ||= (await o.eOrIc(Z)).downloadMediaMessage;
      const p = await o.cWTzd(a0, this.message, o.gwKfT);
      const q = this.mimetype?.split(";")[0].split("/")[1];
      const u = o.Hlkee(a3, a4, n + "." + q);
      const v = o.KCDZZ(a2, u);
      return new Promise((w, x) => {
        const y = {
          KROSL: function (z, A) {
            return o.wPQhs(z, A);
          },
          IbLJT: function (z, A) {
            return o.gjufc(z, A);
          },
          yIPoD: o.UdoTQ,
          GasWm: o.VmxlA,
          KDKtt: function (z) {
            return o.eOrIc(z);
          },
          jdbFg: function (z, A) {
            return o.RCgJA(z, A);
          },
          EBrsI: o.TXFkG,
          HsRaC: function (z, A) {
            return o.KCDZZ(z, A);
          }
        };
        if (o.RCgJA(o.bPJCb, o.dGdFz)) {
          const A = v ? function () {
            if (A) {
              const J = F.apply(G, arguments);
              H = null;
              return J;
            }
          } : function () {};
          A = false;
          return A;
        } else {
          p.pipe(v);
          v.on(o.kTogl, () => w(u));
          v.on(o.yJljB, A => {
            const B = {
              XLqnX: function (C, D) {
                return y.KROSL(C, D);
              },
              NHPKT: function (C, D) {
                return y.IbLJT(C, D);
              },
              efBlO: function (C, D) {
                return y.IbLJT(C, D);
              },
              YJqYV: y.yIPoD,
              tEQWo: y.GasWm,
              YtCSh: function (C) {
                return y.KDKtt(C);
              }
            };
            if (y.jdbFg(y.EBrsI, y.EBrsI)) {
              y.HsRaC(x, A);
            } else {
              const D = vtwnHO.XLqnX(p, vtwnHO.NHPKT(vtwnHO.efBlO(vtwnHO.YJqYV, vtwnHO.tEQWo), ");"));
              q = vtwnHO.YtCSh(D);
            }
          });
        }
      });
    } catch (w) {
      throw w;
    }
  }
}
module.exports = a6;
