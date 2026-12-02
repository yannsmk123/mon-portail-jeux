export declare const KeywordReaction: {
    readonly BARRIER: {
        readonly name: "BARRIER";
        readonly value: "keyword-barrier";
        readonly precedesCardReactions: true;
    };
    readonly PARTITION: {
        readonly name: "PARTITION";
        readonly value: "keyword-partition";
        readonly precedesCardReactions: false;
    };
    readonly DETACH: {
        readonly name: "DETACH";
        readonly value: "keyword-detach";
        readonly precedesCardReactions: false;
    };
    readonly GUARD: {
        readonly name: "GUARD";
        readonly value: "keyword-guard";
        readonly precedesCardReactions: false;
    };
    readonly ARMOR_PURGE: {
        readonly name: "ARMOR_PURGE";
        readonly value: "keyword-armor-purge";
        readonly precedesCardReactions: false;
    };
    readonly EVADE: {
        readonly name: "EVADE";
        readonly value: "keyword-evade";
        readonly precedesCardReactions: false;
    };
    readonly FRAGMENT: {
        readonly name: "FRAGMENT";
        readonly value: "keyword-fragment";
        readonly precedesCardReactions: false;
    };
    readonly SCAPEGOAT: {
        readonly name: "SCAPEGOAT";
        readonly value: "keyword-scapegoat";
        readonly precedesCardReactions: false;
    };
    readonly DECOY: {
        readonly name: "DECOY";
        readonly value: "keyword-decoy";
        readonly precedesCardReactions: false;
    };
};
export type KeywordReaction = (typeof KeywordReaction)[keyof typeof KeywordReaction]["value"];
export type KeywordReactionId = `${KeywordReaction}/${string}`;
//# sourceMappingURL=KeywordReaction.d.ts.map