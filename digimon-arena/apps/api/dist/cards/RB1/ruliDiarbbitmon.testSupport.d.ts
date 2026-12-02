import "../index.js";
/**
 * Ends a turn with [RB1-034 Ruli Tsukiyono] and a suspended [RB1-025 Diarbbitmon] whose
 * [End of Your Turn] effects trigger together.
 */
export declare function endTurnWithSuspendedDiarbbitmon(): Promise<{
    attacked: boolean;
    unsuspendedBeforeAttack: boolean;
    targetDeleted: boolean;
}>;
/**
 * Ends a turn with [RB1-034 Ruli Tsukiyono], an unsuspended [RB1-025 Diarbbitmon], and an
 * [RB1-020 Angoramon] suspended during the main phase, so both [End of Your Turn] effects are
 * pending together and the turn player resolves `first` before the other. Diarbbitmon's
 * attacker choice prefers Angoramon.
 */
export declare function endTurnResolvingFirst(first: "RB1-034" | "RB1-025"): Promise<{
    offeredOrder: string[];
    attackerIds: string[];
    angoramonId: string;
    diarbbitId: string;
}>;
//# sourceMappingURL=ruliDiarbbitmon.testSupport.d.ts.map