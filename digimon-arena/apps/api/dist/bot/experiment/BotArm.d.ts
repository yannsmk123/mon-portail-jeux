export declare const BotArm: {
    readonly CERTIFIED: {
        readonly name: "CERTIFIED";
        readonly value: "certified";
        readonly usesCandidate: false;
        readonly usesPlanner: false;
    };
    readonly LEGACY: {
        readonly name: "LEGACY";
        readonly value: "legacy";
        readonly usesCandidate: false;
        readonly usesPlanner: false;
    };
    readonly HUMAN_PANEL: {
        readonly name: "HUMAN_PANEL";
        readonly value: "humanPanel";
        readonly usesCandidate: true;
        readonly usesPlanner: false;
    };
    readonly HUMAN_PANEL_PLANNER: {
        readonly name: "HUMAN_PANEL_PLANNER";
        readonly value: "humanPanelPlanner";
        readonly usesCandidate: true;
        readonly usesPlanner: true;
    };
};
export type BotArm = (typeof BotArm)[keyof typeof BotArm]["value"];
//# sourceMappingURL=BotArm.d.ts.map