import type { Seat } from "@aegis/shared";
import type { Decklist } from "../setup.js";
import type { CardSpec } from "./types.js";
/** Preserve a recorded pile order while allowing the runner's staged deck to supply its cards. */
export declare function dealtCards({ deck, seat, indices, egg, aliasOffset, faceUp, }: {
    deck: Decklist;
    seat: Seat;
    indices: readonly number[];
    egg?: boolean;
    aliasOffset?: number;
    faceUp?: boolean;
}): CardSpec[];
//# sourceMappingURL=dealtCards.d.ts.map