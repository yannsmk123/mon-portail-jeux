export declare const BotDifficulty: {
    readonly BEGINNER: {
        readonly name: "BEGINNER";
        readonly value: "beginner";
        readonly order: 0;
    };
    readonly CASUAL: {
        readonly name: "CASUAL";
        readonly value: "casual";
        readonly order: 1;
    };
    readonly STANDARD: {
        readonly name: "STANDARD";
        readonly value: "standard";
        readonly order: 2;
    };
    readonly EXPERT: {
        readonly name: "EXPERT";
        readonly value: "expert";
        readonly order: 3;
    };
    readonly MASTER: {
        readonly name: "MASTER";
        readonly value: "master";
        readonly order: 4;
    };
};
export type BotDifficulty = (typeof BotDifficulty)[keyof typeof BotDifficulty]["value"];
//# sourceMappingURL=BotDifficulty.d.ts.map