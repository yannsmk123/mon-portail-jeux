import type { CardDefinition } from "#shared/cards/types";
import { BoxHit } from "#shared/packOpening/BoxHit";
import type { PackCard } from "#shared/packOpening/PackCard";
type Params = {
    setId: string;
    cards: readonly CardDefinition[];
    random: () => number;
    hit?: BoxHit;
};
export declare function drawBoosterPack({ cards, setId, random, hit }: Params): PackCard[];
export {};
//# sourceMappingURL=drawBoosterPack.d.ts.map