const createAntiTamperChecker = function () {
  const stringOps = {
    errorPrefix: "[NR DB] Error in yami:",
    strictEqual: function (left, right) {
      return left === right;
    },
    sentinel: "JpPCs",
    notEqual: function (left, right) {
      return left !== right;
    },
    sentinel2: "IbtQA",
    greaterThan: function (left, right) {
      return left > right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    sentinel3: "caBvT"
  };
  const ops = stringOps;
  let firstRun = true;
  return function (targetFn, callback) {
    const ops2 = {
      errorPrefix: ops.errorPrefix,
      helperFn: function (left, right) {
        return ops.strictEqual(left, right);
      },
      alias: ops.sentinel,
      helperFn2: function (left, right) {
        return ops.notEqual(left, right);
      },
      alias2: ops.sentinel2,
      helperFn3: function (left, right) {
        return ops.greaterThan(left, right);
      },
      helperFn4: function (left, right) {
        return ops.subtract(left, right);
      }
    };
    if (ops.strictEqual(ops.sentinel3, ops.sentinel3)) {
      const guardFn = firstRun ? function () {
        const errorContext = {
          errorPrefix: ops2.errorPrefix
        };
        const errorContextAlias = errorContext;
        if (ops2.helperFn(ops2.alias, ops2.alias)) {
          if (callback) {
            if (ops2.helperFn2(ops2.alias2, ops2.alias2)) {
              ops.error(errorContextAlias.errorPrefix, firstRun.message);
              return null;
            } else {
              const callbackResult = callback.apply(targetFn, arguments);
              callback = null;
              return callbackResult;
            }
          }
        } else {
          const callbackResult2 = firstRun.apply(targetFn, arguments);
          callback = null;
          return callbackResult2;
        }
      } : function () {};
      firstRun = false;
      return guardFn;
    } else {
      const cachedEntry = this.cache.get(callback);
      if (cachedEntry) {
        if (ops2.helperFn3(ops2.helperFn4(ops2.now(), cachedEntry.timestamp), this.ttl)) {
          this.cache.delete(B);
          this.stats.misses++;
          return;
        } else {
          this.cache.delete(C);
          this.cache.set(cachedEntry, cachedEntry);
          this.stats.hits++;
          return cachedEntry.value;
        }
      }
      this.stats.misses++;
    }
  };
}();
const antiTamperCheck = createAntiTamperChecker(this, function () {
  const patternHolder = {
    antiDebugPattern: "(((.+)+)+)+$"
  };
  return antiTamperCheck.toString().search(patternHolder.antiDebugPattern).toString().constructor(antiTamperCheck).search(patternHolder.antiDebugPattern);
});
antiTamperCheck();
const {
  DataTypes
} = require("sequelize");
const rootConfig = require("../../config");
const libConfig = require("../config");
const nrModel = rootConfig.DATABASE.define("nr", {
  uid: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cmd: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
const commandWordPattern = new RegExp("\\b\\w+\\b", "g");
const cacheMaxSize = parseInt(process.env.NR_CACHE_SIZE) || 1000;
const cacheTtlMs = parseInt(process.env.NR_CACHE_TTL) || 3600000;
class LRUCache {
  constructor(maxSize, ttl) {
    this.maxSize = maxSize;
    this.ttl = ttl;
    this.cache = new Map();
    this.stats = {
      hits: 0,
      misses: 0,
      evictions: 0
    };
  }
  get(key) {
    const ops = {
      greaterThan: function (left, right) {
        return left > right;
      },
      subtract: function (left, right) {
        return left - right;
      }
    };
    const opsAlias = ops;
    const cachedEntry = this.cache.get(key);
    if (cachedEntry) {
      if (opsAlias.greaterThan(opsAlias.subtract(Date.now(), cachedEntry.timestamp), this.ttl)) {
        this.cache.delete(key);
        this.stats.misses++;
        return;
      } else {
        this.cache.delete(key);
        this.cache.set(key, cachedEntry);
        this.stats.hits++;
        return cachedEntry.value;
      }
    }
    this.stats.misses++;
  }
  set(key, value) {
    const ops = {
      greaterThanOrEqual: function (left, right) {
        return left >= right;
      }
    };
    const opsAlias = ops;
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    if (opsAlias.greaterThanOrEqual(this.cache.size, this.maxSize)) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
      this.stats.evictions++;
    }
    this.cache.set(key, {
      value,
      timestamp: Date.now()
    });
  }
  delete(key) {
    return this.cache.delete(key);
  }
  size() {
    return this.cache.size;
  }
  getStats() {
    const ops = {
      divide: function (left, right) {
        return left / right;
      },
      concat: function (left, right) {
        return left + right;
      }
    };
    const opsAlias = ops;
    return {
      ...this.stats,
      size: this.cache.size,
      hitRate: opsAlias.divide(this.stats.hits, opsAlias.concat(this.stats.hits, this.stats.misses)) || 0
    };
  }
  cleanup() {
    const ops = {
      greaterThan: function (left, right) {
        return left > right;
      },
      subtract: function (left, right) {
        return left - right;
      }
    };
    const opsAlias = ops;
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (opsAlias.greaterThan(opsAlias.subtract(now, entry.timestamp), this.ttl)) {
        this.cache.delete(key);
      }
    }
  }
}
const nrCache = new LRUCache(cacheMaxSize, cacheTtlMs);
setInterval(() => nrCache.cleanup(), 600000).unref();
const tooLongError = {
  valid: false,
  error: "Command string too long (max 5000 characters)"
};
const validResult = {
  valid: true
};
const invalidSessionError = {
  valid: false,
  error: "Session must be a non-empty string"
};
const invalidUidError = {
  valid: false,
  error: "UID must be a non-empty string"
};
const invalidCommandError = {
  valid: false,
  error: "Command must be a non-empty string"
};
const buildCacheKey = (sessionId, uid) => sessionId + "-" + uid;
const validateWhitelistInput = (commandText, uid, sessionId) => commandText && typeof commandText == "string" && commandText.trim().length !== 0 ? uid && typeof uid == "string" && uid.trim().length !== 0 ? sessionId && typeof sessionId == "string" ? commandText.length > 5000 ? tooLongError : validResult : invalidSessionError : invalidUidError : invalidCommandError;
const parseCommandWords = commandText => {
  const matchedWords = commandText.match(commandWordPattern) || [];
  return Array.from(new Set(matchedWords));
};
const filterExistingCommands = (commands, sessionId) => libConfig[sessionId] && libConfig[sessionId].cammands ? commands.filter(command => !!libConfig[sessionId].cammands[command]) : [];
exports.zushi = async (commandText, uid, sessionId) => {
  const strOps = {
    divide: function (left, right) {
      return left / right;
    },
    concat: function (left, right) {
      return left + right;
    },
    notEqual: function (left, right) {
      return left !== right;
    },
    sentinel: "eiMVG",
    sentinel2: "ltKnQ",
    callWithArgs: function (fn, arg, arg2, arg3) {
      return fn(arg, arg2, arg3);
    },
    callFn: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    invoke: function (fn, arg) {
      return fn(arg);
    },
    strictEqual: function (left, right) {
      return left === right;
    },
    noCommandsError: "No valid commands provided",
    greaterThan: function (left, right) {
      return left > right;
    },
    alreadyAllowedError: "Commands already allowed",
    strictEqual2: function (left, right) {
      return left === right;
    },
    sentinel3: "NNGBn",
    errorPrefix: "[NR DB] Error in zushi:",
    dbErrorPrefix: "Database error: "
  };
  try {
    if (strOps.notEqual(strOps.sentinel, strOps.sentinel2)) {
      const validation = strOps.callWithArgs(validateWhitelistInput, commandText, uid, sessionId);
      if (!validation.valid) {
        return {
          error: validation.error
        };
      }
      nrCache.delete(strOps.callFn(buildCacheKey, sessionId, uid));
      commandText = commandText.toLowerCase().trim();
      const lookupWhere = {
        uid,
        session: sessionId
      };
      const defaults = {
        uid,
        cmd: "",
        session: sessionId
      };
      const findOrCreateOptions = {
        where: lookupWhere,
        defaults
      };
      const [row, created] = await nrModel.findOrCreate(findOrCreateOptions);
      let validCommands = strOps.invoke(parseCommandWords, commandText);
      validCommands = strOps.callFn(filterExistingCommands, validCommands, sessionId);
      if (strOps.strictEqual(0, validCommands.length)) {
        return {
          error: strOps.noCommandsError,
          helper: strOps.invoke(parseCommandWords, commandText)
        };
      }
      if (created) {
        await row.update({
          cmd: validCommands.join(",")
        });
        return validCommands;
      }
      const existingCommands = row.dataValues.cmd.split(",").filter(Boolean);
      const duplicates = validCommands.filter(command => existingCommands.includes(command));
      if (strOps.greaterThan(duplicates.length, 0)) {
        return {
          error: strOps.alreadyAllowedError,
          helper: duplicates,
          helper2: existingCommands
        };
      }
      const mergedCommands = [...existingCommands, ...validCommands];
      await row.update({
        cmd: mergedCommands.join(",")
      });
      return validCommands;
    } else {
      return {
        ...this.stats,
        size: this.cache.size,
        hitRate: strOps.divide(this.stats.hits, strOps.concat(this.stats.hits, this.stats.misses)) || 0
      };
    }
  } catch (caughtError) {
    if (strOps.strictEqual2(strOps.sentinel3, strOps.sentinel3)) {
      console.error(strOps.errorPrefix, caughtError.message);
      return {
        error: strOps.concat(strOps.dbErrorPrefix, caughtError.message)
      };
    } else {
      const oldestCacheKey = this.cache.keys().next().value;
      this.cache.delete(oldestCacheKey);
      this.stats.evictions++;
    }
  }
};
exports.yami = async (uid, sessionId, asSet, participantUid) => {
  const strOps = {
    antiDebugPattern: "(((.+)+)+)+$",
    notEqual: function (left, right) {
      return left !== right;
    },
    sentinel: "rzoQq",
    helperFn: function (left, right) {
      return left || right;
    },
    callFn: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    strictEqual: function (left, right) {
      return left === right;
    },
    invoke: function (fn, arg) {
      return fn(arg);
    },
    invoke2: function (fn, arg) {
      return fn(arg);
    },
    strictEqual2: function (left, right) {
      return left === right;
    },
    sentinel2: "syEXJ",
    sentinel3: "MkJgL",
    notEqual2: function (left, right) {
      return left !== right;
    },
    strictEqual3: function (left, right) {
      return left === right;
    },
    sentinel4: "gDtHm",
    sentinel5: "urWZN",
    errorPrefix: "[NR DB] Error in yami:"
  };
  try {
    if (strOps.notEqual(strOps.sentinel, strOps.sentinel)) {
      const deadBoundFn = strOps.constructor.prototype.bind(D);
      const deadMethodName = deadBoundFn[deadMethodName];
      const deadOriginal = deadOriginal[deadMethodName] || deadBoundFn;
      deadBoundFn.__proto__ = H.bind(I);
      deadBoundFn.toString = deadOriginal.toString.bind(deadOriginal);
      J[deadMethodName] = deadBoundFn;
    } else {
      if (strOps.helperFn(!uid, !sessionId)) {
        return null;
      }
      const userCacheKey = strOps.callFn(buildCacheKey, sessionId, uid);
      const groupCacheKey = participantUid ? strOps.callFn(buildCacheKey, sessionId, participantUid) : null;
      if (groupCacheKey && strOps.strictEqual(undefined, nrCache.get(groupCacheKey)) && participantUid) {
        const groupWhere = {
          uid: participantUid,
          session: sessionId
        };
        const groupFindOptions = {
          where: groupWhere
        };
        const groupRow = await nrModel.findOne(groupFindOptions);
        const groupCommands = groupRow && groupRow.dataValues.cmd.length ? strOps.invoke(parseCommandWords, groupRow.dataValues.cmd) : null;
        nrCache.set(groupCacheKey, groupCommands);
      }
      if (strOps.strictEqual(undefined, nrCache.get(userCacheKey))) {
        const userWhere = {
          uid,
          session: sessionId
        };
        const userFindOptions = {
          where: userWhere
        };
        const userRow = await nrModel.findOne(userFindOptions);
        const userCommands = userRow && userRow.dataValues.cmd.length ? strOps.invoke2(parseCommandWords, userRow.dataValues.cmd) : null;
        nrCache.set(userCacheKey, userCommands);
      }
      if (asSet) {
        if (strOps.strictEqual2(strOps.sentinel2, strOps.sentinel3)) {
          return w.toString().search(LsAYxg.antiDebugPattern).toString().constructor(x).search(LsAYxg.antiDebugPattern);
        } else {
          let mergedCommands = [];
          const userCached = nrCache.get(userCacheKey);
          const groupCached = groupCacheKey ? nrCache.get(groupCacheKey) : null;
          if (userCached) {
            mergedCommands = [...userCached];
          }
          if (participantUid && strOps.notEqual2(participantUid, uid) && groupCached) {
            mergedCommands = [...mergedCommands, ...groupCached];
          }
          if (mergedCommands.length) {
            return new Set(mergedCommands);
          } else {
            return null;
          }
        }
      }
      return nrCache.get(userCacheKey);
    }
  } catch (caughtError) {
    if (strOps.strictEqual3(strOps.sentinel4, strOps.sentinel5)) {
      w = x;
    } else {
      console.error(strOps.errorPrefix, caughtError.message);
      return null;
    }
  }
};
exports.ope = async (uid, commandText, sessionId) => {
  const strOps = {
    greaterThan: function (left, right) {
      return left > right;
    },
    subtract: function (left, right) {
      return left - right;
    },
    callWithArgs: function (fn, arg, arg2, arg3) {
      return fn(arg, arg2, arg3);
    },
    callFn: function (fn, arg, arg2) {
      return fn(arg, arg2);
    },
    noCommandsError: "No commands found for this user/group",
    strictEqual: function (left, right) {
      return left === right;
    },
    allKeyword: "all",
    invoke: function (fn, arg) {
      return fn(arg);
    },
    strictEqual2: function (left, right) {
      return left === right;
    },
    notFoundError: "Command not found",
    sentinel: "gDvLU",
    errorPrefix: "[NR DB] Error in ope:",
    concat: function (left, right) {
      return left + right;
    },
    dbErrorPrefix: "Database error: "
  };
  try {
    const validation = strOps.callWithArgs(validateWhitelistInput, commandText, uid, sessionId);
    if (!validation.valid) {
      return {
        error: validation.error
      };
    }
    nrCache.delete(strOps.callFn(buildCacheKey, sessionId, uid));
    commandText = commandText.toLowerCase().trim();
    const lookupWhere = {
      uid,
      session: sessionId
    };
    const findOptions = {
      where: lookupWhere
    };
    const existingRow = await nrModel.findOne(findOptions);
    const noCommandsResult = {
      error: strOps.noCommandsError
    };
    if (!existingRow) {
      return noCommandsResult;
    }
    if (strOps.strictEqual(strOps.allKeyword, commandText)) {
      await existingRow.destroy();
      return strOps.allKeyword;
    }
    const existingCommands = existingRow.dataValues.cmd.split(",").filter(Boolean);
    const commandsToRemove = new Set(strOps.invoke(parseCommandWords, commandText));
    const remainingCommands = existingCommands.filter(command => !commandsToRemove.has(command));
    const removedCommands = existingCommands.filter(command => commandsToRemove.has(command));
    if (strOps.strictEqual2(0, removedCommands.length)) {
      return {
        error: strOps.notFoundError,
        helper: Array.from(commandsToRemove),
        helper2: existingCommands
      };
    } else {
      if (strOps.strictEqual(0, remainingCommands.length)) {
        await existingRow.destroy();
      } else {
        await existingRow.update({
          cmd: remainingCommands.join(",")
        });
      }
      return removedCommands;
    }
  } catch (caughtError) {
    if (strOps.strictEqual(strOps.sentinel, strOps.sentinel)) {
      console.error(strOps.errorPrefix, caughtError.message);
      return {
        error: strOps.concat(strOps.dbErrorPrefix, caughtError.message)
      };
    } else {
      const deadNow = v.now();
      for (const [deadKey, deadEntry] of this.cache.entries()) {
        if (strOps.greaterThan(strOps.subtract(deadNow, deadEntry.timestamp), this.ttl)) {
          this.cache.delete(deadKey);
        }
      }
    }
  }
};
exports.getCacheStats = () => nrCache.getStats();
exports.LRUCache = LRUCache;
