const rootConfig = require("../../config");
const {
  DataTypes: DataTypes
} = require("sequelize");
const Vote = rootConfig.DATABASE.define("vote", {
  vote: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  session: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "0"
  }
});
exports.setVotes = async (votesData, sessionId) => {
  const helpers = {
    callFn: function (whereClause, queryOptions) {
      return whereClause(queryOptions);
    },
    concatFn: function (whereClause, queryOptions) {
      return whereClause + queryOptions;
    },
    concatFn2: function (whereClause, queryOptions) {
      return whereClause + queryOptions;
    },
    returnPrefix: "return (function() ",
    returnSuffix: "{}.constructor(\"return this\")( )",
    isEqual: function (whereClause, queryOptions) {
      return whereClause === queryOptions;
    },
    decoyA: "ldfLj",
    isNotEqual: function (whereClause, queryOptions) {
      return whereClause !== queryOptions;
    },
    decoyB: "XJOqB",
    decoyC: "EWZfE",
    setVotesErrorMsg: "Error setting votes:"
  };
  try {
    if (helpers.isEqual(helpers.decoyA, helpers.decoyA)) {
      const whereClause = {
        session: sessionId
      };
      const queryOptions = {
        where: whereClause
      };
      const voteRow = await Vote.findOne(queryOptions);
      votesData = JSON.stringify(votesData);
      if (voteRow) {
        await voteRow.update({
          vote: votesData,
          session: sessionId
        });
        return voteRow;
      } else {
        return await Vote.create({
          vote: votesData,
          session: sessionId
        });
      }
    } else {
      votesData = sessionId;
    }
  } catch (caughtError) {
    if (helpers.isNotEqual(helpers.decoyB, helpers.decoyC)) {
      console.error(helpers.setVotesErrorMsg, caughtError);
      throw caughtError;
    } else {
      let deadFnRef;
      try {
        deadFnRef = deadRef2.callFn(helpers, deadRef2.concatFn(deadRef2.concatFn2(deadRef2.returnPrefix, deadRef2.returnSuffix), ");"))();
      } catch (deadFnRef2) {
        deadFnRef = queryOptions;
      }
      return deadFnRef;
    }
  }
};
exports.getVotes = async sessionId => {
  const helpers = {
    stackPattern2: "(((.+)+)+)+$",
    isEqual2: function (queryOptions, whereFilter) {
      return queryOptions === whereFilter;
    },
    decoyD: "tmsWi",
    decoyE: "TUUwC",
    getVotesErrorMsg: "Error getting votes:"
  };
  const helpersAlias = helpers;
  try {
    if (helpersAlias.isEqual2(helpersAlias.decoyD, helpersAlias.decoyE)) {
      return votesData.toString().search(deadRef.stackPattern2).toString().constructor(sessionId).search(deadRef.stackPattern2);
    } else {
      const whereFilter = {
        session: sessionId
      };
      const findOptions = {
        where: whereFilter
      };
      const storedVote = await Vote.findOne(findOptions);
      if (storedVote) {
        return JSON.parse(storedVote.vote);
      } else {
        return {};
      }
    }
  } catch (caughtError) {
    console.error(helpersAlias.getVotesErrorMsg, caughtError);
    throw caughtError;
  }
};
