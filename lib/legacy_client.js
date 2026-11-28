(function () {
  const _0x58c71f = {
    lJjys: function (_0x6f080d, _0x37b366) {
      return _0x6f080d + _0x37b366;
    },
    UwugU: "input",
    tcPxq: function (_0x1b148b, _0x13e591) {
      return _0x1b148b(_0x13e591);
    },
    yroce: function (_0x30f8ad, _0x3f35e1, _0x145533) {
      return _0x30f8ad(_0x3f35e1, _0x145533);
    }
  };
})();
const {
  default: _0x33fef9,
  DisconnectReason: _0x6cfead,
  delay: _0x1eeec5,
  jidNormalizedUser: _0x5a44de,
  fetchLatestBaileysVersion: _0x203eb4
} = require("@adiwajshing/baileys");
const _0x5cf06c = require("pino");
const {
  initAuthSys: _0x3c33f5
} = require("./auth");
const {
  deleteCreds: _0x31ff44,
  deleteKeys: _0x3f4168,
  waWebVersion: _0x2068ab,
  PREFIX: _0x19614f,
  jidToNum: _0x503cd3,
  numToJid: _0x18aaee,
  PLUGINS: _0x217037
} = require("./index");
const {
  handleMsg: _0x554bef
} = require("./handle");
const _0x4c7828 = require("fs");
const _0x1ced4d = require("path");
const {
  getPlugin: _0x4af7aa,
  delPlugin: _0x386ac3,
  getDb: _0x1484b8,
  getPdm: _0x4bf291
} = require("./db");
const _0x347fe2 = require("got");
const {
  join: _0xe72fe6
} = require("path");
const {
  participantUpdate: _0x490bc9
} = require("./participantUpdate");
const _0x264504 = require("../config");
const {
  commands: _0x5039ef
} = require("./events");
const _0x120373 = require("./store");
let _0x53af36 = _0x264504.SUDO.split(",")[0] && _0x18aaee(_0x264504.SUDO.split(",")[0]) || "";
const _0x5e6b45 = {
  isFirst: true,
  reason: ""
};
const _0x3ccedd = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
const {
  iChecker: _0x458588
} = require("./test/test");
let _0x3f4bc1 = [];
const {
  prepareMessage: _0x235206
} = require("./sendMessage");
const {
  restartInstance: _0x3a996e
} = require("./pm2");
exports.connect = async () => {
  const _0x1f2b81 = {
    pMVHh: function (_0xb67c96, _0x5b26fb) {
      return _0xb67c96 == _0x5b26fb;
    },
    XGzKA: function (_0x5a210a, _0x5cf85d) {
      return _0x5a210a + _0x5cf85d;
    },
    WRtqI: "connected",
    VViQG: "started",
    wjuOk: function (_0x45c7d5, _0x23d8c9) {
      return _0x45c7d5 === _0x23d8c9;
    },
    ycdUX: function (_0x20fcf3) {
      return _0x20fcf3();
    },
    LDybT: function (_0x720156, _0x2be579) {
      return _0x720156 == _0x2be579;
    },
    Fbsug: function (_0x40328a, _0x1e9c14) {
      return _0x40328a(_0x1e9c14);
    },
    fbiNi: "demote",
    aOGKH: "demoted",
    oBgsB: "promoted",
    wLuPb: "messages.upsert",
    Eosfm: "creds.update",
    cSaVw: "../plugins",
    BwMgr: function (_0x4b569c, _0x48696c) {
      return _0x4b569c == _0x48696c;
    },
    aixaq: function (_0x4d8d79) {
      return _0x4d8d79();
    },
    BCQCu: function (_0xa8b849, _0x33cf1) {
      return _0xa8b849 + _0x33cf1;
    },
    lqRWj: "../plugins/",
    WPeSh: ".js",
    IDHwh: function (_0x427009, _0x371a02) {
      return _0x427009(_0x371a02);
    },
    MWQza: function (_0x51759a, _0x5f49b9, _0x3a54e5) {
      return _0x51759a(_0x5f49b9, _0x3a54e5);
    },
    mNQSR: function (_0x3a02df, _0x491329) {
      return _0x3a02df - _0x491329;
    },
    CynOP: "\nExternal Plugins Installed"
  };
  const _0x2907d8 = {};
  const {
    state: _0x353d2a,
    saveState: _0x466322
  } = await _0x3c33f5();
  await _0x353d2a.keys.restore();
  const {
    version: _0xac5174,
    isLatest: _0x13696e
  } = await _0x1f2b81.ycdUX(_0x203eb4);
  console.log("using WA v" + _0xac5174.join(".") + ", isLatest: " + _0x13696e);
  _0x4c7828.readdirSync(_0x1ced4d.join(__dirname, _0x1f2b81.cSaVw)).forEach(_0x1ea41c => {
    if (_0x1f2b81.pMVHh(_0x1ced4d.extname(_0x1ea41c).toLowerCase(), ".js")) {
      try {
        require(_0x1f2b81.XGzKA("../plugins/", _0x1ea41c));
      } catch (_0x3c3243) {
        console.log(_0x3c3243);
      }
    }
  });
  if (_0x1f2b81.BwMgr(_0x217037.i, 0)) {
    _0x217037.i = _0x5039ef.length - 1;
  }
  try {
    const _0x3f825f = (await _0x1f2b81.aixaq(_0x4af7aa)) || [];
    if (_0x3f825f.length) {
      console.log("Installing External plugins\n");
      for await (const {
        url: _0x29ca64,
        name: _0x49cdd5
      } of _0x3f825f) {
        console.log(_0x49cdd5);
        if (!_0x4c7828.existsSync(_0x1f2b81.BCQCu(_0x1f2b81.lqRWj, _0x49cdd5) + _0x1f2b81.WPeSh)) {
          try {
            const _0x4eaccb = await _0x347fe2(_0x29ca64);
            if (_0x4eaccb.statusCode == 200) {
              try {
                _0x4c7828.writeFileSync(_0xe72fe6(__dirname, "../plugins/" + _0x49cdd5 + ".js"), _0x4eaccb.body);
                _0x1f2b81.IDHwh(require, _0x1f2b81.MWQza(_0xe72fe6, __dirname, "../plugins/" + _0x49cdd5 + ".js"));
              } catch (_0x338396) {
                console.log("Deleting " + _0x49cdd5 + ", due to error");
                await _0x1f2b81.IDHwh(_0x386ac3, _0x49cdd5);
              }
            }
          } catch (_0x491668) {
            console.log("Deleting " + _0x49cdd5 + ", due to error");
            await _0x386ac3(_0x49cdd5);
          }
        }
      }
      if (_0x217037.e == 0) {
        _0x217037.e = _0x1f2b81.mNQSR(_0x5039ef.length - _0x217037.i, 1);
      }
      console.log(_0x1f2b81.CynOP);
    }
  } catch (_0x54ab30) {
    console.log(_0x54ab30);
  }
  const _0x1c364c = () => {
    const _0x20047b = {
      kNxnE: function (_0x45932e, _0x55d03a, _0x3a6ecd) {
        return _0x45932e(_0x55d03a, _0x3a6ecd);
      }
    };
    const _0x383109 = {
      level: _0x264504.BAILEYS_LOG_LVL
    };
    const _0x33d615 = _0x33fef9({
      version: _0xac5174,
      printQRInTerminal: true,
      logger: _0x5cf06c(_0x383109),
      auth: _0x353d2a,
      msgRetryCounterMap: _0x2907d8,
      getMessage: async ({
        id: _0x14ca1e,
        remoteJid: _0x42f328
      }) => {
        const _0x183887 = chats[_0x42f328]?.find(({
          key: _0xb2d2a7
        }) => _0xb2d2a7.id == _0x14ca1e);
        return _0x183887?.message;
      }
    });
    global.store = _0x120373.bind(_0x33d615);
    _0x33d615.ev.on(_0x1f2b81.wLuPb, async ({
      type: _0x49f90f,
      messages: _0x184a39
    }) => {
      const _0x21deba = _0x184a39[1] || _0x184a39[0];
      if (_0x49f90f == "notify" && _0x21deba) {
        return _0x20047b.kNxnE(_0x554bef, _0x21deba, _0x33d615);
      }
    });
    _0x33d615.ev.on("connection.update", _0x4a8b9c => {
      const {
        connection: _0x53dfb2,
        lastDisconnect: _0x34fbf2
      } = _0x4a8b9c;
      if (_0x1f2b81.pMVHh(_0x53dfb2, "open")) {
        _0x217037.count = _0x1f2b81.XGzKA(_0x217037.i, _0x217037.e);
        console.log(_0x1f2b81.WRtqI);
        const _0x3ded6c = {
          text: _0x1f2b81.VViQG
        };
        _0x33d615.sendMessage(_0x33d615.user.id, _0x3ded6c);
        _0x33d615.user.jid = _0x5a44de(_0x33d615.user.id);
      }
      const _0x3e1444 = _0x1f2b81.pMVHh(_0x34fbf2?.error?.output.statusCode, 403);
      const _0x320116 = _0x34fbf2?.error?.data?.content?.find(_0x41c9a3 => _0x41c9a3.attrs?.type === "device_removed") !== undefined;
      if (_0x1f2b81.wjuOk(_0x53dfb2, "close")) {
        if (_0x34fbf2.error?.output?.statusCode !== _0x6cfead.loggedOut && !_0x320116 && !_0x3e1444) {
          _0x1c364c();
        } else {
          console.log("Connection closed. You are logged out.");
          _0x1f2b81.ycdUX(_0x31ff44);
          _0x1f2b81.ycdUX(_0x3f4168);
          _0x1eeec5(3000).then(() => _0x3a996e());
        }
      }
    });
    _0x33d615.ev.on(_0x1f2b81.Eosfm, _0x466322);
    _0x33d615.ev.on("group-participants.update", async _0xcae149 => {
      _0x490bc9(_0xcae149, _0x33d615);
    });
    _0x33d615.ws.on("CB:notification,type:w:gp2", async _0x9923ce => {
      const {
        content: _0x2044f9,
        attrs: _0x2251b7
      } = _0x9923ce;
      const _0x381094 = _0x2251b7.from;
      const _0x4ee222 = _0x2044f9[0]?.tag;
      if (_0x1f2b81.LDybT(_0x4ee222, "demote") || _0x4ee222 == "promote") {
        const _0x5e0ad9 = await _0x1f2b81.Fbsug(_0x4bf291, _0x381094);
        if (!_0x5e0ad9) {
          return;
        }
        const {
          announce: _0x46f99f,
          participants: _0x52b205
        } = await _0x33d615.groupMetadata(_0x381094);
        const [_0x52c4ad] = _0x52b205.filter(_0x2d0c4a => _0x2d0c4a.id == _0x33d615.user.jid);
        if (_0x46f99f && !_0x52c4ad.admin) {
          return;
        }
        const _0xdd4213 = _0x2251b7?.participant;
        const _0x20cff7 = _0x2044f9[0]?.content[0]?.attrs?.jid;
        await _0x235206(_0x381094, {
          text: "_@" + _0x1f2b81.Fbsug(_0x503cd3, _0xdd4213) + " " + (_0x1f2b81.LDybT(_0x4ee222, _0x1f2b81.fbiNi) ? _0x1f2b81.aOGKH : _0x1f2b81.oBgsB) + " @" + _0x1f2b81.Fbsug(_0x503cd3, _0x20cff7) + "_",
          mentions: [_0xdd4213, _0x20cff7]
        }, {}, _0x33d615);
      }
    });
    return _0x33d615;
  };
  _0x1f2b81.aixaq(_0x1c364c);
};
function _0x7322f8(_0x4dac27) {
  const _0x2cea2f = {
    atmbY: function (_0x4277d1, _0x27c47e) {
      return _0x4277d1 === _0x27c47e;
    },
    LGFOu: "string",
    tDPmG: "counter",
    FWrog: function (_0x30b1b0, _0x1435d7) {
      return _0x30b1b0 / _0x1435d7;
    },
    zJjlU: function (_0x59431b, _0x1de8cc) {
      return _0x59431b % _0x1de8cc;
    },
    ilwbs: "debu",
    kCRiG: function (_0x43c764, _0x13ded8) {
      return _0x43c764(_0x13ded8);
    },
    zpqXg: function (_0x57edc2, _0x4a0f78) {
      return _0x57edc2(_0x4a0f78);
    }
  };
  function _0x1b3f5b(_0x5ebf6f) {
    if (_0x2cea2f.atmbY(typeof _0x5ebf6f, _0x2cea2f.LGFOu)) {
      return function (_0xefc8da) {}.constructor("while (true) {}").apply(_0x2cea2f.tDPmG);
    } else if (("" + _0x2cea2f.FWrog(_0x5ebf6f, _0x5ebf6f)).length !== 1 || _0x2cea2f.atmbY(_0x2cea2f.zJjlU(_0x5ebf6f, 20), 0)) {
      (function () {
        return true;
      }).constructor(_0x2cea2f.ilwbs + "gger").call("action");
    } else {
      (function () {
        return false;
      }).constructor("debugger").apply("stateObject");
    }
    _0x2cea2f.kCRiG(_0x1b3f5b, ++_0x5ebf6f);
  }
  try {
    if (_0x4dac27) {
      return _0x1b3f5b;
    } else {
      _0x2cea2f.zpqXg(_0x1b3f5b, 0);
    }
  } catch (_0x1b6460) {}
}
