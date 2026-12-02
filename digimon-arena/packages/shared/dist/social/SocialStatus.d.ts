export declare const SocialStatus: {
    readonly ONLINE: {
        readonly name: "ONLINE";
        readonly value: "online";
        readonly priority: 1;
    };
    readonly IN_LOBBY: {
        readonly name: "IN_LOBBY";
        readonly value: "in_lobby";
        readonly priority: 2;
    };
    readonly IN_MATCH: {
        readonly name: "IN_MATCH";
        readonly value: "in_match";
        readonly priority: 3;
    };
};
export type SocialStatus = (typeof SocialStatus)[keyof typeof SocialStatus]["value"];
//# sourceMappingURL=SocialStatus.d.ts.map