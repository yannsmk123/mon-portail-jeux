import type { ReplayDecks } from "@aegis/shared/replays/ReplayDeck";
import type { UsedDeck } from "@aegis/shared/decks/UsedDeck";
import type { Seat } from "@aegis/shared/schema/enums";
type Params = {
    decks: ReadonlyMap<Seat, UsedDeck>;
    sharedSeats: readonly boolean[];
    viewerSeat?: Seat;
};
export declare function buildReplayDecks({ decks, sharedSeats, viewerSeat }: Params): ReplayDecks;
export {};
//# sourceMappingURL=buildReplayDecks.d.ts.map