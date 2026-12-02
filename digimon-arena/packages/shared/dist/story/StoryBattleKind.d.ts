export declare const StoryBattleKind: {
    readonly NARRATIVE: {
        readonly name: "NARRATIVE";
        readonly value: "adapted_narrative_battle";
    };
    readonly DEPICTED: {
        readonly name: "DEPICTED";
        readonly value: "depicted_card_battle";
    };
    readonly REPORTED: {
        readonly name: "REPORTED";
        readonly value: "reported_card_battle";
    };
    readonly GROUPED: {
        readonly name: "GROUPED";
        readonly value: "grouped_card_battles";
    };
};
export type StoryBattleKind = (typeof StoryBattleKind)[keyof typeof StoryBattleKind]["value"];
//# sourceMappingURL=StoryBattleKind.d.ts.map