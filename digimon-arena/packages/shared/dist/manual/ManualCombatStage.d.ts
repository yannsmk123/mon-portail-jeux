export declare const ManualCombatStage: {
    readonly NONE: {
        readonly name: "NONE";
        readonly value: "none";
    };
    readonly ATTACK: {
        readonly name: "ATTACK";
        readonly value: "attack";
    };
    readonly COUNTER: {
        readonly name: "COUNTER";
        readonly value: "counter";
    };
    readonly BLOCK: {
        readonly name: "BLOCK";
        readonly value: "block";
    };
    readonly RESOLUTION: {
        readonly name: "RESOLUTION";
        readonly value: "resolution";
    };
    readonly SECURITY: {
        readonly name: "SECURITY";
        readonly value: "security";
    };
};
export type ManualCombatStage = (typeof ManualCombatStage)[keyof typeof ManualCombatStage]["value"];
//# sourceMappingURL=ManualCombatStage.d.ts.map