import { GameMode } from "#shared/manual/GameMode";
export const REPLAY_CHANNEL = "replay";
export const REPLAY_FORMAT_VERSION = 1;
export const MAX_REPLAY_BYTES = 32 * 1024 * 1024;
/** Default and largest page of `GET /account/replays`. */
export const REPLAY_PAGE_SIZE = 20;
export const MAX_REPLAY_PAGE_SIZE = 50;
/** Finished matches kept per account. Matches with a saved replay stay even beyond it. */
export const MATCH_HISTORY_LIMIT = 100;
/** Default and largest page of `GET /account/matches`. */
export const MATCH_PAGE_SIZE = 25;
export const MAX_MATCH_PAGE_SIZE = 50;
export const MATCH_RESULTS = ["win", "loss", "draw"];
export const MATCH_MODES = [
    "casual",
    "private",
    "ranked",
    "bot",
    "tournament",
    "unlimited",
    "beta",
    GameMode.MANUAL.value,
];
/** Longest opponent search `GET /account/matches` accepts, the longest display name. */
export const MATCH_OPPONENT_SEARCH_MAX = 32;
//# sourceMappingURL=replays.js.map