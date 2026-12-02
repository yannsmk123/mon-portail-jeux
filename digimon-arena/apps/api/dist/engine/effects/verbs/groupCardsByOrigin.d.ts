import type { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { MoveOrigin } from "#api/engine/effects/verbs/MoveOrigin";
type Params = {
    origins: ReadonlyMap<string, MoveOrigin>;
    cards: readonly CardInstance[];
    collapseIntoHost?: ReadonlyMap<string, MoveOrigin>;
};
type OriginGroup = MoveOrigin & {
    cards: CardInstance[];
};
export declare function groupCardsByOrigin({ origins, cards, collapseIntoHost }: Params): OriginGroup[];
export {};
//# sourceMappingURL=groupCardsByOrigin.d.ts.map