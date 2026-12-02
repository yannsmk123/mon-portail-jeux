import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
export interface DefaultBotDeck {
    readonly mainDeck: readonly string[];
    readonly eggDeck: readonly string[];
}
export declare function defaultBotProgram(input: {
    deck?: DefaultBotDeck;
}): {
    program: HeuristicProgram;
    specialized: boolean;
};
//# sourceMappingURL=defaultBotProgram.d.ts.map