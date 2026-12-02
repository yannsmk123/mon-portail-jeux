import { type CardDefinition, type GameState, type Permanent, type Seat } from "@aegis/shared";
export interface BlastDnaChoice {
    instanceId: string;
    effectKey: string;
    description: string;
    materialPermanentId: string;
    handMaterialInstanceId: string;
    extraMaterialsOnBottom: boolean;
}
/**
 * CR 16-31: one field Digimon and one hand card; CR 8-2-2-2: printed left material on top.
 * CR 16-31-5: the pair must also meet one of the card's printed DNA digivolution requirements,
 * judged on the field Digimon's current state and the hand card's printed information.
 */
export declare function blastDnaChoices(state: GameState, seat: Seat, deps: {
    names(permanent: Permanent, definition: CardDefinition): readonly string[];
    restricted(permanent: Permanent, result: CardDefinition): boolean;
    effectiveMaterialDefinition(permanent: Permanent, result: CardDefinition): CardDefinition;
    matchingCost(result: CardDefinition, materials: CardDefinition[]): number | undefined;
}): BlastDnaChoice[];
//# sourceMappingURL=blastDnaDigivolve.d.ts.map