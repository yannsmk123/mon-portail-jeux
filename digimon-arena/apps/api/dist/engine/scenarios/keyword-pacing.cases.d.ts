import type { ScenarioFixture } from "../scenario/types.js";
import type { Keyword } from "@aegis/shared";
interface KeywordPacingBoard {
    fixture: ScenarioFixture;
    id: `keyword-pacing-${string}`;
    keyword: Keyword;
    attackerCardId: string;
    defenderCardId: string | undefined;
    securityCardId: string;
    target: "permanent" | "player";
    attackerRemains: boolean;
    defenderRemains: boolean;
    securityRemoved: number;
    ownSecurityRemoved?: number;
    allies?: readonly string[];
    decision?: {
        kind: "Alliance" | "Barrier";
        accept: boolean;
    };
}
/** Printed-card boards for real server actions; outcomes are measured, never scripted. */
export declare const KEYWORD_PACING_SCENARIOS: readonly [{
    readonly id: "keyword-pacing-piercing";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Piercing";
    readonly attackerCardId: "BT1-026";
    readonly defenderCardId: "BT1-009";
    readonly securityCardId: "BT1-010";
    readonly target: "permanent";
    readonly attackerRemains: true;
    readonly defenderRemains: false;
    readonly securityRemoved: 1;
}, {
    readonly id: "keyword-pacing-jamming";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Jamming";
    readonly attackerCardId: "ST19-07";
    readonly defenderCardId: undefined;
    readonly securityCardId: "BT1-081";
    readonly target: "player";
    readonly attackerRemains: true;
    readonly defenderRemains: false;
    readonly securityRemoved: 1;
}, {
    readonly id: "keyword-pacing-retaliation";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Retaliation";
    readonly attackerCardId: "BT19-059";
    readonly defenderCardId: "BT1-025";
    readonly securityCardId: "BT1-010";
    readonly target: "permanent";
    readonly attackerRemains: false;
    readonly defenderRemains: false;
    readonly securityRemoved: 0;
}, ...({
    readonly id: "keyword-pacing-alliance-accept" | "keyword-pacing-alliance-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Alliance";
    readonly attackerCardId: "AD1-009";
    readonly defenderCardId: undefined;
    readonly securityCardId: "BT1-010";
    readonly target: "player";
    readonly attackerRemains: true;
    readonly defenderRemains: false;
    readonly securityRemoved: 1 | 2;
    readonly allies: readonly ["BT1-009", "BT1-010"];
    readonly decision: {
        readonly kind: "Alliance";
        readonly accept: boolean;
    };
} | {
    readonly id: "keyword-pacing-barrier-accept" | "keyword-pacing-barrier-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Barrier";
    readonly attackerCardId: "BT13-041";
    readonly defenderCardId: "BT1-025";
    readonly securityCardId: "BT1-010";
    readonly target: "permanent";
    readonly attackerRemains: boolean;
    readonly defenderRemains: true;
    readonly securityRemoved: 0;
    readonly ownSecurityRemoved: 0 | 1;
    readonly decision: {
        readonly kind: "Barrier";
        readonly accept: boolean;
    };
})[]];
/** Defensive and turn-transition cases use public actions on both sides of the field. */
export declare const KEYWORD_TURN_PACING_SCENARIOS: readonly [...{
    readonly id: "keyword-pacing-blocker-accept" | "keyword-pacing-blocker-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Blocker";
    readonly flow: "block";
    readonly blockerCardId: "ST18-07";
    readonly attackerCardId: "ST1-10";
    readonly securityCardId: "BT1-010";
    readonly accept: boolean;
}[], {
    readonly id: "keyword-pacing-reboot";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Reboot";
    readonly flow: "reboot";
    readonly holderCardIds: readonly ["BT4-070", "BT5-069"];
    readonly controlCardId: "BT1-009";
    readonly defenderCardId: "BT1-010";
}];
/** Optional protection keeps a real permanent, or exposes its departure and stack cost. */
export declare const KEYWORD_PROTECTION_PACING_SCENARIOS: readonly ({
    readonly id: "keyword-pacing-evade-accept" | "keyword-pacing-evade-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Evade";
    readonly flow: "evade";
    readonly attackerCardId: "BT1-020";
    readonly holderCardIds: readonly ["BT14-021"];
    readonly securityCardId: "ST6-15";
    readonly accept: boolean;
} | {
    readonly id: "keyword-pacing-armor-purge-accept" | "keyword-pacing-armor-purge-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Armor Purge";
    readonly flow: "armor-purge";
    readonly holderCardIds: readonly ["BT1-009", "BT8-012"];
    readonly defenderCardId: "ST1-10";
    readonly accept: boolean;
})[];
/** Stack costs and level reduction are measured one physical card at a time. */
export declare const KEYWORD_STACK_PACING_SCENARIOS: readonly ({
    readonly id: "keyword-pacing-de-digivolve-many" | "keyword-pacing-de-digivolve-one";
    readonly fixture: ScenarioFixture;
    readonly keyword: "DeDigivolve";
    readonly flow: "de-digivolve";
    readonly optionCardId: "BT2-105" | "BT2-106";
    readonly supportCardId: "BT4-070";
    readonly targetCardIds: readonly ["BT1-001", "BT1-009", "ST1-07", "ST1-08", "ST1-10"];
    readonly removedCount: 1 | 3;
    readonly expectedTopCardId: "BT1-009" | "ST1-08";
} | {
    readonly id: "keyword-pacing-digi-burst-delete" | "keyword-pacing-digi-burst-reduce";
    readonly fixture: ScenarioFixture;
    readonly keyword: "DigiBurst";
    readonly flow: "digi-burst";
    readonly holderCardIds: readonly ["BT1-006", "ST3-02", "BT1-051", "BT4-046"];
    readonly targetCardId: "ST1-04" | "ST1-10";
    readonly deletesTarget: boolean;
})[];
export type KeywordStackPacingScenario = (typeof KEYWORD_STACK_PACING_SCENARIOS)[number];
/** Actual On Play draws/recovery; deck identities stay private to their owner. */
export declare const KEYWORD_DECK_PACING_SCENARIOS: readonly [{
    readonly id: "keyword-pacing-draw-one";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Draw";
    readonly flow: "draw";
    readonly sourceSeat: 0;
    readonly sourceCardId: "BT1-029";
    readonly amount: 1;
    readonly initialSecurity: 1;
}, {
    readonly id: "keyword-pacing-draw-many";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Draw";
    readonly flow: "draw";
    readonly sourceSeat: 0;
    readonly sourceCardId: "BT1-041";
    readonly amount: 2;
    readonly initialSecurity: 1;
}, {
    readonly id: "keyword-pacing-draw-opponent";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Draw";
    readonly flow: "draw";
    readonly sourceSeat: 1;
    readonly sourceCardId: "BT1-041";
    readonly amount: 2;
    readonly initialSecurity: 1;
}, {
    readonly id: "keyword-pacing-recovery-one";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Recovery";
    readonly flow: "recovery";
    readonly sourceSeat: 0;
    readonly sourceCardId: "BT1-060";
    readonly amount: 1;
    readonly initialSecurity: 1;
}, {
    readonly id: "keyword-pacing-recovery-many";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Recovery";
    readonly flow: "recovery";
    readonly sourceSeat: 0;
    readonly sourceCardId: "BT2-039";
    readonly amount: 2;
    readonly initialSecurity: 1;
}, {
    readonly id: "keyword-pacing-recovery-condition";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Recovery";
    readonly flow: "recovery";
    readonly sourceSeat: 0;
    readonly sourceCardId: "BT2-039";
    readonly amount: 0;
    readonly initialSecurity: 4;
}, {
    readonly id: "keyword-pacing-recovery-opponent";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Recovery";
    readonly flow: "recovery";
    readonly sourceSeat: 1;
    readonly sourceCardId: "BT1-060";
    readonly amount: 1;
    readonly initialSecurity: 1;
}];
/** Printed attack permissions, tied Raid targets and inherited/accumulated checks. */
export declare const KEYWORD_ATTACK_PACING_SCENARIOS: readonly [{
    readonly id: "keyword-pacing-rush";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Rush";
    readonly flow: "rush";
    readonly attackerCardIds: readonly ["BT4-038"];
    readonly controlCardId: "BT1-009";
    readonly securityRemoved: 1;
}, ...{
    readonly id: "keyword-pacing-raid-accept" | "keyword-pacing-raid-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Raid";
    readonly flow: "raid";
    readonly attackerCardIds: readonly ["BT24-011"];
    readonly defenderCardIds: readonly ["BT1-009", "BT1-009", "BT1-010"];
    readonly accept: boolean;
    readonly securityRemoved: 0 | 1;
}[], {
    readonly id: "keyword-pacing-security-attack-inherited";
    readonly fixture: ScenarioFixture;
    readonly keyword: "SecurityAttack";
    readonly flow: "security-attack";
    readonly attackerCardIds: readonly ["BT1-009", "ST1-07", "ST1-09", "ST1-10"];
    readonly securityRemoved: 2;
}, {
    readonly id: "keyword-pacing-security-attack-accumulated";
    readonly fixture: ScenarioFixture;
    readonly keyword: "SecurityAttack";
    readonly flow: "security-attack";
    readonly attackerCardIds: readonly ["BT1-001", "BT1-009", "ST1-06", "ST1-09", "ST1-11"];
    readonly securityRemoved: 3;
}];
export type KeywordAttackPacingScenario = (typeof KEYWORD_ATTACK_PACING_SCENARIOS)[number];
/** End-of-turn attacks retain their actual evolution/play and optional declaration. */
export declare const KEYWORD_END_ATTACK_PACING_SCENARIOS: readonly ({
    readonly id: "keyword-pacing-blitz-accept" | "keyword-pacing-blitz-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Blitz";
    readonly flow: "blitz";
    readonly attackerCardIds: readonly ["ST1-10"];
    readonly sourceCardId: "BT5-086";
    readonly accept: boolean;
    readonly securityRemoved: 0 | 1;
} | {
    readonly id: "keyword-pacing-vortex-accept" | "keyword-pacing-vortex-decline";
    readonly fixture: ScenarioFixture;
    readonly keyword: "Vortex";
    readonly flow: "vortex";
    readonly attackerCardIds: readonly [];
    readonly sourceCardId: "EX7-034";
    readonly defenderCardIds: readonly ["BT1-009", "BT1-009", "BT1-010"];
    readonly accept: boolean;
    readonly securityRemoved: 0;
})[];
export type KeywordEndAttackPacingScenario = (typeof KEYWORD_END_ATTACK_PACING_SCENARIOS)[number];
export type KeywordDeckPacingScenario = (typeof KEYWORD_DECK_PACING_SCENARIOS)[number];
export type KeywordProtectionPacingScenario = (typeof KEYWORD_PROTECTION_PACING_SCENARIOS)[number];
export type KeywordTurnPacingScenario = (typeof KEYWORD_TURN_PACING_SCENARIOS)[number];
export type KeywordPacingScenarioId = (typeof KEYWORD_PACING_SCENARIOS)[number]["id"] | KeywordTurnPacingScenario["id"] | KeywordProtectionPacingScenario["id"] | KeywordStackPacingScenario["id"] | KeywordDeckPacingScenario["id"] | KeywordAttackPacingScenario["id"] | KeywordEndAttackPacingScenario["id"];
export type KeywordPacingScenario = KeywordPacingBoard & {
    id: (typeof KEYWORD_PACING_SCENARIOS)[number]["id"];
};
export {};
//# sourceMappingURL=keyword-pacing.cases.d.ts.map