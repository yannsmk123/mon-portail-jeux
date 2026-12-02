export declare const DecisionSelectionGoal: {
    readonly GAIN: {
        readonly name: "GAIN";
        readonly value: "gain";
    };
    readonly DISCARD: {
        readonly name: "DISCARD";
        readonly value: "discard";
    };
    readonly PLAY: {
        readonly name: "PLAY";
        readonly value: "play";
    };
    readonly EVOLVE: {
        readonly name: "EVOLVE";
        readonly value: "evolve";
    };
    readonly MATERIAL: {
        readonly name: "MATERIAL";
        readonly value: "material";
    };
    readonly PROTECT: {
        readonly name: "PROTECT";
        readonly value: "protect";
    };
};
export type DecisionSelectionGoal = (typeof DecisionSelectionGoal)[keyof typeof DecisionSelectionGoal]["value"];
//# sourceMappingURL=DecisionSelectionGoal.d.ts.map