/**
 * EX7-052 Tsukaimon and EX7-054 BlackGatomon share the inherited
 * "[Opponent's Turn] When an opponent's Digimon attacks, by deleting 1 of your other Digimon, end the attack."
 */
type Scenario = {
    host: string;
    inheritedCard: string;
};
export declare function attackIntoPreventedDeletionCost({ host, inheritedCard }: Scenario): Promise<import("../../engine/testkit/harness.js").EngineSetup>;
export declare function attackIntoEndedAttackWithBlockerReady({ host, inheritedCard }: Scenario): Promise<import("../../engine/testkit/harness.js").EngineSetup>;
export {};
//# sourceMappingURL=endAttack.testSupport.d.ts.map