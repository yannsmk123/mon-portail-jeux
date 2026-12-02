import type { PermanentSpec } from "#api/engine/scenario/types";
type Params = {
    cards: readonly string[];
    level: number;
    opponent: string;
};
type Result = {
    permanent: PermanentSpec;
    remaining: string[];
};
export declare function buildStoryOpponentPermanent({ cards, level, opponent }: Params): Result | undefined;
export {};
//# sourceMappingURL=buildStoryOpponentPermanent.d.ts.map