export declare const AttackTargetScope: {
    readonly ANY: {
        readonly name: "ANY";
        readonly value: "any";
    };
    readonly PLAYER: {
        readonly name: "PLAYER";
        readonly value: "player";
    };
    readonly DIGIMON: {
        readonly name: "DIGIMON";
        readonly value: "digimon";
    };
};
export type AttackTargetScope = (typeof AttackTargetScope)[keyof typeof AttackTargetScope]["value"];
//# sourceMappingURL=AttackTargetScope.d.ts.map