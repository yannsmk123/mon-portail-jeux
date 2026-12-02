import { type Seat } from "@aegis/shared";
import type { GameEngine } from "#api/engine/GameEngine";
import type { SeenOpponentCards } from "#api/bot/evolution/SeenOpponentCards";
type Params = {
    engine: GameEngine;
    observer: Seat;
    seed: number;
    seenCards?: SeenOpponentCards;
};
export declare function determinizeFromArchetypes({ engine, observer, seed, seenCards }: Params): Promise<void>;
export {};
//# sourceMappingURL=determinizeFromArchetypes.d.ts.map