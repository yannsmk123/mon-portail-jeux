export declare const ManualStatus: {
    readonly SICK: {
        readonly name: "SICK";
        readonly value: "sick";
    };
    readonly TAUNT: {
        readonly name: "TAUNT";
        readonly value: "taunt";
    };
    readonly IMMUNE: {
        readonly name: "IMMUNE";
        readonly value: "immune";
    };
};
export type ManualStatus = (typeof ManualStatus)[keyof typeof ManualStatus]["value"];
//# sourceMappingURL=ManualStatus.d.ts.map