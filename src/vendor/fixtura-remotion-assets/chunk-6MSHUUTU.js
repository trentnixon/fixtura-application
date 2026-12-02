"use strict";
Object.defineProperty(exports, "__esModule", { value: true }); // src/compositions/cricket/utils/scoreline/resolveScorelineHeaderDefaults.ts
var SCORELINE_HEADER_DEFAULTS = {
  CricketUpcoming: { eyebrow: "Upcoming", title: "Upcoming Fixtures" },
  CricketResults: { eyebrow: "Results", title: "Weekend Results" },
  CricketResultsLite: { eyebrow: "Results", title: "Results" },
  CricketResultSingle: { eyebrow: "Result", title: "Result" },
  CricketLadder: { eyebrow: "Ladder", title: "Ladder" },
  CricketTop5Batting: { eyebrow: "Top 5", title: "Top 5 Batsmen" },
  CricketTop5Bowling: { eyebrow: "Top 5", title: "Top 5 Bowling" },
  CricketBattingPerformances: {
    eyebrow: "Performances",
    title: "Top Batting",
  },
  CricketBowlingPerformances: {
    eyebrow: "Performances",
    title: "Top Bowling",
  },
  CricketRoster: { eyebrow: "Team", title: "Team Roster" },
  CricketTeamOfTheWeek: {
    eyebrow: "Team of the Week",
    title: "Team of the Week",
  },
};
var resolveScorelineHeaderDefaults = (compositionId) => {
  if (compositionId && SCORELINE_HEADER_DEFAULTS[compositionId]) {
    return SCORELINE_HEADER_DEFAULTS[compositionId];
  }
  return SCORELINE_HEADER_DEFAULTS.CricketResults;
};
var resolveCompositionHeaderTitle = (compositionId, metadata) => {
  var _a, _b;
  const defaults = resolveScorelineHeaderDefaults(compositionId);
  if (
    compositionId === "CricketResultSingle" ||
    compositionId === "CricketTop5Batting" ||
    compositionId === "CricketResultsLite"
  ) {
    return defaults.title;
  }
  return (
    ((_a = metadata.videoTitle) == null ? void 0 : _a.trim()) ||
    ((_b = metadata.title) == null ? void 0 : _b.trim()) ||
    defaults.title
  );
};

exports.resolveScorelineHeaderDefaults = resolveScorelineHeaderDefaults;
exports.resolveCompositionHeaderTitle = resolveCompositionHeaderTitle;
//# sourceMappingURL=chunk-6MSHUUTU.js.map
