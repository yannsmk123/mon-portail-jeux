/**
 * Play BT22-079 Eater (Species Form) from hand for its 3 cost while a Digimon carrying
 * `copies` of `inheritedCardId` sits in `zone`. Each "reduce the play cost by 1?" prompt is
 * answered in turn from `answers` (a missing answer declines). Returns the memory left from 3
 * and how many reduction prompts were offered.
 */
export declare function playEaterWithBreedingReductions(inheritedCardId: string, zone: "breeding" | "battleArea", answers: boolean[]): Promise<{
    memory: number;
    reductionPrompts: number;
}>;
//# sourceMappingURL=eaterBreeding.testSupport.d.ts.map