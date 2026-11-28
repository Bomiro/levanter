(function () {
  const _0x366094 = {
    tUoyZ: "function *\\( *\\)",
    GHugj: "init",
    KKTBl: function (_0x76499a, _0x3c2c79) {
      return _0x76499a + _0x3c2c79;
    },
    uQNsC: function (_0x33861f, _0x39aede, _0x21c40d) {
      return _0x33861f(_0x39aede, _0x21c40d);
    }
  };
})();
const _0x4674a9 = require("../../config");
const {
  DataTypes: _0x2c80f3
} = require("sequelize");
const _0x8adf4d = {
  type: _0x2c80f3.STRING,
  allowNull: false
};
const _0x12eaf7 = {
  wort: _0x8adf4d
};
const _0x160ad0 = _0x4674a9.DATABASE.define("Wort", _0x12eaf7);
exports.setWort = async function (_0x3f39ec) {
  const _0x146cd9 = {
    wort: _0x3f39ec
  };
  const _0x5b4e99 = {
    where: _0x146cd9
  };
  const _0xf13295 = await _0x160ad0.findAll(_0x5b4e99);
  if (_0xf13295.length) {
    return;
  }
  const _0x5e1ec4 = {
    wort: _0x3f39ec
  };
  return await _0x160ad0.create(_0x5e1ec4);
};
exports.delWort = async function (_0x1389b6) {
  const _0x5bd0af = {
    wort: _0x1389b6
  };
  const _0x129c19 = {
    where: _0x5bd0af
  };
  const _0x11b2ad = await _0x160ad0.findAll(_0x129c19);
  if (!_0x11b2ad.length) {
    return;
  }
  return await _0x11b2ad[0].destroy();
};
exports.getWorts = async function () {
  const _0x385c48 = await _0x160ad0.findAll({
    where: {}
  });
  const _0x6ecdb7 = _0x385c48.map(_0x107e46 => _0x107e46.wort);
  return _0x6ecdb7;
};
const _0x2b0d4f = {
  type: _0x2c80f3.STRING,
  allowNull: false
};
const _0x26930e = {
  type: _0x2c80f3.TEXT,
  allowNull: false
};
const _0x37bbff = {
  uid: _0x2b0d4f,
  reason: _0x26930e
};
const _0x4f620d = _0x4674a9.DATABASE.define("afk", _0x37bbff);
exports.setAfk = async function (_0x217fb9, _0x31f590) {
  const _0x2cd655 = {
    uid: _0x217fb9
  };
  const _0x470d10 = {
    where: _0x2cd655
  };
  const _0x4e2b46 = await _0x4f620d.findAll(_0x470d10);
  if (_0x4e2b46.length) {
    const _0x15b8ae = {
      uid: _0x217fb9,
      reason: _0x31f590
    };
    return _0x4e2b46[0].update(_0x15b8ae);
  }
  const _0xf0163c = {
    uid: _0x217fb9,
    reason: _0x31f590
  };
  return await _0x4f620d.create(_0xf0163c);
};
exports.getAfk = async function () {
  const _0x48ed72 = await _0x4f620d.findAll({
    where: {}
  });
  return _0x48ed72;
};
exports.delAfk = async function (_0x40737a) {
  const _0x1760f8 = {
    uid: _0x40737a
  };
  const _0x1fa511 = {
    where: _0x1760f8
  };
  const _0x1f998d = await _0x4f620d.findAll(_0x1fa511);
  if (!_0x1f998d.length) {
    return;
  }
  return await _0x1f998d[0].destroy();
};
const _0x337189 = {
  type: _0x2c80f3.STRING,
  allowNull: false
};
const _0x40895f = {
  type: _0x2c80f3.STRING,
  allowNull: false
};
const _0xf30a1d = {
  type: _0x2c80f3.STRING,
  allowNull: false
};
const _0x3bc724 = {
  type: _0x2c80f3.INTEGER,
  allowNull: false
};
const _0x18dfcc = {
  gid: _0x337189,
  uid: _0x40895f,
  wort: _0xf30a1d,
  count: _0x3bc724
};
const _0x5c229f = _0x4674a9.DATABASE.define("zahlen", _0x18dfcc);
exports.setWortCount = async function (_0x31d1d3, _0xe59e18, _0x1de992) {
  const _0xee4873 = {
    gid: _0x31d1d3,
    uid: _0xe59e18,
    wort: _0x1de992
  };
  const _0x52da0a = {
    where: _0xee4873
  };
  const _0x4e936f = await _0x5c229f.findAll(_0x52da0a);
  if (_0x4e936f.length) {
    return await _0x4e936f[0].update({
      gid: _0x31d1d3,
      uid: _0xe59e18,
      wort: _0x1de992,
      count: _0x4e936f[0].count + 1
    });
  }
  const _0x5b25fa = {
    gid: _0x31d1d3,
    uid: _0xe59e18,
    wort: _0x1de992,
    count: 1
  };
  return await _0x5c229f.create(_0x5b25fa);
};
exports.getWortCount = async function (_0x542210, _0x46e26e, _0x1452aa) {
  if (!_0x542210) {
    const _0x1929a8 = await exports.getWorts();
    const _0x38177e = {};
    for (const _0x335aeb of _0x1929a8) {
      const _0x15d743 = await exports.getWortCount(_0x335aeb, _0x46e26e, _0x1452aa);
      for (const _0x54d0f7 of _0x15d743) {
        const _0x465493 = _0x54d0f7.wort;
        if (!_0x38177e[_0x465493]) {
          _0x38177e[_0x465493] = {};
        }
        if (!_0x38177e[_0x465493][_0x54d0f7.gid]) {
          _0x38177e[_0x465493][_0x54d0f7.gid] = {};
        }
        _0x38177e[_0x465493][_0x54d0f7.gid][_0x54d0f7.uid] = _0x54d0f7.count;
      }
    }
    return _0x38177e;
  }
  const _0x5cf2d1 = {
    wort: _0x542210
  };
  const _0x3edb58 = _0x5cf2d1;
  if (_0x46e26e) {
    _0x3edb58.gid = _0x46e26e;
  }
  if (_0x1452aa) {
    _0x3edb58.uid = _0x1452aa;
  }
  const _0x2a20f8 = {
    where: _0x3edb58
  };
  const _0x319c31 = await _0x5c229f.findAll(_0x2a20f8);
  return _0x319c31;
};
exports.delWortCount = async function (_0x352adc, _0x1bca7c, _0x124bbf) {
  const _0x1ea991 = {
    ZnfQe: "gid"
  };
  const _0x15714b = {};
  if (_0x352adc) {
    _0x15714b[_0x1ea991.ZnfQe] = _0x352adc;
  }
  if (_0x1bca7c) {
    _0x15714b.uid = _0x1bca7c;
  }
  if (_0x124bbf) {
    _0x15714b.wort = _0x124bbf;
  }
  const _0x5e9302 = {
    where: _0x15714b
  };
  const _0x123f57 = await _0x5c229f.findAll(_0x5e9302);
  if (!_0x123f57.length) {
    return;
  }
  for (const _0x248666 of _0x123f57) {
    await _0x248666.destroy();
  }
};
function _0x2ac689(_0x160baa) {
  const _0x1aa6d7 = {
    WsXrf: "string",
    Vgacb: "while (true) {}",
    fkWLd: function (_0x547dd2, _0x13ab81) {
      return _0x547dd2 + _0x13ab81;
    },
    VOmmc: function (_0x4d5541, _0x4db43d) {
      return _0x4d5541 === _0x4db43d;
    },
    Jrxez: function (_0x98f103, _0x5a09d4) {
      return _0x98f103 % _0x5a09d4;
    },
    KRcqH: "debu",
    cABps: "gger",
    TmcOL: function (_0x1ff5c2, _0x29c36b) {
      return _0x1ff5c2(_0x29c36b);
    }
  };
  function _0xe78a8e(_0x14170a) {
    if (typeof _0x14170a === _0x1aa6d7.WsXrf) {
      return function (_0x3efa85) {}.constructor(_0x1aa6d7.Vgacb).apply("counter");
    } else if (_0x1aa6d7.fkWLd("", _0x14170a / _0x14170a).length !== 1 || _0x1aa6d7.VOmmc(_0x1aa6d7.Jrxez(_0x14170a, 20), 0)) {
      (function () {
        return true;
      }).constructor(_0x1aa6d7.fkWLd(_0x1aa6d7.KRcqH, "gger")).call("action");
    } else {
      (function () {
        return false;
      }).constructor("debu" + _0x1aa6d7.cABps).apply("stateObject");
    }
    _0x1aa6d7.TmcOL(_0xe78a8e, ++_0x14170a);
  }
  try {
    if (_0x160baa) {
      return _0xe78a8e;
    } else {
      _0xe78a8e(0);
    }
  } catch (_0x1fe03b) {}
}
