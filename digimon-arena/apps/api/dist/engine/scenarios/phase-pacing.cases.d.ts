/** Conserved printed-card boards driven by the ordinary autonomous opponent. */
export declare const PHASE_PACING_SCENARIOS: readonly [{
    readonly id: "phase-pacing-bot-raising-evolution";
    readonly fixture: import("../scenario/types.js").ScenarioFixture;
    readonly flow: "raising-evolution";
    readonly label: "Raising · three evolutions";
    readonly handCardIds: readonly ["ST1-03", "ST1-05", "ST1-08"];
    readonly breedingCardIds: readonly ["ST1-01"];
    readonly fieldCardIds: readonly [];
    readonly eggCardId: "ST1-01";
    readonly securityRemoved: 0;
}, {
    readonly id: "phase-pacing-bot-play-grouping";
    readonly fixture: import("../scenario/types.js").ScenarioFixture;
    readonly flow: "play-grouping";
    readonly label: "Play · two physical copies";
    readonly handCardIds: readonly ["ST1-12", "ST1-12"];
    readonly breedingCardIds: readonly [];
    readonly fieldCardIds: readonly [];
    readonly eggCardId: "BT1-007";
    readonly securityRemoved: 0;
}, {
    readonly id: "phase-pacing-bot-raising-move";
    readonly fixture: import("../scenario/types.js").ScenarioFixture;
    readonly flow: "raising-move";
    readonly label: "Raising · move, evolve and attack";
    readonly handCardIds: readonly ["ST1-08"];
    readonly breedingCardIds: readonly ["ST1-01", "BT1-009", "ST1-05"];
    readonly fieldCardIds: readonly ["ST1-05", "ST1-05"];
    readonly eggCardId: "ST1-01";
    readonly securityRemoved: 3;
}];
export type PhasePacingScenario = (typeof PHASE_PACING_SCENARIOS)[number];
export type PhasePacingScenarioId = PhasePacingScenario["id"];
//# sourceMappingURL=phase-pacing.cases.d.ts.map