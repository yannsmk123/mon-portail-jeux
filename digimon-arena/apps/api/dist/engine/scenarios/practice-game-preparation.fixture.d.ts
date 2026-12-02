declare const fixture: {
    name?: string;
    board: import("../scenario/types.js").BoardSpec;
    memory: number;
    turnSeat: import("@aegis/shared").Seat;
    allowOutOfRangeMemory?: boolean;
    effects?: {
        permanent: string;
        kind: "suspendLock" | "holyProtection";
    }[];
    presentation?: {
        timed?: boolean;
        opponent?: import("../scenario/types.js").ScenarioOpponent;
        holdBotAfterTurn?: number;
    };
    turnCount: number;
    isFirstPlayersFirstTurn: boolean;
};
export default fixture;
//# sourceMappingURL=practice-game-preparation.fixture.d.ts.map