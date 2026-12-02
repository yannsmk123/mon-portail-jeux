export declare const TournamentTiebreaker: {
    readonly OPPONENT_MATCH_WIN_RATE: {
        readonly name: "OPPONENT_MATCH_WIN_RATE";
        readonly value: "opponent_match_win_rate";
        readonly swiss: true;
        readonly roundRobin: false;
    };
    readonly GAME_WIN_RATE: {
        readonly name: "GAME_WIN_RATE";
        readonly value: "game_win_rate";
        readonly swiss: true;
        readonly roundRobin: true;
    };
    readonly OPPONENT_OPPONENT_MATCH_WIN_RATE: {
        readonly name: "OPPONENT_OPPONENT_MATCH_WIN_RATE";
        readonly value: "opponent_opponent_match_win_rate";
        readonly swiss: true;
        readonly roundRobin: false;
    };
    readonly MATCH_WINS: {
        readonly name: "MATCH_WINS";
        readonly value: "match_wins";
        readonly swiss: false;
        readonly roundRobin: true;
    };
    readonly HEAD_TO_HEAD: {
        readonly name: "HEAD_TO_HEAD";
        readonly value: "head_to_head";
        readonly swiss: true;
        readonly roundRobin: true;
    };
    readonly MATCH_WIN_RATE: {
        readonly name: "MATCH_WIN_RATE";
        readonly value: "match_win_rate";
        readonly swiss: true;
        readonly roundRobin: false;
    };
    readonly OPPONENT_POINTS: {
        readonly name: "OPPONENT_POINTS";
        readonly value: "opponent_points";
        readonly swiss: true;
        readonly roundRobin: false;
    };
    readonly DEFEATED_OPPONENT_POINTS: {
        readonly name: "DEFEATED_OPPONENT_POINTS";
        readonly value: "defeated_opponent_points";
        readonly swiss: true;
        readonly roundRobin: false;
    };
    readonly GAME_DIFFERENCE: {
        readonly name: "GAME_DIFFERENCE";
        readonly value: "game_difference";
        readonly swiss: true;
        readonly roundRobin: true;
    };
    readonly LAST_OPPONENT_RANK: {
        readonly name: "LAST_OPPONENT_RANK";
        readonly value: "last_opponent_rank";
        readonly swiss: true;
        readonly roundRobin: false;
    };
};
export type TournamentTiebreaker = (typeof TournamentTiebreaker)[keyof typeof TournamentTiebreaker]["value"];
//# sourceMappingURL=TournamentTiebreaker.d.ts.map