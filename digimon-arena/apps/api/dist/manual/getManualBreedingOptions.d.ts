import type { PlayerState } from "@aegis/shared/schema/PlayerState";
type Params = {
    player: PlayerState;
};
export declare function getManualBreedingOptions({ player }: Params): {
    canHatch: boolean;
    canMoveFromBreeding: boolean;
};
export {};
//# sourceMappingURL=getManualBreedingOptions.d.ts.map