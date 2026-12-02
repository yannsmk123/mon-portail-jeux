/**
 * Attack a suspended opposing Digimon with a host that has `inheritedCardId` under it, and
 * report the memory gained and whether each side survived the battle.
 */
export declare function battleWithInheritedMemoryGain(inheritedCardId: string, defenderDp: number): Promise<{
    memoryGained: number;
    hostSurvived: boolean;
    defenderSurvived: boolean;
}>;
//# sourceMappingURL=battleMemory.testSupport.d.ts.map